import { publicDocs } from '@/content';
import { getLocalizedValue, resolveLength } from '@/i18n/localize';
import { escapeHtml, wrapSection } from '../html';
import type { ExportContext } from '../types';

function sectionTitleKey(hasPapers: boolean, hasLectures: boolean): string {
    if (hasPapers && hasLectures) return 'resume.export.section.papersAndLectures';
    return hasPapers ? 'resume.export.section.papers' : 'resume.export.section.lectures';
}

/** Papers and lectures, most recent first. */
export function buildPapers({ lang, t }: ExportContext): string {
    const allDocs = publicDocs
        .filter(d => d.category === 'Paper' || d.category === 'Lecture')
        // Undated (unpublished) papers first, in file order.
        .sort((a, b) => (b.date ?? '￿').localeCompare(a.date ?? '￿'));
    if (allDocs.length === 0) return '';

    const items = allDocs.map(p => {
        const title = getLocalizedValue(p.titles, lang) ?? '';
        const journal = p.journal || '';
        const publisher = p.publisher !== 'None' ? p.publisher : '';
        const paperType = p.paperType || '';
        const pages = resolveLength(p.lengths, lang);
        const link = p.preprintUrl || p.externalUrl || '';
        const isPaper = p.category === 'Paper';
        const categoryLabel = t(isPaper ? 'resume.export.category.paper' : 'resume.export.category.lecture');

        return `
        <div class="paper-item">
            <div class="paper-title">${link ? `<a href="${link}" target="_blank">${escapeHtml(title)}</a>` : escapeHtml(title)}</div>
            <div class="paper-meta">
                <span class="category-tag ${isPaper ? 'category-paper' : 'category-lecture'}">${categoryLabel}</span>
                ${publisher ? `<span class="publisher-badge">${escapeHtml(publisher)}</span>` : ''}
                ${journal ? `<span class="journal">${escapeHtml(journal)}</span>` : ''}
                ${paperType ? `<span class="paper-type-tag">${escapeHtml(paperType)}</span>` : ''}
                ${pages ? `<span class="pages">${escapeHtml(pages)}</span>` : ''}
                ${p.date ? `<span class="date">${p.date}</span>` : ''}
            </div>
        </div>`;
    }).join('');

    const hasPapers = allDocs.some(d => d.category === 'Paper');
    const hasLectures = allDocs.some(d => d.category === 'Lecture');
    return wrapSection(t(sectionTitleKey(hasPapers, hasLectures)), items);
}
