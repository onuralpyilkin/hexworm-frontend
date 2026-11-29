<script lang="ts">
	import OperativeCard from '#lib/components/OperativeCard.svelte';
	import OperativeDossier from '#lib/components/OperativeDossier.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import { site } from '#lib/config/site.ts';
	import { operatives, type OperativeId } from '#lib/data/operatives.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';

	let activeId = $state<OperativeId>('vex');

	const active = $derived(
		operatives.find((operative) => operative.id === activeId) ?? operatives[0]
	);
	const copy = $derived(i18n.dictionary.operatives);
</script>

<svelte:head>
	<title>{i18n.t('pages.characters.title')} — {site.name}</title>
	<meta name="description" content={i18n.t('pages.characters.description')} />
</svelte:head>

<PageHeader
	eyebrow={i18n.t('pages.characters.eyebrow')}
	title={i18n.t('pages.characters.title')}
	description={i18n.t('pages.characters.description')}
	status={false}
/>

<section
	class="border-b border-border bg-bg-base py-16 sm:py-20 lg:py-24"
	aria-labelledby="roster-title"
>
	<div class="container-shell">
		<header class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
			<div>
				<p
					class="inline-flex items-center gap-2.5 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-accent-primary"
				>
					<span class="size-1.5 bg-accent-primary" aria-hidden="true"></span>
					{copy.eyebrow}
				</p>
				<h2
					id="roster-title"
					class="mt-4 font-display text-3xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-text-primary sm:text-4xl lg:text-5xl"
				>
					{copy.title}
				</h2>
			</div>
			<p class="max-w-md text-sm leading-relaxed text-text-muted lg:text-right">{copy.intro}</p>
		</header>

		<div class="mt-14 grid gap-x-5 gap-y-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-y-10">
			{#each operatives as operative (operative.id)}
				<OperativeCard
					{operative}
					active={operative.id === activeId}
					onSelect={(id) => (activeId = id)}
				/>
			{/each}
		</div>

		<OperativeDossier operative={active} />
	</div>
</section>
