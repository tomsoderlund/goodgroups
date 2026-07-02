<script lang="ts">
	import { t } from '$lib/i18n';
	import { user } from '$lib/stores/auth';
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import PostCard from '$lib/components/features/PostCard.svelte';
	import EventCard from '$lib/components/ui/EventCard.svelte';

	export let data;

	$: group = data.group;
	$: isOrganizer = data.membership?.role === 'organizer';
	$: isMember = !!data.membership;

	let newPostContent = '';
	let postType: 'text' | 'image' | 'link' = 'text';
	let posting = false;

	async function joinGroup() {
		if (!$user) { goto('/auth/login'); return; }
		await data.supabase
			.schema('goodgroups')
			.from('group_members')
			.insert({ group_id: group.id, user_id: $user.id, role: 'member' });
		window.location.reload();
	}

	async function leaveGroup() {
		if (!$user) return;
		await data.supabase
			.schema('goodgroups')
			.from('group_members')
			.delete()
			.eq('group_id', group.id)
			.eq('user_id', $user.id);
		window.location.reload();
	}

	async function submitPost() {
		if (!$user || !newPostContent.trim()) return;
		posting = true;
		await data.supabase
			.schema('goodgroups')
			.from('posts')
			.insert({
				group_id: group.id,
				author_id: $user.id,
				content: newPostContent.trim(),
				post_type: postType
			});
		newPostContent = '';
		posting = false;
		window.location.reload();
	}

	async function handleReact(postId: string, emoji: string) {
		if (!$user) return;
		await data.supabase
			.schema('goodgroups')
			.from('post_reactions')
			.upsert({ post_id: postId, user_id: $user.id, emoji }, { onConflict: 'post_id,user_id,emoji' });
	}

	async function handleComment(postId: string, content: string, parentId?: string) {
		if (!$user) return;
		await data.supabase
			.schema('goodgroups')
			.from('comments')
			.insert({ post_id: postId, author_id: $user.id, content, parent_id: parentId ?? null });
		window.location.reload();
	}

	async function handlePin(postId: string, pinned: boolean) {
		if (!isOrganizer) return;
		await data.supabase
			.schema('goodgroups')
			.from('posts')
			.update({ is_pinned: pinned })
			.eq('id', postId);
		window.location.reload();
	}

	$: navItems = group ? [
		{ href: `/groups/${group.slug}`, label: $t('groups.discussions'), icon: 'forum' },
		{ href: `/groups/${group.slug}/events`, label: $t('groups.events'), icon: 'event' },
		{ href: `/groups/${group.slug}/members`, label: $t('groups.membersTab'), icon: 'groups' },
		{ href: `/groups/${group.slug}/about`, label: $t('groups.about'), icon: 'info' }
	] : [];
</script>

<svelte:head>
	<title>{group.name} – {$t('app.name')}</title>
</svelte:head>

