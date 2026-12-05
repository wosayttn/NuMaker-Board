# NuMaker-X-M55M1D Hardware Guide

This directory retains the three-board assembly's sources and build assets. Public HTML is
written only to the deployment submodule.

- [Published guide](../openbmc-gh-pages/cortex-m55/numaker-x-m55m1d/index.html): ICP and UART0 VCOM setup.
- [Published BOM](../openbmc-gh-pages/cortex-m55/numaker-x-m55m1d/bom.html): interactive component locations.

The guide and BOM embed their scripts, styles, icons and board images. They
work offline without a server, original CAD files or remote asset services.

## Three-Board Assembly

NuMaker-X-M55M1D consists of NuMaker-X-M55M1, CMOS-720p V1.0 and
NuMaker-TFT-LCD5 V1.2. The guide embeds six independent front/back Gerber
views and twelve board-scoped locations. Board selection preserves ICP/VCOM
states; references select their own board/side. These are individual PCB
views, not an inferred physical mounting layout.

Mainboard CON1 carries CCAP/CMOS signals for camera CON1 (24 pins); mainboard
CON2 carries LCD data/control signals for LCD CON1 (64 pins). Camera VC1 is
the 24-pin sensor FPC, with no certified sensor variant. LCD CON2/CON3 are
display/control FPCs. LCD J1 is USB_VBUS, not the ICP/VCOM port.

The assembly-specific [renderer](tools/render_assembly_gerber.py) verifies
every pad center on both sides, including through-holes, non-collinear points
and rejection of two wrong-origin controls. CMOS matches all 58/135 samples
at 25.4 mm; LCD matches all 70/232 samples at 254 mm. This does not lower the
shared 100-sample/97% gate. JSON/Gerber hashes in render reports reject stale
assets. The mainboard PNGs/projection remained byte-identical after extraction
of the shared side compositor.

CMOS has 57 components; LCD has 56. Their component values remain unknown.
The LCD BOM fails strict quantity validation at sheet
NUMAKER-TFT-LCD5_V12_SCHEMAITC row 16, so it is preserved but not imported.
Temporary daughterboard BOM HTML is not added to the public package.

- [tools/assembly.json](tools/assembly.json): board identities, paths and references.
- [build-data/assembly-source-copy.json](build-data/assembly-source-copy.json): thirteen verified original/extracted SHA256 records; both ZIP CRC checks passed.
- [CMOS geometry](build-data/assembly/cmos-720p/CMOS-720p.ibom.json) and [LCD geometry](build-data/assembly/numaker-tft-lcd5/NUMAKER-TFT-LCD5_V12-0517.ibom.json): retained daughterboard baselines.
- [CMOS render report](power-on-assets/assembly/cmos-720p/gerber-render-report.json) and [LCD render report](power-on-assets/assembly/numaker-tft-lcd5/gerber-render-report.json): alignment evidence.
- [LCD BOM](source/assembly/numaker-tft-lcd5/NUMAKER-TFT-LCD5_V12-BOM.xlsx): unchanged, not imported.

## Identity And Verified References

The deployment uses the requested NuMaker-X-M55M1D identifier. The supplied
design is labelled NuMaker-X-M55M1, and the
[schematic](../schematics/NuMaker-X-M55M1D/NuMaker-X-M55M1D/NuMaker-X-M55M1/NUMAKER-X-M55M1_V21_SCHEMATIC_0922.pdf)
title blocks confirm r2.1. The retained PADS file still contains an off-board
`NUMAKER-M55M1(BETA)_V1_1` annotation. Explicit build metadata uses V2.1 rather
than treating that old annotation as the current revision. The guide shows
this source difference in its connection notice.

- `U1`: M55M1H2LJAE / LQFP-176, identified in the schematic and board text.
- `ICEJ2`: front-side USB-C connector on Nu-Link2-Me V3.2; connect the PC here.
- `ICESW2`: front-side four-position DIP; positions 1 and 2 ON enable VCOM.
- Position 1 connects `MCU_TX` to `ICE_RX`; position 2 connects `MCU_RX` to `ICE_TX`.
- Positions 3 and 4 are unspecified by the source and displayed as retained
  hardware settings, not OFF. Position 4 has the `MSG_EN` net.
- `RESET`: front-side target reset on `TICERST`.
- Target connectors `J12` and `J13` are not the Nu-Link2-Me ICP/VCOM port.

The supplied workflow uses Nuvoton ICP Programming Tool and a Target series
selection. No boot-source presets, NuWriter commands, UART baud/data format,
or missing voltage/jumper settings are invented. The previously removed
scenario power-off reminder and footer warning remain absent.
Software/source checks are not physical-hardware or TRM certification.

