<script lang="ts">
	import { navHref, navItems } from '#lib/config/navigation.ts';
	import { site } from '#lib/config/site.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import type { TranslationKey } from '#lib/i18n/en.ts';
	import Wordmark from './Wordmark.svelte';

	const year = new Date().getFullYear();

	const contactLinks: { labelKey: TranslationKey; href: string; external: boolean }[] = [
		{ labelKey: 'footer.email', href: site.contact.emailHref, external: false },
		{ labelKey: 'footer.github', href: site.contact.github, external: true },
		{ labelKey: 'footer.linkedin', href: site.contact.linkedin, external: true }
	];
</script>

<footer class="border-t border-border bg-bg-base">
	<div class="mx-auto w-full max-w-[var(--content-max)] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
		<div class="grid gap-10 lg:grid-cols-12 lg:gap-8">
			<div class="lg:col-span-5">
				<Wordmark />
				<p class="mt-5 max-w-sm text-sm leading-relaxed text-text-muted">
					{i18n.t('footer.tagline')}
				</p>
			</div>

			<nav class="lg:col-span-3" aria-label={i18n.t('footer.explore')}>
				<h2 class="font-mono text-[0.65rem] font-medium uppercase tracking-[0.28em] text-text-muted">
					{i18n.t('footer.explore')}
				</h2>
				<ul class="mt-4 space-y-2.5">
					{#each navItems as item (item.href)}
						<li>
							<a
								href={navHref(item.href)}
								class="text-sm text-text-primary/80 transition-colors hover:text-accent-primary"
							>
								{i18n.t(item.labelKey)}
							</a>
						</li>
					{/each}
				</ul>
			</nav>

			<div class="lg:col-span-4">
				<h2 class="font-mono text-[0.65rem] font-medium uppercase tracking-[0.28em] text-text-muted">
					{i18n.t('footer.developer')}
				</h2>
				<p class="mt-4 font-display text-base font-semibold tracking-[0.02em] text-text-primary">
					{site.developer.name}
				</p>
				<p class="mt-1 text-xs text-text-muted">{i18n.t('footer.role')}</p>

				<ul class="mt-4 flex flex-wrap gap-x-4 gap-y-2">
					{#each contactLinks as link (link.labelKey)}
						<li>
							<a
								href={link.href}
								class="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-text-muted transition-colors hover:text-accent-tech"
								target={link.external ? '_blank' : undefined}
								rel={link.external ? 'noopener noreferrer' : undefined}
							>
								{i18n.t(link.labelKey)}
							</a>
						</li>
					{/each}
				</ul>

				<a
					href={navHref('/developer')}
					class="group mt-5 inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent-primary transition-colors hover:text-accent-secondary"
				>
					{i18n.t('footer.profile')}
					<svg
						class="size-3 transition-transform duration-150 group-hover:translate-x-0.5"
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
				</a>
			</div>
		</div>

		<div
			class="mt-12 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between"
		>
			<p class="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-text-muted">
				© {year} {site.name}. {i18n.t('footer.rights')}
			</p>
			<p class="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-text-muted">
				{i18n.t('footer.build')}
			</p>
		</div>
	</div>
</footer>
