# MA35D16FJ87C GitHub Pages Deployment

This directory retains conversion sources and build assets. Generated HTML is
written to `../openbmc-gh-pages/cortex-a35/numaker-iot-ma35d16fj87c/`; publish the submodule,
not this source directory. Local build tools do not commit or push remotely.

## Pages

- [Published guide](../openbmc-gh-pages/cortex-a35/numaker-iot-ma35d16fj87c/index.html): interactive boot settings and component-location popups.
- [Published BOM](../openbmc-gh-pages/cortex-a35/numaker-iot-ma35d16fj87c/bom.html): 646 components and 461 nets.

Legacy board-local HTML snapshots and their empty BOM directory were removed
after synchronization and output migration. Only the submodule retains HTML.

All JavaScript, icons, front/back board images, and styles are embedded in the
HTML pages. The published site requires no separate build assets or server.

## Build Tool Ownership

- [tools/profile.js](tools/profile.js): this board's names, references and build paths.
- [tools/power_on_settings.js](tools/power_on_settings.js): uniform settings entry, identical across boards.
- [tools/power_on_settings.json](tools/power_on_settings.json): this board's eight-switch presets, components and decode rules.
- [tools/render_gerber.py](tools/render_gerber.py): uniform entry that reads this board's Gerber settings from `profile.js`.
- `../tools/`: shared rebuild entry, HTML builder, template, profile index, PADS converter and Gerber renderer.

These board-local `tools/` files are build-time sources and may be omitted from
the Pages artifact. Shared tools remain a single copy outside this directory.
`profile.js` declares the exact `model` and `settingsSource` paths relative to
this board directory. The shared settings engine validates board identity and
interprets data rules; the entry contains no MA35D16-specific decoding logic.
Generated HTML embeds that engine/data rather than executing Node.js imports
in the browser.
Rebuilding uses the local `source/`, `build-data/` and `power-on-assets/` below;
the original download directory is no longer required.

## Board And Settings

The retained hardware inputs are under `source/`, board revision
V1.1. Its BOM names the MCU `MA35D16FJ(I)87C`; the deployment directory uses
the requested `ma35d16fj87c` identifier.

- SW7: eight boot switches, with six presets covering SPI NAND, SD1, and Raw NAND.
- CON2: USB-C 5V power; CON9: USB-C VCOM/UART0; CON10: USB-C USB0/NuWriter.
- CON5: microSD on the back; CON6 and CON7: RJ45 on the back.
- U11: QSPI0 SPI NAND; U12: Raw NAND; SW2: reset.

The board manual says Micro-USB for VCOM/USB0. The board BOM and
data-pad nets identify USB-C connectors; the interactive guide highlights
this discrepancy instead of assigning the wrong connector type.

Preset values follow the matching manual with explicit retained-PCB revision caveats, not a hardware certification.
Switch functions depend on the selected boot source. Verify I/O voltage and
device requirements on the physical board before powering or flashing it.

BOM values take precedence over ASCII Value properties. X2-X5 source-string
differences are recorded in [build-data/conversion-report.json](build-data/conversion-report.json).
70 NC/DNP/DNI items remain visible in the BOM as Not fitted.

## Gerber Rendering

The front/back images use retained solder-mask openings and silkscreen under
`source/Gerber/`, parsed with PyGerber 2.4.3. Leading zeros on numeric aperture
IDs are normalized in memory; original Gerber files remain unchanged.
All 1,826 sampled SMD pad centers match the PADS board after applying the
verified 254 mm CAM offset. Drill holes are drawn schematically from PADS
pad data. This is a location/assembly view, not manufacturing or DRC output.

Rendered PNGs, projection matrices, icon/license cache and `gerber-render-report.json`
are retained under this directory's `power-on-assets/`; they are not deployment
dependencies because the images and coordinates are embedded in the HTML.

## Retained Conversion Files

- [source/NuMaker-IoT-MA35D16FJ0 V11-0618.asc](source/NuMaker-IoT-MA35D16FJ0%20V11-0618.asc): PADS source.
- [source/BM_NUMAKER_IOT_MA35D16FJ0_V11.xls](source/BM_NUMAKER_IOT_MA35D16FJ0_V11.xls): supplied BOM.
- `source/Gerber/SolderMask-TOP.pho`, `SolderMask-BOT.pho`, `Silkscreen_TOP.pho`, and `Silkscreen_BOT.pho`: required renderer layers.
- [build-data/NuMaker-IoT-MA35D16FJ0 V11-0618.ibom.json](build-data/NuMaker-IoT-MA35D16FJ0%20V11-0618.ibom.json): retained Generic JSON.
- [build-data/conversion-report.json](build-data/conversion-report.json): BOM/source audit.
- `power-on-assets/board-front.png`, `board-back.png`, `projection.json`, `lucide-icons.json`, and `gerber-render-report.json`: views, coordinates, cache and render audit.
- [build-data/source-migration.json](build-data/source-migration.json): original paths and SHA256 values at migration time.

Native PCB/DSN files, PDFs, placement spreadsheets, complete manufacturing
layers and RAR archives are not program inputs and were not moved. Back them
up before deleting the original directory if you need the complete design.

## Rebuild From Workspace Root

Build dependencies: Python with `pygerber==2.4.3`, Pillow, jsonschema and xlrd;
Node.js; the existing InteractiveHtmlBom checkout for BOM regeneration.
All boards use the same `tools/render_gerber.py` file and CLI. The shared entry
reads the exact `boardJson`, `rendering.gerberDir`, `rendering.outputDir`, and
`rendering.camOffsetMm` from the profile. No `glob` selection is used.
Automatic bounding-box sizing produces the existing 1680 x 960 images; the
entry no longer contains a fixed board-specific size.

```powershell
python numaker-iot-ma35d16fj87c/tools/render_gerber.py --inspect
python tools/rebuild_board.py --board ma35d16fj87c --check
python tools/rebuild_board.py --board ma35d16fj87c
```

`--check` fully converts into temporary files, compares retained JSON, validates
Gerber alignment and the guide without changing deployed pages. Use
`--check --all` to verify all boards. Shared workspace tools and installed
dependencies remain required, but none of the three original download directories.

Normal rebuilds write only the guide and BOM HTML to this board's submodule
directory; JSON, reports and rendered assets remain here.
## Manual-Driven Generation

[Retained user manual](en-us--UM_NuMaker_IoT_MA35D1_A1_EN_Rev1.12.pdf): Rev 1.12, 2026-07-02, 45 PDF pages. SHA256: `e954423602a2f8d7a8a43ad02b2aa4a2c63b4800310d466c663f6af5e4f0fa6d`.

The settings authority is this matching board manual, not a legacy text file. 46 functional references have manual-page descriptions and verified PCB locations.

依 IoT-MA35D1-A1 Rev1.12 手冊核對，保留板檔為 V1.1；手冊另含 V2.4 支援 USB Host1 的新功能，不套用於此 V1.1。SPI NAND 預設 PG1 已修正為 1.8V。文件電源為 DC 插座，實際 CON2 為 USB-C；VCOM/USB0 亦依 PCB 接頭。沒有已實裝 eMMC，SD 卡不使用 8-bit。

Unknown values and actual population remain unverified where source data is missing. No runtime PDF fetch, physical-board certification or remote publication is implied.
