<script lang="ts">
	import { t } from '$lib/i18n';
	import { goto } from '$app/navigation';
	import { slugify } from '$lib/utils/format';
	import { user } from '$lib/stores/auth';

	export let data;

	let name = '';
	let description = '';
	let location = '';
	let isPublic = true;
	let tags = '';
	let error = '';
	let loading = false;

	$: slug = slugify(name);

	async function createGroup() {
		if (!$user) { goto('/auth/login'); return; }
		loading = true;
		error = '';

		const { data: group, error: err } = await data.supabase
			.schema('goodgroups')
			.from('groups')
			.insert({
				slug,
				name,
				description: description || null,
				location: location || null,
				is_public: isPublic,
				created_by: $user.id
			})
			.select()
			.single();

		if (err) { error = err.message; loading = false; return; }

		// Add creator as organizer
		await data.supabase
			.schema('goodgroups')
			.from('group_members')
			.insert({ group_id: group.id, user_id: $user.id, role: 'organizer' });

		// Add tags
		if (tags.trim()) {
			const tagList = tags.split(',').map(t => t.trim()).filter(Boolean);
			if (tagList.length > 0) {
				await data.supabase
					.schema('goodgroups')
					.from('group_tags')
					.insert(tagList.map(tag => ({ group_id: group.id, tag })));
			}
		}

		goto(`/groups/${group.slug}`);
	}
</script>

<svelte:head>
	<title>{$t('groups.createGroup')} – {$t('app.name')}</title>
</svelte:head>

<main class="flex-grow max-w-2xl mx-auto w-full px-margin-mobile md:px-gutter py-lg">
	<div class="mb-lg">
		<a href="/groups" class="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 text-label-md mb-md">
			<span class="material-symbols-outlined text-[18px]">arrow_back</span> {$t('common.back')}
		</a>
		<h1 class="font-heading font-bold text-headline-lg-mobile md:text-headline-lg text-on-surface">{$t('groups.createGroup')}</h1>
		<p class="text-body-md text-on-surface-variant mt-xs">Create a home for your community in two minutes.</p>
	</div>

	<div class="card p-lg">
		{#if error}
			<div class="bg-error-container text-on-error-container rounded-xl p-sm mb-md text-label-md">{error}</div>
		{/if}

		<form onsubmit={(e) => { e.preventDefault(); createGroup(); }} class="space-y-md">
			<div>
				<label for="name" class="block text-label-md text-on-surface font-medium mb-xs">Group name *</label>
				<input id="name" type="text" bind:value={name} required class="input-field" placeholder="e.g. Riverside Book Club" />
				{#if slug}
					<p class="text-label-sm text-on-surface-variant mt-xs">URL: /groups/{slug}</p>
				{/if}
			</div>

			<div>
				<label for="description" class="block text-label-md text-on-surface font-medium mb-xs">Description</label>
				<textarea id="description" bind:value={description} rows="3" class="input-field resize-none" placeholder="What's this group about? Who is it for?"></textarea>
			</div>

			<div>
				<label for="location" class="block text-label-md text-on-surface font-medium mb-xs">Location</label>
				<input id="location" type="text" bind:value={location} class="input-field" placeholder="e.g. Stockholm, Central Park, Online" />
			</div>

			<div>
				<label for="tags" class="block text-label-md text-on-surface font-medium mb-xs">Tags (comma-separated)</label>
				<input id="tags" type="text" bind:value={tags} class="input-field" placeholder="e.g. Books, Social, Nature" />
			</div>

			<div class="flex items-center gap-3">
				<button
					id="public-toggle"
					type="button"
					role="switch"
					aria-checked={isPublic}
					aria-label="Public group toggle"
					onclick={() => isPublic = !isPublic}
					class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors {isPublic ? 'bg-primary' : 'bg-outline'}"
				>
					<span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform {isPublic ? 'translate-x-6' : 'translate-x-1'}"></span>
				</button>
				<label for="public-toggle" class="text-body-md text-on-surface cursor-pointer">Public group (discoverable by anyone)</label>
			</div>

			<div class="pt-sm">
				<button type="submit" disabled={loading || !name.trim()} class="btn-primary w-full justify-center py-sm text-body-md">
					{loading ? $t('common.loading') : 'Create Group'}
				</button>
			</div>
		</form>
	</div>
</main>
