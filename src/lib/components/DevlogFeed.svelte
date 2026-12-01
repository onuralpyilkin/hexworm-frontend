<script lang="ts">
	import { devlogEntries, devlogStatusStyles } from '#lib/data/developer.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';

	const copy = $derived(i18n.dictionary.developer.devlog);
</script>

<section
	class="border-b border-border bg-surface/20 py-16 sm:py-20 lg:py-24"
	aria-labelledby="devlog-title"
>
	<div class="container-shell">
		<header class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
			<div>
				<p
					class="inline-flex items-center gap-2.5 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-accent-secondary"
				>
					<span class="size-1.5 bg-accent-secondary" aria-hidden="true"></span>
					{copy.eyebrow}
				</p>
				<h2
					id="devlog-title"
					class="mt-4 font-display text-3xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-text-primary sm:text-4xl lg:text-5xl"
				>
					{copy.title}
				</h2>
			</div>
			<p class="max-w-md text-sm leading-relaxed text-text-muted lg:text-right">{copy.intro}</p>
		</header>

		<div class="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-2 lg:gap-5">
			{#each devlogEntries as entry (entry.id)}
				{@const status = devlogStatusStyles[entry.status]}
				<article class="chamfer-card bg-border p-px">
					<div class="chamfer-card flex h-full flex-col bg-surface p-6 sm:p-7">
						<div class="flex items-center justify-between gap-3">
							<span class="font-mono text-[0.62rem] tracking-[0.22em] text-text-muted">
								{entry.code}
							</span>
							<span
								class="inline-flex items-center gap-2 border px-2 py-1 font-mono text-[0.56rem] uppercase tracking-[0.16em] {status.text} {status.border}"
							>
								<span class="size-1.5 {status.dot}" aria-hidden="true"></span>
								{i18n.t(status.labelKey)}
							</span>
						</div>

						<h3
							class="mt-6 font-display text-xl font-semibold uppercase tracking-wide text-text-primary"
						>
							{i18n.t(entry.titleKey)}
						</h3>
						<p class="mt-3 text-sm leading-relaxed text-text-muted">
							{i18n.t(entry.bodyKey)}
						</p>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
