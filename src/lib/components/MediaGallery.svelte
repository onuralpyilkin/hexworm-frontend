<script lang="ts">
	import { asset } from '$app/paths';
	import { galleryItems, type GalleryCategory } from '#lib/data/media.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';

	let activeIndex = $state<number | null>(null);
	let closeButton = $state<HTMLButtonElement | null>(null);
	let panel = $state<HTMLDivElement | null>(null);
	let lastTrigger: HTMLElement | null = null;

	const categoryLabelKeys: Record<GalleryCategory, 'media.gallery.categories.environment' | 'media.gallery.categories.operative'> = {
		environment: 'media.gallery.categories.environment',
		operative: 'media.gallery.categories.operative'
	};

	const categoryStyles: Record<GalleryCategory, { text: string; border: string }> = {
		environment: { text: 'text-accent-tech', border: 'border-accent-tech/50' },
		operative: { text: 'text-accent-primary', border: 'border-accent-primary/50' }
	};

	const copy = $derived(i18n.dictionary.media.gallery);
	const total = galleryItems.length;
	const activeItem = $derived(activeIndex === null ? null : galleryItems[activeIndex]);
	const activeStyle = $derived(categoryStyles[activeItem?.category ?? 'environment']);
	const activeCategory = $derived(
		activeItem ? i18n.t(categoryLabelKeys[activeItem.category]) : ''
	);

	function open(index: number, event: MouseEvent): void {
		lastTrigger = event.currentTarget as HTMLElement;
		activeIndex = index;
	}

	function close(): void {
		activeIndex = null;
		lastTrigger?.focus();
		lastTrigger = null;
	}

	function step(delta: number): void {
		if (activeIndex === null) return;
		activeIndex = (activeIndex + delta + total) % total;
	}

	function handleKeydown(event: KeyboardEvent): void {
		if (activeIndex === null) return;

		if (event.key === 'Escape') {
			close();
			return;
		}

		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			step(-1);
			return;
		}

		if (event.key === 'ArrowRight') {
			event.preventDefault();
			step(1);
			return;
		}

		if (event.key === 'Tab' && panel) {
			const focusable = [...panel.querySelectorAll<HTMLElement>('button:not([disabled])')];
			if (focusable.length === 0) return;

			const first = focusable[0];
			const last = focusable[focusable.length - 1];

			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		}
	}

	// Lock page scroll and move focus into the viewer while it is open.
	$effect(() => {
		if (activeIndex === null) return;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		closeButton?.focus();

		return () => {
			document.body.style.overflow = previousOverflow;
		};
	});
</script>

<svelte:window onkeydown={handleKeydown} />

<section
	class="border-b border-border bg-bg-base py-16 sm:py-20 lg:py-24"
	aria-labelledby="media-gallery-title"
