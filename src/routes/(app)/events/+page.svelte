<script lang="ts">
	import { t } from '$lib/i18n';
	import EventCard from '$lib/components/ui/EventCard.svelte';

	export let data;
</script>

<svelte:head>
	<title>{$t('nav.myEvents')} – {$t('app.name')}</title>
</svelte:head>

<main class="flex-grow max-w-container mx-auto w-full px-margin-mobile md:px-gutter py-lg">
	<h1 class="font-heading font-bold text-headline-lg-mobile md:text-headline-lg text-on-surface mb-lg">{$t('nav.myEvents')}</h1>

	{#if data.events.length > 0}
		<section class="mb-xl">
			<h2 class="font-heading font-semibold text-headline-md text-on-surface mb-md">Going</h2>
			<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
				{#each data.events as event}
					<EventCard {event} size="sm" userRsvp="going" />
				{/each}
			</div>
		</section>
	{/if}

	{#if data.savedEvents.length > 0}
		<section class="mb-xl">
			<h2 class="font-heading font-semibold text-headline-md text-on-surface mb-md">Saved</h2>
			<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
				{#each data.savedEvents as event}
					<EventCard {event} size="sm" />
				{/each}
			</div>
		</section>
	{/if}

	{#if data.events.length === 0 && data.savedEvents.length === 0}
		<div class="text-center py-xl">
			<span class="material-symbols-outlined text-on-surface-variant text-[64px]">event_available</span>
			<p class="text-body-lg text-on-surface-variant mt-md">No events yet. <a href="/discover" class="text-primary underline">Discover events</a> near you.</p>
		</div>
	{/if}
</main>
