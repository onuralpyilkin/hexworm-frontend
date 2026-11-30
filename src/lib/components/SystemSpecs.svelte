<script lang="ts">
	import { specRows } from '#lib/data/media.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import type { TranslationKey } from '#lib/i18n/en.ts';

	const copy = $derived(i18n.dictionary.media.specs);

	const columns: { id: 'minimum' | 'recommended'; titleKey: TranslationKey; highlighted: boolean }[] = [
		{ id: 'minimum', titleKey: 'media.specs.columns.minimum', highlighted: false },
		{ id: 'recommended', titleKey: 'media.specs.columns.recommended', highlighted: true }
	];
</script>

<section
	class="border-b border-border bg-surface/20 py-16 sm:py-20 lg:py-24"
	aria-labelledby="system-specs-title"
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
					id="system-specs-title"
					class="mt-4 font-display text-3xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-text-primary sm:text-4xl lg:text-5xl"
				>
					{copy.title}
				</h2>
			</div>
			<p class="max-w-md text-sm leading-relaxed text-text-muted lg:text-right">{copy.intro}</p>
		</header>

		<!-- Desktop / tablet: semantic comparison table -->
		<div class="chamfer-card mt-10 hidden bg-border p-px md:block">
			<div class="chamfer-card overflow-hidden bg-surface">
				<table class="w-full border-collapse text-left">
					<caption class="sr-only">{copy.title}</caption>
					<thead>
						<tr class="border-b border-border bg-bg-base/40">
							<th
								scope="col"
								class="w-[20%] px-6 py-4 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-text-muted"
							>
								{copy.columns.spec}
							</th>
							<th
								scope="col"
								class="w-[40%] px-6 py-4 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-text-muted"
							>
								{copy.columns.minimum}
							</th>
							<th
								scope="col"
								class="w-[40%] px-6 py-4 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-accent-primary"
							>
								{copy.columns.recommended}
							</th>
						</tr>
					</thead>
					<tbody>
						{#each specRows as row (row.id)}
							<tr class="border-b border-border/60 last:border-b-0">
								<th
									scope="row"
									class="px-6 py-4 align-top font-mono text-[0.62rem] uppercase tracking-[0.16em] text-text-muted"
								>
									{i18n.t(row.labelKey)}
								</th>
								<td class="px-6 py-4 align-top text-sm leading-relaxed text-text-muted">
									{row.minimum}
								</td>
								<td
									class="bg-accent-primary/5 px-6 py-4 align-top text-sm leading-relaxed text-text-primary"
								>
									{row.recommended}
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>

		<!-- Mobile: two stacked specification cards -->
		<div class="mt-8 grid gap-4 md:hidden">
			{#each columns as column (column.id)}
				<article class="chamfer-card {column.highlighted ? 'bg-accent-primary/50' : 'bg-border'} p-px">
					<div class="chamfer-card bg-surface p-6">
						<div class="flex items-center justify-between gap-3">
							<h3
								class="font-display text-lg font-semibold uppercase tracking-wide {column.highlighted
									? 'text-accent-primary'
									: 'text-text-primary'}"
							>
								{i18n.t(column.titleKey)}
							</h3>
							<span class="font-mono text-[0.58rem] tracking-[0.18em] text-text-muted">
								{column.highlighted ? '02' : '01'}
							</span>
						</div>

						<dl class="mt-5">
							{#each specRows as row (row.id)}
								<div
									class="flex items-start justify-between gap-5 border-b border-border/60 py-3 last:border-b-0"
								>
									<dt
										class="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-text-muted"
									>
										{i18n.t(row.labelKey)}
									</dt>
									<dd
										class="min-w-0 text-right text-xs leading-relaxed {column.highlighted
											? 'text-text-primary'
											: 'text-text-muted'}"
									>
										{row[column.id]}
									</dd>
								</div>
							{/each}
						</dl>
					</div>
				</article>
			{/each}
		</div>

		<p class="mt-6 max-w-3xl font-mono text-[0.62rem] leading-relaxed tracking-[0.04em] text-text-muted">
			{copy.footnote}
		</p>
	</div>
</section>
