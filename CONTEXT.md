# Software Factory — the pipeline

The flow in one line: scan the repo once, define the change, plan tickets, build test-first, review independently, ship.

| Step | Folder | Job | Gate |
|---|---|---|---|
| Gate 0 | `_shared/repo-scan/` | Scan the repo once: graph, diagrams, `SCAN.md` | Machine check; must be `pass` before `01_define` |
| `01_define` | `stages/01_define/` | Turn a request into an approved spec | **Human gate** |
| `02_plan` | `stages/02_plan/` | Break the spec into verifiable tickets | Machine check; pass → auto-continue |
| `03_build` | `stages/03_build/` | Implement tickets test-first and prove it | Machine checks; pass → auto-continue |
| `04_review` | `stages/04_review/` | Review independently against spec and standards | **Human gate** (after machine checks) |
| `05_ship` | `stages/05_ship/` | Open a PR with evidence, then retro and harden | Machine check; pass → done |

Each stage's own `CONTEXT.md` holds its inputs, process, outputs and check.

## Task routing

| Task type | Route |
|---|---|
| New feature or behavior change | `01_define` → `02_plan` → `03_build` (feature playbook) → `04_review` → `05_ship` |
| Bug fix | `01_define` (light spec with repro) → `02_plan` → `03_build` (bug-fix playbook) → `04_review` → `05_ship` |
| Refactor (behavior-preserving) | `01_define` → `02_plan` → `03_build` (refactoring playbook) → `04_review` → `05_ship` |
| Performance work | `01_define` → `02_plan` → `03_build` (perf-issue playbook, `benchmark-checklist`) → `04_review` → `05_ship` |
| Read-only investigation | Read `_shared/repo-scan/SCAN.md`, query the graph (`graphify explain/path/query`), answer with citations. Do not change code. |
| Prototype / design question | `01_define` → `02_plan` → `03_build` (prototype playbook; throwaway code) → answer captured, no ship |
| Repo scan / refresh | [_shared/repo-scan/CONTEXT.md](_shared/repo-scan/CONTEXT.md) |
| Status | `python -I _tools/status.py` |

## Shared resources

| Resource | Location | Contains |
|---|---|---|
| Constraints | `_shared/constraints.md` | quality bar and non-negotiables |
| Glossary | `_shared/glossary.md` | domain language |
| Definition of done | `_shared/definition-of-done.md` | the standing bar every change clears |
| Stack | `_shared/stack.md` | install, dev, test, lint, typecheck, build, smoke commands |
| Tracker | `_shared/tracker.md` | where tickets live and how they move |
| Verification | `_shared/verification.md` | proof rules and the generated `verify-<app>` skill |
| Principles | `_shared/principles.md` | one-line rules, full files in `_shared/principles/` |
| Repo scan | `_shared/repo-scan/SCAN.md` | graph + diagrams + how the repo works |
| Skills | `skills/` | curated vendored skills, mirrored by `_tools/sync-skills.mjs` |
| Project skills | `project-skills/` | your own project-specific skills (start from `_templates/SKILL.md`), mirrored the same way |
| ADRs | `_shared/adr/` | durable architecture decisions |

Factory (stable, every run): `_shared/`. Product (new each run): each stage's `output/`.

Status is whatever exists: a stage is complete when its `output/` holds an artifact and `output/check.md` says `pass`. A `.gitkeep` does not count.
