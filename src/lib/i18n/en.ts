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
		tagline: 'A top-down 2.5D hack-and-slash roguelite. Every run rewrites the Spire.',
		explore: 'Explore',
		contact: 'Contact',
		developer: 'Solo Developer',
		role: 'Design · Engineering · Art direction',
		profile: 'Developer profile',
		email: 'Email',
		github: 'GitHub',
		linkedin: 'LinkedIn',
		rights: 'All rights reserved.',
		build: 'Built with SvelteKit · Tailwind CSS · TypeScript.'
	},
	common: {
		foundation: 'Dossier in progress',
		placeholderTitle: 'File encrypted',
		placeholderBody:
			'Operative records, system schematics and media unlocks are still sealed. Decryption in progress.'
	},
	hero: {
		micro: 'HEX // 01 — TOP-DOWN 2.5D ROGUELITE',
		title: 'Breach the Spire. Rewrite the System.',
		lead: 'A high-velocity 2.5D hack-and-slash roguelite. Chain lethal dashes, stack volatile cyberware payloads, and tear through megacorp server floors.',
		secondaryCta: 'Meet the Operatives',
		characterAlt: 'Vex, a blade-first operative edged in acid-yellow light.'
	},
	pillars: {
		eyebrow: 'Run protocol',
		title: 'Die smarter. Breach deeper.',
		intro: 'New floor. New build. A new way to break the system.',
		items: {
			combat: {
				index: '01',
				tag: 'Combat',
				title: 'Kinetic 2.5D Combat',
				description:
					'Split-second dashes, frame-tight parries, relentless melee. Hit hard, cancel harder, and never break the chain.'
			},
			payloads: {
				index: '02',
				tag: 'Buildcraft',
				title: 'Volatile Payloads',
				description:
					'Stack rogue malware and chrome between runs. Overclock the build, corrupt the stack, or weaponize the crash.'
			},
			spires: {
				index: '03',
				tag: 'Procedural',
				title: 'Hostile Server Spires',
				description:
					'Shifting vertical arenas guarded by adaptive Black-ICE. The Spire reads your build and rewrites the floor to counter it.'
			}
		}
	},
	teasers: {
		eyebrow: 'Next breach',
		title: 'Two ways in.',
		items: {
			characters: {
				kicker: 'Dossier 01',
				title: 'Meet the Operatives',
				description:
					'Condemned runners, chrome junkies, ex-corp blades. Each brings a signature kit — and a debt that follows them down.',
				cta: 'Open roster'
			},
			systems: {
				kicker: 'Dossier 02',
				title: 'Payloads & Spires',
				description:
					'The full combat loop, the payload economy, and the Black-ICE waiting on every floor.',
				cta: 'Open systems'
			}
		}
	},
	developerBand: {
		kicker: 'Solo developer',
		title: 'One developer. One spire.',
		description:
			'Designed, engineered and illustrated by Onuralp Yılkın. Every system, every frame, one desk.',
		cta: 'Read the devlog'
	},
	pages: {
		home: {
			eyebrow: 'Top-down 2.5D roguelite',
			title: 'Breach the Spire. Rewrite the System.',
			description:
				'A high-velocity 2.5D hack-and-slash roguelite. Chain lethal dashes, stack volatile cyberware payloads, and tear through megacorp server floors.'
		},
		characters: {
			eyebrow: 'Roster',
			title: 'Operatives',
			description:
				'Condemned runners, chrome junkies, ex-corp blades. Pick a kit, inherit a debt, and take it into the Spire.'
		},
		systems: {
			eyebrow: 'Mechanics',
			title: 'Systems',
			description:
				'The full loop: dashes and parries up top, payload economy underneath. Build, break and rewire your operative between breaches.'
		},
		media: {
			eyebrow: 'Gallery',
			title: 'Media',
			description:
				'Trailers, screenshots, key art, and the soundtrack that keeps the Spire humming.'
		},
		developer: {
			eyebrow: 'Credits',
			title: 'Developer',
			description:
				'HEXWORM is designed, engineered and illustrated by Onuralp Yılkın. An independent project built in the open — follow the devlog or get in touch.'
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
