<script lang="ts">
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import PillarIcon from './PillarIcon.svelte';

	const pillars = [
		{
			id: 'combat',
			accent: 'text-accent-primary',
			border: 'hover:bg-accent-primary/50',
			span: ''
		},
		{
			id: 'payloads',
			accent: 'text-accent-secondary',
			border: 'hover:bg-accent-secondary/50',
			span: ''
		},
		{
			id: 'spires',
			accent: 'text-accent-tech',
			border: 'hover:bg-accent-tech/50',
			span: 'md:col-span-2 lg:col-span-1'
		}
	] as const;

	const copy = $derived(i18n.dictionary.pillars);
</script>

<section
	class="border-b border-border bg-bg-base py-16 sm:py-20 lg:py-24"
	aria-labelledby="pillars-title"
>
	<div class="container-shell">
		<header class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
			<div>
				<p class="inline-flex items-center gap-2.5 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-accent-secondary">
					<span class="size-1.5 bg-accent-secondary" aria-hidden="true"></span>
					{copy.eyebrow}
				</p>
				<h2
					id="pillars-title"
					class="mt-4 font-display text-3xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-text-primary sm:text-4xl lg:text-5xl"
				>
					{copy.title}
				</h2>
			</div>
			<p class="max-w-md text-sm leading-relaxed text-text-muted lg:text-right">
				{copy.intro}
			</p>
		</header>

		<div class="mt-10 grid gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5">
			{#each pillars as pillar (pillar.id)}
				{@const item = copy.items[pillar.id]}
				<article
					class="chamfer-card bg-border p-px transition-colors duration-200 {pillar.border} {pillar.span}"
				>
					<div class="chamfer-card flex h-full flex-col bg-surface p-6 sm:p-7">
						<div class="flex items-start justify-between gap-3">
							<span
								class="grid size-10 place-items-center border border-border/80 bg-bg-base/60 {pillar.accent}"
							>
								<PillarIcon name={pillar.id} />
							</span>
							<span class="font-mono text-[0.62rem] tracking-[0.24em] text-text-muted">
								{item.index}
							</span>
						</div>

						<p
							class="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.24em] {pillar.accent}"
						>
							{item.tag}
						</p>
						<h3
							class="mt-3 font-display text-xl font-semibold uppercase tracking-wide text-text-primary"
						>
							{item.title}
						</h3>
						<p class="mt-3 text-sm leading-relaxed text-text-muted">{item.description}</p>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
