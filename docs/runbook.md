# Runbook — commands and prompts, step by step

Everything marked **Agent** is typed as a normal prompt in OpenCode, Claude Code or Codex. The agent reads `AGENTS.md` and follows the folder contracts. Commands marked **Shell** run from the project root.

## 0. One-time setup of the project

**Shell**

```bash
node _tools/sync-skills.mjs            # link skills/ + project-skills/ into .agents/skills + .claude/skills (and mirror agents/)
python -I _tools/links.py              # validate links and contract inputs
uv tool install graphifyy              # graphify CLI (Python 3.11.5–3.14; uv manages it)
graphify install --platform opencode --project
graphify install --platform codex --project
graphify install --project             # Claude Code
```

If the repo is Windows without symlink rights, `sync-skills.mjs` falls back to copying; pass `--copy` to force copies. If the factory lives in a subfolder of the project, add `--at <project-root>`.

**Agent (or edit by hand)**

```text
Fill setup/questionnaire.md → _shared/stack.md, constraints.md, tracker.md, definition-of-done.md.
```

Running the `setup-matt-pocock-skills` skill configures `docs/agents/issue-tracker.md`, domain docs layout and triage labels; mirror the result into `_shared/tracker.md`.

## 1. First time in a repo — Repo Scan Plan (Gate 0)

**Agent**

```text
Run the Repo Scan Plan gate.
```

What the agent does (from `_shared/repo-scan/CONTEXT.md`):

1. Metadata read — README, manifests, scripts, `.env.example`, top-level tree.
2. Build graph once into `_shared/repo-scan/graph/`:

   ```bash
   graphify extract . --code-only    # Shell: local code graph, no API key
   # or, in the agent: /graphify .  (Codex: $graphify .)  — full pass incl. docs
   ```

3. Read `graph/GRAPH_REPORT.md` (hubs, subsystems, surprising connections).
4. Draw diagrams with `diagram-design` into `_shared/repo-scan/diagrams/`:
   `architecture.html`, `data-model.html`, `key-flows.html`, `dependency.html`.
5. Validate each diagram:

   ```bash
   python skills/diagram-design/scripts/self_check.py _shared/repo-scan/diagrams/architecture.html
   python skills/diagram-design/scripts/verify_geometry.py _shared/repo-scan/diagrams/architecture.html
   ```

6. Write `_shared/repo-scan/SCAN.md` and `_shared/repo-scan/check.md`.

**Shell — verify the gate**

```bash
Get-Content _shared/repo-scan/check.md -TotalCount 1     # must print: pass
python -I _tools/status.py
```

Once it passes, **do not run the scan again** unless the refresh rule says so.

## 2. Run a request through the pipeline

**Agent**

```text
Run the software factory: <feature / bug / refactor / perf goal>
```

| Step | What happens | Your move |
|---|---|---|
| `01_define` | Agent loads `grill-with-docs`, interviews you, updates glossary/ADRs, writes `stages/01_define/output/spec.md` and `check.md` (`fail: awaiting human approval`) | Read/edit `spec.md`. Then say: **`I approve stages/01_define/output/spec.md. Record my approval in check.md (pass).`** |
| `02_plan` | Agent runs `to-tickets` etc., writes `tickets.md`, runs `python -I _tools/check_plan.py`, writes `check.md` | On `pass` it auto-continues; optionally edit `tickets.md` anytime |
| `03_build` | Agent works on a branch/worktree, failing test first, implements, runs stack commands and `verify-<app>`, writes `build-report.md` + `check.md` | On `pass` it auto-continues. On `fail`: read `check.md`, fix, say `Continue the pipeline.` |
| `04_review` | Fresh independent reviewer runs `code-review` + risk-area checks, writes `review.md`; clean → `check.md` = `fail: awaiting human approval` | Critical/high findings loop back to `03_build`. Clean: read `review.md` and diff, then say: **`I approve stages/04_review/output/review.md. Record my sign-off in check.md (pass).`** |
| `05_ship` | Agent runs `pr`, writes `pr.md`, verifies checks green, runs `retro` (+ `correct`, `maintain-verification-skill`), writes `check.md` | Done. Review the branch/PR. |

Useful prompts at any time:

```text
Status?                                        # runs python -I _tools/status.py and reports
Continue the pipeline.                         # resumes from the first stage whose check is pass
Fix the failed check in stages/03_build/output/check.md and continue.
Investigate: how does <X> work? Do not change code.
Refresh repo scan.                             # full Gate 0 re-run (only when you want it)
```

## 3. Status and checks

```bash
python -I _tools/status.py
python -I _tools/links.py
python -I _tools/check_plan.py
```

Each `check.md` first line is exactly `pass` or `fail: <why>`.

## 4. Querying the scan instead of rescanning

```bash
graphify query "how does auth connect to the database?"
graphify path "AuthService" "DatabasePool"
graphify explain "RateLimiter"
graphify def "createBooking"
graphify callers "createBooking"
graphify callees "createBooking"
graphify chain "A" "B"
graphify importers "src/lib/bookings.ts"
graphify tests "createBooking"
graphify outline "src/lib/bookings.ts"
```

If the graph lives at `_shared/repo-scan/graph/graph.json` and you run from elsewhere, pass `--graph _shared/repo-scan/graph/graph.json`.

## 5. Refreshing the scan

| Situation | Command / prompt |
|---|---|
| Code changed a little | `graphify update .` (changed files only) — then update scanned commit/date in `SCAN.md` + `check.md` |
| Keep graph current automatically | `graphify hook install` (rebuild after each commit); after `git pull` run `graphify update .` |
| A diagram's subject changed | Ask the agent: `Redraw _shared/repo-scan/diagrams/<name>.html and re-run its checks.` (diagram-design only redraws that file) |
| Major restructure / you want a full refresh | Agent: `Refresh repo scan.` |

## 6. Adding or updating skills

```bash
npx skills@latest add <owner>/<repo> -a opencode     # or copy the folder into skills/
node _tools/sync-skills.mjs
```

Update `skills-lock.json`, `_licenses/` and `docs/skills.md` when you vendor something new. Keep the skill map uncluttered: check for overlap with existing skills first (one primary per job).

## 7. PR step without `gh`

The factory works without the GitHub CLI: `05_ship` writes `stages/05_ship/output/pr.md` from the `pr` skill. Push the branch yourself and paste `pr.md` as the PR body. With `gh`:

```bash
gh pr create --title "<conventional title>" --body-file stages/05_ship/output/pr.md
```

## Troubleshooting

| Symptom | Fix |
|---|---|
| `graphify: command not found` after install | Add the uv/pipx scripts folder to PATH or restart the shell; `uv tool update-shell` |
| `graphify extract .` wants an API key | Use `graphify extract . --code-only` for a local code-only graph, or run `/graphify .` inside the agent session |
| `links.py` reports broken stage inputs | Run it after Gate 0, or fix the path; generated scan files are only required after the scan |
| `sync-skills.mjs` skips a folder | An existing real folder is in the way; use `--force` (replaces) or `--copy` |
| Diagram check fails | The message names the boxes and how far to move them; edit the HTML or ask the agent to redraw, then rerun both scripts |
| Agent asks to rescan for a small change | It should not: point it to `_shared/repo-scan/SCAN.md` and the refresh rule |
