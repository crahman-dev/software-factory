# Build report — {{SPEC TITLE}}

- **Playbook:** feature | bug-fix | refactoring | perf-issue | prototype
- **Branch / worktree:** `{{branch}}`
- **Commit(s):** `{{sha..sha}}`

## What changed

{{Summary per ticket T1, T2… pointing at files and commits.}}

## Tests written first

| Test | Failed before fix? | Passes now? |
|---|---|---|
| `{{path}}` | yes | yes |

## Commands and results

| Command | Result |
|---|---|
| `{{lint}}` | pass |
| `{{typecheck}}` | pass |
| `{{test}}` | pass — {{N}} tests |
| `{{build}}` | pass |
| `{{smoke}}` | pass |

## Real-surface proof

{{Which verify-<app> flow or real command was driven, what was observed, where the evidence artifacts live.}}

## Deviations from plan

{{Any ticket/spec deviation, why, and whether the spec was updated. If none, write none.}}

## Principles applied

- `{{principle-name}}` — {{decision it changed}}
