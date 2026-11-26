import type { ExportContext } from './types';

export const escapeHtml = (str: string): string =>
    str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Wraps section content with its heading; empty content yields no section. */
export function wrapSection(title: string, content: string): string {
    if (!content.trim()) return '';
    return `
    <section class="resume-section">
        <h2>${escapeHtml(title)}</h2>
        ${content}
    </section>`;
}

/** "start - end", with 'Present' translated. */
export function formatPeriod(startDate: string | undefined, endDate: string | undefined, { t }: ExportContext): string {
    const end = endDate === 'Present' ? t('resume.export.present') : endDate;
    return [startDate, end].filter(Boolean).join(' - ');
}

/** Copy sorted by start date, most recent first. */
export const sortByStartDesc = <T extends { startDate?: string }>(items: readonly T[]): T[] =>
    [...items].sort((a, b) => (b.startDate || '').localeCompare(a.startDate || ''));
