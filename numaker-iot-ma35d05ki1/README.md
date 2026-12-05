# GitHub Pages Deployment

This directory retains NuMaker-IoT-MA35D05KI1 conversion sources and build assets.
Generated HTML is written to `../openbmc-gh-pages/cortex-a35/numaker-iot-ma35d05ki1/`.
Publish the submodule, not this source directory.

## Files

- [Published guide](../openbmc-gh-pages/cortex-a35/numaker-iot-ma35d05ki1/index.html): interactive power-on guide.
- [Published BOM](../openbmc-gh-pages/cortex-a35/numaker-iot-ma35d05ki1/bom.html): interactive HTML BOM.

Legacy board-local HTML snapshots and their empty BOM directory were removed
after synchronization and output migration. Only the submodule retains HTML.

The HTML pages embed their JavaScript, styles, icons, and board images.
No separate asset directory, Python, Node.js, CAD files, Excel files, PDFs,
or development server is required by the published site.

All conversion inputs and retained build assets now live in this directory.
The original download directory is no longer a build dependency.

## Retained Conversion Files

- [source/NUMAKER_IOT_MA35D05KI1_V10.asc](source/NUMAKER_IOT_MA35D05KI1_V10.asc): PADS source for regenerating board data and BOM.
- [source/BM_NUMAKER_IOT_MA35D05KI1_V10.xls](source/BM_NUMAKER_IOT_MA35D05KI1_V10.xls): optional BOM, preserved for reconciliation; not imported by the current default build.
- [build-data/NUMAKER_IOT_MA35D05KI1_V10.ibom.json](build-data/NUMAKER_IOT_MA35D05KI1_V10.ibom.json): retained Generic JSON used by the guide builder.
- [build-data/conversion-report.json](build-data/conversion-report.json): source limitations and conversion audit.
- `power-on-assets/board-front.png`, `board-back.png`, and `projection.json`: required board views and coordinate matrices.
- `power-on-assets/lucide-icons.json`: local icon/license cache for offline guide builds.
- [build-data/source-migration.json](build-data/source-migration.json): moved-file paths and SHA256 values at migration time.

Keep these inputs and the board-local `tools/` when rebuilding. This board's
guide uses retained iBOM-rendered PNGs, not Gerber layers. Native PCB/DSN,
PDFs, placement sheets, and manufacturing archives are not consumed by this
pipeline; back them up separately before deleting the original directory if
you need the full design/manufacturing project.

## Build Tool Ownership

- [tools/profile.js](tools/profile.js): this board's names, references and build paths.
- [tools/power_on_settings.js](tools/power_on_settings.js): uniform settings entry, identical across boards.
- [tools/power_on_settings.json](tools/power_on_settings.json): this board's presets, component definitions and signal decode rules.
- [tools/render_gerber.py](tools/render_gerber.py): uniform board-view entry; this profile validates retained iBOM images without replacing them.
- `../tools/`: shared rebuild entry, HTML builder, template, profile index, PADS converter and Gerber renderer.

The board-local `tools/` files are build-time sources, not browser dependencies.
`profile.js` explicitly declares `model: "tools/power_on_settings.js"` and
`settingsSource: "tools/power_on_settings.json"`. Shared root tools validate
board identity/switch counts and interpret the JSON rules. Do not add per-board
decoding logic to the uniform entry. The HTML builder embeds the shared engine
and JSON data, not a browser-side Node.js `require`.
They may be omitted from the Pages artifact; no shared tools need to be copied
into this directory. Rebuilding requires the shared workspace tools and the
installed dependencies, but no original download directory.

## Rebuild From The Workspace Root

Every board uses the same `tools/render_gerber.py` entry and `--inspect` option.
This board's `profile.js` sets `rendering.mode` to `retained` and supplies
`rendering.outputDir`; no Gerber files are required. Pillow validates the PNGs
against the retained projection dimensions and checks finite matrix values.
Both normal and inspection invocations leave the retained views unchanged.

```powershell
python numaker-iot-ma35d05ki1/tools/render_gerber.py --inspect
python tools/rebuild_board.py --board ma35d05ki1 --check
python tools/rebuild_board.py --board ma35d05ki1
```

`--check` performs a complete conversion in temporary files, compares the
result to retained JSON, and validates the guide without overwriting deployed
HTML. The default MA35D05 build deliberately preserves its existing ASCII-only
BOM behavior. Use `--check --all` to validate all four boards.

Normal rebuilds write only the guide and BOM HTML to this board's submodule
directory; JSON, reports and retained assets remain here.

Rebuilding regenerates the guide from the template and model. Manual edits
to the deployed HTML should be applied to the source template before rebuilding.
## Manual-Driven Generation

[Retained user manual](en-us--UM_NuMaker_IoT_MA35D0_A2_EN_Rev1.01.pdf): Rev 1.01, 2026-08-13, 39 PDF pages. SHA256: `9865f25002e5ca3058f22ea097a59672d4cd302594130c0a649b874d358b4cd0`.

The settings authority is this matching board manual, not a legacy text file. 17 functional references have manual-page descriptions and verified PCB locations.

依 MA35D0-A2 Rev1.01 手冊核對。SW2.6 ON 是 USB0 ID 拉低強制 Host、OFF 才是不強制角色；USB Device 下載預設已修正為 OFF。USB Host0 開機需按手冊移除 R50 並核對保留 V1.0 PCB 的實際 Reset/PG4 路由。此板只有 SD1 microSD、SPI NAND 1-bit，無已實裝 NAND/eMMC。

Unknown values and actual population remain unverified where source data is missing. No runtime PDF fetch, physical-board certification or remote publication is implied.
