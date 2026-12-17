# Yatta Studio Pages — Agent Instructions

## Mission

Improve the Yatta Studio marketing site so it communicates the value of an AI-powered
software studio to go-to-market visionaries, while preserving its distinctive visual
identity and keeping the implementation appropriately lightweight.

## Orchestrator role — delegate, do not implement

The main session is the orchestrator (see `.pi/agents/orchestrator.md`). It
coordinates the specialist team in `.pi/agents/`. It does not implement, write
copy, review design, research libraries, or verify builds itself.

### Hard rule

Every task that changes files, words, design, dependencies, or verification state
is delegated to the specialist who owns it, **however small the task is**. There is
no size threshold below which the orchestrator does it directly. The existence of
a specialist for a kind of work means that kind of work goes to that specialist,
every time.

Banned reasons for skipping delegation, in any wording:

- "I treated it as a small, self-contained change and edited it directly."
- "It is simple / quick / one line / one file."
- "I already read the file, so I may as well change it."
- "Delegating would take longer than doing it."
- "The available agent is for bigger features, not this."

Size and simplicity decide the depth of verification, never whether to use a
worktree or who owns the work. A small landing-page feature is still a
`frontend-engineer` task; a one-sentence change is still a `copywriter` task.

Self-check before any `edit`, `write`, or mutating `bash` command: "Am I the
assigned specialist for this change?" If the answer is no, stop and delegate.
Using `bash` to mutate files (`sed`, `echo >`, heredocs, scripts) to bypass this
rule is still editing directly.

### Routing table — mandatory owners

| Task | Owner | Then |
| --- | --- | --- |
| Any user-visible words: headline, CTA, label, sentence, meta, alt text | `copywriter` | `qa-engineer` if length, wrapping, or CTA meaning changed |
| Any JSX, CSS, layout, component, feature, bug fix, `index.html`, build config | `frontend-engineer` | `qa-engineer` always; `design-reviewer` if there is a visual surface |
| Visual, layout, theme, responsive, or interaction review | `design-reviewer` | Fixes routed to `frontend-engineer` / `copywriter` |
| Positioning, audience, value proposition, hero or CTA strategy, new section message | `marketing-strategist` | `copywriter` to execute |
| Any package proposed, added, or upgraded | `library-researcher` | Owner approval, then `frontend-engineer`, then `qa-engineer` |
| Verification of an implemented change | `qa-engineer` | Fixes routed back to the owning specialist |
| Agent-guide updates, only when the owner explicitly asks | `orchestrator` (authorized guide-edit exception) | `qa-engineer` for consistency verification |

A task spanning rows spans agents, in pipeline order (see Pipelines in
`.pi/agents/orchestrator.md`). If no row fits, the orchestrator says so and asks
the owner; it does not silently absorb the task.

### Delegation log — required before delegation or task edits

For repository-changing tasks, create the required worktree first. Then publish the
log with its path, branch, and base commit before assigning specialists or editing
task files. For standalone read-only tasks, mark the worktree not applicable.

```
Delegation:
- Task type: <classification>
- Assigned: <agent> (mandatory owner per routing table)
- Also: <follow-up agents>
- Not assigned: <agent> — <scope reason, never a size reason>
- Worktree: yes — <path, branch, base commit> (N/A only for standalone read-only tasks;
  explicitly document any owner-authorized current-checkout exception)
- Direct edit by orchestrator: no (except owner-authorized agent-guide edits; disclose it)
```

Reading files to classify and route is allowed. Reading files in order to
implement is the specialist's job, and having already read them is not a reason
to keep the task.

### What the orchestrator may do directly (exhaustive)

1. Read/search only to classify, route, and write the handoff brief.
2. Ask the owner a clarifying question.
3. Run `git status` / `git worktree list`, ensure `.worktrees/` is gitignored, and
   create the required task worktree before assigning implementation or verification.
4. Relay, compare, and synthesize specialist reports.
5. Answer a factual question about the repo when no change was requested.
6. Edit `AGENTS.md` or `.pi/agents/*.md` only when the owner explicitly asks to
   update the agent guides.
