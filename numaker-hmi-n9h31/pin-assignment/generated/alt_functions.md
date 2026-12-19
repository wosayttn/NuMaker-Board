# N9H31K51IFC alt function 表（晶片層級）

來源：N9H31 TRM Rev 1.00，SYS_GPx_MFPL/MFPH 暫存器說明 pp.70-106。
只列 LQFP128 有 bond out 的腳（84 支 MFP 腳 + PJ0-4）。
`0x0` 一律是 GPIO；未列出的值也 decode 成 GPIO（TRM：Others = Px.n）。
**粗體** = NuMaker-HMI-N9H31 這塊板目前選用的功能。

| Pin | Physical | Alt functions (MFP = function) |
|---|---|---|
| PA0 | 42 | **0x2=LCD_DATA0** |
| PA1 | 41 | **0x2=LCD_DATA1** |
| PA2 | 40 | **0x2=LCD_DATA2** |
| PA3 | 39 | **0x2=LCD_DATA3** |
| PA4 | 38 | **0x2=LCD_DATA4** |
| PA5 | 37 | **0x2=LCD_DATA5** |
| PA6 | 36 | **0x2=LCD_DATA6** |
| PA7 | 35 | **0x2=LCD_DATA7** |
| PA8 | 34 | **0x2=LCD_DATA8** |
| PA9 | 33 | **0x2=LCD_DATA9** |
| PA10 | 31 | **0x2=LCD_DATA10** |
| PA11 | 30 | **0x2=LCD_DATA11** |
| PA12 | 29 | **0x2=LCD_DATA12** · 0xd=PWM0 |
| PA13 | 28 | **0x2=LCD_DATA13** · 0xd=PWM1 |
| PA14 | 27 | **0x2=LCD_DATA14** · 0xd=PWM2 |
| PA15 | 26 | **0x2=LCD_DATA15** · 0xd=PWM3 |
| PB6 | 68 | **0xb=SPI0_SS0** |
| PB7 | 69 | **0xb=SPI0_CLK** |
| PB8 | 70 | **0xb=SPI0_DATA0** |
| PB9 | 71 | **0xb=SPI0_DATA1** |
| PB10 | 72 | 0x9=UR10_TXD · **0xb=SPI0_DATA2** · 0xc=CAN0_RX |
| PB11 | 73 | 0x9=UR10_RXD · **0xb=SPI0_DATA3** · 0xc=CAN0_TX |
| PB12 | 74 | **0x9=UR10_TXD** · 0xb=SPI1_SS0 |
| PB13 | 75 | **0x9=UR10_RXD** · 0xb=SPI1_CLK |
| PD0 | 86 | **0x6=SD0_CMD** |
| PD1 | 87 | **0x6=SD0_CLK** |
| PD2 | 88 | **0x6=SD0_DATA0** |
| PD3 | 89 | **0x6=SD0_DATA1** |
| PD4 | 90 | **0x6=SD0_DATA2** |
| PD5 | 91 | **0x6=SD0_DATA3** |
| PD6 | 92 | **0x6=SD0_nCD** |
| PD7 | 93 | **0x0=GPIO** |
| PD8 | 25 | **0x2=LCD_DATA16** · 0xe=EBI_nCS0 |
| PD9 | 24 | **0x2=LCD_DATA17** · 0xe=EBI_nCS1 |
| PD10 | 23 | **0x2=LCD_DATA18** · 0xe=EBI_nCS2 |
| PD11 | 22 | **0x2=LCD_DATA19** · 0x9=UR9_TXD · 0xe=EBI_nCS3 |
| PD12 | 21 | **0x2=LCD_DATA20** · 0x9=UR9_RXD · 0xd=PWM0 · 0xe=EBI_nCS4 |
| PD13 | 20 | **0x2=LCD_DATA21** · 0xd=PWM1 · 0xe=EBI_nWE |
| PD14 | 19 | **0x2=LCD_DATA22** · 0x9=UR9_TXD · 0xd=PWM2 · 0xe=EBI_nOE |
| PD15 | 18 | **0x2=LCD_DATA23** · 0x9=UR9_RXD · 0xd=PWM3 · 0xe=EBI_nWAIT |
| PE0 | 101 | **0x9=UR0_TXD** |
| PE1 | 100 | **0x9=UR0_RXD** |
| PE12 | 99 | 0x9=UR8_RTS · **0xa=UR3_TXD** |
| PE13 | 98 | 0x9=UR8_CTS · **0xa=UR3_RXD** · 0xf=CLK_OUT |
| PF0 | 114 | **0x1=RMII0_MDC** |
| PF1 | 113 | **0x1=RMII0_MDIO** |
| PF2 | 112 | **0x1=RMII0_TXDATA0** |
| PF3 | 111 | **0x1=RMII0_TXDATA1** |
| PF4 | 110 | **0x1=RMII0_TXEN** |
| PF5 | 109 | **0x1=RMII0_REFCLK** |
| PF6 | 108 | **0x1=RMII0_RXDATA0** |
| PF7 | 107 | **0x1=RMII0_RXDATA1** |
| PF8 | 106 | **0x1=RMII0_CRSDV** |
| PF9 | 105 | **0x1=RMII0_RXERR** |
| PF10 | 117 | **0x0=GPIO** · 0x7=USBH_PPWR |
| PG0 | 3 | **0x8=I2C0_SCL** |
| PG1 | 2 | **0x8=I2C0_SDA** |
| PG6 | 17 | **0x2=LCD_CLK** |
| PG7 | 16 | **0x2=LCD_HSYNC** |
| PG8 | 15 | **0x2=LCD_VSYNC** |
| PG9 | 14 | **0x2=LCD_DEN** |
| PG10 | 8 | **0x8=I2S_SYSCLK** · 0xa=SMC0_RST |
| PG11 | 7 | **0x8=I2S_DATAO** · 0x9=UR6_TXD · 0xa=SMC0_CLK |
| PG12 | 6 | **0x8=I2S_DATAI** · 0x9=UR6_RXD · 0xa=SMC0_DATA |
| PG13 | 5 | **0x8=I2S_BITCLK** · 0x9=UR6_RTS · 0xa=SMC0_PWR |
| PG14 | 4 | **0x8=I2S_WS** · 0x9=UR6_CTS · 0xa=SMC0_CD · 0xf=CLK_OUT |
| PH0 | 116 | **0x7=USBD_VBUSVLD** · 0xf=EINT0 |
| PH1 | 115 | **0x0=GPIO** · 0x7=USBH_OVRCUR · 0xf=EINT1 |
| PH2 | 97 | 0x8=I2C1_SCL · 0x9=UR9_TXD · 0xc=CAN0_RX · **0xd=PWM2** · 0xf=EINT2 |
| PH3 | 96 | 0x8=I2C1_SDA · 0x9=UR9_RXD · 0xc=CAN0_TX · **0xd=PWM3** · 0xf=EINT3 |
| PI1 | 52 | **0x0=GPIO** · 0x5=NAND_nCS0 · 0x9=UR7_TXD · 0xe=EBI_DATA1 · 0xf=EINT6 |
| PI3 | 53 | 0x3=VCAP_CLKO · 0x5=NAND_ALE · 0x8=I2C1_SCL · **0xc=CAN0_RX** · 0xd=RTC_TICK · 0xe=EBI_DATA3 |
| PI4 | 54 | 0x3=VCAP_PCLK · 0x5=NAND_CLE · 0x8=I2C1_SDA · **0xc=CAN0_TX** · 0xe=EBI_DATA4 |
| PI5 | 55 | 0x3=VCAP_HSYNC · 0x4=SD1_CMD · 0x5=NAND_nWE · 0x6=eMMC_CMD · **0x9=UR1_TXD** · 0xb=SPI1_SS0 · 0xe=EBI_DATA5 |
| PI6 | 56 | 0x3=VCAP_VSYNC · 0x4=SD1_CLK · 0x5=NAND_nRE · 0x6=eMMC_CLK · **0x9=UR1_RXD** · 0xb=SPI1_CLK · 0xe=EBI_DATA6 |
| PI7 | 57 | 0x3=VCAP_FIELD · 0x4=SD1_DATA0 · 0x5=NAND_RDY0 · 0x6=eMMC_DATA3 · **0x9=UR1_RTS** · 0xa=SMC1_CLK · 0xb=SPI1_DATA0 · 0xe=EBI_DATA7 |
| PI8 | 58 | 0x3=VCAP_DATA0 · 0x4=SD1_DATA1 · 0x5=NAND_DATA0 · 0x6=eMMC_DATA0 · **0x9=UR1_CTS** · 0xa=SMC1_DATA · 0xb=SPI1_DATA1 · 0xe=EBI_DATA8 |
| PI9 | 59 | **0x0=GPIO** · 0x3=VCAP_DATA1 · 0x4=SD1_DATA2 · 0x5=NAND_DATA1 · 0x6=eMMC_DATA1 · 0x9=UR4_TXD · 0xa=SMC1_PWR · 0xe=EBI_DATA9 |
| PI10 | 60 | **0x0=GPIO** · 0x3=VCAP_DATA2 · 0x4=SD1_DATA3 · 0x5=NAND_DATA2 · 0x6=eMMC_DATA2 · 0x9=UR4_RXD · 0xa=SMC1_CD · 0xe=EBI_DATA10 |
| PI11 | 61 | **0x0=GPIO** · 0x3=VCAP_DATA3 · 0x5=NAND_DATA3 · 0xa=SMC0_RST · 0xe=EBI_DATA11 |
| PI12 | 62 | 0x3=VCAP_DATA4 · 0x4=SD1_nCD · 0x5=NAND_DATA4 · **0x9=UR8_TXD** · 0xa=SMC0_CLK · 0xe=EBI_DATA12 |
| PI13 | 63 | 0x3=VCAP_DATA5 · 0x4=SD1_nPWR · 0x5=NAND_DATA5 · **0x9=UR8_RXD** · 0xa=SMC0_DATA · 0xe=EBI_DATA13 |
| PI14 | 65 | 0x3=VCAP_DATA6 · 0x5=NAND_DATA6 · **0x9=UR8_RTS** · 0xa=SMC0_PWR · 0xe=EBI_DATA14 |
| PI15 | 66 | 0x3=VCAP_DATA7 · 0x5=NAND_DATA7 · **0x9=UR8_CTS** · 0xa=SMC0_CD · 0xe=EBI_DATA15 · 0xf=CLK_OUT |
| PJ0 | 77 | **0xf=JTAG_TCK** |
| PJ1 | 78 | **0xf=JTAG_TMS** |
| PJ2 | 79 | **0xf=JTAG_TDI** |
| PJ3 | 76 | **0xf=JTAG_TDO** |
| PJ4 | 80 | **0xf=JTAG_nTRST** |
