import { resumeData } from '@/content';
import { getLocalizedValue } from '@/i18n/localize';
import { splitDetailPoint } from '@/features/resume/model/detailPoint';
import { escapeHtml, wrapSection } from '../html';
import type { ExportContext } from '../types';

const renderDetail = (point: string): string => {
    const split = splitDetailPoint(point);
    return split
        ? `<li><span class="detail-badge">${escapeHtml(split.badge)}</span> ${escapeHtml(split.text)}</li>`
        : `<li>${escapeHtml(point)}</li>`;
};

export function buildExperience({ lang, t }: ExportContext): string {
    const items = resumeData.experience.map(job => {
        const company = getLocalizedValue(job.companies, lang) ?? '';
        const role = getLocalizedValue(job.roles, lang) ?? '';
        const size = getLocalizedValue(job.sizes, lang) ?? '';
        const details = (getLocalizedValue(job.details, lang) ?? []).map(renderDetail).join('');

        return `
        <div class="exp-item">
            <div class="exp-header">
                <div class="exp-main">
                    <strong class="exp-role">${escapeHtml(role)}</strong>
                    <span class="exp-company">${escapeHtml(company)}</span>
                </div>
                <div class="exp-meta">
                    <span class="period">${job.period}</span>
                    <span class="company-size">${escapeHtml(size)}</span>
                </div>
            </div>
            <ul class="exp-details">${details}</ul>
        </div>`;
    }).join('');

    return wrapSection(t('resume.export.section.experience'), items);
}
