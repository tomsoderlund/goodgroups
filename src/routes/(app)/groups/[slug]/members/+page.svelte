<script lang="ts">
	import { t } from '$lib/i18n';
	import { initials } from '$lib/utils/format';
	import { page } from '$app/stores';

	export let data;

	$: group = data.group;

	const navItems = [
		{ href: `/groups/${data.group.slug}`, label: 'Discussions', icon: 'forum' },
		{ href: `/groups/${data.group.slug}/events`, label: 'Events', icon: 'event' },
		{ href: `/groups/${data.group.slug}/members`, label: 'Members', icon: 'groups' },
		{ href: `/groups/${data.group.slug}/about`, label: 'About', icon: 'info' }
	];
</script>

<svelte:head>
	<title>Members – {group.name} – {$t('app.name')}</title>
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

	<div class="col-span-1 md:col-span-9">
		<h1 class="font-heading font-bold text-headline-md text-on-surface mb-lg">
			{$t('groups.membersTab')} ({data.members.length})
		</h1>

		<div class="card divide-y divide-outline-variant/30">
			{#each data.members as member}
				<div class="flex items-center gap-md p-md">
					<div class="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-heading font-bold text-label-md shrink-0 overflow-hidden">
						{#if member.profile?.avatar_url}
							<img src={member.profile.avatar_url} alt={member.profile.display_name ?? ''} class="w-full h-full object-cover" />
						{:else}
							{initials(member.profile?.display_name)}
						{/if}
					</div>
					<div class="flex-1">
						<p class="font-medium text-label-md text-on-surface">{member.profile?.display_name ?? 'Unknown'}</p>
						{#if member.role === 'organizer'}
							<span class="chip bg-primary-fixed text-on-primary-fixed text-[11px]">Organizer</span>
						{/if}
					</div>
				</div>
			{/each}
		</div>
	</div>
</main>
