<script lang="ts">
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';
	import { assets } from '#lib/config/assets.ts';
	import { navHref } from '#lib/config/navigation.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import WishlistButton from './WishlistButton.svelte';

	let section = $state<HTMLElement | null>(null);
	let backLayer = $state<HTMLDivElement | null>(null);
	let midLayer = $state<HTMLSpanElement | null>(null);
	let frontLayer = $state<HTMLImageElement | null>(null);

	type ParallaxLayer = { element: HTMLElement; depth: number };

	onMount(() => {
		const sectionElement = section;
		if (!sectionElement) return;

		// Tiered depth: background drifts with the pointer, the oversized
		// wordmark counters it, and the character sits closest to the camera.
		const layers: ParallaxLayer[] = [
			{ element: backLayer, depth: 18 },
			{ element: midLayer, depth: -34 },
			{ element: frontLayer, depth: 46 }
		].filter((layer): layer is ParallaxLayer => layer.element !== null);

		const coarsePointer = window.matchMedia('(pointer: coarse)');
		const wideViewport = window.matchMedia('(min-width: 1024px)');
		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

		// Disabled on coarse pointers (touch / tablet), narrow viewports and
		// reduced motion. A device that reports no pointer at all (e.g. headless)
		// is treated as fine — it simply never fires pointer events.
		let enabled =
			wideViewport.matches && !coarsePointer.matches && !reduceMotion.matches;

		let targetX = 0;
		let targetY = 0;
		let currentX = 0;
		let currentY = 0;
		let frame = 0;

		const apply = () => {
			for (const { element, depth } of layers) {
				const x = (-currentX * depth).toFixed(2);
				const y = (-currentY * depth * 0.55).toFixed(2);
				element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
			}
		};

		// One rAF tick eases the layers toward the pointer and schedules the
		// next frame only while movement is still visible.
		const settle = () => {
			frame = 0;

			const distance = Math.max(Math.abs(targetX - currentX), Math.abs(targetY - currentY));

			if (distance < 0.0005) {
				currentX = targetX;
				currentY = targetY;
				apply();
				return;
			}

			currentX += (targetX - currentX) * 0.08;
			currentY += (targetY - currentY) * 0.08;
			apply();
			frame = requestAnimationFrame(settle);
		};

		const queue = () => {
			if (!frame) frame = requestAnimationFrame(settle);
		};

		const onPointerMove = (event: PointerEvent) => {
			if (!enabled || event.pointerType === 'touch') return;

			const rect = sectionElement.getBoundingClientRect();
			if (rect.width === 0 || rect.height === 0) return;

			targetX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
			targetY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
			queue();
		};

		const onPointerLeave = () => {
			if (!enabled) return;
			targetX = 0;
			targetY = 0;
			queue();
		};

		const reset = () => {
			if (frame) {
				cancelAnimationFrame(frame);
				frame = 0;
			}

			targetX = currentX = 0;
			targetY = currentY = 0;
			apply();
		};

		const syncCapability = () => {
			const next = wideViewport.matches && !coarsePointer.matches && !reduceMotion.matches;
			if (next === enabled) return;

			enabled = next;
			reset();
		};

		window.addEventListener('pointermove', onPointerMove, { passive: true });
		sectionElement.addEventListener('pointerleave', onPointerLeave, { passive: true });
		coarsePointer.addEventListener('change', syncCapability);
		wideViewport.addEventListener('change', syncCapability);
		reduceMotion.addEventListener('change', syncCapability);

		return () => {
			window.removeEventListener('pointermove', onPointerMove);
			sectionElement.removeEventListener('pointerleave', onPointerLeave);
			coarsePointer.removeEventListener('change', syncCapability);
			wideViewport.removeEventListener('change', syncCapability);
			reduceMotion.removeEventListener('change', syncCapability);
			if (frame) cancelAnimationFrame(frame);
		};
	});
</script>

<section
	bind:this={section}
	class="relative isolate flex min-h-[calc(100svh-var(--header-height))] flex-col justify-center overflow-visible border-b border-border bg-bg-base py-12 lg:py-0"
	aria-labelledby="hero-title"