>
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
					id="media-gallery-title"
					class="mt-4 font-display text-3xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-text-primary sm:text-4xl lg:text-5xl"
				>
					{copy.title}
				</h2>
			</div>
			<p class="max-w-md text-sm leading-relaxed text-text-muted lg:text-right">{copy.intro}</p>
		</header>

		<div class="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5">
			{#each galleryItems as item, index (item.id)}
				{@const style = categoryStyles[item.category]}
				<button
					type="button"
					onclick={(event) => open(index, event)}
					class="chamfer-card group block bg-border p-px text-left transition-colors hover:bg-accent-tech/50"
				>
					<span class="chamfer-card block overflow-hidden bg-surface">
						<span class="relative block aspect-[4/3] overflow-hidden bg-bg-base">
							{#if item.category === 'operative'}
								<span class="absolute inset-0 bg-surface"></span>
							{/if}
							<img
								src={asset(item.asset)}
								alt=""
								class="relative size-full transition-transform duration-500 motion-safe:group-hover:scale-[1.03] {item.orientation ===
								'portrait'
									? 'object-contain p-5'
									: 'object-cover'}"
								draggable="false"
								loading="lazy"
							/>
							<span
								class="absolute inset-0 bg-linear-to-t from-bg-base/70 via-transparent to-transparent"
							></span>
							<span
								class="absolute left-3 top-3 border bg-bg-base/80 px-2 py-1 font-mono text-[0.56rem] uppercase tracking-[0.16em] backdrop-blur-sm {style.text} {style.border}"
							>
								{i18n.t(categoryLabelKeys[item.category])}
							</span>
						</span>

						<span class="flex items-start justify-between gap-3 px-4 py-4">
							<span class="min-w-0">
								<span
									class="block font-display text-lg font-semibold uppercase tracking-wide text-text-primary"
								>
									{i18n.t(item.titleKey)}
								</span>
								<span class="mt-1 block text-xs leading-relaxed text-text-muted">
									{i18n.t(item.captionKey)}
								</span>
							</span>
							<span class="font-mono text-[0.58rem] tracking-[0.18em] text-text-muted">
								{String(index + 1).padStart(2, '0')}
							</span>
						</span>
					</span>
				</button>
			{/each}
		</div>
	</div>
</section>

{#if activeItem}
	<div class="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6">
		<button
			type="button"
			tabindex="-1"
			aria-label={i18n.t('media.gallery.lightbox.close')}
			class="absolute inset-0 cursor-default bg-bg-base/90 backdrop-blur-sm"
			onclick={close}
		></button>

		<div
			bind:this={panel}
			role="dialog"
			aria-modal="true"
			aria-labelledby="media-lightbox-title"
			class="relative flex max-h-[calc(100svh-1.5rem)] w-full max-w-5xl flex-col border border-border bg-surface shadow-2xl"
		>
			<div class="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
				<p class="font-mono text-[0.6rem] uppercase tracking-[0.24em] {activeStyle.text}">
					{activeCategory}
				</p>
				<button
					bind:this={closeButton}
					type="button"
					onclick={close}
					aria-label={i18n.t('media.gallery.lightbox.close')}
					class="grid size-11 place-items-center border border-border text-text-primary transition-colors hover:border-accent-secondary/70 hover:text-accent-secondary"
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

			<div class="flex min-h-0 flex-1 items-center justify-center bg-bg-base p-3 sm:p-6">
				<img
					src={asset(activeItem.asset)}
					alt={i18n.t(activeItem.titleKey)}
					class="max-h-[58svh] w-auto max-w-full object-contain"
					draggable="false"
				/>
			</div>

			<div class="border-t border-border px-4 py-4">
				<div class="flex flex-wrap items-end justify-between gap-4">
					<div class="min-w-0">
						<h2
							id="media-lightbox-title"
							class="font-display text-xl font-semibold uppercase tracking-wide text-text-primary"
						>
							{i18n.t(activeItem.titleKey)}
						</h2>
						<p class="mt-1 max-w-2xl text-sm text-text-muted">
							{i18n.t(activeItem.captionKey)}
						</p>
					</div>

					<div class="flex items-center gap-2">
						<button
							type="button"
							onclick={() => step(-1)}
							aria-label={i18n.t('media.gallery.lightbox.previous')}
							class="grid size-11 place-items-center border border-border text-text-muted transition-colors hover:border-accent-tech/70 hover:text-accent-tech"
						>
							<svg class="size-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
								<path
									d="M15 8H3M7 3 2 8l5 5"
									stroke="currentColor"
									stroke-width="1.6"
									stroke-linecap="square"
								/>
							</svg>
						</button>

						<span class="min-w-16 text-center font-mono text-[0.6rem] tracking-[0.18em] text-text-muted">
							{String((activeIndex ?? 0) + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
						</span>

						<button
							type="button"
							onclick={() => step(1)}
							aria-label={i18n.t('media.gallery.lightbox.next')}
							class="grid size-11 place-items-center border border-border text-text-muted transition-colors hover:border-accent-tech/70 hover:text-accent-tech"
						>
							<svg class="size-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
								<path
									d="M1 8h12M9 3l5 5-5 5"
									stroke="currentColor"
									stroke-width="1.6"
									stroke-linecap="square"
								/>
							</svg>
						</button>
					</div>
				</div>
			</div>
		</div>
	</div>
{/if}
