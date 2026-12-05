# NuMaker-PFM-M487

Cortex-M4 guide for the supplied NK-BEDM487 / V3.0 board package. Settings and
component descriptions come from the matching board manual, checked against the
retained ASC/schematic and original BOM. No power-on text file is required.

- [Guide](../openbmc-gh-pages/cortex-m4/numaker-pfm-m487/index.html)
- [Interactive BOM](../openbmc-gh-pages/cortex-m4/numaker-pfm-m487/bom.html)
- [Retained user manual](UM_NuMaker-PFM-M487_User_Manual_EN_Rev1.01.pdf)
- [Profile](tools/profile.js) and [settings model](tools/power_on_settings.json)
- [Source-copy SHA256 manifest](build-data/source-copy.json)
- [Verified PCB facts](build-data/hardware-facts.json)
- [Conversion report](build-data/conversion-report.json)
- [Gerber render report](power-on-assets/gerber-render-report.json)

## Sources And Geometry

Manual: **NuMaker-PFM-M487 User Manual**, Rev1.01, 2019-04-02, 37 PDF pages.
SHA256: `7a5ee33ead6d8ce6dfef5016871a0cea138ce190d43f32c14698b18ffe9dd361`.
Eleven original source records retain the complete hardware ZIP, main ASC,
BOM/coordinate XLSX files, schematic, Gerber ZIP, manual and four required layers.
Outer and inner ZIP CRCs pass. Original filenames and source bytes are unchanged.

The original PADS V9.5 has seven undecodable high bytes in unused CAM drill-symbol
output descriptions. Only after both strict UTF-8/CP950 decoders fail, the parser
can omit the bounded `CAM_SECTION` output configuration in memory. Geometry and
all remaining text still require strict decoding; invalid geometry bytes are
rejected. The conversion report records this omission. No replacement-character
decoding, guessed code page or source rewriting is used.

Conversion:260components,1,098pads,241nets,1,568verified route endpoints.
No explicit ASC Value attributes are available. Strict XLSX parsing rejects the
named `SD_POWER` reference at row15 of `NUMAKER-PFM-M487_V3_0`; this is an importer
coverage limit, not a declaration that the PCB component is invalid. The original
workbook is retained with `importBom:false`; all260values remain blank rather
than bypassing reference/quantity/footprint validation.

Gerber requires CAM origin **25.4mm**, not254mm. Standard SMD checks match
F550/553 (99.46%) and B310/310 (100%); three front misses belong to ICEU2 and
remain in the report. Incorrect origins0/254mm are rejected by the comparisons.
Images are1680x743 with shared verified projections and mirrored back view.

Sixty-nine resolved functional references have Traditional Chinese descriptions
and PDF-page references. The heartbeat touch regions are not independent
reference-keyed components in the ASC; no fake electrode hotspots are created.
Their verified selection resistors R60/R68-R77 are locatable instead. This is
not a medical device or diagnostic claim.

## ISW1 Functions

ISW1 is the Nu-Link-Me function DIP, not the target MCU boot-source selector:

| Position | ON | OFF |
| --- | --- | --- |
| 1 | Target PB.13/P134 TX connected | Disconnected |
| 2 | Target PB.12/P135 RX connected | Disconnected |
| 3 | VCOM enabled | VCOM disabled |
| 4 | Mass Storage mode | Normal ICE/SWD mode |

The explicit editable baselines are ON/ON/ON/OFF for ICP/SWD+VCOM and allON for
Mass Storage+VCOM. These are not verified factory switch positions. Unlike other
boards, all four functions are documented; bits3/4 are not marked unspecified.
Mass Storage and VCOM require compatible Nu-Link firmware. Drivers, tools,
target images and actual serial parameters must be supplied/verified separately.

## Connector And Document Differences

- ICEJ is Nu-Link Micro-AB, connected by Micro-USB to the PC for SWD/ICP and
  VCOM. CON1/CON2 are target HS/FS USB OTG, not programmer ports.
- The manual mixes M487JIDAE/M487JI8AE; the retained BOM U1 says M487JIDAE and
  PCB is LQFP144. Do not infer physical Flash capacity from mixed names.
- Manual p.9 calls the audio Codec U2, but the retained BOM/PCB place NAU88L25YGB
  at U8. Actual U2 is in power switching. CN2 is the headset connector.
- Manual p.18 calls L2 the ICE5V bridge, but PCB L2 joins P11/P138, not USB5V.
  Actual L9 joins ICE_USBVBUS/VDD5V. L4 joins ICE_VCC/targetP102, L5 joins
  3VCC_IN/targetP102, and L10-L12 involve5V_IN. These differences are shown in
  popups; no instruction is given to short unverified power paths.
- Manual USB text associates IDlow with Device; this must not be used as an
  unconditional role/power-direction rule. Check actual ID, OTG circuitry and
  firmware. Do not parallel unknown power sources.
- SW1 is targetReset; SW2/SW3 are user buttons. DAP belongs to the bridge, not
  the target reset. ICEJP1 and target-related ICEJP2/JP1 are not interchangeable.
- Heartbeat paths share UNO/SPI/UART signals, including R68 on PB.12 RX/DAC.
  Confirm solder population and conflicts before combining functions.
- Crystal library names and signal labels disagree in places; no unverified
  frequencies are inserted as fitted BOM values.

## Rebuild

From the workspace root:

```powershell
python tools/rebuild_board.py --board m487 --check
python tools/rebuild_board.py --board m487
```

`--check` uses temporary conversion/BOM output and verifies the guide without
overwriting deployed HTML. Shared tools and uniform board-local entries are
reused. Only Guide/BOM HTML belongs in the Cortex-M4 submodule folder; original
inputs, manual, JSON and assets remain local. Preserve complete original archives
as design/manufacturing backups. Deployment files ready; not published. Software
checks do not certify physical hardware, firmware behavior or TRM compliance.