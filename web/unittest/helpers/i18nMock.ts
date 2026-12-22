/**
 * Builds a replacement for `@/i18n/languages` with test messages.
 *   vi.mock('@/i18n/languages', async () =>
 *       (await import('./helpers/i18nMock')).languagesModule({ EN: { hello: 'Hello' }, CN: {} }));
 */
const LABELS: Record<string, string> = { EN: 'English', CN: '简体中文', JA: '日本語' };
const HTML_LANG: Record<string, string> = { EN: 'en', CN: 'zh-CN', JA: 'ja' };
const PREFIXES: Record<string, string[]> = { EN: ['en'], CN: ['zh'], JA: ['ja'] };

export function languagesModule(
    messages: Record<string, Record<string, string>>,
    preparing: Record<string, { message: string; ok: string }> = {},
) {
    const LANGUAGES = Object.entries(messages).map(([code, msgs]) => ({
        code,
        label: LABELS[code] ?? code,
        htmlLang: HTML_LANG[code] ?? code.toLowerCase(),
        browserPrefixes: PREFIXES[code] ?? [code.toLowerCase()],
        messages: msgs,
    }));
    return {
        LANGUAGES,
        DEFAULT_LANGUAGE: 'EN',
        FALLBACK_LANGUAGES: ['EN', 'CN'],
        findLanguage: (code: string) => LANGUAGES.find(l => l.code === code),
        PREPARING_LANGUAGES: preparing,
        isPreparing: (code: string) => Object.hasOwn(preparing, code),
    };
}