<!-- Group banner -->
<section class="relative w-full h-64 md:h-80 bg-surface-container-high">
	{#if group.image_url}
		<img src={group.image_url} alt={group.name} class="absolute inset-0 w-full h-full object-cover" />
	{:else}
		<div class="absolute inset-0 bg-gradient-to-br from-primary-fixed via-surface-container-high to-tertiary-fixed"></div>
	{/if}
	<div class="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-90"></div>
	<div class="max-w-container mx-auto px-margin-mobile md:px-gutter h-full flex items-end pb-md relative z-10">
		<div class="flex flex-col md:flex-row md:items-end justify-between w-full gap-sm">
			<div>
				<h1 class="font-heading font-bold text-headline-lg-mobile md:text-headline-xl text-primary mb-xs">{group.name}</h1>
				<p class="text-body-lg text-on-surface-variant flex items-center gap-2 flex-wrap">
					<span class="material-symbols-outlined text-[18px]">group</span>
					{$t('groups.members', { count: 0 })}
					{#if group.location}
						<span class="text-outline mx-1">•</span>
						<span class="material-symbols-outlined text-[18px]">location_on</span>
						{group.location}
					{/if}
				</p>
			</div>
			{#if isMember}
				<button onclick={leaveGroup} class="bg-secondary text-on-secondary font-medium text-label-md px-6 py-3 rounded-full hover:bg-secondary-container hover:text-on-secondary-container transition-colors shadow-sm flex items-center gap-2 self-start md:self-auto">
					<span class="material-symbols-outlined">check</span>
					{$t('groups.joined')}
				</button>
			{:else}
				<button onclick={joinGroup} class="btn-primary self-start md:self-auto">
					{$t('groups.join')}
				</button>
			{/if}
		</div>
	</div>
</section>

<!-- Main content -->
<main class="flex-grow max-w-container mx-auto w-full px-margin-mobile md:px-gutter py-md grid grid-cols-1 md:grid-cols-12 gap-md md:gap-lg">
	<!-- Left sidebar nav -->
	<aside class="hidden md:block col-span-3 space-y-1 sticky top-24 h-max">
		<nav class="flex flex-col gap-1">
			{#each navItems as item}
				{@const isActive = $page.url.pathname === item.href}
				<a
					href={item.href}
					class="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-label-md transition-colors"
					class:bg-primary-container={isActive}
					class:text-on-primary-container={isActive}
					class:font-bold={isActive}
					class:text-on-surface={!isActive}
					class:hover:bg-surface-container-high={!isActive}
				>
					<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' {isActive ? 1 : 0};">{item.icon}</span>
					{item.label}
				</a>
			{/each}
		</nav>
	</aside>

	<!-- Mobile nav -->
	<div class="md:hidden col-span-1 flex overflow-x-auto gap-2 pb-1">
		{#each navItems as item}
			{@const isActive = $page.url.pathname === item.href}
			<a
				href={item.href}
				class="flex items-center gap-2 px-3 py-2 rounded-full font-medium text-label-md shrink-0 transition-colors"
				class:bg-primary={isActive}
				class:text-on-primary={isActive}
				class:bg-surface-container={!isActive}
				class:text-on-surface={!isActive}
			>
				<span class="material-symbols-outlined text-[18px]">{item.icon}</span>
				{item.label}
			</a>
		{/each}
	</div>

	<!-- Center feed -->
	<div class="col-span-1 md:col-span-6 space-y-lg">
		<!-- Create post box -->
		{#if isMember}
			<div class="card p-sm md:p-md">
				<div class="flex items-start gap-sm mb-sm">
					<div class="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-heading font-bold text-label-md shrink-0">
						{($user?.email?.[0] ?? '?').toUpperCase()}
					</div>
					<textarea
						bind:value={newPostContent}
						placeholder={$t('groups.shareUpdate')}
						rows="2"
						class="w-full input-field resize-none"
					></textarea>
				</div>
				<div class="flex justify-between items-center border-t border-surface-container-highest pt-sm">
					<div class="flex gap-2">
						<button onclick={() => postType = 'image'} class="p-2 rounded-full hover:bg-surface-container-high text-on-surface-variant transition-colors" title="Add image">
							<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' {postType === 'image' ? 1 : 0};">image</span>
						</button>
						<button onclick={() => postType = 'link'} class="p-2 rounded-full hover:bg-surface-container-high text-on-surface-variant transition-colors" title="Add link">
							<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' {postType === 'link' ? 1 : 0};">link</span>
						</button>
					</div>
					<button
						onclick={submitPost}
						disabled={posting || !newPostContent.trim()}
						class="btn-primary py-xs px-md disabled:opacity-50"
					>
						{$t('groups.post')}
					</button>
				</div>
			</div>
		{/if}

		<!-- Posts feed -->
		{#if data.posts.length === 0}
			<div class="card p-lg text-center">
				<span class="material-symbols-outlined text-on-surface-variant text-[48px]">forum</span>
				<p class="text-body-md text-on-surface-variant mt-sm">No posts yet. {isMember ? 'Be the first to post!' : 'Join the group to start posting.'}</p>
			</div>
		{:else}
			{#each data.posts as post}
				<PostCard
					{post}
					comments={[]}
					currentUserId={$user?.id ?? null}
					{isOrganizer}
					onReact={handleReact}
					onComment={handleComment}
					onPin={handlePin}
				/>
			{/each}
		{/if}
	</div>

	<!-- Right sidebar -->
	<aside class="col-span-1 md:col-span-3 space-y-md">
		<!-- About card -->
		<div class="card p-4">
			<h2 class="font-heading font-semibold text-primary mb-2">{$t('groups.aboutGroup')}</h2>
			{#if group.description}
				<p class="text-body-md text-on-surface-variant mb-4">{group.description}</p>
			{/if}
			{#if data.tags.length > 0}
				<div class="flex flex-wrap gap-2">
					{#each data.tags as tag, i}
						<span class="chip {i % 3 === 0 ? 'bg-primary-fixed text-on-primary-fixed' : i % 3 === 1 ? 'bg-secondary-fixed text-on-secondary-fixed' : 'bg-tertiary-fixed text-on-tertiary-fixed'}">{tag}</span>
					{/each}
				</div>
			{/if}
		</div>

		<!-- Upcoming events -->
		{#if data.upcomingEvents.length > 0}
			<div class="card p-4">
				<h2 class="font-heading font-semibold text-primary mb-4">{$t('nav.myEvents')}</h2>
				<ul class="space-y-4">
					{#each data.upcomingEvents as event}
						<li>
							<EventCard {event} size="md" />
						</li>
					{/each}
				</ul>
				<a href="/groups/{group.slug}/events" class="block w-full mt-4 text-primary font-medium text-label-md hover:underline text-center">
					{$t('groups.viewAll')}
				</a>
			</div>
		{/if}

		{#if isOrganizer}
			<div class="card p-4">
				<h2 class="font-heading font-semibold text-on-surface mb-3">Organizer tools</h2>
				<a href="/groups/{group.slug}/events/new" class="btn-primary w-full justify-center mb-2">
					<span class="material-symbols-outlined text-[18px]">add</span>
					Create Event
				</a>
			</div>
		{/if}
	</aside>
</main>
