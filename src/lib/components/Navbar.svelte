<script lang="ts">
	import { page } from '$app/state';
	import { navHref, navItems } from '#lib/config/navigation.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { fade } from 'svelte/transition';
	import LanguageToggle from './LanguageToggle.svelte';
	import WishlistButton from './WishlistButton.svelte';
	import Wordmark from './Wordmark.svelte';

	let menuOpen = $state(false);
	let closeButton = $state<HTMLButtonElement | null>(null);

	const activeRoute = $derived(page.route.id);

	function closeMenu(): void {
		menuOpen = false;
	}

	// Drawer behaviour: lock page scroll and move focus into the dialog while open.
	$effect(() => {
		if (!menuOpen) return;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		closeButton?.focus();

		return () => {
			document.body.style.overflow = previousOverflow;
		};
	});

	// Close the drawer if the viewport grows past the mobile breakpoint.
	$effect(() => {
		if (!menuOpen) return;

		const query = window.matchMedia('(min-width: 64rem)');
		const handleChange = () => {
			if (query.matches) closeMenu();
		};

		query.addEventListener('change', handleChange);
		return () => query.removeEventListener('change', handleChange);
	});
</script>

<svelte:window
	onkeydown={(event) => {
		if (event.key === 'Escape') closeMenu();
	}}
/>

<header class="sticky top-0 z-50 border-b border-border/80 bg-bg-base/85 backdrop-blur-md">
	<div
		class="mx-auto flex h-[var(--header-height)] w-full max-w-[var(--content-max)] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8"
	>
		<Wordmark />

		<nav class="hidden lg:block" aria-label={i18n.t('nav.menu.label')}>
			<ul class="flex items-center gap-1">
				{#each navItems as item (item.href)}
					{@const active = activeRoute === item.href}
					<li>
						<a
							href={navHref(item.href)}
							aria-current={active ? 'page' : undefined}
							class="group relative inline-flex items-center px-3 py-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] transition-colors {active
								? 'text-accent-primary'
								: 'text-text-muted hover:text-text-primary'}"
						>
							{i18n.t(item.labelKey)}
							<span
								class="absolute inset-x-3 bottom-0 h-px origin-left bg-accent-primary transition-transform duration-200 {active
									? 'scale-x-100'
									: 'scale-x-0 group-hover:scale-x-100'}"
								aria-hidden="true"
							></span>
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="hidden items-center gap-2 lg:flex">
			<LanguageToggle />
			<WishlistButton />
		</div>

		<button
			type="button"
			class="grid size-11 shrink-0 place-items-center border border-border text-text-primary transition-colors hover:border-accent-tech/60 lg:hidden"
			onclick={() => (menuOpen = true)}
			aria-expanded={menuOpen}
			aria-controls="mobile-navigation"
			aria-label={i18n.t('nav.menu.open')}
		>
			<span class="relative block h-3 w-5" aria-hidden="true">
				<span class="absolute inset-x-0 top-0 h-px bg-current"></span>
				<span class="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current"></span>
				<span class="absolute inset-x-0 bottom-0 h-px bg-current"></span>
			</span>
		</button>
	</div>
</header>

{#if menuOpen}
	<div
		id="mobile-navigation"
		class="fixed inset-0 z-[60] lg:hidden"
		role="dialog"
		aria-modal="true"
		aria-label={i18n.t('nav.menu.label')}
		transition:fade={{ duration: 120 }}
	>
		<div class="flex h-full flex-col bg-bg-base">
			<div
				class="flex h-[var(--header-height)] shrink-0 items-center justify-between border-b border-border px-4 sm:px-6"
			>
				<Wordmark />
				<button
					bind:this={closeButton}
					type="button"
					onclick={closeMenu}
					class="grid size-11 place-items-center border border-border text-text-primary transition-colors hover:border-accent-secondary/70"
					aria-label={i18n.t('nav.menu.close')}
				>
					<svg class="size-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
						<path
							d="m2 2 12 12M14 2 2 14"
							stroke="currentColor"
							stroke-width="1.6"
							stroke-linecap="square"
						/>
					</svg>
				</button>
			</div>

			<nav
				class="flex-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-6"
				aria-label={i18n.t('nav.menu.label')}
			>
				<ul class="flex flex-col">
					{#each navItems as item, index (item.href)}
						{@const active = activeRoute === item.href}
						<li>
							<a
								href={navHref(item.href)}
								onclick={closeMenu}
								aria-current={active ? 'page' : undefined}
								class="group flex items-center justify-between gap-4 border-b border-border/60 py-4"
							>
								<span
									class="font-display text-2xl font-semibold uppercase tracking-wide transition-colors {active
										? 'text-accent-primary'
										: 'text-text-primary group-hover:text-accent-primary'}"
								>
									{i18n.t(item.labelKey)}
								</span>
								<span class="font-mono text-[0.65rem] tracking-[0.2em] text-text-muted">
									{String(index + 1).padStart(2, '0')}
								</span>
							</a>
						</li>
					{/each}
				</ul>
			</nav>

			<div class="shrink-0 border-t border-border p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
				<div class="flex items-center gap-3 sm:px-2">
					<LanguageToggle />
					<WishlistButton block />
				</div>
			</div>
		</div>
	</div>
{/if}