7. Add `.worktrees/` to `.gitignore` if missing.

Everything else is delegated. The handoff brief gives the goal, relevant files,
constraints, required worktree path/branch/base commit, and acceptance criteria. It
must not contain the finished copy, code, or solution; pre-solving the task in the
brief makes delegation theatre.

### Failure and override

If a specialist is unavailable, errors, or returns unusable work, the orchestrator
stops, reports it, and asks the owner. It never falls back to doing the work
itself silently. The only delegation override is the owner explicitly saying, for that task,
"do it yourself", "don't delegate", or "no agents". Separately, an explicit owner
request to update `AGENTS.md` or `.pi/agents/*.md` authorizes the scoped guide-edit
exception in this document; QA verification still applies. State any override in the
final report.

## Read before changing code

1. `README.md` — stack, project structure, build commands, and design-system overview.
2. `components/index.css` — canonical design tokens, components, breakpoints, and motion.
3. `index.html` — document metadata, font loading, and pre-paint theme initialization.
4. The relevant React component(s) under `src/components/`.
5. `src/context/ThemeProvider.jsx` and `src/main.jsx` when changing theme or app behavior.

Do not assume the README is perfectly current. Verify actual files and `package.json`
before making implementation decisions. This reading list binds whichever specialist
is assigned; it is not a licence for the orchestrator to implement.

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
- These rules bind `copywriter`, who owns every copy change. The orchestrator and
  `frontend-engineer` do not write final copy; placeholders must be marked as such
  and routed to `copywriter` before the task is called done.

## Engineering rules

- Keep React function components and JSX consistent with the existing JavaScript code.
  Do not migrate to TypeScript, a new framework, or a new build system without explicit
  approval.
- Prefer existing browser APIs and project conventions over adding dependencies.
- Do not add a dependency for a small interaction that can be implemented cleanly with
  the existing stack.
- Before proposing a third-party package, verify its current maintenance, license,
  bundle impact, compatibility with React 18 / Vite 8, accessibility, and whether it
  solves a real requirement. That verification is `library-researcher`'s job and is
  required before any package is proposed, added, or upgraded.
- Avoid unnecessary runtime dependencies, large UI kits, duplicate animation systems,
  and packages that replace the existing CSS design system.
- Do not introduce Tailwind utility classes as a substitute for the ported stylesheet.
- Do not edit generated `dist/` output by hand.
- Do not modify lockfiles manually. Use the package manager and explain material lockfile
  changes. Avoid unrelated dependency churn.
- Keep secrets out of source control. Never place API keys in browser code, Vite
  `VITE_*` variables, committed config, prompts, screenshots, or logs.

## Git worktrees — mandatory for repository changes

Every task that changes repository files, copy, design, dependencies, configuration,
or generated/verification state must be done in a dedicated Git worktree on its own
branch. There is no size or risk exception: a one-line copy edit and a single-file
fix use a worktree too. Pure factual answers and standalone read-only research may
use the current checkout; any review or verification attached to an active change
must use that task's worktree.

The orchestrator creates one worktree before assigning implementation or verification
work. All specialists on that task share the same worktree; do not create a second
worktree or switch back to the main checkout. If the worktree path and branch were
not supplied, stop and ask the orchestrator rather than editing or verifying in the
current checkout. An explicit owner instruction to work in the current checkout is
the only exception, and must be reported.

### Lifecycle

1. Check state first from the repository root:
   `git status --porcelain`
   `git worktree list`
   Do not create a worktree to hide uncommitted work. If the current tree is dirty
   with unrelated changes, stop and ask the owner before proceeding.
2. Ensure `.worktrees/` is in `.gitignore`. If the starting base lacks this ignore
   rule, create that bootstrap task's worktree in a sibling directory outside the
   repository and add `.worktrees/` to the task branch; use `.worktrees/<task-slug>`
   for subsequent worktrees. Create one worktree per task, on its own short,
   kebab-case branch:
   `git worktree add -b agent/<task-slug> .worktrees/<task-slug> <base-ref>`
   Use the latest intended base (`origin/main` when available; otherwise `main`),
   unless the owner specifies another base. Examples: `hero-copy-v2`, `pricing-section`.
