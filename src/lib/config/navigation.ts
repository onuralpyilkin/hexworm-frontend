import { resolve } from '$app/paths';
import type { TranslationKey } from '#lib/i18n/en.ts';

/** Route ids used across the primary navigation, sitemap and footer. */
export type NavHref = '/' | '/characters' | '/systems' | '/media' | '/developer';

export interface NavItem {
	href: NavHref;
	labelKey: TranslationKey;
}

export const navItems = [
	{ href: '/', labelKey: 'nav.home' },
	{ href: '/characters', labelKey: 'nav.operatives' },
	{ href: '/systems', labelKey: 'nav.systems' },
	{ href: '/media', labelKey: 'nav.media' },
	{ href: '/developer', labelKey: 'nav.developer' }
] as const satisfies readonly NavItem[];

/**
 * `resolve()` applies `paths.base` (GitHub Pages sub-path) and, during
 * prerendering, emits a relative path. This appends the trailing slash that
 * matches `trailingSlash = 'always'`, so static hosting never needs a redirect.
 */
export function navHref(href: NavHref): string {
	const path = resolve(href);
	return path.endsWith('/') ? path : `${path}/`;
}
