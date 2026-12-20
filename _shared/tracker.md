# Tracker — where work items live

Filled once by running `setup-matt-pocock-skills` (or by hand). All skills that create or move tickets follow this file.

- **Issue tracker:** `{{GitHub Issues | GitLab Issues | local markdown | other}}`
- **Config / templates:** `{{docs/agents/issue-tracker.md | .scratch/ | other}}`
- **Triage labels:** `{{docs/agents/triage-labels.md | labels here}}`
- **Domain docs layout:** `{{GLOSSARY.md + docs/adr/ | docs/agents/domain.md}}`
- **Ticket home for this factory:** `stages/02_plan/output/tickets.md` (local artifact) plus `{{tracker location when the user asks to publish}}`.

## Rules

- A ticket is one vertical slice with acceptance criteria, blocking edges, and a verify step (see `_templates/ticket.md`).
- Specs and tickets live where the tracker says; the factory's stage `output/` remains the audit trail for the run.
- Never create duplicate tickets for the same spec item.
