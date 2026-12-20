# Playbook — Investigation (read-only)

For a question about how the code works, why it is shaped this way, or what an impact would be. This playbook changes no code and writes no build output.

1. **Read the scan first.** `_shared/repo-scan/SCAN.md` answers most "how is this repo put together" questions. Do NOT rebuild the graph or redraw diagrams.
2. **Query the persisted graph instead of grepping:**
   - how does X connect to Y: `graphify path "X" "Y"` or `graphify query "question"`
   - what is X: `graphify explain "X"`
   - where is a symbol / what is in a file: `graphify def "name"`, `graphify outline "path"`
   - who depends on this: `graphify callers "name"`, `graphify importers "path"`
   - what does this exercise: `graphify tests "name"`
   Add `--graph _shared/repo-scan/graph/graph.json` if the command runs outside the scan dir.
3. **Verify in source.** For every claim, open the `file:line` the graph points to and confirm. Every edge is tagged `EXTRACTED` (read from source) or `INFERRED` (resolved by graphify) — do not present an inferred edge as fact without checking. Mark anything you could not verify as `⚠ unverified` with the probe that would settle it.
4. **Answer for the consumer.** State the answer first, then the flow/steps with `file:line` references, then what you did not verify. If a fix follows, start it as a new request through `01_define` — do not edit code from this playbook.
5. **No artifact required** unless the user asks for a written report; if they do, write it where they ask (for example `stages/02_plan/output/investigation.md`), not in a build stage output.
