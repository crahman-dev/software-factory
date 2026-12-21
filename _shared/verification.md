# Verification — how this factory proves things work

Adapted from pstack's verification discipline. **Tests prove the test; the real surface proves the product.** A stage's check is not satisfied by "build passed" or "tests passed" alone.

## Proof must match what changed

| If the change touches | The proof must |
|---|---|
| CLI / TUI | run the real command in an isolated PTY/terminal and capture output + exit code |
| Web UI | drive the changed flow like a user (browser harness, real selectors) and capture screenshots + resulting state |
| API / service | call the real endpoint (curl or client) and show body/status + side effects |
| Database / migration | replay real input, read the stored rows/values back |
| Performance | compare valid before/after measurements (`benchmark-checklist`: limiter, tuning, errors, repeats, end-to-end relevance) |
| Background job / queue | trigger it, wait for completion, show the resulting record/message |
| Pure logic / library | tests against the public interface; behavior not implementation (`principles/test-behavior-not-implementation.md`) |

## The generated `verify-<app>` skill

At setup, run `create-verification-skill` once. It interviews the repo (not the user), then generates a project-local verification skill with:

- **Launch** — exact command to start the app and how to know it is ready; teardown.
- **Doctor** — one read-only check that answers "is this instance worth driving?"
- **Drive** — the harness recipe with real selectors/commands from this repo.
- **Evidence** — what to capture for a proof and where it lives (artifacts survive cleanup).
- **Cleanup** — tear down only what the run started.
- **Feature map** — top 3–5 user-facing features with how to reach, drive and prove each.

Location: the generated skill belongs in `project-skills/verify-<app>/` (adapt the path from the skill's default `.cursor/skills/`), then run `node _tools/sync-skills.mjs` so every agent sees it. Keep the map honest with `maintain-verification-skill` when features change.

## Evidence rules

- Evidence goes in the run's output (for example `stages/03_build/output/build-report.md`, `stages/04_review/output/review.md`, plus artifacts next to them).
- Show the command, the output, and the state observed. An inconclusive run is flagged and does not count as a pass.
- Mocks only where a production boundary already isolates the external system.
- If you could not run the real surface, say so in `check.md` and write `fail: not verified on real surface (<reason>)` — never silently pass.
- After a bug fix, re-run the original reproduction on the same surface.
