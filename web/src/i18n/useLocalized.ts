import { useCallback } from 'react';
import type { Localized } from '@/content/types';
import { useLanguage } from './LanguageContext';
import { getLocalizedValue } from './localize';

/**
 * Returns `l(obj)` that resolves a Localized value for the current language,
 * plus the usual `t` / `language` from the language context.
 *
 *   const { l, t } = useLocalized();
 *   <h1>{l(project.titles)}</h1>
 */
export function useLocalized() {
    const { language, t } = useLanguage();
    const l = useCallback(
        <T = string>(obj: Localized<T> | undefined): T | undefined => getLocalizedValue(obj, language),
        [language],
    );
    return { l, t, language };
}

/** Title/subtitle for a page, from the `page.<key>.title|subtitle` locale keys. */
export function usePageText(pageKey: string) {
    const { t } = useLanguage();
    return { title: t(`page.${pageKey}.title`), subtitle: t(`page.${pageKey}.subtitle`) };
}
