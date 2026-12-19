# Pin assignment - NuMaker-HMI-N9H26

MCU: N9H26K61N  Schematic: UM_NuMaker-HMI-N9H26_User_Manual_EN_Rev1.00.pdf rev UM Rev1.00, PCB V3.1

| physical_pin | pin | signal | mfp | net | direction | connected_to | notes |
|---|---|---|---|---|---|---|---|
| 1 | GPE4 | SD0_DAT2 | 0x2 | SDDAT2 | bidir | CON4.1 microSD | SD0 function is MFP 0x2 on GPE2-7 (TRM GPEFUN0); 0x3 also decodes SD0 |
| 2 | GPE5 | SD0_DAT3 | 0x2 | SDDAT3 | bidir | CON4.2 microSD | SD0 function is MFP 0x2 on GPE2-7 (TRM GPEFUN0); 0x3 also decodes SD0 |
| 3 | GPE6 | SD0_CMD | 0x2 | SDCMD | bidir | CON4.3 microSD | SD0 function is MFP 0x2 on GPE2-7 (TRM GPEFUN0); 0x3 also decodes SD0 |
| 4 | GPE7 | SD0_CLK | 0x2 | SDCLK | out | CON4.5 microSD (via series R, net SDCLK) | SD0 function is MFP 0x2 on GPE2-7 (TRM GPEFUN0); 0x3 also decodes SD0 |
| 5 | GPE2 | SD0_DAT0 | 0x2 | SDDAT0 | bidir | CON4.7 microSD | SD0 function is MFP 0x2 on GPE2-7 (TRM GPEFUN0); 0x3 also decodes SD0 |
| 6 | GPE3 | SD0_DAT1 | 0x2 | SDDAT1 | bidir | CON4.8 microSD | SD0 function is MFP 0x2 on GPE2-7 (TRM GPEFUN0); 0x3 also decodes SD0 |
| 7 | GPB12 | LCD_DATA23 | 0x2 | LVDATA23 | out | CON5.9 LCM connector | LVDATA is MFP 0x2 (TRM GPBFUN0/1); SPDATA alt is 0x3 |
| 8 | GPB11 | LCD_DATA22 | 0x2 | LVDATA22 | out | CON5.10 LCM connector | LVDATA is MFP 0x2 (TRM GPBFUN0/1); SPDATA alt is 0x3 |
| 9 | UD_CDET | USB_DEV_CDET |  | UD_DET | in | USB device CON2 area (net UD_DET, no other endpoint in hardware-facts) | Dedicated USB device connect-detect, no MFP |
| 10 | VDD12 | VDD12 |  | DVDD12 |  | DVDD12 core rail | 1.2V core supply |
| 11 | MVDD | DVDD18 |  | DVDD18 |  | DVDD18 DDR rail | DDR IO supply (MCP stacked DDR) |
| 12 | MVDD | DVDD18 |  | DVDD18 |  | DVDD18 DDR rail | DDR IO supply (MCP stacked DDR) |
| 13 | GPB10 | LCD_DATA21 | 0x2 | LVDATA21 | out | CON5.11 LCM connector | LVDATA is MFP 0x2 (TRM GPBFUN0/1); SPDATA alt is 0x3 |
| 14 | GPB9 | LCD_DATA20 | 0x2 | LVDATA20 | out | CON5.12 LCM connector | LVDATA is MFP 0x2 (TRM GPBFUN0/1); SPDATA alt is 0x3 |
| 15 | GPB8 | LCD_DATA19 | 0x2 | LVDATA19 | out | CON5.13 LCM connector | LVDATA is MFP 0x2 (TRM GPBFUN0/1); SPDATA alt is 0x3 |
| 16 | GPB7 | LCD_DATA18 | 0x2 | LVDATA18 | out | CON5.14 LCM connector | LVDATA is MFP 0x2 (TRM GPBFUN0/1); SPDATA alt is 0x3 |
| 17 | GPB6 | KEY_ROW3 | 0x0 | GPB6 | bidir | S3/S6 row (via R, ROW3 net) | GPIO key-matrix row; alt SPDATA1=0x2/0x3, I2S_DIN=0x1 |
| 18 | GPB5 | KEY_ROW2 | 0x0 | GPB5 | bidir | S2/S5 row (via R, ROW2 net) | GPIO key-matrix row; alt SPDATA0=0x3, I2S_DOUT=0x1 |
| 19 | GPB4 | KEY_ROW1 | 0x0 | GPB4 | bidir | S1/S4 row (via R, ROW1 net) | GPIO key-matrix row; alt SFIELD=0x3, I2S_WS=0x1 |
| 20 | GPB3 | KEY_COL1 | 0x0 | GPB3 | bidir | S1-S3 column (COL1 net) | GPIO key-matrix column; alt SVSYNC=0x3, I2S_BCLK=0x1 |
| 21 | GPB2 | KEY_COL2 | 0x0 | GPB2 | bidir | S4-S6 column (COL2 net) | GPIO key-matrix column; alt SHSYNC=0x3, I2S_MCLK=0x1 |
| 22 | GPB1 | SPI1_INT_GPIO | 0x0 | GPB1 | bidir | CON6.6 SPI2UART connector | Board signal name SPI1_INT (UM Table 2-11) is a GPIO use, not a chip alt function; alt SPCLK=0x3 |
| 23 | GPB0 | GPB0_GPIO | 0x0 | GPB0 | bidir | CON5.4 LCM/expansion connector (PCB) | UM Table 2-4 puts GPB0 on CON5.64 and NC on CON5.4; retained PCB net is CON5.4. Alt SCLKO=0x3 |
| 24 | XOUT | XOUT |  | XOUT | out | X2.3 12MHz crystal |  |
| 25 | XIN | XIN |  | XIN | in | X2.1 12MHz crystal |  |
| 26 | VDD33 | DVDD33 |  | DVDD33 |  | DVDD33 IO rail | 3.3V IO supply |
| 27 | VDD12 | VDD12 |  | DVDD12 |  | DVDD12 core rail | 1.2V core supply |
| 28 | UD_PLL_VDD12 | DVDD12 |  | DVDD12 |  | DVDD12 rail | USB device PLL/core power |
| 29 | UD_DM | USB_DEV_DM |  | UD_DM | bidir | CON2 USB device (via series R/ESD, net UD_DM) | Dedicated USB HS device D- |
| 30 | UD_DP | USB_DEV_DP |  | UD_DP | bidir | CON2 USB device (via series R/ESD, net UD_DP) | Dedicated USB HS device D+ |
| 31 | UD_VDD33 | DVDD33 |  | N17035999 |  | DVDD33 rail (PCB net unnamed N17035999) | USB device PHY 3.3V power; UM Table 2-11: UD_VDD33_TRV=DVDD33 |
| 32 | UD_REXT | UD_REXT |  | UD_REXT | in | External resistor to GND (net UD_REXT) | 12.1k reference resistor (TRM pin description) |
| 33 | ADC_VDD33 | AVDD33 |  | AVDD33 |  | AVDD33 analog rail | SAR-ADC power |
| 34 | GPG14 | TP_XM | 0x0 | TP_XM | in | CON5.43 touch XM | Analog touch pad; keep MFP 0x0 and ShrPin_TOUCH TP_AEN=1 (reset default). Alt SDIO=0x1, SPI1=0x2 |
| 35 | GPG15 | TP_YM | 0x0 | TP_YM | in | CON5.44 touch YM | Analog touch pad; keep MFP 0x0 and ShrPin_TOUCH TP_AEN=1 (reset default). Alt SDIO=0x1, SPI1=0x2 |
| 36 | GPG13 | TP_XP | 0x0 | TP_XP | in | CON5.41 touch XP | Analog touch pad; keep MFP 0x0 and ShrPin_TOUCH TP_AEN=1 (reset default). Alt SDIO=0x1, SPI1=0x2 |
| 37 | GPG12 | TP_YP | 0x0 | TP_YP | in | CON5.46 touch YP | Analog touch pad; keep MFP 0x0 and ShrPin_TOUCH TP_AEN=1 (reset default). Alt SDIO=0x1, SPI1=0x2 |
| 38 | GPG7 | ADC_VSENSE | 0x0 | VSENSE | in | CON5.42 VSENSE | SAR AIN3 / 5-wire touch VSENSE analog; ShrPin_AUDIO AIN3_AEN=1 reset default. UM also lists TP7, retained PCB has no TP7 |
| 39 | GPG9 | ADC_AHS_AIN1 | 0x0 | GPG9 | in | CON5.51 (PCB net GPG9) | SAR AHS/AIN1 analog; ShrPin_TOUCH SAR_AHS_AEN=1 reset default. UM Table 2-11 says PAD1/CON5.42 area, PCB routes it to CON5.51 |
| 40 | GPG8 | ADC_AIN2 | 0x0 | GPG8 | in | CON5.38 (PCB net GPG8) | SAR AIN2 analog; ShrPin_AUDIO AIN2_AEN=1 reset default. UM lists TP8, retained PCB has no TP8 and routes GPG8 to CON5.38 |
| 41 | ADC_VSS33 | AGND |  | AGND |  | AGND | SAR-ADC ground |
| 42 | UH_REXT | UH_REXT |  | UH_REXT | in | External resistor to GND (net UH_REXT) | 12.1k reference resistor (TRM pin description) |
| 43 | UH_VDD33 | DVDD33 |  | N16254724 |  | DVDD33 rail (PCB net unnamed N16254724) | USB host PHY 3.3V power per UM Table 2-11 (UH_VDD33) |
| 44 | UH_DP | USB_HOST_DP |  | UH_DP | bidir | CON1 USB host Type-A (via series R/ESD, net UH_DP) | Dedicated USB HS host D+ |
| 45 | UH_DM | USB_HOST_DM |  | UH_DM | bidir | CON1 USB host Type-A (via series R/ESD, net UH_DM) | Dedicated USB HS host D- |
| 46 | UH_VDD12 | DVDD12A |  | DVDD12A |  | DVDD12A rail | USB host core/PLL power |
| 47 | GPB13 | I2C_SCL | 0x2 | ISCLK | out | CON5.49 ISCLK (PCB) | ISCK is MFP 0x2/0x3 (TRM GPBFUN1). UM Table 2-4 puts GPB13 on CON5.54; retained PCB net ISCLK is CON5.49 |
| 48 | GPB14 | I2C_SDA | 0x2 | ISDATA | bidir | CON5.50 ISDATA (PCB) | ISDA is MFP 0x2/0x3; 0x1 is LMVSYNC. UM Table 2-4 puts GPB14 on CON5.53; retained PCB net ISDATA is CON5.50 |
| 49 | GPA1 | SD0_CD | 0x2 | SDCD | in | CON4.9 microSD card detect (net SDCD) | SD_CD is MFP 0x2 on GPA1 (TRM GPAFUN0), not GPIO |
| 50 | GPA0 | PA_EN | 0x0 | GPA0 | out | Audio power amplifier U10 CE (via R; PCB nets GPA0 / PA_EN) | GPIO audio PA enable. Alt SD_WP=0x2, LVDE=0x4 must not be selected |
| 51 | RST | RESET |  | NRST | in | S8 reset key / CON6.5 / CON7.15 (via R, net NRST) | System reset, low active; no MFP |
| 52 | GPA3 | LCD_CS | 0x0 | GPA3 | out | CON5.3 LCS | GPIO LCD chip-select (UM: LCS). Alt KPI_SI0=0x1, UHL_DP0=0x3 |
| 53 | GPC0 | LCD_DATA0 | 0x2 | LVDATA0 | out | CON5.32 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN0/1) |
| 54 | GPC1 | LCD_DATA1 | 0x2 | LVDATA1 | out | CON5.31 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN0/1) |
| 55 | GPC2 | LCD_DATA2 | 0x2 | LVDATA2 | out | CON5.30 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN0/1) |
| 56 | GPC3 | LCD_DATA3 | 0x2 | LVDATA3 | out | CON5.29 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN0/1) |
| 57 | GPC4 | LCD_DATA4 | 0x2 | LVDATA4 | out | CON5.28 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN0/1) |
| 58 | GPC5 | LCD_DATA5 | 0x2 | LVDATA5 | out | CON5.27 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN0/1); also CHIPCFG8 power-on strap, sampled at reset |
| 59 | GPC6 | LCD_DATA6 | 0x2 | LVDATA6 | out | CON5.26 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN0/1); also CHIPCFG9 power-on strap, sampled at reset |
| 60 | GPC7 | LCD_DATA7 | 0x2 | LVDATA7 | out | CON5.25 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN0/1); also CHIPCFG10 power-on strap, sampled at reset |
| 61 | GPC8 | LCD_DATA8 | 0x2 | LVDATA8 | out | CON5.24 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN0/1); also CHIPCFG11 power-on strap, sampled at reset |
| 62 | GPC9 | LCD_DATA9 | 0x2 | LVDATA9 | out | CON5.23 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN0/1); also CHIPCFG12 power-on strap, sampled at reset |
| 63 | GPC10 | LCD_DATA10 | 0x2 | LVDATA10 | out | CON5.22 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN0/1); also CHIPCFG13 power-on strap, sampled at reset |
| 64 | VSS | GND |  | GND |  | GND | Ground |
| 65 | VDD33 | DVDD33 |  | DVDD33 |  | DVDD33 IO rail | 3.3V IO supply |
| 66 | GPC11 | LCD_DATA11 | 0x2 | LVDATA11 | out | CON5.21 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN1) |
| 67 | GPC12 | LCD_DATA12 | 0x2 | LVDATA12 | out | CON5.20 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN1) |
| 68 | GPC13 | LCD_DATA13 | 0x2 | LVDATA13 | out | CON5.19 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN1) |
| 69 | GPC14 | LCD_DATA14 | 0x2 | LVDATA14 | out | CON5.18 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN1) |
| 70 | GPC15 | LCD_DATA15 | 0x2 | LVDATA15 | out | CON5.17 LCM connector | LVDATA is MFP 0x2 (TRM GPCFUN1) |
| 71 | GPE0 | LCD_DATA16 | 0x2 | LVDATA16 | out | CON5.16 LCM connector | LVDATA16 MFP 0x2; alt SPI0_D2=0x3 (quad SPI data2 is taken from GPE8 on this board) |
| 72 | GPE1 | LCD_DATA17 | 0x2 | LVDATA17 | out | CON5.15 LCM connector | LVDATA17 MFP 0x2; alt SPI0_D3=0x3 (quad SPI data3 is taken from GPE9 on this board) |
| 73 | GPD11 | LCD_DEN | 0x2 | LVDE | out | CON5.5 LVDE | LVDE MFP 0x2/0x3 (TRM GPDFUN1) |
| 74 | GPD10 | LCD_VSYNC | 0x2 | LVSYNC | out | CON5.6 LVSYNC | LVSYNC MFP 0x2/0x3 |
| 75 | GPD9 | LCD_HSYNC | 0x2 | LHSYNC | out | CON5.7 LHSYNC | LHSYNC MFP 0x2/0x3 |
| 76 | GPB15 | LCD_PCLK | 0x2 | LPCLK | out | CON5.8 LPCLK | LPCLK MFP 0x2/0x3 (TRM GPBFUN1) |
| 77 | GPD4 | JTAG_TRST | 0x3 | TRST | bidir | CON7.3 | TRST MFP 0x3; GPDFUN0 reset 0x00033333 already selects JTAG on GPD0-4 |
| 78 | GPD3 | JTAG_TDO | 0x3 | TDO | bidir | CON7.13 | TDO MFP 0x3 (reset default) |
| 79 | GPD2 | JTAG_TDI | 0x3 | TDI | bidir | CON7.5 | TDI MFP 0x3 (reset default) |
| 80 | GPD1 | JTAG_TMS | 0x3 | TMS | bidir | CON7.7 | TMS MFP 0x3 (reset default) |
| 81 | GPD0 | JTAG_TCK | 0x3 | TCK | bidir | CON7.9 and CON5.37 (LCD PWM pin) | TCK MFP 0x3 (reset default). UM Table 2-11 also lists Back Light Dim: PWM0 is MFP 0x2 on this pin, selecting it loses JTAG TCK; board default here keeps JTAG |
| 82 | VDD12 | VDD12 |  | DVDD12 |  | DVDD12 core rail | 1.2V core supply |
| 83 | MVDD | DVDD18 |  | DVDD18 |  | DVDD18 DDR rail | DDR IO supply |
| 84 | MVDD | DVDD18 |  | DVDD18 |  | DVDD18 DDR rail | DDR IO supply |
| 85 | GPG3 | SPI1_CS0 | 0x2 | GPG3 | bidir | CON6.7 SPI2UART connector | SPI1 is MFP 0x2 on GPG2-5 (TRM GPGFUN0). These pads are TVDAC-shared: ShrPin_TVDAC SMTVDAC_AEN (reset 1=analog) must be cleared for digital SPI1; gen_pins.py does not write ShrPin_TVDAC |
| 86 | GPG5 | SPI1_DO | 0x2 | GPG5 | bidir | CON6.8 SPI2UART connector | SPI1 is MFP 0x2 on GPG2-5 (TRM GPGFUN0). These pads are TVDAC-shared: ShrPin_TVDAC SMTVDAC_AEN (reset 1=analog) must be cleared for digital SPI1; gen_pins.py does not write ShrPin_TVDAC |
| 87 | GPG4 | SPI1_DI | 0x2 | GPG4 | bidir | CON6.10 SPI2UART connector | SPI1 is MFP 0x2 on GPG2-5 (TRM GPGFUN0). These pads are TVDAC-shared: ShrPin_TVDAC SMTVDAC_AEN (reset 1=analog) must be cleared for digital SPI1; gen_pins.py does not write ShrPin_TVDAC |
| 88 | GPG2 | SPI1_CLK | 0x2 | GPG2 | bidir | CON6.9 SPI2UART connector | SPI1 is MFP 0x2 on GPG2-5 (TRM GPGFUN0). These pads are TVDAC-shared: ShrPin_TVDAC SMTVDAC_AEN (reset 1=analog) must be cleared for digital SPI1; gen_pins.py does not write ShrPin_TVDAC |
| 89 | VDD33 | DVDD33 |  | N16251784 |  | DVDD33 rail (PCB net unnamed N16251784) | TVDAC analog 3.3V (UM: TVDAC_AVD33=DVDD33) |
| 90 | RTC_VDD | RTCVDD33 |  | RTCVDD33 |  | TP4 / RTC 3.3V rail | RTC power |
| 91 | RTC_RPWR | PWR_EN |  | PWR_EN | out | TP3 | RTC power enable output |
| 92 | RTC_RWAKE | RTC_WAKE |  | RTC_WAKE | in | S7 RTC wakeup key | RTC wakeup, low active |
| 93 | RTC_XIN | RTC_XIN |  | RTC_XIN | in | X1.1 32.768kHz crystal |  |
| 94 | RTC_XOUT | RTC_XOUT |  | RTC_XOUT | out | X1.2 32.768kHz crystal |  |
| 95 | MIC_BIAS | MIC_BIAS |  | MIC_BIAS | out | M1 microphone bias (via R/C, net MIC_BIAS) | Audio ADC mic bias; ShrPin_AUDIO defaults apply |
| 96 | VMID | ADC_MID |  | ADC_MID | in | Mid-rail capacitor to AGND (net ADC_MID) | Audio DAC/ADC mid-rail reference |
| 97 | MIC_IN_P | MIC_P |  | MIC_P | in | M1.1 microphone (via C/R, net MIC_P) | Audio ADC mic input + |
| 98 | MIC_IN_M | MIC_N |  | MIC_N | in | M1.2 microphone (via C/R, net MIC_N) | Audio ADC mic input - |
| 99 | ADAC_AVDD33 | AVDD33 |  | N16251482 |  | AVDD33 rail (PCB net unnamed N16251482) | Audio DAC analog power (UM Table 2-11) |
| 100 | ADAC_HPVSS33 | AGND |  | AGND |  | AGND | Audio DAC/headphone analog ground |
| 101 | ADAC_HPOUT_R | RHPOUT |  | RHPOUT | out | J2 speaker via U10 amplifier (via C/R, net RHPOUT) | Headphone right output |
| 102 | ADAC_HPOUT_L | LHPOUT |  | LHPOUT | out | J2 speaker via U10 amplifier (via C/R, net LHPOUT) | Headphone left output |
| 103 | ADAC_HPVDD33 | AVDD33 |  | N17034252 |  | AVDD33 rail (PCB net unnamed N17034252) | Headphone analog power (UM Table 2-11) |
| 104 | GPA10 | UART0_TXD | 0x3 | URTX | out | U8.11 RS-232 transceiver to CON8 DB9 | URTXD is MFP 0x3 on GPA10 (TRM GPAFUN1), not 0x1/0x2 |
| 105 | GPA11 | UART0_RXD | 0x3 | URRX | in | U8.12 RS-232 transceiver from CON8 DB9 | URRXD is MFP 0x3 on GPA11 (TRM GPAFUN1) |
| 106 | VDD12 | VDD12 |  | DVDD12 |  | DVDD12 core rail | 1.2V core supply |
| 107 | ND0 | CHIPCFG0_BOOT |  | ND0 | in | JP1.1 boot jumper (net ND0) | ND0/CHIPCFG0 power-on strap: JP1 short=USB recovery, open=normal SD->SPI->USB boot. No GPIO/MFP field in TRM GPxFUN tables |
| 108 | ND1 | ND1_CHIPCFG1 |  |  | bidir |  | ND1/CHIPCFG1 strap, UM says pull-low; no PCB net in hardware-facts. No GPIO/MFP field |
| 109 | ND2 | ND2_CHIPCFG2 |  |  | bidir |  | ND2/CHIPCFG2 strap, UM says pull-low; no PCB net in hardware-facts. No GPIO/MFP field |
| 110 | GPE12 | ND3_CHIPCFG3 | 0x0 |  | bidir |  | ND3/CHIPCFG3 strap; GPE12 has an MFP field but no GPIO function (0x0/0x2/0x3=ND3, 0x1=SDDAT2[3]). No PCB net; UM Table 2-11 puts it on JP2.1 but retained PCB JP2.1 is GPA12 (pin 111) |
| 111 | GPA12 | GPA12_GPIO | 0x2 | GPA12 | bidir | JP2.1 expansion header | GPIO expansion on JP2.1 (PCB). GPIO is MFP 0x2 here; 0x0/0x1/0x3 select ND4. Also CHIPCFG4 power-on strap |
| 112 | GPA13 | GPA13_GPIO | 0x2 | GPA13 | bidir | JP2.3 expansion header | GPIO expansion on JP2.3 (PCB). GPIO is MFP 0x2 here; 0x0/0x1/0x3 select ND5. Also CHIPCFG5 power-on strap |
| 113 | GPA14 | GPA14_GPIO | 0x2 | GPA14 | bidir | JP2.5 expansion header | GPIO expansion on JP2.5 (PCB). GPIO is MFP 0x2 here; 0x0/0x1/0x3 select ND6. Also CHIPCFG6 power-on strap |
| 114 | GPA15 | GPA15_GPIO | 0x2 | GPA15 | bidir | JP2.7 expansion header | GPIO expansion on JP2.7 (PCB). GPIO is MFP 0x2 here; 0x0/0x1/0x3 select ND7. Also CHIPCFG7 power-on strap; UM JP2 table lists pin 7 as GPA14 and no GPA15, retained PCB JP2.7 net is GPA15 |
| 115 | GPD6 | USBH_OV_FLAG | 0x1 | NBUSY1 | in | USB host power switch fault (via R, net NBUSY1, no other endpoint in hardware-facts) | OV_FLAG is MFP 0x1 on GPD6 (TRM GPDFUN0); NBUSY1 alt is 0x2/0x3 and is the PCB net name. UM Table 2-11 lists NBUSY1_/OV_FLAG for USB host; J1 power-enable text citing GPD6/pin115 disagrees with PCB (J1.3 is pin 116) |
| 116 | GPD5 | USBH_PWEN_GPIO | 0x0 | NBUSY0 | out | J1.3 USB host power select (net NBUSY0) | GPIO output enabling USB host power when J1 2-3 shorted. Chip USB_PWEN function is on GPE9 MFP 0x1, not GPD5; GPD5 alt NBUSY0=0x2/0x3 must not be selected |
| 117 | GPD8 | GPD8_GPIO | 0x0 | GPD8 | bidir | JP2.4 expansion header | GPIO; alt NWR=0x2/0x3, SDCMD2=0x1 |
| 118 | GPD7 | GPD7_GPIO | 0x0 | GPD7 | bidir | JP2.2 expansion header | GPIO; alt NRE=0x2/0x3, SDCLK2=0x1 |
| 119 | GPE11 | GPE11_GPIO | 0x0 | GPE11 | bidir | JP2.8 expansion header | GPIO; alt NCLE=0x2/0x3 |
| 120 | GPE10 | GPE10_GPIO | 0x0 | GPE10 | bidir | JP2.6 expansion header | GPIO; alt NALE=0x2/0x3 |
| 121 | GPE9 | SPI0_D3 | 0x4 | NCS1 | bidir | U6/U7 SPI flash IO3 (via R; PCB nets NCS1 / IO3) | SPI0_D3 quad data is MFP 0x4 on GPE9 (TRM GPEFUN1); 0x1 is USB_PWEN, 0x2/0x3 NCS1. UM Table 2-11 lists SPI0_D3; series element not in hardware-facts |
| 122 | GPE8 | SPI0_D2 | 0x4 | NCS0 | bidir | U6/U7 SPI flash IO2 (via R; PCB nets NCS0 / IO2) | SPI0_D2 quad data is MFP 0x4 on GPE8; 0x2/0x3 is NCS0. UM Table 2-11 lists SPI0_D2; series element not in hardware-facts |
| 123 | VDD33 | DVDD33 |  | DVDD33 |  | DVDD33 IO rail | 3.3V IO supply |
| 124 | GPD14 | SPI0_DI_D1 | 0x2 | SPIDI | bidir | U7.2/U6.8 SPI flash DI | SPI0_DI (quad D1) MFP 0x2 (TRM GPDFUN1) |
| 125 | GPD13 | SPI0_CS0 | 0x2 | SPICS | out | U7.1/U6.7 SPI flash CS | SPI0_CS0 MFP 0x2/0x3; 0x1 is PWM1 |
| 126 | GPD15 | SPI0_DO_D0 | 0x2 | SPIDO | bidir | U7.5/U6.15 SPI flash DO | SPI0_DO (quad D0) MFP 0x2 |
| 127 | GPD12 | SPI0_CLK | 0x2 | SPICLK | out | U7.6/U6.16 SPI flash CLK | SPI0_CLK MFP 0x2/0x3; 0x1 is PWM0 |
| 128 | VSS | GND |  | GND |  | GND | Ground |
