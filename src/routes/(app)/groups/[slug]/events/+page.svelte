<script lang="ts">
	import { t } from '$lib/i18n';
	import { formatDate, formatTime } from '$lib/utils/format';
	import EventCard from '$lib/components/ui/EventCard.svelte';
	import { page } from '$app/stores';

	export let data;

	$: group = data.group;
	$: upcoming = data.events.filter(e => new Date(e.starts_at) >= new Date());
	$: past = data.events.filter(e => new Date(e.starts_at) < new Date());

	const navItems = [
		{ href: `/groups/${data.group.slug}`, label: 'Discussions', icon: 'forum' },
		{ href: `/groups/${data.group.slug}/events`, label: 'Events', icon: 'event' },
		{ href: `/groups/${data.group.slug}/members`, label: 'Members', icon: 'groups' },
		{ href: `/groups/${data.group.slug}/about`, label: 'About', icon: 'info' }
	];
</script>

<svelte:head>
	<title>Events – {group.name} – {$t('app.name')}</title>
</svelte:head>

<section class="relative w-full h-32 bg-surface-container-high">
	{#if group.image_url}
		<img src={group.image_url} alt={group.name} class="absolute inset-0 w-full h-full object-cover" />
	{/if}
	<div class="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-90"></div>
	<div class="max-w-container mx-auto px-margin-mobile md:px-gutter h-full flex items-end pb-sm relative z-10">
		<a href="/groups/{group.slug}" class="font-heading font-bold text-headline-md text-primary">{group.name}</a>
	</div>
</section>

<main class="flex-grow max-w-container mx-auto w-full px-margin-mobile md:px-gutter py-md grid grid-cols-1 md:grid-cols-12 gap-md md:gap-lg">
	<aside class="hidden md:block col-span-3 space-y-1 sticky top-24 h-max">
		<nav class="flex flex-col gap-1">
			{#each navItems as item}
				{@const isActive = $page.url.pathname === item.href}
				<a href={item.href} class="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-label-md transition-colors {isActive ? 'bg-primary-container text-on-primary-container font-bold' : 'text-on-surface hover:bg-surface-container-high'}">
					<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' {isActive ? 1 : 0};">{item.icon}</span>
					{item.label}
				</a>
			{/each}
		</nav>
	</aside>

	<div class="col-span-1 md:col-span-9 space-y-lg">
		<div class="flex items-center justify-between">
			<h1 class="font-heading font-bold text-headline-md text-on-surface">Events</h1>
			<a href="/groups/{group.slug}/events/new" class="btn-primary">
				<span class="material-symbols-outlined text-[18px]">add</span>
				{$t('events.createEvent')}
			</a>
		</div>

		{#if upcoming.length > 0}
			<section>
				<h2 class="font-heading font-semibold text-[18px] text-on-surface mb-4">Upcoming</h2>
				<div class="grid grid-cols-1 sm:grid-cols-2 gap-md">
					{#each upcoming as event}
						<EventCard {event} size="sm" />
					{/each}
				</div>
			</section>
		{/if}

		{#if past.length > 0}
			<section>
				<h2 class="font-heading font-semibold text-[18px] text-on-surface-variant mb-4">Past Events</h2>
				<div class="grid grid-cols-1 sm:grid-cols-2 gap-md opacity-60">
					{#each past as event}
						<EventCard {event} size="sm" />
					{/each}
				</div>
			</section>
		{/if}

		{#if data.events.length === 0}
			<div class="card p-lg text-center">
				<span class="material-symbols-outlined text-on-surface-variant text-[48px]">event_available</span>
				<p class="text-body-md text-on-surface-variant mt-sm">No events yet.</p>
				<a href="/groups/{group.slug}/events/new" class="btn-primary mt-md">{$t('events.createEvent')}</a>
			</div>
		{/if}
	</div>
</main>
