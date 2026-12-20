# Definition of done — the standing bar every change clears

Every ticket inherits this bar; a ticket adds its own acceptance criteria on top. Derived from Addy Osmani's `references/definition-of-done.md` checklist and adapted for this factory.

## Every change

- [ ] The approved spec's acceptance criteria are met, with evidence in `stages/03_build/output/build-report.md`.
- [ ] Tests were written first (or the failing repro existed before the fix) and pass. New behavior has a positive test and, where relevant, a failure-path test.
- [ ] Existing checks pass: lint, typecheck, tests, build, smoke (from `_shared/stack.md`). No check was weakened or skipped.
- [ ] The real surface was exercised: `verify-<app>` flow evidence or the documented equivalent (see `_shared/verification.md`).
- [ ] No secrets, debug leftovers, or commented-out code in the diff.
- [ ] Public interfaces, data shape, and docs changed only as the spec says; ADR written for any lasting decision (`_shared/adr/`).
- [ ] The diff is small enough to review and each commit tells one step of the story (`principles/sequence-verifiable-units.md`).
- [ ] `04_review` produced no unresolved critical or high findings, and a person signed off.
- [ ] PR body carries before/after evidence and the merge-risk note (one-way or two-way door).

## Bug fixes (extra)

- [ ] Reproduction steps exist in the spec.
- [ ] The failing test or repro is committed before the fix in history.
- [ ] The original reproduction now passes on the same surface.

## Refactors (extra)

- [ ] Behavior is unchanged: existing tests pass unchanged; any test change is explained.
- [ ] Callers migrated and old APIs deleted in the same change where safe (`principles/subtract-before-you-add.md`).
