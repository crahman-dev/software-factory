# agents/

Subagent definitions for the factory. One markdown file per subagent. Edit these files; never edit the generated mirrors.

| Agent | Access | Used by |
|---|---|---|
| `reviewer.md` | read-only | `04_review` — the independent reviewer |
| `scout.md` | read-only | `01_define`, `02_plan` — answer a focused codebase question with evidence |

## File format

```markdown
---
name: reviewer
description: when the main agent should delegate to this subagent
access: read-only        # or read-write
---
The system prompt for the subagent.
```

`model:` is optional (leave it out to inherit the session's model).

## How platform folders find them

Run `node _tools/sync-skills.mjs` after editing anything in `agents/`. The same command that mirrors `skills/` writes these mirrors:

| Platform | Generated | Read-only mapping |
|---|---|---|
| OpenCode | `.opencode/agents/<name>.md` | `mode: subagent`, write/edit/bash disabled |
| Claude Code | `.claude/agents/<name>.md` | `tools: Read, Grep, Glob` |
| Codex | `.codex/agents/<name>.toml` + `[agents.<name>]` in `.codex/config.toml` | prompt-enforced (role files have no tool allowlist) |

Mirrors are gitignored; they are rebuilt by the sync command.

## Adding one

Copy an existing file, rename it, change `name`, `description` and the prompt, then run `node _tools/sync-skills.mjs`.

## Running one

- **OpenCode / Claude Code:** the main agent delegates automatically when the `description` matches the task. `04_review` tells it to dispatch `reviewer`; `01_define` and `02_plan` mention `scout` for codebase questions.
- **Codex:** spawn a subagent with the role; if `[agents.<name>]` is not picked up from the project, copy `.codex/agents/<name>.toml` to `~/.codex/agents/`.
