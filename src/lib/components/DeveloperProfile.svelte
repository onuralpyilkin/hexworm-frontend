<script lang="ts">
	import { site } from '#lib/config/site.ts';
	import { contactLinks, milestones, techGroups } from '#lib/data/developer.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';

	const copy = $derived(i18n.dictionary.developer);
</script>

<section
	class="border-b border-border bg-bg-base py-16 sm:py-20 lg:py-24"
	aria-labelledby="developer-profile-title"
>
	<div class="container-shell">
		<div class="grid gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
			<!-- Journey -->
			<div class="md:col-span-7">
				<p
					class="inline-flex items-center gap-2.5 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-accent-primary"
				>
					<span class="size-1.5 animate-pulse bg-accent-primary" aria-hidden="true"></span>
					{copy.kicker}
				</p>

				<h2
					id="developer-profile-title"
					class="mt-4 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-text-primary sm:text-5xl"
				>
					{site.developer.name}
				</h2>
				<p
					class="mt-4 font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.16em] text-accent-tech"
				>
					{copy.role}
				</p>

				<p class="mt-6 max-w-xl text-sm leading-relaxed text-text-muted sm:text-base">
					{copy.bio}
				</p>

				<h3
					class="mt-12 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-text-muted"
				>
					{copy.journeyTitle}
				</h3>

				<ol class="mt-7 border-l border-border/80">
					{#each milestones as milestone (milestone.id)}
						<li class="relative pb-8 pl-6 last:pb-0">
							<span
								class="absolute -left-[5px] top-[0.4rem] size-2.5 border border-bg-base bg-accent-primary"
								aria-hidden="true"
							></span>
							<p class="font-mono text-[0.58rem] tracking-[0.24em] text-text-muted">
								{milestone.index}
							</p>
							<h4
								class="mt-2 font-display text-lg font-semibold uppercase tracking-wide text-text-primary"
							>
								{i18n.t(milestone.titleKey)}
							</h4>
							<p class="mt-2 max-w-lg text-sm leading-relaxed text-text-muted">
								{i18n.t(milestone.descriptionKey)}
							</p>
						</li>
					{/each}
				</ol>
			</div>

			<!-- Technical dossier + contact -->
			<div class="md:col-span-5">
				<div class="chamfer-card bg-border p-px">
					<div class="chamfer-card bg-surface p-6 sm:p-7">
						<h3
							class="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-accent-primary"
						>
							{copy.stackTitle}
						</h3>

						<div class="mt-6 space-y-6">
							{#each techGroups as group (group.id)}
								<div>
									<p
										class="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-text-muted"
									>
										{i18n.t(group.titleKey)}
									</p>
									<ul class="mt-2.5 flex flex-wrap gap-2">
										{#each group.items as item (item)}
											<li
												class="border border-border/80 bg-bg-base/60 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-text-primary"
											>
												{item}
											</li>
										{/each}
									</ul>
								</div>
							{/each}
						</div>
					</div>
				</div>

				<div class="chamfer-card mt-4 bg-border p-px">
					<div class="chamfer-card bg-surface p-6 sm:p-7">
						<h3
							class="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-accent-tech"
						>
							{copy.contactTitle}
						</h3>
						<p class="mt-2 text-sm leading-relaxed text-text-muted">{copy.contactNote}</p>

						<div class="mt-5 flex flex-col gap-2">
							{#each contactLinks as link (link.id)}
								<a
									href={link.href}
									target={link.external ? '_blank' : undefined}
									rel={link.external ? 'noopener noreferrer' : undefined}
									class="chamfer-button inline-flex min-h-11 w-full items-center justify-between gap-3 border border-border bg-bg-base/70 px-4 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-text-primary transition-colors hover:border-accent-tech/60 hover:text-accent-tech"
								>
									<span>{i18n.t(link.labelKey)}</span>
									<svg class="size-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
										{#if link.external}
											<path
												d="M4 12 12 4M5 4h7v7"
												stroke="currentColor"
												stroke-width="1.6"
												stroke-linecap="square"
											/>
										{:else}
											<path
												d="M1 8h12M9 3l5 5-5 5"
												stroke="currentColor"
												stroke-width="1.6"
												stroke-linecap="square"
											/>
										{/if}
									</svg>
								</a>
							{/each}
						</div>

						<p class="mt-4 break-all font-mono text-[0.6rem] tracking-[0.06em] text-text-muted">
							{site.contact.email}
						</p>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
