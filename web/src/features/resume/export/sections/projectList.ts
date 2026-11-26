import { projects, type Project, type ProjectCollection } from '@/content';
import { getLocalizedValue } from '@/i18n/localize';
import { escapeHtml, formatPeriod, sortByStartDesc, wrapSection } from '../html';
import type { ExportContext } from '../types';

type ListType = 'Commercial' | 'Personal';

const SECTION_TITLE_KEYS: Record<ListType, string> = {
    Commercial: 'resume.export.section.commercialProjects',
    Personal: 'resume.export.section.personalProjects',
};

const COLLECTION_TITLE_KEYS: Record<ProjectCollection, string> = {
    jam: 'resume.export.section.jams',
    tools: 'resume.export.section.tools',
};

function renderCards(list: Project[], ctx: ExportContext): string {
    const { lang } = ctx;
    return sortByStartDesc(list).map(p => {
        const title = getLocalizedValue(p.titles, lang) ?? '';
        const desc = getLocalizedValue(p.shortDescriptions, lang) ?? '';
        const roles = p.role?.join(' / ') || '';
        const period = formatPeriod(p.startDate, p.endDate, ctx);
        const engine = p.engine !== 'Other' ? p.engine : '';
        const techStack = p.techStack?.slice(0, 4).join(', ') || '';

        return `
        <div class="proj-card">
            <div class="proj-card-header">
                <div class="proj-card-main">
                    <strong class="proj-card-title">${escapeHtml(title)}</strong>
                    <span class="proj-card-roles">${escapeHtml(roles)}</span>
                </div>
                <span class="proj-card-period">${period}</span>
            </div>
            <p class="proj-card-desc">${escapeHtml(desc)}</p>
            <div class="proj-card-footer">
                ${engine ? `<span class="proj-card-engine">${escapeHtml(engine)}</span>` : ''}
                ${techStack ? `<span class="proj-card-tech">${escapeHtml(techStack)}</span>` : ''}
            </div>
        </div>`;
    }).join('');
}

/** Standalone project cards of one type (collection entries excluded), most recent first. */
export function buildProjectList(ctx: ExportContext, filterType: ListType): string {
    const filtered = projects.filter(p => p.type === filterType && !p.collection && !p.children?.length);
    if (filtered.length === 0) return '';
    return wrapSection(ctx.t(SECTION_TITLE_KEYS[filterType]), renderCards(filtered, ctx));
}

/** Entries tagged with one collection (Game Jams, tools), most recent first. */
export function buildCollection(ctx: ExportContext, collection: ProjectCollection): string {
    const filtered = projects.filter(p => p.collection === collection);
    if (filtered.length === 0) return '';
    return wrapSection(ctx.t(COLLECTION_TITLE_KEYS[collection]), renderCards(filtered, ctx));
}
