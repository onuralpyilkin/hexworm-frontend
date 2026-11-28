<script lang="ts">
	import { i18n } from '#lib/i18n/index.svelte.ts';

	let { code = '01' }: { code?: string } = $props();

	const stack = ['Svelte 5 · runes', 'SvelteKit', 'Tailwind CSS v4', 'TypeScript'];
</script>

<section class="mx-auto w-full max-w-[var(--content-max)] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
	<div class="chamfer-card bg-border p-px">
		<div class="chamfer-card bg-surface">
			<div class="flex flex-col gap-6 p-6 sm:p-8">
				<div class="flex items-start justify-between gap-4">
					<div>
						<p
							class="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-accent-secondary"
						>
							{i18n.t('common.foundation')}
						</p>
						<h2
							class="mt-3 font-display text-xl font-semibold uppercase tracking-wide text-text-primary"
						>
							{i18n.t('common.placeholderTitle')}
						</h2>
					</div>
					<span
						class="shrink-0 border border-border px-2.5 py-1 font-mono text-[0.65rem] tracking-[0.2em] text-text-muted"
					>
						{code}
					</span>
				</div>

				<p class="max-w-2xl text-sm leading-relaxed text-text-muted">
					{i18n.t('common.placeholderBody')}
				</p>

				<ul class="flex flex-wrap gap-2">
					{#each stack as item (item)}
						<li
							class="border border-border/80 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-text-muted"
						>
							{item}
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</section>
