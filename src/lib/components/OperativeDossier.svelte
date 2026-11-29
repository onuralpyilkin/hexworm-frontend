<script lang="ts">
	import { accentStyles, type Operative } from '#lib/data/operatives.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';

	let { operative }: { operative: Operative } = $props();

	const accent = $derived(accentStyles[operative.accent]);
	const copy = $derived(i18n.dictionary.operatives);
</script>

<aside class="chamfer-card mt-14 bg-border p-px lg:mt-16" aria-live="polite">
	<div class="chamfer-card bg-surface p-6 sm:p-8">
		<div class="flex flex-wrap items-center gap-x-4 gap-y-2">
			<span class="size-2 {accent.bg}" aria-hidden="true"></span>
			<p class="font-mono text-[0.6rem] uppercase tracking-[0.24em] {accent.text}">
				{copy.activeLabel}
			</p>
			<span class="hidden h-3 w-px bg-border sm:block" aria-hidden="true"></span>
			<p class="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-text-muted">
				{operative.code}
			</p>
		</div>

		<div class="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-6">
			<div class="lg:col-span-4">
				<h3
					class="font-display text-3xl font-bold uppercase leading-none tracking-[0.02em] text-text-primary"
				>
					{operative.name}
				</h3>
				<p class="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-text-muted">
					{copy.classLabel}
					<span class="text-text-primary">· {i18n.t(operative.classKey)}</span>
				</p>
				<p class="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-text-muted">
					{copy.weaponLabel}
					<span class="text-text-primary">· {i18n.t(operative.weaponKey)}</span>
				</p>
			</div>

			<div
				class="border-t border-border/70 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0"
			>
				<p class="font-mono text-[0.6rem] uppercase tracking-[0.24em] {accent.text}">
					{copy.signatureLabel}
				</p>
				<p class="mt-2 font-display text-lg font-semibold uppercase tracking-wide text-text-primary">
					{i18n.t(operative.signatureKey)}
				</p>
				<p class="mt-2 text-sm leading-relaxed text-text-muted">
					{i18n.t(operative.signatureDescriptionKey)}
				</p>
			</div>

			<div
				class="border-t border-border/70 pt-6 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0"
			>
				<p class="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-text-muted">
					{copy.loadoutLabel}
				</p>
				<p class="mt-2 text-sm leading-relaxed text-text-primary">
					{i18n.t(operative.loadoutKey)}
				</p>
			</div>
		</div>
	</div>
</aside>
