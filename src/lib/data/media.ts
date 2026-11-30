import type { AssetPath } from '$app/types';
import { assets } from '#lib/config/assets.ts';
import type { TranslationKey } from '#lib/i18n/en.ts';

/* -------------------------------------------------------------------------- */
/* Concept art gallery                                                        */
/* -------------------------------------------------------------------------- */

export type GalleryCategory = 'environment' | 'operative';
export type GalleryOrientation = 'landscape' | 'portrait';

export interface GalleryItem {
	id: string;
	asset: AssetPath;
	category: GalleryCategory;
	orientation: GalleryOrientation;
	titleKey: TranslationKey;
	captionKey: TranslationKey;
}

export const galleryItems = [
	{
		id: 'spire',
		asset: assets.heroBackdrop,
		category: 'environment',
		orientation: 'landscape',
		titleKey: 'media.gallery.items.spire.title',
		captionKey: 'media.gallery.items.spire.caption'
	},
	{
		id: 'data-vault',
		asset: assets.biomes.dataVault,
		category: 'environment',
		orientation: 'landscape',
		titleKey: 'media.gallery.items.dataVault.title',
		captionKey: 'media.gallery.items.dataVault.caption'
	},
	{
		id: 'black-ice-rooftop',
		asset: assets.biomes.blackIceRooftop,
		category: 'environment',
		orientation: 'landscape',
		titleKey: 'media.gallery.items.blackIceRooftop.title',
		captionKey: 'media.gallery.items.blackIceRooftop.caption'
	},
	{
		id: 'vex',
		asset: assets.characters.vex,
		category: 'operative',
		orientation: 'portrait',
		titleKey: 'media.gallery.items.vex.title',
		captionKey: 'media.gallery.items.vex.caption'
	},
	{
		id: 'nyx',
		asset: assets.characters.nyx,
		category: 'operative',
		orientation: 'portrait',
		titleKey: 'media.gallery.items.nyx.title',
		captionKey: 'media.gallery.items.nyx.caption'
	},
	{
		id: 'kron',
		asset: assets.characters.kron,
		category: 'operative',
		orientation: 'portrait',
		titleKey: 'media.gallery.items.kron.title',
		captionKey: 'media.gallery.items.kron.caption'
	}
] as const satisfies readonly GalleryItem[];

/* -------------------------------------------------------------------------- */
/* System requirements                                                        */
/* -------------------------------------------------------------------------- */

export type SpecId = 'os' | 'cpu' | 'ram' | 'gpu' | 'storage' | 'display';

export interface SpecRow {
	id: SpecId;
	labelKey: TranslationKey;
	minimum: string;
	recommended: string;
}

export const specRows = [
	{
		id: 'os',
		labelKey: 'media.specs.rows.os',
		minimum: 'Windows 10 64-bit',
		recommended: 'Windows 11 64-bit'
	},
	{
		id: 'cpu',
		labelKey: 'media.specs.rows.cpu',
		minimum: 'Intel Core i5-8400 · AMD Ryzen 5 2600',
		recommended: 'Intel Core i7-11700 · AMD Ryzen 7 5800X'
	},
	{
		id: 'ram',
		labelKey: 'media.specs.rows.ram',
		minimum: '8 GB',
		recommended: '16 GB'
	},
	{
		id: 'gpu',
		labelKey: 'media.specs.rows.gpu',
		minimum: 'GeForce GTX 1060 6 GB · Radeon RX 580 8 GB',
		recommended: 'GeForce RTX 3060 12 GB · Radeon RX 6700 XT'
	},
	{
		id: 'storage',
		labelKey: 'media.specs.rows.storage',
		minimum: '40 GB SSD',
		recommended: '60 GB NVMe SSD'
	},
	{
		id: 'display',
		labelKey: 'media.specs.rows.display',
		minimum: '1920 × 1080 · 60 Hz',
		recommended: '2560 × 1440 · 144 Hz'
	}
] as const satisfies readonly SpecRow[];
