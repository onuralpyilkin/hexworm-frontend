<script lang="ts">
	import DeveloperBand from '#lib/components/DeveloperBand.svelte';
	import GameplayPillars from '#lib/components/GameplayPillars.svelte';
	import HeroSection from '#lib/components/HeroSection.svelte';
	import SubpageTeasers from '#lib/components/SubpageTeasers.svelte';
	import { site } from '#lib/config/site.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
</script>

<svelte:head>
	<title>{i18n.t('pages.home.title')} — {site.name}</title>
	<meta name="description" content={i18n.t('pages.home.description')} />
</svelte:head>

<HeroSection />
<GameplayPillars />
<SubpageTeasers />
<DeveloperBand />
