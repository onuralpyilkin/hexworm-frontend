import type { AssetPath } from '$app/types';
import { assets } from '#lib/config/assets.ts';
import type { TranslationKey } from '#lib/i18n/en.ts';

/* -------------------------------------------------------------------------- */
/* Payload modules                                                            */
/* -------------------------------------------------------------------------- */

export type PayloadCategory = 'overclock' | 'malware' | 'neural';
export type Rarity = 'common' | 'rare' | 'prototype';

export interface PayloadCategoryDef {
	id: PayloadCategory;
	labelKey: TranslationKey;
}

export const payloadCategories = [
	{ id: 'overclock', labelKey: 'systems.payloads.categories.overclock' },
	{ id: 'malware', labelKey: 'systems.payloads.categories.malware' },
	{ id: 'neural', labelKey: 'systems.payloads.categories.neural' }
] as const satisfies readonly PayloadCategoryDef[];

export interface PayloadUpgrade {
	id: string;
	category: PayloadCategory;
	tag: string;
	rarity: Rarity;
	titleKey: TranslationKey;
	effectKey: TranslationKey;
}

export const rarityLabelKeys: Record<Rarity, TranslationKey> = {
	common: 'systems.payloads.rarity.common',
	rare: 'systems.payloads.rarity.rare',
	prototype: 'systems.payloads.rarity.prototype'
};

export const rarityStyles: Record<Rarity, { text: string; border: string }> = {
	common: { text: 'text-text-muted', border: 'border-border' },
	rare: { text: 'text-accent-tech', border: 'border-accent-tech/50' },
	prototype: { text: 'text-accent-secondary', border: 'border-accent-secondary/50' }
};

export const payloadUpgrades = [
	{
		id: 'neon-surge',
		category: 'overclock',
		tag: 'OC-01',
		rarity: 'rare',
		titleKey: 'systems.payloads.items.neonSurge.title',
		effectKey: 'systems.payloads.items.neonSurge.effect'
	},
	{
		id: 'overdrive-core',
		category: 'overclock',
		tag: 'OC-02',
		rarity: 'prototype',
		titleKey: 'systems.payloads.items.overdriveCore.title',
		effectKey: 'systems.payloads.items.overdriveCore.effect'
	},
	{
		id: 'forked-circuit',
		category: 'overclock',
		tag: 'OC-03',
		rarity: 'common',
		titleKey: 'systems.payloads.items.forkedCircuit.title',
		effectKey: 'systems.payloads.items.forkedCircuit.effect'
	},
	{
		id: 'null-pointer',
		category: 'malware',
		tag: 'MW-01',
		rarity: 'rare',
		titleKey: 'systems.payloads.items.nullPointer.title',
		effectKey: 'systems.payloads.items.nullPointer.effect'
	},
	{
		id: 'wormseed',
		category: 'malware',
		tag: 'MW-02',
		rarity: 'common',
		titleKey: 'systems.payloads.items.wormseed.title',
		effectKey: 'systems.payloads.items.wormseed.effect'
	},
	{
		id: 'logic-bomb',
		category: 'malware',
		tag: 'MW-03',
		rarity: 'prototype',
		titleKey: 'systems.payloads.items.logicBomb.title',
		effectKey: 'systems.payloads.items.logicBomb.effect'
	},
	{
		id: 'ghost-protocol',
		category: 'neural',
		tag: 'NR-01',
		rarity: 'rare',
		titleKey: 'systems.payloads.items.ghostProtocol.title',
		effectKey: 'systems.payloads.items.ghostProtocol.effect'
	},
	{
		id: 'synapse-loop',
		category: 'neural',
		tag: 'NR-02',
		rarity: 'common',
		titleKey: 'systems.payloads.items.synapseLoop.title',
		effectKey: 'systems.payloads.items.synapseLoop.effect'
	},
	{
		id: 'cold-read',
		category: 'neural',
		tag: 'NR-03',
		rarity: 'prototype',
		titleKey: 'systems.payloads.items.coldRead.title',
		effectKey: 'systems.payloads.items.coldRead.effect'
	}
] as const satisfies readonly PayloadUpgrade[];

/* -------------------------------------------------------------------------- */
/* Spire sectors                                                              */
/* -------------------------------------------------------------------------- */

export type SectorAccent = 'secondary' | 'tech';

export interface SpireSector {
	id: 'dataVault' | 'blackIceRooftop';
	art: AssetPath;
	accent: SectorAccent;
	codeKey: TranslationKey;
	titleKey: TranslationKey;
	threatKey: TranslationKey;
	hazardKey: TranslationKey;
}

export const spireSectors = [
	{
		id: 'dataVault',
		art: assets.biomes.dataVault,
		accent: 'tech',
		codeKey: 'systems.spires.sectors.dataVault.code',
		titleKey: 'systems.spires.sectors.dataVault.title',
		threatKey: 'systems.spires.sectors.dataVault.threat',
		hazardKey: 'systems.spires.sectors.dataVault.hazard'
	},
	{
		id: 'blackIceRooftop',
		art: assets.biomes.blackIceRooftop,
		accent: 'secondary',
		codeKey: 'systems.spires.sectors.blackIceRooftop.code',
		titleKey: 'systems.spires.sectors.blackIceRooftop.title',
		threatKey: 'systems.spires.sectors.blackIceRooftop.threat',
		hazardKey: 'systems.spires.sectors.blackIceRooftop.hazard'
	}
] as const satisfies readonly SpireSector[];
