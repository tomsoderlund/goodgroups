<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { t } from '$lib/i18n';

	export let data;

	onMount(async () => {
		const { error } = await data.supabase.auth.exchangeCodeForSession(window.location.search);
		if (error) goto('/auth/login');
		else goto('/discover');
	});
</script>

<div class="min-h-screen bg-background flex items-center justify-center">
	<p class="text-body-lg text-on-surface-variant">{$t('common.loading')}</p>
</div>
