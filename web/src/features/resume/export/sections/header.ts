import { resumeData } from '@/content';
import { site } from '@/config/site';
import { getLocalizedValue } from '@/i18n/localize';
import { escapeHtml } from '../html';
import type { ExportContext } from '../types';

const PERSONAL_WEBSITE_URL = 'https://prelude.games';

export function buildHeader({ lang, t }: ExportContext): string {
    const name = getLocalizedValue(resumeData.header.names, lang) ?? '';
    const role = getLocalizedValue(resumeData.header.roles, lang) ?? '';
    const about = getLocalizedValue(resumeData.about, lang) ?? '';
    const email = site.contact.email;
    const links = [
        ...resumeData.header.links.map(l => {
            const label = getLocalizedValue(l.labels, lang) ?? '';
            const url = getLocalizedValue(l.urls, lang) ?? '';
            return url ? `<a href="${url}" target="_blank">${escapeHtml(label)}</a>` : '';
        }),
        `<a href="${PERSONAL_WEBSITE_URL}" target="_blank">${escapeHtml(t('resume.export.personalWebsite'))}</a>`
    ].filter(Boolean).join(' · ');

    return `
    <header class="resume-header">
        <h1>${escapeHtml(name)}</h1>
        <p class="role">${escapeHtml(role)}</p>
        <div class="contact-row">
            <span class="email">✉ <a href="mailto:${email}">${email}</a></span>
            ${links ? `<span class="links">${links}</span>` : ''}
        </div>
        <p class="about">${escapeHtml(about)}</p>
    </header>`;
}
