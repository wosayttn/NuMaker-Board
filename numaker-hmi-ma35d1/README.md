# NuMaker-HMI-MA35D1-S1 Guide

- [Interactive guide](../openbmc-gh-pages/cortex-a35/numaker-hmi-ma35d1/index.html)
- [Interactive base-board BOM](../openbmc-gh-pages/cortex-a35/numaker-hmi-ma35d1/bom.html)

The requested NK-HMA35D1S1 kit combines a NuMaker-SOM-MA35D16A81 V2.2,
NuMaker-BASE-MA35D1B1 V2.1 and 7-inch RTP LCD7. The main MPU is SOM U1
MA35D16A887C / Cortex-A35, DDR3L 256MB; SOM U3 is PTE7A0MI-16GI eMMC1.

**The guide images, 69 locations and public BOM are for the V2.1 base board.**
SOM geometry/BOM is separately converted and retained to verify identity and
cross-board settings; it is not drawn on the base board. eMMC location links
point explicitly to base CON3 / SOM P2 interface, not to an invented U3 package
position. LCD and old V2.0 base inputs are retained but are not rendered.

Both public pages are self-contained for offline opening and GitHub Pages.
Only index.html/bom.html are deployed; source data and PDFs stay local.
Deployment files are ready locally, not committed, pushed or published.

## Manual And Presets

[Retained user manual](en-us--UM_NuMaker_HMI_MA35D1_S1_EN_Rev1.09.pdf):
NuMaker-HMI-MA35D1-S1, Rev 1.09, March 12, 2025, 101 PDF pages. SHA256:
`c368f18ef71b74d2ac0f0a338e759e26f5de64b8de8988553e4695dd060dd6f0`.
The unchanged PDF hash is checked by the settings loader before generation.
Its circuit pages explicitly cover SOM V2.2 and base V2.1; the package also
includes base V2.0, which must not be used interchangeably.

SW4 positions 1-8 are PG0-PG7; ON=High. Tables p.34-36 and quick start
p.55-57 supply 14 source/mode presets and all 256 state interpretations.

- eMMC1 4-bit and 8-bit at 1.8V are supported; the default takes the p.56
  eMMC 8-bit table's high PG7 setting. Tail fields without a prescribed state
  use explicit editable baselines, not factory-state claims.
- SD0 is the standard SD slot CON4, 3.3V / 4-bit. There is no base SD1 slot.
  An eMMC1 8-bit code is not an 8-bit SD-card guarantee.
- U8 SPI NAND is W25N04KWZEIR, 1.8V. Both SOM and base I/O domains must
  agree. SPI NOR is only conditional IBR encoding, not an installed NOR claim.
- U4 parallel NAND is W29N08GVSIAA. Chosen Page/ECC=00 means Ignore;
  actual page size, BCH and image requirements remain unverified conditions.
- USB Device download always uses Micro-AB CON5, never CON21 VCOM.
  USB Host operation exists for suitable applications, but p.36 explicitly
  says USB Host **boot is unsupported on S1**, so no Host boot presets exist.
- Secure Boot DIP interpretation does not provision keys, undo OTP or
  certify the physical board's security configuration.

## Wiring And Revision Limits

- Supply DC 5V/2A at CON1 with the correct polarity, then turn base SW1 ON.
  Base SW1 is a power slide switch; SOM SW1 is a different PMIC Reset button.
- Base CON2 pairs with SOM P1; CON3 pairs with P2. P2.1-6 carry 5V and its
  PG0-PG7 contacts carry boot configuration. eMMC data remains on the SOM.
  Connector names are not substitute coordinates for CPU/PMIC/eMMC chips.
- **V2.1 J1 has no GND.** It contains PE14/PE15 UART0, PH8/PH9 Tamper,
  CAN1_H/CAN3_H/CAN1_L/CAN3_L. The V2.0 J1 ground mapping is incompatible.
  Use confirmed VSS points such as J12.5-8 for appropriate common reference.
