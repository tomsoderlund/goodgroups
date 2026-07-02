import { error } from '@sveltejs/kit';
import { createServerClient } from '@supabase/ssr';
import { PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY } from '$env/static/public';
import type { PageServerLoad } from './$types';
import type { Database } from '$lib/types/database';

export const load: PageServerLoad = async ({ params, cookies }) => {
	const supabase = createServerClient<Database>(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, {
		cookies: {
			getAll: () => cookies.getAll(),
			setAll: (cookiesToSet) => {
				cookiesToSet.forEach(({ name, value, options }) =>
					cookies.set(name, value, { ...options, path: '/', httpOnly: false })
				);
			}
		}
	});

	// Fetch group first so we have its ID
	const { data: group, error: groupError } = await supabase
		.schema('goodgroups')
		.from('groups')
		.select('*')
		.eq('slug', params.slug)
		.single();

	if (groupError) {
		console.error('[group load]', groupError.message);
		throw error(404, 'Group not found');
	}
	if (!group) throw error(404, 'Group not found');

	// Parallel fetch of posts, events, tags
	const [postsRes, eventsRes, tagsRes] = await Promise.all([
		supabase
			.schema('goodgroups')
			.from('posts')
			.select('*')
			.eq('group_id', group.id)
			.order('is_pinned', { ascending: false })
			.order('created_at', { ascending: false })
			.limit(20),
		supabase
			.schema('goodgroups')
			.from('events')
			.select('*')
			.eq('group_id', group.id)
			.gte('starts_at', new Date().toISOString())
			.order('starts_at', { ascending: true })
			.limit(5),
		supabase
			.schema('goodgroups')
			.from('group_tags')
			.select('tag')
			.eq('group_id', group.id)
	]);

	// Enrich posts with author profiles (no direct FK from posts.author_id to profiles)
	const rawPosts = postsRes.data ?? [];
	let postAuthors: Record<string, { id: string; display_name: string | null; avatar_url: string | null }> = {};
	if (rawPosts.length > 0) {
		const authorIds = [...new Set(rawPosts.map((p) => p.author_id).filter(Boolean))];
		const { data: authorRows } = await supabase
			.schema('goodgroups')
			.from('profiles')
			.select('id, display_name, avatar_url')
			.in('id', authorIds as string[]);
		for (const a of authorRows ?? []) postAuthors[a.id] = a;
	}

	// Check membership for logged-in user
	let membership: { role: string } | null = null;
	const { data: { user } } = await supabase.auth.getUser();
	if (user) {
		const { data: m } = await supabase
			.schema('goodgroups')
			.from('group_members')
			.select('role')
			.eq('group_id', group.id)
			.eq('user_id', user.id)
			.single();
		membership = m;
	}

	return {
		group,
		posts: rawPosts.map((p) => ({ ...p, author: p.author_id ? (postAuthors[p.author_id] ?? null) : null })),
		upcomingEvents: eventsRes.data ?? [],
		tags: (tagsRes.data ?? []).map((t) => t.tag),
		membership
	};
};
