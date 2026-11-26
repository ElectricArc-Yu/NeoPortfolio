import { generateResumeHtml, getModeLabel, getResumeName } from './template';
import type { ExportOptions } from './types';

/** Generates the resume and triggers a browser download of it. */
export function downloadResumeHtml(options: ExportOptions): void {
    const html = generateResumeHtml(options);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const name = getResumeName(options.language).replace(/\s+/g, '_');
    const modeLabel = getModeLabel(options.mode, options.t).replace(/\s+/g, '_');

    const a = document.createElement('a');
    a.href = url;
    a.download = `${name}_${modeLabel}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
