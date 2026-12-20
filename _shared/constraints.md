# Constraints — the quality bar that never bends

Fill from the setup questionnaire (and run `constraint-driven-development` if you want an interview that writes it). Keep each rule testable and, where possible, enforced by a script or check rather than prose.

## Non-negotiables

- **Spec first:** no implementation without an approved `stages/01_define/output/spec.md`.
- **Proof over claims:** "it compiles" and "tests pass" are not proof the feature works; run the `verify-<app>` flow or the real surface (see `verification.md`).
- **Tests:** every behavior change has a failing test first (`tdd`), happy path plus the failure paths named in the spec.
- **Existing checks stay green:** lint, typecheck, tests, build, smoke — never weaken or delete a check to get green.
- **No secrets in code, logs, or fixtures.** Use `.env.example` placeholders.
- **No new dependency without a stated reason** in the ticket or ADR (license, maintenance, size considered).
- **One home per fact:** update the owning doc; link from elsewhere.

## Project-specific rules (fill once)

| Area | Rule | Enforced by |
|---|---|---|
| Types | e.g. strict TypeScript, no `any` | `tsc --noEmit` |
| Tests | e.g. coverage floor / no skipped tests | test script |
| Security | e.g. validate input at boundaries, no raw SQL | `security-and-hardening` checklist |
| Accessibility | e.g. keyboard + labels on every interactive control | `accessibility-engineering` |
| Performance | e.g. no regression against recorded baseline | `benchmark-checklist` |
| Compatibility | e.g. public API changes need an ADR | review |

## Rule → enforcement

When the same mistake happens twice, encode it at the highest level that works: architecture → types → lint/CI check (error names the fix) → test → docs last (see `principles/encode-lessons-in-structure.md`).
