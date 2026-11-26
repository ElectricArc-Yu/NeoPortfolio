import { projects } from '@/content';
import { getLocalizedValue } from '@/i18n/localize';
import { escapeHtml, formatPeriod, sortByStartDesc, wrapSection } from '../html';
import type { ExportContext } from '../types';

/** One line per project, most recent first. */
export function buildProjectTimeline(ctx: ExportContext): string {
    const { lang, t } = ctx;
    const items = sortByStartDesc(projects.filter(p => !p.children?.length)).map(p => {
        const title = getLocalizedValue(p.timelineTitles, lang) || getLocalizedValue(p.titles, lang) || '';
        const period = formatPeriod(p.startDate, p.endDate, ctx);
        const roles = p.role?.join(', ') || '';

        return `
        <div class="timeline-item">
            <span class="tl-period">${period}</span>
            <span class="tl-title">${escapeHtml(title)}</span>
            <span class="tl-type">${p.type}</span>
            <span class="tl-roles">${escapeHtml(roles)}</span>
        </div>`;
    }).join('');

    return wrapSection(t('resume.export.section.projectTimeline'), items);
}
