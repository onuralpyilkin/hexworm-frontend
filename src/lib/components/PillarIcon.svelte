<script lang="ts">
	let { name }: { name: 'combat' | 'payloads' | 'spires' } = $props();
</script>

<svg
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="1.5"
	stroke-linecap="square"
	stroke-linejoin="miter"
	class="size-6"
	aria-hidden="true"
>
	{#if name === 'combat'}
		<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
	{:else if name === 'payloads'}
		<path d="M12 3 4 7.5v9L12 21l8-4.5v-9Z" />
		<path d="M8 12 12 14.5 16 12M12 5.5v4" />
	{:else}
		<path d="M4 21V11h4v10M10 21V4h4v17M16 21v-7h4v7" />
		<path d="M3 21h18" />
	{/if}
</svg>
