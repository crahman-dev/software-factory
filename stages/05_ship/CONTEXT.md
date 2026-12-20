# 05_ship — Open a PR with evidence, then retro and harden

One job: turn the approved change into a reviewable PR with proof, then capture lessons and harden the factory so the same friction does not repeat.

**Gate: MACHINE.** `pass` means the run is done.

## Inputs
- Working (this run): `../04_review/output/review.md`
- Working (this run): `../04_review/output/check.md`
- Working (this run): `../03_build/output/build-report.md`
- Working (this run): `../01_define/output/spec.md`
- Reference (every run): `../../_shared/definition-of-done.md`
- Reference (every run): `../../_shared/stack.md`
- Reference (every run): `../../_shared/verification.md`
- Reference (every run): `../../_shared/constraints.md`
- Reference (every run): `../../_shared/principles.md` (only the `05_ship` rows)
- Template (every run): `../../_templates/pr.md`
- Template (every run): `../../_templates/retro.md`

Do NOT load: the whole repo, the whole graph report, all skill sources. Do NOT rebuild the graph or redraw diagrams unless the retro determines the change altered one of them.

## Process
1. **Gate check:** read `../04_review/output/check.md`. First line must be `pass` (human approved); else stop and report.
2. **Prepare the PR:** load `pr` and write `output/pr.md` from the template: smallest visual summary, before/after evidence from the build report, checks list, merge risk (door, blast radius, rollback). Confirm the diff contains only intended files (`git status`, `git diff --stat`).
3. **Final verification:** if any commit landed after the build checks, rerun the `_shared/stack.md` checks (or confirm CI is green on the pushed head). Red → write `check.md` first line `fail: <which check>` and return to `03_build`.
4. **Publish (when asked or when tracker says so):** push the branch and open a PR with `gh pr create --title "<conventional title>" --body-file stages/05_ship/output/pr.md` (or the tracker's equivalent). If the user did not ask to publish, leave the branch and `pr.md` ready and say so.
5. **Retro and harden:** load `retro` and fill `output/retro.md`. For repeated mistakes or friction, apply `correct`: fix at the highest enforceable level — architecture → types → lint/CI check (error names the fix) → test → docs last — prove the new check fails on a real past mistake, and update the rule → enforcement table in `../../_shared/constraints.md`.
6. **Keep proof and scan honest:** if the feature map drifted, run `maintain-verification-skill`. If the change altered the architecture, data model, a key flow, or dependencies shown in `_shared/repo-scan/diagrams/`, redraw only that diagram with `diagram-design`, re-run `self_check.py` and `verify_geometry.py`, and update `check.md` and `SCAN.md` metadata. Otherwise write `none` in the retro.
7. **Write `output/check.md`** from `_templates/check.md`: `pass` only when `pr.md` is complete, final checks are green, retro is done and any hardening is committed; otherwise `fail: <why>`.
8. Report the result to the user: branch/PR link, evidence summary, any follow-ups.

## Outputs
- `output/pr.md`
- `output/retro.md`
- `output/check.md`
- optional PR on the git host, hardening commits in `_shared/`, `_tools/`, or diagram refresh

## Check
Machine: PR body complete, checks green on the final head, retro file filled, scan refresh recorded (or `none`), hardening changes proven. `output/check.md` first line `pass` closes the run.
