import type { Localized } from '@/content/types';
import { FALLBACK_LANGUAGES } from './languages';

/**
 * Picks the value for `lang`, falling back to FALLBACK_LANGUAGES, then the first available key.
 */
export function getLocalizedValue<T>(localizedObj: Localized<T> | undefined, lang: string): T | undefined {
    if (!localizedObj) return undefined;
    if (localizedObj[lang] !== undefined) return localizedObj[lang];

    for (const fallback of FALLBACK_LANGUAGES) {
        if (localizedObj[fallback] !== undefined) return localizedObj[fallback];
    }

    const keys = Object.keys(localizedObj);
    return keys.length > 0 ? localizedObj[keys[0]] : undefined;
}

/** Resolves text that is either shared by every language (plain string) or localized. */
export function localizeText(value: string | Localized, lang: string): string {
    return typeof value === 'string' ? value : getLocalizedValue(value, lang) ?? '';
}

type Translate = (key: string) => string;

/**
 * Resolves an `originalLangs` field: a Localized object, or a language code shorthand like 'EN'.
 * Language names come from the `lang.<CODE>` locale keys.
 */
export function resolveOriginalLang(value: Localized | string, displayLang: string, t: Translate): string {
    if (typeof value === 'string') {
        const key = `lang.${value.toUpperCase()}`;
        const name = t(key);
        return name === key ? value : name;
    }
    return getLocalizedValue(value, displayLang) || '';
}

/**
 * Resolves a `lengths` field: a Localized object, a page count like '8', or free text like '45 min'.
 */
export function resolveLength(value: Localized | string, displayLang: string): string {
    if (typeof value !== 'string') return getLocalizedValue(value, displayLang) || '';

    const num = value.trim();
    if (!/^\d+$/.test(num)) return value;

    const n = parseInt(num, 10);
    if (displayLang === 'CN') return `${n}页`;
    if (displayLang === 'JA') return `${n}ページ`;
    return `${n} ${n === 1 ? 'Page' : 'Pages'}`;
}
