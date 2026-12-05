# NuMaker-HMI-N9H30

Interactive guide for the NuMaker-emWin-N9H30 / NK-N9H30 V2.1 main board.
CPU category: ARM9. Source hardware is retained unchanged; boot presets follow
the retained Rev2.12 user manual. The legacy power-on text file was removed.

- [Guide](../openbmc-gh-pages/arm9/numaker-hmi-n9h30/index.html)
- [Interactive BOM](../openbmc-gh-pages/arm9/numaker-hmi-n9h30/bom.html)
- [Retained user manual](UM_NuMaker-emWin-N9H30_User_Manual_EN_Rev2.12.pdf)
- [Profile](tools/profile.js) and [settings model](tools/power_on_settings.json)
- [Source-copy SHA256 manifest](build-data/source-copy.json)
- [PCB facts used for cross-checking](build-data/hardware-facts.json)
- [Conversion report](build-data/conversion-report.json)
- [Gerber render report](power-on-assets/gerber-render-report.json)

## Verified Inputs

The original [hardware ZIP](source/NuMaker-emWin-N9H30_V2.1.zip), main-board
PADS V9.0 ASC, original XLS BOM, main-board Gerber RAR and schematic are retained
under `source/`. The four required mask/silk layers remain in `source/Gerber/`
with original names. Ten source records are SHA256-verified; the ZIP CRC passes.
The original ZIP also retains PCB/DSN files and the independent TFT-LCD7 design.
This guide locates only the main board; it does not invent an assembled LCD view.

User manual: **UM_NuMaker-emWin-N9H30**, Rev2.12, 2021-04-22, 36 PDF pages.
SHA256: `dbcbf5f2061db2f8818d583c3e94ad307fef2ab7923e0ab3bfab05fa472894c9`.
It describes board V2.1. All 61 resolved main-board functional references have
Traditional Chinese popup descriptions and PDF-page references. Physical sides,
bounds and crops come from the ASC/Gerber, not the manual photographs.

The conversion has 427 components, 1,648 pads, 412 nets and 2,116 verified named
route endpoints. PADS unused-pin names such as Q2.EMITTER map to physical pins
using the explicit PARTTYPE list. Only X2/X3/X4 have explicit values (12MHz).
The XLS has no PCB Footprint column and includes a separate LCD sheet, so strict
BOM import is disabled; the remaining 424 component values stay blank.

Gerber uses independent CAM origins **X=381mm, Y=254mm**, not a scalar 254mm.
Standard SMD checks match F=616/616 and B=729/729; incorrect X and Y origins are
independently rejected. Images are 1680x1375; the back image is mirrored.

## Power-On And Source Differences

- SW4.1=PA0 and SW4.2=PA1. All four manual-supported sources are selectable.
  In SW4.1/SW4.2 order: SPI NOR=OFF/OFF, NAND=ON/OFF, eMMC=OFF/ON, USB=ON/ON.
  The page starts with the selected-source boot operation; the separate USB
  download operation always sets both positions ON for every target source.
  NAND additionally requires compatible S6-S9 Page/ECC links and an image.
  The eMMC code does not establish a fitted eMMC device or a working connection;
  the CON3 microSD slot must not be presented as verified eMMC hardware.
- +5V DC enters CON1. SW_POWER1 controls power; SW5 is the separate reset button.
- NuWriter uses USB0 Device at CON14 (Micro-AB, Micro-USB Device cable).
  CON15 is USB1 Type-A Host, not a flashing or external power-input port.
- UART0 is the RS-232 DB9 at CON2, retaining the guide's 115200 8N1 console
  setting; the actual firmware's serial configuration must still match.
  There is no onboard USB VCOM. J3.1=PE1 RX and J3.2=PE0 TX, without GND;
  do not apply RS-232 voltage directly to J3. The manual p.12 says J4.2 for TX,
  but the PCB/schematic show J3.2; actual J4 is speaker output, not ground/UART.
- The manual p.11 lists U7 as W25Q256JVEQ/32MB, while schematic sheet6 labels
  U7 W25Q128JVFQ. The retained PCB has a 16-pin U7 and 8-pin U8; sheet6 labels
  U8 W55X16. These labels do not establish actual population or capacity.
  The manual requires using only one of U7/U8; verify fitted Flash before burning.
- S2-S9 and SW6-SW10 are solder/assembly selectors, not additional SW4 DIP bits.
  Their manual functions are documented without assuming actual fitted links.
  The manual p.13 RS-485 GPIO table repeats a GPIO number; popups use verified
  signal nets instead of deriving an unverified ENB GPIO from that table.
- NuWriter binaries, image addresses, erase settings and OpenBMC images are not
  supplied. No invented commands or pack-file settings are included. Software
  checks do not certify physical hardware, firmware operation or TRM compliance.

## Rebuild

Run from the workspace root:

```powershell
python tools/rebuild_board.py --board n9h30 --check
python tools/rebuild_board.py --board n9h30
```

`--check` compares conversion in a temporary directory, validates both Gerber
sides and verifies the guide without overwriting public HTML. Outputs belong
only under `openbmc-gh-pages/arm9/numaker-hmi-n9h30/`, never this source folder.
Keep the original complete archives; this conversion package is not a substitute
for all manufacturing/design records. Deployment files ready; not published.