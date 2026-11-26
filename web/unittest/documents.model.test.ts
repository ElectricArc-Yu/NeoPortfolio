import { describe, it, expect } from 'vitest';
import type { PublicDoc } from '@/content';
import {
    buildSections,
    comparePapers,
    filterByPublisher,
    getDocOpenAction,
    getLectureUrl,
    groupGddsByType,
    hasImpactFactor,
    paperTypePriority,
    parseDocDate,
    truncateAbstract,
} from '@/features/documents/model/documents';
import { countByPublisher, getActivePublishers, getPublisherAbbr } from '@/features/documents/model/publishers';
import { buildMailto, formatCtaText, formatMarkdown, formatServiceStatus, formatStatusDate, sortServices } from '@/features/services/model/services';
import { buildContactMailto } from '@/features/contact/model/mailto';
import { buildApplicationMailto } from '@/features/community/model/community';

const doc = (overrides: Partial<PublicDoc>): PublicDoc => ({
    id: 'x',
    titles: { EN: 'T' },
    date: '2024.01.01',
    descriptions: {},
    category: 'Paper',
    originalLangs: 'EN',
    lengths: '1',
    isInternal: false,
    publisher: 'None',
    ...overrides,
});

const ids = (docs: PublicDoc[]) => docs.map(d => d.id);

describe('documents/model/documents', () => {
    it('parseDocDate handles full, month-only and year-only dates', () => {
        expect(parseDocDate('2024.03.15')).toEqual(new Date(2024, 2, 15));
        expect(parseDocDate('2024.03')).toEqual(new Date(2024, 2, 1));
        expect(parseDocDate('2024')).toEqual(new Date(2024, 0, 1));
    });

    it('paperTypePriority ranks full papers > letters > others', () => {
        expect(paperTypePriority('Full Paper')).toBe(3);
        expect(paperTypePriority('Paper')).toBe(3);
        expect(paperTypePriority('Letter')).toBe(2);
        expect(paperTypePriority('Preprint')).toBe(1);
        expect(paperTypePriority(undefined)).toBe(1);
    });

    it('comparePapers sorts by impact factor, then date, then type', () => {
        const papers = [
            doc({ id: 'lowIF', impactFactor: '1.0', date: '2025.01' }),
            doc({ id: 'highIF', impactFactor: '5.2', date: '2020.01' }),
            doc({ id: 'noIF-old', date: '2019.01' }),
            doc({ id: 'noIF-new-letter', date: '2023.01', paperType: 'Letter' }),
            doc({ id: 'noIF-new-full', date: '2023.01', paperType: 'Full Paper' }),
            doc({ id: 'NA', impactFactor: 'N/A', date: '2018.01' }),
        ];
        expect(ids([...papers].sort(comparePapers))).toEqual([
            'highIF', 'lowIF', 'noIF-new-full', 'noIF-new-letter', 'noIF-old', 'NA',
        ]);
    });

    it('comparePapers lists undated (unpublished) papers first, keeping their order', () => {
        const papers = [
            doc({ id: 'dated', date: '2025.01' }),
            doc({ id: 'draftA', date: undefined }),
            doc({ id: 'draftB', date: undefined }),
        ];
        expect(ids([...papers].sort(comparePapers))).toEqual(['draftA', 'draftB', 'dated']);
    });

    it('filterByPublisher returns all docs when no publisher is selected', () => {
        const docs = [doc({ id: 'a', publisher: 'IEEE' }), doc({ id: 'b', publisher: 'ACM' })];
        expect(filterByPublisher(docs, null)).toBe(docs);
        expect(ids(filterByPublisher(docs, 'ACM'))).toEqual(['b']);
    });

    it('groupGddsByType defaults to GDD and sorts each group newest first', () => {
        const groups = groupGddsByType([
            doc({ id: 'old', category: 'GDD', gddType: 'Test', date: '2020.01' }),
            doc({ id: 'new', category: 'GDD', gddType: 'Test', date: '2024.05' }),
            doc({ id: 'untyped', category: 'GDD' }),
        ]);
        expect(ids(groups.Test ?? [])).toEqual(['new', 'old']);
        expect(ids(groups.GDD ?? [])).toEqual(['untyped']);
        expect(groups.Analysis).toBeUndefined();
    });

    it('buildSections splits by category and sorts lectures by date', () => {
        const sections = buildSections([
            doc({ id: 'p', category: 'Paper' }),
            doc({ id: 'l-old', category: 'Lecture', date: '2021.01' }),
            doc({ id: 'l-new', category: 'Lecture', date: '2024.01' }),
            doc({ id: 'g', category: 'GDD', gddType: 'Analysis' }),
        ]);
        expect(ids(sections.papers)).toEqual(['p']);
        expect(ids(sections.lectures)).toEqual(['l-new', 'l-old']);
        expect(Object.keys(sections.gddsByType)).toEqual(['Analysis']);
    });

    it('truncateAbstract cuts long text until expanded', () => {
        const long = 'a'.repeat(151);
        expect(truncateAbstract('short', false)).toEqual({ text: 'short', isLong: false });
        expect(truncateAbstract(long, false)).toEqual({ text: 'a'.repeat(150) + '...', isLong: true });
        expect(truncateAbstract(long, true)).toEqual({ text: long, isLong: true });
        expect(truncateAbstract('a'.repeat(150), false).isLong).toBe(false);
    });

    it('hasImpactFactor hides empty, N/A and 0', () => {
        expect(hasImpactFactor(undefined)).toBe(false);
        expect(hasImpactFactor('')).toBe(false);
        expect(hasImpactFactor('N/A')).toBe(false);
        expect(hasImpactFactor('0')).toBe(false);
        expect(hasImpactFactor('3.1')).toBe(true);
    });

    it('getLectureUrl prefers externalUrl, then preprintUrl', () => {
        expect(getLectureUrl(doc({ externalUrl: 'e', preprintUrl: 'p' }))).toBe('e');
        expect(getLectureUrl(doc({ preprintUrl: 'p' }))).toBe('p');
        expect(getLectureUrl(doc({}))).toBe('');
    });

    it('getDocOpenAction picks external page, then PDF, then nothing', () => {
        expect(getDocOpenAction(doc({ externalUrl: 'https://e', url: 'a.pdf' }))).toEqual({ kind: 'external', url: 'https://e' });
        expect(getDocOpenAction(doc({ url: 'a.pdf' }))).toEqual({ kind: 'pdf', url: 'a.pdf' });
        expect(getDocOpenAction(doc({ externalUrl: '' }))).toBeNull();
    });
});

