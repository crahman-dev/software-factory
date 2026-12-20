# Review — {{SPEC TITLE}}

- **Reviewer:** {{fresh subagent / different model — not the builder}}
- **Reviewed range:** `{{base}}..{{head}}`
- **Spec:** `../01_define/output/spec.md`

## Verdict

{{pass with notes | fail: <blocking summary>}}

## Findings

| # | Severity | Area | Finding | Evidence (file:line / command) |
|---|---|---|---|---|
| 1 | critical / high / medium / low | standards / spec / security / a11y / perf / tests | {{...}} | {{...}} |

## Axes reviewed

- **Standards:** {{repo standards, conventions, smells — findings or "no issues"}}
- **Spec:** {{does it implement the approved spec faithfully?}}
- **Tests:** {{do tests prove behavior, fail when behavior breaks?}}
- **Security:** {{`security-and-hardening` result}}
- **Accessibility:** {{`accessibility-engineering` result, when UI changed}}
- **Performance:** {{`performance-optimization` / `benchmark-checklist` result, when relevant}}
- **Blast radius:** {{`blast-radius` result, when risk is non-trivial}}

## Evidence checked

- {{commands, artifacts, verify flow output reviewed}}

## Merge risk

{{one-way or two-way door; blast radius; anything that needs a human before merge}}
