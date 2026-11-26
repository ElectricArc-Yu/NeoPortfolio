/**
 * Language-neutral site configuration.
 * All human-readable text lives in `src/i18n/locales/*.json` (keys noted inline).
 */

export type SiteStatus = 'WIP' | 'Launched' | 'OutDated';
export type TitleFormat = 'GlobalPage' | 'PageGlobal' | 'GlobalOnly' | 'PageOnly';

export const site = {
    /** Label text: `status.<SiteStatus>` */
    status: 'Launched' as SiteStatus,
    autoOutdatedDate: '2026-06-30',
    statusColors: {
        WIP: '#f59e0b',
        Launched: '#10b981',
        OutDated: '#6b7280',
    } satisfies Record<SiteStatus, string>,

    /** Text: `footer.disclaimer`, `footer.subFooter` */
    footer: { owner: 'YuChenhaoran', year: '2026' },

    contact: { email: 'yuchenhaoran@prelude.games' },

    /** Text: `brand.title`. Page titles: `page.<key>.title` */
    brand: { favicon: '/webicon.ico', titleFormat: 'GlobalPage' as TitleFormat },

    /** Optional per-page favicon overrides, keyed by route key. */
    pageFavicons: { services: '/services.ico' } as Partial<Record<string, string>>,

    loader: {
        displayName: 'Yu Chenhaoran',
        welcomeMessage: "Welcome to Electric Arc's World",
    },
} as const;

/** Current status, forced to 'OutDated' once `autoOutdatedDate` has passed. */
export const getComputedStatus = (today: Date = new Date()): SiteStatus =>
    today > new Date(site.autoOutdatedDate) ? 'OutDated' : site.status;
