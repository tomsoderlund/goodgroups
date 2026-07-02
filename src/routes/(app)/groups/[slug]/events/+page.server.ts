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
