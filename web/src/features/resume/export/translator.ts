import { DEFAULT_LANGUAGE, findLanguage } from '@/i18n/languages';
import type { Translate } from './types';

/**
 * Translator for an arbitrary export language (which may differ from the site language).
 * Falls back to the default language, then to the key itself.
 */
export function createExportTranslator(lang: string): Translate {
    const messages: Record<string, string> = findLanguage(lang)?.messages ?? {};
    const fallback: Record<string, string> = findLanguage(DEFAULT_LANGUAGE)?.messages ?? {};
    return (key: string) => messages[key] || fallback[key] || key;
}
