import { browser } from '$app/env';
import { en, type Dictionary, type TranslationKey } from './en';
import { tr } from './tr';

export type { Dictionary, TranslationKey } from './en';

export type Locale = 'en' | 'tr';

const DEFAULT_LOCALE: Locale = 'en';
const STORAGE_KEY = 'hexworm.locale';
const LOCALES: readonly Locale[] = ['en', 'tr'];

const dictionaries: Record<Locale, Dictionary> = { en, tr };

/**
 * Reactive locale. Starts as English so the prerendered HTML is always the
 * default locale; a persisted choice is restored in `init()` — browser only.
 */
let locale = $state<Locale>(DEFAULT_LOCALE);
let initialized = false;

function isLocale(value: unknown): value is Locale {
	return value === 'en' || value === 'tr';
}

function readPath(dictionary: Dictionary, path: string): string | undefined {
	let current: unknown = dictionary;

	for (const segment of path.split('.')) {
		if (typeof current !== 'object' || current === null) return undefined;
		current = (current as Record<string, unknown>)[segment];
	}

	return typeof current === 'string' ? current : undefined;
}

function persist(next: Locale): void {
	if (!browser) return;

	try {
		window.localStorage.setItem(STORAGE_KEY, next);
	} catch {
		// Storage can be unavailable (private mode, blocked cookies) — the
		// language switch still works for the current session.
	}
}

function syncDocumentLang(): void {
	if (!browser) return;
	document.documentElement.lang = locale;
}

function setLocale(next: Locale): void {
	if (!isLocale(next) || next === locale) return;

	locale = next;
	persist(next);
	syncDocumentLang();
}

function toggleLocale(): void {
	setLocale(locale === 'en' ? 'tr' : 'en');
}

function init(): void {
	if (!browser || initialized) return;
	initialized = true;

	try {
		const stored = window.localStorage.getItem(STORAGE_KEY);
		if (isLocale(stored)) {
			locale = stored;
		}
	} catch {
		// Ignore unreadable storage and stay on the default locale.
	}

	syncDocumentLang();
}

/**
 * Zero-dependency i18n facade. Reading `i18n.locale` or calling `i18n.t(...)`
 * inside a component subscribes it to the reactive locale, so every label
 * re-renders when the language changes.
 */
export const i18n = {
	get locale(): Locale {
		return locale;
	},
	get locales(): readonly Locale[] {
		return LOCALES;
	},
	get dictionary(): Dictionary {
		return dictionaries[locale];
	},
	/** Translate a dot-path key, with optional `{token}` interpolation. */
	t(key: TranslationKey, values?: Record<string, string | number>): string {
		const template = readPath(dictionaries[locale], key) ?? readPath(en, key) ?? key;

		if (!values) return template;

		return template.replace(/\{(\w+)\}/g, (match: string, token: string) =>
			token in values ? String(values[token]) : match
		);
	},
	set: setLocale,
	toggle: toggleLocale,
	init
};
