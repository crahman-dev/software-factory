# Repo Scan Plan (Gate 0) — scan the repo once, reuse it forever

One job: the first time the factory is attached to a repo, build a persistent knowledge graph and readable diagrams, then write `SCAN.md` so every later agent understands the repo without rescanning.

This is a **gate**, not a pipeline stage: while `check.md` is missing or its first line is not `pass`, the only legal action is running this plan. `01_define` cannot start until it passes.

## When to run

- First time the factory is copied into a repo or project.
- When the user explicitly asks to refresh the repo scan.
- Never on routine tasks, see **Refresh rule** below.

## Inputs

- Working (this run): target repo root — tracked code, schemas, configs, docs (graphify honors `.gitignore`, `.graphifyignore`, `.graphifyrc`).
- Reference (every run): `../../skills/diagram-design/SKILL.md`
- Reference (every run): `../../skills/diagram-design/references/style-guide.md`
- Template (every run): `../../_templates/SCAN.md`
- Template (every run): `../../_templates/check.md`
- Reference (every run): `../../setup/questionnaire.md` (only answers already filled)

Do NOT load: the whole repo, `node_modules/`, build output, secrets, prior runs, other stages' outputs. Read metadata first, then let the graph do the reading.

## Process

1. **Quick metadata read** — README, manifests and scripts (for example `package.json`, `pyproject.toml`), `.env.example`, top-level tree, existing docs. Do not crawl the code yet.
2. **Make sure tools are present** (setup, idempotent):
   - `uv tool install graphifyy` (needs Python 3.11.5–3.14, which `uv` manages) and register the skill per agent in this repo: `graphify install --platform opencode --project`, `graphify install --platform codex --project`, `graphify install --project` (Claude Code), or `graphify install --platform agents --project` for `.agents/skills`.
   - Diagram skill is vendored at `skills/diagram-design/`; run `node _tools/sync-skills.mjs` so agents can discover it.
3. **Build the graph once** into `_shared/repo-scan/graph/`:
   - Fully local, no API key: `graphify extract . --code-only`
   - Full pass that also covers docs (and PDFs/images when configured): use the graphify skill in your agent (`/graphify .` or `$graphify .`) or `graphify extract .` with a configured backend.
   - Point output at `_shared/repo-scan/graph/` (set `GRAPHIFY_OUT` or run then move the default `graphify-out/` there; confirm the flag with `graphify extract --help`).
   - Optional: add `--wiki` for a markdown wiki at `graph/wiki/index.md`.
   - Expected files: `graph/graph.json`, `graph/graph.html`, `graph/GRAPH_REPORT.md` (+ optional `graph/wiki/`, `graph/cache/`).
4. **Read `GRAPH_REPORT.md`** — god nodes (most connected), subsystems/communities, surprising connections, suggested questions. Note which edges are `EXTRACTED` vs `INFERRED`.
5. **Draw the understanding diagrams once** with the `diagram-design` skill (read its `SKILL.md` first; it requires you to state type, pattern, size and planned cuts before drawing). Each output is one self-contained HTML+SVG file in `_shared/repo-scan/diagrams/`:
   - `architecture.html` — type `architecture` or `high-level`: components, boundaries, external services.
   - `data-model.html` — type `er` or `db-schema`: entities and relations (for example from `prisma/schema.prisma` or SQL migrations). Skip with a written reason if the repo has no data model.
   - `key-flows.html` — type `sequence`: 1–2 critical user flows traced with `graphify path` / `graphify chain` / `graphify explain`.
   - `dependency.html` — type `dependency`: subsystem / module dependencies from communities.
   - Only draw a diagram if a reader learns more from it than from a paragraph; record any cut in `check.md`.
   - Validate each file:
     - `python skills/diagram-design/scripts/self_check.py _shared/repo-scan/diagrams/<name>.html`
     - `python skills/diagram-design/scripts/verify_geometry.py _shared/repo-scan/diagrams/<name>.html`
     Both must report OK / 0 findings.
6. **Write `SCAN.md`** from `_templates/SCAN.md` — the one entry file later agents read:
   - metadata: scanned commit SHA, date, graphify version
   - stack and commands
   - entry points and key modules (link to graph/wiki, do not paste `GRAPH_REPORT.md`)
   - critical flows and file:line evidence
   - diagram index (what each diagram shows, and when to open it)
   - graph query cheatsheet (`graphify query`, `path`, `explain`, `def`, `callers`, `callees`, `chain`, `importers`, `tests`, `outline`)
   - refresh instructions
   Keep it under ~2 pages; it routes, it does not carry the content.
7. **Write `check.md`** from `_templates/check.md`; first line `pass` only when:
   - `SCAN.md` exists and is complete,
   - `graph/graph.json`, `graph/graph.html`, `graph/GRAPH_REPORT.md` exist,
   - every diagram passes `self_check.py` and `verify_geometry.py` (or was cut with a reason),
   - evidence lists the scanned commit, date, graphify version, node/edge counts and files.
   Otherwise first line `fail: <why>`.
8. **Validate links:** `python -I _tools/links.py`.

## Outputs

- `SCAN.md` — entry doc every later task reads first.
- `check.md` — gate verdict and evidence.
- `graph/` — `graph.json`, `graph.html`, `GRAPH_REPORT.md`, optional `wiki/`, `cache/`.
- `diagrams/` — `architecture.html`, `data-model.html`, `key-flows.html`, `dependency.html` as applicable.

## Refresh rule

| Situation | Action |
|---|---|
| Normal task or question | Read `SCAN.md` → query `graph/graph.json` → open the relevant diagram. **No scan.** |
| Code changed since the scan | Keep using the scan. Incremental update only if needed: `graphify update .` (only changed files via SHA256 cache; code AST is local). Update `check.md` commit/date. |
| Want the graph kept current automatically | Optional: `graphify hook install` (rebuild on commit) or `graphify watch .` |
| Architecture, data model or a flow named in a diagram changed | Redraw only the affected diagram with `diagram-design`, re-run both checks, update `check.md`. |
| Major restructure, or the user says "refresh repo scan" | Run this plan again from step 1. |
| `graphify` query fails or graph is missing/corrupt | Rebuild graph only (`graphify extract . --code-only` or `--update`); do not redraw diagrams. |

## Check

Machine checks from step 7 plus one human/agent spot check: open `SCAN.md` cold and confirm it answers where am I, how do I run it, what are the main parts, where do I go next — in at most three reads. Edit outputs in place; when everything passes, the first line of `check.md` is `pass` and `01_define` may start.
