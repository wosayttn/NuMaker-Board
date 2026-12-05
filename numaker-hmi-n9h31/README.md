# NuMaker-HMI-N9H31 (NK-N9H31A2)

ARM9 main-board guide for the supplied NK-N9H31A2 package. A1/A2 share the
NuMaker-HMI-N9H31 V1.1 main board; A2 uses the capacitive-touch (CTP) LCD kit,
whereas A1 uses RTP. This page locates the main board only.

- [Guide](../openbmc-gh-pages/arm9/numaker-hmi-n9h31/index.html)
- [Interactive BOM](../openbmc-gh-pages/arm9/numaker-hmi-n9h31/bom.html)
- [Retained user manual](en-us--UM_NuMaker_HMI_N9H31_A1_A2_EN_Rev1.00.pdf)
- [Profile](tools/profile.js) and [settings model](tools/power_on_settings.json)
- [Source-copy SHA256 manifest](build-data/source-copy.json)
- [PCB facts used for cross-checking](build-data/hardware-facts.json)
- [Conversion report](build-data/conversion-report.json)
- [Gerber render report](power-on-assets/gerber-render-report.json)

## Source And Verification

No power-on text file was supplied. The user explicitly approved using the
Rev1.00 manual and PCB/schematic as the settings source; no substitute text file
or hardware certification was invented.

Manual: **NuMaker-HMI-N9H31-A1/A2 User Manual**, Rev1.00, 2024-05-14, 55 pages.
SHA256: `25f75f4e5c625c2a495bbd06e0b6ece94b0b6eeb600d8b8eaa02a6eb63704369`.
The retained main-board ASC, BOM, placement XLSX, schematic, Gerber ZIP and the
complete original [hardware archive](source/en-us--NK-N9H31A1_A2.zip) preserve
their original bytes. Eleven retained source records have SHA256 hashes; both
outer and inner ZIP CRC checks pass. The original archive also retains the
independent TFT-LCD5 design, without fabricating a mounted assembly view.

The original PADS V2007 BASIC-250L yields 375 components, 1,327 pads, 317 nets
and 1,946 verified route endpoints. Only three explicit ASC values are used.
Strict XLSX import rejects a non-component reference at sheet
`NUMAKER-HMI-N9H31_V10`, row99; the workbook is retained but `importBom` is false.
The V10 sheet label does not override the supplied V1.1 PCB identity. Unknown
component values remain blank; no footprint or quantity gate was relaxed.

Gerber CAM origin is 254mm: standard SMD samples match F=249/249 and B=848/848,
and the wrong origin is rejected. Front/back images are 1680x1224 with matching
projection matrices. **PADS F corresponds to the manual's rear view; PADS B to
its front view.** The guide names both conventions; all selection boxes and
crops come from actual PCB data. Forty-six resolved functional components carry
Traditional Chinese descriptions and PDF-page references.

## Power-On Settings

In **SW1.1 / SW1.2** order: SPI NOR=OFF/OFF, NAND=ON/OFF, eMMC=OFF/ON,
USB ISP=ON/ON. The manual's tables use the opposite column order (2/1).
The independent USB-download operation sets positions1/2 ON for every target.

The guide's explicit, editable baseline for positions3-6 is ON/ON/OFF/ON:
12MHz crystal, watchdog disabled, JTAG enabled, UART0 boot messages enabled.
This is not a claim about factory switch positions. Their actual functions are:

- SW1.3: ON=12MHz crystal, OFF=UPLL output.
- SW1.4: ON=watchdog disabled, OFF=enabled.
- SW1.5: ON=GPJ GPIO, OFF=JTAG ICE.
- SW1.6: ON=UART0 boot messages enabled, OFF=disabled.

NAND/eMMC are documented boot encodings, not a claim that a compatible device
is fitted or connected. The verified main-board storage is SPI0 Flash and the
CON32 standard SD slot; CON32 is not microSD and does not prove fitted eMMC.
U9 is the audio Codec, not NAND. Images, addresses, DDR initialization files,
NuWriter binaries and physical device population still require confirmation.

## Connectors And Source Differences

- CON1 USB-C supplies5V and NUC123 U6 UART0 VCOM; the manual's terminal example
  is115200, not a universal firmware guarantee. It is not the target USB0 port.
- CON10 Micro-AB is USB0 Device/NuWriter. J8 must not force its ID low/Host for
  downloading. CON11 Type-A is USB1 Host, not an external power or flashing port.
- The p.15 J3 table reverses UART TX/RX labels relative to PE1 receive/PE0 transmit
  in the PCB/schematic circuit. J3 has no GND; never apply RS-232 voltage directly.
- UART1 uses CON8/U11 (RS232) or J4/U12 (RS485), with J5 selecting the RX path.
  UART8 uses CON9/U14 or J7/U13, with J6 selecting RX. Manual p.20 contains
  RS485_6/16 and UART6 labels inconsistent with the verified UART1/UART8 nets.
- U17 is listed as TS8121C in the manual, while the retained PCB uses decal
  TS6121C and part type ST6200T. Its network role is verified, not the fitted part.
- CON2 is main-CPU JTAG; SW1.5 must select JTAG. Its reset connection requires
  R34 short per the manual. J2 is the separate NUC123 VCOM MCU ICE interface.
- U8's manual W25Q256JVEIQ/32MB description and the alternate U7 footprint are
  not population proof. Confirm actual Flash before writing images.

## Rebuild

Run from the workspace root:

```powershell
python tools/rebuild_board.py --board n9h31 --check
python tools/rebuild_board.py --board n9h31
```

The check uses temporary conversion/BOM output and verifies the guide without
overwriting deployed HTML. Only public HTML belongs in the ARM9 submodule
folder; source records, PDF, JSON and images stay local. Keep complete original
archives as manufacturing/design backups. Deployment files ready; not published.
Software checks do not certify physical hardware, firmware or TRM compliance.