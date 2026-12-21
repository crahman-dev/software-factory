# Skills — what is vendored, why, and where it is used

All skills are pinned in `skills-lock.json`; licenses are in `_licenses/`. Vendoring means the template travels with its skills. Run `node _tools/sync-skills.mjs` after pulling changes so agents discover them in `.agents/skills/` and `.claude/skills/`. The same command mirrors the subagents in `agents/` (`reviewer`, `scout`) — see [agents/README.md](../agents/README.md).

## mattpocock/skills — primary (19 skills)

Source: https://github.com/mattpocock/skills @ `6634aff3416b6cd9cc6ac825ab68349096ff35eb` (MIT). Installed from `skills/engineering/` and `skills/productivity/`.

| Skill | Stage | Use it when |
|---|---|---|
| `setup-matt-pocock-skills` | Setup | configure tracker, domain docs layout, triage labels once per repo |
| `writing-for-agents` | Setup / docs | writing `AGENTS.md`, contracts, pointers, skills |
| `grill-with-docs` | 01_define | interview to settle the request; sharpens `GLOSSARY.md`/ADRs inline |
| `grilling` | 01_define | reusable interview primitive behind grill-with-docs |
| `to-spec` | 01_define | synthesize the agreed conversation into the spec |
| `domain-modeling` | 01_define | build/sharpen domain terms, glossary, ADRs |
| `to-tickets` | 02_plan | break plan/spec into tracer-bullet tickets with blocking edges |
| `wayfinder` | 02_plan | huge work spanning sessions: map of decision tickets |
| `codebase-design` | 02_plan / 03_build | deep modules, seams, interface design |
| `implement` | 03_build | build a spec/ticket set, TDD at agreed seams, close with review |
| `tdd` | 03_build | red-green-refactor vertical slices |
| `diagnosing-bugs` | 03_build | disciplined bug/perf diagnosis loop |
| `prototype` | 03_build | throwaway prototype to answer a design question |
| `code-review` | 04_review | two-axis review: Standards and Spec, parallel subagents |
| `improve-codebase-architecture` | 04_review / maintenance | survey deepening opportunities (optional) |
| `pr` | 05_ship | PR body shape: smallest visual, before/after evidence, merge risk |
| `handoff` | 05_ship | compact session into a handoff doc for another agent |
| `retro` | 05_ship | suggest improvements to the agent environment after a run |
| `wizard` | 05_ship / setup | generate an interactive wizard for human-only steps (secrets, provisioning) |

## addyosmani/agent-skills — add-ons (9 skills)

Source: https://github.com/addyosmani/agent-skills @ `6d9652ef3c1d10676d2bd61284e66c86cd3c6b41` (MIT).

| Skill | Stage | Use it when |
|---|---|---|
| `constraint-driven-development` | Setup | set the quality bar, write constraints and enforcement |
| `planning-and-task-breakdown` | 02_plan | decompose spec into small tasks with acceptance criteria and deps |
| `security-and-hardening` | 04_review | input, auth, data storage, integrations changed |
| `accessibility-engineering` | 04_review | UI changed; WCAG 2.2 AA audit/remediation |
| `performance-optimization` | 04_review | hot path, query, or bundle changed |
| `doubt-driven-development` | 04_review | high-stakes or irreversible decisions: adversarial fresh-context review |
| `ci-cd-and-automation` | 05_ship | pipeline/gates changed or added |
| `shipping-and-launch` | 05_ship | pre-launch checklist, flags, staged rollout, rollback |
| `documentation-and-adrs` | 05_ship | ADRs, API docs, docs updates |

Upstream shared checklists are included inside each skill's `references/shared/` where needed. Two pointers to unvendored upstream add-ons (`frontend-ui-engineering`, `accessibility-auditor`) were changed to pinned GitHub URLs.

## obra/superpowers — add-ons (2 skills)

Source: https://github.com/obra/superpowers @ `522986dabe61efd8bee711a6ffe30df679cf6195` (MIT).

| Skill | Stage | Use it when |
|---|---|---|
| `verification-before-completion` | 03_build / 04_review | before declaring done: prove the fix, do not trust "seems right" |
| `using-git-worktrees` | 03_build | isolate the branch in a worktree before implementation |

## cursor/plugins — pstack picks (5 skills + 15 principles)

Source: https://github.com/cursor/plugins/tree/main/pstack @ `6e5454d3122958dd6a90e7299668a37cf2440ec3` (MIT).

| Skill | Stage | Use it when |
|---|---|---|
| `create-verification-skill` | Setup / Gate 0 | generate project-local `verify-<app>`: launch, doctor, drive, evidence, cleanup + feature map |
| `maintain-verification-skill` | 05_ship / maintenance | feature map drifted from the app |
| `correct` | 05_ship retro | repeated mistakes → fix at highest enforceable level (architecture → types → lint → test → docs), prove the check |
| `benchmark-checklist` | 03_build perf / 04_review | vet any measured number before reporting or acting |
| `blast-radius` | 04_review (optional) | small diff, unclear breakage; prove the one safety fact by running code |

15 principles are not skills here; they live in `_shared/principles/<name>.md` and are indexed by `_shared/principles.md`: `boundary-discipline`, `build-the-lever`, `encode-lessons-in-structure`, `explain-the-number`, `fix-root-causes`, `foundational-thinking`, `guard-the-context-window`, `laziness-protocol`, `make-operations-idempotent`, `never-block-on-the-human`, `prove-it-works`, `sequence-verifiable-units`, `subtract-before-you-add`, `test-behavior-not-implementation`, `type-system-discipline`.

## diagram-design (1 skill)

Source: https://github.com/cathrynlavery/diagram-design @ `95425ddeaa260935288e498ac36f1a8a7cbd90e6` (MIT). 54 diagram types, self-contained HTML+SVG, validation scripts `self_check.py` and `verify_geometry.py`. Used by Gate 0 and diagram refreshes.

## project-skills/ — your own, not vendored

Project-specific skills live in `project-skills/<name>/SKILL.md`; start from `_templates/SKILL.md`. They are not pinned, locked or listed here. `node _tools/sync-skills.mjs` mirrors them alongside the vendored skills; a project skill with the same name overrides the vendored one. Details: [project-skills/README.md](../project-skills/README.md).

## Not vendored

| Tool / skill | Why not | How to use |
|---|---|---|
| `graphify` skill + CLI (Graphify-Labs/graphify, Apache-2.0) | CLI tool, not a prompt folder | `uv tool install graphifyy` + `graphify install --platform <agent> --project` |
| `poteto-mode`, `arena`, `swarm`, `interrogate`, `architect` (pstack) | competing front-door router; heavy multi-model machinery; `interrogate` depends on `arena` + `in-your-own-words` | out of scope for this factory |
| `brainstorming`, `writing-plans`, `systematic-debugging`, `test-driven-development`, `requesting-code-review` (superpowers) | overlap with Matt Pocock's primary set | use primary equivalents |
| `interview-me`, `spec-driven-development`, `code-review-and-quality`, `code-simplification`, `frontend-ui-engineering`, etc. (Addy) | overlap with primary set or outside the core loop | add individually if a project needs them |
| `TerraByte-Dev/ICM-Doc` | reference toolkit (diagnose/repair playbooks, health checklist) | install if you want to audit the ICM structure later |
