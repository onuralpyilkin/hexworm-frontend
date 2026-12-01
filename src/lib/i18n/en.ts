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
		foundation: 'Dossier in progress'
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
	operatives: {
		eyebrow: 'Live roster',
		title: 'Three ways to break a Spire.',
		intro: 'Same Spire. Three very different ways to leave it in pieces.',
		statLabels: {
			speed: 'Speed',
			damage: 'Damage',
			breach: 'Breach'
		},
		activeLabel: 'Active operative',
		loadoutLabel: 'Active loadout',
		signatureLabel: 'Signature move',
		classLabel: 'Class',
		weaponLabel: 'Weapon',
		dex: {
			vex: {
				class: 'Breacher',
				weapon: 'Dual Plasma Katanas',
				bio: 'Closes distance before the room knows it is a fight. Trades armor for tempo and lets the parry cover the difference.',
				signature: 'Hex Split',
				signatureDescription:
					'A two-blade draw that cuts both sides of the arena and leaves a burning seam between them.',
				loadout: 'Dual plasma katanas · Reflex chrome · Burn dash'
			},
			nyx: {
				class: 'Netrunner',
				weapon: 'Monowire Lash',
				bio: 'Reads the floor before she touches it. Strips Black-ICE, reroutes turrets mid-combo, and leaves with the vault already open.',
				signature: 'Null Cascade',
				signatureDescription:
					'Drives the monowire through the nearest terminal and overloads every linked defense in a chain.',
				loadout: 'Monowire lash · Ghost deck · Breach lens'
			},
			kron: {
				class: 'Enforcer',
				weapon: 'Hydraulic Gauntlets',
				bio: 'Slow until he is not. Walks through suppressive fire, folds cover into scrap, and ends fights with one hydraulic answer.',
				signature: 'Riot Protocol',
				signatureDescription:
					'Slams the deck into a shockwave that only his own gauntlets are heavy enough to stop.',
				loadout: 'Hydraulic gauntlets · Plated core · Shock vent'
			}
		}
	},
	systems: {
		payloads: {
			eyebrow: 'Payload forge',
			title: 'Stack the run.',
			intro: 'Nine modules. Three families. Every slot is a promise you might not survive.',
			filterLabel: 'Filter payloads',
			categories: {
				overclock: 'Overclock',
				malware: 'Malware',
				neural: 'Neural'
			},
			rarity: {
				common: 'Common',
				rare: 'Rare',
				prototype: 'Prototype'
			},
			items: {
				neonSurge: {
					title: 'Neon Surge',
					effect: 'Dash leaves a plasma trail that burns anything crossing it.'
				},
				overdriveCore: {
					title: 'Overdrive Core',
					effect: 'Trade 20% max health for 40% attack speed until the next breach.'
				},
				forkedCircuit: {
					title: 'Forked Circuit',
					effect: 'Every third strike arcs to a second target for half damage.'
				},
				nullPointer: {
					title: 'Null Pointer',
					effect: 'A successful parry injects a null vector: the target’s next attack misses.'
				},
				wormseed: {
					title: 'Wormseed',
					effect: 'Hits stack a virus. At ten stacks it detonates as corrosive damage.'
				},
				logicBomb: {
					title: 'Logic Bomb',
					effect: 'Killing a marked elite corrupts nearby Black-ICE for six seconds.'
				},
				ghostProtocol: {
					title: 'Ghost Protocol',
					effect: 'Dash through enemy fire without taking damage. Once per room.'
				},
				synapseLoop: {
					title: 'Synapse Loop',
					effect: 'Chain kills refund 15% of your dash cooldown.'
				},
				coldRead: {
					title: 'Cold Read',
					effect: 'Reveal the next floor’s modifiers before you breach.'
				}
			}
		},
		spires: {
			eyebrow: 'Spire sectors',
			title: 'Two floors. No exit.',
			intro: 'Each sector rewrites the rules of the run. Learn the floor or feed it.',
			threatLabel: 'Threat',
			hazardLabel: 'Hazards',
			sectors: {
				dataVault: {
					code: 'Sector 01',
					title: 'Data Vault',
					threat: 'Tier II',
					hazard:
						'Coolant lines, collapsing racks, and sentry lattices that rewrite the room as you move.'
				},
				blackIceRooftop: {
					code: 'Sector 02',
					title: 'Black-ICE Rooftop',
					threat: 'Tier IV',
					hazard:
						'Rain-slick plating, ion squalls, and barrier drones that fold the arena closed in phases.'
				}
			}
		}
	},
	media: {
		gallery: {
			eyebrow: 'Visual archive',
			title: 'Frames from the Spire.',
			intro:
				'Environment studies and operative renders from inside the Spire. Open any frame for the full view.',
			categories: {
				environment: 'Environment',
				operative: 'Operative'
			},
			lightbox: {
				label: 'Media viewer',
				close: 'Close viewer',
				previous: 'Previous frame',
				next: 'Next frame'
			},
			items: {
				spire: {
					title: 'Spire Crown',
					caption: 'The megacorp spine, seen from the upper transit ring.'
				},
				dataVault: {
					title: 'Data Vault',
					caption: 'Sector 01 — a coolant-fed vault behind three layers of Black-ICE.'
				},
				blackIceRooftop: {
					title: 'Black-ICE Rooftop',
					caption: 'Sector 02 — rain, ion squalls, and a helipad that never stays clear.'
				},
				vex: {
					title: 'VEX',
					caption: 'Breacher. Dual plasma katanas. No patience.'
				},
				nyx: {
					title: 'NYX',
					caption: 'Netrunner. Monowire lash. Already inside your deck.'
				},
				kron: {
					title: 'KRON',
					caption: 'Enforcer. Hydraulic gauntlets. One answer, repeated.'
				}
			}
		},
		specs: {
			eyebrow: 'Deployment',
			title: 'System specs',
			intro: 'What the Spire asks of your rig. Below minimum is not a supported configuration.',
			columns: {
				spec: 'Spec',
				minimum: 'Minimum',
				recommended: 'Recommended'
			},
			rows: {
				os: 'OS',
				cpu: 'Processor',
				ram: 'Memory',
				gpu: 'Graphics',
				storage: 'Storage',
				display: 'Display'
			},
			footnote:
				'Targets 1080p at 60 fps on the recommended tier. SSD required for sector streaming; HDD is not supported.'
		}
	},
	developer: {
		kicker: 'Solo developer',
		role: 'Computer Engineer · Game Developer · Solo Creator of HEXWORM',
		bio: 'Computer engineer in industrial game tech. I design and build HEXWORM solo — combat, systems, shaders and the web you are reading. I care about readable fights and interfaces that stay out of the way.',
		journeyTitle: 'Journey',
		stackTitle: 'Technical dossier',
		contactTitle: 'Direct line',
		contactNote: 'For collaborations, devlog questions, or work that ships.',
		timeline: {
			spark: {
				title: 'Early Spark & Self-Taught Unity',
				description:
					'Decided to become a computer engineer in elementary school; started teaching himself Unity in high school.'
			},
			academy: {
				title: 'Computer Engineering & Google Academy',
				description:
					'Built strong algorithm and software engineering foundations at university while deepening Unity skills; completed Google Turkey’s Game and App Academy with a certified project.'
			},
			industry: {
				title: 'Industrial Game Tech (Remote)',
				description:
					'Interned at a company building industrial and sectoral solutions with game technologies, then joined full-time and continues working there remotely.'
			},
			independent: {
				title: 'Independent Projects & Visual Design',
				description:
					'Builds solo game and web projects in his spare time while pursuing a Master’s in Visual Communication Design to merge engineering with UX/UI craft.'
			}
		},
		stack: {
			game: 'Game & Interactive',
			web: 'Web & Backend',
			design: 'Design & Workflow'
		},
		devlog: {
			eyebrow: 'Devlog',
			title: 'From the workbench.',
			intro:
				'Short technical entries from the HEXWORM build. No roadmaps that outrun the code.',
			status: {
				completed: 'Completed',
				inProgress: 'In progress',
				active: 'Active'
			},
			entries: {
				combat: {
					title: 'Core Combat & 2.5D Isometric Camera Prototype (Unity)',
					body: 'Dash, parry and hit-stop are playable in a gray-box arena. The isometric camera tracks the operative at a fixed pitch and eases through direction changes.'
				},
				payloads: {
					title: 'Payload & Chrome Synergy Architecture',
					body: 'Nine module families are modelled as composable effect nodes. Stack limits and corruption rules are being tuned so every build carries a cost.'
				},
				art: {
					title: 'Cel-Shaded Art Direction & Visual Identity',
					body: 'The two-tone shader, ink outline and acid/magenta/cyan palette are locked. Final operative silhouettes are moving into the build.'
				},
				dossier: {
					title: 'Public Web Dossier & Playable Demo Prep',
					body: 'This site is now the public dossier: roster, systems, media and specs. The next milestone is a playable slice with one operative and one full spire sector.'
				}
			}
		}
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
				'Concept frames from inside the Spire, plus the specs your rig needs to survive it.'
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
