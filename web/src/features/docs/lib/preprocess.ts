const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Additions to Markdown for work samples:
 * - a line `! text` becomes a high-contrast divider with that label (e.g. "Work sample file truncated here");
 * - `==phrase=={note}` shades the phrase and shows the note on hover, focus, or tap (design rationale).
 */
export function preprocessDoc(body: string): string {
    const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
    return body
        // Site-relative asset links in raw HTML follow the deploy base path, like getAssetPath.
        .replace(/(src|href)="\/assets\//g, `$1="${base}assets/`)
        .replace(/^! +(.+)$/gm, (_, label: string) =>
            `<div class="doc-truncate" role="separator"><span>${escapeHtml(label.trim())}</span></div>`)
        .replace(/==(.+?)==\{(.+?)\}/g, (_, phrase: string, note: string) =>
            `<mark class="doc-mark" tabindex="0">${phrase}<span class="doc-mark-note" role="note">${escapeHtml(note)}</span></mark>`);
}
