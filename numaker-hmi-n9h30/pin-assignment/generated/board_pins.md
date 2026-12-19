# Pin assignment - NuMaker-HMI-N9H30

MCU: N9H30F61IEC  Schematic: UM_NuMaker-emWin-N9H30_User_Manual_EN_Rev2.12.pdf rev 2.12

| physical_pin | pin | signal | mfp | net | direction | connected_to | notes |
|---|---|---|---|---|---|---|---|
| 1 | PG3 | I2C1_SDA | 0x8 |  | bidir | CMOS sensor CON9.22/CON10.22 |  |
| 2 | PG2 | I2C1_SCL | 0x8 |  | out | CMOS sensor CON9.21/CON10.21 |  |
| 3 | PG1 | I2C0_SDA | 0x8 |  | bidir | NAU88C22 codec U10 / LCD touch CON8.50 |  |
| 4 | PG0 | I2C0_SCL | 0x8 |  | out | NAU88C22 codec U10 / LCD touch CON8.49 |  |
| 5 | PG14 | I2S_LRCK | 0x8 |  | out | NAU88C22 codec U10 |  |
| 6 | PG13 | I2S_BCLK | 0x8 |  | in | NAU88C22 U10 via SW8 (2-3=I2S) | Dual-use: SW8 1-2 = RS-485_6 ENB (UART6_RTS, MFP 0x9); I2S selected here |
| 7 | PG12 | I2S_DI | 0x8 |  | in | NAU88C22 U10 via SW7 (2-3=I2S) | Dual-use: SW7 1-2 = RS-485_6 RX (UART6_RXD, MFP 0x9); I2S selected here. UM p.13 RS-485 table repeats PG12 for ENB (error) |
| 8 | PG11 | I2S_DO | 0x8 |  | out | NAU88C22 U10 via SW6 (2-3=I2S) | Dual-use: SW6 1-2 = RS-485_6 TX (UART6_TXD, MFP 0x9) to MAX3485 U11/CON5; I2S selected here |
| 9 | PG10 | I2S_MCLK | 0x8 |  | out | NAU88C22 codec U10 |  |
| 10 | VDD33 | VDD33 |  |  |  |  | 3.3V IO supply (IO_VDD) |
| 11 | VSS | VSS |  |  |  |  | Ground |
| 12 | VDD12 | VDD12 |  |  |  |  | 1.2V core supply (CORE_VDD) |
| 13 | VSS | VSS |  |  |  |  | Ground |
| 14 | VDD18 | VDD18 |  |  |  |  | 1.8V DDR supply (DDR_VDD) |
| 15 | VSS | VSS |  |  |  |  | Ground |
| 16 | VDD18 | VDD18 |  |  |  |  | 1.8V DDR supply (DDR_VDD) |
| 17 | VSS | VSS |  |  |  |  | Ground |
| 18 | VDD18 | VDD18 |  |  |  |  | 1.8V DDR supply (DDR_VDD) |
| 19 | VSS | VSS |  |  |  |  | Ground |
| 20 | VDD33 | VDD33 |  |  |  |  | 3.3V IO supply (IO_VDD) |
| 21 | VDD12 | VDD12 |  |  |  |  | 1.2V core supply (CORE_VDD) |
| 22 | PF14 | UART2_CTS | 0x9 |  | in | RS-232 DB9 CON6 via transceiver U12; J6.4 |  |
| 23 | PF13 | UART2_RTS | 0x9 |  | out | RS-232 DB9 CON6 via transceiver U12; J6.3 |  |
| 24 | PF12 | UART2_RXD | 0x9 |  | in | RS-232 DB9 CON6 via transceiver U12; J6.2 |  |
| 25 | PF11 | UART2_TXD | 0x9 |  | out | RS-232 DB9 CON6 via transceiver U12; J6.1 |  |
| 26 | PG9 | LCD_DEN | 0x2 |  | out | LCD connector CON8 |  |
| 27 | PG8 | LCD_VSYNC | 0x2 |  | out | LCD connector CON8 |  |
| 28 | PG7 | LCD_HSYNC | 0x2 |  | out | LCD connector CON8 |  |
| 29 | PG6 | LCD_CLK | 0x2 |  | out | LCD connector CON8 |  |
| 30 | PD15 | LCD_DATA23 | 0x2 |  | out | LCD connector CON8 |  |
| 31 | PD14 | LCD_DATA22 | 0x2 |  | out | LCD connector CON8 |  |
| 32 | PD13 | LCD_DATA21 | 0x2 |  | out | LCD connector CON8 |  |
| 33 | PD12 | LCD_DATA20 | 0x2 |  | out | LCD connector CON8 |  |
| 34 | PD11 | LCD_DATA19 | 0x2 |  | out | LCD connector CON8 |  |
| 35 | PD10 | LCD_DATA18 | 0x2 |  | out | LCD connector CON8 |  |
| 36 | PD9 | LCD_DATA17 | 0x2 |  | out | LCD connector CON8 |  |
| 37 | PD8 | LCD_DATA16 | 0x2 |  | out | LCD connector CON8 |  |
| 38 | PA15 | LCD_DATA15 | 0x2 |  | out | LCD connector CON8 |  |
| 39 | PA14 | LCD_DATA14 | 0x2 |  | out | LCD connector CON8 |  |
| 40 | PA13 | LCD_DATA13 | 0x2 |  | out | LCD connector CON8 |  |
| 41 | PA12 | LCD_DATA12 | 0x2 |  | out | LCD connector CON8 |  |
| 42 | PA11 | LCD_DATA11 | 0x2 |  | out | LCD connector CON8 |  |
| 43 | PA10 | LCD_DATA10 | 0x2 |  | out | LCD connector CON8 |  |
| 44 | VDD33 | VDD33 |  |  |  |  | 3.3V IO supply (IO_VDD) |
| 45 | PA9 | LCD_DATA9 | 0x2 |  | out | LCD connector CON8; S9 power-on setting strap | Also PwrOnSet9 boot strap, sampled at reset |
| 46 | PA8 | LCD_DATA8 | 0x2 |  | out | LCD connector CON8; S8 power-on setting strap | Also PwrOnSet8 boot strap, sampled at reset |
| 47 | PA7 | LCD_DATA7 | 0x2 |  | out | LCD connector CON8; S7 power-on setting strap | Also PwrOnSet7 boot strap, sampled at reset |
| 48 | PA6 | LCD_DATA6 | 0x2 |  | out | LCD connector CON8; S6 power-on setting strap | Also PwrOnSet6 boot strap, sampled at reset |
| 49 | PA5 | LCD_DATA5 | 0x2 |  | out | LCD connector CON8; S5 power-on setting strap | Also PwrOnSet5 boot strap, sampled at reset |
| 50 | PA4 | LCD_DATA4 | 0x2 |  | out | LCD connector CON8; S4 power-on setting strap | Also PwrOnSet4 boot strap, sampled at reset |
| 51 | PA3 | LCD_DATA3 | 0x2 |  | out | LCD connector CON8; S3 power-on setting strap | Also PwrOnSet3 boot strap, sampled at reset |
| 52 | PA2 | LCD_DATA2 | 0x2 |  | out | LCD connector CON8; S2 power-on setting strap | Also PwrOnSet2 boot strap, sampled at reset |
| 53 | PA1 | LCD_DATA1 | 0x2 |  | out | LCD connector CON8; SW4.2 boot-source strap | Also PwrOnSet1 boot strap, sampled at reset |
| 54 | PA0 | LCD_DATA0 | 0x2 |  | out | LCD connector CON8; SW4.1 boot-source strap | Also PwrOnSet0 boot strap, sampled at reset |
| 55 | ADC0 | BAT_LVD |  | ADC0 | analog | RTC battery BT1/J1 voltage detect | Analog ADC input, no MFP |
| 56 | ADC6 | TP_XM |  | ADC6 | analog | LCD touch CON8.43 | Analog ADC input, no MFP |
| 57 | ADC4 | TP_YM |  | ADC4 | analog | LCD touch CON8.44 | Analog ADC input, no MFP |
| 58 | AVSS | AVSS |  |  |  |  | ADC analog ground |
| 59 | AVDD33 | AVDD33 |  |  |  |  | ADC analog 3.3V supply |
| 60 | ADC7 | TP_XP |  | ADC7 | analog | LCD touch CON8.41 | Analog ADC input, no MFP |
| 61 | ADC5 | TP_YP |  | ADC5 | analog | LCD touch CON8.46 | Analog ADC input, no MFP |
| 62 | ADC1 | ADC1 |  |  | analog |  | GPIO List function blank; no board function found |
| 63 | ADC3 | VSENSE |  | ADC3 | analog | LCD touch CON8.42 (Vsen) | Analog ADC input, no MFP |
| 64 | ADC2 | ADC2 |  |  | analog |  | GPIO List function blank; no board function found |
| 65 | VREF | VREF |  | N16926334 | analog |  | ADC voltage reference (datasheet pin list); PCB net is auto-named, connection via resistor not in hardware-facts |
| 66 | RTC_VDD | RTC_VDD33 |  |  |  | RTC battery BT1/J1 | RTC 3.3V supply |
| 67 | SYS_PWREN | SYS_PWREN |  |  | out |  | Datasheet pin list name; PCB net unnamed in hardware-facts, board connection not verified |
| 68 | SYS_nWAKEUP | SYS_nWAKEUP |  |  | in |  | RTC wake-up input (datasheet); PCB net unnamed in hardware-facts, board connection not verified |
| 69 | X32_IN | RTC_XI |  |  | in | 32.768kHz crystal | RTC crystal input |
| 70 | X32_OUT | RTC_XO |  |  | out | 32.768kHz crystal | RTC crystal output |
| 71 | PH4 | UART1_TXD | 0x9 |  | out | Expansion CON7 |  |
| 72 | PH5 | UART1_RXD | 0x9 |  | in | Expansion CON7 |  |
| 73 | PH6 | UART1_RTS | 0x9 |  | out | Expansion CON7 |  |
| 74 | PH7 | UART1_CTS | 0x9 |  | in | Expansion CON7 |  |
| 75 | PH8 | UART4_TXD | 0x9 |  | out | Expansion CON7 |  |
| 76 | PH9 | UART4_RXD | 0x9 |  | in | Expansion CON7 |  |
| 77 | PH10 | UART4_RTS | 0x9 |  | out | Expansion CON7 |  |
| 78 | PH11 | UART4_CTS | 0x9 |  | in | Expansion CON7 |  |
| 79 | PH12 | UART8_TXD | 0x9 |  | out | Expansion CON7 |  |
| 80 | VDD33 | VDD33 |  |  |  |  | 3.3V IO supply (IO_VDD) |
| 81 | VSS | VSS |  |  |  |  | Ground |
| 82 | VDD12 | VDD12 |  |  |  |  | 1.2V core supply (CORE_VDD) |
| 83 | PH13 | UART8_RXD | 0x9 |  | in | Expansion CON7 |  |
| 84 | PH14 | UART8_RTS | 0x9 |  | out | Expansion CON7 |  |
| 85 | PH15 | UART8_CTS | 0x9 |  | in | Expansion CON7 |  |
| 86 | PI0 | VCAP_PWDN | 0x0 |  | out | CMOS sensor CON9.19/CON10.19 (S_PWDN) | GPIO: TRM PI0 alt is only 0xE=EBI_DATA0, no VCAP_PWDN function |
| 87 | PI1 | UART7_TXD | 0x9 |  | out | Expansion CON7.11 |  |
| 88 | PI2 | UART7_RXD | 0x9 |  | in | Expansion CON7.13 |  |
| 89 | PI3 | CAN0_RXD | 0xC |  | in | CAN transceiver U13 via SW9 (1-2=CAN) | Dual-use: SW9 2-3 = CMOS S_CLK (VCAP_CLKO, MFP 0x3); CAN selected here (nk-n9h30) |
| 90 | PI4 | CAN0_TXD | 0xC |  | out | CAN transceiver U13 via SW10 (1-2=CAN) | Dual-use: SW10 2-3 = CMOS S_PCLK (VCAP_PCLK, MFP 0x3); CAN selected here (nk-n9h30) |
| 91 | PI5 | VCAP_HSYNC | 0x3 |  | in | CMOS sensor CON9.18/CON10.18 |  |
| 92 | PI6 | VCAP_VSYNC | 0x3 |  | in | CMOS sensor CON9.17/CON10.17 |  |
| 93 | PI7 | VCAP_nRST | 0x0 |  | out | CMOS sensor CON9.20/CON10.20 (S_nRST) | GPIO sensor reset assumed; TRM 0x3 on PI7 is VCAP_FIELD, not nRST |
| 94 | PI8 | VCAP_DATA0 | 0x3 |  | in | CMOS sensor CON9/CON10 S_D0 |  |
| 95 | PI9 | VCAP_DATA1 | 0x3 |  | in | CMOS sensor CON9/CON10 S_D1 |  |
| 96 | PI10 | VCAP_DATA2 | 0x3 |  | in | CMOS sensor CON9/CON10 S_D2 |  |
| 97 | PI11 | VCAP_DATA3 | 0x3 |  | in | CMOS sensor CON9/CON10 S_D3 |  |
| 98 | PI12 | VCAP_DATA4 | 0x3 |  | in | CMOS sensor CON9/CON10 S_D4 |  |
| 99 | PI13 | VCAP_DATA5 | 0x3 |  | in | CMOS sensor CON9/CON10 S_D5 |  |
| 100 | PI14 | VCAP_DATA6 | 0x3 |  | in | CMOS sensor CON9/CON10 S_D6 |  |
| 101 | PI15 | VCAP_DATA7 | 0x3 |  | in | CMOS sensor CON9/CON10 S_D7 |  |
| 102 | VDD12 | VDD12 |  |  |  |  | 1.2V core supply (CORE_VDD) |
| 103 | VSS | VSS |  |  |  |  | Ground |
| 104 | VDD33 | VDD33 |  |  |  |  | 3.3V IO supply (IO_VDD) |
| 105 | PB0 | UART5_TXD | 0x9 |  | out | Expansion CON7.7 |  |
| 106 | PB1 | UART5_RXD | 0x9 |  | in | Expansion CON7.9 |  |
| 107 | PB2 | LCD_PWM | 0xD |  | out | LCD connector CON8.37 | PWM0 output (nk-n9h30 nu_pin_init.c) |
| 108 | PB3 | BUZZER | 0xD | BEEPER | out | Buzzer BZ1 via transistor (net BEEPER) | PWM1 output (nk-n9h30 nu_pin_init.c); PCB net name is BEEPER |
| 109 | PB4 | KEY_Col0 | 0x0 |  | in | Key matrix K1/K3/K5 | GPIO; alt 0x9=UR6_RTS not used |
| 110 | PB5 | KEY_Col1 | 0x0 |  | in | Key matrix K2/K4/K6 | GPIO; alt 0x9=UR6_CTS / 0xF=CLK_OUT not used |
| 111 | PB6 | SPI0_SS0 | 0xB |  | out | SPI flash U7/U8 (only one fitted) |  |
| 112 | PB7 | SPI0_CLK | 0xB |  | out | SPI flash U7/U8 (only one fitted) |  |
| 113 | PB8 | SPI0_DATA0 | 0xB |  | bidir | SPI flash U7/U8 (only one fitted) |  |
| 114 | PB9 | SPI0_DATA1 | 0xB |  | bidir | SPI flash U7/U8 (only one fitted) |  |
| 115 | PB10 | SPI0_DATA2 | 0xB |  | bidir | SPI flash U7/U8 (only one fitted) |  |
| 116 | PB11 | SPI0_DATA3 | 0xB |  | bidir | SPI flash U7/U8 (only one fitted) |  |
| 117 | PB12 | UART10_TXD | 0x9 |  | out | Expansion CON7.21 |  |
| 118 | PB13 | UART10_RXD | 0x9 |  | in | Expansion CON7.23 |  |
| 119 | PB14 | UART10_RTS | 0x9 |  | out | Expansion CON7.25 |  |
| 120 | PB15 | UART10_CTS | 0x9 |  | in | Expansion CON7.27 |  |
| 121 | PG4 | LCD_RST | 0x0 |  | out | LCD connector CON8.38 | GPIO; alt NAND_nCS1/UR7_TXD/SPI1_DATA2 not used |
| 122 | PG5 | TOUCH_INT | 0x0 |  | in | LCD connector CON8.51 | GPIO; alt NAND_RDY1/UR7_RXD/SPI1_DATA3 not used |
| 123 | PC0 | NAND_D0 | 0x5 |  | bidir | NAND flash U9 |  |
| 124 | PC1 | NAND_D1 | 0x5 |  | bidir | NAND flash U9 |  |
| 125 | PC2 | NAND_D2 | 0x5 |  | bidir | NAND flash U9 |  |
| 126 | PC3 | NAND_D3 | 0x5 |  | bidir | NAND flash U9 |  |
| 127 | PC4 | NAND_D4 | 0x5 |  | bidir | NAND flash U9 |  |
| 128 | PC5 | NAND_D5 | 0x5 |  | bidir | NAND flash U9 |  |
| 129 | PC6 | NAND_D6 | 0x5 |  | bidir | NAND flash U9 |  |
| 130 | PC7 | NAND_D7 | 0x5 |  | bidir | NAND flash U9 |  |
| 131 | PC8 | NAND_nCS0 | 0x5 |  | out | NAND flash U9 |  |
| 132 | PC9 | NAND_ALE | 0x5 |  | out | NAND flash U9 |  |
| 133 | PC10 | NAND_CLE | 0x5 |  | out | NAND flash U9 |  |
| 134 | PC11 | NAND_nWE | 0x5 |  | out | NAND flash U9 |  |
| 135 | PC12 | NAND_nRE | 0x5 |  | out | NAND flash U9 |  |
| 136 | PC13 | NAND_RDY0 | 0x5 |  | in | NAND flash U9 |  |
| 137 | PC14 | NAND_nWP | 0x5 |  | out | NAND flash U9 |  |
| 138 | PJ3 | JTAG_TDO |  | PJ3 | out | ICE header J2.7 | S4 open=JTAG, short=PJ[4:0] GPIO (PwrOnSet); TRM SYS_GPJ_MFPL 0xF=JTAG, no MFP write generated |
| 139 | PJ0 | JTAG_TCK |  | PJ0 | in | ICE header J2.5 | S4 open=JTAG, short=PJ[4:0] GPIO (PwrOnSet); TRM SYS_GPJ_MFPL 0xF=JTAG, no MFP write generated |
| 140 | PJ1 | JTAG_TMS |  | PJ1 | in | ICE header J2.4 | S4 open=JTAG, short=PJ[4:0] GPIO (PwrOnSet); TRM SYS_GPJ_MFPL 0xF=JTAG, no MFP write generated |
| 141 | PJ2 | JTAG_TDI |  | PJ2 | in | ICE header J2.3 | S4 open=JTAG, short=PJ[4:0] GPIO (PwrOnSet); TRM SYS_GPJ_MFPL 0xF=JTAG, no MFP write generated |
| 142 | PJ4 | JTAG_nTRST |  | PJ4 | in | ICE header J2.2 | S4 open=JTAG, short=PJ[4:0] GPIO (PwrOnSet); TRM SYS_GPJ_MFPL 0xF=JTAG, no MFP write generated |
| 143 | nRESET | nRST |  | NRST | in | Reset button SW5 / ICE J2.8 | Dedicated reset, no MFP |
| 144 | VDD33 | VDD33 |  |  |  |  | 3.3V IO supply (IO_VDD) |
| 145 | VSS | VSS |  |  |  |  | Ground |
| 146 | VDD12 | VDD12 |  |  |  |  | 1.2V core supply (CORE_VDD) |
| 147 | VSS | VSS |  |  |  |  | Ground |
| 148 | VDD18 | VDD18 |  |  |  |  | 1.8V DDR supply (DDR_VDD) |
| 149 | VSS | VSS |  |  |  |  | Ground |
| 150 | VDD18 | VDD18 |  |  |  |  | 1.8V DDR supply (DDR_VDD) |
| 151 | VSS | VSS |  |  |  |  | Ground |
| 152 | VDD18 | VDD18 |  |  |  |  | 1.8V DDR supply (DDR_VDD) |
| 153 | VSS | VSS |  |  |  |  | Ground |
| 154 | VDD33 | VDD33 |  |  |  |  | 3.3V IO supply (IO_VDD) |
| 155 | PD0 | SD0_CMD | 0x6 |  | bidir | MicroSD slot CON3 |  |
| 156 | PD1 | SD0_CLK | 0x6 |  | out | MicroSD slot CON3 |  |
| 157 | PD2 | SD0_DATA0 | 0x6 |  | bidir | MicroSD slot CON3 |  |
| 158 | PD3 | SD0_DATA1 | 0x6 |  | bidir | MicroSD slot CON3 |  |
| 159 | PD4 | SD0_DATA2 | 0x6 |  | bidir | MicroSD slot CON3 |  |
| 160 | PD5 | SD0_DATA3 | 0x6 |  | bidir | MicroSD slot CON3 |  |
| 161 | PD6 | SD0_nCD | 0x6 |  | in | MicroSD slot CON3 |  |
| 162 | PD7 | LCD_CS | 0x0 |  | out | LCD connector CON8.3 | GPIO only in TRM (no alt function); not SD0PWR |
| 163 | VDD12 | VDD12 |  |  |  |  | 1.2V core supply (CORE_VDD) |
| 164 | VDD12 | VDD12 |  |  |  |  | 1.2V core supply (CORE_VDD) |
| 165 | VSS | VSS |  |  |  |  | Ground |
| 166 | VDD12 | VDD12 |  |  |  |  | 1.2V core supply (CORE_VDD) |
| 167 | PH3 | LCD_BLEN | 0x0 |  | out | LCD connector CON8.4 | GPIO backlight enable assumed; alt 0xD=PWM3 could dim backlight, nk-n9h30 does not set PH3 |
| 168 | PH2 | LED3 | 0x0 |  | out | Indicator LED3 | GPIO; alt I2C1_SCL/UR9_TXD/CAN0_RX/PWM2/EINT2 not used |
| 169 | PE13 | UART3_RXD | 0xA |  | in | Expansion CON7.5 | CONFLICT: TRM Rev1.02 SYS_GPE_MFPH says 1010=UR3_RXD, 1001=UR8_CTS; nk-n9h30 nu_pin_init.c writes 0x9. TRM value used, not board-verified |
| 170 | PE12 | UART3_TXD | 0xA |  | out | Expansion CON7.3 | CONFLICT: TRM Rev1.02 SYS_GPE_MFPH says 1010=UR3_TXD, 1001=UR8_RTS; nk-n9h30 nu_pin_init.c writes 0x9. TRM value used, not board-verified |
| 171 | PE11 | RMII1_RXERR | 0x1 |  | in | RMII PHY U16 (IP101GR), RJ45 CON13 |  |
| 172 | PE10 | RMII1_CRSDV | 0x1 |  | in | RMII PHY U16 (IP101GR), RJ45 CON13 |  |
| 173 | PE9 | RMII1_RXD1 | 0x1 |  | in | RMII PHY U16 (IP101GR), RJ45 CON13 |  |
| 174 | PE8 | RMII1_RXD0 | 0x1 |  | in | RMII PHY U16 (IP101GR), RJ45 CON13 |  |
| 175 | PE7 | RMII1_REFCLK | 0x1 |  | in | RMII PHY U16 (IP101GR), RJ45 CON13 |  |
| 176 | PE6 | RMII1_TXEN | 0x1 |  | out | RMII PHY U16 (IP101GR), RJ45 CON13 |  |
| 177 | PE5 | RMII1_TXD1 | 0x1 |  | out | RMII PHY U16 (IP101GR), RJ45 CON13 |  |
| 178 | PE4 | RMII1_TXD0 | 0x1 |  | out | RMII PHY U16 (IP101GR), RJ45 CON13 |  |
| 179 | PE3 | RMII1_MDIO | 0x1 |  | bidir | RMII PHY U16 (IP101GR), RJ45 CON13 |  |
| 180 | PE2 | RMII1_MDC | 0x1 |  | out | RMII PHY U16 (IP101GR), RJ45 CON13 |  |
| 181 | PE1 | UART0_RXD | 0x9 |  | in | RS-232 DB9 CON2 via transceiver; J3.1 |  |
| 182 | PE0 | UART0_TXD | 0x9 |  | out | RS-232 DB9 CON2 via transceiver; J3.2 |  |
| 183 | VDD33 | VDD33 |  |  |  |  | 3.3V IO supply (IO_VDD) |
| 184 | XT1_IN | 12M_XI |  |  | in | 12MHz crystal | Main crystal input |
| 185 | XT1_OUT | 12M_XO |  |  | out | 12MHz crystal | Main crystal output |
| 186 | VSS | VSS |  |  |  |  | Ground |
| 187 | PF9 | RMII0_RXERR | 0x1 |  | in | RMII PHY U14 (IP101GR), RJ45 CON12 |  |
| 188 | PF8 | RMII0_CRSDV | 0x1 |  | in | RMII PHY U14 (IP101GR), RJ45 CON12 |  |
| 189 | PF7 | RMII0_RXD1 | 0x1 |  | in | RMII PHY U14 (IP101GR), RJ45 CON12 |  |
| 190 | PF6 | RMII0_RXD0 | 0x1 |  | in | RMII PHY U14 (IP101GR), RJ45 CON12 |  |
| 191 | PF5 | RMII0_REFCLK | 0x1 |  | in | RMII PHY U14 (IP101GR), RJ45 CON12 |  |
| 192 | PF4 | RMII0_TXEN | 0x1 |  | out | RMII PHY U14 (IP101GR), RJ45 CON12 |  |
| 193 | PF3 | RMII0_TXD1 | 0x1 |  | out | RMII PHY U14 (IP101GR), RJ45 CON12 |  |
| 194 | PF2 | RMII0_TXD0 | 0x1 |  | out | RMII PHY U14 (IP101GR), RJ45 CON12 |  |
| 195 | PF1 | RMII0_MDIO | 0x1 |  | bidir | RMII PHY U14 (IP101GR), RJ45 CON12 |  |
| 196 | PF0 | RMII0_MDC | 0x1 |  | out | RMII PHY U14 (IP101GR), RJ45 CON12 |  |
| 197 | PH1 | RMII_RST | 0x0 |  | out | RMII PHY U14/U16 reset | GPIO; alt 0x7=USBH_OVRCUR / 0xF=EINT1 not used |
| 198 | PH0 | USB0_VBUSVLD | 0x7 |  | in | USB0 CON14 VBUS detect |  |
| 199 | PF10 | KEY_Row0 | 0x0 |  | out | Key matrix K1/K2 | GPIO; alt 0x7=USBH_PPWR not used |
| 200 | PE15 | KEY_Row1 | 0x0 |  | out | Key matrix K3/K4 | GPIO; alt 0x7=USBH_PPWR0 not used |
| 201 | PE14 | KEY_Row2 | 0x0 |  | out | Key matrix K5/K6 | GPIO; alt 0x7=USBH_PPWR1 not used |
| 202 | VSS | VSS |  |  |  |  | Ground |
| 203 | VDD12 | VDD12 |  |  |  |  | 1.2V core supply (CORE_VDD) |
| 204 | VDD12 | VDD12 |  |  |  |  | 1.2V core supply (CORE_VDD) |
| 205 | VSS | VSS |  |  |  |  | Ground |
| 206 | USB1_DM | USB1_DM |  |  | bidir | USB1 Type-A host CON15 | Dedicated USB pin, no MFP |
| 207 | USB1_DP | USB1_DP |  |  | bidir | USB1 Type-A host CON15 | Dedicated USB pin, no MFP |
| 208 | VDD33 | VDD33 |  |  |  |  | 3.3V IO supply (IO_VDD) |
| 209 | USB1_REXT | USB1_REXT |  | N16926186 | analog |  | USB1 reference resistor pin (datasheet); PCB net auto-named |
| 210 | VDD12 | VDD12 |  |  |  |  | 1.2V core supply (CORE_VDD) |
| 211 | VSS | VSS |  |  |  |  | Ground |
| 212 | USB0_DM | USB0_DM |  |  | bidir | USB0 Micro-AB CON14 | Dedicated USB pin, no MFP |
| 213 | USB0_DP | USB0_DP |  |  | bidir | USB0 Micro-AB CON14 | Dedicated USB pin, no MFP |
| 214 | VDD33 | VDD33 |  |  |  |  | 3.3V IO supply (IO_VDD) |
| 215 | USB0_REXT | USB0_REXT |  | N16930212 | analog |  | USB0 reference resistor pin (datasheet); PCB net auto-named |
| 216 | USB0_ID | USB0_ID |  |  | in | USB0 Micro-AB CON14.4 | USB0 host/device select, no MFP |