describe('documents/model/publishers', () => {
    const docs = [
        doc({ publisher: 'ACM' }),
        doc({ publisher: 'IEEE' }),
        doc({ publisher: 'IEEE' }),
        doc({ publisher: 'GDC' }),
        doc({ publisher: 'None' }),
    ];

    it('countByPublisher ignores "None"', () => {
        expect(countByPublisher(docs)).toEqual({ ACM: 1, IEEE: 2, GDC: 1 });
    });

    it('getActivePublishers orders by count desc, then name', () => {
        expect(getActivePublishers(countByPublisher(docs))).toEqual(['IEEE', 'ACM', 'GDC']);
    });

    it('getPublisherAbbr uses the abbreviation table', () => {
        expect(getPublisherAbbr('Taylor & Francis')).toBe('T&F');
        expect(getPublisherAbbr('Springer')).toBe('SPR');
        expect(getPublisherAbbr('None')).toBe('NON');
    });
});

describe('services / contact / community models', () => {
    const t = (key: string) =>
        ({ 'Service Suspend Pattern': 'Paused {start} to {end}', 'Service Start Pattern': 'From {date}' })[key] ?? key;

    it('formatStatusDate formats EN and CJK dates', () => {
        expect(formatStatusDate('2026.03.05', 'EN')).toBe('Mar 5, 2026');
        expect(formatStatusDate('2026.03', 'EN')).toBe('Mar 2026');
        expect(formatStatusDate('2026.03.05', 'CN')).toBe('2026年3月5日');
        expect(formatStatusDate('2026.03', 'JA')).toBe('2026年3月');
        expect(formatStatusDate('2026', 'EN')).toBe('2026');
    });

    it('formatServiceStatus handles ranges and single dates', () => {
        expect(formatServiceStatus('2026.01.01-2026.02.01', 'EN', t)).toBe('Paused Jan 1, 2026 to Feb 1, 2026');
        expect(formatServiceStatus('2026.04', 'EN', t)).toBe('From Apr 2026');
    });

    it('formatCtaText and formatMarkdown convert markdown subsets', () => {
        expect(formatCtaText('see [docs](/d)')).toBe('see <a href="/d">docs</a>');
        expect(formatMarkdown('**a**\nb')).toBe('<strong>a</strong><br />b');
    });

    it('sortServices orders by priority without mutating', () => {
        const items = [
            { id: 'a', titles: {}, descriptions: {}, showPriority: 1 },
            { id: 'b', titles: {}, descriptions: {}, showPriority: 5 },
        ];
        expect(sortServices(items).map(s => s.id)).toEqual(['b', 'a']);
        expect(items[0].id).toBe('a');
    });

    it('services buildMailto omits an empty body', () => {
        expect(buildMailto('a@b.c', 'S 1', '')).toBe('mailto:a@b.c?subject=S%201');
        expect(buildMailto('a@b.c', 'S', 'B 2')).toBe('mailto:a@b.c?subject=S&body=B%202');
    });

    it('buildContactMailto encodes subject and body', () => {
        expect(buildContactMailto('a@b.c', 'Hi there', 'x&y')).toBe('mailto:a@b.c?subject=Hi%20there&body=x%26y');
    });

    it('buildApplicationMailto uses the guild subject', () => {
        expect(buildApplicationMailto('g@x.y')).toBe('mailto:g@x.y?subject=[Guild Application]');
    });
});
