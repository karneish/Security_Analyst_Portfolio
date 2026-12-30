# Karneish S — Cybersecurity Portfolio

A single-page cybersecurity analyst portfolio built as a **neo-brutalist editorial** experience:
thick ink borders, hard offset shadows, flat acid-lime / electric-blue / pink / orange / yellow
color blocks, chunky display typography, a live-feeling terminal, and scroll-driven reveals —
with fully themed light and dark modes.

## Stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite`
- Self-hosted Archivo Black, Space Grotesk, and JetBrains Mono (`@fontsource` / `@fontsource-variable`)

No animation library, UI kit, backend, or contact form — the site is fully static.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (default: `http://localhost:5173/Security_Analyst_Portfolio/`).

## Build

```bash
npm run build
npm run preview
```

The production bundle is emitted to `dist/`. It is configured for the GitHub Pages
project path `/Security_Analyst_Portfolio/`.

## Deployment

**Live site:** https://karneish.github.io/Security_Analyst_Portfolio/

Every push to `main` builds the site and deploys it through GitHub Actions. The workflow is in
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). GitHub Pages is served from the
Actions artifact, so there is no `gh-pages` branch and no manual build upload.

The resume and public asset URLs use Vite's base path, so they keep working under the
`/Security_Analyst_Portfolio/` subpath. `index.html` assets are rebased by Vite at build time.

No redirects or server runtime are needed.

## Theming

The neo-brutalist design system is driven by CSS custom properties in
[`src/index.css`](src/index.css): warm paper light theme and near-black dark theme, each with its
own ink, paper, accent, grid, and shadow tokens. The theme toggle stores the choice in
`localStorage`, updates `data-theme` on the root element and the `theme-color` meta tag, and an
inline script in `index.html` applies the saved (or system-preferred) theme before first paint.

## Editing content

All copy, roles, projects, skills, certifications, achievements, education, and links live in
[`src/data/portfolio.js`](src/data/portfolio.js). Components read from that file, so updating
content rarely requires touching JSX.

Key files:

| Path | Purpose |
| --- | --- |
| `src/data/portfolio.js` | All resume content and external links |
| `src/components/` | Page sections and visual components |
| `src/index.css` | Design tokens, layout, animations, responsive rules |
| `public/resume.pdf` | Résumé served by the download buttons |
| `public/favicon.svg` | Brutalist KS monogram favicon |
| `public/noise.svg` | Background grain texture |

To update the downloadable résumé, replace `public/resume.pdf` (and optionally the source PDF
at the project root). To update contact details or social handles, edit the `profile` object.

## Structure

```
Hero → capability marquee → About → Experience → Projects → Skills →
Credentials → Education → Contact → Footer
```

Features include an active-section nav, a full-screen mobile menu, animated terminal profile,
scroll progress bar, back-to-top control, copy-to-clipboard email, IST clock, a light/dark theme
toggle, flat color-blocked panels, hard offset shadows, and `prefers-reduced-motion` fallbacks.

## Accessibility

- Skip-to-content link and semantic landmarks
- Keyboard-operable navigation and visible focus styles
- Decorative visuals hidden from assistive technology
- Color contrast pass against WCAG AA (axe-core)
- Motion disabled under `prefers-reduced-motion`
