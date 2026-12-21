# Customizing the factory

## Apply it to an existing repo

**Recommended: at the repo root.** Copy everything except `.git/` into the target repo root, then run:

```bash
node _tools/sync-skills.mjs
python -I _tools/links.py
graphify install --platform opencode --project
graphify install --platform codex --project
graphify install --project        # Claude Code
```

**In a subfolder** (for example `tools/software-factory/`): run `node tools/software-factory/_tools/sync-skills.mjs --at .` so `.agents/skills` and `.claude/skills` land at the repo root where agents look. Stage contracts use paths relative to the factory, so keep stages inside the factory folder. `graphify` still runs from the repo root and writes the scan into the factory's `_shared/repo-scan/`.

**If the repo already has `AGENTS.md` or `CLAUDE.md`:** do not silently overwrite project-specific instructions. Merge the factory routing table and rules into the existing file (keep it under ~60 lines; move project detail to docs and point at it), and make `CLAUDE.md` a one-line `@AGENTS.md` pointer unless the repo's agent setup needs otherwise. Also check `.github/workflows/checks.yml` for name collisions with existing workflows.

## Change stage count or names

- Keep the `NN_` prefix: sorting is the schedule.
- Renumbering a stage means editing the `../NN_name/output/...` paths in its own Inputs and in the next stage's Inputs, plus the pipeline table in `CONTEXT.md` and `AGENTS.md`.
- A stage is only worth creating when it has a real handoff, context boundary, or review point. Three real stages beat seven imagined ones.
- To remove a stage, delete its folder, update `AGENTS.md`/`CONTEXT.md`, and remove its name from stage contracts.

## Move a gate

Human gates are written in the stage's `## Check` and summary line, and in `AGENTS.md` / `CONTEXT.md`. To make `02_plan` a human gate, copy the wording from `01_define`'s Check section and update the summary line in `02_plan/CONTEXT.md`. To make `01_define` automatic, replace the human gate with a machine check (for example a `_tools/check_spec.py` that verifies required sections and acceptance criteria).

## Add or replace a skill

### Project-specific skill (yours)

1. Copy `_templates/SKILL.md` to `project-skills/<name>/SKILL.md` and fill in `name`, `description` (when to use it) and the instructions. Put supporting files in the same folder.
2. `node _tools/sync-skills.mjs`
3. Either rely on the `description` for auto-discovery, or name the skill in the stage's `CONTEXT.md` Process where it must be used.

No lock file, notice or license entry is needed — it is your project's own content. A project skill with the same name as a vendored one overrides it.

### Vendored skill (from upstream)

1. Put the skill folder in `skills/<name>/` with a `SKILL.md` (`name` and `description` in frontmatter, per the Agent Skills spec).
2. Record source repo, commit, license and stage in `skills-lock.json`, `THIRD_PARTY_NOTICES.md`, `_licenses/`, and `docs/skills.md`.
3. `node _tools/sync-skills.mjs`
4. Name the skill in the right stage's `CONTEXT.md` Process (and add it to Inputs only if the file is read directly). Avoid two skills owning the same job.

## Update a vendored skill

```bash
git clone --depth 1 https://github.com/<owner>/<repo> /tmp/src
cp -r /tmp/src/skills/<name> skills/<name>
# update skills-lock.json commit + docs
node _tools/sync-skills.mjs --force
```

Pin to a full SHA; do not track a moving branch in a template.

## Change the diagram set

Gate 0's diagrams are a default, not a law. Edit `_shared/repo-scan/CONTEXT.md` step 5 to add or drop a diagram (for example `deployment.html`, `state.html` for a state machine, `journey.html`). Keep the rule: only draw if a reader learns more than from a paragraph; record cuts in `check.md`; validate with both scripts.

Optional CI for committed diagrams (from diagram-design's README): copy their GitHub Action into `.github/workflows/diagrams.yml` with `files: _shared/repo-scan/diagrams/**/*.html` so stale geometry fails PRs.

## Wire an optional verification skill

After Gate 0, run `create-verification-skill`. It writes to `.cursor/skills/verify-<app>/` by default; move it to `project-skills/verify-<app>/` so `sync-skills.mjs` mirrors it to every agent, and mention it in `_shared/verification.md` and `03_build/CONTEXT.md`.

## Make it yours

- Rename folders in your project's own voice where it helps; keep the role (routing/contract/factory/product).
- Edit the contract template (`_templates/stage-CONTEXT.md`) before adding stages so new contracts have the right shape.
- Fold a stage nobody edits into a script, and script a check that never fails.
- If a stage contract keeps growing past ~80 lines, split or move content into `references/`.
