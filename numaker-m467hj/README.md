# NuMaker-M467HJ Hardware Guide

This directory retains M467HJ inputs and build assets. Only generated HTML
belongs in the deployment submodule.

- [Published guide](../openbmc-gh-pages/cortex-m4/numaker-m467hj/index.html): ICP / UART0 VCOM configuration.
- [Published BOM](../openbmc-gh-pages/cortex-m4/numaker-m467hj/bom.html): interactive component locations.

Both pages embed their scripts, styles, icons and board images. They work
offline without a server, CAD files or remote asset services.

## Board Identity And Connections

The supplied archive and its internal folder are named M476HJ, but the ASC,
PCB, schematic and BOM member filenames, board text and order number identify
NuMaker-M467HJ V1.0. The original names are retained and the difference is
recorded visibly in the guide and in the source manifest. No package was renamed.

- U1 is M467HJHAN / LQFP-176, identified by the board text.
- Nu-Link2-Me is V1.0, not the V3.2 used on other boards.
- ICEJ3 is its front-side Micro-USB ICP/VCOM connector.
- ICESW2 is a four-position front DIP: position 1 connects COM_TX to ICE_RX;
  position 2 connects COM_RX to ICE_TX. Both are prescribed ON for VCOM.
- Positions 3 and 4 are unspecified and retained, not forced OFF; 4 has MSG_EN.
- RESET is target reset on TICERST; J2/J3 are target USB ports, not the programmer.

The guide follows the supplied ICP Programming Tool / Target series workflow.
It does not invent boot-source presets, NuWriter commands, UART baud/data
format or missing voltage/jumper settings. Removed scenario/footer warnings
remain absent. Source/software checks are not physical-hardware or TRM certification.

## Conversion And BOM Limitations

PADS V10 BASIC geometry contains 339 components, 1,470 pads and 310 nets.
All 2,254 named routed endpoints matched. Only X3 has an explicit PADS value
(12MHz); the other 338 values remain blank and separate.

The retained BOM has the older family title NuMaker-M460 Revision r1.0 and
contains VREF at sheet NUMAKER-M467HJ_V10 row 15. The strict importer does
not accept that non-numeric reference name, so BOM values are not imported.
The workbook is unchanged for reconciliation; no validation gate was relaxed.

Gerber views are 1680 x 1120, with a verified 254 mm CAM offset. All 734 front
and 341 back SMD pad centers match; the incorrect-origin candidate is rejected.
Both sides meet the standard minimum 100 samples / 97% gate. The back image,
hotspots and popup crops share the same mirrored projection.

## Retained Original Inputs

- [Complete original ZIP](source/en-us--HW_NuMaker-M476HJ_V1.0.zip): includes original PCB/DSN/assembly workbook in addition to the files below.
- [PADS ASC](source/NUMAKER-M467HJ_V1.0_LAYOUT-VX24.asc), [BOM](source/NUMAKER-M467HJ_V1.0_BOM.xlsx), [schematic](source/NUMAKER-M467HJ%20V1.0_SCHEMATIC.pdf), [Gerber ZIP](source/NUMAKER-M467HJ_V1.0_LAYOUT-GBR.zip): exact archive members.
- [Front mask](source/Gerber/sm001021.pho), [back mask](source/Gerber/sm004028.pho), [front silk](source/Gerber/sst001026.pho), [back silk](source/Gerber/ssb004029.pho): original layer names.
- [Source manifest](build-data/source-copy.json): nine SHA256 records and both verified ZIP CRC checks.
- [Generic JSON](build-data/NUMAKER-M467HJ_V1.0_LAYOUT-VX24.ibom.json), [conversion report](build-data/conversion-report.json), [render report](power-on-assets/gerber-render-report.json), [projection](power-on-assets/projection.json): retained conversion/alignment evidence.

Original files remain untouched under schematics. Keep the complete ZIP for
the native design/manufacturing project; extracted conversion inputs are not
a substitute for the complete archive.

## Rebuild From The Workspace Root

- [tools/profile.js](tools/profile.js): verified identity, references and paths.
- [tools/power_on_settings.json](tools/power_on_settings.json): M467HJ-specific preset/signal rules.
- [tools/power_on_settings.js](tools/power_on_settings.js) and [tools/render_gerber.py](tools/render_gerber.py): uniform shared-tool entries.

```powershell
python numaker-m467hj/tools/render_gerber.py --inspect
node tools/build_power_on_setting.js --board m467hj --verify-only
python tools/rebuild_board.py --board m467hj --check
python tools/rebuild_board.py --board m467hj
```

Check mode converts in temporary files, compares retained JSON, validates
Gerber alignment and verifies the guide without changing deployment HTML.
Normal rebuilds write only this board's Guide/BOM HTML to the submodule;
sources, reports and assets remain local. No commit or push is performed.
## Manual-Driven Generation

[Retained user manual](en-us--UM_NuMaker-M467HJ_EN_Rev1.00.pdf): Rev 1.00, 2022-06-28, 66 PDF pages. SHA256: `902dec16d5ee8ab72fb556fe2b8c94ce1fd11307b072315a316ed84c3d119627`.

Settings now derive from this matching manual, not a legacy settings text file. VCOM tables p.30 and quick start p.34 prescribe positions 1/2 ON; other physical settings are retained. 38 functional references have manual-page annotations and verified PCB locations.

匹配手冊封面為 M467HJ，但頁眉留有 M031KG 舊字樣；手冊 ICEU2 MCU 錯號依實際板檔區分，USB 接頭採 PCB Micro-AB，不套用新款 USB-C 名稱。

Unknown component values remain unchanged; reference mismatches, supply domains and physical assembly must still be checked. The manual's sample firmware/serial settings are not universal presets.
