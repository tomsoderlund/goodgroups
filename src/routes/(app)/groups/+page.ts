import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent }) => {
	const { supabase, session } = await parent();

	try {
		const { data: groups } = await supabase
			.schema('goodgroups')
			.from('groups')
			.select('*')
			.eq('is_public', true)
			.order('created_at', { ascending: false })
			.limit(20);
		return { groups: groups ?? [], session };
	} catch {
		return { groups: [], session };
	}
};
