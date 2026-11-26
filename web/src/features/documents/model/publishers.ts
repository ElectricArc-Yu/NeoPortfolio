import type { PublicDoc, Publisher } from '@/content';

/** Publishers that can appear in the badge wall (excludes 'None'). */
export const PUBLISHERS: Exclude<Publisher, 'None'>[] = [
    'IEEE', 'ACM', 'Springer', 'Elsevier', 'Wiley', 'Nature',
    'Science', 'Taylor & Francis', 'Oxford', 'Cambridge', 'IOP', 'GDC',
];

/** Short abbreviation for display inside compact square badges. */
const PUBLISHER_ABBR: Partial<Record<Publisher, string>> = {
    IEEE: 'IEEE',
    ACM: 'ACM',
    Springer: 'SPR',
    Elsevier: 'ELS',
    Wiley: 'WIL',
    Nature: 'NAT',
    Science: 'SCI',
    'Taylor & Francis': 'T&F',
    Oxford: 'OUP',
    Cambridge: 'CUP',
    IOP: 'IOP',
    GDC: 'GDC',
};

export const getPublisherAbbr = (publisher: Publisher): string =>
    PUBLISHER_ABBR[publisher] || publisher.slice(0, 3).toUpperCase();

export function countByPublisher(docs: PublicDoc[]): Partial<Record<Publisher, number>> {
    const counts: Partial<Record<Publisher, number>> = {};
    for (const { publisher } of docs) {
        if (publisher && publisher !== 'None') counts[publisher] = (counts[publisher] || 0) + 1;
    }
    return counts;
}

/** Publishers with at least one doc, most docs first, ties alphabetical. */
export function getActivePublishers(counts: Partial<Record<Publisher, number>>): Publisher[] {
    const countOf = (p: Publisher) => counts[p] || 0;
    return PUBLISHERS
        .filter(p => countOf(p) > 0)
        .sort((a, b) => countOf(b) - countOf(a) || a.localeCompare(b));
}
