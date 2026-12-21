# 01_define — Turn a request into an approved spec

One job: turn one request into an approved, testable spec, and capture any new domain terms or durable decisions it settles.

**Gate: HUMAN.** This stage never self-approves. A person must approve the spec.

## Inputs
- Working (this run): the user's request (feature, bug, refactor, or perf goal)
- Reference (every run): `../../_shared/constraints.md`
- Reference (every run): `../../_shared/glossary.md`
- Reference (every run): `../../_shared/definition-of-done.md`
- Reference (every run): `../../_shared/stack.md`
- Scan (from Gate 0, this run): `../../_shared/repo-scan/SCAN.md`
- Diagram (from Gate 0, this run): `../../_shared/repo-scan/diagrams/architecture.html`
- Diagram (from Gate 0, this run): `../../_shared/repo-scan/diagrams/key-flows.html`
- Template (every run): `../../_templates/spec.md`

Do NOT load: other stages' outputs, `_shared/repo-scan/graph/`, `_shared/principles/` (except when citing one), the vendored `skills/` sources, the whole repo. Do NOT rebuild the graph or redraw diagrams. For targeted questions query the existing graph: `graphify query "..."`, `graphify explain "Symbol"`, `graphify path "A" "B"`, `graphify def "symbol"` (add `--graph _shared/repo-scan/graph/graph.json` if running outside the repo scan dir).

## Process
1. **Gate 0 check:** if `../../_shared/repo-scan/check.md` is missing or its first line is not `pass`, stop and tell the user to run the Repo Scan Plan gate (`_shared/repo-scan/CONTEXT.md`) first.
2. If the request is missing or empty, stop and ask for it.
3. **Grill the request:** load the `grill-with-docs` skill and run it — interview the user one branch at a time until goal, scope, non-goals, edge cases and vocabulary are settled (use `grilling` for a bare interview). For a focused question about the code, dispatch the `scout` subagent (`../../agents/scout.md`) instead of reading many files. Update `../../_shared/glossary.md` as terms are agreed and add an ADR in `../../_shared/adr/` for each durable decision (`domain-modeling`).
4. **Write the spec:** load `to-spec` and fill `../../_templates/spec.md` into `output/spec.md` from what was agreed. No interview in this step; synthesize.
5. The spec must carry: problem, goal, non-goals, acceptance criteria that can pass or fail, affected areas (cite the scan / diagram / graph lookup), constraints and risks (`⚠ unverified` where not checked), verification approach (how the real surface will be proven).
6. Bug reports additionally need reproduction steps and expected vs actual. Refactors need "behavior unchanged" evidence. Perf work needs a baseline plan.
7. Keep the spec under two pages. Point at the scan; do not paste architecture.
8. Write `output/check.md`: first line `fail: awaiting human approval` (or leave the verdict line until the human decides). Never write `pass` for a human gate on your own.

## Outputs
- `output/spec.md`
- `output/check.md`
- updated `../../_shared/glossary.md` and `../../_shared/adr/` entries when decisions were made

## Check
**Human gate.** A person reads `output/spec.md` (and edits it in place if needed). When the person explicitly approves, write `pass` as the first line of `output/check.md`, fill `Checked by` with the person's name, date and commit, and continue to `../02_plan/CONTEXT.md`. If the person asks for changes, keep `fail: <what needs changing>`, edit the spec in place, and wait for approval again.
