# NuMaker-IIoT-NUC980G1

ARM9 guide for the supplied NK-980IOTG1 package and shared G1/G2 V1.1 PCB.
Settings and annotations come directly from the matching G1 user manual,
cross-checked against the retained PCB, schematic and BOM.

- [Guide](../openbmc-gh-pages/arm9/numaker-iot-nuc980g1/index.html)
- [Interactive BOM](../openbmc-gh-pages/arm9/numaker-iot-nuc980g1/bom.html)
- [Retained user manual](en-us--UM_NuMaker_IIoT_NUC980G1_EN_Rev1.01.pdf)
- [Profile](tools/profile.js) and [settings model](tools/power_on_settings.json)
- [Source-copy and reused-asset hashes](build-data/source-copy.json)
- [Verified PCB facts](build-data/hardware-facts.json)
- [Conversion and BOM report](build-data/conversion-report.json)
- [Gerber render report](power-on-assets/gerber-render-report.json)

## Retained Sources

Manual: **NuMaker-IIoT-NUC980G1 User Manual**, Rev1.01, 2024-06-25,46pages.
SHA256: `6db897ae0f91977916e777251d0b9c48880aeee40827366bcbb115e4e7a2e8f4`.
Eleven original source records retain the complete hardware ZIP, main ASC,
BOM/assembly workbooks, schematic, Gerber ZIP, manual and four required layers.
Outer and inner ZIP CRCs pass. No power-on text file is required or generated.

The original ASC/BOM and all four retained Gerber layers are byte-identical to
the previously retained G2 sources. The complete converted PCB data (excluding
only board identity metadata) and component/BOM data were also compared equal
before reusing front/back PNGs, projection and render report. Reused files and
their SHA256 hashes are recorded separately under `reusedAssets`; this proves
geometry compatibility, not actual G1/G2 population or firmware equivalence.

Conversion:331components,1,169pads,279nets,1,630verified routed endpoints.
Strict BOM parsing accepts288records and applies284matching components.
Four footprint mismatches (M1,D1,D2,F2),43board-only references,47blank values
and three non-component assembly rows remain explicit in the report. Assembly
notes are not treated as proof of the current fitted links. X4's explicit ASC
12MHz differs from BOM25MHz; BOM precedence is recorded, not silently hidden.
U8's BOM package text and library footprint naming are source labels, not a
physical-package certification.

Gerber CAM origin254mm independently matches F626/626 and B372/372 SMD pads;
the incorrect origin is rejected. Reused images are1680x979 with unchanged
projection matrices, mirrored back view and no guessed manual-photo coordinates.
Fifty-five resolved functional references have Traditional Chinese descriptions
and PDF-page references, including all CAN mux headers and QSPI straps.

## Power-On Settings

The G1 manual p.11/p.21 and common schematic use these states, explicitly in
**SW1.1 / SW1.2** order (the manual table columns are2/1):

| Source | SW1.1 | SW1.2 |
| --- | --- | --- |
| USB ISP | ON | ON |
| SD/eMMC | OFF | ON |
| Parallel NAND | ON | OFF |
| QSPI0 Flash | OFF | OFF |

Every target's independent USB-download operation sets both positions ON.
SPI NAND and SPI NOR share the QSPI0 code, but need different real solder
conditions. They must not be confused with the parallel-NAND code:

| R27 | R26 | Documented QSPI subtype |
| --- | --- | --- |
| Soldered | Soldered | SPI NAND1-bit |
| Soldered | Removed | SPI NAND4-bit |
| Removed | Soldered | SPI NOR4-bit |
| Removed | Removed | SPI NOR1-bit |

R26 has no BOM record; do not infer that it is removed. R27 is listed10K, but
the actual fitted state still needs checking. R24 controls the boot watchdog
condition and R25 UART0 boot messages; neither is an extra DIP position.
The physical CON8 microSD/TF slot does not prove a fitted eMMC device. Parallel
NAND/NOR options do not guarantee a compatible device or valid boot image.

## Important Source Differences

- G1 manual lists NUC980DK63YC; the supplied shared BOM U5 says NUC980DK71YC.
  Confirm actual silicon and DDR capacity before selecting a DDR initializer.
  The G1 page identity is the requested kit, not a fitted-CPU certification.
- Manual p.8 names K2 as Reset while also assigning K2 to PE12 user input.
  Actual PCB/schematic show K3=NRESET and K2=PE12. Only K3 is marked Reset.
- CON4 USB-C is NUC123 U6 UART0 VCOM; CON9 USB-C is target USB0 Device/Host.
  JP1 can force USB0 Host and must not do so for ISP. CON10 Type-A is USB1 Host.
  The manual's115200 terminal example is not a universal firmware guarantee.
- Manual power models use CON4,CON9 or JP14(+5V/VSS). Check actual power isolation
  before using multiple sources. JP15 is RTC backup, not a5V input.
- U7/U8 Flash positions are mutually exclusive per the manual. BOM/manual name
  W25N01GVZEIG128MB for U8 does not establish actual fitted population.
- CON12 JTAG TMS/TDI require JP4/JP5(1-2); its Reset path has an R33 assembly
  condition. CON3 is the separate NUC123 VCOM MCU ICE interface.
- CAN0 shares PC3/4 with EBI via JP10/11; CAN1 shares JTAG via JP4/5;
  CAN2 shares PB8 LED/PC0 EBI via JP3/12; CAN3 shares I2C via JP7/8.
  Confirm paired selectors and firmware rather than treating all uses as active.
- NuWriter p.26-29 describes example SPL/U-Boot/DTB/kernel/environment downloads.
  Example offsets depend on the BSP and Flash layout; this guide does not
  silently apply them, invent a pack file, or perform physical Flash writes.

## Rebuild

From the workspace root:

```powershell
python tools/rebuild_board.py --board nuc980g1 --check
python tools/rebuild_board.py --board nuc980g1
```

`--check` compares conversion in a temporary directory, validates both Gerber
sides and verifies the guide without overwriting deployed HTML. Shared tools
and uniform board-local entries are reused. Only public Guide/BOM HTML belongs
in the ARM9 submodule folder; inputs, PDF, JSON and assets remain local. Keep
the full original archives as design/manufacturing backups. Deployment files
ready; not published. No physical-hardware, firmware or TRM certification is claimed.