>
	<!-- Layer 1 — megacorp backdrop, gradient scrim, scanlines and grain -->
	<div class="pointer-events-none absolute inset-0 -z-30 overflow-hidden" aria-hidden="true">
		<div bind:this={backLayer} data-parallax="back" class="absolute -inset-[6%] will-change-transform">
			<img
				src={asset(assets.heroBackdrop)}
				alt=""
				class="size-full object-cover"
				fetchpriority="high"
				decoding="async"
				draggable="false"
			/>
		</div>
		<div class="absolute inset-0 bg-linear-to-t from-bg-base/95 via-bg-base/60 to-bg-base/25"></div>
		<div class="absolute inset-0 bg-linear-to-r from-bg-base/95 via-bg-base/45 to-transparent"></div>
		<div class="scanlines absolute inset-0 opacity-35"></div>
		<div class="film-grain absolute inset-0 opacity-30"></div>
	</div>

	<!-- Layer 2 — oversized wordmark, behind the character -->
	<div
		class="pointer-events-none absolute inset-0 -z-20 flex items-center justify-center overflow-hidden"
		aria-hidden="true"
	>
		<div class="translate-y-14 lg:translate-y-0">
			<span bind:this={midLayer} data-parallax="mid" class="hero-wordmark block select-none whitespace-nowrap">
				HEXWORM
			</span>
		</div>
	</div>

	<!-- Copy -->
	<div class="container-shell relative z-10 w-full">
		<div class="hero-copy max-w-2xl lg:max-w-[34rem] xl:max-w-[36rem]">
			<p
				class="inline-flex items-center gap-2.5 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-accent-tech sm:text-[0.7rem]"
			>
				<span class="size-1.5 animate-pulse bg-accent-tech" aria-hidden="true"></span>
				{i18n.t('hero.micro')}
			</p>

			<h1
				id="hero-title"
				class="mt-5 font-display text-[clamp(2.6rem,5.2vw,4.25rem)] font-bold uppercase leading-[0.92] tracking-[-0.01em] text-text-primary"
			>
				{i18n.t('hero.title')}
			</h1>

			<p class="mt-6 max-w-xl text-sm leading-relaxed text-text-muted sm:text-base">
				{i18n.t('hero.lead')}
			</p>

			<div class="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
				<WishlistButton class="w-full sm:w-auto" />
				<a
					href={navHref('/characters')}
					class="inline-flex h-11 w-full items-center justify-center gap-2 border border-border bg-surface px-5 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-text-primary transition-colors hover:border-accent-tech/70 hover:text-accent-tech sm:w-auto"
				>
					{i18n.t('hero.secondaryCta')}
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
	</div>

	<!--
		Layer 3 — foreground operative. The frame is allowed to overflow
		(overflow-visible) and the art is scaled past its box so the head breaks
		out above the frame; `.page-shell` clips any horizontal spill.
	-->
	<div
		class="hero-stage pointer-events-none relative z-10 mx-auto mt-10 aspect-3/4 w-full max-w-[15rem] sm:max-w-[18rem] lg:absolute lg:inset-y-auto lg:right-[4%] lg:bottom-0 lg:mx-0 lg:mt-0 lg:h-[78%] lg:w-[38%] lg:max-w-none"
	>
		<div
			class="absolute left-1/2 top-[18%] -z-10 h-2/3 w-2/3 -translate-x-1/2 rounded-full bg-accent-primary/10 blur-[90px]"
		></div>
		<div class="hero-frame relative h-full w-full overflow-visible">
			<div class="hero-pop h-full w-full origin-bottom transition-transform duration-500 md:scale-105 lg:scale-[1.15]">
				<img
					bind:this={frontLayer}
					data-parallax="front"
					src={asset(assets.heroCharacter)}
					alt={i18n.t('hero.characterAlt')}
					class="h-full w-full object-contain object-bottom will-change-transform"
					draggable="false"
				/>
			</div>
		</div>
	</div>
</section>

<style>
	.hero-wordmark {
		font-family: var(--font-display);
		font-size: clamp(4.25rem, 15.5vw, 15rem);
		font-weight: 700;
		line-height: 0.78;
		letter-spacing: 0.02em;
		text-transform: uppercase;
		color: color-mix(in oklab, var(--color-text-primary) 6%, transparent);
		-webkit-text-stroke: 1px color-mix(in oklab, var(--color-text-muted) 30%, transparent);
		will-change: transform;
	}

	.hero-copy {
		animation: hero-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) 80ms both;
	}

	.hero-stage {
		animation: hero-rise 900ms cubic-bezier(0.22, 1, 0.36, 1) 160ms both;
	}

	@keyframes hero-rise {
		from {
			opacity: 0;
			transform: translate3d(0, 26px, 0);
		}
		to {
			opacity: 1;
			transform: translate3d(0, 0, 0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hero-copy,
		.hero-stage {
			animation: none;
		}
	}
</style>
