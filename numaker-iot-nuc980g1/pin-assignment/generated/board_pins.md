# Pin assignment - NuMaker-IIoT-NUC980G1

MCU: NUC980DK63YC  Schematic: UM_NuMaker_IIoT_NUC980G1_EN_Rev1.01 Figure 5-2/5-4 (shared G1/G2 V1.1) rev 1.1

| physical_pin | pin | signal | mfp | net | direction | connected_to | notes |
|---|---|---|---|---|---|---|---|
| 1 | USB0_ID | USB0_ID |  | USB0_ID | bidir |  | Dedicated/power pin, no MFP |
| 2 | PA0 | I2C0_SDA | 0x3 | PA0 | bidir | NAU88C22 codec; JP7 CAN3_RXD alt | JP7(1-2)=I2C0, JP7(2-3)=CAN3_RXD (mfp 0x7) |
| 3 | PA1 | I2C0_SCL | 0x3 | PA1 | bidir | NAU88C22 codec; JP8 CAN3_TXD alt | JP8(1-2)=I2C0, JP8(2-3)=CAN3_TXD (mfp 0x7) |
| 4 | PA2 | I2S_LRCK | 0x2 | PA2 | out | NAU88C22YG codec U11 |  |
| 5 | PA3 | I2S_BCLK | 0x2 | PA3 | out | NAU88C22YG codec U11 |  |
| 6 | PA4 | I2S_DI | 0x2 | PA4 | in | NAU88C22YG codec U11 |  |
| 7 | PA5 | I2S_DO | 0x2 | PA5 | out | NAU88C22YG codec U11 |  |
| 8 | PA6 | I2S_MCLK | 0x2 | PA6 | out | NAU88C22YG codec U11 |  |
| 9 | VD33 | VD33 |  | VD33 | power |  | Dedicated/power pin, no MFP |
| 10 | VD12 | VD12 |  | VD12 | power |  | Dedicated/power pin, no MFP |
| 11 | VD18 | VD18 |  | VD18 | power |  | Dedicated/power pin, no MFP |
| 12 | VD18 | VD18 |  | VD18 | power |  | Dedicated/power pin, no MFP |
| 13 | VD12 | VD12 |  | VD12 | power |  | Dedicated/power pin, no MFP |
| 14 | PA7 | EBI_nWE | 0x1 | PA7 | out | CON11 EBI expansion |  |
| 15 | PA8 | EBI_nRE | 0x1 | PA8 | out | CON11 EBI expansion |  |
| 16 | PA9 | EBI_nCS0 | 0x1 | PA9 | out | CON11 EBI expansion |  |
| 17 | PA10 | EBI_ADDR10 | 0x1 | PA10 | out | CON11 EBI expansion |  |
| 18 | PA11 | EBI_ADDR9 | 0x1 | PA11 | out | CON11 EBI expansion |  |
| 19 | PA12 | EBI_ADDR8 | 0x1 | PA12 | out | CON11 EBI expansion |  |
| 20 | VD33 | VD33 |  | VD33 | power |  | Dedicated/power pin, no MFP |
| 21 | PG9 | CFG9 | 0x0 | PG9 | in | Power-on setting strap | R27 QSPI subtype strap PwrOnSet9; sampled at reset, GPIO after |
| 22 | PG8 | CFG8 | 0x0 | PG8 | in | Power-on setting strap | R26 QSPI subtype strap PwrOnSet8; sampled at reset, GPIO after |
| 23 | PG7 | UART5_TXD | 0x2 | PG7 | out | NU4.8 | Alt PWM11 mfp 0x6 |
| 24 | PG6 | UART5_RXD | 0x2 | PG6 | in | NU4.7 | Alt PWM10 mfp 0x6 |
| 25 | PG5 | CFG5 | 0x0 | PG5 | in | Power-on setting strap | R25 UART0 boot message strap PwrOnSet5; sampled at reset, GPIO after |
| 26 | PG3 | CFG3 | 0x0 | PG3 | in | Power-on setting strap | R24 watchdog strap PwrOnSet3; sampled at reset, GPIO after |
| 27 | PG1 | CFG1 | 0x0 | PG1 | in | Power-on setting strap | SW1.2 boot strap PwrOnSet1; sampled at reset, GPIO after |
| 28 | PG0 | CFG0 | 0x0 | PG0 | in | Power-on setting strap | SW1.1 boot strap PwrOnSet0; sampled at reset, GPIO after |
| 29 | PB0 | ADC_AIN0 | 0x8 | PB0 | bidir | NU3.4 / CON11.23 | GPIO list ADC only |
| 30 | PB6 | I2C1_SDA | 0x2 | PB6 | bidir | NU3.5 UART7_TXD / CON11.26 ADC_AIN6 alt | Alt UART7_TXD mfp 0x5, ADC_AIN6 mfp 0x8 |
| 31 | PB4 | I2C1_SCL | 0x2 | PB4 | bidir | NU3.6 UART7_RXD / CON11.25 ADC_AIN4 alt | Alt UART7_RXD mfp 0x5, ADC_AIN4 mfp 0x8 |
| 32 | VSS_ADC | VSS_ADC |  | VSS_ADC | power |  | Dedicated/power pin, no MFP |
| 33 | VD33_ADC | VD33_ADC |  | VD33_ADC | power |  | Dedicated/power pin, no MFP |
| 34 | PB7 | I2C2_SDA | 0x2 | PB7 | bidir | NU2.9 | Alt ADC_AIN7 mfp 0x8 |
| 35 | PB5 | I2C2_SCL | 0x2 | PB5 | bidir | NU2.10 | Alt ADC_AIN5 mfp 0x8 |
| 36 | PB1 | ADC_AIN1 | 0x8 | PB1 | bidir | NU3.1 UART9_TXD alt | Alt UART9_TXD mfp 0x7 on NU3; primary per GPIO list order |
| 37 | PB3 | ADC_AIN3 | 0x8 | PB3 | bidir | NU3.2 UART9_RXD alt | Alt UART9_RXD mfp 0x7 on NU3 |
| 38 | PB2 | ADC_AIN2 | 0x8 | PB2 | bidir | NU3.3 / CON11.24 |  |
| 39 | VD33_RTC | VD33_RTC |  | VD33_RTC | power |  | Dedicated/power pin, no MFP |
| 40 | 32K_IN | 32K_IN |  | 32K_IN | bidir |  | Dedicated/power pin, no MFP |
| 41 | 32K_OUT | 32K_OUT |  | 32K_OUT | bidir |  | Dedicated/power pin, no MFP |
| 42 | PB8 | LED_Y | 0x0 | PB8 | out | LED3 yellow via JP3; CAN2_RXD alt | JP3(1-2)=LED, JP3(2-3)=CAN2_RXD mfp 0x3 |
| 43 | VD12 | VD12 |  | VD12 | power |  | Dedicated/power pin, no MFP |
| 44 | PC0 | EBI_DATA0 | 0x1 | PC0 | bidir | CON11 EBI expansion | JP12(2-3)=CAN2_TXD mfp 0x3 |
| 45 | PC1 | EBI_DATA1 | 0x1 | PC1 | bidir | CON11 EBI expansion |  |
| 46 | PC2 | EBI_DATA2 | 0x1 | PC2 | bidir | CON11 EBI expansion |  |
| 47 | PC3 | EBI_DATA3 | 0x1 | PC3 | bidir | CON11 EBI expansion | JP10(2-3)=CAN0_RXD mfp 0x7 |
| 48 | PC4 | EBI_DATA4 | 0x1 | PC4 | bidir | CON11 EBI expansion | JP11(2-3)=CAN0_TXD mfp 0x7 |
| 49 | PC5 | EBI_DATA5 | 0x1 | PC5 | bidir | CON11 EBI expansion |  |
| 50 | PC6 | EBI_DATA6 | 0x1 | PC6 | bidir | CON11 EBI expansion |  |
| 51 | PC7 | EBI_DATA7 | 0x1 | PC7 | bidir | CON11 EBI expansion |  |
| 52 | PC8 | EBI_DATA8 | 0x1 | PC8 | bidir | CON11 EBI expansion |  |
| 53 | PC9 | EBI_DATA9 | 0x1 | PC9 | bidir | CON11 EBI expansion |  |
| 54 | PC10 | EBI_DATA10 | 0x1 | PC10 | bidir | CON11 EBI expansion |  |
| 55 | PC11 | EBI_DATA11 | 0x1 | PC11 | bidir | CON11 EBI expansion |  |
| 56 | PC12 | EBI_DATA12 | 0x1 | PC12 | bidir | CON11 EBI expansion |  |
| 57 | PC13 | EBI_DATA13 | 0x1 | PC13 | bidir | CON11 EBI expansion |  |
| 58 | PC14 | EBI_DATA14 | 0x1 | PC14 | bidir | CON11 EBI expansion |  |
| 59 | PC15 | EBI_DATA15 | 0x1 | PC15 | bidir | CON11 EBI expansion |  |
| 60 | VD33 | VD33 |  | VD33 | power |  | Dedicated/power pin, no MFP |
| 61 | PD2 | QSPI0_SS0 | 0x1 | PD2 | out | U7/U8 SPI NAND/NOR flash (mutually exclusive) |  |
| 62 | PD3 | QSPI0_CLK | 0x1 | PD3 | out | U7/U8 SPI NAND/NOR flash (mutually exclusive) |  |
| 63 | PD4 | QSPI0_DO | 0x1 | PD4 | out | U7/U8 SPI NAND/NOR flash (mutually exclusive) |  |
| 64 | VSS | VSS |  | VSS | power |  | Dedicated/power pin, no MFP |
| 65 | PD5 | QSPI0_DI | 0x1 | PD5 | in | U7/U8 SPI NAND/NOR flash (mutually exclusive) |  |
| 66 | PD6 | QSPI0_D2 | 0x1 | PD6 | bidir | U7/U8 SPI NAND/NOR flash (mutually exclusive) |  |
| 67 | PD7 | QSPI0_D3 | 0x1 | PD7 | bidir | U7/U8 SPI NAND/NOR flash (mutually exclusive) |  |
| 68 | PD8 | SPI0_SS0 | 0x1 | PD8 | out | NU5 Arduino SPI header | Alt UART6 on PD10/PD11 |
| 69 | PD9 | SPI0_CLK | 0x1 | PD9 | out | NU5 Arduino SPI header | Alt UART6 on PD10/PD11 |
| 70 | PD10 | SPI0_DO | 0x1 | PD10 | out | NU5 Arduino SPI header | Alt UART6 on PD10/PD11 |
| 71 | PD11 | SPI0_DI | 0x1 | PD11 | in | NU5 Arduino SPI header | Alt UART6 on PD10/PD11 |
| 72 | PD12 | UART4_TXD | 0x1 | PD12 | out | NU4.3 | Alt PWM00 mfp 0x6 |
| 73 | PD13 | UART4_RXD | 0x1 | PD13 | in | NU4.4 | Alt PWM01 mfp 0x6 |
| 74 | PD14 | I2C3_SCL | 0x3 | PD14 | bidir | NU4.6 | Alt PWM02 mfp 0x6 |
| 75 | PD15 | I2C3_SDA | 0x3 | PD15 | bidir | NU4.5 | Alt PWM03 mfp 0x6 |
| 76 | PG11 | JTAG0_TDO | 0x7 | PG11 | out | CON12.6 | Alt SPI1_SS0 mfp 0x2 on NU2.3 |
| 77 | PG12 | JTAG0_TCK | 0x7 | PG12 | in | CON12.5 | Alt SPI1_CLK mfp 0x2 on NU2.6 |
| 78 | PG13 | JTAG0_TMS | 0x7 | PG13 | in | CON12.4 via JP4 | JP4(2-3)=CAN1_RXD mfp 0x4; alt SPI1_MOSI/UART5_RXD |
| 79 | PG14 | JTAG0_TDI | 0x7 | PG14 | in | CON12.3 via JP5 | JP5(2-3)=CAN1_TXD mfp 0x4; alt SPI1_MISO/UART5_TXD |
| 80 | PG15 | LED_G | 0x0 | PG15 | out | LED4 green; CON12.2 nTRST | Conflict: GPIO list LED_G and JTAG0_nTRST (mfp 0x7) share PG15; generated as GPIO |
| 81 | NRST | NRST |  | NRST | bidir |  | Dedicated/power pin, no MFP |
| 82 | VD12 | VD12 |  | VD12 | power |  | Dedicated/power pin, no MFP |
| 83 | VD18 | VD18 |  | VD18 | power |  | Dedicated/power pin, no MFP |
| 84 | VD18 | VD18 |  | VD18 | power |  | Dedicated/power pin, no MFP |
| 85 | VD33 | VD33 |  | VD33 | power |  | Dedicated/power pin, no MFP |
| 86 | PF0 | SD1_CMD | 0x2 | PF0 | bidir | CON8 microSD / eMMC1 |  |
| 87 | PF1 | SD1_CLK | 0x2 | PF1 | out | CON8 microSD / eMMC1 |  |
| 88 | PF2 | SD1_DATA0 | 0x2 | PF2 | bidir | CON8 microSD / eMMC1 |  |
| 89 | PF3 | SD1_DATA1 | 0x2 | PF3 | bidir | CON8 microSD / eMMC1 |  |
| 90 | PF4 | SD1_DATA2 | 0x2 | PF4 | bidir | CON8 microSD / eMMC1 |  |
| 91 | PF5 | SD1_DATA3 | 0x2 | PF5 | bidir | CON8 microSD / eMMC1 |  |
| 92 | PF6 | SD1_nCD | 0x2 | PF6 | in | CON8 microSD / eMMC1 |  |
| 93 | PB13 | LED_R | 0x0 | PB13 | out | LED5 red |  |
| 94 | VD12 | VD12 |  | VD12 | power |  | Dedicated/power pin, no MFP |
| 95 | VSS | VSS |  | VSS | power |  | Dedicated/power pin, no MFP |
| 96 | PF7 | PWM02 | 0x4 | PF7 | out | NU2.1 (UM calls it PWM2) |  |
| 97 | PF8 | PWM03 | 0x4 | PF8 | out | NU2.2 (UM calls it PWM3) |  |
| 98 | PF9 | UART1_RXD | 0x2 | PF9 | in | NU4.1 | Alt PWM10 mfp 0x4 |
| 99 | PF10 | UART1_TXD | 0x2 | PF10 | out | NU4.2 | Alt PWM11 mfp 0x4 |
| 100 | PF11 | UART0_RXD | 0x1 | PF11 | in | CON12.9 / NUC123 VCOM |  |
| 101 | PF12 | UART0_TXD | 0x1 | PF12 | out | CON12.8 / NUC123 VCOM |  |
| 102 | VD33 | VD33 |  | VD33 | power |  | Dedicated/power pin, no MFP |
| 103 | 12M_IN | 12M_IN |  | 12M_IN | bidir |  | Dedicated/power pin, no MFP |
| 104 | 12M_OUT | 12M_OUT |  | 12M_OUT | bidir |  | Dedicated/power pin, no MFP |
| 105 | PE0 | RMII0_RXERR | 0x1 | PE0 | in | IP101GR Ethernet PHY U9 / CON5 RJ45 |  |
| 106 | PE1 | RMII0_CRSDV | 0x1 | PE1 | in | IP101GR Ethernet PHY U9 / CON5 RJ45 |  |
| 107 | PE2 | RMII0_RXD1 | 0x1 | PE2 | in | IP101GR Ethernet PHY U9 / CON5 RJ45 |  |
| 108 | PE3 | RMII0_RXD0 | 0x1 | PE3 | in | IP101GR Ethernet PHY U9 / CON5 RJ45 |  |
| 109 | PE4 | RMII0_REFCLK | 0x1 | PE4 | in | IP101GR Ethernet PHY U9 / CON5 RJ45 |  |
| 110 | PE5 | RMII0_TXEN | 0x1 | PE5 | out | IP101GR Ethernet PHY U9 / CON5 RJ45 |  |
| 111 | PE6 | RMII0_TXD1 | 0x1 | PE6 | out | IP101GR Ethernet PHY U9 / CON5 RJ45 |  |
| 112 | PE7 | RMII0_TXD0 | 0x1 | PE7 | out | IP101GR Ethernet PHY U9 / CON5 RJ45 |  |
| 113 | PE8 | RMII0_MDIO | 0x1 | PE8 | bidir | IP101GR Ethernet PHY U9 / CON5 RJ45 |  |
| 114 | PE9 | RMII0_MDC | 0x1 | PE9 | out | IP101GR Ethernet PHY U9 / CON5 RJ45 |  |
| 115 | PE10 | KEY1 | 0x0 | PE10 | in | K1 user key |  |
| 116 | PE11 | USB0_VBUSVLD | 0x1 | PE11 | in | USB0 CON9 VBUS detect |  |
| 117 | PE12 | KEY2 | 0x0 | PE12 | in | K2 user key (not reset; K3 is NRESET) |  |
| 118 | VD12 | VD12 |  | VD12 | power |  | Dedicated/power pin, no MFP |
| 119 | USB1_DM | USB1_DM |  | USB1_DM | bidir |  | Dedicated/power pin, no MFP |
| 120 | USB1_DP | USB1_DP |  | USB1_DP | bidir |  | Dedicated/power pin, no MFP |
| 121 | VD33 | VD33 |  | VD33 | power |  | Dedicated/power pin, no MFP |
| 122 | USB1_REXT | USB1_REXT |  | USB1_REXT | bidir |  | Dedicated/power pin, no MFP |
| 123 | VD12 | VD12 |  | VD12 | power |  | Dedicated/power pin, no MFP |
| 124 | USB0_DM | USB0_DM |  | USB0_DM | bidir |  | Dedicated/power pin, no MFP |
| 125 | USB0_DP | USB0_DP |  | USB0_DP | bidir |  | Dedicated/power pin, no MFP |
| 126 | VD33 | VD33 |  | VD33 | power |  | Dedicated/power pin, no MFP |
| 127 | USB0_REXT | USB0_REXT |  | USB0_REXT | bidir |  | Dedicated/power pin, no MFP |
| 128 | VSS | VSS |  | VSS | power |  | Dedicated/power pin, no MFP |
