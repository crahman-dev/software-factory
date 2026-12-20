# Repo Scan — {{PROJECT_NAME}}

- **Scanned commit:** `{{SHA}}`
- **Scanned at:** `{{YYYY-MM-DD}}`
- **Graphify version:** `{{VERSION}}`
- **Graph:** `graph/graph.json` · `graph/graph.html` · `graph/GRAPH_REPORT.md` · optional `graph/wiki/index.md`
- **Diagrams:** `diagrams/architecture.html` · `diagrams/data-model.html` · `diagrams/key-flows.html` · `diagrams/dependency.html`

> Agents: read this file before working in this repo. Do NOT rebuild the graph or redraw diagrams for routine work — see `CONTEXT.md` for the refresh rule.

## What this project is

{{One paragraph: what it does, who uses it, what leaves it. Link README / docs.}}

## Stack and commands

| Purpose | Command |
|---|---|
| Install | `{{...}}` |
| Dev | `{{...}}` |
| Lint | `{{...}}` |
| Typecheck | `{{...}}` |
| Test | `{{...}}` |
| Build | `{{...}}` |
| Smoke | `{{...}}` |

Details live in `../stack.md`.

## How it is put together

- **Entry points:** `{{path}}` — {{what starts here}}
- **Key subsystems:** {{list from GRAPH_REPORT communities/god nodes, 3–6 items, with links to graph/wiki}}
- **External services / storage:** {{DB, queues, third parties}}
- **Notable decisions:** {{link ADRs or in-code NOTES}}

## Critical flows

1. **{{Flow name}}** — {{steps}} (`file:line` evidence; open `diagrams/key-flows.html`)
2. **{{Flow name}}** — ...

## Diagrams

| Diagram | Shows | Open when |
|---|---|---|
| `diagrams/architecture.html` | components, boundaries, external services | orienting, planning a cross-cutting change |
| `diagrams/data-model.html` | entities and relations | touching schema, migrations, queries |
| `diagrams/key-flows.html` | 1–2 critical user flows | tracing behavior, writing tests |
| `diagrams/dependency.html` | subsystem dependencies | estimating impact, refactors |

## Query the graph instead of grepping

```bash
graphify query "how does <x> connect to <y>?"
graphify path "A" "B"
graphify explain "Symbol"
graphify def "name"            # terse file:line lookup
graphify callers "name"
graphify callees "name"
graphify chain "A" "B"
graphify importers "file-or-module"
graphify tests "name"
graphify outline "path/to/file"
```

Graph queries read `graph/graph.json`; pass `--graph _shared/repo-scan/graph/graph.json` if running from another directory.

## Gaps and unknowns

- {{Things the scan could not establish — mark `⚠ unverified`, with the probe that would settle each.}}

## Refresh

- Incremental: `graphify update .` (changed files only); update the scanned commit and date here and in `check.md`.
- Affected diagram changed: redraw only that diagram with `diagram-design`, re-run `self_check.py` and `verify_geometry.py`.
- Full re-scan: run `_shared/repo-scan/CONTEXT.md` again.
