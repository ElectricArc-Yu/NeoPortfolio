import { describe, it, expect } from 'vitest';
import type { MainProject, Project } from '@/content';
import { buildTimelineItems, filterProjects, getMostFrequentRole, getRoleTag } from '@/features/resume/model/timeline';
import { splitDetailPoint } from '@/features/resume/model/detailPoint';
import { validateResumeData } from '@/features/resume/model/validate';

const project = (over: Partial<Project> & { id: string }): Project => ({
    titles: { EN: over.id },
    type: 'Commercial',
    showPriority: 0,
    engine: 'Unity',
    role: [],
    techStack: [],
    thumbnail: '',
    shortDescriptions: {},
    descriptions: {},
    images: [],
    links: [],
    ...over,
});

describe('filterProjects', () => {
    const list = [
        project({ id: 'a', type: 'Commercial', role: ['Programmer'] }),
        project({ id: 'b', type: 'Personal', role: ['Design Consultant'] }),
    ];
    it('keeps everything for All', () => expect(filterProjects(list, 'All')).toHaveLength(2));
    it('filters by type', () => expect(filterProjects(list, 'Personal').map(p => p.id)).toEqual(['b']));
    it('filters consultants by role', () => expect(filterProjects(list, 'Consultant').map(p => p.id)).toEqual(['b']));
});

describe('getMostFrequentRole', () => {
    it('returns the most common role, first seen wins ties', () => {
        expect(getMostFrequentRole([
            project({ id: 'a', role: ['Designer', 'Programmer'] }),
            project({ id: 'b', role: ['Programmer'] }),
        ])).toEqual(['Programmer']);
        expect(getMostFrequentRole([project({ id: 'a', role: ['X', 'Y'] })])).toEqual(['X']);
    });
    it('returns [] when there are no roles', () => expect(getMostFrequentRole([])).toEqual([]));
});

describe('buildTimelineItems', () => {
    const mains: MainProject[] = [{ id: 'm', titles: { EN: 'Main' } }];

    it('groups by known main project with min start / max end date', () => {
        const items = buildTimelineItems([
            project({ id: 'a', mainProjectId: 'm', startDate: '2022-01', endDate: '2022-06' }),
            project({ id: 'b', mainProjectId: 'm', startDate: '2021-03', endDate: 'Present' }),
        ], mains);
        expect(items).toHaveLength(1);
        expect(items[0]).toMatchObject({ kind: 'group', startDate: '2021-03', endDate: 'Present' });
    });

    it('keeps projects of an unknown main project standalone', () => {
        const items = buildTimelineItems([project({ id: 'a', mainProjectId: 'missing' })], mains);
        expect(items.map(i => i.kind)).toEqual(['project']);
    });

    it('sorts ongoing first, then newest start, undated last', () => {
        const items = buildTimelineItems([
            project({ id: 'old', startDate: '2019-01', endDate: '2019-05' }),
            project({ id: 'undated' }),
            project({ id: 'new', startDate: '2023-01', endDate: '2023-02' }),
            project({ id: 'ongoing', startDate: '2018-01', endDate: 'Present' }),
        ], mains);
        expect(items.map(i => (i.kind === 'project' ? i.project.id : i.mainProject.id))).toEqual(['ongoing', 'new', 'old', 'undated']);
    });
});

describe('getRoleTag', () => {
    it('maps role categories', () => {
        expect(getRoleTag('Game Designer')).toBe('designer');
        expect(getRoleTag('Programmer')).toBe('programmer');
        expect(getRoleTag('Creator')).toBe('creator');
        expect(getRoleTag('Artist')).toBeNull();
        expect(getRoleTag('')).toBeNull();
    });
});

describe('splitDetailPoint', () => {
    it('splits on ASCII and full-width colons', () => {
        expect(splitDetailPoint('Lead: built things')).toEqual({ badge: 'Lead', text: 'built things' });
        expect(splitDetailPoint('主导：系统设计')).toEqual({ badge: '主导', text: '系统设计' });
    });
    it('returns null without a label', () => expect(splitDetailPoint('plain text')).toBeNull());
});

describe('validateResumeData', () => {
    it('reports the first missing source', () => {
        expect(validateResumeData({ resumeData: {}, projects: [], mainProjects: [] })).toBeNull();
        expect(validateResumeData({ resumeData: null, projects: [], mainProjects: [] })).toBe('Resume data is missing');
        expect(validateResumeData({ resumeData: {}, projects: undefined, mainProjects: [] })).toBe('Projects data is missing');
    });
});
