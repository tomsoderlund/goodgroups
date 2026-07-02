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

	const { data: events } = await supabase
		.schema('goodgroups')
		.from('events')
		.select('*')
		.eq('group_id', group.id)
		.order('starts_at', { ascending: true });

	return { group, events: events ?? [] };
};
