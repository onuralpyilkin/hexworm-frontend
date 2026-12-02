# HEXWORM — Official Promotional Web Showcase

**HEXWORM** is a fictional top-down 2.5D cyberpunk hack-and-slash roguelite concept, created as a User Experience & Responsive Web Design showcase for the **GİT506 User Experience Design** course in the **Visual Communication Design Master's Program at Anadolu University**.

**[View the live demo →](https://onuralpyilkin.github.io/hexworm-frontend/)**

---

## Overview

HEXWORM presents a complete promotional dossier for a game that does not exist: a five-page, fully bilingual site built around a neon-drenched descent into megacorp server spires. The work focuses on what sits behind the fiction — a token-driven visual language, layered motion with accessibility fallbacks, and layouts that hold together from 390px to 1440px.

## Features & UX Highlights

### Multi-page static architecture

- Five prerendered routes: `/`, `/characters`, `/systems`, `/media` and `/developer`.
- Full EN/TR localization backed by a typed dictionary, a persisted locale and synchronized `<html lang>`.
- Trailing-slash output plus a `404.html` fallback for dependable static hosting.

### "Elegant Cyberpunk" design system

- Every colour, type role and structural measure is defined once in `src/styles/theme.css`.
- Chamfered surfaces via `clip-path`, technical mono labelling, and an acid-yellow / magenta / cyan accent system.
- A three-layer, GPU-accelerated mouse parallax on desktop: rAF-throttled `translate3d`, tiered and opposing depths.
- Pop-out character overlays that intentionally escape card and hero boundaries, safely contained by `overflow-x: clip`.

### Responsive and accessible by default

- Mobile-first layouts verified at **390px**, **768px** and **1440px** with zero horizontal overflow.
- Coarse-pointer and `prefers-reduced-motion` safeguards disable parallax, hover lifts and entrance motion where appropriate.
- 44px minimum touch targets, visible focus states, keyboard navigation, focus trapping in the media lightbox and focus restoration in the mobile drawer.

## Pages

| Route | Experience |
| --- | --- |
| `/` | Three-plane parallax hero, gameplay pillars, dossier teasers and the solo-developer credit |
| `/characters` | Interactive operative roster with pop-out cards, stat meters and a live loadout dossier |
| `/systems` | Filterable payload explorer and atmospheric spire-sector showcases |
| `/media` | Concept-art gallery with a keyboard-accessible lightbox and Minimum / Recommended specs |
| `/developer` | Journey timeline, technical stack dossier, direct contact links and the HEXWORM devlog |

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | SvelteKit 3 with Svelte 5 runes |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` |
| Language | TypeScript (strict) |
| Build | Vite 8 and `@sveltejs/adapter-static` |
| Deployment | GitHub Actions → GitHub Pages |
| Tooling | Dev Container, svelte-check, npm |

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages build and deploy
├── .devcontainer/                 # Node LTS development container
├── src/
│   ├── app.css                    # base styles and reusable utilities
│   ├── app.html                   # fonts and document shell
│   ├── styles/theme.css           # design tokens: colour, type, geometry
│   ├── lib/
│   │   ├── components/            # shell, hero, roster, media and devlog UI
│   │   ├── config/                # assets, navigation and site metadata
│   │   ├── data/                  # typed operatives, systems, media, developer
│   │   └── i18n/                  # EN/TR dictionaries and the rune locale store
│   └── routes/                    # the five prerendered routes
├── static/                        # favicon, robots.txt, .nojekyll and artwork
├── vite.config.ts                 # adapter-static, base path and dev server
└── package.json
```

## Local Development

Requires **Node.js 22.17+** (SvelteKit 3).

```bash
npm install
npm run dev       # http://localhost:5173
npm run check     # TypeScript + Svelte diagnostics
npm run build     # static output in build/
npm run preview   # serve the production build on :4173
```

## Build & Deployment

The site is a full static prerender: `adapter-static` writes `build/`, including `.nojekyll` and a `404.html` fallback. To deploy under a project sub-path, provide `BASE_PATH`:

```bash
BASE_PATH=/hexworm-frontend npm run build
```

All asset and navigation URLs are produced through `asset()` and `resolve()` from `$app/paths`, so the same build works at a domain root or under `username.github.io/repo-name/` without rewrites.

Pushes to `main` run `.github/workflows/deploy.yml`, which builds with the `base_path` reported by `actions/configure-pages` and deploys through GitHub Pages with `pages: write` and `id-token: write` permissions.

## Internationalization

- English is the default and the prerendered locale; Turkish is type-checked against the English dictionary, so a missing key fails `npm run check`.
- The chosen locale persists to `localStorage` and updates `document.documentElement.lang`.
- All visible copy lives in `src/lib/i18n/en.ts` and `src/lib/i18n/tr.ts` and is read through the typed `i18n.t(...)` helper.

## Author & License

Designed and engineered by **Onuralp Yılkın** — Computer Engineer, game developer and solo creator of HEXWORM.

© 2026 Onuralp Yılkın. All rights reserved. HEXWORM is a fictional concept; all names, factions and technologies belong to the project's fiction.
