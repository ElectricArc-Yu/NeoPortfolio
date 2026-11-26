import type { GameType, Localized, Project, ProjectCollection, ProjectLink, ProjectType } from '@/content';
import { formatDuration } from '@/shared/lib/formatters';

/** Translation and localization functions a selector needs; supplied by `useLocalized()`. */
export interface LocaleTools {
    l: (obj: Localized | undefined) => string | undefined;
    t: (key: string) => string;
    language: string;
}

// ---------- Lists ----------

/** Highest `showPriority` first. Does not mutate the input. */
export function sortByShowPriority<T extends { showPriority: number }>(items: readonly T[]): T[] {
    return [...items].sort((a, b) => b.showPriority - a.showPriority);
}

/** Projects of one type, sorted by `showPriority`. */
export function selectProjectsByType(items: readonly Project[], type: ProjectType): Project[] {
    return sortByShowPriority(items).filter(p => p.type === type);
}

export interface HomeSections {
    commercial: Project[];
    personal: Project[];
    collections: Record<ProjectCollection, Project[]>;
    /** Every project, most recently finished first. */
    all: Project[];
}

/**
 * Splits projects into the home page's blocks: the hand-picked (`featured`) commercial and
 * personal cards (collection entries included), the two collections, and the list of every project.
 */
export function selectHomeSections(items: readonly Project[]): HomeSections {
    const sorted = sortByShowPriority(items);
    // A featured entry gets a card even when it also belongs to a collection.
    const featured = sorted.filter(p => p.featured);
    return {
        commercial: featured.filter(p => p.type === 'Commercial'),
        personal: featured.filter(p => p.type !== 'Commercial'),
        collections: {
            jam: sorted.filter(p => p.collection === 'jam'),
            tools: sorted.filter(p => p.collection === 'tools'),
        },
        all: sortByLatest(sorted.filter(p => !p.unlisted)),
    };
}

/** The date a project is sorted by: its end date ("Present" counts as now), else its start date. */
export function latestDate(project: Project): string {
    const end = project.endDate === 'Present' ? '9999.99' : project.endDate;
    return end || project.startDate || '';
}

/** Most recently finished first. Does not mutate the input. */
export function sortByLatest<T extends Project>(items: readonly T[]): T[] {
    return [...items].sort((a, b) => latestDate(b).localeCompare(latestDate(a)));
}

/** The year a project started, or an empty string. */
export function projectYear(project: Project): string {
    return project.startDate?.slice(0, 4) ?? '';
}

export function findProject(items: readonly Project[], id: string | undefined): Project | undefined {
    return items.find(p => p.id === id);
}

// ---------- Card ----------

/** `gameType` as a list (it may be stored as a single value). */
export function toGameTypes(gameType: GameType | GameType[] | undefined): GameType[] {
    if (gameType === undefined) return [];
    return Array.isArray(gameType) ? gameType : [gameType];
}

/** A GDD badge is shown when a GDD PDF or any `doc` link exists. */
export function hasGdd(project: Project): boolean {
    return !!project.gddPdfUrl || project.links.some(l => l.type === 'doc');
}

/** Sales text in the current language (`sales` may be a plain string or per-language). */
export function salesText(project: Project, l: LocaleTools['l']): string | undefined {
    const { sales } = project;
    return typeof sales === 'string' ? sales : l(sales);
}

/** Corner metric on the card: sales for commercial work, otherwise hours. */
export function cardMetric(project: Project, l: LocaleTools['l']): string {
    if (project.type === 'Commercial') return salesText(project, l) ?? '';
    return project.workHours ? `${project.workHours}h` : '';
}

// ---------- Links ----------

export type LinkAction = 'pdf' | 'code' | 'external';

/** What clicking a project link does: preview as PDF, preview as code, or follow the link. */
export function classifyLink(url: string, type: ProjectLink['type']): LinkAction {
    if (type === 'doc' || url.toLowerCase().endsWith('.pdf')) return 'pdf';
    if (type === 'code') return 'code';
    return 'external';
}

