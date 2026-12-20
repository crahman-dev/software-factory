# Model roles (optional)

The factory is model-agnostic: every stage works with whatever model your agent runs. This file only records **optional** preferences for agents that can pick a model per role (subagents, different vendors, local models). Nothing here is required and no model name is hardcoded by default.

## Role table

| Role | Used by | Default | Your choice |
|---|---|---|---|
| `judge` / define | `01_define` grilling, spec synthesis | inherit parent | |
| `plan` | `02_plan` tickets, architecture | inherit parent | |
| `build` | `03_build` implementation subagents | inherit parent | |
| `review` | `04_review` independent reviewer — **must not be the model/agent that wrote the code** | inherit parent, fresh context | |
| `review-confirm` | second reviewer for high-risk changes | disabled | |
| `hardening` | `05_ship` retro, `correct` | inherit parent | |

## Rules

- If a role is unset or `inherit`, omit model overrides and use the session model.
- `review` must run in a fresh context (separate subagent or session) and ideally on a different model family than `build`.
- Keep this file small; it is read only during setup or when a stage explicitly names a role. Never paste provider keys here.
- pstack-style role names can be mapped in if you already keep a pstack model config; do not copy secrets or machine-specific paths into the repo.
