# NuMaker-M5531 Hardware Guide

This directory retains NuMaker-M5531 V1.0 sources and build assets. Only the
generated HTML belongs in the deployment submodule.

- [Published guide](../openbmc-gh-pages/cortex-m55/numaker-m5531/index.html): ICP and UART0 VCOM setup.
- [Published BOM](../openbmc-gh-pages/cortex-m55/numaker-m5531/bom.html): interactive component locations.

Both HTML pages embed their scripts, styles, icons, and board images. They
work offline without a server or the original CAD/Excel files.

## Verified References And Settings

- `ICEJ2`: USB-C connector on Nu-Link2-Me V3.2; connect the PC here for ICP and VCOM.
- `ICESW2`: four-position DIP on the front side. Set positions 1 and 2 ON.
- Position 1 connects `MCU_TX` to `ICE_RX`; position 2 connects `MCU_RX` to `ICE_TX`.
- Positions 3 and 4 are unspecified by the manual's VCOM quick-start procedure. The guide displays
  them as retained hardware states, not OFF. Position 4 has the `MSG_EN` net.
- `U1`: M5531 target MCU; `RESET` connects to `TICERST`.
- `J12` and `J13` are target USB connectors, not the Nu-Link2-Me ICP/VCOM port.

The guide follows the matching manual's VCOM and SWD/ICP wiring procedure. It does not
invent boot-source presets, NuWriter batch commands, UART baud rate, data
format, or voltage/jumper settings absent from the source. Software checks
do not certify the physical hardware or TRM behavior.

## Retained Inputs

Inputs were copied byte-for-byte from `schematics/NuMaker-M5531/`; originals
remain untouched. SHA256 comparisons passed for the ASC, BOM and Gerber ZIP.
The ZIP CRC and exact bytes of all four extracted layers were also verified.

- [source/NuMaker-M5531_V10-0709.asc](source/NuMaker-M5531_V10-0709.asc): PADS V2007 BASIC-250L placement and geometry.
- [source/複本 NUMAKER-M5531_V10_BOM.xlsx](source/複本%20NUMAKER-M5531_V10_BOM.xlsx): original optional BOM, retained for reconciliation.
- [source/NuMaker_M5531_V10_Gerber.zip](source/NuMaker_M5531_V10_Gerber.zip): complete original Gerber archive.
- [source/Gerber/SolderMask-TOP.pho](source/Gerber/SolderMask-TOP.pho) and [source/Gerber/SolderMask-BOT.pho](source/Gerber/SolderMask-BOT.pho): extracted mask layers.
- [source/Gerber/Silkscreen_TOP.pho](source/Gerber/Silkscreen_TOP.pho) and [source/Gerber/Silkscreen_BOT.pho](source/Gerber/Silkscreen_BOT.pho): extracted silkscreen layers.
- [build-data/NuMaker-M5531_V10-0709.ibom.json](build-data/NuMaker-M5531_V10-0709.ibom.json): retained Generic JSON.
- [build-data/conversion-report.json](build-data/conversion-report.json): conversion evidence and limitations.
- [power-on-assets/gerber-render-report.json](power-on-assets/gerber-render-report.json): Gerber alignment evidence.
- [power-on-assets/projection.json](power-on-assets/projection.json): shared image/hotspot/crop transforms.

The conversion contains 208 components, 997 pads and 234 nets; all 1,446 named
routing endpoints matched. The 1680 x 746 Gerber images use a verified 254 mm
CAM offset: all 517 front and 159 back SMD samples align. The back is mirrored.

The BOM contains references such as `RESET` and assembly annotations such as
`ICEJPR2(1-2)` that the strict importer does not support. Its values were not
imported; all 208 unknown component values remain blank rather than guessed.
`importBom: false` preserves that choice during rebuilds. The workbook is
retained unchanged, and no parser or quantity-validation gate was weakened.

Native PCB/DSN files, schematic PDFs and placement sheets remain in the
original hardware directory. Retain them for the complete design project;
the inputs here are not a substitute for that archive.

## Rebuild From The Workspace Root

Board-specific paths, labels and workflow live in [tools/profile.js](tools/profile.js).
[tools/power_on_settings.json](tools/power_on_settings.json) owns the preset and
signal rules. The [settings entry](tools/power_on_settings.js) and
[render entry](tools/render_gerber.py) are identical to the other boards and
delegate to shared root tools.

```powershell
python numaker-m5531/tools/render_gerber.py --inspect
node tools/build_power_on_setting.js --board m5531 --verify-only
python tools/rebuild_board.py --board m5531 --check
python tools/rebuild_board.py --board m5531
```

`--check` converts into temporary files, compares the retained JSON, validates
Gerber alignment and checks the guide without overwriting deployed HTML.
Normal rebuilds write only this board's guide/BOM HTML to the submodule;
sources, reports and assets remain here. No remote publication is performed.
## Manual-Driven Generation

[Retained user manual](en-us--UM_NuMaker-M5531_EN_Rev1.01.pdf): Rev 1.01, 2025-10-08, 55 PDF pages. SHA256: `86f497cb5b2cb6b8d6323cd566190e6c2ded01ba82bbd482164b511cbca00251`.

Settings now derive from this matching manual, not a legacy settings text file. VCOM tables p.27 and quick start p.31 prescribe positions 1/2 ON; other physical settings are retained. 36 functional references have manual-page annotations and verified PCB locations.

手冊 Rev 1.01 p.9/27 把 Reset 稱 J1，但實際 J1 為 SWD 排針，按鍵是 RESET；照片 LED 標示亦有舊字樣。接線與位置依 V1.0 PCB。

Unknown component values remain unchanged; reference mismatches, supply domains and physical assembly must still be checked. The manual's sample firmware/serial settings are not universal presets.
