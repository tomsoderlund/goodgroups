import { error } from '@sveltejs/kit';
import { serverSupabase } from '$lib/server/supabase';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, cookies }) => {
	const supabase = serverSupabase(cookies);

	const { data: group, error: groupError } = await supabase
		.schema('goodgroups')
		.from('groups')
		.select('*')
		.eq('slug', params.slug)
		.single();

	if (groupError || !group) throw error(404, 'Group not found');

	const [tagsRes, memberCountRes] = await Promise.all([
		supabase.schema('goodgroups').from('group_tags').select('tag').eq('group_id', group.id),
		supabase.schema('goodgroups').from('group_members').select('user_id', { count: 'exact', head: true }).eq('group_id', group.id)
	]);

	return {
		group,
		tags: (tagsRes.data ?? []).map((t) => t.tag),
		memberCount: memberCountRes.count ?? 0
	};
};
