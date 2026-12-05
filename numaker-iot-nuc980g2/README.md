# NuMaker-IIoT-NUC980G2 Hardware Guide

[Guide](../openbmc-gh-pages/arm9/numaker-iot-nuc980g2/index.html) | [Interactive BOM](../openbmc-gh-pages/arm9/numaker-iot-nuc980g2/bom.html)

This directory retains conversion sources and build assets. Generated HTML is
written to `../openbmc-gh-pages/arm9/numaker-iot-nuc980g2/`; publish the submodule,
not this source directory. No commit or push is performed by the local build.
Legacy board-local HTML snapshots and their empty BOM directory were removed
after synchronization and output migration. Only the submodule retains HTML.

## Source And Verified Mapping

The supplied package is `NuMaker-IIoT-NUC980G2`, shared G1/G2 V1.1 artwork and
BOM. Its BOM specifies SoC `NUC980DK71YC`; the artwork also labels other G1/G2
variants. The guide identifies the user's requested G2, not an automatically
selected first silkscreen variant. Verify the actually mounted hardware.

- SW1: two-position boot DIP; switch 1 is PG0 and switch 2 is PG1.
- CON9: USB-C USB Device/NuWriter; CON4: USB-C VCOM through NUC123 USB-UART.
  These connector roles are confirmed by the matching G2 manual and PCB.
- CON5: front-side RJ45; CON8: back-side microSD.
- U8: front-side W25N01GVZEIG SPI NAND; K3: NRESET button.
- R26/R27: back-side PG8/PG9 pull-down solder options, not user DIP switches.
  R27 is 10K in the BOM; R26 has no supplied BOM record/value.

The guide does not invent a separate power connector not specified by the
matching board manual. Disconnect all power sources before switch or solder changes.

## Boot Evidence And Unresolved Condition

The matching G2 user manual Rev 1.03 p.11/21 defines the following order. The old artwork/text interpretation swapped the middle two modes; the manual table is now the settings authority:

| Boot source | SW1_1 | SW1_2 |
| --- | --- | --- |
| QSPI Flash_0 | OFF (1) | OFF (1) |
| NAND Flash | ON (0) | OFF (1) |
| SD/eMMC | OFF (1) | ON (0) |
| USB | ON (0) | ON (0) |

ON is LOW/0 and OFF is HIGH/1, unlike the MA35 boards. Five manual source choices are available; NAND/NOR require matching hardware and QSPI straps, not invented fitted-device claims.

SW1 both OFF selects QSPI, not a certified SPI subtype. The attached table
`DRW77521481` selects SPI NAND 1-bit only with PG8/PG9 at 0 through the R26/R27
assembly options. R26 is missing from the BOM, so the guide visibly requires
physical assembly verification before assuming SPI NAND boot. No TRM or
physical-board certification was performed. Full transcribed source evidence
is retained in [build-data/boot-evidence.json](build-data/boot-evidence.json).

## NuWriter Workflow

The guide gives manual-derived USB ISP/source wiring. NuWriter tools and compatible G2/DDR images must be supplied separately; GUI/version-specific commands from the deleted legacy text are not generation inputs.

## BOM And Artwork Limitations

The PADS V10 board has 331 footprints, 1,169 pads and 279 nets. All 1,630 named
routing endpoints matched the transformed decal terminals. The XLSX BOM has
288 reference records; 284 values were applied after footprint checks.
43 board-only records plus four footprint-name disagreements (M1/D1/D2/F2)
leave 47 values unavailable; none are guessed. Three no-footprint assembly
rows, including jumper placement notes, are recorded separately.
X4 also differs between ASCII (12MHz) and BOM (25MHz).
See [build-data/conversion-report.json](build-data/conversion-report.json).

V10-specific line-style and round-corner/drill fields are parsed separately.
Only outer copper tracks are included in the BOM; pours, vias/internal copper
are not converted. Geometry/fonts and drill rendering are schematic, not DRC
or manufacturing data. Do not use this partial BOM for purchasing without
source reconciliation.

## Gerber And Retained Inputs

Original input files are copied, not moved; the complete source package,
assembly spreadsheet, schematic PDFs/DSN/native PCB and ZIP remain unchanged.

- [source/NuMaker-IIoT-NUC980(G1_G2)_V11.asc](source/NuMaker-IIoT-NUC980%28G1_G2%29_V11.asc)
- [source/NuMaker-IIoT-NUC980(G1_G2)_V11 BOM.xlsx](source/NuMaker-IIoT-NUC980%28G1_G2%29_V11%20BOM.xlsx)
- Gerber originals in `source/Gerber/`: `sm001021.pho`, `sm002028.pho`,
  `sst001026.pho`, `ssb002029.pho`; explicit mask/silk names are in the profile.
- [build-data/NUC980G2.ibom.json](build-data/NUC980G2.ibom.json) and conversion/source evidence.
- [build-data/source-copy.json](build-data/source-copy.json): copy provenance and SHA256.
- `power-on-assets/`: board PNGs, projection matrix, icon/license cache and render report.

Strict PyGerber parsing verified the 254 mm CAM offset: all 626 front and
372 back SMD centers hit actual mask openings. Incorrect candidates fail.
The final nonblank 1680 x 979 views use the real board aspect ratio, clip
off-board fabrication notes, and mirror the back side. Leading zeros in numeric
aperture IDs are normalized in memory only. These are location/assembly views.

## Shared Tools And Rebuild

- [tools/profile.js](tools/profile.js): paths, original Gerber names, GUI steps and caveats.
- [tools/power_on_settings.json](tools/power_on_settings.json): active-low numeric rules/presets.
- [tools/power_on_settings.js](tools/power_on_settings.js) and [tools/render_gerber.py](tools/render_gerber.py): uniform entries.

Use workspace shared tools, Node.js and Python with jsonschema, xlrd, openpyxl,
Pillow, pygerber==2.4.3 and the existing InteractiveHtmlBom checkout.
From workspace root:

```powershell
python tools/rebuild_board.py --board nuc980g2 --check
python tools/rebuild_board.py --board nuc980g2
```

`--check` converts in temporary files and validates without overwriting deployed
HTML. Runtime pages embed code, images and icons; source/tools/build data are
not browser dependencies. Keep them for rebuilding; do not publish source
inputs merely because they are stored alongside the Pages-ready output.

Normal rebuilds write only the guide and BOM HTML to this board's submodule
directory; JSON, reports and rendered assets remain here.
## Manual-Driven Generation

[Retained user manual](en-us--UM_NuMaker_IIoT_NUC980G2_EN_Rev1.03.pdf): Rev 1.03, 2023-12-22, 46 PDF pages. SHA256: `a9391ffa96a4da4f6ece74d748514a9ba35226a9712f90f2a2097f37b16016d0`.

The settings authority is this matching board manual, not a legacy text file. 55 functional references have manual-page descriptions and verified PCB locations.

設定依 G2 Rev1.03 p.11-12、21；SW1.1/2 順序為 USB ON/ON、SD OFF/ON、NAND ON/OFF、QSPI OFF/OFF，舊 SD/NAND 解讀已修正。QSPI 子類型及位寬須查 R26/R27，非由 DIP 單獨保證。手冊 K2 Reset 舊字樣以 PCB 真實 K3 核對。

Unknown values and actual population remain unverified where source data is missing. No runtime PDF fetch, physical-board certification or remote publication is implied.
