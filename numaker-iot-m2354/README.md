# NuMaker-IoT-M2354 Hardware Guide

This directory retains the IoT-M2354 V1.1 sources and build assets, separate
from the ordinary NuMaker-M2354 board. Only generated HTML is deployed.

- [Guide](../openbmc-gh-pages/cortex-m23/numaker-iot-m2354/index.html): ICP / UART0 VCOM settings.
- [Interactive BOM](../openbmc-gh-pages/cortex-m23/numaker-iot-m2354/bom.html): component locations.

Both pages embed their scripts, styles, icons and images and work offline
without a server or external assets. No commit or push has been performed.

## Verified Identity And Connections

The matching NuMaker-IoT-M2354_V1.1 package, PCB text and schematic identify
M2354KJFAE / LQFP-128 at U4 and Nu-Link2-Me V1.0.

- ICEJ3 is the front-side Nu-Link Micro-USB ICP/VCOM connector; J2 is target USB.
- ICESW2 is a four-position DIP. Position 1 joins U4.125 MCU_TX to ICE_RX;
  position 2 joins U4.126 MCU_RX to ICE_TX. Schematic page 2 labels these
  UART0_TXD/P125 and UART0_RXD/P126. Both positions are prescribed ON.
- Positions 3/4 are unspecified and retain physical settings; position 4
  has MSG_EN. They are not inferred boot-source or security-world settings.
- SW1 connects GND to U4.64 P64 / nRESET and resets the target MCU.
- This IoT board does not use the ordinary M2354's U1 / P50 / P51 mapping.
  WiFi UART4 on P48/P49 is not the Nu-Link UART0 VCOM connection.

Actual GPIO multiplexing, baud rate and serial format follow the firmware.
These source/software checks do not certify physical hardware or TRM behavior.

## Conversion And Limitations

Original PADS V10 BASIC geometry contains 201 components, 869 pads and 214
nets. All 1,200 named route endpoints match. No explicit component values
are supplied, so all 201 values stay blank and are not grouped together.
Strict BOM import rejects VDDIO at worksheet row 6. The workbook is retained
unchanged and importBom is false; no validation gate was weakened.

Gerber images are 1680 x 945 at independently verified CAM offset 254 mm.
All 514 front and 186 back SMD samples align; an incorrect origin is rejected.
The unchanged minimum 100 samples / 97% gate passes on both sides. Back images
and popup selection boxes use the same mirrored projection. These images are
location guidance, not manufacturing or DRC outputs.

## Retained Inputs

- [Complete original ZIP](source/NuMaker-IoT-M2354_V1.1.zip): retains assembly workbook and DSN too.
- [PADS ASC](source/NUMAKER-IOT-M2354_V1.1-VX.asc), [BOM](source/NUMAKER-IOT-M2354_V1.1_BOM.xlsx), [schematic](source/Sch_NuMaker-IoT-M2354_V1.1.pdf), [Gerber RAR](source/NUMAKER-IOT-M2354_V1.1-GBR.rar).
- [Front mask](source/Gerber/sm001021.pho), [back mask](source/Gerber/sm002028.pho), [front silk](source/Gerber/sst001026.pho), [back silk](source/Gerber/ssb002029.pho): original names and bytes.
- [Source manifest](build-data/source-copy.json): nine SHA256 records, ZIP CRC and exact selected RAR member verification.
- [Generic JSON](build-data/NUMAKER-IOT-M2354_V1.1-VX.ibom.json), [conversion report](build-data/conversion-report.json), [render report](power-on-assets/gerber-render-report.json), [projection](power-on-assets/projection.json).

Original schematics archives remain untouched. Retain the complete package;
the extracted build inputs alone do not replace a native design project.

## Rebuild From The Workspace Root

- [tools/profile.js](tools/profile.js): board identity, paths and references.
- [tools/power_on_settings.json](tools/power_on_settings.json): source-derived preset and decode rules.
- [tools/power_on_settings.js](tools/power_on_settings.js) and [tools/render_gerber.py](tools/render_gerber.py): uniform shared-tool entries.

```powershell
python numaker-iot-m2354/tools/render_gerber.py --inspect
node tools/build_power_on_setting.js --board iotm2354 --verify-only
python tools/rebuild_board.py --board iotm2354 --check
python tools/rebuild_board.py --board iotm2354
```

Check mode uses temporary conversion outputs, compares retained JSON and
verifies assets/HTML without changing deployment files. Normal rebuild writes
only this board's Guide/BOM HTML to the submodule; sources/assets stay local.
## Manual-Driven Generation

[Retained user manual](UM_NuMaker-IoT-M2354_EN_Rev1.00.pdf): Rev 1.00, 2021-07-16, 54 PDF pages. SHA256: `3042f77a6f206bdd10a03f862b6af7037aaadf3269093f95c000b85d81b96c5c`.

Settings now derive from this matching manual, not a legacy settings text file. VCOM tables p.26 and quick start p.29 prescribe positions 1/2 ON; other physical settings are retained. 47 functional references have manual-page annotations and verified PCB locations.

採 IoT-M2354U/C 共用手冊，實際無線模組型號／裝配需核對；目標 MCU 為 U4，不是一般 M2354 的 U1。LED 圖文與 ICEU2 標號有舊字樣，依實際 PCB 網路核對。

Unknown component values remain unchanged; reference mismatches, supply domains and physical assembly must still be checked. The manual's sample firmware/serial settings are not universal presets.
