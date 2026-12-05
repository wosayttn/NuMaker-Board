# NuMaker-M2L31KI Hardware Guide

This directory retains the original V3.0 package, source data and build assets.
Only generated HTML belongs in the deployment submodule.

- [Guide](../openbmc-gh-pages/cortex-m23/numaker-m2l31ki/index.html): ICP / UART0 VCOM settings.
- [Interactive BOM](../openbmc-gh-pages/cortex-m23/numaker-m2l31ki/bom.html): component locations.

Both pages embed scripts, styles, icons and images and work offline without
a server or external assets. No commit or push has been performed.

## Verified Identity And Connections

Gerber silkscreen and the schematic identify NuMaker-M2L31KI V3.0 and
Nu-Link2-Me V3.0. The retained ASC instead labels PCB V2.3 and Nu-Link V3.1,
including its JOBNAME and CAM directory. These source discrepancies remain
visible in the guide; no original labels or file headers are rewritten.
Explicit output metadata uses the verified Gerber/schematic V3.0 identity.
All actual front/back pads match, but component values across revisions are
not assumed identical. Position geometry comes from the older ASC.

- U1 is M2L31KIDAE / LQFP-128, confirmed by the schematic.
- ICEJ4 is front-side Nu-Link USB-C, with D+/D- and USB_HS_VBUS nets.
  ICEJ3 is a 2x5 debug header, not the USB connector.
- ICESW2 position 1 joins U1.118 MCU_TX to ICE_RX; position 2 joins U1.119
  MCU_RX to ICE_TX. Schematic page 2 labels PB.13/P118 UART0 TX and
  PB.12/P119 UART0 RX. Both switches are prescribed ON.
- Positions 3/4 are unspecified and retain physical settings; position 4
  has MSG_EN. No boot-source or supply-voltage presets are invented.
- SW1 connects GND to TICERST / U1.64 P64 / nRESET. SW2 is a separate supply
  switch and ICESW1 is a separate programmer button, not the VCOM DIP.

Actual GPIO multiplexing, baud rate and serial format depend on firmware.
Source/software checks are not physical-hardware or TRM certification.

## Conversion And BOM Limitations

Original PADS V9.5 BASIC geometry contains 180 components, 836 pads and
198 nets. All 1,178 named routing endpoints match. No explicit PADS values
are supplied, so all 180 values stay blank and are not grouped together.

The BOM uses the header spelling PCB footrint. The shared importer recognizes
that exact alias in memory while retaining first-column precedence and all
reference, duplicate, quantity and footprint checks. The real workbook then
fails on VBUS_20V at worksheet NUMAKER_M2L31KI_V3.0_SCHEMATIC row 8.
The workbook is preserved unchanged; importBom is false.

Back-side SMD-only sampling has 89/89 matches, below the minimum 100 samples.
The existing all-pads mode uses only actual SMD/through-hole pads: front
747/747 and back 298/298 match at independently verified CAM offset 254 mm.
The wrong-origin control is rejected, and the unchanged minimum 100 samples /
97% gate passes on both sides. Images are 1680 x 770 with mirrored back-side
projection. They are location guidance, not manufacturing or DRC outputs.

## Retained Inputs

- [Complete original ZIP](source/en-us--NuMaker_M2L31KI_V3.0.zip): retains native PCB, DSN and assembly workbook too.
- [PADS ASC](source/NuMaker_M2L31KI_V3.0_Layout.asc), [BOM](source/NuMaker_M2L31KI_V3.0_BOM.xlsx), [schematic](source/NuMaker_M2L31KI_V3.0_Schematic.pdf), [Gerber RAR](source/NuMaker_M2L31KI_V3.0-GBR.rar).
- [Front mask](source/Gerber/sm001021.pho), [back mask](source/Gerber/sm002028.pho), [front silk](source/Gerber/sst001026.pho), [back silk](source/Gerber/ssb002029.pho): original names and bytes.
- [Source manifest](build-data/source-copy.json): nine SHA256 records, ZIP CRC and exact selected RAR member comparison.
- [Generic JSON](build-data/NuMaker_M2L31KI_V3.0_Layout.ibom.json), [conversion report](build-data/conversion-report.json), [render report](power-on-assets/gerber-render-report.json), [projection](power-on-assets/projection.json).

Original schematics archives remain untouched. Retain the complete package;
extracted build inputs alone do not replace the native design project.

## Rebuild From The Workspace Root

- [tools/profile.js](tools/profile.js): identity, paths and references.
- [tools/power_on_settings.json](tools/power_on_settings.json): preset and decode rules.
- [tools/power_on_settings.js](tools/power_on_settings.js) and [tools/render_gerber.py](tools/render_gerber.py): uniform shared-tool entries.

```powershell
python numaker-m2l31ki/tools/render_gerber.py --inspect
node tools/build_power_on_setting.js --board m2l31ki --verify-only
python tools/rebuild_board.py --board m2l31ki --check
python tools/rebuild_board.py --board m2l31ki
```

Check mode uses temporary conversion outputs, compares retained JSON and
verifies assets/HTML without changing deployment. Normal rebuild writes only
this board's Guide/BOM HTML to the submodule; sources and assets stay local.
## Manual-Driven Generation

[Retained user manual](en-us--UM_NuMaker-M2L31KI_EN_Rev1.00.pdf): Rev 1.00, 2024-06-20, 50 PDF pages. SHA256: `048f8d5637ecb9bab50e19847703fc63bd04ebb63210388dc38318c03b6186b6`.

Settings now derive from this matching manual, not a legacy settings text file. VCOM tables p.27 and quick start p.31 prescribe positions 1/2 ON; other physical settings are retained. 36 functional references have manual-page annotations and verified PCB locations.

手冊 Rev 1.00 使用 ICEJ2 名稱，但保留板檔的 Nu-Link USB-C 為 ICEJ4，ICEJ3 是偵錯排針；Gerber V3.0 與 ASC V2.3 的版本差異保留。第 4 位 MSG_EN 的功能依 p.27，VCOM 預設不強制改動它。

Unknown component values remain unchanged; reference mismatches, supply domains and physical assembly must still be checked. The manual's sample firmware/serial settings are not universal presets.
