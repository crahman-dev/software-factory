# Playbook — Bug fix

For a defect in existing behavior. Evidence first, fix second.

1. **Reproduce.** From the spec/ticket, reproduce the defect on the surface where it occurs (command, test, UI flow, API call). Capture the exact command/input and the wrong output. If you cannot reproduce, stop and report what you tried — do not guess a fix.
2. **Diagnose the cause.** Load `diagnosing-bugs` and follow its loop: build a feedback loop that goes red on this bug, minimise the case, form hypotheses, instrument, find the first place the system went wrong (`fix-root-causes`). Use the graph to find callers/importers: `graphify callers "name"`, `graphify importers "path"`, `graphify chain "A" "B"`.
3. **Failing test before fix.** Turn the reproduction into a test that fails for the right reason. Commit it before the fix so history shows red then green.
4. **Minimal fix.** Change the cause, not the symptom. Do not add a guard for a state that should never exist; make the illegal state unrepresentable where practical (`type-system-discipline`). Do not weaken existing tests.
5. **Verify on the same surface.** Rerun the original reproduction exactly as first captured, then the full stack checks (`_shared/stack.md`). For a UI/logic defect, use the `verify-<app>` flow and keep the evidence. An inconclusive rerun is not a pass.
6. **Regression guard.** Keep the regression test. If the same class of bug has happened before, note it for `05_ship` retro → `correct`.
7. **Report.** In `output/build-report.md`: reproduction, root cause, failing-then-passing evidence, commit order.
