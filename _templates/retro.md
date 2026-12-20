# Retro — {{TITLE}}

- **Date:** {{YYYY-MM-DD}}
- **Run went:** smooth | friction | rework

## What slowed us down

- {{friction point, with evidence — e.g. a check that failed late, a term missing from the glossary}}

## Hardening actions (highest enforceable level first)

Apply `correct`: architecture → types → lint/CI check → test → docs last. Every new rule must name what enforces it and be proven on a real past mistake.

| Mistake / friction | Level | Change made | Enforcement |
|---|---|---|---|
| {{class}} | architecture / types / lint / test / docs | {{file changed}} | {{command/check}} |

## Diagram or scan refresh

- {{Did this change alter `architecture.html`, `data-model.html`, `key-flows.html`, or `dependency.html`? If yes, which was redrawn. If no, write none.}}

## Verification map

- {{Does `verify-<app>`'s feature map still match the app? If not, run `maintain-verification-skill`.}}

## Rule → enforcement table

{{Copy of the current table in `_shared/constraints.md` after updates, or "unchanged".}}
