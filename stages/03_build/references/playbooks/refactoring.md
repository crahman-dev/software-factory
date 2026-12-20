# Playbook — Refactoring

For a behavior-preserving change to structure or shape.

1. **Pin current behavior.** Before touching code, ensure existing tests cover the behavior you will move (characterization tests if coverage is thin). Run them and record the result. If tests fail before you start, say so.
2. **Map the seams.** Use `graphify callers "name"`, `graphify importers "path"`, `graphify outline "path"` and `diagrams/dependency.html` to see who depends on what. Load `codebase-design` when choosing the new module shape (deep modules, clean seams).
3. **One structural move at a time.** Small, mechanical commits: move/rename/extract/inline, running the relevant tests after each. No behavior change mixed in — if you find a bug, record it for a separate bug-fix request.
4. **Migrate callers, then delete the old API.** Do not leave compatibility wrappers or dead code for an internal refactor. Do not add a second way to do the same thing.
5. **Apply principles where they bite:** `subtract-before-you-add`, `laziness-protocol`, `make-operations-idempotent` (for scripts), `sequence-verifiable-units` (commit order).
6. **Prove behavior unchanged.** Existing tests pass unchanged; if a test had to change, explain why and show why behavior is still the same. Run the full stack checks and, for user-visible paths, the relevant `verify-<app>` flow.
7. **Report.** In `output/build-report.md`: before/after shape, files moved, callers migrated, tests unchanged, any deliberately skipped cleanup.
