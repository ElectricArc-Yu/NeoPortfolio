import { useMemo } from 'react';
import { projects, type Project } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import {
    buildInfoRows,
    buildQuickLinks,
    findProject,
    splitLines,
    type InfoRowView,
    type QuickLinkView,
} from './projectSelectors';

export interface ProjectDetailView {
    title: string | undefined;
    description: string;
    introduceLines: string[];
    infoRows: InfoRowView[];
    workDistribution: NonNullable<Project['workDistribution']>;
    /** The Quick Links card is shown whenever the project lists links, even if none resolve. */
    hasLinks: boolean;
    quickLinks: QuickLinkView[];
    images: string[];
    video: string | undefined;
    /** Projects shown as cards under the body (combined cards only). */
    children: Project[];
}

/** View-ready data for the project detail page, or `undefined` when the id is unknown. */
export function useProjectDetail(id: string | undefined): ProjectDetailView | undefined {
    const { l, t, language } = useLocalized();

    return useMemo(() => {
        const project = findProject(projects, id);
        if (!project || project.legacy) return undefined;

        return {
            title: l(project.titles),
            description: l(project.descriptions) || '',
            introduceLines: splitLines(l(project.introduces)),
            infoRows: buildInfoRows(project, { l, t, language }),
            workDistribution: project.workDistribution ?? [],
            hasLinks: project.links.length > 0,
            quickLinks: buildQuickLinks(project.links, l),
            images: project.images,
            video: project.video,
            children: (project.children ?? []).flatMap(childId => findProject(projects, childId) ?? []),
        };
    }, [id, l, t, language]);
}
