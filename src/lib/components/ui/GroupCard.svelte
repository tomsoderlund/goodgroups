<script lang="ts">
	import { t } from '$lib/i18n';
	import type { Group } from '$lib/types/database';

	export let group: Group & { member_count?: number; tags?: string[] };
	export let compact = false;
</script>

{#if compact}
	<div class="flex items-center justify-between group cursor-pointer">
		<a href="/groups/{group.slug}" class="flex items-center gap-3">
			<div class="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high shrink-0">
				{#if group.image_url}
					<img src={group.image_url} alt={group.name} class="w-full h-full object-cover" />
				{:else}
					<div class="w-full h-full bg-primary-fixed flex items-center justify-center font-heading font-bold text-primary text-label-sm">
						{group.name[0].toUpperCase()}
					</div>
				{/if}
			</div>
			<div>
				<h4 class="font-medium text-label-md text-on-surface group-hover:text-primary transition-colors">{group.name}</h4>
				{#if group.member_count !== undefined}
					<p class="text-label-sm text-on-surface-variant">{group.member_count} members</p>
				{/if}
			</div>
		</a>
		<a href="/groups/{group.slug}" class="text-secondary hover:bg-secondary/10 p-1.5 rounded-full transition-colors">
			<span class="material-symbols-outlined text-[20px]">arrow_forward</span>
		</a>
	</div>
{:else}
	<a href="/groups/{group.slug}" class="card block overflow-hidden hover:-translate-y-1 transition-transform duration-300">
		<div class="h-40 relative overflow-hidden rounded-t-xl">
			{#if group.image_url}
				<img src={group.image_url} alt={group.name} class="w-full h-full object-cover" />
			{:else}
				<div class="w-full h-full bg-gradient-to-br from-primary-fixed to-tertiary-fixed flex items-center justify-center">
					<span class="material-symbols-outlined text-primary text-[48px]" style="font-variation-settings: 'FILL' 1;">groups</span>
				</div>
			{/if}
		</div>
		<div class="p-md">
			<h3 class="font-heading text-headline-md text-on-surface mb-xs">{group.name}</h3>
			{#if group.member_count !== undefined}
				<p class="text-label-sm text-on-surface-variant mb-sm">{$t('groups.members', { count: group.member_count })}</p>
			{/if}
			{#if group.description}
				<p class="text-body-md text-on-surface-variant line-clamp-2">{group.description}</p>
			{/if}
			{#if group.tags && group.tags.length > 0}
				<div class="flex flex-wrap gap-2 mt-sm">
					{#each group.tags.slice(0, 3) as tag}
						<span class="chip bg-primary-fixed text-on-primary-fixed">{tag}</span>
					{/each}
				</div>
			{/if}
		</div>
	</a>
{/if}
