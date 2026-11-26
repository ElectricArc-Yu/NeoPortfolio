import { resumeData } from '@/content';
import { getLocalizedValue } from '@/i18n/localize';
import { escapeHtml, wrapSection } from '../html';
import type { ExportContext } from '../types';

export function buildCertifications({ lang, t }: ExportContext): string {
    const certs = resumeData.certifications;
    if (!certs || certs.length === 0) return '';

    const items = certs.map(c => {
        const title = getLocalizedValue(c.titles, lang) ?? '';
        return `
        <div class="cert-item">
            ${c.abbreviation ? `<span class="cert-abbr">${escapeHtml(c.abbreviation)}</span>` : ''}
            <span class="cert-title">${escapeHtml(title)}</span>
            <span class="cert-date">${c.date}</span>
        </div>`;
    }).join('');

    return wrapSection(t('resume.export.section.certifications'), items);
}