## Retained Inputs And Evidence

Original files remain under `schematics/NuMaker-X-M55M1D/`. Required inputs
were copied byte-for-byte; the complete Gerber ZIP is retained and only four
mask/silkscreen layers were extracted for rendering.

- [source/NuMaker-X-M55M1_V21_0416.asc](source/NuMaker-X-M55M1_V21_0416.asc): PADS V2007 BASIC-250L.
- [source/NuMaker-X-M55M1_gerber.zip](source/NuMaker-X-M55M1_gerber.zip): complete original manufacturing archive.
- [source/Gerber/SolderMask-TOP.pho](source/Gerber/SolderMask-TOP.pho) and [source/Gerber/SolderMask-BOT.pho](source/Gerber/SolderMask-BOT.pho): extracted mask layers.
- [source/Gerber/Silkscreen_TOP.pho](source/Gerber/Silkscreen_TOP.pho) and [source/Gerber/Silkscreen_BOT.pho](source/Gerber/Silkscreen_BOT.pho): extracted silkscreen layers.
- [build-data/source-copy.json](build-data/source-copy.json): six verified SHA256 values and original/retained paths; ZIP CRC passed.
- [build-data/NuMaker-X-M55M1_V21_0416.ibom.json](build-data/NuMaker-X-M55M1_V21_0416.ibom.json): retained Generic JSON.
- [build-data/conversion-report.json](build-data/conversion-report.json): conversion evidence and limitations.
- [power-on-assets/gerber-render-report.json](power-on-assets/gerber-render-report.json): alignment evidence.
- [power-on-assets/projection.json](power-on-assets/projection.json): image/hotspot/crop transforms.

Conversion contains 386 components, 1,671 pads and 314 nets. All 2,516 named
routing endpoints matched. Gerber views are 1680 x 1232, with a verified
254 mm CAM offset: all 889 front and 315 back SMD pad samples align. The
back view is mirrored using the same coordinate transform as its popups.

No BOM was supplied. Only the explicit PADS value `X3 = 12MHz` is imported;
the other 385 component values remain blank and separate. `importBom: false`
allows rebuilds without a fabricated BOM path or relaxed import validation.

Native PCB/DSN files, PDFs and the placement workbook remain in the original
directory. Preserve those separately for the complete design project; the
minimal conversion inputs here are not a substitute for that archive.

## Rebuild From The Workspace Root

- [tools/profile.js](tools/profile.js): identity, paths, references and ICP workflow.
- [tools/power_on_settings.json](tools/power_on_settings.json): preset and signal rules.
- [tools/power_on_settings.js](tools/power_on_settings.js): uniform settings entry.
- [tools/render_gerber.py](tools/render_gerber.py): unchanged uniform mainboard-only entry.
- [tools/render_assembly_gerber.py](tools/render_assembly_gerber.py): complete three-board renderer/conversion check.
- [tools/build_assembly_guide.js](tools/build_assembly_guide.js): M55M1D-only adapter using guarded shared-template anchors.

```powershell
python numaker-x-m55m1d/tools/render_assembly_gerber.py --inspect
node numaker-x-m55m1d/tools/build_assembly_guide.js --verify-only
node tools/build_power_on_setting.js --board m55m1d --verify-only
python tools/rebuild_board.py --board m55m1d --check
python tools/rebuild_board.py --board m55m1d
```

`--check` converts to temporary files, compares the retained JSON, validates
all three boards' alignment and checks the guide without overwriting deployed HTML.
The profile's `renderEntry` and `guideBuilder` keep normal rebuilds on the
assembly-specific path. Other boards and the mainboard settings entry remain
unchanged; only the mainboard owns ICP/VCOM presets.
Normal rebuilds write only this board's guide and BOM HTML to the submodule;
sources, reports and assets stay here. No original directory is required at
build time. No commit, push or remote publication is performed by these tools.
## Manual-Driven Generation

[Retained user manual](en-us--UM_NuMaker-X-M55M1D_EN_Rev1.01.pdf): Rev 1.01, 2025-10-07, 82 PDF pages. SHA256: `19fc63bc6d8157640ada96addf51f9a878d65e41c91075dd587867e806ae6a02`.

Settings now derive from this matching manual, not a legacy settings text file. VCOM tables p.32 and quick start p.44 prescribe positions 1/2 ON; other physical settings are retained. 48 functional references have manual-page annotations and verified PCB locations.

手冊 Rev 1.01 有 M467HJ 等沿用文字，主板以 M55M1H2LJAE V2.1 PCB 核對；子板位置仍使用各自驗證的座標。

Unknown component values remain unchanged; reference mismatches, supply domains and physical assembly must still be checked. The manual's sample firmware/serial settings are not universal presets.
