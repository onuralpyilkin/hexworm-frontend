<script lang="ts">
	import { navHref } from '#lib/config/navigation.ts';
	import { site } from '#lib/config/site.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';

	const copy = $derived(i18n.dictionary.developerBand);
</script>

<section class="border-b border-border bg-surface/30" aria-labelledby="developer-band-title">
	<div class="container-shell py-10 lg:py-12">
		<div class="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
			<div class="flex items-center gap-4">
				<span
					class="grid size-14 shrink-0 place-items-center border border-border bg-bg-base font-display text-lg font-bold tracking-[0.08em] text-accent-primary"
					aria-hidden="true"
				>
					OY
				</span>
				<div>
					<p class="font-mono text-[0.6rem] uppercase tracking-[0.26em] text-text-muted">
						{copy.kicker}
					</p>
					<h2
						id="developer-band-title"
						class="mt-1 font-display text-lg font-semibold tracking-[0.02em] text-text-primary"
					>
						{site.developer.name}
					</h2>
					<p class="text-xs text-text-muted">{i18n.t('footer.role')}</p>
				</div>
			</div>

			<p class="max-w-xl text-sm leading-relaxed text-text-muted lg:flex-1 lg:px-4">
				{copy.description}
			</p>

			<a
				href={navHref('/developer')}
				class="inline-flex h-11 shrink-0 items-center justify-center gap-2 border border-border px-5 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent-primary transition-colors hover:border-accent-primary/60 hover:text-text-primary"
			>
				{copy.cta}
				<svg class="size-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
					<path
						d="M1 8h12M9 3l5 5-5 5"
						stroke="currentColor"
						stroke-width="1.6"
						stroke-linecap="square"
					/>
				</svg>
			</a>
		</div>
	</div>
</section>
