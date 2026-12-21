# 04_review — Independent review against spec and standards

One job: an independent reviewer checks the change against the spec, the repo's standards, and the risk areas, with verified evidence.

**Gate: MACHINE, then HUMAN.** Machine review must be clean (no critical/high findings), then a person signs off.

## Inputs
- Working (this run): `../03_build/output/build-report.md`
- Working (this run): `../03_build/output/check.md`
- Working (this run): `../01_define/output/spec.md`
- Working (this run): `../02_plan/output/tickets.md`
- Reference (every run): `../../_shared/constraints.md`
- Reference (every run): `../../_shared/definition-of-done.md`
- Reference (every run): `../../_shared/verification.md`
- Reference (every run): `../../_shared/principles.md` (only the `04_review` rows)
- Scan (from Gate 0, this run): `../../_shared/repo-scan/SCAN.md`
- Diagram (from Gate 0, this run): `../../_shared/repo-scan/diagrams/dependency.html`
- Template (every run): `../../_templates/review.md`

Do NOT load: the builder's reasoning or session history, other stages' outputs, the whole repo, the whole graph report. Do NOT rebuild the graph or redraw diagrams. Use graph queries for impact: `graphify callers "name"`, `graphify importers "path"`, `graphify chain "A" "B"`.

## Process
1. **Gate check:** read `../03_build/output/check.md`. First line must be `pass`; else stop and report.
2. **Independence:** dispatch the `reviewer` subagent (`../../agents/reviewer.md`) in a fresh context; on Codex, spawn a subagent with the reviewer role or run the review in a separate session. Prefer a different model family for the reviewer when `setup/models.md` configures one. The builder never reviews its own diff as the sole reviewer.
3. **Review the range:** inspect `git diff <base>...HEAD` and the commits. Load:
   - `code-review` — two axes, **Standards** (repo conventions + smell baseline) and **Spec** (faithful implementation of `../01_define/output/spec.md`), as parallel subagents where supported
   - `security-and-hardening` — when the change touches input, auth, data storage, file upload, or external calls
   - `accessibility-engineering` — when UI changed
   - `performance-optimization` — when a hot path, query, or bundle changed; numbers vetted with `benchmark-checklist` and `principles/explain-the-number.md`
   - `doubt-driven-development` — for high-stakes or irreversible decisions in the change
   - `blast-radius` — when the diff looks small but could break something outside it
4. **Verify findings:** every finding needs `file:line` or command evidence; run the command/test that shows the problem. Drop anything you cannot substantiate. Severity: critical / high / medium / low.
5. **Write `output/review.md`** from the template: findings table, each axis reviewed, evidence checked, merge risk (one-way or two-way door, blast radius, rollback).
6. **Verdict:**
   - critical/high findings, missing acceptance criteria, or a standards violation → write `output/check.md` first line `fail: <summary>` and stop. The pipeline returns to `03_build` to fix, then this stage is rerun in a fresh review. Medium/low findings may be recorded as follow-ups if the human accepts them.
   - clean → write `output/check.md` first line `fail: awaiting human approval`, fill the review evidence, and stop for the **human gate**.
7. **Human gate:** a person reads `output/review.md` and the diff. Only after explicit human approval, replace the first line with `pass`, fill `Checked by` with the person's name, date and commit. Never self-approve; the agent may write `pass` only after the human says so in the conversation.

## Outputs
- `output/review.md`
- `output/check.md`

## Check
Machine: findings verified, verdict matches the findings, reviewer is independent from the builder. Human: a person approves `output/review.md` and signs `output/check.md` first line `pass`; then continue to `../05_ship/CONTEXT.md`.
