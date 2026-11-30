<script lang="ts">
	import MediaGallery from '#lib/components/MediaGallery.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import SystemSpecs from '#lib/components/SystemSpecs.svelte';
	import { site } from '#lib/config/site.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
</script>

<svelte:head>
	<title>{i18n.t('pages.media.title')} — {site.name}</title>
	<meta name="description" content={i18n.t('pages.media.description')} />
</svelte:head>

<PageHeader
	eyebrow={i18n.t('pages.media.eyebrow')}
	title={i18n.t('pages.media.title')}
	description={i18n.t('pages.media.description')}
	status={false}
/>

<MediaGallery />
<SystemSpecs />
