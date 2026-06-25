<script lang="ts">
	import { t } from '$lib/i18n';
	import { formatDateShort, formatTime } from '$lib/utils/format';
	import type { Event, Group } from '$lib/types/database';

	export let event: Event & { group?: Group; rsvp_count?: number };
	export let size: 'sm' | 'md' | 'lg' = 'md';
	export let userRsvp: string | null = null;

	$: dateLabel = formatDateShort(event.starts_at);
	$: timeLabel = formatTime(event.starts_at);
</script>

{#if size === 'lg'}
	<div class="card overflow-hidden flex flex-col md:flex-row hover:shadow-ambient transition-shadow duration-300">
		<div class="md:w-1/2 h-48 md:h-auto relative">
			{#if event.image_url}
				<img src={event.image_url} alt={event.title} class="absolute inset-0 w-full h-full object-cover" />
			{:else}
				<div class="absolute inset-0 bg-gradient-to-br from-primary-fixed to-tertiary-fixed flex items-center justify-center">
					<span class="material-symbols-outlined text-primary text-[64px]">event</span>
				</div>
			{/if}
			<div class="absolute top-4 left-4 bg-surface/90 backdrop-blur-sm px-3 py-1 rounded-lg flex flex-col items-center shadow-ambient-sm border border-outline-variant/30">
				<span class="font-heading font-bold text-label-sm text-secondary uppercase tracking-wider">{dateLabel.month}</span>
				<span class="font-heading font-bold text-headline-md text-on-surface leading-none">{dateLabel.day}</span>
			</div>
		</div>
		<div class="p-6 md:w-1/2 flex flex-col justify-center bg-surface-bright">
			{#if event.group}
				<div class="flex items-center gap-2 mb-2">
					<span class="chip bg-secondary-container/30 text-secondary">{event.group.name}</span>
					{#if event.location}
						<span class="text-on-surface-variant text-label-sm flex items-center gap-1">
							<span class="material-symbols-outlined text-[16px]">location_on</span>
							{event.location}
						</span>
					{/if}
				</div>
			{/if}
			<h3 class="font-heading text-headline-md text-on-surface mb-2">{event.title}</h3>
			{#if event.description}
				<p class="text-body-md text-on-surface-variant mb-4 line-clamp-2">{event.description}</p>
			{/if}
			<div class="flex items-center justify-between mt-auto">
				<span class="text-label-md text-on-surface-variant flex items-center gap-1">
					<span class="material-symbols-outlined text-[16px]">schedule</span>
					{timeLabel}
				</span>
				<a href="/groups/{event.group?.slug}/events/{event.slug}" class="btn-primary pressed-active">
					{userRsvp === 'going' ? $t('events.going') : $t('events.rsvpGoing')}
				</a>
			</div>
		</div>
	</div>
{:else if size === 'sm'}
	<div class="card overflow-hidden flex flex-col group hover:shadow-ambient-terracotta transition-all duration-300">
		<div class="h-32 relative overflow-hidden">
			{#if event.image_url}
				<img src={event.image_url} alt={event.title} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
			{:else}
				<div class="w-full h-full bg-gradient-to-br from-primary-fixed to-secondary-fixed flex items-center justify-center">
					<span class="material-symbols-outlined text-primary text-[40px]">event</span>
				</div>
			{/if}
			<div class="absolute top-3 right-3 bg-surface/90 px-2 py-1 rounded text-label-sm font-bold text-primary flex items-center gap-1 shadow-ambient-sm">
				<span class="material-symbols-outlined text-[14px]">event</span>
				{dateLabel.month} {dateLabel.day}
			</div>
		</div>
		<div class="p-4 flex flex-col flex-grow">
			<h4 class="font-heading text-[20px] leading-tight text-on-surface mb-1">{event.title}</h4>
			{#if event.description}
				<p class="text-body-md text-sm text-on-surface-variant mb-4 line-clamp-2">{event.description}</p>
			{/if}
			<a href="/groups/{event.group?.slug}/events/{event.slug}" class="btn-outline mt-auto w-full text-center">
				{$t('common.viewDetails')}
			</a>
		</div>
	</div>
{:else}
	<!-- md size: sidebar/list style -->
	<div class="flex gap-3 items-start">
		<div class="bg-surface-container-high rounded-lg p-2 text-center min-w-[50px] shrink-0">
			<span class="block font-heading font-bold text-label-sm text-secondary uppercase">{dateLabel.month}</span>
			<span class="block font-heading font-bold text-headline-md text-on-surface">{dateLabel.day}</span>
		</div>
		<div>
			<h3 class="font-medium text-label-md text-on-surface font-bold">{event.title}</h3>
			<p class="text-label-sm text-on-surface-variant">{event.location ?? ''} • {timeLabel}</p>
		</div>
	</div>
{/if}
