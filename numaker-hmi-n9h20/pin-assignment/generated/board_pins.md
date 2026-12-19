# Pin assignment - NuMaker-HMI-N9H20

MCU: N9H20K51N  Schematic: UM_NuMaker-HMI-N9H20_User_Manual_EN_Rev1.01.pdf rev 1.01

| physical_pin | pin | signal | mfp | net | direction | connected_to | notes |
|---|---|---|---|---|---|---|---|
| 1 | GPB2 | I2S_MCLK | 1 |  | out | NAU8822 codec U10 MCLK via IMCLK net (UM p.38) | Alt: SD1_CLK=2 (S8 mux to CON7), CMOS SP_HSYNC to CON1.62 (value unverified) |
| 2 | GPB1 | CMOS_SP_PCLK | 0 |  | in | CON1.63 LCD/CMOS expansion; S9 mux to CON7 SD2_DAT0 | GPIO default; alt SD1_DAT0=2, UHL_DM1 (value unverified), CMOS SP_PCLK (value unverified) |
| 3 | GPB0 | CMOS_SP_CLKO | 0 |  | out | CON1.64 LCD/CMOS expansion; S10 mux to CON7 SD2_DAT1 | GPIO default; alt SD1_DAT1=2, UHL_DP1 (value unverified), CMOS SP_CLKO (value unverified) |
| 4 | GPB14 | I2C_SDA | 3 |  | bidir | NAU8822 U10 SDIO; CON1.53 | Alt LFMARK/LMVSYNC (value unverified) |
| 5 | GPB13 | I2C_SCL | 3 |  | out | NAU8822 U10 SCLK via ISCLK net; CON1.54 |  |
| 6 | GPD12 | SPI0_CLK | 3 |  | out | SPI flash U5/U7 CLK; CON2.9 SPI expansion |  |
| 7 | GPD13 | SPI0_CS0N | 3 |  | out | SPI flash U5/U7 CS |  |
| 8 | GPD14 | SPI0_DI | 3 |  | in | SPI flash U5/U7 DO; CON2.10 |  |
| 9 | GPD15 | SPI0_DO | 3 |  | out | SPI flash U5/U7 DI; CON2.8 |  |
| 10 | GPE4 | SD0_DAT2 | 2 |  | bidir | CON8 microSD DAT2 |  |
| 11 | GPE5 | SD0_DAT3 | 2 |  | bidir | CON8 microSD DAT3 |  |
| 12 | GPE6 | SD0_CMD | 2 |  | bidir | CON8 microSD CMD |  |
| 13 | GPE7 | SD0_CLK | 2 |  | out | CON8 microSD CLK via R43/ISD_CLK net |  |
| 14 | GPE2 | SD0_DAT0 | 2 |  | bidir | CON8 microSD DAT0 |  |
| 15 | GPE3 | SD0_DAT1 | 2 |  | bidir | CON8 microSD DAT1 |  |
| 16 | XIN | XTAL_IN |  | X11 | in | X2 crystal | Datasheet: 12MHz; UM/README note X2 part type contains 27M, fitted frequency unverified |
| 17 | XOUT | XTAL_OUT |  | X12 | out | X2 crystal | See pin 16 note |
| 18 | VDD18 | VDD18 |  |  |  |  | 1.8V core supply |
| 19 | VSSQ | MVSS |  | MVSS |  |  | SDRAM I/F ground |
| 20 | VDDQ | MVDD |  | MVDD |  |  | SDRAM I/F power (DDR2 1.8V) |
| 21 | VSSQ | MVSS |  | MVSS |  |  | SDRAM I/F ground |
| 22 | MVDD | MVDD |  |  |  |  | SDRAM power |
| 23 | VSS | MVSS |  | MVSS |  |  | Ground (datasheet VSS; board net MVSS) |
| 24 | MVREF | MVREF |  |  |  |  | DDR VREF = 1/2 MVDD on N9H20K51N |
| 25 | PLL_UD_VDD18 | USBVDD18 |  | USBVDD18 |  |  | USB PLL / USB device core 1.8V |
| 26 | UD_VSS | USBVSS |  | USBVSS |  |  | USB device ground |
| 27 | UD_DM | USB_DM |  | USBDM | bidir | CON6 micro-USB DM (USB2.0 HS device) |  |
| 28 | UD_DP | USB_DP |  | USBDP | bidir | CON6 micro-USB DP (USB2.0 HS device) |  |
| 29 | UD_VDD33 | USBVDD33 |  | USBVDD33 |  |  | USB PHY 3.3V |
| 30 | UD_REXT | USB_REXT |  | USBREXT | analog | 12.1K resistor to ground (UM p.31) |  |
| 31 | GPE1 | LCD_DATA17 | 3 |  | out | CON1.15 LCD expansion; S15 mux (HP_DET/speaker-amp related net) | S15 selects between GPE1 and GPD4 for a net also tied to U8; exact default unverified |
| 32 | GPE0 | LCD_DATA16 | 3 |  | out | CON1.16 LCD expansion; S14 HP_DET mux vs GPD3 | UM p.36: S14 HP_DET 1/2=GPE0, 2/3=GPD3; LCD use conflicts with HP detect |
| 33 | GPC15 | LCD_DATA15 | 3 |  | out | CON1.17 LCD expansion | Alt KPI_SI[7] and CMOS SP_D7 (values unverified) |
| 34 | GPC14 | LCD_DATA14 | 3 |  | out | CON1.18 LCD expansion | Alt KPI_SI[6] and CMOS SP_D6 (values unverified) |
| 35 | GPC13 | LCD_DATA13 | 3 |  | out | CON1.19 LCD expansion | Alt KPI_SI[5] and CMOS SP_D5 (values unverified) |
| 36 | GPC12 | LCD_DATA12 | 3 |  | out | CON1.20 LCD expansion | Alt KPI_SI[4] and CMOS SP_D4 (values unverified) |
| 37 | GPC11 | LCD_DATA11 | 3 |  | out | CON1.21 LCD expansion | Alt KPI_SI[3] and CMOS SP_D3 (values unverified) |
| 38 | GPC10 | LCD_DATA10 | 3 |  | out | CON1.22 LCD expansion | Alt KPI_SI[2] and CMOS SP_D2 (values unverified) |
| 39 | GPC9 | LCD_DATA9 | 3 |  | out | CON1.23 LCD expansion | Alt KPI_SI[1] and CMOS SP_D1 (values unverified) |
| 40 | GPC8 | LCD_DATA8 | 3 |  | out | CON1.24 LCD expansion | Alt KPI_SI[0] and CMOS SP_D0 (values unverified) |
| 41 | GPC7 | LCD_DATA7 | 3 |  | out | CON1.25 LCD expansion |  |
| 42 | GPC6 | LCD_DATA6 | 3 |  | out | CON1.26 LCD expansion |  |
| 43 | GPC5 | LCD_DATA5 | 3 |  | out | CON1.27 LCD expansion | Power-on strap CFG[9] / RS2 sampled at reset (UM p.33); LCD function after boot |
| 44 | GPC4 | LCD_DATA4 | 3 |  | out | CON1.28 LCD expansion | Power-on strap CFG[8] / RS1 sampled at reset (UM p.33); LCD function after boot |
| 45 | GPC3 | LCD_DATA3 | 3 |  | out | CON1.29 LCD expansion |  |
| 46 | GPC2 | LCD_DATA2 | 3 |  | out | CON1.30 LCD expansion |  |
| 47 | GPC1 | LCD_DATA1 | 3 |  | out | CON1.31 LCD expansion |  |
| 48 | GPC0 | LCD_DATA0 | 3 |  | out | CON1.32 LCD expansion |  |
| 49 | GPD11 | LCD_DEN | 3 |  | out | CON1.5 LCD data enable | Alt LRS (MPU LCD, value unverified); datasheet: GPD11 disabled when SPI1 used |
| 50 | GPD10 | LCD_VSYNC | 3 |  | out | CON1.6 LCD VSYNC | Alt LRD/LEN MPU LCD (values unverified) |
| 51 | VSS | VSS |  |  |  |  | Ground |
| 52 | GPD9 | LCD_HSYNC | 3 |  | out | CON1.7 LCD HSYNC | Alt LWR/LR-W MPU LCD (values unverified) |
| 53 | VDD18 | VDD18 |  |  |  |  | 1.8V core supply |
| 54 | GPB15 | LCD_PCLK | 3 |  | out | CON1.8 LCD pixel clock | Alt LCS MPU LCD (value unverified) |
| 55 | VDD33 | VDD33 |  |  |  |  | 3.3V I/O supply |
| 56 | ADC_VSS33 | ADC_VSS |  | ADCVSS |  |  | ADC ground |
| 57 | ADC_TP_YM | TP_YM |  | TP2 | analog | CON1.44 resistive touch YM |  |
| 58 | ADC_TP_XM | TP_XM |  | TP4 | analog | CON1.43 resistive touch XM |  |
| 59 | ADC_TP_XP | TP_XP |  | TP3 | analog | CON1.41 resistive touch XP |  |
| 60 | ADC_TP_YP | TP_YP |  | TP1 | analog | CON1.46 resistive touch YP |  |
| 61 | ADC_VDD33 | ADC_VDD |  | ADCVDD |  |  | ADC 3.3V supply |
| 62 | ADC_AIN2 | AIN2 |  | AIN2 | analog |  | No other component on this net in hardware-facts.json; board use unverified |
| 63 | ADC_AIN3 | AIN3 |  | AIN3 | analog |  | No other component on this net in hardware-facts.json; board use unverified |
| 64 | ADC_AIN4 | AIN4 |  | AIN4 | analog |  | No other component on this net in hardware-facts.json; board use unverified |
| 65 | RTC_XOUT | RTC_XOUT |  | X22 | out | X1 32.768kHz crystal |  |
| 66 | RTC_XIN | RTC_XIN |  | X21 | in | X1 32.768kHz crystal |  |
| 67 | RTC_VDD18 | RTC_VDD18 |  | RTC18V |  |  | RTC 1.8V supply (U4 regulator) |
| 68 | VDD33 | VDD33 |  |  |  |  | 3.3V I/O supply |
| 69 | GPA6 | LCD_BL_EN | 0 |  | out | CON1.4 LCD expansion | BSP FW043TFT driver uses GPA6 GPIO as backlight control; UM child-board table lists CON1.4 NC; alt SPI1_CS1N/KPI_SO4 (values unverified) |
| 70 | GPA5 | SPI0_CS1N |  |  | out | S1 mux to CON2.7 SPI_SS1N (alternate source GPD4) | MFP value for SPI0_CS1N not found in BSP drivers; mfp omitted, do not guess. Alt KPI_SO3 |
| 71 | GPA4 | KEY_GPA4 | 0 |  | in | K1-K6 key matrix / config straps (UM p.33) | Alt UHL_DM1/KPI_SO2 (values unverified); also JP1 boot-mode strap area |
| 72 | GPA3 | KEY_GPA3 | 0 |  | in | K1-K6 key matrix / config straps (UM p.33) | Alt UHL_DP1/KPI_SO1 (values unverified) |
| 73 | GPA2 | KEY_GPA2 | 0 |  | in | K1-K6 key matrix / config straps (UM p.33) | Alt LMVSYNC/LFMARK/KPI_SO0 (values unverified) |
| 74 | GPA1 | LCD_BL_CTRL | 0 |  | out | CON1.3 LCD backlight control (UM Table 2-11) | Alt SD_CD_N=3 (BSP sdGlue sets GPA1 for SD0 card detect) - board instead wires CON8 CD to GPA0; keep GPIO for backlight |
| 75 | GPA0 | SD0_CD | 0 |  | in | CON8.9 microSD card detect; CON2.6 SPI_INT | GPIO card-detect / SPI interrupt; no alt function in datasheet list |
| 76 | RSTN | NRST |  | NRST | in | SW3 reset, CON11.15, CON1.50 | Datasheet pin also WDT_RST output function; board net NRST |
| 77 | GPD0 | JTAG_TCK |  |  | in | CON11.9 JTAG TCK; CON1.37 (LCD backlight dim on child board) | MFP value for JTAG not verified (reset/default state assumed by BSP, no driver writes it); alt SPI1_CS1N, PWM0=2 |
| 78 | GPD1 | JTAG_TMS |  |  | in | CON11.7 JTAG TMS | MFP value unverified; alt HUR_TXD=1, PWM1=2 |
| 79 | GPD2 | JTAG_TDI |  |  | in | CON11.5 JTAG TDI | MFP value unverified; alt HUR_RXD=1, PWM2=2 |
| 80 | GPD3 | JTAG_TDO |  |  | out | CON11.13 JTAG TDO; S14 HP_DET mux vs GPE0 | MFP value unverified; alt HUR_CTS (value unverified), PWM3=2 |
| 81 | GPD4 | JTAG_NTRST |  |  | in | CON11.3 JTAG nTRST; S1 mux to CON2.7 SPI_SS1N; S15 mux | MFP value unverified; alt HUR_RTS / SPI0_CS1N (values unverified) |
| 82 | UD_CDET | USB_DET |  | USB_DET | in | USB device connect detect (UM p.34) |  |
| 83 | VDD18 | VDD18 |  |  |  |  | 1.8V core supply |
| 84 | MVDD | MVDD |  |  |  |  | SDRAM I/O power |
| 85 | MVSS | MVSS |  |  |  |  | SDRAM I/F ground |
| 86 | MVREF | MVREF |  |  |  |  | DDR VREF = 1/2 MVDD on N9H20K51N |
| 87 | VSSQ | MVSS |  | MVSS |  |  | SDRAM ground |
| 88 | VDDQ | MVDD |  | MVDD |  |  | SDRAM power |
| 89 | VDD33 | VDD33 |  |  |  |  | 3.3V I/O supply |
| 90 | ADAC_HPVSS33 | HPVSS |  | HPVSS |  |  | Headphone driver ground |
| 91 | ADAC_HPVDD33 | HPVDD |  | HPVDD |  |  | Headphone driver 3.3V |
| 92 | ADAC_HPOUT_L | DAC0_HPOUT_L |  | DAC0 | analog | Headphone left via S12 L/R select to CON9 (UM p.36) |  |
| 93 | ADAC_HPOUT_R | DAC1_HPOUT_R |  | DAC1 | analog | Headphone right via S13 L/R select to CON9 (UM p.36) |  |
| 94 | ADAC_AVSS33 | ADAVSS |  | ADAVSS |  |  | Audio DAC ground |
| 95 | ADAC_VREF | ADAVREF |  | ADAVREF | analog | 1uF capacitor to DAC ground |  |
| 96 | ADAC_AVDD33 | ADAVDD33 |  | ADAVDD33 |  |  | Audio DAC 3.3V |
| 97 | VDD18 | VDD18 |  |  |  |  | 1.8V core supply |
| 98 | GPA7 | NAND_WP_KEY | 0 |  | out | NAND write-protect GPIO (BSP nandDrv drives GPA7 low for WP); key matrix Row2 (UM p.33) | Alt KPI_SO5 (value unverified); dual board roles not fully traced |
| 99 | ND0 | NAND_D0 |  |  | bidir | U6 NAND I/O0 | Dedicated NAND data pin, no MFP; power-on strap CFG[0] sampled at reset |
| 100 | ND1 | NAND_D1 |  |  | bidir | U6 NAND I/O1 | Dedicated NAND data pin, no MFP; power-on strap CFG[1] sampled at reset |
| 101 | ND2 | NAND_D2 |  |  | bidir | U6 NAND I/O2 | Dedicated NAND data pin, no MFP; power-on strap CFG[2] sampled at reset |
| 102 | ND3 | NAND_D3 |  |  | bidir | U6 NAND I/O3 | Dedicated NAND data pin, no MFP; power-on strap CFG[3] sampled at reset |
| 103 | ND4 | NAND_D4 |  |  | bidir | U6 NAND I/O4 | Dedicated NAND data pin, no MFP; power-on strap CFG[4] sampled at reset |
| 104 | ND5 | NAND_D5 |  |  | bidir | U6 NAND I/O5 | Dedicated NAND data pin, no MFP; power-on strap CFG[5] sampled at reset |
| 105 | ND6 | NAND_D6 |  |  | bidir | U6 NAND I/O6 | Dedicated NAND data pin, no MFP; power-on strap CFG[6] sampled at reset |
| 106 | ND7 | NAND_D7 |  |  | bidir | U6 NAND I/O7 | Dedicated NAND data pin, no MFP; power-on strap CFG[7] sampled at reset |
| 107 | GPD6 | NAND_RB1N | 3 |  | in | U6 NAND R/B2; S5 mux to CON7 SD2_DAT2 | Alt SD2_DAT2=1 via S5 (alternate source GPB5 SD1_DAT2) |
| 108 | GPD5 | NAND_RB0N | 3 |  | in | U6 NAND R/B1; S6 mux to CON7 SD2_DAT3 | Alt SD2_DAT3=1 via S6 (alternate source GPB4 SD1_DAT3) |
| 109 | GPD8 | NAND_WRN | 3 |  | out | U6 NAND WE; S7 mux to CON7 SD2_CMD | Alt SD2_CMD=1 via S7 (alternate source GPB3 SD1_CMD) |
| 110 | GPD7 | NAND_REN | 3 |  | out | U6 NAND RE; S8 mux to CON7 SD2_CLK | Alt SD2_CLK=1 via S8 (alternate source GPB2 SD1_CLK) |
| 111 | GPE11 | NAND_CLE | 3 |  | out | U6 NAND CLE; S4 mux to CON7 TF_CD | S4 can route CON7 card-detect to GPE11 or GPB6 instead |
| 112 | GPE10 | NAND_ALE | 3 |  | out | U6 NAND ALE |  |
| 113 | GPE9 | NAND_CS1N | 3 |  | out | U6 NAND CE2 (via resistor net); S9 mux to CON7 SD2_DAT0 | Alt SD2_DAT0=1 via S9 (alternate source GPB1 SD1_DAT0) |
| 114 | VSS | VSS |  |  |  |  | Ground |
| 115 | GPE8 | NAND_CS0N | 3 |  | out | U6 NAND CE1 (via resistor net); S10 mux to CON7 SD2_DAT1 | Alt SD2_DAT1=1 via S10 (alternate source GPB0 SD1_DAT1) |
| 116 | VDD33 | VDD33 |  |  |  |  | 3.3V I/O supply |
| 117 | GPA10 | UART0_TXD | 3 |  | out | U9 ICL-232E T1IN to CON12 DB9 | Alt SPI1_CS1N (value unverified) |
| 118 | GPA11 | UART0_RXD | 3 |  | in | U9 ICL-232E R1OUT from CON12 DB9 | Alt LMVSYNC/LFMARK (values unverified) |
| 119 | GPB12 | LCD_DATA23 | 2 |  | out | CON1.9 LCD expansion | Alt SPI1 function=1 (GPB12) on CON1 only, no SPI1 device fitted |
| 120 | GPB11 | LCD_DATA22 | 2 |  | out | CON1.10 LCD expansion | Alt SPI1 function=1 (GPB11) on CON1 only, no SPI1 device fitted |
| 121 | GPB10 | LCD_DATA21 | 2 |  | out | CON1.11 LCD expansion | Alt SPI1 function=1 (GPB10) on CON1 only, no SPI1 device fitted |
| 122 | GPB9 | LCD_DATA20 | 2 |  | out | CON1.12 LCD expansion | Alt SPI1 function=1 (GPB9) on CON1 only, no SPI1 device fitted |
| 123 | GPB8 | LCD_DATA19 | 2 |  | out | CON1.13 LCD expansion |  |
| 124 | GPB7 | LCD_DATA18 | 2 |  | out | CON1.14 LCD expansion |  |
| 125 | GPB6 | I2S_DI | 1 |  | in | NAU8822 U10 ADCOUT; CON1.58; S4 mux to CON7 TF_CD | Alt CMOS SP_D1 (value unverified) |
| 126 | GPB5 | I2S_DO | 1 |  | out | NAU8822 U10 DACIN; CON1.59; S5 mux to CON7 SD2_DAT2 | Alt SD1_DAT2=2, CMOS SP_D0 (value unverified) |
| 127 | GPB4 | I2S_LRCLK | 1 |  | out | NAU8822 U10 FS; CON1.60; S6 mux to CON7 SD2_DAT3 | Alt SD1_DAT3=2, CMOS PWR_DN (value unverified) |
| 128 | GPB3 | I2S_BCLK | 1 |  | out | NAU8822 U10 BCLK via IBCLK net; CON1.61; S7 mux to CON7 SD2_CMD | Alt SD1_CMD=2, CMOS SP_VSYNC (value unverified); datasheet lists I2S_BCLK as input type |
| 129 | NC | NC |  |  |  |  | Footprint corner marker pad (ibom: duplicated corner positions, no net); not an LQFP128 pin |
| 130 | NC | NC |  |  |  |  | Footprint corner marker pad (ibom: duplicated corner positions, no net); not an LQFP128 pin |
| 131 | NC | NC |  |  |  |  | Footprint corner marker pad (ibom: duplicated corner positions, no net); not an LQFP128 pin |
| 132 | NC | NC |  |  |  |  | Footprint corner marker pad (ibom: duplicated corner positions, no net); not an LQFP128 pin |
