# MA35D03F80 GitHub Pages Deployment

This directory retains conversion sources and build assets. Generated HTML is
written to `../openbmc-gh-pages/cortex-a35/numaker-iot-ma35d03f80/`; publish the submodule,
not this source directory. Local build tools do not commit or push remotely.

## Pages

- [Published guide](../openbmc-gh-pages/cortex-a35/numaker-iot-ma35d03f80/index.html): interactive boot settings and location popups.
- [Published BOM](../openbmc-gh-pages/cortex-a35/numaker-iot-ma35d03f80/bom.html): all 615 board footprints and 479 nets.

Legacy board-local HTML snapshots and their empty BOM directory were removed
after synchronization and output migration. Only the submodule retains HTML.

Images, JavaScript, CSS, and icons are embedded. Board-local `tools/` contains
build-only sources and may be excluded from the Pages artifact. Shared tools
remain under the workspace-root `tools/` directory.

## Verified Board Mapping

PADS and BOM inputs are retained under this directory's `source/`.
The board filename/title identify MA35D03F80 V1.1, while the BOM lists MCU
`MA35D03F864C`. Confirm the actual mounted device before hardware-specific use.

- SW7: eight boot switches, six presets for SPI NAND, SD1 and Raw NAND.
- CON1: USB-C 5V power; CON3: Micro-USB USB0; CON9: Micro-USB VCOM.
- CON7/CON37: front-side RJ45 connectors.
- CON32: SD1 full-size SD card; CON34: SD0 microSD. Do not apply the SD1 preset
  to CON34 just because the BOM assembly notes mention installing a microSD card.
- U11: QSPI0 SPI NAND; U12: Raw NAND; SW2: reset.
- J63 pins 1/2/3: UART6_RXD_RS232 / UART6_RXD / UART6_RXD_RS485. The supplied
  instructions require pins 1-2 shorted for RS-232 SOL.

All listed operation components are on the front. The back image remains
available for board inspection, without invented back-side operation markers.

SD 8-bit is explicitly Not supported in the matching user manual. Presets
follow its tables with retained-PCB caveats, not a physical-hardware certification. Power off before
changing switches or jumpers, and verify I/O-voltage requirements on the board.

## BOM Limitations

The primary BOM worksheet provides 575 reference records. 574 values were
applied after footprint checks; 40 board footprints have no BOM record, and
J14's footprint name differs (`HEADER 8x1` versus `HEADER-8`). These 41 values
remain blank and separate in the BOM; no electrical value is guessed.

The workbook contains side-by-side comparison columns and a History worksheet.
The primary structured BOM is used; History edits are not automatically applied.
Three assembly-only items (plastic supports, J68/J63 jumpers, and microSD
installation) are recorded separately instead of treated as PCB references.
BOM values take precedence over ASCII values; X2/X4/X5/X6 source strings differ.
Full details are in [build-data/conversion-report.json](build-data/conversion-report.json).
Do not use this partial BOM for purchasing without source reconciliation.

## Gerber Rendering

The four required Gerber layers are retained under `source/Gerber/`. The renderer
uses strict PyGerber 2.4.3 parsing and only normalizes numeric aperture IDs
with leading zeros in memory. Retained Gerber file contents are unchanged;
the original ZIP is not required by the build.

The verified CAM offset is 254 mm: all 1,194 front and 629 back sampled SMD
centers match solder-mask openings. The board is approximately 143 x 106 mm;
embedded images are 1680 x 1245. Silkscreen/mask data provide the location view;
drill holes are schematic PADS geometry, not manufacturing or DRC output.

Rendered PNGs, coordinate matrices, icon/license cache and render report are
retained under this directory's `power-on-assets/`.

## Retained Conversion Files

