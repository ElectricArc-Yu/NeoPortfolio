export type ProjectType = 'Commercial' | 'Personal' | 'Miscellaneous';
/** Small entries grouped onto one collection card instead of standing alone. */
export type ProjectCollection = 'jam' | 'tools';
export type Engine = 'Unity' | 'Unreal' | 'Python' | 'Other';
export type GameType = 'Action' | 'RPG' | 'Strategy' | 'Puzzle' | 'Web Site' | 'Simulation' | 'Survival' | 'Horror' | 'Platformer' | 'Tool' | 'Analysis' | 'Visual Novel' | 'Action RPG' | 'FPS' | 'Hero Shooter' | 'World-building' | 'IP Framework' | 'SoC' | 'Automation' | 'Role-playing' | 'Other';

/**
 * Generic localized structure
 */
export type Localized<T = string> = Record<string, T>;

/**
 * Translation dictionary structure
 */
export type Translations = Localized<Localized<string>>;

export interface MainProject {
    id: string;
    titles: Localized;
    descriptions?: Localized;
    gameType?: GameType | GameType[];
}

export interface ProjectLink {
    labels: Localized;
    urls: Localized; // Usually same URL, but can vary by language
    type: 'repo' | 'demo' | 'doc' | 'video' | 'Release Page' | 'waitlist' | 'code';
}

export interface Project {
    id: string;
    mainProjectId?: string;
    titles: Localized;
    timelineTitles?: Localized;
    type: ProjectType;
    collection?: ProjectCollection;
    /** Game Jam entries: how long the jam ran (e.g. "48h", "28d") and its theme. */
    jam?: { length?: string; theme?: Localized };
    /** Coursework: the school and course it was made for (shown on the Academic page). */
    course?: { school: Localized; name?: Localized };
    showPriority: number;
    /** Shown as a card on the home page; other standalone projects are listed below the cards. */
    featured?: boolean;
    /** Old work kept as a name (and its links) only: no detail page. */
    legacy?: boolean;
    /** Left out of the All projects list (e.g. a group card or a project shown inside another). */
    unlisted?: boolean;
    engine: Engine;
    gameType?: GameType | GameType[];
    role: string[];
    techStack?: string[];
    thumbnail: string;
    shortDescriptions: Localized;
    introduces?: Localized;

    // Localized Fields
    platforms?: Localized;
    durations?: Localized;
    startDate?: string;
    endDate?: string | 'Present';
    teamSizes?: Localized;
    /** Team breakdown; shown as count / role rows instead of `teamSizes`. */
    team?: { count: number; labels: Localized }[];

    // Metrics
    workHours?: number;
    /** Plain string (legacy) or per-language text. */
    sales?: string | Localized;
    prices?: Localized;

    // Detail Page Data
    status?: Localized;
    descriptions: Localized; // Markdown supported
    images: string[];
    video?: string;
    videos?: { type: 'youtube' | 'local', src: string, title?: string }[];
    workDistribution?: { labels: Localized, percentage: number }[];
    links: ProjectLink[];

    /** Ids of projects shown as cards on this project's page (a combined card such as the RWP group). */
    children?: string[];

    // GDD Integration
    gddPdfUrl?: string;
}

export type MediaPlatform = 'Bilibili' | 'YouTube' | 'XiaoYuZhou' | 'Gcores' | 'GameRes' | 'Podcast' | 'Local' | 'Other';

export interface PlatformLink {
    platform: MediaPlatform;
    urls: Localized;
    labels?: Localized; // If labels start with %X%, it's a styled label.
}

export interface MediaEpisode {
    id: string;
    episodeNumber: string;
    type?: ('video' | 'article') | ('video' | 'article')[];
    titles: Localized;
    descriptions?: Localized;
    date: string;
    duration?: string;
    thumbnail?: string;
    links: PlatformLink[];
    isPublished?: boolean;
    scheduledDate?: string;
}

export interface PodcastEpisode {
    id: string;
    episodeNumber: string;
    titles: Localized;
    isPublished?: boolean;
    scheduledDate?: string;
}

export interface MediaSeries {
    id: string;
    seriesNames: Localized;
    type: 'video-series' | 'podcast-series';
    seriesBadges?: string[];
    languages: string[];
    descriptions: Localized;
    thumbnail?: string;
    episodes?: MediaEpisode[];
    mainLinks?: PlatformLink[];
    podcastEpisodes?: PodcastEpisode[];
    episodesCount?: number;
}

export interface MediaItem {
    id: string;
    titles: Localized;
    type: 'video' | 'podcast' | 'analysis';
    carrier: 'Bilibili' | 'YouTube' | 'Local' | 'XiaoYuZhou' | 'Other';
    languages: string[];
    url: string;
    thumbnail?: string;
    descriptions: Localized;
    date: string;
    isCollection: boolean;
    duration?: string;
    episodesCount?: number;
}

