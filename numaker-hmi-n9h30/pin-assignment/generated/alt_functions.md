# N9H30F61IEC alt function 表（晶片層級）

來源：N9H30 TRM Rev1.02，SYS_GPx_MFPL/MFPH 暫存器說明 pp.84-121。
只列 LQFP216 有 bond out 的腳（141 支 MFP 腳 + PJ0-4，共 146 支；PF15/PG15 未 bond out）。
`0x0` 一律是 GPIO；未列出的值也 decode 成 GPIO（TRM：Others = Px.n）。
**粗體** = NuMaker-HMI-N9H30 這塊板目前選用的功能（GPIO 選用者粗體標在 0x0）。

| Pin | Physical | Alt functions (MFP = function) |
|---|---|---|
| PA0 | 54 | **0x2=LCD_DATA0** |
| PA1 | 53 | **0x2=LCD_DATA1** |
| PA2 | 52 | **0x2=LCD_DATA2** |
| PA3 | 51 | **0x2=LCD_DATA3** |
| PA4 | 50 | **0x2=LCD_DATA4** |
| PA5 | 49 | **0x2=LCD_DATA5** |
| PA6 | 48 | **0x2=LCD_DATA6** |
| PA7 | 47 | **0x2=LCD_DATA7** |
| PA8 | 46 | **0x2=LCD_DATA8** |
| PA9 | 45 | **0x2=LCD_DATA9** |
| PA10 | 43 | **0x2=LCD_DATA10** |
| PA11 | 42 | **0x2=LCD_DATA11** |
| PA12 | 41 | **0x2=LCD_DATA12** · 0xd=PWM0 |
| PA13 | 40 | **0x2=LCD_DATA13** · 0xd=PWM1 |
| PA14 | 39 | **0x2=LCD_DATA14** · 0xd=PWM2 |
| PA15 | 38 | **0x2=LCD_DATA15** · 0xd=PWM3 |
| PB0 | 105 | 0x5=NAND_nCS1 · **0x9=UR5_TXD** · 0xb=SPI0_SS1 · 0xd=ETMR1_TGL |
| PB1 | 106 | 0x5=NAND_RDY1 · **0x9=UR5_RXD** · 0xb=SPI1_SS1 · 0xd=ETMR1_CAP |
| PB2 | 107 | 0x9=UR6_TXD · **0xd=PWM0** · 0xf=ETMR0_TGL |
| PB3 | 108 | 0x9=UR6_RXD · **0xd=PWM1** · 0xf=ETMR0_CAP |
| PB4 | 109 | **0x0=GPIO (KEY_Col0)** · 0x9=UR6_RTS |
| PB5 | 110 | **0x0=GPIO (KEY_Col1)** · 0x9=UR6_CTS · 0xf=CLK_OUT |
| PB6 | 111 | **0xb=SPI0_SS0** |
| PB7 | 112 | **0xb=SPI0_CLK** |
| PB8 | 113 | **0xb=SPI0_DATA0** |
| PB9 | 114 | **0xb=SPI0_DATA1** |
| PB10 | 115 | 0x9=UR10_TXD · **0xb=SPI0_DATA2** · 0xc=CAN0_RX |
| PB11 | 116 | 0x9=UR10_RXD · **0xb=SPI0_DATA3** · 0xc=CAN0_TX |
| PB12 | 117 | **0x9=UR10_TXD** · 0xb=SPI1_SS0 |
| PB13 | 118 | **0x9=UR10_RXD** · 0xb=SPI1_CLK |
| PB14 | 119 | **0x9=UR10_RTS** · 0xb=SPI1_DATA0 |
| PB15 | 120 | **0x9=UR10_CTS** · 0xb=SPI1_DATA1 · 0xf=CLK_OUT |
| PC0 | 123 | **0x5=NAND_DATA0** · 0x6=eMMC_DATA0 |
| PC1 | 124 | **0x5=NAND_DATA1** · 0x6=eMMC_DATA1 |
| PC2 | 125 | **0x5=NAND_DATA2** · 0x6=eMMC_DATA2 |
| PC3 | 126 | **0x5=NAND_DATA3** · 0x6=eMMC_DATA3 |
| PC4 | 127 | **0x5=NAND_DATA4** · 0x6=eMMC_CMD |
| PC5 | 128 | **0x5=NAND_DATA5** · 0x6=eMMC_CLK |
| PC6 | 129 | **0x5=NAND_DATA6** · 0x9=UR10_TXD · 0xd=ETMR0_TGL |
| PC7 | 130 | **0x5=NAND_DATA7** · 0x9=UR10_RXD · 0xd=ETMR0_CAP |
| PC8 | 131 | **0x5=NAND_nCS0** · 0x9=UR10_RTS · 0xd=ETMR1_TGL |
| PC9 | 132 | **0x5=NAND_ALE** · 0x9=UR10_CTS · 0xd=ETMR1_CAP · 0xf=CLK_OUT |
| PC10 | 133 | **0x5=NAND_CLE** · 0x9=UR4_TXD · 0xd=ETMR2_TGL |
| PC11 | 134 | **0x5=NAND_nWE** · 0x9=UR4_RXD · 0xd=ETMR2_CAP |
| PC12 | 135 | **0x5=NAND_nRE** · 0x9=UR4_RTS · 0xd=ETMR3_TGL |
| PC13 | 136 | **0x5=NAND_RDY0** · 0x9=UR4_CTS · 0xd=ETMR3_CAP · 0xf=CLK_OUT |
| PC14 | 137 | **0x5=NAND_nWP** · 0xd=PWM0 |
| PD0 | 155 | **0x6=SD0_CMD** |
| PD1 | 156 | **0x6=SD0_CLK** |
| PD2 | 157 | **0x6=SD0_DATA0** |
| PD3 | 158 | **0x6=SD0_DATA1** |
| PD4 | 159 | **0x6=SD0_DATA2** |
| PD5 | 160 | **0x6=SD0_DATA3** |
| PD6 | 161 | **0x6=SD0_nCD** |
| PD7 | 162 | **0x0=GPIO (LCD_CS)** |
| PD8 | 37 | **0x2=LCD_DATA16** · 0xe=EBI_nCS0 |
| PD9 | 36 | **0x2=LCD_DATA17** · 0xe=EBI_nCS1 |
| PD10 | 35 | **0x2=LCD_DATA18** · 0xe=EBI_nCS2 |
| PD11 | 34 | **0x2=LCD_DATA19** · 0x9=UR9_TXD · 0xe=EBI_nCS3 |
| PD12 | 33 | **0x2=LCD_DATA20** · 0x9=UR9_RXD · 0xd=PWM0 · 0xe=EBI_nCS4 |
| PD13 | 32 | **0x2=LCD_DATA21** · 0xd=PWM1 · 0xe=EBI_nWE |
| PD14 | 31 | **0x2=LCD_DATA22** · 0x9=UR9_TXD · 0xd=PWM2 · 0xe=EBI_nOE |
| PD15 | 30 | **0x2=LCD_DATA23** · 0x9=UR9_RXD · 0xd=PWM3 · 0xe=EBI_nWAIT |
| PE0 | 182 | **0x9=UR0_TXD** |
| PE1 | 181 | **0x9=UR0_RXD** |
| PE2 | 180 | **0x1=RMII1_MDC** · 0x6=SD1_CMD · 0x9=UR1_TXD |
| PE3 | 179 | **0x1=RMII1_MDIO** · 0x6=SD1_CLK · 0x9=UR1_RXD |
| PE4 | 178 | **0x1=RMII1_TXDATA0** · 0x6=SD1_DATA0 · 0x9=UR1_RTS |
| PE5 | 177 | **0x1=RMII1_TXDATA1** · 0x6=SD1_DATA1 · 0x9=UR1_CTS · 0xf=CLK_OUT |
| PE6 | 176 | **0x1=RMII1_TXEN** · 0x6=SD1_DATA2 · 0x9=UR1_DTR |
| PE7 | 175 | **0x1=RMII1_REFCLK** · 0x6=SD1_DATA3 · 0x9=UR1_DSR |
| PE8 | 174 | **0x1=RMII1_RXDATA0** · 0x6=SD1_nCD · 0x9=UR1_nRI |
| PE9 | 173 | **0x1=RMII1_RXDATA1** · 0x6=SD1_nPWR · 0x9=UR1_nCD |
| PE10 | 172 | **0x1=RMII1_CRSDV** · 0x9=UR8_TXD |
| PE11 | 171 | **0x1=RMII1_RXERR** · 0x9=UR8_RXD |
| PE12 | 170 | 0x9=UR8_RTS · **0xa=UR3_TXD** |
| PE13 | 169 | 0x9=UR8_CTS · **0xa=UR3_RXD** · 0xf=CLK_OUT |
| PE14 | 201 | **0x0=GPIO (KEY_Row2)** · 0x7=USBH_PPWR0 |
| PE15 | 200 | **0x0=GPIO (KEY_Row1)** · 0x7=USBH_PPWR1 |
| PF0 | 196 | **0x1=RMII0_MDC** |
| PF1 | 195 | **0x1=RMII0_MDIO** |
| PF2 | 194 | **0x1=RMII0_TXDATA0** |
| PF3 | 193 | **0x1=RMII0_TXDATA1** |
| PF4 | 192 | **0x1=RMII0_TXEN** |
| PF5 | 191 | **0x1=RMII0_REFCLK** |
| PF6 | 190 | **0x1=RMII0_RXDATA0** |
| PF7 | 189 | **0x1=RMII0_RXDATA1** |
| PF8 | 188 | **0x1=RMII0_CRSDV** |
| PF9 | 187 | **0x1=RMII0_RXERR** |
| PF10 | 199 | **0x0=GPIO (KEY_Row0)** · 0x7=USBH_PPWR |
| PF11 | 25 | **0x9=UR2_TXD** · 0xd=ETMR2_TGL · 0xf=EINT0 |
| PF12 | 24 | **0x9=UR2_RXD** · 0xd=ETMR2_CAP · 0xf=EINT1 |
| PF13 | 23 | **0x9=UR2_RTS** · 0xd=ETMR3_TGL · 0xf=EINT2 |
| PF14 | 22 | **0x9=UR2_CTS** · 0xd=ETMR3_CAP · 0xf=EINT3 |
| PG0 | 4 | **0x8=I2C0_SCL** |
| PG1 | 3 | **0x8=I2C0_SDA** |
| PG2 | 2 | **0x8=I2C1_SCL** |
| PG3 | 1 | **0x8=I2C1_SDA** |
| PG4 | 121 | **0x0=GPIO (LCD_RST)** · 0x5=NAND_nCS1 · 0x9=UR7_TXD · 0xb=SPI1_DATA2 |
| PG5 | 122 | **0x0=GPIO (TOUCH_INT)** · 0x5=NAND_RDY1 · 0x9=UR7_RXD · 0xb=SPI1_DATA3 |
| PG6 | 29 | **0x2=LCD_CLK** |
| PG7 | 28 | **0x2=LCD_HSYNC** |
| PG8 | 27 | **0x2=LCD_VSYNC** |
| PG9 | 26 | **0x2=LCD_DEN** |
| PG10 | 9 | **0x8=I2S_SYSCLK** · 0xa=SMC0_RST |
| PG11 | 8 | **0x8=I2S_DATAO** · 0x9=UR6_TXD · 0xa=SMC0_CLK |
| PG12 | 7 | **0x8=I2S_DATAI** · 0x9=UR6_RXD · 0xa=SMC0_DATA |
| PG13 | 6 | **0x8=I2S_BITCLK** · 0x9=UR6_RTS · 0xa=SMC0_PWR |
| PG14 | 5 | **0x8=I2S_WS** · 0x9=UR6_CTS · 0xa=SMC0_CD · 0xf=CLK_OUT |
| PH0 | 198 | **0x7=USBD_VBUSVLD** · 0xf=EINT0 |
| PH1 | 197 | **0x0=GPIO (RMII_RST)** · 0x7=USBH_OVRCUR · 0xf=EINT1 |
| PH2 | 168 | **0x0=GPIO (LED3)** · 0x8=I2C1_SCL · 0x9=UR9_TXD · 0xc=CAN0_RX · 0xd=PWM2 · 0xf=EINT2 |
| PH3 | 167 | **0x0=GPIO (LCD_BLEN)** · 0x8=I2C1_SDA · 0x9=UR9_RXD · 0xc=CAN0_TX · 0xd=PWM3 · 0xf=EINT3 |
| PH4 | 71 | **0x9=UR1_TXD** · 0xd=RTC_TICK · 0xe=EBI_ADDR0 · 0xf=EINT4 |
| PH5 | 72 | **0x9=UR1_RXD** · 0xe=EBI_ADDR1 · 0xf=EINT5 |
| PH6 | 73 | 0x6=SD1_CMD · **0x9=UR1_RTS** · 0xe=EBI_ADDR2 · 0xf=EINT6 |
| PH7 | 74 | 0x6=SD1_CLK · **0x9=UR1_CTS** · 0xe=EBI_ADDR3 · 0xf=EINT7 |
| PH8 | 75 | 0x6=SD1_DATA0 · **0x9=UR4_TXD** · 0xe=EBI_ADDR4 |
| PH9 | 76 | 0x6=SD1_DATA1 · **0x9=UR4_RXD** · 0xe=EBI_ADDR5 |
| PH10 | 77 | 0x6=SD1_DATA2 · **0x9=UR4_RTS** · 0xe=EBI_ADDR6 |
| PH11 | 78 | 0x6=SD1_DATA3 · **0x9=UR4_CTS** · 0xe=EBI_ADDR7 |
| PH12 | 79 | 0x6=SD1_nCD · **0x9=UR8_TXD** · 0xb=SPI0_SS1 · 0xe=EBI_ADDR8 |
| PH13 | 83 | 0x6=SD1_nPWR · **0x9=UR8_RXD** · 0xb=SPI1_SS1 · 0xe=EBI_ADDR9 |
| PH14 | 84 | **0x9=UR8_RTS** · 0xc=CAN1_RX · 0xe=EBI_nBE0 |
| PH15 | 85 | **0x9=UR8_CTS** · 0xc=CAN1_TX · 0xe=EBI_nBE1 · 0xf=CLK_OUT |
| PI0 | 86 | **0x0=GPIO (VCAP_PWDN)** · 0xe=EBI_DATA0 |
| PI1 | 87 | 0x5=NAND_nCS0 · **0x9=UR7_TXD** · 0xe=EBI_DATA1 · 0xf=EINT6 |
| PI2 | 88 | 0x5=NAND_nWP · **0x9=UR7_RXD** · 0xe=EBI_DATA2 · 0xf=EINT7 |
| PI3 | 89 | 0x3=VCAP_CLKO · 0x5=NAND_ALE · 0x8=I2C1_SCL · **0xc=CAN0_RX** · 0xd=RTC_TICK · 0xe=EBI_DATA3 |
| PI4 | 90 | 0x3=VCAP_PCLK · 0x5=NAND_CLE · 0x8=I2C1_SDA · **0xc=CAN0_TX** · 0xe=EBI_DATA4 |
| PI5 | 91 | **0x3=VCAP_HSYNC** · 0x4=SD1_CMD · 0x5=NAND_nWE · 0x6=eMMC_CMD · 0x9=UR1_TXD · 0xb=SPI1_SS0 · 0xe=EBI_DATA5 |
| PI6 | 92 | **0x3=VCAP_VSYNC** · 0x4=SD1_CLK · 0x5=NAND_nRE · 0x6=eMMC_CLK · 0x9=UR1_RXD · 0xa=SMC1_RST · 0xb=SPI1_CLK · 0xe=EBI_DATA6 |
| PI7 | 93 | **0x0=GPIO (VCAP_nRST)** · 0x3=VCAP_FIELD · 0x4=SD1_DATA0 · 0x5=NAND_RDY0 · 0x6=eMMC_DATA3 · 0x9=UR1_RTS · 0xa=SMC1_CLK · 0xb=SPI1_DATA0 · 0xe=EBI_DATA7 |
| PI8 | 94 | **0x3=VCAP_DATA0** · 0x4=SD1_DATA1 · 0x5=NAND_DATA0 · 0x6=eMMC_DATA0 · 0x9=UR1_CTS · 0xa=SMC1_DATA · 0xb=SPI1_DATA1 · 0xe=EBI_DATA8 |
| PI9 | 95 | **0x3=VCAP_DATA1** · 0x4=SD1_DATA2 · 0x5=NAND_DATA1 · 0x6=eMMC_DATA1 · 0x9=UR4_TXD · 0xa=SMC1_PWR · 0xe=EBI_DATA9 |
| PI10 | 96 | **0x3=VCAP_DATA2** · 0x4=SD1_DATA3 · 0x5=NAND_DATA2 · 0x6=eMMC_DATA2 · 0x9=UR4_RXD · 0xa=SMC1_CD · 0xe=EBI_DATA10 |
| PI11 | 97 | **0x3=VCAP_DATA3** · 0x5=NAND_DATA3 · 0xa=SMC0_RST · 0xe=EBI_DATA11 |
| PI12 | 98 | **0x3=VCAP_DATA4** · 0x4=SD1_nCD · 0x5=NAND_DATA4 · 0x9=UR8_TXD · 0xa=SMC0_CLK · 0xe=EBI_DATA12 |
| PI13 | 99 | **0x3=VCAP_DATA5** · 0x4=SD1_nPWR · 0x5=NAND_DATA5 · 0x9=UR8_RXD · 0xa=SMC0_DATA · 0xe=EBI_DATA13 |
| PI14 | 100 | **0x3=VCAP_DATA6** · 0x5=NAND_DATA6 · 0x9=UR8_RTS · 0xa=SMC0_PWR · 0xe=EBI_DATA14 |
| PI15 | 101 | **0x3=VCAP_DATA7** · 0x5=NAND_DATA7 · 0x9=UR8_CTS · 0xa=SMC0_CD · 0xe=EBI_DATA15 · 0xf=CLK_OUT |
| PJ0 | 139 | **0xf=JTAG_TCK** |
| PJ1 | 140 | **0xf=JTAG_TMS** |
| PJ2 | 141 | **0xf=JTAG_TDI** |
| PJ3 | 138 | **0xf=JTAG_TDO** |
| PJ4 | 142 | **0xf=JTAG_nTRST** |
