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
		tagline: 'Tepeden bakışlı 2.5D hack-and-slash roguelite. Her koşu Kule\'yi yeniden yazar.',
		explore: 'Keşfet',
		contact: 'İletişim',
		developer: 'Tek Geliştirici',
		role: 'Tasarım · Mühendislik · Sanat yönetimi',
		profile: 'Geliştirici profili',
		email: 'E-posta',
		github: 'GitHub',
		linkedin: 'LinkedIn',
		rights: 'Tüm hakları saklıdır.',
		build: 'SvelteKit · Tailwind CSS · TypeScript ile geliştirildi.'
	},
	common: {
		foundation: 'Dosya hazırlanıyor',
		placeholderTitle: 'Dosya şifreli',
		placeholderBody:
			'Operatif kayıtları, sistem şemaları ve medya kilidi henüz kapalı. Şifre çözülüyor.'
	},
	hero: {
		micro: 'HEX // 01 — TEPEDEN BAKIŞLI 2.5D ROGUELITE',
		title: 'Kuleye Sız. Sistemi Yeniden Yaz.',
		lead: 'Yüksek tempolu 2.5D hack-and-slash roguelite. Ölümcül dash komboları kur, kararsız siber payload\'ları birleştir ve mega-şirket katlarını parçala.',
		secondaryCta: 'Operatifleri Keşfet',
		characterAlt: 'Asit sarısı ışıkla çevrelenmiş, bıçak ustası operatif Vex.'
	},
	pillars: {
		eyebrow: 'Koşu protokolü',
		title: 'Daha akıllı öl. Daha derine sız.',
		intro: 'Yeni kat. Yeni kurulum. Sistemi kırmanın yeni bir yolu.',
		items: {
			combat: {
				index: '01',
				tag: 'Savaş',
				title: 'Kinetik 2.5D Dövüş',
				description:
					'Saniyelik dash\'ler, kare hassasiyetinde parry\'ler, bitmeyen bir melee akışı. Sert vur, daha sert cancel\'la; komboyu asla düşürme.'
			},
			payloads: {
				index: '02',
				tag: 'Kurulum',
				title: 'Kararsız Payload\'lar',
				description:
					'Koşular arasında kaçak malware ve chrome yığ. Build\'i overclock\'la, yığını boz ya da çöküşü silaha çevir.'
			},
			spires: {
				index: '03',
				tag: 'Prosedürel',
				title: 'Düşman Sunucu Kuleleri',
				description:
					'Uyarlanan Black-ICE korumasındaki değişken dikey arenalar. Kule, build\'ini okur ve karşı koymak için katı yeniden yazar.'
			}
		}
	},
	teasers: {
		eyebrow: 'Sıradaki sızma',
		title: 'İçeri girmenin iki yolu.',
		items: {
			characters: {
				kicker: 'Dosya 01',
				title: 'Operatiflerle Tanış',
				description:
					'Mahkûm koşucular, krom bağımlıları, eski şirket bıçakları. Her biri kendi kitini getirir — ve peşini bırakmayan bir borcu.',
				cta: 'Kadroyu aç'
			},
			systems: {
				kicker: 'Dosya 02',
				title: 'Payload\'lar ve Kuleler',
				description:
					'Savaş döngüsünün tamamı, payload ekonomisi ve her katta bekleyen Black-ICE.',
				cta: 'Sistemleri aç'
			}
		}
	},
	developerBand: {
		kicker: 'Tek geliştirici',
		title: 'Tek geliştirici. Tek kule.',
		description:
			'Tasarımı, kodu ve sanatı Onuralp Yılkın\'a ait. Her sistem, her kare tek elden.',
		cta: 'Geliştirme günlüğü'
	},
	pages: {
		home: {
			eyebrow: 'Tepeden bakışlı 2.5D roguelite',
			title: 'Kuleye Sız. Sistemi Yeniden Yaz.',
			description:
				'Yüksek tempolu 2.5D hack-and-slash roguelite. Ölümcül dash komboları kur, kararsız siber payload\'ları birleştir ve mega-şirket katlarını parçala.'
		},
		characters: {
			eyebrow: 'Kadro',
			title: 'Operatifler',
			description:
				'Mahkûm koşucular, krom bağımlıları, eski şirket bıçakları. Kitini seç, borcunu devral ve Kule\'ye in.'
		},
		systems: {
			eyebrow: 'Mekanikler',
			title: 'Sistemler',
			description:
				'Döngünün tamamı: üstte dash ve parry, altta payload ekonomisi. Sızmalar arasında operatifini kur, kır ve yeniden bağla.'
		},
		media: {
			eyebrow: 'Galeri',
			title: 'Medya',
			description:
				'Fragmanlar, ekran görüntüleri, ana görseller ve Kule\'yi ayakta tutan soundtrack.'
		},
		developer: {
			eyebrow: 'Künye',
			title: 'Geliştirici',
			description:
				'HEXWORM, Onuralp Yılkın tarafından tasarlanıyor, kodlanıyor ve resimleniyor. Açıkta geliştirilen bağımsız bir proje — günlüğü takip et ya da iletişime geç.'
		}
	}
};
