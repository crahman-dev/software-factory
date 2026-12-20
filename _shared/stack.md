# Stack — the project's commands

The scanner fills the top section during Gate 0; the setup questionnaire confirms it. Stages run these commands instead of guessing.

## Project

- Name: `{{PROJECT_NAME}}`
- Stack: `{{LANGUAGES_AND_FRAMEWORKS}}`
- Package manager: `{{pnpm | npm | uv | other}}`
- Data store: `{{DATABASE_OR_NONE}}`
- Main entry points: `{{PATHS}}`

## Commands (run from repo root)

| Purpose | Command | Notes |
|---|---|---|
| Install | `{{e.g. npm ci}}` | |
| Dev server | `{{e.g. npm run dev}}` | port `{{PORT}}`, env from `{{.env.example}}` |
| Lint | `{{e.g. npm run lint}}` | must be clean, no new warnings |
| Typecheck | `{{e.g. npm run typecheck}}` | |
| Unit tests | `{{e.g. npm test}}` | |
| Build | `{{e.g. npm run build}}` | |
| Smoke / E2E | `{{e.g. npm run smoke}}` | |
| Verify app (proof) | `{{verify-<app> skill or script}}` | see `verification.md` |

## Environment

- Required env vars: see `.env.example` — never commit real values.
- Local fixtures/seed: `{{command or path}}`

## Notes

- If a command does not exist in this repo, write `none` and say what the substitute check is. Do not invent commands.
