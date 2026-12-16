# Yatta Studio — Pages

Marketing landing page for **Yatta Studio** (an AI-powered software studio for
go-to-market visionaries), built as a **Vite 8 + React** app whose visual design
is a faithful port of the reference landing page (`yatta-studio-landing.html`).
The stylesheet is a 1:1 port of that reference — same orange/teal/near-black
identity, same "Yatta/Studio" wordmark, same 1120 px centered layout, same
content and section structure.

The page stacks: a sticky site header, hero (availability pill, headline with an
orange accent span, stat strip), "who we serve" (3 audience cards), services
(6-cell bordered grid), case studies (3 cards with inline SVG charts), a 4-phase
process, an orange CTA band, and a footer. A theme toggle switches light/dark
and remembers the choice.

---

## Tech stack

| Concern          | Choice                                                                            |
| ---------------- | --------------------------------------------------------------------------------- |
| UI framework     | React 18 (function components, JSX — no TypeScript)                               |
| Build tool / dev | Vite 8 (Rolldown + Oxc; `@vitejs/plugin-react` 6)                                 |
| Styling          | A single ported stylesheet (`components/index.css`) — unlayered, so it outranks   |
|                  | Tailwind's Preflight base layer. Tailwind 3.4 is installed but the page is styled |
|                  | entirely by the ported CSS (no `@apply`, no utility classes in the markup)        |
| CSS pipeline     | PostCSS + Autoprefixer                                                            |
| Icons            | Inline SVG (no icon library) — same paths as the reference landing page           |
| Fonts            | Google Fonts: **Inter** (display/headings) + **IBM Plex Mono** (body/labels)      |
| Theming          | `data-theme` attribute on `<html>` (`"dark"` default / `"light"`), persisted in   |
|                  | `localStorage["yatta-theme"]`; a no-flash inline script sets it before paint      |

### Identity tokens (`components/index.css`)

| Token (dark / light)   | Dark        | Light       | Use                                  |
| ---------------------- | ----------- | ----------- | ------------------------------------ |
| `--canvas`             | `#0b0d0f`   | `#f5f7f6`   | page background                      |
| `--canvas-2`           | `#101316`   | `#ffffff`   | alt section band (services)          |
| `--surface`            | `#14181c`   | `#ffffff`   | cards / cells                        |
| `--ink`                | `#f3f7f7`   | `#0b0d0f`   | headings                             |
| `--ink-2`              | `#c7d0d3`   | `#2c3338`   | body text                            |
| `--orange`             | `#ff6b35`   | `#bf471a`   | primary / accent / CTA band          |
| `--teal`               | `#08a6a6`   | `#0a7e7e`   | secondary accent (gradients, etc.)   |
| `--maxw`               | `1120px`    | `1120px`    | centered content width (`.wrap`)     |

### The design system (`components/index.css`)

A single consolidated stylesheet (a faithful port of the reference). It is
**unlayered** so it wins over Tailwind's `@layer base`. It contains, in order:
identity tokens (`:root` dark default + `:root[data-theme="light"]`), base
resets and body (mono font, fixed radial-gradient glow background), `.wrap`
centered container, the `.yatta-lockup` wordmark, sticky `header.nav` +
`.nav-links`/`.nav-cta`/`.mobile-menu`, `.btn`/`.btn-primary`/`.btn-ghost`/
`.theme-toggle`, the `.hero` (masked grid + glow, pill, title, stat strip),
`section.block` + `.section-head`, the `.audience-grid`/`.a-card`, the bordered
`.services-grid`/`.s-cell`, `.case-grid`/`.case-card` (with `.case-visual`
SVGs), the counter-driven `.process-grid`/`.p-step`, the orange `.cta-band`,
the `footer` grid, the `.reveal` scroll-animation, and the 960 px / 640 px /
reduced-motion media queries.

---

## Project structure

```
yatta-studio-pages/
├── index.html              # Vite entry; loads Inter + IBM Plex Mono; no-flash data-theme script; plain #root
├── package.json
├── vite.config.js          # plugins:[react()] + base: "./" (Vite 8 defaults handle input + outDir)
├── tailwind.config.js
├── postcss.config.js
├── components/
│   └── index.css           # the consolidated ported design system (tokens → responsive)
└── src/
    ├── index.css           # @import the design system; @tailwind base/components/utilities
    ├── main.jsx            # mounts <App/> into #root; reveal-on-scroll IntersectionObserver
    ├── context/
    │   └── ThemeProvider.jsx   # data-theme attr + yatta-theme storage; follows OS pref until user chooses
    └── components/
        ├── SiteHeader.jsx     Hero.jsx              AudienceSection.jsx
        ├── ServicesSection.jsx CaseStudies.jsx      Process.jsx
        ├── ClosingCta.jsx     SiteFooter.jsx
        ├── YattaLockup.jsx    ThemeToggle.jsx
```

