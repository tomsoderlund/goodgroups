<script lang="ts">
	import { t } from '$lib/i18n';
	import { locale } from '$lib/i18n';
	import type { Locale } from '$lib/i18n';

	function switchLocale(l: Locale) {
		locale.set(l);
	}
</script>

<footer class="bg-surface-container border-t border-outline-variant mt-auto">
	<div class="max-w-container mx-auto px-margin-mobile md:px-gutter py-lg flex flex-col md:flex-row justify-between items-center gap-md">
		<!-- Brand -->
		<div class="flex flex-col items-center md:items-start gap-xs">
			<a href="/" class="flex items-center gap-2 font-heading font-bold text-headline-md text-primary">
				<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">groups</span>
				{$t('app.name')}
			</a>
			<span class="text-secondary text-label-md">{$t('footer.copyright')} {$t('footer.tagline')}</span>
		</div>

		<!-- Links -->
		<nav class="flex flex-wrap justify-center gap-x-md gap-y-2">
			<a href="/about" class="text-on-surface-variant hover:text-primary transition-colors text-label-md">{$t('footer.about')}</a>
			<a href="/safety" class="text-on-surface-variant hover:text-primary transition-colors text-label-md">{$t('footer.safety')}</a>
			<a href="/support" class="text-on-surface-variant hover:text-primary transition-colors text-label-md">{$t('footer.support')}</a>
			<a href="/privacy" class="text-on-surface-variant hover:text-primary transition-colors text-label-md">{$t('footer.privacy')}</a>
			<a href="/terms" class="text-on-surface-variant hover:text-primary transition-colors text-label-md">{$t('footer.terms')}</a>
		</nav>

		<!-- Locale switcher -->
		<div class="flex items-center gap-2 text-label-sm text-on-surface-variant">
			<button onclick={() => switchLocale('en')} class="hover:text-primary transition-colors" class:text-primary={$locale === 'en'} class:font-bold={$locale === 'en'}>EN</button>
			<span>·</span>
			<button onclick={() => switchLocale('sv')} class="hover:text-primary transition-colors" class:text-primary={$locale === 'sv'} class:font-bold={$locale === 'sv'}>SV</button>
		</div>
	</div>
</footer>
