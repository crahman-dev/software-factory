# Principles — named steering rules

Short rules the agent can apply and cite by name. Full files live in `principles/<name>.md` (from pstack, MIT). Stages name the principles they apply; the agent says which principle changed which decision.

| Stage | Principle | Rule in one line |
|---|---|---|
| 02_plan | [foundational-thinking](principles/foundational-thinking.md) | Get core types and data structures right before writing logic. |
| 02_plan | [boundary-discipline](principles/boundary-discipline.md) | Guard at system boundaries; trust internal types; keep business logic pure. |
| 02_plan | [type-system-discipline](principles/type-system-discipline.md) | Make illegal states unrepresentable; parse external data at boundaries. |
| 03_build | [laziness-protocol](principles/laziness-protocol.md) | Bias toward deletion and the smallest change that solves the problem. |
| 03_build | [subtract-before-you-add](principles/subtract-before-you-add.md) | Remove dead weight first, then build on the simpler base. |
| 03_build | [test-behavior-not-implementation](principles/test-behavior-not-implementation.md) | Assert what users observe, not internals. |
| 03_build | [fix-root-causes](principles/fix-root-causes.md) | Trace each symptom to the first place it went wrong and fix it there. |
| 03_build | [sequence-verifiable-units](principles/sequence-verifiable-units.md) | Break work into small units that each end in a verifiable state. |
| 03_build | [guard-the-context-window](principles/guard-the-context-window.md) | Route bulk to subagents; keep summaries and pointers in the main thread. |
| 04_review | [prove-it-works](principles/prove-it-works.md) | Verify against the real artifact, not a proxy, self-report, or "it compiles". |
| 04_review | [explain-the-number](principles/explain-the-number.md) | Name the limiter and keep run count, spread and limiter with every number. |
| 04_review | [make-operations-idempotent](principles/make-operations-idempotent.md) | Partial reruns converge to the same end state. |
| 05_ship | [encode-lessons-in-structure](principles/encode-lessons-in-structure.md) | Encode a recurring rule as a check or script, not more prose. |
| 05_ship | [build-the-lever](principles/build-the-lever.md) | Build the tool or script that proves or does it instead of hand work. |
| 05_ship | [never-block-on-the-human](principles/never-block-on-the-human.md) | Proceed and present results; reserve confirmation for irreversible actions. |

## How to use

- Read only the principle files named by the current stage or relevant to the decision; do not load all of them at once.
- Cite the principle by name in the report or reply, with the decision it changed.
- These rules are defaults; if a rule is broken on purpose, write why in the nearest `CONTEXT.md` or ADR.
