# Yatta Studio Pages — Agent Instructions

## Mission

Improve the Yatta Studio marketing site so it communicates the value of an AI-powered
software studio to go-to-market visionaries, while preserving its distinctive visual
identity and keeping the implementation appropriately lightweight.

## Read before changing code

1. `README.md` — stack, project structure, build commands, and design-system overview.
2. `components/index.css` — canonical design tokens, components, breakpoints, and motion.
3. `index.html` — document metadata, font loading, and pre-paint theme initialization.
4. The relevant React component(s) under `src/components/`.
5. `src/context/ThemeProvider.jsx` and `src/main.jsx` when changing theme or app behavior.

Do not assume the README is perfectly current. Verify actual files and `package.json`
before making implementation decisions.

## Product and brand guardrails

- The site is for **Yatta Studio**, an AI-powered software studio for go-to-market
  visionaries. Keep that positioning central.
- Preserve the existing orange / teal / near-black identity, Yatta/Studio wordmark,
  Inter + IBM Plex Mono typography, and centered 1120px layout unless the task
  explicitly asks for a redesign.
- Treat `components/index.css` as the canonical design system. Reuse its CSS variables
  and existing component patterns before adding new tokens or one-off styles.
- Maintain both dark and light themes. New UI must work in both.
- Preserve responsive behavior at the existing 960px and 640px breakpoints.
- Respect `prefers-reduced-motion`; do not introduce motion that cannot be disabled.
- Keep the current section order and visual language unless the requested feature
  requires a deliberate change.

## Copywriting rules

- Write for the audience, not for the technology. Explain outcomes, not just tools.
- Prefer concrete, credible claims over generic AI hype, superlatives, and jargon.
- Never invent clients, testimonials, case-study metrics, customer logos, certifications,
  guarantees, prices, or performance claims.
- Preserve the factual meaning of existing claims unless the user supplies corrections.
- Make headlines specific and easy to understand. Make CTAs describe the next action.
- Keep copy lengths compatible with the current layout. Flag material text expansion
  that could change wrapping, card heights, or mobile layout.
- Do not change copy in unrelated sections as incidental cleanup.

## Engineering rules

- Keep React function components and JSX consistent with the existing JavaScript code.
  Do not migrate to TypeScript, a new framework, or a new build system without explicit
  approval.
- Prefer existing browser APIs and project conventions over adding dependencies.
- Do not add a dependency for a small interaction that can be implemented cleanly with
  the existing stack.
- Before proposing a third-party package, verify its current maintenance, license,
  bundle impact, compatibility with React 18 / Vite 8, accessibility, and whether it
  solves a real requirement.
- Avoid unnecessary runtime dependencies, large UI kits, duplicate animation systems,
  and packages that replace the existing CSS design system.
- Do not introduce Tailwind utility classes as a substitute for the ported stylesheet.
- Do not edit generated `dist/` output by hand.
- Do not modify lockfiles manually. Use the package manager and explain material lockfile
  changes. Avoid unrelated dependency churn.
- Keep secrets out of source control. Never place API keys in browser code, Vite
  `VITE_*` variables, committed config, prompts, screenshots, or logs.

## Change workflow

1. Inspect the relevant source and identify the smallest safe change.
2. State the intended outcome and files likely to change before broad implementation.
3. For copy-only tasks, edit only the relevant copy and avoid incidental CSS or component
   refactors.
4. For features, describe the user-visible behavior, implementation approach, and any
   proposed dependency before adding it.
5. Implement in small, reviewable changes.
6. Run `npm run build` after implementation. Run relevant tests or checks if present.
7. If browser tooling is available, verify desktop and mobile layouts and both themes.
8. Report changed files, checks run, results, remaining risks, and any dependency added.

## Definition of done

- The requested change is implemented and limited to its intended scope.
- Existing design tokens, responsive rules, and theme behavior are preserved.
- No unsupported factual or marketing claims were introduced.
- No secret or credential is exposed.
- `npm run build` succeeds, or any failure is clearly reported.
- The final report distinguishes verified behavior from assumptions.
