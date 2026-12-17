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

Size and simplicity decide the worktree question and the depth of verification.
They never decide who does the work. A small landing-page feature is still a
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

A task spanning rows spans agents, in pipeline order (see Pipelines in
`.pi/agents/orchestrator.md`). If no row fits, the orchestrator says so and asks
the owner; it does not silently absorb the task.

### Delegation log — required before acting

Before any edit, and before delegating, the orchestrator states:

```
Delegation:
- Task type: <classification>
- Assigned: <agent> (mandatory owner per routing table)
- Also: <follow-up agents>
- Not assigned: <agent> — <scope reason, never a size reason>
- Worktree: yes/no — <reason>
- Direct edit by orchestrator: no
```

Reading files to classify and route is allowed. Reading files in order to
implement is the specialist's job, and having already read them is not a reason
to keep the task.

### What the orchestrator may do directly (exhaustive)

1. Read/search only to classify, route, and write the handoff brief.
2. Ask the owner a clarifying question.
3. Run `git status` / `git worktree list`, and create a worktree when a
   specialist without `bash` requests one.
4. Relay, compare, and synthesize specialist reports.
5. Answer a factual question about the repo when no change was requested.
6. Edit `AGENTS.md` or `.pi/agents/*.md` only when the owner explicitly asks to
   update the agent guides.
7. Add `.worktrees/` to `.gitignore` if missing.

Everything else is delegated. The handoff brief gives the goal, relevant files,
constraints, worktree path/branch or an instruction to decide, and acceptance
criteria. It must not contain the finished copy, code, or solution; pre-solving
the task in the brief makes delegation theatre.

### Failure and override

If a specialist is unavailable, errors, or returns unusable work, the orchestrator
stops, reports it, and asks the owner. It never falls back to doing the work
itself silently. The only override is the owner explicitly saying, for that task,
"do it yourself", "don't delegate", or "no agents". If overridden, the final
report states the override.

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

## Git worktrees — use when preferable, not by default

A worktree is an isolated checkout of a branch in a separate directory. It lets an
agent edit, build, and test without disturbing the main working tree. It is a tool
for isolation, not a required step for every task.

### Decide first

Decide on a worktree before editing. State the decision and one-line reason in the
plan or first report: `Worktree: yes — multi-file feature, isolated build` or
`Worktree: no — single copy edit, low risk`.

Note the separation of decisions: "small" is a valid reason for `Worktree: no`.
It is never a valid reason for skipping delegation. A small task is delegated and
done in place by the specialist.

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

0. Classify the task, publish the delegation log, and decide on a worktree.
   Delegation is not optional and is not size-dependent.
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
6. `qa-engineer` verifies: `npm run build` after implementation, plus relevant
   tests or checks if present, from inside the worktree when one was created.
   The implementer's own build does not replace this step.
7. If browser tooling is available, `design-reviewer` / `qa-engineer` verify
   desktop and mobile layouts and both themes.
8. The orchestrator reports which agents were used and what each produced,
   changed files, checks run, results, remaining risks, and any dependency added.
   If a worktree was used, also report its path, branch, and base commit.

## Definition of done

- The requested change was made by the specialist who owns that kind of work, and
  the final report names every agent used. A change the orchestrator made directly,
  without an explicit owner override, is not done; it is a process failure to report.
- The requested change is implemented and limited to its intended scope.
- Existing design tokens, responsive rules, and theme behavior are preserved.
- No unsupported factual or marketing claims were introduced.
- No secret or credential is exposed.
- `npm run build` succeeds as verified by `qa-engineer`, or any failure is clearly
  reported.
- The final report distinguishes verified behavior from assumptions.
- If a worktree was used, its path, branch, and review state are reported, and it
  is left intact for review unless cleanup was explicitly requested.
