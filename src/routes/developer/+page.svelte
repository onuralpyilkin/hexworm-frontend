<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PlaceholderPanel from '#lib/components/PlaceholderPanel.svelte';
	import { site } from '#lib/config/site.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
</script>

<svelte:head>
	<title>{i18n.t('pages.developer.title')} — {site.name}</title>
	<meta name="description" content={i18n.t('pages.developer.description')} />
</svelte:head>

<PageHeader
	eyebrow={i18n.t('pages.developer.eyebrow')}
	title={i18n.t('pages.developer.title')}
	description={i18n.t('pages.developer.description')}
/>

<PlaceholderPanel code="05" />
