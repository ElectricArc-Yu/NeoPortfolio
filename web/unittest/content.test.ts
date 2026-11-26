import { describe, expect, it } from 'vitest';
import {
    contactData,
    guildData,
    mainProjects,
    mediaItems,
    mediaSeries,
    projects,
    publicDocs,
    resumeData,
    servicesData,
} from '@/content';

const datasets: Record<string, unknown> = {
    projects,
    mainProjects,
    mediaSeries,
    mediaItems,
    publicDocs,
    resumeData,
    servicesData,
    guildData,
    contactData,
};

const idCollections: Record<string, { id: string }[]> = {
    projects,
    mainProjects,
    mediaSeries,
    mediaItems,
    publicDocs,
    contactData,
    'servicesData.items': servicesData.items,
    'resumeData.certifications': resumeData.certifications ?? [],
    ...Object.fromEntries(mediaSeries.map(s => [`mediaSeries[${s.id}].episodes`, s.episodes ?? []])),
    ...Object.fromEntries(mediaSeries.map(s => [`mediaSeries[${s.id}].podcastEpisodes`, s.podcastEpisodes ?? []])),
};

const TITLE_KEYS = new Set(['title', 'titles', 'seriesNames']);

/** Collects every `title`/`titles`/`seriesNames` object in a tree, with its path. */
function collectTitles(node: unknown, path: string, out: [string, Record<string, unknown>][] = []) {
    if (typeof node !== 'object' || node === null) return out;
    for (const [key, value] of Object.entries(node)) {
        const childPath = `${path}.${key}`;
        if (TITLE_KEYS.has(key) && typeof value === 'object' && value !== null) {
            out.push([childPath, value as Record<string, unknown>]);
        } else {
            collectTitles(value, childPath, out);
        }
    }
    return out;
}

describe('content datasets', () => {
    // mediaItems is intentionally empty today (the Media page hides the section when it is).
    const ALLOWED_EMPTY = new Set(['mediaItems']);

    it.each(Object.entries(datasets).filter(([name]) => !ALLOWED_EMPTY.has(name)))('%s is non-empty', (_name, data) => {
        expect(data).toBeTruthy();
        const size = Array.isArray(data) ? data.length : Object.keys(data as object).length;
        expect(size).toBeGreaterThan(0);
    });

    it.each(Object.entries(idCollections))('%s ids are unique', (_name, items) => {
        const ids = items.map(item => item.id);
        expect(ids.every(id => typeof id === 'string' && id.length > 0)).toBe(true);
        expect(new Set(ids).size).toBe(ids.length);
    });

    it('every localized title has an EN value', () => {
        const titles = Object.entries(datasets).flatMap(([name, data]) => collectTitles(data, name));
        expect(titles.length).toBeGreaterThan(0);
        const missing = titles.filter(([, t]) => typeof t.EN !== 'string' || t.EN.trim() === '').map(([p]) => p);
        expect(missing).toEqual([]);
    });

    it('every project has an EN Markdown description', () => {
        const missing = projects.filter(p => !p.descriptions.EN?.trim()).map(p => p.id);
        expect(missing).toEqual([]);
    });
});

// ─── File layout: one item per file, checked against the folder's TEMPLATE.json ───

const itemFiles = import.meta.glob<Record<string, unknown>>(
    ['../src/content/*/*.json', '!../src/content/*/_*.json', '!../src/content/pages/*.json'],
    { eager: true, import: 'default' },
);
const folderOf = (path: string) => path.split('/').slice(-2)[0];
const templates = Object.fromEntries(
    Object.entries(itemFiles).filter(([p]) => p.endsWith('/TEMPLATE.json')).map(([p, t]) => [folderOf(p), t]),
);
const items = Object.entries(itemFiles).filter(([p]) => !p.endsWith('/TEMPLATE.json'));
const isNote = (key: string) => key.startsWith('_');

describe('content files', () => {
    it('every collection folder has a TEMPLATE.json', () => {
        const folders = new Set(items.map(([p]) => folderOf(p)));
        expect([...folders].filter(f => !templates[f])).toEqual([]);
    });

    it.each(items)('%s is named NN-<id>.json', (path, item) => {
        const fileName = path.split('/').pop()!;
        expect(fileName).toMatch(/^\d+-/);
        expect(fileName.replace(/^\d+-/, '')).toBe(`${item.id}.json`);
    });

    it.each(items)('%s only uses fields declared in its TEMPLATE.json', (path, item) => {
        const allowed = new Set(Object.keys(templates[folderOf(path)]).filter(k => !isNote(k)));
        expect(Object.keys(item).filter(k => !allowed.has(k))).toEqual([]);
    });

    it('every project .md file belongs to a project', () => {
        const md = Object.keys(import.meta.glob('../src/content/projects/*.md'));
        const stems = new Set(items.filter(([p]) => folderOf(p) === 'projects').map(([p]) => p.replace(/\.json$/, '')));
        expect(md.filter(p => !stems.has(p.replace(/\.[A-Z]{2}\.md$/, '')))).toEqual([]);
    });
});
