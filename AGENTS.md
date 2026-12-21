# Software Factory

A folder-driven software factory: one pipeline that turns a request into reviewed, shipped code. Folders are the workflow; markdown files are the contracts. No orchestration runtime.

## Where things live

| Folder | What it holds |
|---|---|
| `setup/` | one-time configuration: questionnaire, optional model roles |
| `_shared/` | factory: stable rules, principles, ADRs, and the repo scan |
| `_shared/repo-scan/` | Gate 0: the repo's scan, graph, and diagrams — read before any work |
| `_templates/` | blank starters: new work is a copy, not a blank page |
| `_tools/` | scripts: `links.py`, `status.py`, `sync-skills.mjs` |
| `skills/` | curated vendored skills, mirrored to agent folders by `_tools/sync-skills.mjs` |
| `project-skills/` | your own project-specific skills, mirrored the same way |
| `agents/` | subagent definitions (`reviewer`, `scout`), mirrored to platform agent folders by `_tools/sync-skills.mjs` |
| `stages/` | the pipeline, in execution order |
| `docs/` | guides: how it works, runbook, skills, customizing |

## Route by what just happened

| If | Go to | Then stop at |
|---|---|---|
| first time in this repo, or `_shared/repo-scan/check.md` missing or not `pass` | [Repo Scan Plan](_shared/repo-scan/CONTEXT.md) | its `check.md` says `pass` |
| starting a new request | [01_define](stages/01_define/CONTEXT.md) | that stage's check |
| a stage's `check.md` says `pass` | the next numbered stage | its check |
| a check says `fail: ...` | stay in that stage; fix and re-check | its check |
| asked for status | `python -I _tools/status.py` | report what exists |
| understanding code or impact | read `_shared/repo-scan/SCAN.md`, query the graph, open a diagram | do not rescan |
| refreshing the scan | [Repo Scan Plan](_shared/repo-scan/CONTEXT.md) | its `check.md` says `pass` |
| configuring a new project | [questionnaire](setup/questionnaire.md) | answers written to `_shared/` |

## The rules

- Fresh checkout, or after editing `skills/`, `project-skills/` or `agents/`: run `node _tools/sync-skills.mjs` so agents discover the mirrored skills and subagents. Edit the sources, never the mirrors.
- Nothing moves on until the last stage's check passes.
- Load only what the current contract lists under Inputs; respect its `Do NOT load`.
- Auto-run: when a machine check writes `pass`, continue to the next stage without asking.
- Human gates: `01_define` and `04_review` require a person's written approval in `check.md`.
- Do not rebuild the repo graph or redraw diagrams for routine work; follow the refresh rule in the Repo Scan Plan.
- One home per fact; link, don't copy.
