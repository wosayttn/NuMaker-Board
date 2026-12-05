# Shared Build & Validation Tools

All shared scripts, templates, icon cache, and tests live here under `tools/`.
Per-board directories (`numaker-*/tools/`) keep only declarative board data:
`profile.js` and `power_on_settings.json` (plus board-specific assembly scripts
only for genuine multi-board exceptions such as `numaker-x-m55m1d`).

Published HTML pages are written to `gh-pages/<cpu-core>/<board-dir>/`.

## Script Inventory

| File | Role | Primary CLI |
| --- | --- | --- |
| `rebuild_board.py` | End-to-end board check/rebuild orchestrator | `python tools/rebuild_board.py --board <id> [--check]` or `--all` |
| `pads_to_ibom.py` | PADS ASCII (+ optional XLS/XLSX BOM) to iBOM JSON & `bom.html` | `python tools/pads_to_ibom.py <board.asc> [--inspect \| --bom <bom> --output <json>]` |
| `render_power_on_gerber.py` | Shared PyGerber renderer & retained-asset validator | `python tools/render_power_on_gerber.py --board <id> [--inspect]` |
| `build_power_on_setting.js` | Self-contained HTML guide builder | `node tools/build_power_on_setting.js --board <id> [--verify-only]` |
| `power_on_profiles.js` | Registry of all board profiles & CPU core categories | Imported by build/test scripts |
| `power_on_settings.js` | Shared declarative boot/jumper settings engine (Node + browser) | Imported by builder & tests |
| `board_navigation.js` | Homepage CPU filter & cross-board guide navigation updater | `node tools/board_navigation.js` |
| `download_evaluation_boards.py` | Official evaluation-board catalog scraper & HTML index builder | `python tools/download_evaluation_boards.py` |

## Shared Templates & Cache

- `power-on-setting.template.html` — Shared interactive hardware guide template.
- `evaluation-boards.template.html` / `evaluation-boards-official.template.html` — Catalog page templates.
- `lucide-icons.json` — Single shared Lucide SVG icon & license cache used by all guides and catalogs.

## Tests

Run from the workspace root:

```powershell
node tools/test_power_on_settings.js
python -m unittest discover -s tools -p "test_*.py"
```

## Skill & Contract

Workflow instructions and full schema/verification rules are maintained in
`.github/skills/gen-html/SKILL.md` and `.github/skills/gen-html/references/workspace-contract.md`.
