import { resumeData } from '@/content';
import { site } from '@/config/site';
import { getLocalizedValue } from '@/i18n/localize';
import { escapeHtml } from '../html';
import type { ExportContext } from '../types';

const PERSONAL_WEBSITE_URL = 'https://prelude.games';

/** Site name for a profile link, so a label like a username still says where it goes. */
function siteName(url: string): string {
    if (/github\.com/i.test(url)) return 'GitHub';
    if (/linkedin\.com/i.test(url)) return 'LinkedIn';
    return '';
}

export function buildHeader({ lang, t }: ExportContext): string {
    const name = getLocalizedValue(resumeData.header.names, lang) ?? '';
    const role = getLocalizedValue(resumeData.header.roles, lang) ?? '';
    const about = getLocalizedValue(resumeData.about, lang) ?? '';
    const email = site.contact.email;
    const links = [
        ...resumeData.header.links.filter(l => !l.webOnly).map(l => {
            const label = getLocalizedValue(l.labels, lang) ?? '';
            const url = getLocalizedValue(l.urls, lang) ?? '';
            if (!url) return '';
            const site = siteName(url);
            const prefix = site && !label.toLowerCase().includes(site.toLowerCase()) ? `${site}: ` : '';
            return `${prefix}<a href="${url}" target="_blank">${escapeHtml(label)}</a>`;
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
