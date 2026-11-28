<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import Footer from '#lib/components/Footer.svelte';
	import Navbar from '#lib/components/Navbar.svelte';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	onMount(() => {
		// Restores a persisted EN/TR choice after hydration. Prerendering always
		// emits the default English shell, so the static HTML stays deterministic.
		i18n.init();
	});

	// Keep `<html lang>` in sync for assistive tech, SEO and correct CSS casing
	// (e.g. Turkish dotted/dotless i under `text-transform: uppercase`).
	$effect(() => {
		document.documentElement.lang = i18n.locale;
	});
</script>

<a href="#main-content" class="skip-link">{i18n.t('actions.skipToContent')}</a>

<div class="page-shell flex min-h-dvh flex-col bg-bg-base">
	<Navbar />
	<main id="main-content" tabindex="-1" class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>
