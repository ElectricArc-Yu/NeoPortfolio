# ElectricArc Portfolio

> A professional, high-performance Game Designer Portfolio built with React, Vite, and TypeScript.
> 
> **Fork this repo to create your own portfolio in minutes!**

![Portfolio Preview](image.png)

## ✨ Features

- **⚡️ High Performance**: Built with [Vite](https://vitejs.dev/) for instant dev server start and optimized production builds.
- **🌍 Built-in i18n**: Native multi-language support (Chinese/English/Japanese) with instant switching. No complex libraries, just pure state management.
- **📱 Responsive & Premium**: Glassmorphism design system that looks great on Desktop, Tablet, and Mobile.
- **📝 Static CMS Architecture**: No database or backend required. Content is static JSON (one file per item) bundled at build time, see `src/content`.
- **🎥 Media Rich**: Specialized support for Video Series, Podcasts, and embedded Game Mechanics showcases.
- **📄 Resume Integration**: Auto-formatting Digital Resume page generated from a data object.

## 🚀 Quick Start

### 1. Clone or Fork
Fork this repository to your own GitHub account, or clone it locally:
```bash
git clone https://github.com/ElectricArc-Yu/NeoPortfolio.git
cd NeoPortfolio
```

### 2. Enter the web directory
The source code is located in the `web` folder.
```bash
cd web
```

### 3. Install & Run
```bash
npm install
npm run dev
```
Open `http://localhost:5173` to see your portfolio live.

## 🎨 How to Make It Yours

All paths below are inside `web/src/`.

| What | Where |
|---|---|
| Projects, media, documents | one JSON per item: `content/<category>/NN-<id>.json`, start from that folder's `TEMPLATE.json` — see [content/README.md](web/src/content/README.md) |
| Resume and other page data | `content/pages/*.json` |
| Project detail pages (Markdown) | `content/projects/NN-<id>.<LANG>.md` |
| UI text, page titles, footer | `i18n/locales/<LANG>.json`; feature-only text in `features/<feature>/locales/<LANG>.json` |
| Site settings (status, email, favicon, loader name) | `config/site.ts` |
| Which pages exist / appear in the navbar | `app/routes.tsx` (`enabled: true/false`) |
| Add a language | add the `<LANG>.json` files and one entry in `i18n/languages.ts` |
| Images, PDFs, videos | `web/public/assets/` |

### Code layout

```
src/
  app/        routing, layout, navbar, page titles
  boot/       ordered asset preloading + boot screen
  config/     language-neutral site settings
  content/    static JSON content store (bundled, read-only)
  i18n/       language context, locale files, localize helpers
  shared/     reusable hooks, UI components and helpers
  features/<feature>/
    model/    pure logic + hooks (no JSX)
    ui/       presentational components (props only)
    locales/  feature UI strings
```

## 📦 Deployment

The site is a static SPA, so any static host works.

### Vercel

Import the repository in Vercel and set **Root Directory** to `web`. `web/vercel.json` sets the Vite build and the SPA rewrite for clean URLs (old `/#/...` links are redirected automatically).

Hobby plan notes: 100 GB/month bandwidth, and CLI uploads are limited to 100 MB of source files. Large videos and PDFs in `public/assets` count toward both; hosting them elsewhere (video platforms or object storage) keeps you well within the limits.

### GitHub Pages

Pushing to `master` runs `.github/workflows/deploy.yml`.

## 📄 License

This project is open source. Feel free to use it as a template for your own portfolio!
