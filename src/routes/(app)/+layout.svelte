<script lang="ts">
	import TopNav from '$lib/components/layout/TopNav.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';

	export let data;
</script>

<div class="min-h-screen flex flex-col bg-background">
	<TopNav supabase={data.supabase} />
	<slot />
	<Footer />
</div>
