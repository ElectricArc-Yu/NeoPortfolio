import { useLocation } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';
import { usePageTitleOverride } from '@/shared/hooks/usePageTitle';
import { getAssetPath } from '@/shared/lib/assetPath';
import { site, type TitleFormat } from '@/config/site';
import { getPageKey } from '../routes';

export function formatTitle(globalTitle: string, pageTitle: string | undefined, format: TitleFormat): string {
    if (!pageTitle) return globalTitle;
    switch (format) {
        case 'GlobalPage': return `${globalTitle} | ${pageTitle}`;
        case 'PageGlobal': return `${pageTitle} | ${globalTitle}`;
        case 'GlobalOnly': return globalTitle;
        case 'PageOnly': return pageTitle;
    }
}

/**
 * Document title + favicon for the current route.
 * Pages with a dynamic title (e.g. project detail) override it via `usePageTitle`.
 */
export function usePageMeta() {
    const { pathname } = useLocation();
    const { t } = useLanguage();

    const override = usePageTitleOverride();

    const pageKey = getPageKey(pathname);
    const titleKey = `page.${pageKey}.title`;
    const pageTitle = override ?? (pageKey && t(titleKey) !== titleKey ? t(titleKey) : undefined);
    const title = formatTitle(t('brand.title'), pageTitle, site.brand.titleFormat);
    const favicon = (pageKey && site.pageFavicons[pageKey]) || site.brand.favicon;

    useDocumentMeta(title, getAssetPath(favicon));
}
