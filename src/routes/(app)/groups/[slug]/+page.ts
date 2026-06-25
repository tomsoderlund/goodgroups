import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent, params }) => {
	const { supabase, session } = await parent();

	const [groupRes, postsRes, eventsRes, tagsRes] = await Promise.all([
		supabase
			.schema('goodgroups')
			.from('groups')
			.select('*')
			.eq('slug', params.slug)
			.single(),
		supabase
			.schema('goodgroups')
			.from('posts')
			.select('*, author:profiles(id, display_name, avatar_url)')
			.eq('group_id', (await supabase.schema('goodgroups').from('groups').select('id').eq('slug', params.slug).single()).data?.id ?? '')
			.order('is_pinned', { ascending: false })
			.order('created_at', { ascending: false })
			.limit(20),
		supabase
			.schema('goodgroups')
			.from('events')
			.select('*')
			.eq('group_id', (await supabase.schema('goodgroups').from('groups').select('id').eq('slug', params.slug).single()).data?.id ?? '')
			.gte('starts_at', new Date().toISOString())
			.order('starts_at', { ascending: true })
			.limit(5),
		supabase
			.schema('goodgroups')
			.from('group_tags')
			.select('tag')
			.eq('group_id', (await supabase.schema('goodgroups').from('groups').select('id').eq('slug', params.slug).single()).data?.id ?? '')
	]);

	if (groupRes.error || !groupRes.data) {
		throw error(404, 'Group not found');
	}

	// Check membership
	let membership = null;
	if (session?.user) {
		const { data: m } = await supabase
			.schema('goodgroups')
			.from('group_members')
			.select('role')
			.eq('group_id', groupRes.data.id)
			.eq('user_id', session.user.id)
			.single();
		membership = m;
	}

	return {
		group: groupRes.data,
		posts: postsRes.data ?? [],
		upcomingEvents: eventsRes.data ?? [],
		tags: (tagsRes.data ?? []).map(t => t.tag),
		membership,
		session
	};
};
