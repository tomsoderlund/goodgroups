import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent }) => {
	const { supabase, session } = await parent();

	if (!session?.user) return { events: [], savedEvents: [] };

	const [rsvpsRes, savedRes] = await Promise.all([
		supabase
			.schema('goodgroups')
			.from('event_rsvps')
			.select('*, event:events(*, group:groups(slug, name))')
			.eq('user_id', session.user.id)
			.eq('status', 'going'),
		supabase
			.schema('goodgroups')
			.from('saved_events')
			.select('*, event:events(*, group:groups(slug, name))')
			.eq('user_id', session.user.id)
	]);

	return {
		events: (rsvpsRes.data ?? []).map(r => r.event).filter(Boolean),
		savedEvents: (savedRes.data ?? []).map(r => r.event).filter(Boolean),
		session
	};
};
