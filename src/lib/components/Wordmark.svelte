<script lang="ts">
	import { navHref } from '#lib/config/navigation.ts';

	let { class: className = '' }: { class?: string } = $props();
</script>

<a href={navHref('/')} class="group inline-flex items-center gap-2.5 {className}">
	<svg viewBox="0 0 32 32" class="size-8 shrink-0" fill="none" aria-hidden="true">
		<path
			d="M16 2.6 27.6 9.3v13.4L16 29.4 4.4 22.7V9.3Z"
			class="text-accent-primary"
			stroke="currentColor"
			stroke-width="1.4"
		/>
		<path
			d="M16 8.4 22.4 12v7L16 22.6 9.6 19v-7Z"
			class="fill-accent-primary"
			fill-opacity="0.12"
			stroke="currentColor"
			stroke-opacity="0.5"
			stroke-width="1"
		/>
		<circle cx="16" cy="15.5" r="1.9" class="fill-accent-secondary" />
	</svg>
	<span class="font-display text-lg font-bold uppercase leading-none tracking-[0.2em] text-text-primary">
		HEX<span class="text-accent-primary">WORM</span>
	</span>
</a>
