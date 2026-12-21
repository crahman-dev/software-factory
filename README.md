# Software Factory

A folder-driven **software factory** built on **Interpretable Context Methodology (ICM)**. Folders are the workflow; markdown files are the contracts; one agent reads the right files at the right moment. There is no orchestration framework, no hidden runtime state — every routing decision and gate is a file you can read and edit.

**See it live:** open [`docs/factory-map.html`](docs/factory-map.html) in a browser — an interactive map of the pipeline, folder layers, skills &amp; subagents, and run steps (no server, works offline).

```text
Gate 0 repo-scan ──▶ 01_define ──▶ 02_plan ──▶ 03_build ──▶ 04_review ──▶ 05_ship
 (once per repo)      HUMAN gate   machine     machine      machine +      machine
                     (spec)         check       checks       HUMAN gate     check
                                    │            │            (sign-off)     (PR + retro)
                                    └─ auto ─────┘
                                       continue on check.md = pass
```

> **Interactive map:** open [docs/factory-map.html](docs/factory-map.html) in a browser — clickable stages with their contracts, folder layers, the skill/agent sync map, and the run steps. Self-contained (no network needed); works in light and dark mode.

## What you get

- **Gate 0 — Repo Scan Plan.** On first contact with a repo, the agent runs [graphify](https://github.com/Graphify-Labs/graphify) once to build a queryable knowledge graph, draws architecture / data-model / key-flows / dependency diagrams with [diagram-design](https://github.com/cathrynlavery/diagram-design), and writes `SCAN.md`. Later tasks read the scan and query the persisted graph — **no rescans**.
- **Five stages with contracts.** Each stage folder has a `CONTEXT.md` with exact inputs, process, outputs and a check. `check.md` is the verdict: first line `pass` or `fail: <why>`.
- **Human gates only where they matter.** You approve the spec (`01_define`) and the review (`04_review`). `02_plan`, `03_build` and `05_ship` auto-continue when a machine check passes.
- **Curated, pinned skills.** 36 skills + 15 principles vendored with attribution, mapped to stages — no duplicate TDD/review packs, no unbounded skill pile.
- **Project skills of your own.** `project-skills/<name>/SKILL.md` holds skills for this repo alone — React component conventions, API patterns, domain rules. Copy `_templates/SKILL.md`, run the same sync command; a project skill with the same name overrides a vendored one. See [project-skills/README.md](project-skills/README.md).
- **Two read-only subagents.** `agents/reviewer.md` is the independent `04_review` reviewer; `agents/scout.md` answers focused codebase questions without filling the main context. The same sync command mirrors them into the OpenCode, Claude Code and Codex agent folders.
- **Evidence-based "done".** Tests prove the test; the real surface proves the product. A generated `verify-<app>` skill drives the app like a user and captures proof.
- **Self-hardening.** `05_ship` retro runs `correct`: a repeated mistake becomes an architecture fix, type, lint/CI check or test — docs last.

## Quick start

### Option A — use this repo as a GitHub template (recommended)

```bash
# create your project from this template (or click "Use this template" on GitHub)
gh repo create my-project --template crahman-dev/software-factory --private --clone
cd my-project
```

If you already have a repo, copy this repository's contents into its root instead (so `AGENTS.md`, `CONTEXT.md`, `stages/`, `_shared/` live at the repo root), or keep it in a subfolder and run the sync script with `--at <repo-root>`.

### Option B — work on the template itself

```bash
git clone https://github.com/crahman-dev/software-factory.git
cd software-factory
```

### Then, once per project

```bash
# 1. Make skills and subagents discoverable (links/copies into .agents/skills, .claude/skills, .opencode/agents, .claude/agents, .codex/)
node _tools/sync-skills.mjs

# 2. Prerequisites for Gate 0 (Python 3.11.5–3.14 + uv; Node for the sync script)
uv tool install graphifyy
graphify install --platform opencode --project     # also: --platform codex --project ; graphify install --project (Claude Code)

# 3. Validate the workspace
python -I _tools/links.py
```

Then in your agent (OpenCode, Claude Code, or Codex):

```text
Run the Repo Scan Plan gate.
```

The agent follows `_shared/repo-scan/CONTEXT.md`, builds the graph + diagrams, writes `SCAN.md` and `check.md`. When its first line is `pass`, start real work:

```text
Run the software factory: <your feature / bug / refactor / perf goal>
```

Fill `setup/questionnaire.md` (or run `setup-matt-pocock-skills`) once so `_shared/stack.md`, `constraints.md`, `tracker.md` match your project. Full command walkthrough: [docs/runbook.md](docs/runbook.md).

## The pipeline

| Step | Folder | One job | Gate |
|---|---|---|---|
| Gate 0 | `_shared/repo-scan/` | Scan the repo once: graph, diagrams, `SCAN.md` | Machine check; must pass before `01_define` |
| `01_define` | `stages/01_define/` | Turn a request into an approved spec | **Human** |
| `02_plan` | `stages/02_plan/` | Break the spec into verifiable tickets | Machine (`check_plan.py`) → auto-continue |
| `03_build` | `stages/03_build/` | Implement test-first and prove it on the real surface | Machine checks → auto-continue |
| `04_review` | `stages/04_review/` | Independent review against spec, standards, risk areas | Machine clean, then **Human** sign-off |
| `05_ship` | `stages/05_ship/` | PR with before/after evidence, retro and hardening | Machine |

Rules live in [AGENTS.md](AGENTS.md) and [CONTEXT.md](CONTEXT.md):

- Nothing moves on until the last stage's check passes.
- Load only what the contract lists under Inputs; respect its `Do NOT load`.
- One home per fact; link, don't copy.
- Status is whatever exists on disk (`python -I _tools/status.py`).

## Repo Scan Plan (Gate 0)

`_shared/repo-scan/` is a **gate, not a stage**: the session refuses to start `01_define` until `check.md` says `pass`.

| Output | What it is |
|---|---|
| `SCAN.md` | The entry doc agents read first: stack, commands, entry points, key modules, critical flows, diagram index, graph query cheatsheet |
| `graph/graph.json` | Persistent graph — query it instead of grepping (`graphify query/path/explain/def/callers/importers/outline`) |
| `graph/graph.html` | Interactive graph to open in a browser |
| `graph/GRAPH_REPORT.md` | Hubs, subsystems, surprising connections |
| `diagrams/*.html` | Self-contained editorial HTML+SVG diagrams (architecture, data model, key flows, dependency) |

Refresh rule (full table in `_shared/repo-scan/CONTEXT.md`):

| Situation | Action |
|---|---|
| Normal task | Read `SCAN.md` → query graph → open diagram. **No scan.** |
| Code changed | Keep using the scan. Incremental `graphify update .` only when needed (changed files only). Optional `graphify hook install` to rebuild on commit. |
| A diagram's subject changed | Redraw only that diagram, re-run its checks, update `check.md` |
| Major restructure or you ask | Full Repo Scan Plan re-run |

## Folder map

```text
software-factory/
├─ AGENTS.md                     # Layer 0: identity, map, routing, rules (<60 lines)
├─ CLAUDE.md                     # one-line @AGENTS.md pointer
├─ CONTEXT.md                    # Layer 1: pipeline, task routing, shared resources
├─ README.md · LICENSE · THIRD_PARTY_NOTICES.md · skills-lock.json
├─ setup/
│  ├─ questionnaire.md           # one-time config → written into _shared/
│  └─ models.md                  # optional role → model map
├─ _shared/                      # factory (stable every run)
│  ├─ constraints.md             # quality bar that never bends
│  ├─ glossary.md                # domain language
│  ├─ definition-of-done.md      # standing bar every change clears
│  ├─ stack.md                   # project commands
│  ├─ tracker.md                 # where tickets live
│  ├─ verification.md            # proof rules + verify-<app>
│  ├─ principles.md              # index of 15 principles
│  ├─ principles/*.md            # full principle files
│  ├─ adr/                       # architecture decision records
│  └─ repo-scan/                 # Gate 0: CONTEXT.md + generated SCAN.md, check.md, graph/, diagrams/
├─ _templates/                   # blank starters (spec, ticket, check, build-report, review, pr, retro, SCAN)
├─ _tools/
│  ├─ links.py                   # check every link and contract input path resolves
│  ├─ status.py                  # status from disk
│  ├─ check_plan.py              # machine check for 02_plan tickets
│  └─ sync-skills.mjs             # mirror skills/ + project-skills/ + agents/ into platform agent folders
├─ skills/                       # 36 curated vendored skills (see docs/skills.md)
├─ project-skills/               # your own project-specific skills (see project-skills/README.md)
├─ agents/                       # subagent definitions: reviewer.md, scout.md (see agents/README.md)
├─ docs/
│  ├─ how-it-works.md            # method, layers, gates, design decisions
│  ├─ runbook.md                 # commands and prompts step by step
│  ├─ skills.md                  # every skill, source, stage, why
│  ├─ customizing.md             # adapt stages, skills, gates
│  └─ factory-map.html           # interactive visual map of the whole factory (open in a browser)
├─ stages/
│  ├─ 01_define/  CONTEXT.md  references/  output/
│  ├─ 02_plan/    CONTEXT.md  references/  output/
│  ├─ 03_build/   CONTEXT.md  references/playbooks/  output/
│  ├─ 04_review/  CONTEXT.md  references/  output/
│  └─ 05_ship/    CONTEXT.md  references/  output/
├─ _licenses/                    # upstream license texts
└─ .github/workflows/checks.yml  # CI: links check
```

## Skills by stage

| Stage | Primary (mattpocock/skills) | Add-ons |
|---|---|---|
| Setup / ICM | `setup-matt-pocock-skills`, `writing-for-agents` | `constraint-driven-development` (Addy), `create-verification-skill` + `maintain-verification-skill` (pstack) |
| Gate 0 | — | `graphify` (tool, installed at setup), `diagram-design` |
| `01_define` | `grill-with-docs`, `grilling`, `to-spec`, `domain-modeling` | — |
| `02_plan` | `to-tickets`, `wayfinder`, `codebase-design` | `planning-and-task-breakdown` (Addy) |
| `03_build` | `implement`, `tdd`, `diagnosing-bugs`, `prototype` | `using-git-worktrees`, `verification-before-completion` (Superpowers), `benchmark-checklist` (pstack) |
| `04_review` | `code-review`, `improve-codebase-architecture` | `security-and-hardening`, `accessibility-engineering`, `performance-optimization`, `doubt-driven-development` (Addy), `blast-radius` (pstack) |
| `05_ship` | `pr`, `handoff`, `retro`, `wizard` | `ci-cd-and-automation`, `shipping-and-launch`, `documentation-and-adrs` (Addy), `correct` (pstack) |

15 short principles from pstack live once as reference files in `_shared/principles/` and are named by stages (see `_shared/principles.md`). Full table with reasons: [docs/skills.md](docs/skills.md).

**Not installed on purpose:** `poteto-mode`, `arena`, `swarm`, `interrogate`, `architect` (compete with ICM routing / depend on heavy multi-model machinery), and duplicate skills from overlapping packs.

## Commands

Run from the repo root:

| Command | What it does |
|---|---|
| `node _tools/sync-skills.mjs` | Mirror `skills/` + `project-skills/` into `.agents/skills` + `.claude/skills` and `agents/` into `.opencode/agents`, `.claude/agents`, `.codex/` (`--copy`, `--force`, `--at <dir>`) |
| `python -I _tools/links.py` | Validate every markdown link and contract input path resolves |
| `python -I _tools/status.py` | Show Gate 0 and stage status from `output/` + `check.md` |
| `python -I _tools/check_plan.py` | Machine check for `02_plan`: tickets cover all ACs, fields present, no blocking cycles |
| `uv tool install graphifyy` | Install the graphify CLI (Python 3.11.5–3.14) |
| `graphify extract . --code-only` | Fully local code graph, no API key |
| `/graphify .` (agent) or `graphify extract .` | Full graph incl. docs (needs a configured backend) |
| `graphify update .` | Incremental graph update (changed files only) |
| `graphify hook install` | Optional: rebuild graph on every commit |
| `graphify query "..."` · `path A B` · `explain X` | Query the persisted graph |
| `graphify def/callers/callees/chain/importers/tests/outline ...` | Terse `file:line` lookups |
| `python skills/diagram-design/scripts/self_check.py <file.html>` | Diagram content check |
| `python skills/diagram-design/scripts/verify_geometry.py <file.html>` | Diagram geometry check (0 findings) |

`check.md` verdict convention: the **first line** is exactly `pass` or `fail: <why>`.

## Prerequisites

| Tool | Needed for | Notes |
|---|---|---|
| Git | everything | repo + branch/worktree in `03_build` |
| Node 18+ | `sync-skills.mjs`, `npx` skills CLI | optional skills CLI only if you add more skills |
| Python 3.11.5–3.14 + `uv` (or pipx) | graphify | `uv tool install graphifyy`; `uv` can manage Python |
| Python 3.9+ | diagram-design's `self_check.py` / `verify_geometry.py` | Playwright only for PNG export (optional) |
| GitHub CLI `gh` | opening PRs in `05_ship` | optional; PR body can be written without it |

## Validate and walk test

```bash
python -I _tools/links.py         # 0 broken
python -c "print(len(open('AGENTS.md', encoding='utf-8').read().splitlines()))"   # < 60 lines
```

Cold walk test (what a fresh agent should manage):

1. Open `AGENTS.md` → it sees Gate 0 is required → opens `_shared/repo-scan/CONTEXT.md`.
2. After the gate, `SCAN.md` answers: what is this repo, how do I run it, what are the main parts, where next.
3. A request routes to `stages/01_define/CONTEXT.md`; its Inputs name exact paths, its Check names who decides.

## Credits & license

Template files: MIT (`LICENSE`). Vendored skills keep their licenses — see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and `_licenses/`.

- ICM method: Jake Van Clief & David McDermott, *Interpretable Context Methodology* (arXiv 2603.16021); templates and `links.py` from [RinDig/icm-architect](https://github.com/RinDig/icm-architect).
- [mattpocock/skills](https://github.com/mattpocock/skills), [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills), [obra/superpowers](https://github.com/obra/superpowers), [cursor/plugins — pstack](https://github.com/cursor/plugins/tree/main/pstack) (MIT).
- [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) (MIT), [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) (Apache-2.0, not vendored).
