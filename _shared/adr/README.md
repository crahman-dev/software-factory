# Architecture Decision Records (ADRs)

One file per lasting decision: `NNNN-short-title.md` (for example `0001-use-postgres-for-bookings.md`).

Write an ADR only when all three exist:

1. A decision that is hard or expensive to reverse.
2. A real alternative that a reasonable engineer might choose instead.
3. A consequence someone will need to live with.

Template:

```markdown
# NNNN — <decision title>

- Status: proposed | accepted | superseded by NNNN
- Date: YYYY-MM-DD
- Owners:

## Context
What forces are at play? Link the spec or issue.

## Decision
What we chose.

## Alternatives considered
What else was on the table and why not.

## Consequences
What becomes easier, what becomes harder, and what we must remember.
```

Where ADRs get written: `01_define` and `02_plan` (and occasionally `03_build` when implementation reveals a decision). `01_define/output/spec.md` links to any ADR it relies on.
