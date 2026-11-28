/**
 * Swappable artwork registry.
 *
 * Final AI-rendered `.webp` art will replace these two files. Update the paths
 * below (a 1-line change each) and every component picks it up automatically —
 * components never reference `static/` paths directly.
 */
export const assets = {
	heroBackdrop: 'images/bg-spire-hero.svg',
	heroCharacter: 'images/char-vex.svg'
} as const;
