# NuMaker-HMI-MA35H0-A1 Guide

- [Interactive guide](../openbmc-gh-pages/cortex-a35/numaker-hmi-ma35h0/index.html)
- [Interactive BOM](../openbmc-gh-pages/cortex-a35/numaker-hmi-ma35h0/bom.html)

Main board: NuMaker-HMI-MA35H04F70 V1.0, MA35H04F764C, Cortex-A35,
DDR2 128MB. The requested NK-HMA35H0A1 kit is the RTP variant, not A2/CTP.
Only the main board is rendered and annotated; LCD7 source data is retained
separately, not combined with main-board coordinates or duplicated references.
The two HTML pages embed runtime assets and open offline without a server.
Deployment files are ready locally; nothing was committed, pushed or published.

## Manual And Settings

[Retained user manual](en-us--UM_NuMaker_HMI_MA35H0_A1_A2_EN_Rev1.06.pdf):
NuMaker-HMI-MA35H0-A1/A2, Rev 1.06, May 14, 2025, 60 PDF pages. SHA256:
`7df0b16f5d8c68449351d52bfaa339fc35c4f82558c417db78af3245df0ceaff`.
Page 12 identifies A1 as RTP and A2 as CTP. Model provenance checks the unchanged
PDF before rebuilding; the deployed guide does not fetch it at runtime.

SW7.1-8 are PG0-PG7, ON=High. Tables on p.19-22 and the p.32-33 quick start
are the source for 16 source/mode presets and all 256 state interpretations.
Default SD0 boot is the documented quick start. Unspecified fields are explicit
editable baselines, not factory-state claims. PG0 ON disables secure boot per
the table but does not undo OTP, provision keys or certify security behavior.

- SD0 is microSD CON34, SD1 is standard SD CON32, both shown separately.
- QSPI U11 is W25N04KWZEIR SPI NAND at 1.8V; its preset selects PG1 ON.
- SPI NOR is only a conditional IBR encoding, not an installed NOR claim;
  a compatible replacement, voltage verification and suitable image are needed.
- Raw NAND U12 is W29N08GVSIAA. Page/ECC remain 00=Ignore in the chosen
  baseline; verify actual device/image requirements, rather than assuming a
  page size or ECC strength from the source selector alone.
- USB Device, Host0 and Host1 have distinct boot presets. Host over-current
  low-active is the explicit baseline; hardware, media and cable conditions
  remain prerequisites. USB Device downloading always uses CON3, not CON9.
- No fitted eMMC is claimed. SD/eMMC 8-bit is unsupported by this guide.

The guide locates 62 main-board functional references with Traditional Chinese
descriptions, PDF pages, side, real bounds and crops, including front/back
connectors, storage, serial selectors, audio, RTC and supply/debug options.

## Differences Requiring Review

- The p.20-21 notes saying only SD0 exists conflict with p.13/28-29 and the
  actual CON32 SD1 slot. Both real card slots are retained in the guide.
- SWJ table p.25 lists J3 for Reset; the section text and PCB identify J17
  (NRESET/SWJ_NRESET). PG11-PG15 are shared with I2S0; R368-R372 are optional
  debug paths, not presumed assembled just because a probe is attached.
- UART16 paragraphs contain UART6 text. PCB confirms J68/U25/U44/CON25/J65
  as UART16, separate from J63/U20/U43/CON24/J71 for UART6.
- Manual p.22 claims RTC_RPWR directly controls converter enables by default,
  while also calling R250 unmounted. PCB R250 actually links RTC_RPWR to
  SYSPWR_EN; BOM R210=0-ohm instead links RTC3V3 to SYSPWR_EN, and R189=10K
  pulls RTC_NRWAKE toward VSS. These are not equivalent topologies. The p.33
  SW1 instruction is retained, but wake/standby power behavior requires actual
  assembly/firmware confirmation, not a software certification.
- R252/R253 select DRAM voltage and must not both be installed. Manual p.15
  specifies R253/1.8V for this DDR2 part. Missing BOM entries are not physical
  proof of population, and solder selectors are not DIP switches.
- CON1 has a BOM/PCB footprint-name mismatch; its value remains blank. X2
  is ASC 12MHz vs BOM 24MHz, X4 ASC 12MHz vs BOM 25MHz. BOM precedence for
  matching records is recorded, not silently treated as physical measurement.
- Main-board CON14 connects to LCD7's CON1, not main-board USB-C CON1.
  CTP device-tree changes on p.34 apply to the different A2 configuration.
- The manual mentions a 3-channel ADC header but no unverified location is
  invented. In particular, PCB CON2 is a power connection, not an ADC header.

CON1 requires DC 5V/1.5A. CON3 is Micro-AB target HSUSB0; J72 shorts its ID
to VSS to force Host and must not do so during Device downloads. CON9 is
Micro-AB NUC123 UART0 VCOM; PE15 RX requires the documented pull-up. No fixed
baud/data format or invented batch command is supplied. The Office CLI could
not inspect legacy XLS in this environment; xlrd independently confirmed its
identity/headings, and the strict converter verified references and footprints.

## Retained Evidence

- [Complete hardware archive](source/en-us--NuMaker-HMI-MA35H0-A1.zip), including native PCB/DSN and the LCD7 project.
- [Source manifest](build-data/source-copy.json): 36 retained byte-verified inputs, including original nested archives/layers/manual; seven ZIP-container CRC checks include five hardware ZIPs and two OOXML workbooks.
- [Generic board JSON](build-data/MA35H0.ibom.json), [conversion report](build-data/conversion-report.json).
- [Render report](power-on-assets/gerber-render-report.json), [projection](power-on-assets/projection.json).

Original names and nested folder structure are preserved. Main-board ASC,
BOM and Gerber paths are explicit in the profile. Minimal conversion inputs
do not replace the complete native/manufacturing archives. Originals were
not moved, deleted, relabelled or rewritten.

Conversion: 608 components, 2,017 pads, 480 nets, all 2,866 routing endpoints
matched. Strict BOM: 564 records, 563 applied, one CON1 footprint mismatch,
44 PCB-only references, 45 blank values, three crystal text conflicts and
two non-component assembly rows. No matching gates were weakened.

Gerber: 1680 x 1265, natural aspect and uniform scale, mirrored back projection,
CAM offset 254mm. Pad-center alignment front 1244/1244 and back 510/510;
incorrect origins rejected. Standard minimum 100 samples and 97% gates apply.

## Rebuild

[Profile](tools/profile.js), [settings](tools/power_on_settings.json),
[uniform settings loader](tools/power_on_settings.js),
[uniform renderer entry](tools/render_gerber.py).

```powershell
node tools/test_power_on_settings.js
python numaker-hmi-ma35h0/tools/render_gerber.py --inspect
node tools/build_power_on_setting.js --board ma35h0 --verify-only
python tools/rebuild_board.py --board ma35h0 --check
python tools/rebuild_board.py --board ma35h0
```

Check mode compares fresh conversion to the retained baseline and validates
alignment/guide without overwriting public HTML. Normal rebuild writes only
this board's guide/BOM; source, PDF, JSON and images remain board-local.