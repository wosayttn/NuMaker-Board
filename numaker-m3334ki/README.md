# NuMaker-M3334KI Hardware Guide

This directory retains M3334KI sources and build assets. Only the generated
HTML is deployed to the submodule.

- [Published guide](../openbmc-gh-pages/cortex-m33/numaker-m3334ki/index.html): ICP / UART0 VCOM configuration.
- [Published BOM](../openbmc-gh-pages/cortex-m33/numaker-m3334ki/bom.html): interactive component table and board locations.

Both HTML pages embed their styles, scripts, icons and board images. No
server, remote assets or original CAD files are needed to open them offline.

## User Manual Location Details

[en-us--UM_NuMaker-M3334KI_Rev1.00.pdf](en-us--UM_NuMaker-M3334KI_Rev1.00.pdf)
is retained unchanged: Rev 1.00, March 17, 2026, 46 pages, SHA256
`9cf59657b2470cdbe119a617fa4f653bab5cc7cc8c8e67d69ceef0d1ed22daa3`.
The settings model records this source and checks its hash before rebuilding;
a changed manual requires reviewing the descriptions rather than silently
reusing old annotations. The published HTML needs no PDF file at runtime.

The guide now provides 37 functional component locations with concise Chinese
manual-derived descriptions and page references: MCU/debugger, USB, full-pin
and UNO headers, supply regulators/selectors, VREF, current measurement,
offline programming and status LEDs. Only major markers are shown on the
board; every verified reference remains accessible from the component list
with its real selection box, side and crop. ICP preset bits are unchanged.

Important manual/board differences are explicit, not copied as hardware facts:

- Manual p.9/p.19 uses target J2, while later supply sections use J3. The V2.1
  board has J3 HS-USB and no J2 footprint; ICEJ2 is the separate USB-C programmer.
- Manual p.9 calls M48SSIDAE ICEU2. The board/BOM identify ICEU1 as M48SSIDAE
  and ICEU2 as W25Q16JVSSIQ SPI storage.
- Manual p.19/p.23 groups JP7 with VDD. All four V2.1 JP7 pins connect to
  NU1_5VCC; do not use that older label to feed 5V into target VDD.
- Manual p.25 lists VCOM positions 3/4 unused, but board position 4 has MSG_EN.
  They remain unspecified in the original preset and retain physical states.
- The document revision is not the PCB revision: manual photos show V2.0;
  the retained layout/guide uses the verified V2.1 board coordinates.

Target VDD must be 1.8-3.6V. Do not select the SW2.1 5V path or MCUVCC 5V
on ICEJPR1. Voltage selection on ICEJPR1/2 is a soldered 0-ohm link, not a
DIP setting. Actual assembly and supply topology must be checked first.
AMMETER connects VDD to VDD_MCU; the manual p.24 measurement example requires
removing bypass R16, SW2 OFF and detaching Nu-Link2-Me. External VREF requires
removing L5; VREF1 pins are AVDD/VREF, not GND/VREF. The manual's serial
example is 115200 baud; data format and actual runtime rate still follow firmware.

## Verified Connections

- ICEJ2 is the front-side USB-C Nu-Link2-Me V3.2 ICP/VCOM connector.
- ICESW2 is a four-position DIP. Positions 1 and 2 ON connect MCU_TX to
  ICE_RX and MCU_RX to ICE_TX respectively, enabling the supplied UART0 VCOM flow.
- Positions 3 and 4 are unspecified and retained rather than forced OFF.
  Position 4 has the MSG_EN net; these are not boot-source selections.
- U1 is M3334KIGAE / LQFP-128; SW1 is target reset on TICERST.
- Target USB connector J3 is not the ICP/VCOM connector.

No data format, automatic supply/jumper preset or NuWriter commands are
invented. The manual's 115200 baud example is labelled as an example, not a
firmware guarantee. The removed scenario reminder/footer warning remain absent.
Software/source checks do not certify the physical hardware or TRM behavior.

## Source Version And BOM Differences

