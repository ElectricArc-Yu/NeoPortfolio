# Site content

All site content is static, read-only JSON bundled at build time. Features read it **only** through
`src/content/index.ts`; field types live in `types.ts`.

## Layout: one file = one item

```
content/
  projects/
    TEMPLATE.json                 every field a project can have, with notes
    01-nuclear-survival.json      one project (all languages inline)
    01-nuclear-survival.CN.md     its detail page, one Markdown file per language
    01-nuclear-survival.EN.md
    01-nuclear-survival.JA.md
  documents/    TEMPLATE.json + NN-<id>.json      papers, GDDs, lectures
  mediaSeries/  TEMPLATE.json + NN-<id>.json      video / podcast series (episodes inside)
  mediaItems/   TEMPLATE.json + NN-<id>.json      stand-alone media (_archived.json is ignored)
  mainProjects/ TEMPLATE.json + NN-<id>.json      groups of projects (referenced by mainProjectId)
  pages/        resume.json, services.json, community.json, contact.json   single-object pages
```

Rules:

- **File name = `NN-<id>.json`**, where `<id>` equals the `id` field. `NN` sets the order the items
  load in (documents, media and timelines keep this order; the home page sorts projects by
  `showPriority`). Gaps are fine: `05-`, `10-`, `15-` leave room to insert later.
- Text fields are `{ "CN": "…", "EN": "…", "JA": "…" }` objects inside the item. A missing language
  falls back to EN, then CN.
- `TEMPLATE.json` is never loaded; neither is any file starting with `_`. Keys starting with `_` in a
  template are notes.
- Tests check that each item only uses fields listed in its folder's `TEMPLATE.json`, that file names
  match ids, ids are unique, every title has EN, and every project has an `EN.md`.

## Add a project

1. Copy `projects/TEMPLATE.json` to `projects/NN-<id>.json`, fill it in, delete unused optional
   fields and every `_note` key.
2. Write `projects/NN-<id>.EN.md` (required) and `.CN.md` / `.JA.md` (optional) for the detail page.
3. Put images/PDFs/videos under `web/public/assets/` and reference them as `/assets/...`.

## Add a document, media series or media item

Copy that folder's `TEMPLATE.json` to `NN-<id>.json` and fill it in. The documents template notes
which fields apply to `GDD`, `Paper` and `Lecture`.

## Edit the resume and other pages

Edit `pages/<name>.json` directly; its shape is `ResumeData` / `ServicesData` / `GuildData` /
`ContactSection[]` in `types.ts`.
