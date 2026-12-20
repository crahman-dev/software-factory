# Playbook — Prototype

For a throwaway sketch that answers a design or behavior question cheaply. Prototype code is not shipped.

1. **State the question.** Write the one question the prototype must answer and the observation that would settle it (for example "which state model is easier to reason about", "does this layout hold at 320px").
2. **Timebox and isolate.** Build it in a scratch directory or clearly marked throwaway files (not on the production path). Load `prototype` for the branch (logic/state vs UI variants).
3. **Build the cheapest thing that answers it.** No tests, no error handling, no polish beyond what the question needs. If comparing variants, put them behind one switcher and capture screenshots or logs.
4. **Observe and record the answer.** Run it. Record which variant won and why in `output/build-report.md` and link the artifact. Delete or clearly archive the throwaway code before the run ends — do not merge prototype code.
5. **Follow-up.** If the answer unlocks real work, it becomes a new `01_define` request (with the prototype's finding as context, and an ADR if the decision is durable). This run stops at the answer; do not continue to `04_review` / `05_ship` with prototype code.
