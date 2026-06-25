import en from './en.json';
import sv from './sv.json';
import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';

const STORAGE_KEY = 'gg_locale';

export type Locale = 'en' | 'sv';
export type Translations = typeof en;

const translations: Record<Locale, Translations> = { en, sv };

function getInitialLocale(): Locale {
	if (browser) {
		const stored = localStorage.getItem(STORAGE_KEY) as Locale;
		if (stored && stored in translations) return stored;
		const nav = navigator.language.slice(0, 2).toLowerCase();
		if (nav === 'sv') return 'sv';
	}
	return 'en';
}

export const locale = writable<Locale>(getInitialLocale());

locale.subscribe((value) => {
	if (browser) localStorage.setItem(STORAGE_KEY, value);
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const t = derived(locale, ($locale) => {
	const msgs = translations[$locale];
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	return function get(key: string, vars?: Record<string, string | number>): any {
		const keys = key.split('.');
		let result: unknown = msgs;
		for (const k of keys) {
			if (result !== null && typeof result === 'object') {
				result = (result as Record<string, unknown>)[k];
			} else {
				return key;
			}
		}
		if (result === undefined || result === null) return key;
		if (typeof result === 'string' && vars) {
			return result.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
		}
		return result;
	};
});
