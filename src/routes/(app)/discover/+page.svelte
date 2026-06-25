<script lang="ts">
	import { t } from '$lib/i18n';
	import { user } from '$lib/stores/auth';
	import EventCard from '$lib/components/ui/EventCard.svelte';
	import GroupCard from '$lib/components/ui/GroupCard.svelte';

	export let data;

	$: firstName = (($user?.email ?? 'there').split('@')[0].split('.')[0] ?? 'there');
	$: firstNameCapitalized = firstName.charAt(0).toUpperCase() + firstName.slice(1);

	$: featuredEvent = data.events[0];
	$: otherEvents = data.events.slice(1, 3);
</script>

<svelte:head>
	<title>{$t('discover.title', { name: firstNameCapitalized })} – {$t('app.name')}</title>
</svelte:head>

<main class="flex-grow w-full max-w-container mx-auto px-margin-mobile md:px-gutter py-md md:py-lg flex flex-col lg:flex-row gap-8">
	<!-- Left column: main feed -->
	<div class="w-full lg:w-2/3 flex flex-col gap-lg">
		<!-- Header -->
		<div>
			<h1 class="font-heading font-bold text-headline-lg-mobile md:text-headline-xl text-on-surface mb-2">
				{$t('discover.title', { name: firstNameCapitalized })}
			</h1>
			<p class="text-body-lg text-on-surface-variant">{$t('discover.subtitle')}</p>
		</div>

		<!-- Upcoming Events bento -->
		<section>
			<h2 class="font-heading font-semibold text-headline-md text-on-surface mb-4">{$t('discover.upcomingEvents')}</h2>
			{#if data.events.length === 0}
				<div class="card p-lg text-center">
					<span class="material-symbols-outlined text-on-surface-variant text-[48px]">event</span>
					<p class="text-body-md text-on-surface-variant mt-sm">No upcoming events yet. <a href="/groups" class="text-primary underline">Browse groups</a> to find events near you.</p>
				</div>
			{:else}
				<div class="grid grid-cols-1 md:grid-cols-2 gap-md">
					{#if featuredEvent}
						<div class="md:col-span-2">
							<EventCard event={featuredEvent} size="lg" />
						</div>
					{/if}
					{#each otherEvents as event}
						<EventCard event={event} size="sm" />
					{/each}
				</div>
			{/if}
		</section>

		<!-- Recent announcements placeholder -->
		<section>
			<div class="flex items-center justify-between mb-4">
				<h2 class="font-heading font-semibold text-headline-md text-on-surface">{$t('discover.announcements')}</h2>
				<a href="/groups" class="text-secondary font-medium text-label-md hover:underline flex items-center gap-1">
					{$t('discover.viewAll')} <span class="material-symbols-outlined text-sm">arrow_forward</span>
				</a>
			</div>
			<div class="card p-md">
				<p class="text-body-md text-on-surface-variant text-center py-4">Join groups to see announcements here.</p>
			</div>
		</section>
	</div>

	<!-- Right sidebar -->
	<aside class="w-full lg:w-1/3 flex flex-col gap-6">
		<!-- Quick action -->
		<div class="bg-primary/5 rounded-xl p-5 border border-primary/10">
			<h3 class="font-heading font-semibold text-[18px] text-primary mb-4 flex items-center gap-2">
				<span class="material-symbols-outlined">bolt</span> {$t('discover.quickAction')}
			</h3>
			<a href="/groups/new" class="block bg-surface-bright rounded-lg p-4 shadow-ambient-sm border border-surface-dim text-center">
				<span class="material-symbols-outlined text-primary text-[36px]" style="font-variation-settings: 'FILL' 1;">group_add</span>
				<p class="font-heading font-semibold text-[16px] text-on-surface mt-2">{$t('groups.createGroup')}</p>
				<p class="text-label-sm text-on-surface-variant mt-1">Takes 2 minutes.</p>
			</a>
		</div>

		<!-- Suggested groups -->
		{#if data.suggestedGroups.length > 0}
			<div class="bg-surface-container-low rounded-xl p-5 border border-surface-dim">
				<h3 class="font-heading font-semibold text-[18px] text-on-surface mb-4">{$t('discover.suggestedGroups')}</h3>
				<div class="flex flex-col gap-4">
					{#each data.suggestedGroups.slice(0, 3) as group, i}
						<GroupCard {group} compact />
						{#if i < 2}
							<hr class="border-outline-variant/30" />
						{/if}
					{/each}
				</div>
				<a href="/groups" class="block w-full mt-4 py-2 text-sm text-center font-medium text-primary hover:bg-primary/5 rounded-lg transition-colors">
					{$t('discover.exploreMore')}
				</a>
			</div>
		{/if}
	</aside>
</main>
