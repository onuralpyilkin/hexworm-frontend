<script lang="ts">
	import { i18n } from '#lib/i18n/index.svelte.ts';

	let { block = false, class: className = '' }: { block?: boolean; class?: string } = $props();
</script>

<button
	type="button"
	class="chamfer-button group inline-flex h-11 items-center justify-center gap-2 bg-accent-primary px-5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-bg-base transition duration-150 hover:brightness-110 active:brightness-95 {block
		? 'w-full'
		: ''} {className}"
>
	<span>{i18n.t('actions.wishlist')}</span>
	<svg
		class="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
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
</button>
