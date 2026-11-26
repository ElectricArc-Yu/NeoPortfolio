import { useCallback, useMemo, useState } from 'react';
import { mainProjects, projects, resumeData } from '@/content';
import type { MainProject, Project } from '@/content';
import { site } from '@/config/site';
import { localizeText } from '@/i18n/localize';
import { useLocalized } from '@/i18n/useLocalized';
import { splitDetailPoint } from './detailPoint';
import { buildTimelineItems, filterProjects, getMostFrequentRole, getRoleTag, TIMELINE_FILTERS, type RoleTag, type TimelineFilter, type TimelineItem } from './timeline';
import { validateResumeData } from './validate';

export interface DetailPointView { badge?: string; text: string }

export interface ExperienceView {
    role?: string;
    period: string;
    company?: string;
    size?: string;
    details: DetailPointView[];
}

export interface SkillCategoryView {
    title?: string;
    items: { name: string; highlight: boolean }[];
}

export interface EducationView {
    school?: string;
    degree?: string;
    period: string;
    gpa?: string;
    awards: string[];
    inProgress: boolean;
}

export interface RoleView { name: string; tag: RoleTag }

export interface TimelineRowView {
    kind: TimelineItem['kind'];
    id: string;
    startDate?: string;
    /** End date as displayed ('Present' translated); empty when it equals the start date. */
    endLabel: string;
    title?: string;
    typeLabel: string;
    roles: RoleView[];
    /** Opens the collection modal (group rows only). */
    onOpen?: () => void;
    /** Project rows link to the project page unless the project has none. */
    linked?: boolean;
}

export interface ProjectCardView {
    project: Project;
    title?: string;
    shortDescription?: string;
}

export interface GroupModalView {
    title?: string;
    description?: string;
    projects: ProjectCardView[];
}

export interface ProjectDetailView {
    id: string;
    title?: string;
    description: string;
    images: string[];
    video?: string;
}

interface ActiveGroup { main: MainProject; subProjects: Project[] }

/** All view-ready data and actions for the resume page. */
export function useResumeView() {
    const { l, t, language } = useLocalized();
    const [filter, setFilter] = useState<TimelineFilter>('All');
    const [activeGroup, setActiveGroup] = useState<ActiveGroup | null>(null);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [, setRetryCount] = useState(0);

    const error = validateResumeData({ resumeData, projects, mainProjects });
    const retry = useCallback(() => setRetryCount(c => c + 1), []);

    const timelineItems = useMemo(
        () => buildTimelineItems(filterProjects(projects, filter), mainProjects),
        [filter],
    );

    const header = {
        title: t('page.resume.title'),
        subtitle: t('page.resume.subtitle'),
        about: l(resumeData.about),
        email: site.contact.email,
        phone: resumeData.header.phone,
        links: (resumeData.header.links ?? []).flatMap(link => {
            const url = l(link.urls);
            return url ? [{ label: l(link.labels) ?? url, url }] : [];
        }),
    };

    const experience: ExperienceView[] = resumeData.experience.map(job => ({
        role: l(job.roles),
        period: job.period,
        company: l(job.companies),
        size: l(job.sizes),
        details: (l(job.details) ?? []).map(point => splitDetailPoint(point) ?? { text: point }),
    }));

    const skills: SkillCategoryView[] = resumeData.skills.map(cat => ({
        title: l(cat.categories),
        items: cat.items.map(item => ({ name: localizeText(item.name, language), highlight: !!item.highlight })),
    }));

    const education: EducationView[] = resumeData.education.map(edu => ({
        school: l(edu.schools),
        degree: l(edu.degrees),
        period: edu.period,
        gpa: edu.gpa,
        awards: edu.awards ?? [],
        inProgress: edu.status === 1,
    }));


    const toRoleViews = (roles: string[]): RoleView[] => roles.map(name => ({ name, tag: getRoleTag(name) }));

    const timeline: TimelineRowView[] = timelineItems.map(item => {
        const { startDate, endDate } = item;
        const endLabel = endDate && endDate !== startDate ? (endDate === 'Present' ? t('Present') : endDate) : '';
        if (item.kind === 'group') {
            return {
                kind: 'group',
                id: item.mainProject.id,
                startDate,
                endLabel,
                title: l(item.mainProject.titles),
                typeLabel: t('Commercial'),
                roles: toRoleViews(getMostFrequentRole(item.projects)),
                onOpen: () => setActiveGroup({ main: item.mainProject, subProjects: item.projects }),
            };
        }
        const p = item.project;
        return {
            kind: 'project',
            id: p.id,
            startDate,
            endLabel,
            title: l(p.timelineTitles) || l(p.titles),
            typeLabel: t(p.type || 'Commercial'),
            roles: toRoleViews(p.role ?? []),
            linked: !p.legacy,
        };
    });

    const groupModal: GroupModalView | null = activeGroup && {
        title: l(activeGroup.main.titles),
        description: l(activeGroup.main.descriptions),
        projects: activeGroup.subProjects.map(p => ({ project: p, title: l(p.titles), shortDescription: l(p.shortDescriptions) })),
    };

    const projectDetail: ProjectDetailView | null = selectedProject && {
        id: selectedProject.id,
        title: l(selectedProject.titles),
        description: l(selectedProject.descriptions) ?? '',
        images: selectedProject.images,
        video: selectedProject.video,
    };

    return {
        error,
        retry,
        t,
        language,
        header,
        experience,
        skills,
        education,
        offerLabel: t('resume.offerReceived'),
        filters: TIMELINE_FILTERS,
        filter,
        setFilter,
        timeline,
        groupModal,
        closeGroup: () => setActiveGroup(null),
        projectDetail,
        selectProject: setSelectedProject,
        closeProject: () => setSelectedProject(null),
        closeAll: () => { setSelectedProject(null); setActiveGroup(null); },
    };
}

export type ResumeView = ReturnType<typeof useResumeView>;
