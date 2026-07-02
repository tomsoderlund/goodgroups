import { redirect, error, fail } from '@sveltejs/kit';
import { createServerClient } from '@supabase/ssr';
import { PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY } from '$env/static/public';
import type { PageServerLoad, Actions } from './$types';
import type { Database } from '$lib/types/database';

function makeClient(cookies: Parameters<PageServerLoad>[0]['cookies']) {
	return createServerClient<Database>(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, {
		cookies: {
			getAll: () => cookies.getAll(),
			setAll: (cookiesToSet) => {
				cookiesToSet.forEach(({ name, value, options }) =>
					cookies.set(name, value, { ...options, path: '/', httpOnly: false })
				);
			}
		}
	});
}

export const load: PageServerLoad = async ({ cookies }) => {
	const supabase = makeClient(cookies);
	const { data: { user } } = await supabase.auth.getUser();
	if (!user) throw redirect(303, '/auth/login');

	const [profileRes, membershipRes] = await Promise.all([
		supabase.schema('goodgroups').from('profiles').select('*').eq('id', user.id).maybeSingle(),
		supabase
			.schema('goodgroups')
			.from('group_members')
			.select('role, group_id')
			.eq('user_id', user.id)
			.order('joined_at', { ascending: false })
	]);

	// If profile row doesn't exist yet (trigger may not have run), upsert it
	let profile = profileRes.data;
	if (!profile) {
		const displayName = (user.user_metadata?.full_name as string | undefined)
			?? (user.email?.split('@')[0] ?? null);
		await supabase.schema('goodgroups').from('profiles').upsert({
			id: user.id,
			display_name: displayName
		});
		profile = { id: user.id, display_name: displayName, avatar_url: null, bio: null, created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
	}

	// Fetch groups the user is a member of
	const groupIds = (membershipRes.data ?? []).map((m) => m.group_id);
	let myGroups: Array<{ id: string; slug: string; name: string; image_url: string | null; location: string | null; is_public: boolean; role: string }> = [];
	if (groupIds.length > 0) {
		const roleMap: Record<string, string> = {};
		for (const m of membershipRes.data ?? []) roleMap[m.group_id] = m.role;
		const { data: groupRows } = await supabase
			.schema('goodgroups')
			.from('groups')
			.select('id, slug, name, image_url, location, is_public')
			.in('id', groupIds);
		myGroups = (groupRows ?? []).map((g) => ({ ...g, role: roleMap[g.id] ?? 'member' }));
	}

	return { profile, myGroups };
};

export const actions: Actions = {
	update: async ({ cookies, request }) => {
		const supabase = makeClient(cookies);
		const { data: { user } } = await supabase.auth.getUser();
		if (!user) return fail(401, { error: 'Not authenticated' });

		const formData = await request.formData();
		const display_name = String(formData.get('display_name') ?? '').trim();
		const bio = String(formData.get('bio') ?? '').trim();

		const { error: updateError } = await supabase
			.schema('goodgroups')
			.from('profiles')
			.update({ display_name: display_name || null, bio: bio || null, updated_at: new Date().toISOString() })
			.eq('id', user.id);

		if (updateError) return fail(500, { error: 'Could not save profile' });
		return { success: true };
	}
};
