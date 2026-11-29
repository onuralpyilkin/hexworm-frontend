import type { AssetPath } from '$app/types';
import { assets } from '#lib/config/assets.ts';
import type { TranslationKey } from '#lib/i18n/en.ts';

export type OperativeId = 'vex' | 'nyx' | 'kron';
export type Accent = 'primary' | 'secondary' | 'tech';

export interface OperativeStats {
	speed: number;
	damage: number;
	breach: number;
}

export interface Operative {
	id: OperativeId;
	code: string;
	name: string;
	art: AssetPath;
	accent: Accent;
	classKey: TranslationKey;
	weaponKey: TranslationKey;
	bioKey: TranslationKey;
	signatureKey: TranslationKey;
	signatureDescriptionKey: TranslationKey;
	loadoutKey: TranslationKey;
	stats: OperativeStats;
}

/**
 * Static Tailwind class fragments per accent. They must stay literal so the
 * compiler can see (and emit) every utility.
 */
export const accentStyles: Record<Accent, { text: string; bg: string; border: string; soft: string }> = {
	primary: {
		text: 'text-accent-primary',
		bg: 'bg-accent-primary',
		border: 'border-accent-primary/60',
		soft: 'bg-accent-primary/10'
	},
	secondary: {
		text: 'text-accent-secondary',
		bg: 'bg-accent-secondary',
		border: 'border-accent-secondary/60',
		soft: 'bg-accent-secondary/10'
	},
	tech: {
		text: 'text-accent-tech',
		bg: 'bg-accent-tech',
		border: 'border-accent-tech/60',
		soft: 'bg-accent-tech/10'
	}
};

export const statRows = [
	{ id: 'speed', labelKey: 'operatives.statLabels.speed' },
	{ id: 'damage', labelKey: 'operatives.statLabels.damage' },
	{ id: 'breach', labelKey: 'operatives.statLabels.breach' }
] as const satisfies readonly { id: keyof OperativeStats; labelKey: TranslationKey }[];

export const operatives = [
	{
		id: 'vex',
		code: 'HEX // 01',
		name: 'VEX',
		art: assets.characters.vex,
		accent: 'primary',
		classKey: 'operatives.dex.vex.class',
		weaponKey: 'operatives.dex.vex.weapon',
		bioKey: 'operatives.dex.vex.bio',
		signatureKey: 'operatives.dex.vex.signature',
		signatureDescriptionKey: 'operatives.dex.vex.signatureDescription',
		loadoutKey: 'operatives.dex.vex.loadout',
		stats: { speed: 95, damage: 80, breach: 75 }
	},
	{
		id: 'nyx',
		code: 'HEX // 02',
		name: 'NYX',
		art: assets.characters.nyx,
		accent: 'secondary',
		classKey: 'operatives.dex.nyx.class',
		weaponKey: 'operatives.dex.nyx.weapon',
		bioKey: 'operatives.dex.nyx.bio',
		signatureKey: 'operatives.dex.nyx.signature',
		signatureDescriptionKey: 'operatives.dex.nyx.signatureDescription',
		loadoutKey: 'operatives.dex.nyx.loadout',
		stats: { speed: 85, damage: 70, breach: 98 }
	},
	{
		id: 'kron',
		code: 'HEX // 03',
		name: 'KRON',
		art: assets.characters.kron,
		accent: 'tech',
		classKey: 'operatives.dex.kron.class',
		weaponKey: 'operatives.dex.kron.weapon',
		bioKey: 'operatives.dex.kron.bio',
		signatureKey: 'operatives.dex.kron.signature',
		signatureDescriptionKey: 'operatives.dex.kron.signatureDescription',
		loadoutKey: 'operatives.dex.kron.loadout',
		stats: { speed: 55, damage: 98, breach: 65 }
	}
] as const satisfies readonly Operative[];
