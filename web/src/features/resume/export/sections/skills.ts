import { resumeData } from '@/content';
import { getLocalizedValue, localizeText } from '@/i18n/localize';
import { escapeHtml, wrapSection } from '../html';
import type { ExportContext } from '../types';

export function buildSkills({ lang, t }: ExportContext): string {
    const items = resumeData.skills.map(cat => {
        const catName = getLocalizedValue(cat.categories, lang) ?? '';
        const skills = cat.items.map(s =>
            `<span class="skill-tag${s.highlight ? ' highlight' : ''}">${escapeHtml(localizeText(s.name, lang))}</span>`
        ).join('');
        return `<div class="skill-group"><h4>${escapeHtml(catName)}</h4><div class="skill-tags">${skills}</div></div>`;
    }).join('');

    return wrapSection(t('resume.export.section.skills'), items);
}
