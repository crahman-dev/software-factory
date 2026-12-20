#!/usr/bin/env python3
"""Machine check for 02_plan: validate tickets.md against spec.md.

Usage (from the repo root):
    python -I _tools/check_plan.py [ROOT]

Checks:
  - stages/01_define/output/spec.md exists and declares acceptance criteria as `- [ ] ACn — ...`
  - stages/02_plan/output/tickets.md has at least one `## Ticket Tn` section
  - every ticket has Covers, Blocked by, Scope, Verify step, Done when with a value
  - every acceptance criterion is covered by at least one ticket
  - every Blocked by reference names an existing ticket; no blocking cycle

Standard library only. Exit 0 when valid, 1 otherwise.
"""
import re
import sys
from pathlib import Path

TICKET = re.compile(r"^##\s+Ticket\s+(T\d+)\b.*$", re.M)
AC = re.compile(r"^\s*-\s*\[[ xX]\]\s*(AC\d+)\b", re.M)
FIELD = re.compile(r"^\s*-\s*\*\*(Covers|Blocked by|Scope|Verify step|Done when):\*\*\s*(.*)$", re.M)
TID = re.compile(r"\bT\d+\b")


def main():
    root = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent
    spec_path = root / "stages" / "01_define" / "output" / "spec.md"
    tickets_path = root / "stages" / "02_plan" / "output" / "tickets.md"
    errors = []

    if not spec_path.exists():
        errors.append(f"missing {spec_path.relative_to(root).as_posix()}")
    if not tickets_path.exists():
        errors.append(f"missing {tickets_path.relative_to(root).as_posix()}")
    if errors:
        for e in errors:
            print(f"ERROR: {e}")
        return 1

    spec = spec_path.read_text(encoding="utf-8-sig", errors="replace")
    tickets = tickets_path.read_text(encoding="utf-8-sig", errors="replace")

    acs = sorted(set(AC.findall(spec)), key=lambda x: int(x[2:]))
    if not acs:
        errors.append("spec.md has no acceptance criteria lines like `- [ ] AC1 — ...`")

    heads = list(TICKET.finditer(tickets))
    if not heads:
        errors.append("tickets.md has no `## Ticket Tn — ...` sections")
    ticket_fields = {}
    for i, m in enumerate(heads):
        tid = m.group(1)
        start = m.end()
        end = heads[i + 1].start() if i + 1 < len(heads) else len(tickets)
        body = tickets[start:end]
        fields = {}
        for fm in FIELD.finditer(body):
            fields[fm.group(1)] = fm.group(2).strip()
        ticket_fields[tid] = fields
        for required in ("Covers", "Blocked by", "Scope", "Verify step", "Done when"):
            if required not in fields:
                errors.append(f"{tid}: missing field **{required}:**")
            elif not fields[required]:
                errors.append(f"{tid}: field **{required}:** is empty")
        covers = fields.get("Covers", "")
        if covers and not TID.search(covers) and not re.search(r"\bAC\d+\b", covers):
            errors.append(f"{tid}: Covers must name acceptance criteria (e.g. AC1)")

    # coverage
    covered = set()
    for tid, fields in ticket_fields.items():
        for ac in re.findall(r"\bAC\d+\b", fields.get("Covers", "")):
            covered.add(ac)
            if ac not in acs:
                errors.append(f"{tid}: Covers references unknown criterion {ac}")
    for ac in acs:
        if ac not in covered:
            errors.append(f"{ac}: not covered by any ticket (add it to a ticket's Covers field)")

    # blocked-by references and cycles
    graph = {tid: set(TID.findall(fields.get("Blocked by", ""))) for tid, fields in ticket_fields.items()}
    for tid, deps in graph.items():
        for d in deps:
            if d not in ticket_fields:
                errors.append(f"{tid}: Blocked by references unknown ticket {d}")
            if d == tid:
                errors.append(f"{tid}: blocked by itself")
    state = {}

    def visit(node, stack):
        if state.get(node) == 2:
            return
        if state.get(node) == 1:
            cycle = " -> ".join(stack + [node])
            errors.append(f"blocking cycle: {cycle}")
            return
        state[node] = 1
        for d in graph.get(node, ()):
            if d in ticket_fields:
                visit(d, stack + [node])
        state[node] = 2

    for tid in graph:
        visit(tid, [])

    if errors:
        for e in errors:
            print(f"ERROR: {e}")
        print(f"FAIL — {len(errors)} problem(s) in tickets.md")
        return 1
    print(
        f"PASS — {len(acs)} acceptance criteria covered by {len(ticket_fields)} ticket(s): "
        + ", ".join(sorted(ticket_fields, key=lambda t: int(t[1:])))
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
