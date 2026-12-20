# Third-party notices

This template vendors third-party agent skills and copies one script. Each keeps its own license; the full texts are in `_licenses/`. The template's own files are MIT (see `LICENSE`).

| Source | Pinned commit | License | What is vendored |
|---|---|---|---|
| [mattpocock/skills](https://github.com/mattpocock/skills) | `6634aff3416b6cd9cc6ac825ab68349096ff35eb` | MIT | 19 skills in `skills/` |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `6d9652ef3c1d10676d2bd61284e66c86cd3c6b41` | MIT | 9 skills in `skills/` |
| [obra/superpowers](https://github.com/obra/superpowers) | `522986dabe61efd8bee711a6ffe30df679cf6195` | MIT | 2 skills in `skills/` |
| [cursor/plugins — pstack](https://github.com/cursor/plugins/tree/main/pstack) | `6e5454d3122958dd6a90e7299668a37cf2440ec3` | MIT | 5 skills in `skills/`, 15 principles in `_shared/principles/` |
| [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | `95425ddeaa260935288e498ac36f1a8a7cbd90e6` | MIT | `skills/diagram-design/` |
| [RinDig/icm-architect](https://github.com/RinDig/icm-architect) | `8bc2f5610d3843b3ffa31a142effe6b6337fef3c` | MIT | `_tools/links.py`; templates adapted |

## Not vendored (installed by the user at setup)

- [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) (`v8`) — Apache-2.0. Installed with `uv tool install graphifyy`; its skill is registered per agent with `graphify install --platform <agent> --project`.
- [TerraByte-Dev/ICM-Doc](https://github.com/TerraByte-Dev/ICM-Doc) — MIT. Reference only for the health checklist and patterns; no files copied.
- [anthropics/skills](https://github.com/anthropics/skills) — Apache-2.0 / per-skill. Reference only for the Agent Skills format.

## Local modifications to vendored files

- `skills/accessibility-engineering/SKILL.md`: two references to unvendored upstream add-ons (`frontend-ui-engineering`, `accessibility-auditor`) now point to pinned GitHub URLs instead of missing relative paths.
- `_shared/principles/explain-the-number.md`: link to `benchmark-checklist` adjusted to `../../skills/benchmark-checklist/SKILL.md`.
- `_tools/links.py`: `SKIP` includes `skills` so third-party illustrative links are not treated as workspace links.
