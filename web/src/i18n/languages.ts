import CN from './locales/CN.json';
import EN from './locales/EN.json';
import JA from './locales/JA.json';

type Messages = Record<string, string>;

/**
 * Feature-local UI strings: `src/features/<feature>/locales/<CODE>.json`.
 * Loaded statically (eager) and merged over the global locale files, so each
 * feature owns its own strings and nothing is fetched at runtime.
 */
const featureLocaleFiles = import.meta.glob<Messages>('../features/*/locales/*.json', { eager: true, import: 'default' });

function withFeatureMessages(code: string, base: Messages): Messages {
    const merged: Messages = { ...base };
    for (const [path, messages] of Object.entries(featureLocaleFiles)) {
        if (path.endsWith(`/locales/${code}.json`)) Object.assign(merged, messages);
    }
    return merged;
}

/**
 * To add a language: create `locales/<CODE>.json` (and per-feature files) and add one entry below.
 */
export const LANGUAGES = [
    { code: 'CN', label: '中文', htmlLang: 'zh-CN', browserPrefixes: ['zh'], messages: withFeatureMessages('CN', CN) },
    { code: 'EN', label: 'English', htmlLang: 'en', browserPrefixes: ['en'], messages: withFeatureMessages('EN', EN) },
    { code: 'JA', label: '日本語', htmlLang: 'ja', browserPrefixes: ['ja'], messages: withFeatureMessages('JA', JA) },
] as const satisfies readonly {
    code: string;
    label: string;
    htmlLang: string;
    browserPrefixes: readonly string[];
    messages: Messages;
}[];

export type Language = string;

export const DEFAULT_LANGUAGE: Language = 'EN';
/** Order used when a localized value is missing for the current language. */
export const FALLBACK_LANGUAGES: readonly Language[] = ['EN', 'CN'];

export const findLanguage = (code: string) => LANGUAGES.find(l => l.code === code);

/**
 * Languages whose content is still being prepared. They stay listed in the switcher, but choosing one
 * shows a notice in that language instead of switching, and a stored or browser preference for one
 * falls back to the default. Empty this list to turn them back on.
 */
export const PREPARING_LANGUAGES: Record<Language, { message: string; ok: string }> = {
    CN: { message: '目前相关页面正在准备中。', ok: '知道了' },
    JA: { message: '現在、関連ページは準備中です。', ok: '閉じる' },
};

export const isPreparing = (code: string) => Object.hasOwn(PREPARING_LANGUAGES, code);
