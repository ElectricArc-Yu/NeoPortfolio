/**
 * Assembles a printable HTML resume from live site data in Academic, Professional, or Full modes.
 * Color scheme: Blue (#1a56db) + Black (#111827) on White (#ffffff) background.
 */
import { resumeData } from '@/content';
import { getLocalizedValue } from '@/i18n/localize';
import { findLanguage } from '@/i18n/languages';
import rawStylesheet from './resume-export.css?raw';
import { escapeHtml } from './html';
import type { ExportContext, ExportMode, ExportOptions, Translate } from './types';
import { buildHeader } from './sections/header';
import { buildEducation } from './sections/education';
import { buildExperience } from './sections/experience';
import { buildPapers } from './sections/papers';
import { buildSkills } from './sections/skills';
import { buildCollection, buildProjectList } from './sections/projectList';
import { buildProjectTimeline } from './sections/projectTimeline';
import { buildCertifications } from './sections/certifications';
import { buildMedia } from './sections/media';

/** Normalised so a CRLF checkout of the .css file does not change the output. */
const stylesheet = rawStylesheet.replace(/\r\n/g, '\n');
const STYLE_BLOCK = `
    <style>
${stylesheet}    </style>`;

type SectionBuilder = (ctx: ExportContext) => string;

const commercialProjects: SectionBuilder = ctx => buildProjectList(ctx, 'Commercial');
const personalProjects: SectionBuilder = ctx => buildProjectList(ctx, 'Personal');
const jams: SectionBuilder = ctx => buildCollection(ctx, 'jam');
const tools: SectionBuilder = ctx => buildCollection(ctx, 'tools');

/** Section order per mode. */
const SECTIONS: Record<ExportMode, SectionBuilder[]> = {
    academic: [buildPapers, buildEducation, buildExperience, buildProjectTimeline],
    professional: [buildExperience, buildSkills, buildPapers, commercialProjects, tools, buildEducation, buildCertifications],
    full: [
        buildEducation, buildExperience, buildPapers, commercialProjects, buildCertifications,
        personalProjects, jams, tools, buildProjectTimeline, buildMedia, buildSkills,
    ],
};

export const getModeLabel = (mode: ExportMode, t: Translate): string => t(`resume.export.mode.${mode}`);

export const getResumeName = (lang: string): string => getLocalizedValue(resumeData.header.names, lang) ?? '';

export function generateResumeHtml({ mode, language: lang, t }: ExportOptions): string {
    const ctx: ExportContext = { lang, t };
    const modeLabel = getModeLabel(mode, t);
    const name = getResumeName(lang);
    const now = new Date().toISOString().split('T')[0];
    const htmlLang = findLanguage(lang)?.htmlLang ?? 'en';
    const sections = (SECTIONS[mode] ?? []).map(build => build(ctx)).join('');

    return `<!DOCTYPE html>
<html lang="${htmlLang}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(name)} — ${escapeHtml(modeLabel)}</title>
    ${STYLE_BLOCK}
</head>
<body>
    <div class="resume-container">
        ${buildHeader(ctx)}
        ${sections}
        <div class="resume-footer">
            ${escapeHtml(name)} · ${escapeHtml(modeLabel)} · ${t('resume.export.exported')}: ${now}
        </div>
    </div>
</body>
</html>`;
}
