# Playbook — Feature

For a change that adds or alters observable behavior. Read this and only this playbook in `03_build`.

1. **Confirm the slice.** Re-read the current ticket in `../02_plan/output/tickets.md`: acceptance criteria it covers, `Verify step`, `Done when`.
2. **Locate the seam through the scan.** Query the existing graph instead of crawling: `graphify outline "path"`, `graphify def "name"`, `graphify importers "path"`, `graphify callers "name"`. Open `diagrams/architecture.html` or `diagrams/key-flows.html` only if the change crosses a component or flow.
3. **Failing test first.** Add a test at the public interface (or the closest existing test seam) that asserts the ticket's observable behavior. Run it and watch it fail for the right reason. Commit it with the implementation or before it, per repo convention.
4. **Implement the smallest change.** Follow the nearest existing pattern and the glossary's names. Apply `laziness-protocol`, `subtract-before-you-add`, `foundational-thinking`, `boundary-discipline`, `type-system-discipline` when they change a decision; name the principle and the decision in the report.
5. **Green loop.** Run the ticket's verify step, then lint, typecheck and the relevant tests. Refactor with tests green. Commit one verifiable unit at a time (`sequence-verifiable-units`).
6. **Next ticket.** Work in `blocked-by` order. Keep scope inside the approved spec; if the scope must change, update the spec with the user before expanding.
7. **Real-surface proof.** Drive the feature with the generated `verify-<app>` skill (or documented equivalent) and capture the evidence named in `_shared/verification.md`. "Build passed" is not proof.
8. **Report.** Fill `output/build-report.md` as you go; write `output/check.md` only after the full stack checks and proof pass.
