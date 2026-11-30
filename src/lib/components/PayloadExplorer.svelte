<script lang="ts">
	import {
		payloadCategories,
		payloadUpgrades,
		rarityLabelKeys,
		rarityStyles,
		type PayloadCategory
	} from '#lib/data/systems.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';

	let category = $state<PayloadCategory>('overclock');

	const copy = $derived(i18n.dictionary.systems.payloads);
	const filtered = $derived(
		payloadUpgrades.filter((upgrade) => upgrade.category === category)
	);
</script>

<section class="border-b border-border bg-bg-base py-16 sm:py-20 lg:py-24" aria-labelledby="payloads-title">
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
					id="payloads-title"
					class="mt-4 font-display text-3xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-text-primary sm:text-4xl lg:text-5xl"
				>
					{copy.title}
				</h2>
			</div>
			<p class="max-w-md text-sm leading-relaxed text-text-muted lg:text-right">{copy.intro}</p>
		</header>

		<!-- Mobile: edge-to-edge scrolling pills; desktop: a clean tab row. -->
		<div class="-mx-4 mt-9 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
			<div class="flex min-w-max gap-2" role="group" aria-label={copy.filterLabel}>
				{#each payloadCategories as item (item.id)}
					<button
						type="button"
						onclick={() => (category = item.id)}
						aria-pressed={category === item.id}
						class="inline-flex min-h-11 items-center border px-4 font-mono text-[0.68rem] uppercase tracking-[0.16em] transition-colors {category ===
						item.id
							? 'border-accent-primary bg-accent-primary text-bg-base'
							: 'border-border bg-surface text-text-muted hover:border-text-muted/60 hover:text-text-primary'}"
					>
						{i18n.t(item.labelKey)}
					</button>
				{/each}
			</div>
		</div>

		<div class="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
			{#each filtered as upgrade (upgrade.id)}
				{@const rarity = rarityStyles[upgrade.rarity]}
				<article class="chamfer-card bg-border p-px">
					<div class="chamfer-card flex h-full flex-col bg-surface p-6">
						<div class="flex items-center justify-between gap-3">
							<span class="font-mono text-[0.62rem] tracking-[0.22em] text-text-muted">
								{upgrade.tag}
							</span>
							<span
								class="border px-2 py-0.5 font-mono text-[0.56rem] uppercase tracking-[0.16em] {rarity.text} {rarity.border}"
							>
								{i18n.t(rarityLabelKeys[upgrade.rarity])}
							</span>
						</div>

						<h3
							class="mt-6 font-display text-lg font-semibold uppercase tracking-wide text-text-primary"
						>
							{i18n.t(upgrade.titleKey)}
						</h3>
						<p class="mt-2 text-sm leading-relaxed text-text-muted">
							{i18n.t(upgrade.effectKey)}
						</p>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
