import type { GDDType, PaperType, PublicDoc, Publisher } from '@/content';

/** Parses `YYYY.MM.DD` / `YYYY.MM` / `YYYY` into a local Date (missing parts default to 1). */
export function parseDocDate(dateStr: string): Date {
    const [year, month = '1', day = '1'] = dateStr.split('.');
    return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
}

/** Undated docs (unpublished work) rank first and keep their file order among themselves. */
const byDateDesc = (a: PublicDoc, b: PublicDoc): number => {
    if (!a.date || !b.date) return Number(!b.date) - Number(!a.date);
    return parseDocDate(b.date).getTime() - parseDocDate(a.date).getTime();
};

/** Full papers rank above letters, which rank above everything else. */
export function paperTypePriority(type?: PaperType): number {
    if (type === 'Full Paper' || type === 'Paper') return 3;
    if (type === 'Letter') return 2;
    return 1;
}

const impactFactorOf = (doc: PublicDoc): number => parseFloat(doc.impactFactor || '0') || 0;

/** Papers: impact factor desc, then date desc, then paper type priority. */
export function comparePapers(a: PublicDoc, b: PublicDoc): number {
    const byImpact = impactFactorOf(b) - impactFactorOf(a);
    if (byImpact !== 0) return byImpact;
    const byDate = byDateDesc(a, b);
    if (byDate !== 0) return byDate;
    return paperTypePriority(b.paperType) - paperTypePriority(a.paperType);
}

export function filterByPublisher(docs: PublicDoc[], publisher: Publisher | null): PublicDoc[] {
    return publisher ? docs.filter(doc => doc.publisher === publisher) : docs;
}

/** Display order of GDD groups. */
export const GDD_TYPE_ORDER: GDDType[] = ['Test', 'Analysis', 'Methodology', 'GDD'];

export const gddTypeOf = (doc: PublicDoc): GDDType => doc.gddType || 'GDD';

/** Groups GDD docs by `gddType` (default 'GDD'), each group sorted newest first. */
export function groupGddsByType(docs: PublicDoc[]): Partial<Record<GDDType, PublicDoc[]>> {
    const groups: Partial<Record<GDDType, PublicDoc[]>> = {};
    for (const doc of docs) {
        (groups[gddTypeOf(doc)] ??= []).push(doc);
    }
    for (const items of Object.values(groups)) items.sort(byDateDesc);
    return groups;
}

export interface DocumentSections {
    papers: PublicDoc[];
    lectures: PublicDoc[];
    gddsByType: Partial<Record<GDDType, PublicDoc[]>>;
}

/** Splits docs into the three page sections, each sorted for display. */
export function buildSections(docs: PublicDoc[]): DocumentSections {
    return {
        papers: docs.filter(d => d.category === 'Paper').sort(comparePapers),
        lectures: docs.filter(d => d.category === 'Lecture').sort(byDateDesc),
        gddsByType: groupGddsByType(docs.filter(d => d.category === 'GDD')),
    };
}

/** Abstracts longer than this are truncated until expanded. */
export const ABSTRACT_LIMIT = 150;

export interface AbstractView {
    text: string;
    isLong: boolean;
}

export function truncateAbstract(description: string, expanded: boolean, limit = ABSTRACT_LIMIT): AbstractView {
    const isLong = description.length > limit;
    return { text: isLong && !expanded ? description.slice(0, limit) + '...' : description, isLong };
}

/** Impact factor badge is hidden for empty, 'N/A' and '0'. */
export const hasImpactFactor = (impactFactor?: string): impactFactor is string =>
    !!impactFactor && impactFactor !== 'N/A' && impactFactor !== '0';

/** Lectures link straight to their published page, falling back to the preprint. */
export const getLectureUrl = (doc: PublicDoc): string => doc.externalUrl || doc.preprintUrl || '';

export type DocOpenAction = { kind: 'external'; url: string } | { kind: 'pdf'; url: string } | null;

/** Opening a doc: its external page if any, else the internal PDF preview, else nothing. */
export function getDocOpenAction(doc: PublicDoc): DocOpenAction {
    if (doc.externalUrl) return { kind: 'external', url: doc.externalUrl };
    if (doc.url) return { kind: 'pdf', url: doc.url };
    return null;
}

/** Locale keys for GDD group titles/descriptions. */
export const GDD_TYPE_TEXT_KEYS: Record<GDDType, { title: string; description: string }> = {
    Test: { title: 'Design Tests', description: 'Design Tests Description' },
    Analysis: { title: 'Analysis & Research', description: 'Analysis & Research Description' },
    Methodology: { title: 'Methodology & Tutorials', description: 'Methodology & Tutorials Description' },
    GDD: { title: 'Full Game Design Documents', description: 'Full Game Design Documents Description' },
};
