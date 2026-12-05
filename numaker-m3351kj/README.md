# NuMaker-M3351KJ Hardware Guide

Board-local inputs and build evidence for **NuMaker-M3351KJ V1.0**,
M3351KJCAE / Cortex-M33, with Nu-Link2-Me V3.2.

- [Interactive guide](../openbmc-gh-pages/cortex-m33/numaker-m3351kj/index.html)
- [Interactive BOM](../openbmc-gh-pages/cortex-m33/numaker-m3351kj/bom.html)

Both pages are self-contained for offline opening and GitHub Pages. Only
these two HTML files belong in the public package; no server or runtime PDF
fetch is required. Deployment files are local, not remotely published.

## Documentation Authority

[User manual](en-us--UM_NuMaker-M3351KJ_Rev1.00.pdf): Rev 1.00, 45 PDF pages,
cover/page date June 9, 2026. Its revision-history table on p.44 instead says
November 3, 2026; both dates are retained explicitly. SHA256:
`03d288a749b86a1ab3398c31654ef820d38bf112fdae8f5130a546b357a286b6`.
The model verifies this unchanged document before rebuilding.

Presets derive directly from p.25 Table 3-17 and p.29: ICESW2 positions 1/2
ON connect target PB13 UART0 TX and PB12 UART0 RX to Nu-Link. Positions 3/4
are unspecified, not forced OFF. The PCB actually connects position 4 to
MSG_EN although the manual calls both unused. There is one ICP/VCOM preset,
not invented SD/SPI/ROM boot selections. USB-C ICEJ2 is Nu-Link SWD/ICP/VCOM;
target USB-C J3 is separate. The p.30 115200 baud rate is an example, not a
universal firmware setting.

All 37 verified functional references have Traditional Chinese descriptions,
PDF page references, actual board side, selection box and local crop. The
legend retains every reference even when only major markers are visible.

## Source Differences And Safety

- The PCB silkscreen/order identifies M3351KJ V1.0 / NK-M3351KJ and BOM U1
  is M3351KJCAE. ASC JOBNAME still says M3351KI V1.2 and CAM paths retain KI;
  neither overrides verified KJ board identity. The schematic target and
  extension sheets are v1.0 dated October 6, 2026; debugger sheet is V3.2
  dated December 11, 2025. Manual photographs include older board captions.
- Manual p.18 says 1.8-5.5V, and p.21/23 supply examples include 5V, but
  p.19-20 explicitly warn VDD is 1.8-3.6V and prohibit SW2.1 / ICEJPR1 5V.
  This conflict is unresolved: the guide follows the restrictive warning,
  offers no 5V preset and requires checking actual supply/assembly first.
- Manual p.9 calls J3 HS-USB; p.19 calls it USB FS. The PCB confirms USB-C,
  USB_VBUS and target USB data, not a speed certification. ICEJ2 is the
  independent programmer; p.20 Figure 3-5's ICEJ3 label is stale.
- Manual p.9 incorrectly names M48SSIDAE as ICEU2. PCB/BOM and the circuit
  identify ICEU1=M48SSIDAE and ICEU2=W25Q16JVSSIQ SPI storage.
- The supply table mentions JP7, but no JP7 exists in this retained PCB.
  No hotspot is invented. JP1's four pins are VDD; JP2's are GND.
- The p.9 photo says PC14 LED; the text, circuit and PCB identify LEDR1
  as PB14_LED_R at U1.117. Arduino analog A0-A5 are PB7/PB6/PB5/PB4/PB0/PB1.
- VREF1 pins 1/2 are AVDD/VREF, not GND/VREF; remove L5 for external VREF
  per p.24. AMMETER is VDD/VDD_MCU; p.24 requires removing bypass R16,
  SW2 OFF and detaching Nu-Link before the documented series measurement.
- ICEJPR1/2 are soldered 0-ohm selectors, not DIP switches. VDDIO is a
  separate two-pin header (VDD_MCU/VDDIO); its population is not established.

Software/source checks do not certify physical assembly, voltage or TRM behavior.

## BOM And Geometry

Original PADS V9.5 BASIC-250L, Mils display, two routing layers;
1,500,000 BASIC units/mm. All 1,020 named routing endpoints match.
Conversion retains 144 components, 725 pads and 183 nets.

Strict XLSX import matches all 121 records without duplicate, quantity or
footprint errors. Of 23 PCB-only references, 18 retain explicit ASC values
and five remain blank. All 52 value-text differences are retained in the
conversion report, notably R12 ASC `0(NC)` versus BOM `0R`. Matching BOM
values take precedence; source population disagreements need physical review.

PyGerber images are 1680 x 769 at the natural board aspect, with uniform
scaling, mirrored back projection and verified 254 mm CAM origin. Full-pad
sampling gives front 632/632 and back 298/302 (98.68%); incorrect origin
controls fail. Four USB locator holes on ICEJ2/J3 miss the bottom mask and
remain recorded, not removed from sampling. The standard minimum 100 samples
and 97% gate is unchanged.

## Retained Inputs

- [Complete hardware ZIP](source/en-us--NuMaker-M3351KJ_V1.0.zip), including native PCB/DSN.
- [PADS ASC](source/NuMaker-M3351KJ_V1.0_Layout.asc), [BOM](source/NuMaker-M3351KJ_V1.0-BOM.xlsx), [assembly workbook](source/NuMaker-M3351KJ_V1.0-Assembly.xlsx).
- [Schematic](source/NuMaker-M3351KJ_V1.0_Schematic.pdf), [Gerber ZIP](source/NuMaker-M3351KJ_V1.0_GBR.zip).
- [Source hashes](build-data/source-copy.json): 16 exact-byte retained inputs/layers and two successful ZIP CRC checks.
- [Generic JSON](build-data/NuMaker-M3351KJ_V1.0_Layout.ibom.json), [conversion report](build-data/conversion-report.json), [render report](power-on-assets/gerber-render-report.json), [projection](power-on-assets/projection.json).

Original Gerber filenames and their nested folder are preserved. Keep the
complete archive: extracted conversion inputs do not replace the full design
and manufacturing project. No original file was moved or deleted.

## Rebuild

[Profile](tools/profile.js), [settings](tools/power_on_settings.json),
[uniform settings loader](tools/power_on_settings.js) and
[uniform renderer entry](tools/render_gerber.py) reuse workspace tools.

From the workspace root:

```powershell
node tools/test_power_on_settings.js
python numaker-m3351kj/tools/render_gerber.py --inspect
node tools/build_power_on_setting.js --board m3351kj --verify-only
python tools/rebuild_board.py --board m3351kj --check
python tools/rebuild_board.py --board m3351kj
```

Check mode compares fresh conversion against retained JSON and validates
alignment/guide without overwriting public HTML. Normal rebuild writes only
this board's guide/BOM; source data, reports and image assets remain local.