export interface QuickLinkView {
    key: string;
    /** Empty for a link that is listed but not available yet (shown greyed out). */
    url: string;
    label: string;
    type: ProjectLink['type'];
}

/**
 * Links resolved for the current language. Links without a URL are dropped, except a waitlist,
 * which stays as a disabled entry until it has one.
 */
export function buildQuickLinks(links: readonly ProjectLink[], l: LocaleTools['l']): QuickLinkView[] {
    return links.flatMap((link, index) => {
        const url = l(link.urls) ?? '';
        if (!url && link.type !== 'waitlist') return [];
        return [{ key: `${index}`, url, label: l(link.labels) || '', type: link.type }];
    });
}

// ---------- Info rows ----------

export interface InfoTag {
    id: string;
    label: string;
}

/** `text` plain value; `highlight` / `status` emphasized value; `tags` tag list; `team` count/role rows; `distribution` the work chart. */
export type InfoRowView =
    | { key: string; label: string; variant: 'text' | 'highlight' | 'status'; value: string | undefined }
    | { key: string; label: string; variant: 'tags'; tags: InfoTag[] }
    | { key: string; label: string; variant: 'team'; members: { count: number; role: string }[] }
    | { key: string; label: string; variant: 'distribution' };

const toTags = (keys: readonly string[], t: LocaleTools['t']): InfoTag[] =>
    keys.map(key => ({ id: key, label: t(key) }));

/** Type labels on the detail page: every game type, or the project type when none is set. */
export function detailTypeKeys(project: Project): string[] {
    if (Array.isArray(project.gameType)) return project.gameType;
    return [project.gameType || project.type];
}

/**
 * The rows of the "Project Info" card, in the fixed order every project uses:
 * role, type, time split, platform, period, team, then one closing row —
 * price / sales when released, status when unreleased, hours for personal work.
 */
export function buildInfoRows(project: Project, { l, t, language }: LocaleTools): InfoRowView[] {
    const rows: InfoRowView[] = [];

    rows.push({ key: 'roles', label: t('Project Role'), variant: 'tags', tags: toTags(project.role, t) });
    rows.push({ key: 'type', label: t('Type'), variant: 'tags', tags: toTags(detailTypeKeys(project), t) });

    if (project.workDistribution?.length) {
        rows.push({ key: 'distribution', label: t('Work Distribution'), variant: 'distribution' });
    }

    const optionalText: [key: string, labelKey: string, value: string | undefined][] = [
        ['platform', 'Platform', l(project.platforms)],
        ['duration', 'Project Cycle', l(project.durations)],
    ];
    for (const [key, labelKey, value] of optionalText) {
        if (value) rows.push({ key, label: t(labelKey), variant: 'text', value });
    }

    if (project.team?.length) {
        rows.push({
            key: 'teamSize',
            label: t('Team Size'),
            variant: 'team',
            members: project.team.map(m => ({ count: m.count, role: l(m.labels) ?? '' })),
        });
    } else {
        const teamSize = l(project.teamSizes);
        if (teamSize) rows.push({ key: 'teamSize', label: t('Team Size'), variant: 'text', value: teamSize });
    }

    const sales = salesText(project, l);
    if (project.type === 'Commercial' && sales) {
        const price = l(project.prices);
        rows.push({
            key: 'sales',
            label: price ? t('Price / Sales') : t('Sales'),
            variant: 'highlight',
            value: price ? `${price} / ${sales}` : sales,
        });
    } else if (project.status) {
        rows.push({ key: 'status', label: t('Status'), variant: 'status', value: l(project.status) });
    } else if (project.type !== 'Commercial') {
        rows.push({
            key: 'hours',
            label: t('Work Hours'),
            variant: 'highlight',
            value: project.workHours ? formatDuration(project.workHours, language, t) : t('projects.notAvailable'),
        });
    }

    return rows;
}

// ---------- Text ----------

/** Splits the introduction into lines (empty lines kept: they render as larger gaps). */
export function splitLines(text: string | undefined): string[] {
    return text ? text.split('\n') : [];
}
