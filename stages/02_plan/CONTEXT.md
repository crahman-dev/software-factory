# 02_plan — Break the spec into verifiable tickets

One job: turn the approved spec into small, ordered, verifiable tickets that cover every acceptance criterion.

**Gate: MACHINE.** `pass` auto-continues to `03_build`; `fail` stops the pipeline here.

## Inputs
- Working (this run): `../01_define/output/spec.md`
- Working (this run): `../01_define/output/check.md`
- Reference (every run): `../../_shared/constraints.md`
- Reference (every run): `../../_shared/definition-of-done.md`
- Reference (every run): `../../_shared/tracker.md`
- Reference (every run): `../../_shared/principles.md` (only `foundational-thinking`, `boundary-discipline`, `type-system-discipline`)
- Scan (from Gate 0, this run): `../../_shared/repo-scan/SCAN.md`
- Diagram (from Gate 0, this run): `../../_shared/repo-scan/diagrams/dependency.html`
- Template (every run): `../../_templates/ticket.md`

Do NOT load: the whole graph report, other stages' outputs, the whole repo, all principle files. Do NOT rebuild the graph or redraw diagrams. Query the existing graph for impact: `graphify callers "name"`, `graphify importers "path"`, `graphify outline "path"` (add `--graph _shared/repo-scan/graph/graph.json` outside the scan dir).

## Process
1. **Gate check:** read `../01_define/output/check.md`. Its first line must be `pass`. If not, stop and report the gate that has not passed.
2. **Understand impact from the scan:** read `SCAN.md`, open `diagrams/dependency.html`, and run targeted graph queries for the areas named in the spec. Do not crawl files the graph can answer. For a file-level question the graph cannot answer, dispatch the `scout` subagent (`../../agents/scout.md`).
3. **Cut tickets:** load `to-tickets` (and `planning-and-task-breakdown`). For work larger than one session, use `wayfinder`; when interfaces, types or module seams need designing, use `codebase-design`. Write `output/tickets.md` from `../../_templates/ticket.md`:
   - one vertical slice per ticket, small enough to verify on its own
   - every ticket: `Covers:` acceptance criteria, `Blocked by:`, `Scope:`, `Verify step:` (an exact command, test, or `verify-<app>` flow), `Done when:` (observable result)
   - order tickets so each step ends in a verifiable state (`principles: sequence-verifiable-units`)
   - include a coverage table mapping every spec AC to at least one ticket
4. Apply `foundational-thinking` (core types/data structures first), `boundary-discipline` (validate at boundaries), `type-system-discipline` (illegal states unrepresentable) where they change the split. Name the principle and the decision in `output/check.md`.
5. **Machine check:** run `python -I _tools/check_plan.py`. It verifies tickets exist, every ticket has all fields, every spec acceptance criterion is covered, and no blocking cycle exists.
6. Write `output/check.md` from `_templates/check.md`: first line `pass` only if the script exits 0 and the tickets are genuinely verifiable; otherwise `fail: <why>`.
7. **Auto-continue:** on `pass`, go straight to `../03_build/CONTEXT.md` without asking the user.

## Outputs
- `output/tickets.md`
- `output/check.md`

## Check
Machine: `python -I _tools/check_plan.py` exits 0 and the check template is filled (commands, date, commit, principles applied). A person may still edit `tickets.md` in place at any time; the next stage reads whatever is there.
