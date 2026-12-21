# How it works

## The method: folder structure as agent architecture

This factory follows **Interpretable Context Methodology (ICM)**: numbered folders are stages, a `CONTEXT.md` in each folder is the contract, and plain markdown files carry state. A person or agent can open any folder and see what the system is doing, because state lives on disk.

Interactive visual map: open [`factory-map.html`](factory-map.html) in a browser.

Five layers (RinDig/icm-architect):

| Layer | File | Answers |
|---|---|---|
| 0 | `AGENTS.md` (plus `CLAUDE.md` pointer) | Where am I? What lives where? What do I do for task X? |
| 1 | `CONTEXT.md` | What is the pipeline, and where do I go next? |
| 2 | `stages/NN_*/CONTEXT.md` | What is this stage's job, inputs, outputs and check? |
| 3 | `_shared/`, `references/`, `skills/` | Stable rules and reference (the factory) |
| 4 | `stages/NN_*/output/` | Working artifacts from this run (the product) |

Ten invariants we keep:

1. **One folder, one job.**
2. **Small, stable entry file** — `AGENTS.md` under ~60 lines; it routes and never carries content.
3. **Numbering encodes order** — `01_`, `02_`, …
4. **Every working folder has a contract** — Inputs, Process, Outputs, Check.
5. **Factory vs product** — stable rules live apart from run outputs.
6. **Every step ends at a check** — the verdict is a file (`check.md`), first line `pass` or `fail: <why>`.
7. **Load only what the step needs** — exact input paths plus a `Do NOT load` line; stay under ~8,000 tokens per contract.
8. **Plain text, linkable, queryable** — relative links must resolve (`_tools/links.py`).
9. **Status lives on disk** — what exists; no hand-maintained status files.
10. **Instantiate by copying** — new work starts from a template in `_templates/`.

## Gate 0 is a gate, not a stage

Modelling a precondition as a numbered stage lets it get marked done and skipped. The Repo Scan Plan is a **gate**: while `_shared/repo-scan/check.md` is missing or not `pass`, the only legal action is the scan. It runs once per repo and produces factory reference material (Layer 3), not per-run product.

## Scan once, reuse forever

Graphify's graph is persisted (`graph/graph.json`) and queryable, and uses tree-sitter AST parsing locally with no LLM credits for code. Agents query the graph and read `SCAN.md` instead of re-reading raw files. `diagram-design` gives humans (and agents) a small set of editorial diagrams to open when a change crosses a component, data model, flow or dependency. The refresh table in `_shared/repo-scan/CONTEXT.md` keeps the scan honest without rescanning on every task.

## Gates and auto-run

| Stage | Gate | How it resolves |
|---|---|---|
| Gate 0 | Machine | `check.md = pass` required before `01_define` |
| `01_define` | **Human** | A person approves `spec.md`; agent writes `pass` only after explicit approval |
| `02_plan` | Machine | `python -I _tools/check_plan.py` exits 0 → `pass` → auto-continue |
| `03_build` | Machine | stack commands + real-surface proof → `pass` → auto-continue |
| `04_review` | Machine, then **Human** | Independent reviewer writes `review.md`; clean → `fail: awaiting human approval`; person approves → `pass` |
| `05_ship` | Machine | PR body + green checks + retro/hardening → `pass` |

`fail: <why>` always stops the pipeline in that stage. Edit the output in place; the next stage reads whatever is there.

## Why these skills

- **mattpocock/skills** is the core: small, composable, user-invoked vs model-invoked discipline, a grilling/domain-model/spec/ticket/implement/review/ship spine, and the `setup-matt-pocock-skills` config step.
- **addyosmani/agent-skills** adds specialist quality gates: constraints, security, accessibility, performance, doubt-driven review, CI/CD, launch, ADRs.
- **obra/superpowers** contributes two gap-fillers: evidence before completion and git-worktree isolation.
- **pstack** contributes verification-first tools (`create-verification-skill`, `maintain-verification-skill`, `correct`, `benchmark-checklist`, `blast-radius`) and 15 short principles. Its router (`poteto-mode`), multi-model `arena`/`swarm`/`interrogate`, and planning stance conflict with ICM's routing and explicit stages, so they are deliberately not installed.
- **diagram-design** draws diagrams; **graphify** maps the repo.

## Why no framework

The folder tree is the state machine. Adding LangChain, graph configs or a router runtime would create a second source of truth. ICM is for sequential, checked, repeatable work with human review — which is exactly a software factory's inner loop. Triggers, queues and parallel autonomous runs (see Matt Pocock's in-progress `software-factory` vocabulary skill) are a separate layer you can add around this factory later.
