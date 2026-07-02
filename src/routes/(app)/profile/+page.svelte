<script lang="ts">
	import { enhance } from '$app/forms';
	import { t } from '$lib/i18n';

	export let data;
	export let form;

	$: profile = data.profile;
	let editing = false;
	let saving = false;
</script>

<svelte:head>
	<title>{$t('nav.profile')} – {$t('app.name')}</title>
</svelte:head>

<main class="flex-grow max-w-container mx-auto w-full px-margin-mobile md:px-gutter py-lg grid grid-cols-1 md:grid-cols-12 gap-lg">
	<!-- Profile card -->
	<div class="col-span-1 md:col-span-4 space-y-md">
		<div class="card p-lg flex flex-col items-center text-center gap-sm">
			<!-- Avatar -->
			<div class="w-24 h-24 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-headline-lg font-heading font-bold text-3xl">
				{(profile.display_name?.[0] ?? '?').toUpperCase()}
			</div>

			{#if editing}
				<form
					method="POST"
					action="?/update"
					use:enhance={() => {
						saving = true;
						return async ({ result, update }) => {
							saving = false;
							if (result.type === 'success') editing = false;
							await update();
						};
					}}
					class="w-full space-y-sm text-left"
				>
					<div>
						<label for="display_name" class="label-text">{$t('auth.displayName')}</label>
						<input
							id="display_name"
							name="display_name"
							type="text"
							value={profile.display_name ?? ''}
							class="input-field w-full"
							required
						/>
					</div>
					<div>
						<label for="bio" class="label-text">Bio</label>
						<textarea
							id="bio"
							name="bio"
							rows="3"
							class="input-field w-full resize-none"
						>{profile.bio ?? ''}</textarea>
					</div>
					{#if form?.error}
						<p class="text-error text-body-sm">{form.error}</p>
					{/if}
					<div class="flex gap-sm">
						<button type="submit" disabled={saving} class="btn-primary flex-1 justify-center disabled:opacity-50">
							{saving ? $t('common.loading') : $t('common.save')}
						</button>
						<button type="button" onclick={() => editing = false} class="btn-secondary flex-1 justify-center">
							{$t('common.cancel')}
						</button>
					</div>
				</form>
			{:else}
				<div class="space-y-xs">
					<h1 class="font-heading font-bold text-headline-md text-primary">
						{profile.display_name ?? 'Anonymous'}
					</h1>
					{#if profile.bio}
						<p class="text-body-md text-on-surface-variant">{profile.bio}</p>
					{/if}
				</div>
				{#if form?.success}
					<p class="text-body-sm text-primary">Profile saved!</p>
				{/if}
				<button onclick={() => editing = true} class="btn-secondary flex items-center gap-2">
					<span class="material-symbols-outlined text-[18px]">edit</span>
					{$t('common.edit')} Profile
				</button>
			{/if}
		</div>
	</div>

	<!-- My Groups -->
	<div class="col-span-1 md:col-span-8 space-y-md">
		<h2 class="font-heading font-semibold text-title-lg text-on-surface">My Groups</h2>

		{#if data.myGroups.length === 0}
			<div class="card p-lg text-center">
				<span class="material-symbols-outlined text-on-surface-variant text-[48px]">group_off</span>
				<p class="text-body-md text-on-surface-variant mt-sm">You haven't joined any groups yet.</p>
				<a href="/groups" class="btn-primary mt-md inline-flex">Browse Groups</a>
			</div>
		{:else}
			<div class="grid grid-cols-1 sm:grid-cols-2 gap-md">
				{#each data.myGroups as group}
					<a href="/groups/{group.slug}" class="card p-md flex items-center gap-sm hover:bg-surface-container-high transition-colors">
						<div class="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center font-heading font-bold text-label-lg shrink-0 overflow-hidden">
							{#if group.image_url}
								<img src={group.image_url} alt={group.name} class="w-full h-full object-cover" />
							{:else}
								{(group.name?.[0] ?? '?').toUpperCase()}
							{/if}
						</div>
						<div class="min-w-0">
							<p class="font-heading font-semibold text-label-lg text-on-surface truncate">{group.name}</p>
							<p class="text-body-sm text-on-surface-variant capitalize">{group.role}</p>
						</div>
						{#if !group.is_public}
							<span class="material-symbols-outlined text-[16px] text-on-surface-variant ml-auto shrink-0" title="Private group">lock</span>
						{/if}
					</a>
				{/each}
			</div>
		{/if}
	</div>
</main>
