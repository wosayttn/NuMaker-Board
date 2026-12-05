# NuMaker-HMI-N9H20

ARM9 main-board guide for the supplied NK-N9H20 package. Download package V1.00
contains the retained V2.0 main-board design; these versions are not conflated.

- [Guide](../openbmc-gh-pages/arm9/numaker-hmi-n9h20/index.html)
- [Interactive BOM](../openbmc-gh-pages/arm9/numaker-hmi-n9h20/bom.html)
- [Retained user manual](en-us--UM_NuMaker-HMI-N9H20_User_Manual_EN_Rev1.01.pdf)
- [Profile](tools/profile.js) and [settings model](tools/power_on_settings.json)
- [Source-copy SHA256 manifest](build-data/source-copy.json)
- [PCB facts](build-data/hardware-facts.json)
- [Conversion report](build-data/conversion-report.json)
- [Gerber render report](power-on-assets/gerber-render-report.json)

## Retained Sources

No power-on text file was supplied. The user explicitly approved manual/PCB-based
settings. No replacement text file or modes from another board are fabricated.

Manual: **NuMaker-HMI-N9H20 User Manual**, Rev1.01, 2023-04-13, 42 PDF pages.
SHA256: `b9f16c5a985441c5ce4cccc75599fc3c8c367edb62cba3e3d9d3c05f0c776567`.
Ten retained records cover the complete original ZIP, main ASC/XLS/schematic,
Gerber ZIP, manual and four mask/silk layers. Both ZIP CRC checks pass. The ZIP
also retains the separate LCD4.3 design; the manual's SPI2UART(B) board is a
reference design, not an installed assembly inferred by this guide.

Conversion:323 components,1,222 pads,249 nets,1,772 verified route endpoints.
There are no explicit PADS Value attributes. The strict BOM parser finds no
supported component records, so `importBom:false` retains all323 values blank.
No reference/quantity/footprint requirements were relaxed.

Gerber origin254mm gives F138/138 and B908/908 SMD matches, with wrong-origin
rejection. Images1680x1320 share the verified PCB projection; the back is mirrored.
Thirty-five resolved functional main-board components have Traditional Chinese
popups and manual-page references. Unknown assembly states remain conditional.

## Actual Boot Control

Manual p.11 defines only a two-pin JP1:

- Open1-2: Normal Mode.
- Short1-2: USB Booting through USB Device CON6.

This is not a DIP switch. Neither independent SPI/NAND/eMMC boot selections nor
a full ROM boot priority are derived from that table. In particular, the N9H26
SD -> SPI -> USB order is not copied to this board. The actual fitted storage,
image and firmware must be checked separately.

## Connectors And Differences

- CON6 is a Micro-AB footprint in the retained PCB; manual calls it Mini USB.
  Select a cable matching the fitted Device connector, not USB VCOM.
- CON3 is a5V DC input; PCB pins1/2=VS, pin3 is the input route. S3 controls
  PWREN. CON4/CON5 are battery-related; USB VBUS is also described as a supply
  option. Never infer battery voltage/chemistry or directly parallel sources.
- CON12 is a DB9 through U9 RS-232 transceiver. Do not connect its voltage to
  TTL UART. Baud and framing are actual-firmware settings, not copied presets.
- CON1 is the64-signal LCD/CMOS connector; CON2 is10-pin SPI expansion. Some
  manual table headings say CON1 for the SPI connector. Main and child references
  are kept distinct; no child hotspots are guessed on the main board.
- U1 is N9H20K51N CPU; U10 is the Codec. Manual p.11 lists U1/NAU8822A for the
  speaker table, inconsistent with this PCB. JP4 is RSPKOUT/LSPKOUT, not GND.
- CON8 is the documented SD0 microSD/TF slot; CON7 is another SD-related design
  position with unverified population/mux conditions. U6 NAND and U5/U7 SPI
  positions are source facts, not actual-capacity or bootability guarantees.
- X2 photo says12MHz while retained part type contains27M and has no Value.
  The frequency is not guessed or inserted as a fitted BOM value.
- SW3 is Reset, S3 power enable, K1-K6 matrix keys. Other S/SW pads remain solder
  or mux options, not invented boot DIP positions.
- Download tools, images, addresses and erase settings are not supplied by this
  guide; no unverified flashing commands are generated.

## Rebuild

From the workspace root:

```powershell
python tools/rebuild_board.py --board n9h20 --check
python tools/rebuild_board.py --board n9h20
```

Checks use temporary conversion/BOM output and guide verification, not deployed
HTML writes. Source data, manual, JSON and images stay local; only Guide/BOM HTML
belongs in the ARM9 submodule folder. Preserve full original design archives.
Deployment files ready; not published. No hardware/firmware/TRM certification is claimed.