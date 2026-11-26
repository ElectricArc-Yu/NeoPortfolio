import { resumeData } from '@/content';
import { getLocalizedValue } from '@/i18n/localize';
import { escapeHtml, wrapSection } from '../html';
import type { ExportContext } from '../types';

export function buildEducation({ lang, t }: ExportContext): string {
    const items = resumeData.education.map(edu => {
        const school = getLocalizedValue(edu.schools, lang) ?? '';
        const degree = getLocalizedValue(edu.degrees, lang) ?? '';
        const isInProgress = edu.status === 1;
        const offerLabel = isInProgress ? t('resume.offerReceived') : '';
        const awards = edu.awards?.length
            ? `<div class="awards">🏆 ${edu.awards.map(a => escapeHtml(a)).join(', ')}</div>`
            : '';
        return `
        <div class="edu-item ${isInProgress ? 'edu-in-progress' : ''}">
            <div class="edu-header">
                <strong>${escapeHtml(school)}</strong>
                <span class="period">${edu.period}</span>
            </div>
            <div class="edu-meta">
                <span class="degree">${escapeHtml(degree)}</span>
                ${isInProgress
                ? `<span class="offer-badge">${offerLabel}</span>`
                : (edu.gpa ? `<span class="gpa">GPA: ${edu.gpa}</span>` : '')}
            </div>
            ${awards}
        </div>`;
    }).join('');

    return wrapSection(t('resume.export.section.education'), items);
}
