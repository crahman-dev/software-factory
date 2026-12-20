# 03_build — Implement tickets test-first and prove it

One job: implement the planned tickets on a branch, test-first, and prove the change works on the real surface.

**Gate: MACHINE.** `pass` auto-continues to `04_review`; `fail` stops the pipeline here.

## Inputs
- Working (this run): `../02_plan/output/tickets.md`
- Working (this run): `../02_plan/output/check.md`
- Working (this run): `../01_define/output/spec.md`
- Reference (every run): `../../_shared/stack.md`
- Reference (every run): `../../_shared/constraints.md`
- Reference (every run): `../../_shared/definition-of-done.md`
- Reference (every run): `../../_shared/verification.md`
- Reference (every run): `../../_shared/principles.md` (only the `03_build` rows)
- Scan (from Gate 0, this run): `../../_shared/repo-scan/SCAN.md`
- Diagram (from Gate 0, this run): `../../_shared/repo-scan/diagrams/data-model.html`
- Playbook (every run — pick exactly ONE by task type):
  - Reference: `references/playbooks/feature.md`
  - Reference: `references/playbooks/bug-fix.md`
  - Reference: `references/playbooks/refactoring.md`
  - Reference: `references/playbooks/perf-issue.md`
  - Reference: `references/playbooks/prototype.md`
  - Reference: `references/playbooks/investigation.md`
- Template (every run): `../../_templates/build-report.md`

Do NOT load: other playbooks, `_shared/repo-scan/graph/GRAPH_REPORT.md` (query the graph instead), other stages' outputs, the whole repo, the whole `skills/` sources. Do NOT rebuild the graph or redraw diagrams; query `_shared/repo-scan/graph/graph.json` (`graphify def/outline/callers/importers/tests`) when you need structure.

## Process
1. **Gate check:** read `../02_plan/output/check.md`. First line must be `pass`; else stop and report.
2. **Pick one playbook** from the Inputs list by task type and follow it. Only that playbook.
3. **Isolate:** work on a branch or in a git worktree (`using-git-worktrees` when supported/desired); never edit `main` directly. Commit each verifiable unit separately; a bug fix lands its failing test/repro before the fix in history.
4. **For each ticket in blocked-by order** (load `implement`):
   - write the failing test or reproduction first; run it and watch it fail (`tdd`; for bugs `diagnosing-bugs`)
   - implement the minimal change that makes it pass (`principles: laziness-protocol`, `subtract-before-you-add`, `fix-root-causes`)
   - rerun the test, then the surrounding checks; refactor if needed with tests green
   - commit with a message naming the ticket and what changed
   - mark the ticket done in `output/build-report.md` as you go
5. **Test quality:** assert observable behavior, not implementation details (`test-behavior-not-implementation`). Do not weaken, skip, or delete an existing check to get green. New behavior gets positive and failure-path tests where the spec names them.
6. **Run the full stack checks** from `_shared/stack.md`: lint, typecheck, test, build, smoke (whatever exists; write `none` if a command does not exist). Capture exact commands and outputs.
7. **Prove on the real surface** per `_shared/verification.md`: use the generated `verify-<app>` skill (run its doctor first if anything looks off), or the documented equivalent; capture evidence and keep it next to the report. For perf work, validate numbers with `benchmark-checklist`. `guard-the-context-window`: route bulk exploration to subagents; keep summaries here.
8. **Write `output/build-report.md`** from the template: what changed per ticket, tests written first, commands/results, real-surface proof, deviations (update the spec if scope changed, with the user's knowledge for anything beyond the approved spec), principles applied.
9. **Write `output/check.md`** from `_templates/check.md`. First line `pass` only when: all stack commands pass, real-surface proof succeeded (or a documented, justified equivalent), every ticket has a commit, and the report is complete. Otherwise `fail: <why>` and stop.
10. **Auto-continue:** on `pass`, go straight to `../04_review/CONTEXT.md` without asking the user.

## Outputs
- code changes committed on the branch
- `output/build-report.md`
- `output/check.md`
- evidence artifacts named in the report

## Check
Machine checks: every command from `_shared/stack.md` exits 0, the `verify-<app>` flow (or documented equivalent) ran and its evidence is present, and `output/check.md` records commands, outputs, commit SHA and date. A failed or inconclusive real-surface proof is a `fail`, never a pass.
