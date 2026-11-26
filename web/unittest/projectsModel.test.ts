import { describe, it, expect } from 'vitest';
import type { Localized, Project } from '@/content';
import {
    buildInfoRows,
    buildQuickLinks,
    cardMetric,
    classifyLink,
    detailTypeKeys,
    findProject,
    hasGdd,
    selectProjectsByType,
    sortByShowPriority,
    splitLines,
    toGameTypes,
    type LocaleTools,
} from '@/features/projects/model/projectSelectors';

const makeProject = (overrides: Partial<Project> = {}): Project => ({
    id: 'p',
    titles: { EN: 'P' },
    type: 'Commercial',
    showPriority: 0,
    engine: 'Unity',
    role: ['Designer'],
    techStack: ['Unity'],
    thumbnail: 'thumb.png',
    shortDescriptions: { EN: 'Short' },
    descriptions: { EN: 'Desc' },
    images: [],
    links: [],
    ...overrides,
});

const tools: LocaleTools = {
    l: (obj: Localized | undefined) => obj?.EN,
    t: (key: string) => (key === 'projects.notAvailable' ? 'N/A' : `t(${key})`),
    language: 'EN',
};

describe('lists', () => {
    const items = [
        makeProject({ id: 'a', showPriority: 1, type: 'Personal' }),
        makeProject({ id: 'b', showPriority: 5, type: 'Commercial' }),
        makeProject({ id: 'c', showPriority: 3, type: 'Personal' }),
    ];

    it('sorts by showPriority descending without mutating input', () => {
        expect(sortByShowPriority(items).map(p => p.id)).toEqual(['b', 'c', 'a']);
        expect(items.map(p => p.id)).toEqual(['a', 'b', 'c']);
    });

    it('selects projects of a type in priority order', () => {
        expect(selectProjectsByType(items, 'Personal').map(p => p.id)).toEqual(['c', 'a']);
        expect(selectProjectsByType(items, 'Miscellaneous')).toEqual([]);
    });

    it('finds a project by id', () => {
        expect(findProject(items, 'c')?.id).toBe('c');
        expect(findProject(items, undefined)).toBeUndefined();
    });
});

describe('card helpers', () => {
    it('normalizes gameType to a list', () => {
        expect(toGameTypes(undefined)).toEqual([]);
        expect(toGameTypes('RPG')).toEqual(['RPG']);
        expect(toGameTypes(['RPG', 'FPS'])).toEqual(['RPG', 'FPS']);
    });

    it('detects a GDD from the pdf url or a doc link', () => {
        expect(hasGdd(makeProject())).toBe(false);
        expect(hasGdd(makeProject({ gddPdfUrl: 'gdd.pdf' }))).toBe(true);
        expect(hasGdd(makeProject({ links: [{ type: 'doc', urls: { EN: 'x' }, labels: { EN: 'x' } }] }))).toBe(true);
    });

    it('shows sales for commercial and hours for others', () => {
        expect(cardMetric(makeProject({ sales: '1M+' }), tools.l)).toBe('1M+');
        expect(cardMetric(makeProject({ sales: { EN: '1M+ copies' } }), tools.l)).toBe('1M+ copies');
        expect(cardMetric(makeProject({ type: 'Personal', workHours: 100 }), tools.l)).toBe('100h');
        expect(cardMetric(makeProject({ type: 'Personal' }), tools.l)).toBe('');
    });
});

describe('links', () => {
    it('classifies link clicks', () => {
        expect(classifyLink('a.html', 'doc')).toBe('pdf');
        expect(classifyLink('https://x/FILE.PDF', 'repo')).toBe('pdf');
        expect(classifyLink('a.cs', 'code')).toBe('code');
        expect(classifyLink('https://x', 'demo')).toBe('external');
    });

    it('resolves quick links, drops those without a url, and keeps a waitlist as disabled', () => {
        const links = buildQuickLinks(
            [
                { type: 'demo', urls: { EN: 'demo.com' }, labels: { EN: 'Demo' } },
                { type: 'repo', urls: { CN: 'only-cn' }, labels: { EN: 'Repo' } },
                { type: 'doc', urls: { EN: 'gdd.pdf' }, labels: {} },
                { type: 'waitlist', urls: {}, labels: { EN: 'Waitlist' } },
            ],
            tools.l,
        );
        expect(links).toEqual([
            { key: '0', url: 'demo.com', label: 'Demo', type: 'demo' },
            { key: '2', url: 'gdd.pdf', label: '', type: 'doc' },
            { key: '3', url: '', label: 'Waitlist', type: 'waitlist' },
        ]);
    });
});

describe('info rows', () => {
    it('falls back to project type when there is no gameType', () => {
        expect(detailTypeKeys(makeProject())).toEqual(['Commercial']);
        expect(detailTypeKeys(makeProject({ gameType: 'RPG' }))).toEqual(['RPG']);
        expect(detailTypeKeys(makeProject({ gameType: ['RPG', 'FPS'] }))).toEqual(['RPG', 'FPS']);
    });

    it('builds rows in the fixed order with price and sales on one row', () => {
        const rows = buildInfoRows(
            makeProject({
                gameType: ['RPG', 'FPS'], platforms: { EN: 'PC' }, sales: { EN: '1M copies' }, prices: { EN: '$10' },
                workDistribution: [{ labels: { EN: 'Design' }, percentage: 100 }],
            }),
            tools,
        );
        expect(rows.map(r => r.key)).toEqual(['roles', 'type', 'distribution', 'platform', 'sales']);
        expect(rows[0]).toMatchObject({ variant: 'tags', tags: [{ id: 'Designer', label: 't(Designer)' }] });
        expect(rows[1]).toMatchObject({ label: 't(Type)', variant: 'tags', tags: [{ label: 't(RPG)' }, { label: 't(FPS)' }] });
        expect(rows[4]).toMatchObject({ label: 't(Price / Sales)', value: '$10 / 1M copies' });
    });

    it('shows a team breakdown as count / role rows when one is given', () => {
        const rows = buildInfoRows(makeProject({ team: [{ count: 3, labels: { EN: 'Art' } }], teamSizes: { EN: '3 people' } }), tools);
        expect(rows.find(r => r.key === 'teamSize')).toMatchObject({ variant: 'team', members: [{ count: 3, role: 'Art' }] });
    });

    it('shows status for an unreleased commercial project', () => {
        const rows = buildInfoRows(makeProject({ status: { EN: 'Unreleased' } }), tools);
        expect(rows.map(r => r.key)).toEqual(['roles', 'type', 'status']);
    });

    it('shows work hours (or N/A) for personal projects and never a price', () => {
        const noHours = buildInfoRows(makeProject({ type: 'Personal', prices: { EN: '$10' } }), tools);
        expect(noHours.find(r => r.key === 'hours')).toMatchObject({ label: 't(Work Hours)', value: 'N/A' });
        expect(noHours.some(r => r.key === 'sales')).toBe(false);

        const withHours = buildInfoRows(makeProject({ type: 'Personal', workHours: 10 }), tools);
        const hours = withHours.find(r => r.key === 'hours');
        expect(hours && 'value' in hours && hours.value).toContain('10');
    });
});

describe('splitLines', () => {
    it('splits text into lines and treats empty input as no lines', () => {
        expect(splitLines(undefined)).toEqual([]);
        expect(splitLines('')).toEqual([]);
        expect(splitLines('a\n\nb')).toEqual(['a', '', 'b']);
    });
});
