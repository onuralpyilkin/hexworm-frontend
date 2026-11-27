# HEXWORM — Frontend

Static promotional site for **HEXWORM**, a fictional top-down 2.5D hack-and-slash
roguelite (Hades-style combat, Cyberpunk: Edgerunners cel-shaded anime look).

This repository currently contains **Step 1: the foundation** — the design system,
the global shell (navbar / footer), EN/TR localization and five prerendered routes.
Page content and parallax art land in the next iteration.

## Stack

| Concern      | Choice                                                    |
| ------------ | --------------------------------------------------------- |
| Framework    | Svelte 5 (runes) + SvelteKit 3                            |
| Language     | TypeScript (strict)                                       |
| Styling      | Tailwind CSS v4 via `@tailwindcss/vite`                   |
| Output       | `@sveltejs/adapter-static` → fully prerendered static site |
| i18n         | Zero-dependency, type-safe rune store (EN default / TR)   |
| Dev env      | Dev Container — Node.js LTS TypeScript image              |

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173 (binds 0.0.0.0 for containers)
```

Or open the folder in VS Code and **Reopen in Container** — `.devcontainer/`
forwards 5173/4173 and installs dependencies on create.

### Scripts

```bash
npm run dev     # Vite dev server
npm run build   # static build → build/
npm run preview # serve the production build on http://localhost:4173
npm run check   # svelte-check (TypeScript + Svelte, 0 errors required)
```

## GitHub Pages deployment

`vite.config.ts` configures `adapter-static` (`pages: 'build'`, `assets: 'build'`,
`strict: true`, no SPA fallback) and reads an optional `BASE_PATH` for project
sub-paths:

```bash
BASE_PATH=/hexworm-frontend npm run build
```

With `BASE_PATH` set, `kit.paths.base` is applied to every link through the
`resolve()` helper in `src/lib/config/navigation.ts`, so the same build works at
`https://<user>.github.io/hexworm-frontend/` and locally at `/`.

Publish the contents of `build/` (including `static/.nojekyll`, which prevents
GitHub Pages from stripping the `_app` directory).

> **Note — SvelteKit 3 config location.** SvelteKit 3 removed `svelte.config.js`
> entirely: a leftover file now triggers a hard build error. All options that
> used to live there (adapter, `paths.base`, `compilerOptions`) are passed to the
> `sveltekit()` Vite plugin in `vite.config.ts`.

## Project structure

```
.devcontainer/devcontainer.json   Node LTS container, ports, extensions, postCreate
src/
├── app.html                      Fonts (Chakra Petch / Inter / JetBrains Mono), favicon
├── app.css                       Tailwind entry + base styles + chamfer/utilities
├── styles/theme.css              ⭐ single source of truth for colors & tokens
├── lib/
│   ├── components/               Navbar, Footer, PageHeader, PlaceholderPanel,
│   │                             Wordmark, LanguageToggle, WishlistButton
│   ├── config/                    nav items, site metadata, base-aware `navHref()`
│   └── i18n/                      en.ts, tr.ts, index.svelte.ts (rune store)
└── routes/
    ├── +layout.ts                prerender + trailingSlash: 'always'
    ├── +layout.svelte            shell: skip link, navbar, main, footer
    ├── +page.svelte              /
    ├── characters/+page.svelte   /characters   (Operatives)
    ├── systems/+page.svelte      /systems
    ├── media/+page.svelte        /media
    └── developer/+page.svelte    /developer
static/                           favicon.svg, robots.txt, .nojekyll
```

## Theming rules

- Every color, font and corner geometry token lives in `src/styles/theme.css`
  (`@theme` + `:root`).
- **Never hardcode a hex value in a Svelte component.** Consume the generated
  Tailwind utilities: `bg-bg-base`, `bg-surface`, `border-border`,
  `text-text-primary`, `text-text-muted`, `text-accent-primary`,
  `text-accent-secondary`, `text-accent-tech`, `font-display`, `font-sans`,
  `font-mono`.
- Corner treatment: `.chamfer-card` and `.chamfer-button` (`clip-path`) from
  `src/app.css`; the `.page-shell` wrapper uses `overflow-x: clip` so future
  pop-out character art can never cause horizontal scrolling on mobile.

## Localization

- `src/lib/i18n/en.ts` is the dictionary contract; `tr.ts` is type-checked
  against it, so a missing Turkish key fails `npm run check`.
- Components read strings with `i18n.t('pages.home.title')` — dot paths are
  type-checked (`TranslationKey`), and `{token}` interpolation is supported.
- The locale is a rune (`$state<'en' | 'tr'>('en')`). It is persisted to
  `localStorage` (`hexworm.locale`), restored after hydration, and mirrored to
  `document.documentElement.lang`. Prerendered HTML is always English.

## Imports

SvelteKit 3 uses Node subpath imports instead of the old `$lib` alias. Internal
modules are imported from `#lib/…` (mapped in `package.json`) and, because Node
resolves those targets literally, the import must include its extension —
e.g. `#lib/config/site.ts` or `#lib/i18n/index.svelte.ts`.