- [source/NUMAKER-IOT-MA35D03F80_V11.asc](source/NUMAKER-IOT-MA35D03F80_V11.asc): PADS source.
- [source/BOM_NuMaker-IOT-MA35D03F80_V11_20250515.xls](source/BOM_NuMaker-IOT-MA35D03F80_V11_20250515.xls): supplied BOM.
- `source/Gerber/SolderMask-TOP.pho`, `SolderMask-BOT.pho`, `Silkscreen_TOP.pho`, and `Silkscreen_BOT.pho`: actual renderer inputs.
- [build-data/NUMAKER-IOT-MA35D03F80_V11.ibom.json](build-data/NUMAKER-IOT-MA35D03F80_V11.ibom.json): retained Generic JSON used by the guide/renderer.
- [build-data/conversion-report.json](build-data/conversion-report.json): BOM/source audit.
- `power-on-assets/board-front.png`, `board-back.png`, `projection.json`, `lucide-icons.json`, and `gerber-render-report.json`: board views, coordinates, cache and rendering audit.
- [build-data/source-migration.json](build-data/source-migration.json): original paths and SHA256 values at migration time.

The original download directory is not needed by the program. Native PCB/DSN,
PDFs, placement spreadsheets, complete manufacturing layers and ZIP archives
were not moved because this pipeline does not read them. Back them up before
deleting the original directory if you need the full design/manufacturing project.

## Tools And Rebuild

- [tools/profile.js](tools/profile.js): names, references and build paths.
- [tools/power_on_settings.js](tools/power_on_settings.js): uniform settings entry, identical across boards.
- [tools/power_on_settings.json](tools/power_on_settings.json): board-specific presets, component definitions and SD restrictions.
- [tools/render_gerber.py](tools/render_gerber.py): uniform entry that loads this board's rendering settings from `profile.js`.

Build requirements: Node.js; Python with jsonschema, xlrd, Pillow and
`pygerber==2.4.3`; existing InteractiveHtmlBom checkout.
The settings entry reads the exact `settingsSource` declared in `profile.js`.
Shared root tools interpret the JSON and reject mismatched board identity or
switch count. The data retains this board's SD 8-bit Not supported status;
no board-specific decoding code is needed in the entry. Browser HTML embeds
the shared engine/data and does not fetch this build-time JSON at runtime.
The shared entry reads `boardJson`, `rendering.mode`, `rendering.gerberDir`,
`rendering.outputDir`, and `rendering.camOffsetMm` from the profile.
Image dimensions are derived from the board bounding box unless the profile
explicitly supplies `rendering.dimensions`; paths/dimensions are not hardcoded
in the entry script.
From the workspace root:

```powershell
python tools/rebuild_board.py --board ma35d03f80 --check
python tools/rebuild_board.py --board ma35d03f80
```

`--check` fully converts into temporary files, compares board JSON, validates
local Gerber alignment and the guide without overwriting deployed pages.
Normal rebuilds write only the guide and BOM HTML to this board's submodule
directory; JSON, reports and rendered assets remain here. Use `--check --all`
to validate all four boards. Shared `tools/` and installed
dependencies are still required; no original download directory is required.
## Manual-Driven Generation

[Retained user manual](en-us--UM_NuMaker_IoT_MA35D0_A1_EN_Rev1.03.pdf): Rev 1.02, 2025-05-14, 50 PDF pages. SHA256: `098f6efff9952c12f32703e5cbbfac59c6c5c812bd76f49f9a18c76be1eb524e`.

The settings authority is this matching board manual, not a legacy text file. 54 functional references have manual-page descriptions and verified PCB locations.

依 MA35D0-A1 手冊（檔名 Rev1.03，但文件封面實為 Rev1.02）核對。SPI NAND 的 QSPI0 為 1.8V，舊預設 PG1 已修正；p.19/20 的『只有 SD0』與 p.25/26 的 SD1 不符，保留兩個實際卡槽。手冊型號／電壓／部分路由與保留 V1.1 PCB 有差異，依實板確認。

Unknown values and actual population remain unverified where source data is missing. No runtime PDF fetch, physical-board certification or remote publication is implied.
