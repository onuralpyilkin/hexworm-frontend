/**
 * Swappable artwork registry.
 *
 * Final AI-rendered `.webp` art will replace these SVGs. Update a path below
 * (one line per asset) and every component picks it up automatically —
 * components never reference `static/` paths directly.
 */
export const assets = {
	heroBackdrop: 'images/bg-spire-hero.svg',
	heroCharacter: 'images/char-vex.svg',
	characters: {
		vex: 'images/char-vex.svg',
		nyx: 'images/char-nyx.svg',
		kron: 'images/char-kron.svg'
	},
	biomes: {
		dataVault: 'images/bg-data-vault.svg',
		blackIceRooftop: 'images/bg-blackice-rooftop.svg'
	}
} as const;
