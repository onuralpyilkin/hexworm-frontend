/**
 * Swappable artwork registry.
 *
 * Final `.webp` artwork lives in `static/images/`. Update a path below (one line
 * per asset) and every component picks it up automatically — components never
 * reference `static/` paths directly.
 */
export const assets = {
	heroBackdrop: 'images/bg-spire-hero.webp',
	heroCharacter: 'images/char-vex.webp',
	characters: {
		vex: 'images/char-vex.webp',
		nyx: 'images/char-nyx.webp',
		kron: 'images/char-kron.webp'
	},
	biomes: {
		dataVault: 'images/bg-data-vault.webp',
		blackIceRooftop: 'images/bg-blackice-rooftop.webp'
	}
} as const;