- CON21/U29 NUC123 provide UART0 VCOM. Manual p.57 uses 115200 baud,
  8N1, no flow control; actual firmware still governs settings. PE15 RX
  requires the documented pull-up. J9 is an NC bridge-MCU ICE option.
- R89 is a soldered 0-ohm NC option to force USB0 Host; it is not a DIP.
  Do not force Host while connecting CON5 to a PC for Device downloads.
- SW3 RTC Wakeup is explicitly unmounted in V2.1 and BOM NC. The guide
  locates its option footprint but does not require pressing it to start.
- CAN U25/U26 are TCAN337GDR in the manual text but TLE9351VSJ in this
  PCB/BOM. CON17/18 pin1=L, pin2=H. Check actual transceiver requirements.
- Photo p.26's U8 KV text differs from manual p.31-32/BOM KW; use verified
  1.8V compatibility on both boards, not a copied flash-voltage assumption.
- UART11 RS232 is CON13/U21; UART16 RS232 is CON14/U22. UART12 RS485
  is CON15/U23; UART14 RS485 is CON16/U24. These are not MA35H0 mappings.
- PF14 KEY3/SW7 is a 1.8V domain, unlike PD8/PD9 keys. Boot DIP is SW4.
- EBI conflicts with serial, debug, trace, audio and sensor functions;
  NC routing options do not become active just because a connector is fitted.
- LCD7's CON1 connects to base CON9, not base power jack CON1. Speaker,
  buzzer, ground and auxiliary-power pads marked NC remain labelled options.

No software test certifies actual assembly, voltages, boot success or TRM behavior.

## Evidence And Inputs

- [Complete hardware ZIP](source/en-us--HW_NuMaker_HMI_MA35D1_S1_V1.06.zip): original native projects, both base revisions, SOM and LCD7.
- [Source manifest](build-data/source-copy.json): 44 retained input/layer/manual SHA256 records, eight ZIP-container checks and two complete RAR-read checks. OOXML workbooks are included in ZIP-container checks.
- [Base JSON](build-data/MA35D1-base.ibom.json), [base report](build-data/conversion-report.json).
- [Separate SOM JSON](build-data/MA35D1-som.ibom.json), [SOM report](build-data/som-conversion-report.json).
- [Gerber render report](power-on-assets/gerber-render-report.json), [projection](power-on-assets/projection.json).

Base conversion: 613 components, 2,184 pads, 588 nets, all 2,898 routing
endpoints match. Strict BOM imports 609/609 references without footprint,
quantity or value conflicts; four mounting references have no value. Original
NC designations remain visible; they are source assembly notes, not an inspection
of today's physical board.

SOM conversion: 271 components, 1,400 pads, 332 nets, 1,848 matched endpoints;
all 271 BOM references match. Only undecodable, non-geometric CAM output
configuration is omitted in memory after strict decoders fail. The source bytes,
geometry, placements and BOM are unchanged; omission is recorded in its report.

Base Gerber images are 1680 x 1265, uniformly scaled at natural aspect,
with mirrored back projection and verified 254mm CAM origin. Front 892/892
and back 891/891 SMD pad centers match; wrong origins fail. Standard minimum
100 samples and 97% gates are unchanged. SOM is not rendered in this guide.

Keep the complete archives: extracted conversion inputs do not replace the
native PCB/DSN or full manufacturing project. No original was moved or deleted.

## Rebuild

[Profile](tools/profile.js), [settings](tools/power_on_settings.json),
[uniform settings loader](tools/power_on_settings.js),
[uniform Gerber entry](tools/render_gerber.py).

```powershell
node tools/test_power_on_settings.js
python numaker-hmi-ma35d1/tools/render_gerber.py --inspect
node tools/build_power_on_setting.js --board ma35d1 --verify-only
python tools/rebuild_board.py --board ma35d1 --check
python tools/rebuild_board.py --board ma35d1
```

The normal board rebuild/check targets base-board inputs and the shared guide;
the separately retained SOM JSON/report are supporting evidence, not outputs
of that command. PCB tests additionally verify SOM routing and matching P2
boot/power contacts. Check mode does not overwrite public HTML.