<script lang="ts">
	import { asset } from '$app/paths';
	import { spireSectors, type SectorAccent } from '#lib/data/systems.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';

	const copy = $derived(i18n.dictionary.systems.spires);

	const accentClasses: Record<SectorAccent, string> = {
		tech: 'border-accent-tech/50 text-accent-tech',
		secondary: 'border-accent-secondary/50 text-accent-secondary'
	};
</script>

<section class="border-b border-border bg-surface/20 py-16 sm:py-20 lg:py-24" aria-labelledby="spires-title">
	<div class="container-shell">
		<header class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
			<div>
				<p
					class="inline-flex items-center gap-2.5 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-accent-tech"
				>
					<span class="size-1.5 bg-accent-tech" aria-hidden="true"></span>
					{copy.eyebrow}
				</p>
				<h2
					id="spires-title"
					class="mt-4 font-display text-3xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-text-primary sm:text-4xl lg:text-5xl"
				>
					{copy.title}
				</h2>
			</div>
			<p class="max-w-md text-sm leading-relaxed text-text-muted lg:text-right">{copy.intro}</p>
		</header>

		<div class="mt-10 grid gap-4 lg:grid-cols-2 lg:gap-5">
			{#each spireSectors as sector (sector.id)}
				<article class="group chamfer-card bg-border p-px">
					<div class="chamfer-card relative isolate overflow-hidden bg-bg-base">
						<img
							src={asset(sector.art)}
							alt=""
							class="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
							loading="lazy"
							draggable="false"
						/>
						<div
							class="absolute inset-0 -z-10 bg-linear-to-t from-bg-base/95 via-bg-base/35 to-transparent"
						></div>
						<div class="film-grain absolute inset-0 -z-10 opacity-20"></div>
						<div class="scanlines absolute inset-0 -z-10 opacity-20"></div>

						<div class="relative flex min-h-88 flex-col justify-between gap-16 p-6 sm:min-h-104 sm:p-8">
							<div class="flex items-start justify-between gap-3">
								<p
									class="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-text-muted"
								>
									{i18n.t(sector.codeKey)}
								</p>
								<span
									class="border bg-bg-base/70 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] backdrop-blur-sm {accentClasses[
										sector.accent
									]}"
								>
									{i18n.t('systems.spires.threatLabel')} · {i18n.t(sector.threatKey)}
								</span>
							</div>

							<div>
								<h3
									class="font-display text-2xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-text-primary sm:text-3xl"
								>
									{i18n.t(sector.titleKey)}
								</h3>
								<p
									class="mt-4 font-mono text-[0.58rem] uppercase tracking-[0.24em] text-text-muted"
								>
									{i18n.t('systems.spires.hazardLabel')}
								</p>
								<p class="mt-2 max-w-md text-sm leading-relaxed text-text-muted">
									{i18n.t(sector.hazardKey)}
								</p>
							</div>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
