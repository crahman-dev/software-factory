# project-skills/

Skills that belong to **this project only** — React component conventions, API patterns, domain rules, release steps: anything an agent should follow here that no vendored skill covers.

- `skills/` — curated vendored skills that travel with the template. Do not edit.
- `project-skills/` — your own skills for this project. Edit freely and commit them.

## Add one

1. Copy `../_templates/SKILL.md` to `project-skills/<kebab-name>/SKILL.md` (folder name = skill name).
2. Fill `name`, `description` (when to use it — agents route by this) and the instructions. Put any supporting files in the same folder.
3. Run `node _tools/sync-skills.mjs`. It mirrors `skills/` and `project-skills/` into `.agents/skills/` and `.claude/skills/`, so OpenCode, Claude Code and Codex discover them the same way.

A project skill with the same name as a vendored skill overrides it; the sync command prints which one won.

## How an agent uses them

- **Automatic:** every skill's `description` is matched against the task. Write a concrete description ("Use when writing or changing React components in this repo…"), not a vague one.
- **Required:** name the skill in the stage contract's Process (for example `stages/03_build/CONTEXT.md`: "load `react-component` before adding UI"). Add it to Inputs only if the file is read directly.

## Rules

- One skill, one job. Keep `SKILL.md` short; move detail into supporting files in the same folder.
- Project skills are yours: they are not in `skills-lock.json`, `THIRD_PARTY_NOTICES.md` or `_licenses/`.
- Commit `project-skills/`; never edit the generated `.agents/skills/` or `.claude/skills/` mirrors.