export interface ResumeData {
    header: {
        names: Localized;
        email: string;
        phone?: string;
        roles: Localized;
        /** `webOnly`: shown on the site's resume page but left out of the downloaded resume. */
        links: { labels: Localized; urls: Localized; webOnly?: boolean }[];
    };
    about: Localized;
    experience: {
        companies: Localized;
        roles: Localized;
        period: string;
        sizes: Localized;
        details: Localized<string[]>;
    }[];
    education: {
        period: string;
        schools: Localized;
        degrees: Localized;
        gpa?: string;
        awards?: string[];
        status?: 0 | 1; // 0 = completed, 1 = in progress (shows "Offer Received" instead of GPA)
    }[];
    certifications?: {
        id: string;
        abbreviation?: string;
        titles: Localized;
        date: string;
        url?: string;
        pdfUrl?: string;
        icon?: string;
        highlight?: boolean;
    }[];
    skills: {
        category: string;
        categories: Localized;
        /** Plain string for names that read the same in every language (e.g. "Unity"). */
        items: { name: string | Localized; highlight?: boolean }[];
    }[];
    cta?: {
        texts: Localized;
        link: string;
    };
}

export type DocCategory = 'GDD' | 'Paper' | 'Lecture';
export type PaperType = 'Letter' | 'Paper' | 'Full Paper' | 'Preprint' | 'Technical Report';
export type GDDType = 'Test' | 'Analysis' | 'Methodology' | 'GDD';
export type LectureType = 'Lecture' | 'Conference';

export type Publisher = 'IEEE' | 'ACM' | 'Springer' | 'Elsevier' | 'Wiley' | 'Nature' | 'Science' | 'Taylor & Francis' | 'Oxford' | 'Cambridge' | 'IOP' | 'GDC' | 'None';

export interface PublicDoc {
    id: string;
    titles: Localized;
    date?: string; // Omitted for unpublished papers
    descriptions: Localized; // Abstract
    /** One sentence shown on the Academic page above the abstract. */
    summaries?: Localized;
    /** Paper keywords, shown under the abstract. */
    keywords?: string[];
    url?: string; // PDF for internal docs
    externalUrl?: string; // Published page link

    category: DocCategory;
    gddType?: GDDType;
    originalLangs: Localized | string; // Full localized object OR shorthand: 'CN', 'EN', 'JA', etc.
    lengths: Localized | string;       // Full localized object OR shorthand: just a number like '8' (pages auto-generated)
    isInternal: boolean;
    targetPositions?: Localized;

    publisher: Publisher;
    paperType?: PaperType;
    journal?: string;
    impactFactor?: string;
    preprintUrl?: string;

    // Lecture-specific fields
    lectureType?: LectureType; // 'Lecture' or 'Conference'
    venue?: string; // Full name of conference/school/platform (e.g. "Games for Change")
    duration?: string; // e.g. "45 min"
    deckUrl?: string; // Link to slides/deck
}

/**
 * Service item for the Services page
 */
export interface ServiceItem {
    id: string;
    titles: Localized;
    descriptions: Localized;
    icon?: string;
    showPriority: number;
    ctaTitle?: Localized; // Optional override for the button text
    emailTemplate?: {
        subject?: Localized;
        body?: Localized;
    };
}

/**
 * Services page data structure
 */
export interface ServicesData {
    intro: Localized;
    aboutTitle: Localized;
    aboutContent: Localized;
    sectionTitle: Localized;
    ctaText: Localized;
    items: ServiceItem[];
    serviceStatus?: string;
    contact?: {
        email: string;
        subjectPrefix?: Localized;
    };
}

/**
 * Community (guild) page data
 */
export interface GuildCovenantItem {
    iconName: string;
    title: Localized;
    text?: Localized;
}

export interface GuildData {
    coreValues: GuildCovenantItem[];
    covenantTitle: Localized;
    covenantItems: GuildCovenantItem[];
    principlesTitle: Localized;
    principles: GuildCovenantItem[];
    applyTitle: Localized;
    applyDescription: Localized;
    applyButton: Localized;
    footer: Localized;
}

/**
 * Contact page section. `iconName` is a plain string key; the UI maps it to an icon.
 */
export interface ContactSection {
    id: string;
    iconName: 'Briefcase' | 'Users' | 'MonitorSmartphone' | 'Handshake' | 'Compass';
    titles: Localized;
    descriptions: Localized;
    subjects: Localized;
    bodies: Localized;
}

/** Work Examples page: translated excerpts of real design documents. */
export interface WorkExamplesData {
    intro: Localized;
    items: {
        id: string;
        titles: Localized;
        /** PDF; omit until the excerpt is ready. */
        url?: string;
        /** Id of a document in content/articles: opens in the reading overlay instead of the PDF viewer. */
        doc?: string;
        /** A web page (e.g. a tool): opens in a new tab. */
        link?: string;
    }[];
}

/** A long-form document shown on the Docs page and at /docs/<id>. Body text lives in NN-<id>.<LANG>.md. */
export interface Article {
    id: string;
    titles: Localized;
    summaries?: Localized;
    /** Short grouping label, e.g. "Design doc", "Analysis". */
    categories?: Localized;
    date?: string;
    /** Shown only in development builds. */
    draft?: boolean;
    bodies: Localized;
}
