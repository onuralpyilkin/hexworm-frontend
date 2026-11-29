<script lang="ts">
	import { asset } from '$app/paths';
	import { accentStyles, statRows, type Operative } from '#lib/data/operatives.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';

	let {
		operative,
		active,
		onSelect
	}: {
		operative: Operative;
		active: boolean;
		onSelect: (id: Operative['id']) => void;
	} = $props();

	const accent = $derived(accentStyles[operative.accent]);
</script>

<article class="group relative flex h-full flex-col pt-20 sm:pt-24 lg:pt-28">
	<!-- Art sits outside the clipped card so it can break above the top edge. -->
	<div class="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center" aria-hidden="true">
		<img
			src={asset(operative.art)}
			alt=""
			class="h-60 w-auto object-contain opacity-90 transition-[transform,opacity] duration-300 group-hover:opacity-100 motion-safe:group-hover:-translate-y-1.5 {active
				? 'opacity-100'
				: ''} sm:h-64 lg:h-68"
			draggable="false"
		/>
	</div>

	<button
		type="button"
		onclick={() => onSelect(operative.id)}
		aria-pressed={active}
		class="chamfer-card relative flex h-full w-full flex-col p-px text-left transition-transform duration-300 motion-safe:group-hover:-translate-y-1.5 {active
			? accent.bg
			: 'bg-border'}"
	>
		<span class="chamfer-card flex h-full w-full flex-col bg-surface px-6 pb-7 pt-44 sm:pt-48 lg:pt-52">
			<span class="flex items-center justify-between gap-3">
				<span class="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-text-muted">
					{operative.code}
				</span>
				<span
					class="inline-flex items-center gap-2 border px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.16em] {active
						? `${accent.text} ${accent.border}`
						: 'border-border text-text-muted'}"
				>
					<span class="size-1.5 {active ? accent.bg : 'bg-text-muted'}" aria-hidden="true"></span>
					{i18n.t(operative.classKey)}
				</span>
			</span>

			<span
				class="mt-5 font-display text-3xl font-bold uppercase leading-none tracking-[0.02em] text-text-primary"
			>
				{operative.name}
			</span>
			<span class="mt-2 font-mono text-[0.66rem] uppercase tracking-[0.18em] {accent.text}">
				{i18n.t(operative.weaponKey)}
			</span>

			<span class="mt-5 text-sm leading-relaxed text-text-muted">{i18n.t(operative.bioKey)}</span>

			<span class="mt-7 block border-t border-border/80 pt-5">
				{#each statRows as stat (stat.id)}
					<span class="block">
						<span
							class="flex items-center justify-between font-mono text-[0.58rem] uppercase tracking-[0.18em] text-text-muted"
						>
							<span>{i18n.t(stat.labelKey)}</span>
							<span class="text-text-primary">{operative.stats[stat.id]}</span>
						</span>
						<span
							class="mt-1.5 block h-1 w-full bg-border/80"
							role="meter"
							aria-label={i18n.t(stat.labelKey)}
							aria-valuemin="0"
							aria-valuemax="100"
							aria-valuenow={operative.stats[stat.id]}
						>
							<span
								class="block h-full transition-[width] duration-500 {accent.bg}"
								style="width: {operative.stats[stat.id]}%"
							></span>
						</span>
					</span>
				{/each}
			</span>
		</span>
	</button>
</article>
