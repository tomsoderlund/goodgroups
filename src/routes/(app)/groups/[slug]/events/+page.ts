import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent, params }) => {
	const { supabase, session } = await parent();

	const { data: group } = await supabase
		.schema('goodgroups')
		.from('groups')
		.select('*')
		.eq('slug', params.slug)
		.single();

	if (!group) throw error(404, 'Group not found');

	const { data: events } = await supabase
		.schema('goodgroups')
		.from('events')
		.select('*')
		.eq('group_id', group.id)
		.order('starts_at', { ascending: true });

	return { group, events: events ?? [], session };
};
