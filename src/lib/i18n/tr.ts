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
		foundation: 'Dosya hazırlanıyor'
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
	operatives: {
		eyebrow: 'Aktif kadro',
		title: 'Kuleyi kırmanın üç yolu.',
		intro: 'Aynı Kule. Onu paramparça etmenin üç farklı yolu.',
		statLabels: {
			speed: 'Hız',
			damage: 'Hasar',
			breach: 'Sızma'
		},
		activeLabel: 'Aktif operatif',
		loadoutLabel: 'Aktif yük',
		signatureLabel: 'İmza hamlesi',
		classLabel: 'Sınıf',
		weaponLabel: 'Silah',
		dex: {
			vex: {
				class: 'Kırıcı',
				weapon: 'Çift Plazma Katana',
				bio: 'Oda daha dövüş olduğunu anlamadan mesafeyi kapatır. Zırhı tempoya yatırır; açığı parry kapatır.',
				signature: 'Hex Yarığı',
				signatureDescription:
					'Arenanın iki yanını birden kesen çift kılıç çekişi; aralarında yanan bir dikiş bırakır.',
				loadout: 'Çift plazma katana · Refleks chrome · Yakıcı dash'
			},
			nyx: {
				class: 'Netrunner',
				weapon: 'Monowire Kamçı',
				bio: 'Katı dokunmadan okur. Black-ICE\'i soyar, taretleri kombonun ortasında çevirir, kasayı açık bırakıp çıkar.',
				signature: 'Null Çağlayanı',
				signatureDescription:
					'Monowire\'ı en yakın terminale saplar, bağlı tüm savunmaları zincirleme çökertir.',
				loadout: 'Monowire kamçı · Hayalet deck · Breach lensi'
			},
			kron: {
				class: 'İnfazcı',
				weapon: 'Hidrolik Gauntlet',
				bio: 'Yavaş — ta ki yavaş olmayı bırakana kadar. Baskı ateşinin içinden yürür, siperleri hurdaha çevirir, işi tek hidrolik cevapla bitirir.',
				signature: 'Ayaklanma Protokolü',
				signatureDescription:
					'Zemini şok dalgasına çevirir; onu ancak kendi gauntlet\'lerinin ağırlığı durdurabilir.',
				loadout: 'Hidrolik gauntlet · Zırhlı çekirdek · Şok tahliyesi'
			}
		}
	},
	systems: {
		payloads: {
			eyebrow: 'Payload atölyesi',
			title: 'Koşuyu yığ.',
			intro: 'Dokuz modül. Üç aile. Her yuva, belki de ödemeyeceğin bir söz.',
			filterLabel: 'Payload filtrele',
			categories: {
				overclock: 'Overclock',
				malware: 'Malware',
				neural: 'Neural'
			},
			rarity: {
				common: 'Yaygın',
				rare: 'Nadir',
				prototype: 'Prototip'
			},
			items: {
				neonSurge: {
					title: 'Neon Dalgası',
					effect: 'Dash geride bir plazma izi bırakır; üzerinden geçen her şeyi yakar.'
				},
				overdriveCore: {
					title: 'Overdrive Çekirdeği',
					effect: 'Bir sonraki sızmaya kadar maksimum canının %20\'sini %40 saldırı hızına çevir.'
				},
				forkedCircuit: {
					title: 'Çatallı Devre',
					effect: 'Her üçüncü vuruş, ikinci bir hedefe yarım hasarla sıçrar.'
				},
				nullPointer: {
					title: 'Null Pointer',
					effect: 'Başarılı bir parry null vektör enjekte eder: hedefin sıradaki saldırısı boşa gider.'
				},
				wormseed: {
					title: 'Solucan Tohumu',
					effect: 'Vuruşlar virüs biriktirir. On yığında aşındırıcı hasarla patlar.'
				},
				logicBomb: {
					title: 'Mantık Bombası',
					effect: 'İşaretli bir eliti öldürmek, yakındaki Black-ICE\'i altı saniyeliğine bozar.'
				},
				ghostProtocol: {
					title: 'Hayalet Protokolü',
					effect: 'Düşman ateşinin içinden hasar almadan dash\'le. Oda başına bir kez.'
				},
				synapseLoop: {
					title: 'Sinaps Döngüsü',
					effect: 'Zincirleme öldürmeler dash bekleme sürenin %15\'ini geri verir.'
				},
				coldRead: {
					title: 'Soğuk Okuma',
					effect: 'Sızmadan önce bir sonraki katın modifikasyonlarını gör.'
				}
			}
		},
		spires: {
			eyebrow: 'Kule sektörleri',
			title: 'İki kat. Çıkış yok.',
			intro: 'Her sektör koşunun kurallarını yeniden yazar. Katı öğren ya da ona yem ol.',
			threatLabel: 'Tehdit',
			hazardLabel: 'Tehlikeler',
			sectors: {
				dataVault: {
					code: 'Sektör 01',
					title: 'Veri Kasası',
					threat: 'Seviye II',
					hazard:
						'Soğutma hatları, çöken raflar ve sen ilerledikçe odayı yeniden yazan sentry kafesleri.'
				},
				blackIceRooftop: {
					code: 'Sektör 02',
					title: 'Black-ICE Çatısı',
					threat: 'Seviye IV',
					hazard:
						'Yağmurdan kaygan plakalar, iyon fırtınaları ve arenayı faz faz kapatan bariyer dronları.'
				}
			}
		}
	},
	media: {
		gallery: {
			eyebrow: 'Görsel arşiv',
			title: 'Kule’den kareler.',
			intro:
				'Kule’nin içinden ortam çalışmaları ve operatif görselleri. Tam görünüm için bir kareye dokun.',
			categories: {
				environment: 'Ortam',
				operative: 'Operatif'
			},
			lightbox: {
				label: 'Medya görüntüleyici',
				close: 'Görüntüleyiciyi kapat',
				previous: 'Önceki kare',
				next: 'Sonraki kare'
			},
			items: {
				spire: {
					title: 'Kule Tacı',
					caption: 'Mega-şirket omurgası, üst geçiş halkasından.'
				},
				dataVault: {
					title: 'Veri Kasası',
					caption: 'Sektör 01 — üç kat Black-ICE’in arkasındaki soğutmalı kasa.'
				},
				blackIceRooftop: {
					title: 'Black-ICE Çatısı',
					caption: 'Sektör 02 — yağmur, iyon fırtınaları ve hiç boşalmayan bir helikopter pisti.'
				},
				vex: {
					title: 'VEX',
					caption: 'Kırıcı. Çift plazma katana. Sabrı yok.'
				},
				nyx: {
					title: 'NYX',
					caption: 'Netrunner. Monowire kamçı. Çoktan deck’inin içinde.'
				},
				kron: {
					title: 'KRON',
					caption: 'İnfazcı. Hidrolik gauntlet. Tek cevap, tekrar tekrar.'
				}
			}
		},
		specs: {
			eyebrow: 'Kurulum',
			title: 'Sistem gereksinimleri',
			intro: 'Kule’nin senden istediği. Minimumun altı desteklenmez.',
			columns: {
				spec: 'Bileşen',
				minimum: 'Minimum',
				recommended: 'Önerilen'
			},
			rows: {
				os: 'İşletim sistemi',
				cpu: 'İşlemci',
				ram: 'Bellek',
				gpu: 'Ekran kartı',
				storage: 'Depolama',
				display: 'Ekran'
			},
			footnote:
				'Önerilen seviyede 1080p 60 fps hedeflenir. Sektör akışı için SSD zorunlu; HDD desteklenmez.'
		}
	},
	developer: {
		kicker: 'Tek geliştirici',
		role: 'Bilgisayar Mühendisi · Oyun Geliştirici · HEXWORM’un tek yaratıcısı',
		bio: 'Endüstriyel oyun teknolojilerinde çalışan bir bilgisayar mühendisi. HEXWORM’u tek başıma tasarlayıp geliştiriyorum: savaş, sistemler, shader’lar ve okuduğun bu site. Okunaklı dövüşleri ve araya girmeyen arayüzleri önemsiyorum.',
		journeyTitle: 'Yolculuk',
		stackTitle: 'Teknik dosya',
		contactTitle: 'Doğrudan hat',
		contactNote: 'İş birlikleri, devlog soruları ve gerçekten yayına giren işler için.',
		timeline: {
			spark: {
				title: 'İlk Kıvılcım ve Kendi Kendine Unity',
				description:
					'İlkokulda bilgisayar mühendisi olmaya karar verdi; lisede Unity’yi kendi başına öğrenmeye başladı.'
			},
			academy: {
				title: 'Bilgisayar Mühendisliği ve Google Akademisi',
				description:
					'Üniversitede güçlü bir algoritma ve yazılım mühendisliği temeli kurarken Unity becerilerini derinleştirdi; Google Türkiye Oyun ve Uygulama Akademisi’ni sertifikalı bir projeyle tamamladı.'
			},
			industry: {
				title: 'Endüstriyel Oyun Teknolojileri (Uzaktan)',
				description:
					'Oyun teknolojileriyle endüstriyel ve sektörel çözümler geliştiren bir şirkette staj yaptı; ardından tam zamanlı katıldı ve hâlâ uzaktan çalışıyor.'
			},
			independent: {
				title: 'Bağımsız Projeler ve Görsel Tasarım',
				description:
					'Boş zamanlarında solo oyun ve web projeleri geliştiriyor; mühendislikle UX/UI zanaatını birleştirmek için Görsel İletişim Tasarımı’nda yüksek lisans yapıyor.'
			}
		},
		stack: {
			game: 'Oyun ve Etkileşim',
			web: 'Web ve Backend',
			design: 'Tasarım ve İş Akışı'
		},
		devlog: {
			eyebrow: 'Geliştirme günlüğü',
			title: 'Tezgâhtan.',
			intro:
				'HEXWORM yapımından kısa teknik notlar. Koddan hızlı koşan yol haritaları yok.',
			status: {
				completed: 'Tamamlandı',
				inProgress: 'Sürüyor',
				active: 'Aktif'
			},
			entries: {
				combat: {
					title: 'Çekirdek Savaş ve 2.5D İzometrik Kamera Prototipi (Unity)',
					body: 'Dash, parry ve hit-stop gri kutu arenada oynanabilir durumda. İzometrik kamera operatifi sabit eğimle takip ediyor, yön değişimlerinde yumuşuyor.'
				},
				payloads: {
					title: 'Payload ve Chrome Sinerji Mimarisi',
					body: 'Dokuz modül ailesi birleştirilebilir etki düğümleri olarak modellendi. Her build’in bir bedeli olması için yığın limitleri ve bozulma kuralları ayarlanıyor.'
				},
				art: {
					title: 'Cel-Shaded Sanat Yönetimi ve Görsel Kimlik',
					body: 'İki tonlu shader, mürekkep konturu ve asit/magenta/cyan paleti sabitlendi. Nihai operatif silüetleri build’e taşınıyor.'
				},
				dossier: {
					title: 'Herkese Açık Web Dosyası ve Oynanabilir Demo Hazırlığı',
					body: 'Bu site artık herkese açık dosya: kadro, sistemler, medya ve gereksinimler. Sıradaki eşik, tek operatif ve tek tam sektörle oynanabilir bir dilim.'
				}
			}
		}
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
				'Kule’nin içinden konsept kareler ve seni içeri sokacak donanım gereksinimleri.'
		},
		developer: {
			eyebrow: 'Künye',
			title: 'Geliştirici',
			description:
				'HEXWORM, Onuralp Yılkın tarafından tasarlanıyor, kodlanıyor ve resimleniyor. Açıkta geliştirilen bağımsız bir proje — günlüğü takip et ya da iletişime geç.'
		}
	}
};
