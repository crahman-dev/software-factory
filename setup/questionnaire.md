# Setup questionnaire — configure the factory once per project

Answer these once. The answers are written into `_shared/` as reference files so no future run asks again. You can fill them yourself or run the relevant skill and let the agent interview you.

| # | Question | Answer goes to | Skill that helps |
|---|---|---|---|
| 1 | What is this project? Stack, package manager, main entry points? | `_shared/repo-scan/SCAN.md` (Gate 0) | Repo Scan Plan |
| 2 | What commands install, run, test, lint, typecheck, build and smoke-test the app? | `_shared/stack.md` | `_shared/repo-scan/SCAN.md` |
| 3 | What is the quality bar and what never bends (coverage floor, security rules, budgets, compatibility, no new deps, etc.)? | `_shared/constraints.md` | `constraint-driven-development` |
| 4 | What does "done" mean for any change before it ships? | `_shared/definition-of-done.md` | `planning-and-task-breakdown`, `_shared/verification.md` |
| 5 | What domain words does the team use, and what do they avoid? | `_shared/glossary.md` | `grill-with-docs`, `domain-modeling` |
| 6 | Where do issues/tickets live (GitHub, GitLab, local markdown, other) and which labels do you use? | `_shared/tracker.md` | `setup-matt-pocock-skills` |
| 7 | How can an agent launch, drive and observe the real app to prove behavior? | `_shared/verification.md` + generated `verify-<app>` skill | `create-verification-skill` |
| 8 | (Optional) Which model tier should each role use — judgment/define, build, review? Leave unset to inherit. | `setup/models.md` | — |

## Notes

- Do not answer what the repo already answers: read `README`, manifests and `.env.example` first.
- Gate 0 (`_shared/repo-scan/CONTEXT.md`) fills parts of rows 1–2 from the scan.
- Human gates stay at `01_define` and `04_review`; every other continuation is decided by a machine check (`check.md` = `pass`).
