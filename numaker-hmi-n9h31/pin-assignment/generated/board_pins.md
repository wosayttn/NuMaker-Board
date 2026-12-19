# Pin assignment - NuMaker-HMI-N9H31

MCU: N9H31K51IFC  Schematic: NUMAKER-HMI-N9H31_V11.pdf rev 1.1

| physical_pin | pin | signal | mfp | net | direction | connected_to | notes |
|---|---|---|---|---|---|---|---|
| 1 | USB0_ID | USB0_ID |  |  | in | USB0 Type-C CC/ID (sheet 10) | Dedicated USB pin, no MFP |
| 2 | PG1 | I2C0_SDA | 0x8 |  | bidir | NAU88C22 codec / LCD touch (sheets 7, 11) |  |
| 3 | PG0 | I2C0_SCL | 0x8 |  | out | NAU88C22 codec / LCD touch (sheets 7, 11) |  |
| 4 | PG14 | I2S_LRCK | 0x8 |  | out | NAU88C22 (sheet 7) |  |
| 5 | PG13 | I2S_BCLK | 0x8 |  | out | NAU88C22 (sheet 7) |  |
| 6 | PG12 | I2S_DI | 0x8 |  | in | NAU88C22 (sheet 7) |  |
| 7 | PG11 | I2S_DO | 0x8 |  | out | NAU88C22 (sheet 7) |  |
| 8 | PG10 | I2S_MCLK | 0x8 |  | out | NAU88C22 (sheet 7) |  |
| 9 | VDD33 | VDD33 |  |  |  |  | 3.3V IO supply |
| 10 | VDD12 | VDD12 |  |  |  |  | 1.2V core supply |
| 11 | MVDD | VDD18 |  | VDD18 |  |  | DDR IO supply |
| 12 | MVDD | VDD18 |  | VDD18 |  |  | DDR IO supply |
| 13 | VDD12 | VDD12 |  |  |  |  | 1.2V core supply |
| 14 | PG9 | LCD_DEN | 0x2 |  | out | LCD connector (sheet 11) |  |
| 15 | PG8 | LCD_VSYNC | 0x2 |  | out | LCD connector (sheet 11) |  |
| 16 | PG7 | LCD_HSYNC | 0x2 |  | out | LCD connector (sheet 11) |  |
| 17 | PG6 | LCD_CLK | 0x2 |  | out | LCD connector (sheet 11) |  |
| 18 | PD15 | LCD_DATA23 | 0x2 |  | out | LCD connector (sheet 11) |  |
| 19 | PD14 | LCD_DATA22 | 0x2 |  | out | LCD connector (sheet 11) |  |
| 20 | PD13 | LCD_DATA21 | 0x2 |  | out | LCD connector (sheet 11) |  |
| 21 | PD12 | LCD_DATA20 | 0x2 |  | out | LCD connector (sheet 11) |  |
| 22 | PD11 | LCD_DATA19 | 0x2 |  | out | LCD connector (sheet 11) |  |
| 23 | PD10 | LCD_DATA18 | 0x2 |  | out | LCD connector (sheet 11) |  |
| 24 | PD9 | LCD_DATA17 | 0x2 |  | out | LCD connector (sheet 11) |  |
| 25 | PD8 | LCD_DATA16 | 0x2 |  | out | LCD connector (sheet 11) |  |
| 26 | PA15 | LCD_DATA15 | 0x2 |  | out | LCD connector (sheet 11) |  |
| 27 | PA14 | LCD_DATA14 | 0x2 |  | out | LCD connector (sheet 11) |  |
| 28 | PA13 | LCD_DATA13 | 0x2 |  | out | LCD connector (sheet 11) |  |
| 29 | PA12 | LCD_DATA12 | 0x2 |  | out | LCD connector (sheet 11) |  |
| 30 | PA11 | LCD_DATA11 | 0x2 |  | out | LCD connector (sheet 11) |  |
| 31 | PA10 | LCD_DATA10 | 0x2 |  | out | LCD connector (sheet 11) |  |
| 32 | VDD33 | VDD33 |  |  |  |  | 3.3V IO supply |
| 33 | PA9 | LCD_DATA9 | 0x2 |  | out | LCD connector (sheet 11) | Power-on strap PwrOnSet9 sampled at reset (sheet 5); LCD function after boot |
| 34 | PA8 | LCD_DATA8 | 0x2 |  | out | LCD connector (sheet 11) | Power-on strap PwrOnSet8 sampled at reset (sheet 5); LCD function after boot |
| 35 | PA7 | LCD_DATA7 | 0x2 |  | out | LCD connector (sheet 11) | Power-on strap PwrOnSet7 sampled at reset (sheet 5); LCD function after boot |
| 36 | PA6 | LCD_DATA6 | 0x2 |  | out | LCD connector (sheet 11) | Power-on strap PwrOnSet6 sampled at reset (sheet 5); LCD function after boot |
| 37 | PA5 | LCD_DATA5 | 0x2 |  | out | LCD connector (sheet 11) | Power-on strap PwrOnSet5 sampled at reset (sheet 5); LCD function after boot |
| 38 | PA4 | LCD_DATA4 | 0x2 |  | out | LCD connector (sheet 11) | Power-on strap PwrOnSet4 sampled at reset (sheet 5); LCD function after boot |
| 39 | PA3 | LCD_DATA3 | 0x2 |  | out | LCD connector (sheet 11) | Power-on strap PwrOnSet3 sampled at reset (sheet 5); LCD function after boot |
| 40 | PA2 | LCD_DATA2 | 0x2 |  | out | LCD connector (sheet 11) | Power-on strap PwrOnSet2 sampled at reset (sheet 5); LCD function after boot |
| 41 | PA1 | LCD_DATA1 | 0x2 |  | out | LCD connector (sheet 11) | Power-on strap PwrOnSet1 sampled at reset (sheet 5); LCD function after boot |
| 42 | PA0 | LCD_DATA0 | 0x2 |  | out | LCD connector (sheet 11) | Power-on strap PwrOnSet0 sampled at reset (sheet 5); LCD function after boot |
| 43 | ADC6 | TP_XM |  |  | analog | Resistive touch panel (sheet 11) | Analog ADC input, no MFP |
| 44 | ADC4 | TP_YM |  |  | analog | Resistive touch panel (sheet 11) | Analog ADC input, no MFP |
| 45 | AVDD | ADC_VDD33 |  | ADC_VDD33 |  |  | ADC analog supply via R16 0 ohm from VDD33 |
| 46 | ADC7 | TP_XP |  |  | analog | Resistive touch panel (sheet 11) | Analog ADC input, no MFP |
| 47 | ADC5 | TP_YP |  |  | analog | Resistive touch panel (sheet 11) | Analog ADC input, no MFP |
| 48 | RTC_VDD | RTC_VDD33 |  | RTC_VDD33 |  |  | RTC supply |
| 49 | RTCXi | RTC_XI |  | RTC_XI | in | 32.768kHz crystal (sheet 5) |  |
| 50 | RTCXo | RTC_XO |  | RTC_XO | out | 32.768kHz crystal (sheet 5) |  |
| 51 | VDD12 | VDD12 |  |  |  |  | 1.2V core supply |
| 52 | PI1 | LCD_INT | 0x0 |  | in | LCD touch interrupt TOUCH_INT (sheet 11) | GPIO input; alt function Int6 (MFP 0xF) if EINT is wanted |
| 53 | PI3 | CAN0_RXD | 0xC |  | in | SN65HVD230 CAN transceiver (sheet 8) |  |
| 54 | PI4 | CAN0_TXD | 0xC |  | out | SN65HVD230 CAN transceiver (sheet 8) |  |
| 55 | PI5 | UART1_TXD | 0x9 |  | out | RS232/RS485 port 1 (sheet 9) | GPIO List: RS232_1_TXD / RS485_1_TXD; symbol name lists SD1CMD, MFP 0x9 selects UART1 (BSP UART sample) |
| 56 | PI6 | UART1_RXD | 0x9 |  | in | RS232/RS485 port 1 (sheet 9) | GPIO List: RS232_1_RXD / RS485_1_RXD |
| 57 | PI7 | UART1_RTS | 0x9 |  | out | RS232/RS485 port 1 (sheet 9) | GPIO List: RS232_1_RTS / RS485_1_/RE (RS485 direction control) |
| 58 | PI8 | UART1_CTS | 0x9 |  | in | RS232 port 1 (sheet 9) | GPIO List: RS232_1_CTS |
| 59 | PI9 | KEY1 | 0x0 |  | in | Key switch (sheet 8) |  |
| 60 | PI10 | LED1 | 0x0 |  | out | LED (sheet 8) |  |
| 61 | PI11 | LCD_RST | 0x0 |  | out | LCD connector (sheet 11) |  |
| 62 | PI12 | UART8_TXD | 0x9 |  | out | RS232/RS485 port 8 (sheet 9) | GPIO List: RS232_8_TXD |
| 63 | PI13 | UART8_RXD | 0x9 |  | in | RS232/RS485 port 8 (sheet 9) | GPIO List: RS232_8_RXD |
| 64 | VSS | VSS |  |  |  |  | Ground |
| 65 | PI14 | UART8_RTS | 0x9 |  | out | RS232/RS485 port 8 (sheet 9) | GPIO List: RS232_8_RTS |
| 66 | PI15 | UART8_CTS | 0x9 |  | in | RS232 port 8 (sheet 9) | GPIO List: RS232_8_CTS |
| 67 | VDD33 | VDD33 |  |  |  |  | 3.3V IO supply |
| 68 | PB6 | SPI0_SS0 | 0xB |  | out | W25Q256 SPI flash CS (sheet 6) |  |
| 69 | PB7 | SPI0_CLK | 0xB |  | out | W25Q256 SPI flash CLK (sheet 6) |  |
| 70 | PB8 | SPI0_DO | 0xB |  | out | W25Q256 SPI flash DI/DATA0 (sheet 6) | GPIO List: SPI0_DO(DATA0) |
| 71 | PB9 | SPI0_DI | 0xB |  | in | W25Q256 SPI flash DO/DATA1 (sheet 6) | GPIO List: SPI0_DI(DATA1) |
| 72 | PB10 | SPI0_DATA2 | 0xB |  | bidir | W25Q256 SPI flash WP/DATA2 (sheet 6) | Quad mode DATA2; symbol also lists UR10Tx |
| 73 | PB11 | SPI0_DATA3 | 0xB |  | bidir | W25Q256 SPI flash HOLD/DATA3 (sheet 6) | Quad mode DATA3; symbol also lists UR10Rx |
| 74 | PB12 | UART10_TXD | 0x9 |  | out | Extend port (sheet 8) | GPIO List: RS232_10_TXD; symbol also lists SPI1CS0 |
| 75 | PB13 | UART10_RXD | 0x9 |  | in | Extend port (sheet 8) | GPIO List: RS232_10_RXD; symbol also lists SPI1Clk |
| 76 | PJ3 | JTAG_TDO |  |  | out | ICE/JTAG header (sheet 5) | CON2 pin 11; SW1 S4 OFF=JTAG / ON=PJ[4:0] GPIO (PwrOnSet strap); TRM SYS_GPJ_MFPL 0xF=JTAG, reset depends on PwrOnSet, no MFP write generated |
| 77 | PJ0 | JTAG_TCK |  |  | in | ICE/JTAG header (sheet 5) | CON2 pin 7; SW1 S4 OFF=JTAG / ON=PJ[4:0] GPIO (PwrOnSet strap); TRM SYS_GPJ_MFPL 0xF=JTAG, reset depends on PwrOnSet, no MFP write generated |
| 78 | PJ1 | JTAG_TMS |  |  | in | ICE/JTAG header (sheet 5) | CON2 pin 5; SW1 S4 OFF=JTAG / ON=PJ[4:0] GPIO (PwrOnSet strap); TRM SYS_GPJ_MFPL 0xF=JTAG, reset depends on PwrOnSet, no MFP write generated |
| 79 | PJ2 | JTAG_TDI |  |  | in | ICE/JTAG header (sheet 5) | CON2 pin 3; SW1 S4 OFF=JTAG / ON=PJ[4:0] GPIO (PwrOnSet strap); TRM SYS_GPJ_MFPL 0xF=JTAG, reset depends on PwrOnSet, no MFP write generated |
| 80 | PJ4 | JTAG_NTRST |  |  | in | ICE/JTAG header (sheet 5) | CON2 pin 1; SW1 S4 OFF=JTAG / ON=PJ[4:0] GPIO (PwrOnSet strap); TRM SYS_GPJ_MFPL 0xF=JTAG, reset depends on PwrOnSet, no MFP write generated |
| 81 | nRESET | nRST |  | nRST | in | Reset circuit (sheet 5) | Symbol: nRESET/WDT_nRST |
| 82 | VDD12 | VDD12 |  |  |  |  | 1.2V core supply |
| 83 | MVDD | VDD18 |  | VDD18 |  |  | DDR IO supply |
| 84 | MVDD | VDD18 |  | VDD18 |  |  | DDR IO supply |
| 85 | VDD33 | VDD33 |  |  |  |  | 3.3V IO supply |
| 86 | PD0 | SD0_CMD | 0x6 |  | bidir | SD card slot (sheet 6) |  |
| 87 | PD1 | SD0_CLK | 0x6 |  | out | SD card slot (sheet 6) |  |
| 88 | PD2 | SD0_DATA0 | 0x6 |  | bidir | SD card slot (sheet 6) |  |
| 89 | PD3 | SD0_DATA1 | 0x6 |  | bidir | SD card slot (sheet 6) |  |
| 90 | PD4 | SD0_DATA2 | 0x6 |  | bidir | SD card slot (sheet 6) |  |
| 91 | PD5 | SD0_DATA3 | 0x6 |  | bidir | SD card slot (sheet 6) |  |
| 92 | PD6 | SD0_CD | 0x6 |  | in | SD card slot card-detect (sheet 6) |  |
| 93 | PD7 | LCD_CS | 0x0 |  | out | LCD connector (sheet 11) | Symbol alt function is SD0PWR; board uses GPIO LCD_CS, so PD7 must stay MFP 0 (BSP SD sample sets PD0-7=0x6, do not copy blindly) |
| 94 | PLL_VDD12 | VDD12 |  | VDD12 |  |  | PLL supply |
| 95 | PLL_VSS | VSS |  | VSS |  |  | PLL ground |
| 96 | PH3 | BUZZER | 0xD |  | out | Buzzer BZ1 via Q1 S8550 PNP + R18 10K (sheet 4) | PWM3 output; GPIO toggling (MFP 0) also possible |
| 97 | PH2 | LCD_PWM | 0xD |  | out | LCD backlight (sheet 11) | PWM2 output; N9H31 ST70 LCD sample drives PH2 as GPIO instead |
| 98 | PE13 | UART3_RXD | 0xA |  | in | Extend port (sheet 8) | GPIO List: RS232_3_RXD; TRM: PE13 1001=UR8_CTS, 1010=UR3_RXD (UART3 is 0xA here, not 0x9) |
| 99 | PE12 | UART3_TXD | 0xA |  | out | Extend port (sheet 8) | GPIO List: RS232_3_TXD; TRM: PE12 1001=UR8_RTS, 1010=UR3_TXD (UART3 is 0xA here, not 0x9) |
| 100 | PE1 | UART0_RXD | 0x9 |  | in | Debug UART / USB VCOM (sheet 5) | GPIO List: RS232_0_RXD |
| 101 | PE0 | UART0_TXD | 0x9 |  | out | Debug UART / USB VCOM (sheet 5) | GPIO List: RS232_0_TXD |
| 102 | VDD33 | VDD33 |  |  |  |  | 3.3V IO supply |
| 103 | MainXi | 12M_XI |  | 12M_XI | in | 12MHz crystal (sheet 5) |  |
| 104 | MainXo | 12M_XO |  | 12M_XO | out | 12MHz crystal (sheet 5) |  |
| 105 | PF9 | RMII0_RXERR | 0x1 |  | in | IP101GR Ethernet PHY (sheet 12) |  |
| 106 | PF8 | RMII0_CRSDV | 0x1 |  | in | IP101GR Ethernet PHY (sheet 12) |  |
| 107 | PF7 | RMII0_RX1 | 0x1 |  | in | IP101GR Ethernet PHY (sheet 12) |  |
| 108 | PF6 | RMII0_RX0 | 0x1 |  | in | IP101GR Ethernet PHY (sheet 12) |  |
| 109 | PF5 | RMII0_REFCLK | 0x1 |  | in | IP101GR Ethernet PHY (sheet 12) |  |
| 110 | PF4 | RMII0_TXEN | 0x1 |  | out | IP101GR Ethernet PHY (sheet 12) |  |
| 111 | PF3 | RMII0_TX1 | 0x1 |  | out | IP101GR Ethernet PHY (sheet 12) |  |
| 112 | PF2 | RMII0_TX0 | 0x1 |  | out | IP101GR Ethernet PHY (sheet 12) |  |
| 113 | PF1 | RMII0_MDIO | 0x1 |  | bidir | IP101GR Ethernet PHY (sheet 12) |  |
| 114 | PF0 | RMII0_MDC | 0x1 |  | out | IP101GR Ethernet PHY (sheet 12) |  |
| 115 | PH1 | KEY2 | 0x0 |  | in | Key switch (sheet 8) | GPIO input; alt function USBOC/Int1 (MFP 0xF) if EINT is wanted |
| 116 | PH0 | USB0_VBUSVLD | 0x7 |  | in | USB0 VBUS detect (sheet 10) |  |
| 117 | PF10 | LED2 | 0x0 |  | out | LED (sheet 8) | Symbol alt function is USBPWREn/WDT_nRst; board uses GPIO LED2, keep MFP 0 |
| 118 | USBPLL1_VDD | VDD12 |  | VDD12 |  |  | USB1 PLL supply |
| 119 | USB1_DM | USB1_DM |  |  | bidir | USB1 host port (sheet 10) | Dedicated USB pin, no MFP |
| 120 | USB1_DP | USB1_DP |  |  | bidir | USB1 host port (sheet 10) | Dedicated USB pin, no MFP |
| 121 | USB1_VDD | USB_VDD33 |  | USB_VDD33 |  |  | USB1 PHY supply |
| 122 | USB1_Rext | USB1_REXT |  |  | analog | 12.1K resistor to VSS (sheet 4) | USB PHY reference resistor |
| 123 | USBPLL0_VDD | VDD12 |  | VDD12 |  |  | USB0 PLL supply |
| 124 | USB0_DM | USB0_DM |  |  | bidir | USB0 device port (sheet 10) | Dedicated USB pin, no MFP |
| 125 | USB0_DP | USB0_DP |  |  | bidir | USB0 device port (sheet 10) | Dedicated USB pin, no MFP |
| 126 | USB0_VDD | USB_VDD33 |  | USB_VDD33 |  |  | USB0 PHY supply |
| 127 | USB0_Rext | USB0_REXT |  |  | analog | 12.1K resistor to VSS (sheet 4) | USB PHY reference resistor |
| 128 | VSS | VSS |  |  |  |  | Ground |
