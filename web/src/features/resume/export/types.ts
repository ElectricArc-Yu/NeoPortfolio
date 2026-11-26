export type ExportMode = 'academic' | 'professional' | 'full';

/** Looks up a UI string in the export language. */
export type Translate = (key: string) => string;

export interface ExportOptions {
    mode: ExportMode;
    language: string;
    /** Translator for `language` (see `createExportTranslator`). */
    t: Translate;
}

/** What every section builder needs: the export language and its translator. */
export interface ExportContext {
    lang: string;
    t: Translate;
}
