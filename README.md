# BETO — Bilingual Portfolio [Robert-Emanuel Rusu]

Minimalist bilingual (**English / Romanian**) portfolio website for **BETO (Robert-Emanuel Rusu)** — interdisciplinary visual artist, new media designer, and founder of **Amplified Mind Flow (AMF)** (Iași, Romania).

## Features
- **Home:** Procedural HTML5 Canvas 3D volumetric white oak-dome tree with radial pulse-to-tree intro (`0.0s–2.5s`), gentle organic breathing sway, ultra-minimalist borderless navigation links, and `sessionStorage` skip on return.
- **Projects & Commissions:** Shared gallery architecture defaulting to `OVERVIEW` (GPU-accelerated 3D diagonally stacked planes carousel on desktop; vertical/2-column card stack on mobile/tablet), `INDEX` table with cursor-following preview, and category filter pills with live counters.
- **Project Detail View:** Bilingual concept text, metadata bar, modular media gallery (`placeholder`, `image`, local `.mp4`/`.webm` video with custom dark controls, and `16:9` privacy-enhanced YouTube embeds), and `NEXT PROJECT` navigation with miniature preview.
- **Services, About & Contact:** Modular capability pillars with SVG micro-diagrams, grants & awards grid, filterable 2023–2026 timeline, 1-click email copy, and validated inquiry form.
- **Bilingual (`EN / RO`):** Instant language toggle across all UI copy, metadata, concepts, services, bio, form text, and accessibility labels.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Replacing Placeholder Media

1. Place images, `.mp4`/`.webm` videos, or your CV PDF inside `public/media/`.
2. Open [`src/data/projects.ts`](src/data/projects.ts) and follow the commented examples at the top of the file to swap `coverImage: null` and `'placeholder'` entries inside `media[]` for real assets.
3. For GitHub Pages subpath builds, prefer relative/public asset paths or update the `base` path in `vite.config.ts` if you attach a custom domain.

## Deployment (GitHub Pages)

This repository includes `.github/workflows/deploy-pages.yml` to build and publish automatically to GitHub Pages on pushes to `main`. In GitHub repository settings, go to **Settings → Pages → Source** and select **GitHub Actions**.
