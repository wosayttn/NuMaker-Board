# NuMaker-M2354 Hardware Guide

This directory retains the non-IoT NuMaker-M2354 V1.1 inputs and build assets.
Only generated HTML belongs in the deployment submodule.

- [Published guide](../openbmc-gh-pages/cortex-m23/numaker-m2354/index.html): ICP / VCOM configuration.
- [Published BOM](../openbmc-gh-pages/cortex-m23/numaker-m2354/bom.html): interactive component locations.

Both pages embed scripts, styles, icons and board images. They work offline
without a server, CAD files or remote asset services.

## Verified Identity And Connections

Use the matching NuMaker-M2354_V1.1.zip, not the separate IoT-M2354 package.
The board text and schematic confirm V1.1 and M2354KJFAE / LQFP-128.

- Nu-Link2-Me is V1.0. ICEJ3 is its front-side Micro-USB ICP/VCOM connector.
- ICESW2 is a four-position DIP. Position 1 connects P50 to ICE_RX; position
  2 connects P51 to ICE_TX. The schematic labels PA7/P50 M2354_TXD and
  PA6/P51 M2354_RXD; both positions are prescribed ON by the manual's VCOM quick-start procedure.
- Positions 3 and 4 remain unspecified and retain the physical settings;
  position 4 has MSG_EN. No boot-source or security-world preset is invented.
- SW1 is target reset, connecting GND to P64 / nRESET. SW2 is a different
  user-input button on P24, not the programmer's VCOM switch.
- J2/HJ2 are target USB connectors, not the Nu-Link2-Me ICEJ3 programmer.

Actual GPIO multifunction selection, baud rate and serial data format follow
the firmware. No NuWriter scripts, unsupported bus modes or missing voltage
settings are invented. Source/software checks are not physical-hardware or
TRM certification. Removed scenario/footer warnings remain absent.

## Conversion And BOM Limitations

The original ASC is PADS V10 BASIC. Its drawing blocks include .REUSE.
instance annotations before geometry. The converter skips only that metadata
while preserving coordinates, piece counts and original file bytes; a focused
test verifies the outline transform. All 1,576 named routing endpoints match.

Conversion contains 170 components, 898 pads and 182 nets. No explicit PADS
component values are supplied, so all 170 values remain blank and separate.
Strict BOM import rejects reference VDDIO at worksheet row 4; the complete
workbook is retained unchanged and importBom is false. No reference, quantity
or footprint validation gate was weakened.

Gerber images are 1680 x 822 with a verified 254 mm CAM offset. All 401 front
and 211 back SMD centers align, and the wrong-origin candidate is rejected.
Both sides satisfy the unchanged minimum 100 samples / 97% gate. Back images
and popup crops use the same mirrored coordinate projection.

## Retained Inputs

- [Complete original ZIP](source/NuMaker-M2354_V1.1.zip): includes the assembly workbook and original DSN as well as inputs below.
- [PADS ASC](source/NUMAKER-M2354_V1.1-VX.asc), [BOM](source/NuMaker-M2354_V1.1_BOM.xlsx), [schematic](source/SCH_NUMAKER-M2354_V1.1.pdf), [Gerber RAR](source/NuMaker-M2354_V1.1-GBR.rar): exact original archive members.
- [Front mask](source/Gerber/sm001021.pho), [back mask](source/Gerber/sm002028.pho), [front silk](source/Gerber/sst001026.pho), [back silk](source/Gerber/ssb002029.pho): original layer names.
- [Source manifest](build-data/source-copy.json): nine SHA256 records, verified ZIP CRC, and exact-byte comparison of each selected RAR layer.
- [Generic JSON](build-data/NUMAKER-M2354_V1.1-VX.ibom.json), [conversion report](build-data/conversion-report.json), [render report](power-on-assets/gerber-render-report.json), [projection](power-on-assets/projection.json): retained conversion/alignment evidence.

Original archive files remain unchanged under schematics. Retain the complete
package for the native design/manufacturing project; extracted build inputs
alone do not replace it.

## Rebuild From The Workspace Root

- [tools/profile.js](tools/profile.js): identity, paths and references.
- [tools/power_on_settings.json](tools/power_on_settings.json): board-local preset and decode rules.
- [tools/power_on_settings.js](tools/power_on_settings.js) and [tools/render_gerber.py](tools/render_gerber.py): unchanged uniform tool entries.

```powershell
python numaker-m2354/tools/render_gerber.py --inspect
node tools/build_power_on_setting.js --board m2354 --verify-only
python tools/rebuild_board.py --board m2354 --check
python tools/rebuild_board.py --board m2354
```

Check mode converts in temporary files, compares the retained JSON, validates
alignment and verifies the guide without changing public HTML. Normal builds
write only this board's Guide/BOM HTML to the submodule; inputs, reports and
assets remain local. No commit or push is performed.
## Manual-Driven Generation

[Retained user manual](UM_NuMaker-M2354_EN_Rev1.pdf): Rev 1.00, 2020-12-25, 54 PDF pages. SHA256: `5673e9b86806a64d6e6ae7737337e337a11c7a5ceff0d26c8f9bbd394f26a355`.

Settings now derive from this matching manual, not a legacy settings text file. VCOM tables p.27 and quick start p.30 prescribe positions 1/2 ON; other physical settings are retained. 37 functional references have manual-page annotations and verified PCB locations.

手冊 Rev 1.00 的 ICEU2 MCU 標號與 PCB 不符；PCB 的 ICEU2 為 SPI 儲存，除錯 MCU 另依 ICEU1。SW1 是 Reset，SW2 是使用者鍵，不是 VCOM；擴充腳以 V1.1 板檔核對。

Unknown component values remain unchanged; reference mismatches, supply domains and physical assembly must still be checked. The manual's sample firmware/serial settings are not universal presets.
