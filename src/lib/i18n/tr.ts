import type { Dictionary } from './en';

/** HEXWORM — Turkish dictionary. Type-checked against the English shape. */
export const tr: Dictionary = {
	nav: {
		home: 'Ana Sayfa',
		operatives: 'Operatifler',
		systems: 'Sistemler',
		media: 'Medya',
		developer: 'Geliştirici',
		menu: {
			label: 'Ana gezinme',
			open: 'Menüyü aç',
			close: 'Menüyü kapat'
		}
	},
	actions: {
		wishlist: 'İstek Listesine Ekle',
		switchLanguage: 'Dili değiştir',
		skipToContent: 'İçeriğe geç'
	},
	footer: {
		tagline: 'Neonla yıkanmış, tepeden bakışlı 2.5D hack-and-slash. Herkesin gözü önünde geliştiriliyor.',
		explore: 'Keşfet',
		contact: 'İletişim',
		developer: 'Tek Geliştirici',
		role: 'Tasarım · Mühendislik · Sanat yönetimi',
		profile: 'Geliştirici profili',
		email: 'E-posta',
		github: 'GitHub',
		linkedin: 'LinkedIn',
		rights: 'Tüm hakları saklıdır.',
		build: 'Statik derleme — SvelteKit, Tailwind CSS, TypeScript.'
	},
	common: {
		foundation: 'Adım 01 · Temel',
		placeholderTitle: 'Bölüm hazırlanıyor',
		placeholderBody:
			'Kabuk, tema belirteçleri ve EN/TR yerelleştirmesi hazır. Sayfa içerikleri sonraki adımda eklenecek.'
	},
	pages: {
		home: {
			eyebrow: 'Hack & slash roguelite',
			title: 'İn. Öl. Yeniden kur.',
			description:
				'Neon bir yeraltı dünyasında geçen, tepeden bakışlı 2.5D hack-and-slash roguelite. Altıgenlerin arasından geç, operatifini yeniden topla ve tekrar aşağı in.'
		},
		characters: {
			eyebrow: 'Kadro',
			title: 'Operatifler',
			description:
				'Her koşuya değiştirilebilir siber donanımlarını, imza silahlarını ve peşlerini bırakmayan borçlarını taşıyan mahkûm operatiflerden oluşan bir kadro.'
		},
		systems: {
			eyebrow: 'Mekanikler',
			title: 'Sistemler',
			description:
				'Altıgen ızgara ilerleme haritası üzerine kurulu hızlı ve okunaklı bir savaş döngüsü: kur, kır ve operatifini inişler arasında yeniden bağla.'
		},
		media: {
			eyebrow: 'Galeri',
			title: 'Medya',
			description:
				'Fragmanlar, ekran görüntüleri, ana görseller ve synth ağırlıklı müzikler — kampanya yayına girdikçe burada toplanacak.'
		},
		developer: {
			eyebrow: 'Künye',
			title: 'Geliştirici',
			description:
				'HEXWORM tek bir geliştirici tarafından tasarlanıyor, kodlanıyor ve resimleniyor. Geliştirme günlüğünü takip et veya iletişime geç.'
		}
	}
};
