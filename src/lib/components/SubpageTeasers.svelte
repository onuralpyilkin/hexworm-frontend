<script lang="ts">
	import { navHref } from '#lib/config/navigation.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';

	const cards = [
		{
			key: 'characters',
			href: '/characters',
			accent: 'text-accent-primary',
			halo: 'bg-accent-primary/10',
			border: 'hover:bg-accent-primary/50'
		},
		{
			key: 'systems',
			href: '/systems',
			accent: 'text-accent-tech',
			halo: 'bg-accent-tech/10',
			border: 'hover:bg-accent-tech/50'
		}
	] as const;

	const copy = $derived(i18n.dictionary.teasers);
</script>

<section class="border-b border-border bg-surface/20 py-16 sm:py-20" aria-labelledby="teasers-title">
	<div class="container-shell">
		<header class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
			<div>
				<p class="inline-flex items-center gap-2.5 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-accent-tech">
					<span class="size-1.5 bg-accent-tech" aria-hidden="true"></span>
					{copy.eyebrow}
				</p>
				<h2
					id="teasers-title"
					class="mt-4 font-display text-3xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-text-primary sm:text-4xl"
				>
					{copy.title}
				</h2>
			</div>
		</header>

		<div class="mt-9 grid gap-4 md:grid-cols-2">
			{#each cards as card (card.key)}
				{@const item = copy.items[card.key]}
				<a
					href={navHref(card.href)}
					class="chamfer-card group bg-border p-px transition-colors duration-200 {card.border}"
				>
					<div class="chamfer-card relative flex h-full flex-col overflow-hidden bg-surface p-6 sm:p-8">
						<div
							class="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full blur-[70px] {card.halo}"
							aria-hidden="true"
						></div>

						<p class="relative font-mono text-[0.62rem] uppercase tracking-[0.24em] text-text-muted">
							{item.kicker}
						</p>
						<h3
							class="relative mt-3 font-display text-2xl font-semibold uppercase tracking-wide text-text-primary"
						>
							{item.title}
						</h3>
						<p class="relative mt-3 max-w-md text-sm leading-relaxed text-text-muted">
							{item.description}
						</p>

						<span
							class="relative mt-7 inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] {card.accent}"
						>
							{item.cta}
							<svg
								class="size-3.5 transition-transform duration-150 group-hover:translate-x-1"
								viewBox="0 0 16 16"
								fill="none"
								aria-hidden="true"
							>
								<path
									d="M1 8h12M9 3l5 5-5 5"
									stroke="currentColor"
									stroke-width="1.6"
									stroke-linecap="square"
								/>
							</svg>
						</span>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>
