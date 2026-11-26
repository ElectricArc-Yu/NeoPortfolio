import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Vitest stubs CSS modules (even `?raw`) to '' unless `test.css` is enabled; load the real stylesheet.
vi.mock('@/features/resume/export/resume-export.css?raw', () => ({
    default: readFileSync(resolve(__dirname, '../src/features/resume/export/resume-export.css'), 'utf8'),
}));

import { generateResumeHtml, createExportTranslator, type ExportMode } from '@/features/resume/export';

const MODES: ExportMode[] = ['academic', 'professional', 'full'];
const LANGS = ['CN', 'EN', 'JA'];

/**
 * Locks the exported resume HTML for every mode x language.
 * Content data is live, so after an intentional content/markup change run `npx vitest run -u` and review the diff.
 */
describe('generateResumeHtml', () => {
    beforeAll(() => {
        vi.useFakeTimers({ toFake: ['Date'] });
        vi.setSystemTime(new Date('2026-01-15T12:00:00Z'));
    });
    afterAll(() => vi.useRealTimers());

    for (const mode of MODES) {
        for (const language of LANGS) {
            it(`${mode} / ${language}`, async () => {
                const html = generateResumeHtml({ mode, language, t: createExportTranslator(language) });
                await expect(html).toMatchFileSnapshot(`./__snapshots__/resumeExport/${mode}-${language}.html`);
            });
        }
    }
});
