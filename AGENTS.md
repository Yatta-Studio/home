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

## Git worktrees — use when preferable, not by default

A worktree is an isolated checkout of a branch in a separate directory. It lets an
agent edit, build, and test without disturbing the main working tree. It is a tool
for isolation, not a required step for every task.

### Decide first

Decide on a worktree before editing. State the decision and one-line reason in the
plan or first report: `Worktree: yes — multi-file feature, isolated build` or
`Worktree: no — single copy edit, low risk`.

Prefer a worktree when any of these apply:
- Multi-file feature, refactor, or structural change that could break the build.
- Experimental or exploratory work, or comparing two approaches.
- Parallel work: another agent or the owner is editing the main tree at the same time.
- The task needs an isolated `npm run build` or browser check without touching the
  owner's in-progress work.
- The task is long-running or may be abandoned, and leaving the main tree clean matters.
- The owner explicitly asks for isolation, a branch, or a reviewable change set.

Stay in the current working tree when all of these apply:
- Small, low-risk change: copy-only edit, single-file fix, or small scoped tweak.
- Read-only review or research.
- The owner expects the edit in place, such as a quick hotfix in the current tree.
- Creating a worktree would add friction without reducing risk.

Read-only agents never create a worktree. Agents without `bash` cannot create one
themselves; they request one from the orchestrator before editing. See each agent
file for its own rule.

### Lifecycle

1. Check state first:
   `git status --porcelain`
   `git worktree list`
   Do not create a worktree to hide uncommitted work in the main tree. If the main
   tree is dirty and unrelated to the task, stop and ask before proceeding.
2. Create one worktree per task, on its own branch:
   `git worktree add -b agent/<task-slug> .worktrees/<task-slug> <base-branch>`
   Base is `main` unless the task names another base. Keep `<task-slug>` short,
   kebab-case, and descriptive, for example `hero-copy-v2` or `pricing-section`.
3. Do all reads, edits, builds, and checks inside that worktree. Treat its root as
   the repo root for the task. Report file paths relative to the worktree.
4. Commit in the worktree branch only. Never commit to `main`, never merge into
   `main`, and never push unless the owner explicitly asks.
5. Leave the worktree and branch in place for review unless the owner asks for
   cleanup. Report: worktree path, branch, base commit, and status.
6. Cleanup only after the change is merged, abandoned, or the owner confirms:
   `git worktree remove .worktrees/<task-slug>`
   `git worktree prune`
   Then delete the branch only if it is merged or explicitly abandoned:
   `git branch -D agent/<task-slug>`
   Never use `remove --force` on a worktree with uncommitted or unpushed work
   without explicit confirmation.

### Safety

- Never delete another agent's worktree, branch, or uncommitted changes.
- Never reuse a worktree for a different task. Create a new one.
- Ensure `.worktrees/` is gitignored. Never commit the worktree directory itself.
- If a worktree already exists for the same slug, do not overwrite it. Ask whether
  to reuse it, pick a new slug, or remove it after confirming its state.

## Change workflow

0. Decide on a worktree using the rules above, and state the decision.
1. Inspect the relevant source and identify the smallest safe change.
2. State the intended outcome and files likely to change before broad implementation.
3. For copy-only tasks, edit only the relevant copy and avoid incidental CSS or component
   refactors.
4. For features, describe the user-visible behavior, implementation approach, and any
   proposed dependency before adding it.
5. Implement in small, reviewable changes.
6. Run `npm run build` after implementation. Run relevant tests or checks if present.
   When a worktree was created, run these commands from inside the worktree.
7. If browser tooling is available, verify desktop and mobile layouts and both themes.
8. Report changed files, checks run, results, remaining risks, and any dependency added.
   If a worktree was used, also report its path, branch, and base commit.

## Definition of done

- The requested change is implemented and limited to its intended scope.
- Existing design tokens, responsive rules, and theme behavior are preserved.
- No unsupported factual or marketing claims were introduced.
- No secret or credential is exposed.
- `npm run build` succeeds, or any failure is clearly reported.
- The final report distinguishes verified behavior from assumptions.
- If a worktree was used, its path, branch, and review state are reported, and it
  is left intact for review unless cleanup was explicitly requested.
