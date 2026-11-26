/**
 * Content facade: the ONLY entry point features use to read site content.
 *
 * Storage (bundled at build time through eager, static globs — no runtime fetch):
 *   <collection>/NN-<id>.json        one item per file; files load in file-name order
 *   <collection>/TEMPLATE.json       copy-paste starting point, never loaded
 *   <collection>/_*.json             archived/ignored
 *   projects/NN-<id>.<LANG>.md       project detail description (Markdown)
 *   pages/<name>.json                single-object page data (resume, services, …)
 * See ./README.md for authoring instructions.
 */
import type {
    ContactSection,
    GuildData,
    Localized,
    MainProject,
    MediaItem,
    MediaSeries,
    Project,
    PublicDoc,
    ResumeData,
    ServicesData,
    WorkExamplesData,
    Article,
} from './types';

const itemFiles = import.meta.glob<unknown>(['./*/*.json', '!./*/TEMPLATE.json', '!./*/_*.json', '!./pages/*.json'], {
    eager: true,
    import: 'default',
});
const pageFiles = import.meta.glob<unknown>('./pages/*.json', { eager: true, import: 'default' });
const projectMarkdown = import.meta.glob<string>('./projects/*.md', { eager: true, query: '?raw', import: 'default' });
const articleMarkdown = import.meta.glob<string>('./articles/*.md', { eager: true, query: '?raw', import: 'default' });

/** All items of a collection folder, in file-name order. */
function collection<T>(folder: string): T[] {
    const prefix = `./${folder}/`;
    return Object.keys(itemFiles)
        .filter(path => path.startsWith(prefix))
        .sort()
        .map(path => itemFiles[path] as T);
}

function page<T>(name: string): T {
    const data = pageFiles[`./pages/${name}.json`];
    if (data === undefined) throw new Error(`Missing content page: pages/${name}.json`);
    return data as T;
}

/** Markdown may be checked out with CRLF (git autocrlf); content is authored with LF. */
const normalizeNewlines = (text: string) => text.replace(/\r\n/g, '\n');

/** `{ [project id]: { [LANG]: markdown } }` from `projects/NN-<id>.<LANG>.md`. */
const descriptionsById: Record<string, Localized> = {};
for (const path of Object.keys(projectMarkdown).sort()) {
    const match = /\/\d+-(.+)\.([A-Z]{2})\.md$/.exec(path);
    if (match) (descriptionsById[match[1]] ??= {})[match[2]] = normalizeNewlines(projectMarkdown[path]);
}

/** `{ [id]: { [LANG]: markdown } }` from `<folder>/NN-<id>.<LANG>.md`. */
function markdownById(files: Record<string, string>): Record<string, Localized> {
    const byId: Record<string, Localized> = {};
    for (const path of Object.keys(files).sort()) {
        const match = /\/\d+-(.+)\.([A-Z]{2})\.md$/.exec(path);
        if (match) (byId[match[1]] ??= {})[match[2]] = normalizeNewlines(files[path]);
    }
    return byId;
}

const articleBodies = markdownById(articleMarkdown);

/** Documents for the Docs page. Drafts show only in development. */
export const articles: Article[] = collection<Omit<Article, 'bodies'>>('articles')
    .filter(a => !a.draft || import.meta.env.DEV)
    .map(a => ({ ...a, bodies: articleBodies[a.id] ?? {} }));

export const projects: Project[] = collection<Omit<Project, 'descriptions'>>('projects').map(project => ({
    ...project,
    descriptions: descriptionsById[project.id] ?? {},
}));
export const mainProjects = collection<MainProject>('mainProjects');
export const mediaSeries = collection<MediaSeries>('mediaSeries');
export const mediaItems = collection<MediaItem>('mediaItems');
export const publicDocs = collection<PublicDoc>('documents');

export const resumeData = page<ResumeData>('resume');
export const servicesData = page<ServicesData>('services');
export const guildData = page<GuildData>('community');
export const contactData = page<ContactSection[]>('contact');
export const workExamplesData = page<WorkExamplesData>('work-examples');

export type * from './types';
