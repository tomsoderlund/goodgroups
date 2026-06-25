<script lang="ts">
	import { t } from '$lib/i18n';
	import { user } from '$lib/stores/auth';
	import { page } from '$app/stores';

	export let supabase: import('@supabase/supabase-js').SupabaseClient | null = null;

	let mobileMenuOpen = false;

	function isActive(href: string) {
		return $page.url.pathname === href || $page.url.pathname.startsWith(href + '/');
	}

	async function logout() {
		await supabase?.auth.signOut();
		window.location.href = '/';
	}
</script>

<header class="sticky top-0 z-50 w-full bg-surface-container-low border-b border-outline-variant/30">
	<div class="max-w-container mx-auto px-margin-mobile md:px-gutter flex items-center justify-between py-4">
		<!-- Logo -->
		<a href="/" class="flex items-center gap-2 text-primary font-heading font-bold text-headline-md active:scale-95 transition-transform duration-150">
			<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">groups</span>
			{$t('app.name')}
		</a>

		<!-- Desktop nav -->
		<nav class="hidden md:flex items-center gap-6">
			{#if $user}
				<a
					href="/discover"
					class="font-medium text-body-md px-sm py-xs rounded-lg transition-colors duration-200 active:scale-95"
					class:text-primary={isActive('/discover')}
					class:border-b-2={isActive('/discover')}
					class:border-primary={isActive('/discover')}
					class:text-on-surface-variant={!isActive('/discover')}
					class:hover:bg-surface-container-high={!isActive('/discover')}
				>{$t('nav.discover')}</a>
				<a
					href="/groups"
					class="font-medium text-body-md px-sm py-xs rounded-lg transition-colors duration-200 active:scale-95"
					class:text-primary={isActive('/groups')}
					class:border-b-2={isActive('/groups')}
					class:border-primary={isActive('/groups')}
					class:text-on-surface-variant={!isActive('/groups')}
					class:hover:bg-surface-container-high={!isActive('/groups')}
				>{$t('nav.groups')}</a>
				<a
					href="/events"
					class="font-medium text-body-md px-sm py-xs rounded-lg transition-colors duration-200 active:scale-95"
					class:text-primary={isActive('/events')}
					class:border-b-2={isActive('/events')}
					class:border-primary={isActive('/events')}
					class:text-on-surface-variant={!isActive('/events')}
					class:hover:bg-surface-container-high={!isActive('/events')}
				>{$t('nav.myEvents')}</a>
			{/if}
		</nav>

		<!-- Right actions -->
		<div class="flex items-center gap-sm">
			{#if $user}
				<a href="/groups/new" class="hidden md:flex btn-primary">
					<span class="material-symbols-outlined text-[18px]">add</span>
					{$t('nav.startGroup')}
				</a>
				<button
					class="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant overflow-hidden flex items-center justify-center font-heading font-bold text-primary"
					onclick={() => mobileMenuOpen = !mobileMenuOpen}
					aria-label="User menu"
				>
					{$user.email?.[0]?.toUpperCase() ?? '?'}
				</button>
				{#if mobileMenuOpen}
					<div class="absolute top-16 right-4 bg-surface-container-lowest rounded-xl ambient-shadow border border-outline-variant/30 py-2 min-w-[160px] z-50">
						<a href="/profile" class="block px-4 py-2 text-body-md text-on-surface hover:bg-surface-container-low">{$t('nav.profile')}</a>
						<button onclick={logout} class="w-full text-left px-4 py-2 text-body-md text-on-surface hover:bg-surface-container-low">{$t('nav.logout')}</button>
					</div>
				{/if}
			{:else}
				<a href="/auth/login" class="hidden md:block text-primary font-medium text-label-md hover:bg-surface-container-high px-sm py-xs rounded-lg transition-colors">
					{$t('nav.login')}
				</a>
				<a href="/auth/signup" class="btn-primary">
					{$t('nav.startGroup')}
				</a>
			{/if}

			<!-- Mobile menu toggle -->
			<button
				class="md:hidden p-2 text-on-surface"
				onclick={() => mobileMenuOpen = !mobileMenuOpen}
				aria-label="Toggle menu"
			>
				<span class="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
			</button>
		</div>
	</div>

	<!-- Mobile menu -->
	{#if mobileMenuOpen}
		<div class="md:hidden bg-surface-container-low border-t border-outline-variant/30 px-margin-mobile py-sm flex flex-col gap-2">
			{#if $user}
				<a href="/discover" class="py-2 text-body-md text-on-surface-variant font-medium">{$t('nav.discover')}</a>
				<a href="/groups" class="py-2 text-body-md text-on-surface-variant font-medium">{$t('nav.groups')}</a>
				<a href="/events" class="py-2 text-body-md text-on-surface-variant font-medium">{$t('nav.myEvents')}</a>
				<a href="/groups/new" class="py-2 text-primary font-medium">{$t('nav.startGroup')}</a>
				<button onclick={logout} class="text-left py-2 text-body-md text-on-surface-variant font-medium">{$t('nav.logout')}</button>
			{:else}
				<a href="/auth/login" class="py-2 text-body-md text-on-surface-variant font-medium">{$t('auth.login')}</a>
				<a href="/auth/signup" class="py-2 text-primary font-medium">{$t('auth.signup')}</a>
			{/if}
		</div>
	{/if}
</header>
