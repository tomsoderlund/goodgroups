<script lang="ts">
	import { t } from '$lib/i18n';
	import { page } from '$app/stores';

	export let data;

	$: group = data.group;

	$: navItems = [
		{ href: `/groups/${group.slug}`, label: $t('groups.discussions'), icon: 'forum' },
		{ href: `/groups/${group.slug}/events`, label: $t('groups.events'), icon: 'event' },
		{ href: `/groups/${group.slug}/members`, label: $t('groups.membersTab'), icon: 'groups' },
		{ href: `/groups/${group.slug}/about`, label: $t('groups.about'), icon: 'info' }
	];
</script>

<svelte:head>
	<title>About – {group.name} – {$t('app.name')}</title>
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

	<div class="col-span-1 md:col-span-9 space-y-md">
		<div class="card p-lg space-y-md">
			<div>
				<h1 class="font-heading font-bold text-headline-md text-on-surface mb-sm">{group.name}</h1>
				{#if group.description}
					<p class="text-body-lg text-on-surface-variant">{group.description}</p>
				{:else}
					<p class="text-body-md text-on-surface-variant italic">No description yet.</p>
				{/if}
			</div>

			<div class="grid grid-cols-2 gap-md pt-sm border-t border-outline-variant/30">
				<div class="flex items-center gap-sm">
					<span class="material-symbols-outlined text-primary">group</span>
					<div>
						<p class="font-medium text-label-md text-on-surface">{data.memberCount}</p>
						<p class="text-body-sm text-on-surface-variant">Members</p>
					</div>
				</div>
				{#if group.location}
					<div class="flex items-center gap-sm">
						<span class="material-symbols-outlined text-primary">location_on</span>
						<div>
							<p class="font-medium text-label-md text-on-surface">{group.location}</p>
							<p class="text-body-sm text-on-surface-variant">Location</p>
						</div>
					</div>
				{/if}
				<div class="flex items-center gap-sm">
					<span class="material-symbols-outlined text-primary">{group.is_public ? 'public' : 'lock'}</span>
					<div>
						<p class="font-medium text-label-md text-on-surface">{group.is_public ? 'Public' : 'Private'}</p>
						<p class="text-body-sm text-on-surface-variant">Visibility</p>
					</div>
				</div>
			</div>

			{#if data.tags.length > 0}
				<div class="pt-sm border-t border-outline-variant/30">
					<p class="text-body-sm text-on-surface-variant mb-sm font-medium">Topics</p>
					<div class="flex flex-wrap gap-2">
						{#each data.tags as tag, i}
							<span class="chip {i % 3 === 0 ? 'bg-primary-fixed text-on-primary-fixed' : i % 3 === 1 ? 'bg-secondary-fixed text-on-secondary-fixed' : 'bg-tertiary-fixed text-on-tertiary-fixed'}">{tag}</span>
						{/each}
					</div>
				</div>
			{/if}
		</div>
	</div>
</main>
