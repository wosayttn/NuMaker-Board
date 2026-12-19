# N9H20K51N alt function 表（晶片層級）

Alt function 名稱：N9H20 datasheet Rev1.29 LQFP128 pin list（pp.16-23）＋ UM Table 2-13 CMOS 名稱。MFP 為 REG_GPxFUN 每腳 2-bit 欄位（0=GPIO）；值經 OpenNuvoton N9H20 BSP driver 原始碼驗證，未驗證值的功能列在 unknown 欄，不猜測。
**粗體** = 本板目前選用的功能。

| Pin | Physical | Alt functions (MFP = function) | Unknown value |
|---|---|---|---|
| GPB2 | 1 | 0=GPIO; **1=I2S_MCLK**; 2=SD1_CLK | CMOS_SP_HSYNC |
| GPB1 | 2 | **0=GPIO (CMOS_SP_PCLK)**; 2=SD1_DAT0 | UHL_DM1, CMOS_SP_PCLK |
| GPB0 | 3 | **0=GPIO (CMOS_SP_CLKO)**; 2=SD1_DAT1 | UHL_DP1, CMOS_SP_CLKO |
| GPB14 | 4 | 0=GPIO; **3=ISDA** | LFMARK, LMVSYNC |
| GPB13 | 5 | 0=GPIO; **3=ISCK** |  |
| GPD12 | 6 | 0=GPIO; **3=SPI0_CLK** |  |
| GPD13 | 7 | 0=GPIO; **3=SPI0_CS0N** |  |
| GPD14 | 8 | 0=GPIO; **3=SPI0_DI** |  |
| GPD15 | 9 | 0=GPIO; **3=SPI0_DO** |  |
| GPE4 | 10 | 0=GPIO; **2=SD0_DAT2** |  |
| GPE5 | 11 | 0=GPIO; **2=SD0_DAT3** |  |
| GPE6 | 12 | 0=GPIO; **2=SD0_CMD** |  |
| GPE7 | 13 | 0=GPIO; **2=SD0_CLK** |  |
| GPE2 | 14 | 0=GPIO; **2=SD0_DAT0** |  |
| GPE3 | 15 | 0=GPIO; **2=SD0_DAT1** |  |
| GPE1 | 31 | 0=GPIO; **3=LVDATA17** | CMOS_SP_VSYNC |
| GPE0 | 32 | 0=GPIO; **3=LVDATA16** | CMOS_SP_HSYNC |
| GPC15 | 33 | 0=GPIO; **3=LVDATA15** | KPI_SI7, CMOS_SP_D7 |
| GPC14 | 34 | 0=GPIO; **3=LVDATA14** | KPI_SI6, CMOS_SP_D6 |
| GPC13 | 35 | 0=GPIO; **3=LVDATA13** | KPI_SI5, CMOS_SP_D5 |
| GPC12 | 36 | 0=GPIO; **3=LVDATA12** | KPI_SI4, CMOS_SP_D4 |
| GPC11 | 37 | 0=GPIO; **3=LVDATA11** | KPI_SI3, CMOS_SP_D3 |
| GPC10 | 38 | 0=GPIO; **3=LVDATA10** | KPI_SI2, CMOS_SP_D2 |
| GPC9 | 39 | 0=GPIO; **3=LVDATA9** | KPI_SI1, CMOS_SP_D1 |
| GPC8 | 40 | 0=GPIO; **3=LVDATA8** | KPI_SI0, CMOS_SP_D0 |
| GPC7 | 41 | 0=GPIO; **3=LVDATA7** |  |
| GPC6 | 42 | 0=GPIO; **3=LVDATA6** |  |
| GPC5 | 43 | 0=GPIO; **3=LVDATA5** |  |
| GPC4 | 44 | 0=GPIO; **3=LVDATA4** |  |
| GPC3 | 45 | 0=GPIO; **3=LVDATA3** |  |
| GPC2 | 46 | 0=GPIO; **3=LVDATA2** |  |
| GPC1 | 47 | 0=GPIO; **3=LVDATA1** |  |
| GPC0 | 48 | 0=GPIO; **3=LVDATA0** |  |
| GPD11 | 49 | 0=GPIO; **3=LVDE** | LRS |
| GPD10 | 50 | 0=GPIO; **3=LVSYNC** | LRD, LEN |
| GPD9 | 52 | 0=GPIO; **3=LHSYNC** | LWR, LRW |
| GPB15 | 54 | 0=GPIO; **3=LPCLK** | LCS |
| GPA6 | 69 | **0=GPIO (LCD_BL_EN)** | SPI1_CS1N, KPI_SO4 |
| GPA5 | 70 | 0=GPIO | SPI0_CS1N, KPI_SO3 |
| GPA4 | 71 | **0=GPIO (KEY_GPA4)** | UHL_DM1, KPI_SO2 |
| GPA3 | 72 | **0=GPIO (KEY_GPA3)** | UHL_DP1, KPI_SO1 |
| GPA2 | 73 | **0=GPIO (KEY_GPA2)** | LMVSYNC, LFMARK, KPI_SO0 |
| GPA1 | 74 | **0=GPIO (LCD_BL_CTRL)**; 3=SD_CD_N |  |
| GPA0 | 75 | **0=GPIO (SD0_CD)** |  |
| GPD0 | 77 | 0=GPIO; 2=PWM0 | TCK, SPI1_CS1N |
| GPD1 | 78 | 0=GPIO; 1=HUR_TXD; 2=PWM1 | TMS |
| GPD2 | 79 | 0=GPIO; 1=HUR_RXD; 2=PWM2 | TDI |
| GPD3 | 80 | 0=GPIO; 2=PWM3 | TDO, HUR_CTS |
| GPD4 | 81 | 0=GPIO | TRSTN, HUR_RTS, SPI0_CS1N |
| GPA7 | 98 | **0=GPIO (NAND_WP_KEY)** | KPI_SO5 |
| GPD6 | 107 | 0=GPIO; 1=SD2_DAT2; **3=NBUSY1N** |  |
| GPD5 | 108 | 0=GPIO; 1=SD2_DAT3; **3=NBUSY0N** |  |
| GPD8 | 109 | 0=GPIO; 1=SD2_CMD; **3=NWRN** |  |
| GPD7 | 110 | 0=GPIO; 1=SD2_CLK; **3=NREN** |  |
| GPE11 | 111 | 0=GPIO; **3=NCLE** |  |
| GPE10 | 112 | 0=GPIO; **3=NALE** |  |
| GPE9 | 113 | 0=GPIO; 1=SD2_DAT0; **3=NCS1N** |  |
| GPE8 | 115 | 0=GPIO; 1=SD2_DAT1; **3=NCS0N** |  |
| GPA10 | 117 | 0=GPIO; **3=URTXD** | SPI1_CS1N |
| GPA11 | 118 | 0=GPIO; **3=URRXD** | LMVSYNC, LFMARK |
| GPB12 | 119 | 0=GPIO; 1=SPI1_DO; **2=LVDATA23** | CMOS_SP_D7 |
| GPB11 | 120 | 0=GPIO; 1=SPI1_DI; **2=LVDATA22** | CMOS_SP_D6 |
| GPB10 | 121 | 0=GPIO; 1=SPI1_CS0N; **2=LVDATA21** | CMOS_SP_D5 |
| GPB9 | 122 | 0=GPIO; 1=SPI1_CLK; **2=LVDATA20** | CMOS_SP_D4 |
| GPB8 | 123 | 0=GPIO; **2=LVDATA19** | CMOS_SP_D3 |
| GPB7 | 124 | 0=GPIO; **2=LVDATA18** | CMOS_SP_D2 |
| GPB6 | 125 | 0=GPIO; **1=I2S_DIN** | CMOS_SP_D1 |
| GPB5 | 126 | 0=GPIO; **1=I2S_DOUT**; 2=SD1_DAT2 | CMOS_SP_D0 |
| GPB4 | 127 | 0=GPIO; **1=I2S_WS**; 2=SD1_DAT3 | CMOS_PWR_DN |
| GPB3 | 128 | 0=GPIO; **1=I2S_BCLK**; 2=SD1_CMD | CMOS_SP_VSYNC |
