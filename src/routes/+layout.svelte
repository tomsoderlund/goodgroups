<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { invalidate } from '$app/navigation';
	import { user, session } from '$lib/stores/auth';

	export let data;

	$: ({ supabase, session: serverSession } = data);

	onMount(() => {
		const { data: { subscription } } = supabase.auth.onAuthStateChange((_, newSession) => {
			if (newSession?.expires_at !== serverSession?.expires_at) {
				invalidate('supabase:auth');
			}
			session.set(newSession);
			user.set(newSession?.user ?? null);
		});

		session.set(serverSession);
		user.set(serverSession?.user ?? null);

		return () => subscription.unsubscribe();
	});
</script>

<slot />
