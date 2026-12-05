# NuMaker-HMI-N9H26

ARM9 main-board guide for the supplied NK-N9H26 package. The download package
is named V1.01, but its retained main-board ASC/schematic/Gerber identify V3.1.

- [Guide](../openbmc-gh-pages/arm9/numaker-hmi-n9h26/index.html)
- [Interactive BOM](../openbmc-gh-pages/arm9/numaker-hmi-n9h26/bom.html)
- [Retained user manual](UM_NuMaker-HMI-N9H26_User_Manual_EN_Rev1.00.pdf)
- [Profile](tools/profile.js) and [settings model](tools/power_on_settings.json)
- [Source-copy SHA256 manifest](build-data/source-copy.json)
- [PCB facts](build-data/hardware-facts.json)
- [Conversion report](build-data/conversion-report.json)
- [Gerber render report](power-on-assets/gerber-render-report.json)

## Retained Sources

No power-on text file was supplied. The user explicitly approved using the
manual, PCB and schematic instead. This does not authorize inferred settings
from another board. No substitute power-on text file was invented.

Manual: **NuMaker-HMI-N9H26 User Manual**, Rev1.00, 2022-03-15, 32 PDF pages.
SHA256: `d40397b02bcb77ec3b2e4c2196131940c19da3bbc6f5294ee267982ec19deba9`.
Eleven retained source records cover the complete original hardware ZIP, main
ASC/XLS/placement/schematic/Gerber ZIP, manual and four required Gerber layers.
Both ZIP CRC checks pass. The original package also retains the independent
TFT-LCD5 design; this guide locates only the main board, not a guessed assembly.

Conversion: 251 components, 937 pads, 181 nets and 1,516 verified route endpoints.
Only X2 has an explicit Value (12MHz). Strict BOM parsing finds no supported
component records, so the original XLS is retained with `importBom:false`;
250 values remain blank. No quantity/footprint checks were bypassed.

Gerber CAM origin is 254mm; images are 1680x1320 with matching projections.
The front has only92 SMD pads, below the standard100 minimum. The existing
all-pad method gives F259/263 and B841/845, above97%, and rejects the wrong
origin. The four misses are H1-H4 mounting holes, explicitly retained in reports,
not silently removed or assigned fake mask geometry. Thirty-seven functional
main-board components have Traditional Chinese descriptions and page references.

## Actual Boot Control

JP1 is a two-pin jumper, not a DIP switch:

- Short1-2: CHIPCFG0=0, USB Recovery.
- Open1-2: CHIPCFG0=1, Normal; the manual p.10 states SD -> SPI -> USB order.

The page exposes these two real states and a manual open/short control. It does
not invent independent SPI/NAND/eMMC selections. Normal boot still requires a
compatible fitted device and valid image. USB Device is CON2; RS-232 UART0 is
CON8, not USB VCOM. Serial settings must match the actual firmware.

## Source Differences

- CON2 uses a Micro-AB footprint in the retained PCB, while the manual calls it
  Mini USB. Select a cable for the fitted connector. CON1 is USB Type-A Host.
- The manual photo labels the power switch S3, but retained S3 is a ROW3/COL1
  matrix key. No unverified power-switch hotspot is created. CON3 is the5V input;
  S8 is Reset and S7 RTC wakeup.
- J1 selects Host power enable:1-2 always enabled,2-3 GPIO-controlled. Its third
  pin is NBUSY0/U9.116; manual GPD6/pin115 text disagrees. Do not short all3pins.
- CON5 power/pin tables disagree with this PCB:35/36 have no assigned net here,
  while63/64 are VDD50. JP2 and SD data-pin tables also differ; popups show the
  retained PCB mapping. Never use an ambiguous table as an external-power guide.
- TP7/TP8 appear in the manual but are not resolved in this board. No positions
  are fabricated; TP1-TP6 and TP9 have source-grounded popups.
- Manual general feature text mentions NAU88C22; the retained U10 is a QFN16
  power-amplifier circuit, not verified as that Codec. U6/U7 are16/8-pin SPI
  design positions; manual model/capacity text does not prove actual population.
- No NuWriter command, image address, erase setting or binary filename is
  invented. The page uses a neutral USB Recovery wiring workflow.

## Rebuild

From the workspace root:

```powershell
python tools/rebuild_board.py --board n9h26 --check
python tools/rebuild_board.py --board n9h26
```

The check uses temporary conversion/BOM output and verifies the guide without
overwriting deployed HTML. Shared tools and uniform entries are reused. Keep
the complete original archives as design/manufacturing backups. Deployment files
ready; not published. Software checks are not physical-hardware or TRM certification.