The board silkscreen identifies NuMaker-M3334KI V2.1. The ASC JOBNAME still
mentions V2.0, and off-board text includes an old NuMaker-M2003FC V1.1 label.
The supplied schematic title block shows v1.0 and its BOM sheet is named
NUMAKER-M3334KI_V2.0_SCHEMATIC. The guide uses the verified V2.1 board label
and visibly notes that the supplied documents retain older revision text.

Strict BOM checks matched and imported all 138 supplied references, with no
duplicate, quantity or footprint errors. There are 25 PADS-only references;
17 retain explicit PADS values and 8 remain blank. All 51 source-value
differences are recorded in the conversion report, including case/description
changes, R12 `0(NC)` versus BOM `0`, and ICEU3/ICEU4 part-description differences.
BOM values take precedence for matching footprints, but actual assembly must
be checked where the sources disagree. No source workbook was modified.

## Geometry And Gerber Evidence

The original ASC is PADS V9.5 BASIC-250L, including a Mils display setting.
BASIC geometry still uses 1,500,000 units/mm: all 1,108 named routing endpoints
matched and the actual ICEJ4 header pitch verified at 2.54 mm. The original
header/coordinates are preserved, not relabelled as another PADS version.

Conversion contains 163 components, 778 pads and 191 nets. Gerber images are
1680 x 769 with a verified 254 mm CAM offset and mirrored back projection.
This board explicitly samples the complete actual SMD/through-hole pad set:
689/689 front and 296/300 back centers match. The unchanged renderer gates
still require at least 100 actual samples and 97% matching on each side;
incorrect origins are rejected. Other profiles retain SMD-only sampling.

Four 0.65 mm USB locator points on ICEJ2/J3 do not hit the bottom soldermask:
ICEJ2 (128.02196,-24.6844), (128.02196,-30.4844); J3 (2.35878,-30.13439),
(2.35878,-24.33439) mm. This source discrepancy is retained in the report
and visible back-side note, not hidden by altering positions or adding samples.

## Retained Inputs

- [Complete original ZIP](source/en-us--HW_NuMaker-M3334KI_V2.1.zip): includes native PCB, placement workbook and DSN as well as retained inputs.
- [PADS ASC](source/NuMaker-M3334KI_V2.1_Layout.asc), [BOM](source/NuMaker-M3334KI_V2.1_BOM.xlsx), [schematic](source/Schematic_NuMaker-M3334KI_V2.1.pdf), [Gerber ZIP](source/NuMaker-M3334KI_V2.1_GBR.zip): exact original archive members.
- [Front mask](source/Gerber/sm001021.pho), [back mask](source/Gerber/sm002028.pho), [front silk](source/Gerber/sst001026.pho), [back silk](source/Gerber/ssb002029.pho): original Gerber filenames.
- [Source manifest](build-data/source-copy.json): nine SHA256 records; original archive is preserved and both ZIP CRC checks passed.
- [Generic JSON](build-data/NuMaker-M3334KI_V2.1_Layout.ibom.json), [conversion report](build-data/conversion-report.json), [render report](power-on-assets/gerber-render-report.json), [projection](power-on-assets/projection.json): retained build evidence.

Keep the complete original archive for the design/manufacturing project.
Extracted conversion files alone do not replace the full native design data.

## Rebuild From The Workspace Root

- [tools/profile.js](tools/profile.js): paths, references and source caveats.
- [tools/power_on_settings.json](tools/power_on_settings.json): preset and decode rules.
- [tools/power_on_settings.js](tools/power_on_settings.js) and [tools/render_gerber.py](tools/render_gerber.py): unchanged uniform board entries.

```powershell
python numaker-m3334ki/tools/render_gerber.py --inspect
node tools/build_power_on_setting.js --board m3334ki --verify-only
python tools/rebuild_board.py --board m3334ki --check
python tools/rebuild_board.py --board m3334ki
```

`--check` converts to temporary files, compares retained JSON, checks original
alignment thresholds and verifies the guide without writing deployment HTML.
Normal builds write only this board's index.html/bom.html to the submodule;
inputs, JSON, reports and assets remain local. No commit or push is performed.