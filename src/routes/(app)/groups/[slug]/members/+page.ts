import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent, params }) => {
	const { supabase } = await parent();

	const { data: group } = await supabase
		.schema('goodgroups')
		.from('groups')
		.select('*')
		.eq('slug', params.slug)
		.single();

	if (!group) throw error(404, 'Group not found');

	const { data: members } = await supabase
		.schema('goodgroups')
		.from('group_members')
		.select('*, profile:profiles(id, display_name, avatar_url)')
		.eq('group_id', group.id)
		.order('role', { ascending: false })
		.order('joined_at', { ascending: true });

	return { group, members: members ?? [] };
};
