import type { MainProject, Project } from '@/content';
import { getRoleCategory } from '@/shared/lib/roles';

export const TIMELINE_FILTERS = ['All', 'Commercial', 'Personal', 'Consultant'] as const;
export type TimelineFilter = (typeof TIMELINE_FILTERS)[number];

export interface ProjectTimelineItem {
    kind: 'project';
    project: Project;
    startDate?: string;
    endDate?: string;
}

export interface GroupTimelineItem {
    kind: 'group';
    mainProject: MainProject;
    projects: Project[];
    startDate: string;
    endDate: string;
}

export type TimelineItem = ProjectTimelineItem | GroupTimelineItem;

const isConsultant = (project: Project) =>
    project.role?.some(r => r?.toLowerCase().includes('consultant')) ?? false;

export function filterProjects(projects: readonly Project[], filter: TimelineFilter): Project[] {
    return projects.filter(project => {
        if (filter === 'All') return true;
        if (filter === 'Consultant') return isConsultant(project);
        return project.type === filter;
    });
}

/** The single role appearing most often across `projects` (first seen wins ties), or [] if none. */
export function getMostFrequentRole(projects: readonly Project[]): string[] {
    const counts = new Map<string, number>();
    for (const p of projects) {
        for (const r of p.role ?? []) {
            if (r) counts.set(r, (counts.get(r) || 0) + 1);
        }
    }
    let maxCount = 0;
    let bestRole = '';
    counts.forEach((count, role) => {
        if (count > maxCount) {
            maxCount = count;
            bestRole = role;
        }
    });
    return bestRole ? [bestRole] : [];
}

/** 'Present' sorts last; otherwise lexical. */
const compareEndDates = (a: string, b: string) => {
    if (a === 'Present') return 1;
    if (b === 'Present') return -1;
    return a.localeCompare(b);
};

/** Ongoing ('Present') first, then newest start date first; undated items last. */
const compareTimelineItems = (a: TimelineItem, b: TimelineItem) => {
    const isPresentA = a.endDate === 'Present';
    const isPresentB = b.endDate === 'Present';
    if (isPresentA && !isPresentB) return -1;
    if (!isPresentA && isPresentB) return 1;

    const d1 = a.startDate || '';
    const d2 = b.startDate || '';
    if (!d1 && !d2) return 0;
    if (!d1) return 1;
    if (!d2) return -1;
    return d2.localeCompare(d1);
};

function toGroupItem(mainProject: MainProject, projects: Project[]): GroupTimelineItem {
    const startDates = projects.map(p => p.startDate).filter((d): d is string => !!d).sort();
    const endDates = projects.map(p => p.endDate).filter((d): d is string => !!d).sort(compareEndDates);
    return {
        kind: 'group',
        mainProject,
        projects,
        startDate: startDates[0] ?? '',
        endDate: endDates[endDates.length - 1] ?? '',
    };
}

const toProjectItem = (project: Project): ProjectTimelineItem => ({
    kind: 'project',
    project,
    startDate: project.startDate,
    endDate: project.endDate,
});

/**
 * Collapses projects sharing a known `mainProjectId` into one group item, keeps the rest standalone,
 * and sorts the result for display.
 */
export function buildTimelineItems(projects: readonly Project[], mainProjects: readonly MainProject[]): TimelineItem[] {
    const groups = new Map<string, Project[]>();
    const items: TimelineItem[] = [];

    for (const p of projects) {
        // A combined card is represented by its children on the timeline.
        if (p.children?.length) continue;
        if (p.mainProjectId) {
            const group = groups.get(p.mainProjectId) ?? [];
            group.push(p);
            groups.set(p.mainProjectId, group);
        } else {
            items.push(toProjectItem(p));
        }
    }

    groups.forEach((groupProjects, mainId) => {
        const main = mainProjects.find(m => m.id === mainId);
        if (main) items.push(toGroupItem(main, groupProjects));
        else items.push(...groupProjects.map(toProjectItem));
    });

    return items.sort(compareTimelineItems);
}

export type RoleTag = 'designer' | 'programmer' | 'creator' | null;

/** Visual category of a role tag (null = default styling). */
export function getRoleTag(role: string): RoleTag {
    if (!role) return null;
    switch (getRoleCategory(role)) {
        case 'Design': return 'designer';
        case 'Program': return 'programmer';
        case 'Creator': return 'creator';
        default: return null;
    }
}
