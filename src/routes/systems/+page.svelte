<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PayloadExplorer from '#lib/components/PayloadExplorer.svelte';
	import SpireBiomes from '#lib/components/SpireBiomes.svelte';
	import { site } from '#lib/config/site.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
</script>

<svelte:head>
	<title>{i18n.t('pages.systems.title')} — {site.name}</title>
	<meta name="description" content={i18n.t('pages.systems.description')} />
</svelte:head>

<PageHeader
	eyebrow={i18n.t('pages.systems.eyebrow')}
	title={i18n.t('pages.systems.title')}
	description={i18n.t('pages.systems.description')}
	status={false}
/>

<PayloadExplorer />
<SpireBiomes />
