import { createBrowserClient, createServerClient, isBrowser } from '@supabase/ssr';
import { PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY } from '$env/static/public';
import type { Database } from './types/database';

export function createSupabaseClient(fetch?: typeof globalThis.fetch) {
	if (isBrowser()) {
		return createBrowserClient<Database>(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY);
	}
	// Server-side: requires cookies from load function context
	throw new Error('Use createServerSupabaseClient in server-side code');
}

export function createServerSupabaseClient(
	cookies: { get: (name: string) => string | undefined; set: (name: string, value: string, options: object) => void; delete: (name: string, options: object) => void }
) {
	return createServerClient<Database>(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, {
		cookies: {
			getAll() {
				return Object.entries(cookies).map(([name]) => ({ name, value: cookies.get(name) ?? '' }));
			},
			setAll(cookiesToSet) {
				cookiesToSet.forEach(({ name, value, options }) => cookies.set(name, value, options));
			}
		}
	});
}
