# NuMaker-IIoT-NUC980G1 pin assignment

- MCU: NUC980DK63YC, LQFP128 (U5), 64 MB DDR2 per UM; shared BOM U5 says NUC980DK71YC (128 MB) — confirm fitted silicon/DDR before DDR init
- Physical pins: 128 total, 92 GPIO/MFP pins, 36 dedicated/power/analog/clock/USB pins
- Groups: ebi 22, gpio 11, emac 10, i2c 8, uart 8, sdh 7, qspi 6, i2s 5, adc 4, spi 4, jtag 4, pwm 2, usbd 1
- Files: `board_pins.toml` (source of truth), `alt_functions.toml` (92 bonded pins),
  `gen_pins.py`, `generated/` (nu_pin_init.c, board_pins.h/.md/.csv, alt_functions.md/.csv)
- Regenerate: `python3 gen_pins.py board_pins.toml --format all`

## Sources

- Board function: UM Rev 1.01 (2024-06-25) connector tables + embedded schematic Figure 5-2 GPIO List
  (p.31) and Figure 5-4 NUC980DK (p.33); shared G1/G2 V1.1 PCB.
- Physical pin/net: `build-data/*.ibom.json` U5 pads (128 pads, pin1 marker on pad 0,
  physical pin = pad order). G1 also has `hardware-facts.json` with identical U5 pin/net
  map; G2 ibom U5 net list is byte-identical to G1 (verified), so G1/G2 pin assignment
  is identical — only MCU/DDR variant differs.
- MFP values + alt table: NUC980 TRM Rev 1.05 section 4.2.3 (pp.74-94), parsed per pin.
  Cross-check asserted in build: every board-selected mfp is a legal TRM alt value
  for that pin (92/92). `nu_pin_init.c` gcc `-fsyntax-only -Wall -Wextra` with stub
  board.h passed.

## Conflicts / uncertainties (25 pins confidence=medium)

- Jumper-muxed pins generated with the GPIO-List first function; alternatives in TOML
  notes: PA0/PA1 I2C0 vs CAN3 (JP7/JP8), PC0 EBI vs CAN2 (JP12), PC3/PC4 EBI vs CAN0
  (JP10/JP11), PB8 LED_Y vs CAN2_RXD (JP3), PG13/PG14 JTAG vs CAN1 (JP4/JP5) and
  SPI1/UART5 on NU2/NU4.
- PB1/PB3 generated as ADC_AIN1/3; NU3 exposes UART9_TXD/RXD. PB4/PB6 generated as
  I2C1; NU3/CON11 expose UART7/ADC. PB5/PB7 I2C2 (NU2) vs ADC_AIN5/7.
- PG15 generated as GPIO LED_G; CON12.2 also routes PG15 as JTAG0_nTRST (mfp 0x7).
  Using JTAG nTRST and LED4 simultaneously is not possible.
- PG11/PG12 generated as JTAG0_TDO/TCK; NU2 exposes SPI1_SS0/CLK on same pins.
- PD12-PD15, PF9/PF10, PG6/PG7 UART/I2C primary, PWM alternative in notes.
- PF7/PF8: UM Arduino table says PWM2/PWM3; GPIO List/TRM name is PWM02/PWM03
  (PWM0 ch2/ch3, mfp 0x4). TOML uses TRM name.
- QSPI0_DO/DI/D2/D3 and SPI0_DO/DI are board names; TRM names QSPI0_MOSI0/MISO0/
  MOSI1/MISO1 and SPI0_MOSI/MISO (alt table uses TRM names).
- CFG straps PG0/PG1/PG3/PG5/PG8/PG9 sampled at reset (PwrOnSet), generated GPIO.
- PE12/K2 is user key, not reset (K3=NRESET), despite UM text.

## Not verified

- No on-board test, no firmware integration, nothing pushed/committed.
- Fitted MCU variant/DDR size and jumper/solder-option population not confirmed.
- Direction fields inferred from signal names, not from schematic drive analysis.
