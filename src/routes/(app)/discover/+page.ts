import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent }) => {
	const { supabase, session } = await parent();

	try {
		const [eventsRes, groupsRes] = await Promise.all([
			supabase
				.schema('goodgroups')
				.from('events')
				.select('*, group:groups(id, slug, name, image_url)')
				.gte('starts_at', new Date().toISOString())
				.order('starts_at', { ascending: true })
				.limit(5),
			supabase
				.schema('goodgroups')
				.from('groups')
				.select('*')
				.eq('is_public', true)
				.order('created_at', { ascending: false })
				.limit(6)
		]);

		return {
			events: eventsRes.data ?? [],
			suggestedGroups: groupsRes.data ?? [],
			session
		};
	} catch {
		return { events: [], suggestedGroups: [], session };
	}
};
