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

	const { data: rawMembers } = await supabase
		.schema('goodgroups')
		.from('group_members')
		.select('user_id, role, joined_at')
		.eq('group_id', group.id)
		.order('role', { ascending: false })
		.order('joined_at', { ascending: true });

	const members = rawMembers ?? [];
	let profiles: Record<string, { id: string; display_name: string | null; avatar_url: string | null }> = {};

	if (members.length > 0) {
		const userIds = members.map((m) => m.user_id);
		const { data: profileRows } = await supabase
			.schema('goodgroups')
			.from('profiles')
			.select('id, display_name, avatar_url')
			.in('id', userIds);
		for (const p of profileRows ?? []) {
			profiles[p.id] = p;
		}
	}

	return {
		group,
		members: members.map((m) => ({ ...m, profile: profiles[m.user_id] ?? null }))
	};
};
