# PR — {{TITLE}}

{{Smallest visual that makes the change clear: before/after, call tree, or flow diagram. One image or snippet, not a wall of text.}}

## Summary

- {{what changed, per ticket}}
- {{spec link: stages/01_define/output/spec.md}}

## Before / After evidence

**Before**

```text
{{failing reproduction / old behavior output}}
```

**After**

```text
{{passing test / new behavior output / verify flow result}}
```

## Checks

- [ ] `{{lint}}` pass
- [ ] `{{typecheck}}` pass
- [ ] `{{test}}` pass
- [ ] `{{build}}` pass
- [ ] `{{smoke}}` / verify flow pass
- [ ] review approved by a person (`stages/04_review/output/check.md` = pass)

## Merge risk

- Door: one-way | two-way
- Blast radius: {{what else could be affected}}
- Rollback: {{how to undo}}

## Notes for reviewers

{{Anything non-obvious, screenshots/recordings location, known follow-ups.}}