---

## Prerequisites

- **Node.js ^20.19.0 || >=22.12.0** — Vite 8's engine requirement (built and verified on Node 24 / npm 11).

## Install

```bash
cd yatta-studio-pages
npm install
```

## Develop

```bash
npm run dev
```

Starts the Vite dev server (default `http://localhost:5173`) with hot reload.

---

## Build the final HTML file

```bash
npm run build
```

Vite compiles the React app and the ported stylesheet into a static, production
bundle written to `dist/`:

```
dist/
├── index.html
└── assets/
    ├── index-<hash>.css     # the ported design system (minified)
    └── index-<hash>.js      # the React application
```

`dist/index.html` is the final HTML file. It references the hashed CSS and JS
assets in `assets/`.

**`base` is set to `"./"`** in `vite.config.js`, so every asset reference in
`dist/index.html` is *relative*. The `dist/` folder can be served from any
path or sub-route — not just the domain root — and can be moved or renamed
without breaking asset links.

### Serve / open the build

Because the build loads its JavaScript as ES modules, `dist/index.html` must
be served over **HTTP** — opening it directly via `file://` will be blocked by
the browser's module CORS rules. Use any static server:

```bash
# Option A — Vite's built-in preview server
npm run preview                       # serves dist/ at http://localhost:4173

# Option B — any static file server
cd dist && python3 -m http.server 4173
# then open http://localhost:4173/
```

---

## Theming

- A no-flash inline script in `index.html` sets `data-theme` on `<html>` before
  paint: it reads `localStorage["yatta-theme"]`, else falls back to
  `prefers-color-scheme: light` → `"light"`, otherwise `"dark"` (dark is the
  default).
- `ThemeProvider` reads that attribute on mount, applies it via React state,
  and writes `localStorage["yatta-theme"]` **only on an explicit toggle** — so
  the page keeps following the OS preference until the user chooses.
- `ThemeToggle` (a `.theme-toggle` button with Sun/Moon SVGs) flips the theme;
  which icon shows is driven by `:root[data-theme]` in the CSS.
- Color tokens resolve per theme from the `:root[data-theme="light"]` block.

---

## Notes

- **Faithful port.** The markup, copy, section order, SVG visuals, colors,
  fonts, and layout are a 1:1 port of `upload/yatta-studio-landing.html`. The
  only additions are React idioms (component split, `ThemeProvider`, an
  `IntersectionObserver` for the `.reveal` animation) and the build pipeline.
- **Cascade.** The ported stylesheet is unlayered, so it outranks Tailwind's
  Preflight base layer. Tailwind is kept installed (standard setup) but the
  landing page uses no Tailwind utility classes — every style comes from the
  ported CSS.
- **Vite 8 toolchain.** The project runs on Vite 8, which replaces the esbuild
  + Rollup toolchain with Rolldown (Rust bundler) and Oxc (Rust JSX
  transformer/minifier). `@vitejs/plugin-react` 6 is the Vite-8 line (its `vite`
  peer dependency is `^8.0.0`) and uses Oxc for the JSX transform by default;
  its Babel / React-Compiler peers (`@rolldown/plugin-babel`,
  `babel-plugin-react-compiler`, `oxc-transform-react`) are optional and not
  installed here.
- **esbuild advisory resolved.** Vite 8 has **no esbuild dependency** at all
  (`npm ls esbuild` is empty), so the moderate-severity dev-server advisory
  [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99)
  (esbuild ≤ 0.24.2) no longer applies — esbuild is out of the dependency tree,
  not merely bumped past 0.25.
- **Minimal `vite.config.js`.** The config sets only `plugins: [react()]` and
  `base: "./"`. Vite 8's defaults (input = root `index.html`, `outDir = "dist"`)
  are exactly what the project needs, so there is no `build.rollupOptions` —
  this also sidesteps the Rolldown-incompatible `manualChunks` object syntax and
  the ESM `__dirname` footgun an explicit input would introduce.
- **Default build target.** Vite 7+ defaults `build.target` to
  `baseline-widely-available` (browsers roughly 2.5 years old). The app uses
  only widely-available features (ES modules, CSS custom properties,
  `color-mix`, `backdrop-filter`), so the default is left as-is.
