-- Good Groups Database Schema
-- All tables live under the `goodgroups` schema
-- Authentication uses Supabase's built-in auth.users

create schema if not exists goodgroups;

-- Grant schema access to Supabase roles
grant usage on schema goodgroups to anon, authenticated, service_role;
grant all on all tables in schema goodgroups to anon, authenticated, service_role;
grant all on all routines in schema goodgroups to anon, authenticated, service_role;
grant all on all sequences in schema goodgroups to anon, authenticated, service_role;

-- Ensure future tables/functions are also accessible
alter default privileges for role postgres in schema goodgroups
  grant all on tables to anon, authenticated, service_role;
alter default privileges for role postgres in schema goodgroups
  grant all on routines to anon, authenticated, service_role;
alter default privileges for role postgres in schema goodgroups
  grant all on sequences to anon, authenticated, service_role;

-- ============================================================
-- PROFILES (extends auth.users)
-- ============================================================
create table goodgroups.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  display_name text,
  avatar_url text,
  bio text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Automatically create profile when user signs up
create or replace function goodgroups.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into goodgroups.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure goodgroups.handle_new_user();

-- ============================================================
-- GROUPS
-- ============================================================
create table goodgroups.groups (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  image_url text,
  location text,
  is_public boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Group tags (hobby categories)
create table goodgroups.group_tags (
  group_id uuid references goodgroups.groups(id) on delete cascade,
  tag text not null,
  primary key (group_id, tag)
);

-- ============================================================
-- GROUP MEMBERS
-- ============================================================
create table goodgroups.group_members (
  group_id uuid references goodgroups.groups(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('member', 'organizer')),
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);

-- ============================================================
-- EVENTS
-- ============================================================
create table goodgroups.events (
  id uuid primary key default gen_random_uuid(),
  group_id uuid references goodgroups.groups(id) on delete cascade,
  slug text not null,
  title text not null,
  description text,
  image_url text,
  location text,
  address text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  max_attendees int,
  is_online boolean not null default false,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (group_id, slug)
);

-- Event RSVPs
create table goodgroups.event_rsvps (
  event_id uuid references goodgroups.events(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  status text not null default 'going' check (status in ('going', 'not_going', 'maybe')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (event_id, user_id)
);

-- ============================================================
-- POSTS (Group Discussions)
-- ============================================================
create table goodgroups.posts (
  id uuid primary key default gen_random_uuid(),
  group_id uuid references goodgroups.groups(id) on delete cascade,
  author_id uuid references auth.users(id) on delete set null,
  content text not null,
  post_type text not null default 'text' check (post_type in ('text', 'image', 'link')),
  image_url text,
  link_url text,
  link_title text,
  link_description text,
  link_image_url text,
  is_pinned boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================================
-- COMMENTS (one level of replies)
-- ============================================================
create table goodgroups.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references goodgroups.posts(id) on delete cascade,
  parent_id uuid references goodgroups.comments(id) on delete cascade,
  author_id uuid references auth.users(id) on delete set null,
  content text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================================
-- REACTIONS (posts + comments)
-- ============================================================
create table goodgroups.post_reactions (
  post_id uuid references goodgroups.posts(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  emoji text not null default '👍',
  created_at timestamptz not null default now(),
  primary key (post_id, user_id, emoji)
);

create table goodgroups.comment_reactions (
  comment_id uuid references goodgroups.comments(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  emoji text not null default '❤️',
  created_at timestamptz not null default now(),
  primary key (comment_id, user_id, emoji)
);

-- ============================================================
-- SAVED EVENTS (bookmarks)
-- ============================================================
create table goodgroups.saved_events (
  event_id uuid references goodgroups.events(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  saved_at timestamptz not null default now(),
  primary key (event_id, user_id)
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table goodgroups.profiles enable row level security;
alter table goodgroups.groups enable row level security;
alter table goodgroups.group_tags enable row level security;
alter table goodgroups.group_members enable row level security;
alter table goodgroups.events enable row level security;
alter table goodgroups.event_rsvps enable row level security;
alter table goodgroups.posts enable row level security;
alter table goodgroups.comments enable row level security;
alter table goodgroups.post_reactions enable row level security;
alter table goodgroups.comment_reactions enable row level security;
alter table goodgroups.saved_events enable row level security;

-- Profiles: anyone can read, only owner can update
create policy "Profiles are viewable by everyone" on goodgroups.profiles for select using (true);
create policy "Users can update own profile" on goodgroups.profiles for update using (auth.uid() = id);

-- Groups: public groups are viewable by everyone
create policy "Public groups are viewable" on goodgroups.groups for select using (is_public = true or auth.uid() = created_by);
create policy "Authenticated users can create groups" on goodgroups.groups for insert with check (auth.uid() is not null);
create policy "Organizers can update groups" on goodgroups.groups for update using (
  auth.uid() = created_by or
  exists (select 1 from goodgroups.group_members where group_id = id and user_id = auth.uid() and role = 'organizer')
);

-- Group tags
create policy "Group tags viewable by everyone" on goodgroups.group_tags for select using (true);
create policy "Organizers can manage tags" on goodgroups.group_tags for all using (
  exists (
    select 1 from goodgroups.group_members gm
    join goodgroups.groups g on g.id = gm.group_id
    where gm.group_id = group_id and gm.user_id = auth.uid() and gm.role = 'organizer'
  )
);

-- Group members
create policy "Members viewable by authenticated users" on goodgroups.group_members for select using (auth.uid() is not null);
create policy "Users can join/leave groups" on goodgroups.group_members for insert with check (user_id = auth.uid());
create policy "Users can leave groups" on goodgroups.group_members for delete using (user_id = auth.uid());

-- Events: visible if group is public or user is member
create policy "Events viewable by group members" on goodgroups.events for select using (
  exists (
    select 1 from goodgroups.groups g
    where g.id = group_id and (g.is_public = true or exists (
      select 1 from goodgroups.group_members gm where gm.group_id = g.id and gm.user_id = auth.uid()
    ))
  )
);
create policy "Organizers can create events" on goodgroups.events for insert with check (
  exists (select 1 from goodgroups.group_members where group_id = group_id and user_id = auth.uid() and role = 'organizer')
);
create policy "Organizers can update events" on goodgroups.events for update using (
  exists (select 1 from goodgroups.group_members where group_id = group_id and user_id = auth.uid() and role = 'organizer')
);

-- RSVPs
create policy "RSVPs viewable by members" on goodgroups.event_rsvps for select using (auth.uid() is not null);
create policy "Users can RSVP" on goodgroups.event_rsvps for insert with check (user_id = auth.uid());
create policy "Users can update own RSVP" on goodgroups.event_rsvps for update using (user_id = auth.uid());
create policy "Users can delete own RSVP" on goodgroups.event_rsvps for delete using (user_id = auth.uid());

-- Posts: visible to group members
create policy "Posts viewable by group members" on goodgroups.posts for select using (
  exists (
    select 1 from goodgroups.groups g
    where g.id = group_id and (g.is_public = true or exists (
      select 1 from goodgroups.group_members gm where gm.group_id = g.id and gm.user_id = auth.uid()
    ))
  )
);
create policy "Members can create posts" on goodgroups.posts for insert with check (
  auth.uid() = author_id and exists (
    select 1 from goodgroups.group_members where group_id = group_id and user_id = auth.uid()
  )
);
create policy "Authors can update own posts" on goodgroups.posts for update using (author_id = auth.uid());
create policy "Authors or organizers can delete posts" on goodgroups.posts for delete using (
  author_id = auth.uid() or
  exists (select 1 from goodgroups.group_members where group_id = group_id and user_id = auth.uid() and role = 'organizer')
);

-- Comments
create policy "Comments viewable if post visible" on goodgroups.comments for select using (auth.uid() is not null);
create policy "Members can comment" on goodgroups.comments for insert with check (author_id = auth.uid());
create policy "Authors can update own comments" on goodgroups.comments for update using (author_id = auth.uid());
create policy "Authors can delete own comments" on goodgroups.comments for delete using (author_id = auth.uid());

-- Reactions
create policy "Reactions viewable by all" on goodgroups.post_reactions for select using (true);
create policy "Members can react" on goodgroups.post_reactions for insert with check (user_id = auth.uid());
create policy "Users can remove own reactions" on goodgroups.post_reactions for delete using (user_id = auth.uid());

create policy "Comment reactions viewable by all" on goodgroups.comment_reactions for select using (true);
create policy "Members can react to comments" on goodgroups.comment_reactions for insert with check (user_id = auth.uid());
create policy "Users can remove own comment reactions" on goodgroups.comment_reactions for delete using (user_id = auth.uid());

-- Saved events
create policy "Users can view own saved events" on goodgroups.saved_events for select using (user_id = auth.uid());
create policy "Users can save events" on goodgroups.saved_events for insert with check (user_id = auth.uid());
create policy "Users can unsave events" on goodgroups.saved_events for delete using (user_id = auth.uid());

-- ============================================================
-- HELPER VIEWS
-- ============================================================

create or replace view goodgroups.group_member_counts as
select group_id, count(*) as member_count
from goodgroups.group_members
group by group_id;

create or replace view goodgroups.event_rsvp_counts as
select event_id, status, count(*) as count
from goodgroups.event_rsvps
group by event_id, status;

-- ============================================================
-- INDEXES
-- ============================================================
create index on goodgroups.groups (slug);
create index on goodgroups.group_members (user_id);
create index on goodgroups.group_members (group_id);
create index on goodgroups.events (group_id, starts_at);
create index on goodgroups.posts (group_id, created_at desc);
create index on goodgroups.posts (is_pinned) where is_pinned = true;
create index on goodgroups.comments (post_id);
create index on goodgroups.event_rsvps (user_id);
