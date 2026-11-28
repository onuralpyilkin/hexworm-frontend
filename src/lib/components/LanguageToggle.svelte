<script lang="ts">
	import { i18n } from '#lib/i18n/index.svelte.ts';

	let { class: className = '' }: { class?: string } = $props();
</script>

<button
	type="button"
	onclick={() => i18n.toggle()}
	aria-label={i18n.t('actions.switchLanguage')}
	class="inline-flex h-11 shrink-0 items-center gap-1.5 border border-border bg-surface px-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.16em] transition-colors hover:border-accent-tech/60 {className}"
>
	<span
		lang="en"
		class="transition-colors {i18n.locale === 'en' ? 'text-accent-primary' : 'text-text-muted'}"
	>
		EN
	</span>
	<span class="text-border" aria-hidden="true">/</span>
	<span
		lang="tr"
		class="transition-colors {i18n.locale === 'tr' ? 'text-accent-primary' : 'text-text-muted'}"
	>
		TR
	</span>
</button>
