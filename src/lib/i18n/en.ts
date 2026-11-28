/**
 * HEXWORM — English dictionary (primary / default locale).
 *
 * This file is the shape of the translation contract: `tr.ts` is type-checked
 * against the `Dictionary` type derived from these keys, so a missing or
 * mistyped Turkish string fails `npm run check` instead of shipping a blank
 * label.
 */
export const en = {
	nav: {
		home: 'Home',
		operatives: 'Operatives',
		systems: 'Systems',
		media: 'Media',
		developer: 'Developer',
		menu: {
			label: 'Primary navigation',
			open: 'Open menu',
			close: 'Close menu'
		}
	},
	actions: {
		wishlist: 'Wishlist',
		switchLanguage: 'Switch language',
		skipToContent: 'Skip to content'
	},
	footer: {
		tagline: 'Neon-drenched, top-down 2.5D hack-and-slash. Built in public.',
		explore: 'Explore',
		contact: 'Contact',
		developer: 'Solo Developer',
		role: 'Design · Engineering · Art direction',
		profile: 'Developer profile',
		email: 'Email',
		github: 'GitHub',
		linkedin: 'LinkedIn',
		rights: 'All rights reserved.',
		build: 'Static build — SvelteKit, Tailwind CSS, TypeScript.'
	},
	common: {
		foundation: 'Step 01 · Foundation',
		placeholderTitle: 'Section under construction',
		placeholderBody:
			'The shell, theme tokens and EN/TR localization are live. Page content lands in the next iteration.'
	},
	pages: {
		home: {
			eyebrow: 'Hack & slash roguelite',
			title: 'Descend. Die. Rebuild.',
			description:
				'A top-down 2.5D hack-and-slash roguelite set in a neon underworld that rebuilds itself every time you die. Carve through the hex, reassemble your operative, and go down again.'
		},
		characters: {
			eyebrow: 'Roster',
			title: 'Operatives',
			description:
				'A roster of condemned operatives carrying interchangeable cyberware, signature weapons and debts that follow them into every run.'
		},
		systems: {
			eyebrow: 'Mechanics',
			title: 'Systems',
			description:
				'Fast, readable combat layered over a hex-grid progression map: build, break and re-wire your operative between descents.'
		},
		media: {
			eyebrow: 'Gallery',
			title: 'Media',
			description:
				'Trailers, screenshots, key art and the synth-heavy soundtrack — collected here as the campaign comes online.'
		},
		developer: {
			eyebrow: 'Credits',
			title: 'Developer',
			description:
				'HEXWORM is designed, engineered and illustrated by a solo developer. Follow the build log, or get in touch.'
		}
	}
} as const;

/** Widens every literal string in the dictionary so locales can diverge. */
type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof en>;

type Join<Prefix extends string, Key extends string> = Prefix extends ''
	? Key
	: `${Prefix}.${Key}`;

type Leaves<T, Prefix extends string = ''> = {
	[K in keyof T & string]: T[K] extends string
		? Join<Prefix, K>
		: Leaves<T[K], Join<Prefix, K>>;
}[keyof T & string];

/** Every valid dot-path translation key, e.g. `"pages.home.title"`. */
export type TranslationKey = Leaves<Dictionary>;
