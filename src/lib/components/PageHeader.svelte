<script lang="ts">
	import { i18n } from '#lib/i18n/index.svelte.ts';

	let {
		eyebrow,
		title,
		description,
		status = true
	}: { eyebrow: string; title: string; description: string; status?: boolean } = $props();
</script>

<section class="relative isolate overflow-hidden border-b border-border">
	<div class="cyber-grid pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden="true"
	></div>
	<div
		class="pointer-events-none absolute -left-24 top-8 -z-10 h-64 w-64 rounded-full bg-accent-secondary/10 blur-[110px]"
		aria-hidden="true"
	></div>

	<div class="mx-auto w-full max-w-[var(--content-max)] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
		<p
			class="inline-flex items-center gap-2.5 font-mono text-[0.68rem] uppercase tracking-[0.3em] text-accent-tech"
		>
			<span class="size-1.5 bg-accent-tech" aria-hidden="true"></span>
			{eyebrow}
		</p>

		<h1
			class="mt-5 max-w-4xl font-display text-[clamp(2.25rem,6vw,4.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.01em] text-text-primary"
		>
			{title}
		</h1>

		<p class="mt-6 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
			{description}
		</p>

		{#if status}
			<p
				class="mt-8 inline-flex items-center gap-2 border border-border bg-surface/70 px-3 py-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-text-muted"
			>
				<span class="size-1.5 animate-pulse bg-accent-primary" aria-hidden="true"></span>
				{i18n.t('common.foundation')}
			</p>
		{/if}
	</div>
</section>
