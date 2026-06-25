<script lang="ts">
	import { t } from '$lib/i18n';
	import Footer from '$lib/components/layout/Footer.svelte';
	import TopNav from '$lib/components/layout/TopNav.svelte';
	import { user } from '$lib/stores/auth';

	export let data;
</script>

<svelte:head>
	<title>{$t('app.name')} – {$t('app.tagline')}</title>
	<meta name="description" content="Good Groups is the simple, warm community and events platform for real-life groups. A home for book clubs, parent networks, and neighbourhood associations without the noise of social media." />
</svelte:head>

<div class="min-h-screen flex flex-col bg-background">
	<TopNav supabase={data.supabase} />

	<main>
		<!-- ===================== HERO ===================== -->
		<section class="max-w-container mx-auto px-margin-mobile md:px-gutter py-xl md:py-20 lg:py-32 flex flex-col md:flex-row items-center gap-lg md:gap-xl">
			<div class="flex-1 space-y-md z-10 relative">
				<h1 class="font-heading font-bold text-headline-lg-mobile md:text-headline-xl text-on-surface">
					{$t('landing.hero.title')}<br />
					<span class="text-primary">{$t('landing.hero.titleAccent')}</span><br />
					{$t('landing.hero.titleEnd')}
				</h1>
				<p class="text-body-lg text-on-surface-variant max-w-lg leading-relaxed">
					{$t('landing.hero.description')}
				</p>
				<div class="pt-sm flex flex-col sm:flex-row gap-sm">
					<a href={$user ? '/groups/new' : '/auth/signup'} class="btn-primary text-label-md px-lg py-sm">
						{$t('landing.hero.cta')}
						<span class="material-symbols-outlined text-[18px]">arrow_forward</span>
					</a>
					<a href="/discover" class="btn-secondary text-label-md px-lg py-sm">
						{$t('landing.hero.explore')}
					</a>
				</div>
			</div>

			<div class="flex-1 w-full relative">
				<div class="absolute -inset-4 bg-primary-fixed-dim/20 rounded-full blur-3xl -z-10"></div>
				<div class="w-full aspect-[4/3] bg-gradient-to-br from-primary-fixed via-surface-container to-tertiary-fixed rounded-[24px] ambient-shadow border border-surface-dim/50 flex items-center justify-center overflow-hidden relative">
					<span class="material-symbols-outlined text-primary text-[120px] opacity-20" style="font-variation-settings: 'FILL' 1;">groups</span>
					<!-- Decorative event card -->
					<div class="absolute -bottom-4 -left-4 bg-surface-container-lowest p-sm rounded-xl ambient-shadow flex items-center gap-sm border border-outline-variant/30">
						<div class="bg-secondary-container text-on-secondary-container p-xs rounded-full flex items-center justify-center">
							<span class="material-symbols-outlined text-[20px]">auto_awesome</span>
						</div>
						<div>
							<p class="font-heading font-bold text-label-sm text-on-surface">Book Club Meeting</p>
							<p class="text-[10px] text-on-surface-variant">Tomorrow, 6:00 PM</p>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- ===================== FEATURES ===================== -->
		<section class="bg-surface-container-low py-xl md:py-24">
			<div class="max-w-container mx-auto px-margin-mobile md:px-gutter">
				<div class="text-center max-w-2xl mx-auto mb-lg md:mb-xl">
					<h2 class="font-heading font-bold text-headline-lg-mobile md:text-headline-lg text-on-surface mb-sm">{$t('landing.features.title')}</h2>
					<p class="text-body-md text-on-surface-variant">{$t('landing.features.subtitle')}</p>
				</div>
				<div class="grid grid-cols-1 md:grid-cols-3 gap-md md:gap-lg">
					<div class="card p-md flex flex-col items-start hover:-translate-y-1 transition-transform duration-300">
						<div class="bg-primary-fixed text-on-primary-fixed p-sm rounded-full mb-md inline-flex">
							<span class="material-symbols-outlined">home_work</span>
						</div>
						<h3 class="font-heading font-semibold text-headline-md text-on-surface mb-xs">{$t('landing.features.home.title')}</h3>
						<p class="text-body-md text-on-surface-variant">{$t('landing.features.home.description')}</p>
					</div>
					<div class="card p-md flex flex-col items-start hover:-translate-y-1 transition-transform duration-300">
						<div class="bg-secondary-fixed text-on-secondary-fixed p-sm rounded-full mb-md inline-flex">
							<span class="material-symbols-outlined">event_available</span>
						</div>
						<h3 class="font-heading font-semibold text-headline-md text-on-surface mb-xs">{$t('landing.features.events.title')}</h3>
						<p class="text-body-md text-on-surface-variant">{$t('landing.features.events.description')}</p>
					</div>
					<div class="card p-md flex flex-col items-start hover:-translate-y-1 transition-transform duration-300">
						<div class="bg-tertiary-fixed text-on-tertiary-fixed p-sm rounded-full mb-md inline-flex">
							<span class="material-symbols-outlined">explore</span>
						</div>
						<h3 class="font-heading font-semibold text-headline-md text-on-surface mb-xs">{$t('landing.features.discover.title')}</h3>
						<p class="text-body-md text-on-surface-variant">{$t('landing.features.discover.description')}</p>
					</div>
				</div>
			</div>
		</section>

		<!-- ===================== HOW IT WORKS ===================== -->
		<section class="py-xl md:py-24 relative overflow-hidden">
			<div class="max-w-container mx-auto px-margin-mobile md:px-gutter">
				<div class="flex flex-col md:flex-row items-center gap-xl">
					<div class="flex-1 space-y-lg">
						<div>
							<h2 class="font-heading font-bold text-headline-lg-mobile md:text-headline-lg text-on-surface mb-sm">{$t('landing.howItWorks.title')}</h2>
							<p class="text-body-md text-on-surface-variant">{$t('landing.howItWorks.subtitle')}</p>
						</div>
						<div class="space-y-md">
							{#each $t('landing.howItWorks.steps') as step, i}
								<div class="flex gap-md">
									<div class="flex flex-col items-center">
										<div class="w-8 h-8 rounded-full {i === 0 ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-on-surface'} flex items-center justify-center font-heading font-bold text-label-sm shrink-0">
											{i + 1}
										</div>
										{#if i < 2}
											<div class="w-px flex-1 bg-outline-variant/50 mt-sm"></div>
										{/if}
									</div>
									<div class="pb-md">
										<h4 class="font-heading font-semibold text-[20px] leading-tight text-on-surface mb-1">{step.title}</h4>
										<p class="text-body-md text-on-surface-variant">{step.description}</p>
									</div>
								</div>
							{/each}
						</div>
					</div>

					<!-- Mockup card -->
					<div class="flex-1 w-full">
						<div class="bg-surface-container-highest rounded-[24px] p-md md:p-lg ambient-shadow border border-outline-variant/30">
							<div class="bg-surface-container-lowest rounded-xl p-md border border-surface-dim/50 shadow-sm space-y-md">
								<div class="flex items-center gap-sm border-b border-outline-variant/30 pb-sm">
									<div class="w-12 h-12 rounded-full bg-tertiary-fixed-dim flex items-center justify-center font-heading font-bold text-tertiary text-headline-md shrink-0">R</div>
									<div>
										<h5 class="font-heading font-semibold text-[18px] leading-tight text-on-surface">Riverside Gardening Club</h5>
										<p class="font-heading font-bold text-label-sm text-on-surface-variant">42 Members</p>
									</div>
								</div>
								<div class="space-y-sm">
									<p class="font-heading font-bold text-label-sm text-on-surface uppercase tracking-wider">Next Event</p>
									<div class="bg-primary-fixed/30 rounded-lg p-sm border border-primary-fixed-dim/50 flex items-start gap-sm">
										<div class="bg-surface-container-lowest rounded-md p-xs text-center min-w-[48px] shadow-sm border border-outline-variant/30">
											<p class="text-[10px] font-bold text-secondary uppercase">OCT</p>
											<p class="font-heading font-bold text-[18px] leading-none text-on-surface">14</p>
										</div>
										<div>
											<p class="font-medium text-label-md text-on-surface font-bold">Seed Swap &amp; Coffee</p>
											<p class="text-[12px] text-on-surface-variant flex items-center gap-1 mt-1">
												<span class="material-symbols-outlined text-[14px]">schedule</span>
												10:00 AM
											</p>
										</div>
									</div>
								</div>
								<button class="w-full bg-primary text-on-primary py-xs rounded-lg font-medium text-label-md hover:bg-primary-container transition-colors">RSVP Going</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- ===================== TESTIMONIALS ===================== -->
		<section class="bg-surface-container-low py-xl md:py-24">
			<div class="max-w-container mx-auto px-margin-mobile md:px-gutter">
				<div class="text-center mb-lg md:mb-xl">
					<h2 class="font-heading font-bold text-headline-lg-mobile md:text-headline-lg text-on-surface mb-sm">{$t('landing.testimonials.title')}</h2>
				</div>
				<div class="grid grid-cols-1 md:grid-cols-3 gap-md">
					{#each $t('landing.testimonials.items') as testimonial}
						<div class="card p-md flex flex-col h-full">
							<div class="flex gap-1 mb-sm text-secondary-container">
								{#each Array(5) as _}
									<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">star</span>
								{/each}
							</div>
							<p class="text-body-md text-on-surface mb-md flex-grow">"{testimonial.quote}"</p>
							<div class="flex items-center gap-sm mt-auto border-t border-outline-variant/30 pt-sm">
								<div class="w-10 h-10 rounded-full bg-surface-dim flex items-center justify-center font-heading font-bold text-primary text-label-md">
									{testimonial.name[0]}
								</div>
								<div>
									<p class="font-medium text-label-md text-on-surface">{testimonial.name}</p>
									<p class="text-[12px] text-on-surface-variant">{testimonial.location}</p>
								</div>
							</div>
						</div>
					{/each}
				</div>
			</div>
		</section>

		<!-- ===================== BOTTOM CTA ===================== -->
		<section class="py-xl md:py-32 text-center bg-surface relative overflow-hidden">
			<div class="absolute inset-0 bg-primary/5 opacity-50 pointer-events-none"></div>
			<div class="max-w-2xl mx-auto px-margin-mobile relative z-10">
				<h2 class="font-heading font-bold text-headline-lg-mobile md:text-headline-xl text-on-surface mb-md">{$t('landing.cta.title')}</h2>
				<p class="text-body-lg text-on-surface-variant mb-lg">{$t('landing.cta.subtitle')}</p>
				<a href={$user ? '/groups/new' : '/auth/signup'} class="btn-primary text-label-md px-xl py-sm rounded-full text-lg">
					{$t('landing.cta.button')}
				</a>
			</div>
		</section>
	</main>

	<Footer />
</div>