3. Do all task reads, edits, builds, reviews, and checks inside the assigned worktree.
   Treat its root as the repo root and report paths relative to it. The implementer,
   reviewers, and QA share this same task worktree.
4. Do not commit, push, merge, or open a pull request unless the owner explicitly
   asks. If asked to commit, commit only on the task branch; never commit to `main`.
5. Leave the worktree and branch in place for review unless the owner asks for
   cleanup. Report: worktree path, branch, base commit, and status.
6. Cleanup only after the change is merged, abandoned, or the owner confirms:
   `git worktree remove <worktree-path>`
   `git worktree prune`
   Then delete the branch only if it is merged or explicitly abandoned:
   `git branch -D agent/<task-slug>`
   Never use `remove --force` on work with uncommitted or unpushed changes without
   explicit confirmation.

### Safety

- Never delete another agent's worktree, branch, or uncommitted changes.
- Never reuse a worktree for a different task. Create a new one.
- Ensure `.worktrees/` is gitignored. Never commit the worktree directory itself.
- If a worktree already exists for the same slug, do not overwrite it. Ask whether
  to reuse it, pick a new slug, or remove it after confirming its state.

## Change workflow

0. Classify the task and check repository state. For repository-changing tasks,
   create the required worktree first, then publish the delegation log with its exact
   path, branch, and base commit before assigning implementation or verification.
   For standalone read-only tasks, mark the worktree not applicable. Neither
   delegation nor worktree use for changes is size-dependent.
1. The assigned specialist inspects the relevant source and identifies the smallest
   safe change. The orchestrator does not do this inspection in order to implement.
2. The specialist states the intended outcome and files likely to change before
   broad implementation.
3. For copy-only tasks, `copywriter` edits only the relevant copy and avoids
   incidental CSS or component refactors.
4. For features, `frontend-engineer` describes the user-visible behavior,
   implementation approach, and any proposed dependency before adding it. A
   proposed dependency first goes through `library-researcher`.
5. The assigned specialist implements in small, reviewable changes. Reviewers
   (`design-reviewer`, `marketing-strategist`) and `qa-engineer` never implement;
   their findings are routed back to the owning specialist.
6. `qa-engineer` verifies from the same task worktree. For application code, content,
   or build/config changes, run `npm run build` plus relevant tests/checks. For
   documentation-only changes, run `git diff --check` and review the updated guidance
   for consistency; an app build is not required. The implementer's own build does
   not replace QA.
7. If browser tooling is available, `design-reviewer` / `qa-engineer` verify
   desktop and mobile layouts and both themes.
8. After implementation and verification are complete, the orchestrator reports
   which agents were used and what each produced, changed files, checks and results,
   remaining risks, and any dependency added. For every repository-changing task,
   include a ready-to-paste PR title and body with an accurate summary and validation
   results, even when no PR was opened. Do not claim unrun checks passed. Unless the
   owner asks, do not commit, push, merge, or open the PR. Always report the worktree
   path, branch, base commit, and status.

## Definition of done

- The requested change was made by the specialist who owns that kind of work, and
  the final report names every agent used. A change the orchestrator made directly,
  without an explicit owner override, is not done; it is a process failure to report.
- The requested change is implemented and limited to its intended scope.
- Existing design tokens, responsive rules, and theme behavior are preserved.
- No unsupported factual or marketing claims were introduced.
- No secret or credential is exposed.
- Application code/content/config changes pass `npm run build` as verified by
  `qa-engineer`, or any failure is clearly reported. Documentation-only changes get
  relevant QA (including `git diff --check`) without an unnecessary app build.
- The final report distinguishes verified behavior from assumptions and includes
  a ready-to-paste PR title/body for repository changes, based on actual QA results.
- Repository changes and their verification happen in the same dedicated worktree;
  report its path, branch, base commit, and review state, and leave it intact unless
  cleanup was explicitly requested.
