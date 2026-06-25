<script lang="ts">
	import { t } from '$lib/i18n';
	import GroupCard from '$lib/components/ui/GroupCard.svelte';

	export let data;

	let search = '';
	$: filtered = data.groups.filter(g =>
		search === '' || g.name.toLowerCase().includes(search.toLowerCase()) ||
		(g.description ?? '').toLowerCase().includes(search.toLowerCase())
	);
</script>

<svelte:head>
	<title>{$t('nav.groups')} – {$t('app.name')}</title>
</svelte:head>

<main class="flex-grow max-w-container mx-auto w-full px-margin-mobile md:px-gutter py-lg">
	<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-md mb-lg">
		<div>
			<h1 class="font-heading font-bold text-headline-lg-mobile md:text-headline-lg text-on-surface">{$t('nav.groups')}</h1>
			<p class="text-body-md text-on-surface-variant mt-xs">Find communities near you.</p>
		</div>
		<a href="/groups/new" class="btn-primary shrink-0">
			<span class="material-symbols-outlined text-[18px]">add</span>
			{$t('groups.createGroup')}
		</a>
	</div>

	<!-- Search -->
	<div class="relative mb-lg">
		<span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
		<input
			type="text"
			bind:value={search}
			placeholder={$t('common.search')}
			class="input-field pl-12"
		/>
	</div>

	{#if filtered.length === 0}
		<div class="text-center py-xl">
			<span class="material-symbols-outlined text-on-surface-variant text-[64px]" style="font-variation-settings: 'FILL' 1;">groups</span>
			<p class="text-body-lg text-on-surface-variant mt-md">
				{search ? $t('common.noResults') : 'No groups yet. Be the first to create one!'}
			</p>
			{#if !search}
				<a href="/groups/new" class="btn-primary mt-md">{$t('groups.createGroup')}</a>
			{/if}
		</div>
	{:else}
		<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
			{#each filtered as group}
				<GroupCard {group} />
			{/each}
		</div>
	{/if}
</main>
