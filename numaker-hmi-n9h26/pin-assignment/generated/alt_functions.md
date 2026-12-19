# Chip alternate functions (bonded MFP pins)

Bold = board-selected MFP. 0x0 = GPIO except GPA12-15/GPE12 (see alt_functions.toml).

| pin | physical_pin | board_signal | board_mfp | 0x0 | 0x1 | 0x2 | 0x3 | 0x4 | 0x5 | 0x8 | 0xC | 0xD | 0xE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| GPA0 | 50 | PA_EN | 0x0 | **GPIOA0** | SCLKO_2 | SD_WP | SPI0_D2 | LVDE |  |  |  |  |  |
| GPA1 | 49 | SD0_CD | 0x2 | GPIOA1 | SPCLK_2 | **SD_CD** | SPI0_D3 | LVSYNC |  |  |  |  |  |
| GPA3 | 52 | LCD_CS | 0x0 | **GPIOA3** | KPI_SI0 |  | UHL_DP0 |  |  |  |  |  |  |
| GPA10 | 104 | UART0_TXD | 0x3 | GPIOA10 | SPI1_CS1 | ISCK | **URTXD** | UHL_DP1 |  |  |  |  |  |
| GPA11 | 105 | UART0_RXD | 0x3 | GPIOA11 | LMVSYNC | ISDA | **URRXD** | UHL_DM1 | SFIELD_2 |  |  |  |  |
| GPA12 | 111 | GPA12_GPIO | 0x2 | ND4 | ND4 | **GPIOA12** | ND4 |  |  |  |  |  |  |
| GPA13 | 112 | GPA13_GPIO | 0x2 | ND5 | ND5 | **GPIOA13** | ND5 |  |  |  |  |  |  |
| GPA14 | 113 | GPA14_GPIO | 0x2 | ND6 | ND6 | **GPIOA14** | ND6 |  |  |  |  |  |  |
| GPA15 | 114 | GPA15_GPIO | 0x2 | ND7 | ND7 | **GPIOA15** | ND7 |  |  |  |  |  |  |
| GPB0 | 23 | GPB0_GPIO | 0x0 | **GPIOB0** |  | SDDAT1_1 | SCLKO |  |  |  |  |  |  |
| GPB1 | 22 | SPI1_INT_GPIO | 0x0 | **GPIOB1** |  | SDDAT1_0 | SPCLK |  |  |  |  |  |  |
| GPB2 | 21 | KEY_COL2 | 0x0 | **GPIOB2** | I2S_MCLK | SDCLK1 | SHSYNC |  |  |  |  |  |  |
| GPB3 | 20 | KEY_COL1 | 0x0 | **GPIOB3** | I2S_BCLK | SDCMD1 | SVSYNC |  |  |  |  |  |  |
| GPB4 | 19 | KEY_ROW1 | 0x0 | **GPIOB4** | I2S_WS | SDDAT1_3 | SFIELD |  |  |  |  |  |  |
| GPB5 | 18 | KEY_ROW2 | 0x0 | **GPIOB5** | I2S_DOUT | SDDAT1_2 | SPDATA0 | DLL_TEST_IN0 |  |  |  |  |  |
| GPB6 | 17 | KEY_ROW3 | 0x0 | **GPIOB6** | I2S_DIN | SPDATA1 | SPDATA1 | DLL_TEST_IN1 |  |  |  |  |  |
| GPB7 | 16 | LCD_DATA18 | 0x2 | GPIOB7 |  | **LVDATA18** | SPDATA2 | DLL_TEST_OUT0 |  |  |  |  |  |
| GPB8 | 15 | LCD_DATA19 | 0x2 | GPIOB8 |  | **LVDATA19** | SPDATA3 | DLL_TEST_OUT1 |  |  |  |  |  |
| GPB9 | 14 | LCD_DATA20 | 0x2 | GPIOB9 | SPI1_CLK | **LVDATA20** | SPDATA4 | DLL_TESTER_R0 |  |  |  |  |  |
| GPB10 | 13 | LCD_DATA21 | 0x2 | GPIOB10 | SPI1_CS0 | **LVDATA21** | SPDATA5 | DLL_TESTER_R1 |  |  |  |  |  |
| GPB11 | 8 | LCD_DATA22 | 0x2 | GPIOB11 | SPI1_DI | **LVDATA22** | SPDATA6 | DLL_TCLKS |  |  |  |  |  |
| GPB12 | 7 | LCD_DATA23 | 0x2 | GPIOB12 | SPI1_DO | **LVDATA23** | SPDATA7 | DLL_TCLKM |  |  |  |  |  |
| GPB13 | 47 | I2C_SCL | 0x2 | GPIOB13 |  | **ISCK** | ISCK |  |  |  |  |  |  |
| GPB14 | 48 | I2C_SDA | 0x2 | GPIOB14 | LMVSYNC | **ISDA** | ISDA |  |  |  |  |  |  |
| GPB15 | 76 | LCD_PCLK | 0x2 | GPIOB15 |  | **LPCLK** | LPCLK |  |  |  |  |  |  |
| GPC0 | 53 | LCD_DATA0 | 0x2 | GPIOC0 | SDRM_TBUSY | **LVDATA0** | KPI_SO0 |  |  |  |  |  |  |
| GPC1 | 54 | LCD_DATA1 | 0x2 | GPIOC1 | SDRM_CBUSY | **LVDATA1** | KPI_SO1 |  |  |  |  |  |  |
| GPC2 | 55 | LCD_DATA2 | 0x2 | GPIOC2 | SDRM_BBUSY | **LVDATA2** | KPI_SO2 |  |  |  |  |  |  |
| GPC3 | 56 | LCD_DATA3 | 0x2 | GPIOC3 | SDRM_TFAIL | **LVDATA3** | KPI_SO3 |  |  |  |  |  |  |
| GPC4 | 57 | LCD_DATA4 | 0x2 | GPIOC4 | SDRM_CFAIL | **LVDATA4** | KPI_SO4 |  |  |  |  |  |  |
| GPC5 | 58 | LCD_DATA5 | 0x2 | GPIOC5 | SDRM_BFAIL | **LVDATA5** | KPI_SO5 |  |  |  |  |  |  |
| GPC6 | 59 | LCD_DATA6 | 0x2 | GPIOC6 |  | **LVDATA6** | KPI_SO6 |  |  |  |  |  |  |
| GPC7 | 60 | LCD_DATA7 | 0x2 | GPIOC7 |  | **LVDATA7** | KPI_SO7 |  |  |  |  |  |  |
| GPC8 | 61 | LCD_DATA8 | 0x2 | GPIOC8 | SPDATA0 | **LVDATA8** | KPI_SO8 | REFCLK | SDIO_D0 |  |  |  |  |
| GPC9 | 62 | LCD_DATA9 | 0x2 | GPIOC9 | SPDATA1 | **LVDATA9** | KPI_SO9 | MDC | SDIO_D1 |  |  |  |  |
| GPC10 | 63 | LCD_DATA10 | 0x2 | GPIOC10 | SPDATA2 | **LVDATA10** | KPI_SO10 | MDIO | SDIO_D2 |  |  |  |  |
| GPC11 | 66 | LCD_DATA11 | 0x2 | GPIOC11 | SPDATA3 | **LVDATA11** | KPI_SO11 | TXD0 | SDIO_D3 |  |  |  |  |
| GPC12 | 67 | LCD_DATA12 | 0x2 | GPIOC12 | SPDATA4 | **LVDATA12** | KPI_SO12 | TXD1 | SDIO_CMD |  |  |  |  |
| GPC13 | 68 | LCD_DATA13 | 0x2 | GPIOC13 | SPDATA5 | **LVDATA13** | KPI_SO13 | TXEN | SDIO_CLK |  |  |  |  |
| GPC14 | 69 | LCD_DATA14 | 0x2 | GPIOC14 | SPDATA6 | **LVDATA14** | KPI_SO14 | CRSDV | SDIO_CD |  |  |  |  |
| GPC15 | 70 | LCD_DATA15 | 0x2 | GPIOC15 | SPDATA7 | **LVDATA15** | KPI_SO15 | RXD0 |  |  |  |  |  |
| GPD0 | 81 | JTAG_TCK | 0x3 | GPIOD0 | SPI1_CS1 | PWM0 | **TCK** |  |  | S2DATA3 |  |  | TXEN |
| GPD1 | 80 | JTAG_TMS | 0x3 | GPIOD1 | HUR_TXD | PWM1 | **TMS** | TIC_CLK |  | S2DATA2 |  |  | TXD1 |
| GPD2 | 79 | JTAG_TDI | 0x3 | GPIOD2 | HUR_RXD | PWM2 | **TDI** | TIC_CS |  | SCLKO_2 |  |  | TXD0 |
| GPD3 | 78 | JTAG_TDO | 0x3 | GPIOD3 | HUR_CTS | PWM3 | **TDO** | TIC_DI |  | SVSYNC_2 | UHL_DP0 | LVD_OUT | MDIO |
| GPD4 | 77 | JTAG_TRST | 0x3 | GPIOD4 | HUR_RTS | SPI0_CS1 | **TRST** | TIC_DO |  | SHSYNC_2 | UHL_DM0 |  |  |
| GPD5 | 116 | USBH_PWEN_GPIO | 0x0 | **GPIOD5** | SDDAT2_2 | NBUSY0 | NBUSY0 |  |  |  |  |  |  |
| GPD6 | 115 | USBH_OV_FLAG | 0x1 | GPIOD6 | **OV_FLAG** | NBUSY1 | NBUSY1 | SD_CD2 |  | SPCLK_2 |  |  |  |
| GPD7 | 118 | GPD7_GPIO | 0x0 | **GPIOD7** | SDCLK2 | NRE | NRE |  |  |  |  |  |  |
| GPD8 | 117 | GPD8_GPIO | 0x0 | **GPIOD8** | SDCMD2 | NWR | NWR |  |  |  |  |  |  |
| GPD9 | 75 | LCD_HSYNC | 0x2 | GPIOD9 |  | **LHSYNC** | LHSYNC |  |  |  |  |  |  |
| GPD10 | 74 | LCD_VSYNC | 0x2 | GPIOD10 |  | **LVSYNC** | LVSYNC |  |  | S2DATA1 |  |  | MDC |
| GPD11 | 73 | LCD_DEN | 0x2 | GPIOD11 |  | **LVDE** | LVDE |  |  | S2DATA0 |  |  | REFCLK |
| GPD12 | 127 | SPI0_CLK | 0x2 | GPIOD12 | PWM0 | **SPI0_CLK** | SPI0_CLK | DM_CLK |  |  |  |  |  |
| GPD13 | 125 | SPI0_CS0 | 0x2 | GPIOD13 | PWM1 | **SPI0_CS0** | SPI0_CS0 |  |  |  |  |  |  |
| GPD14 | 124 | SPI0_DI_D1 | 0x2 | GPIOD14 | KPI_SI0 | **SPI0_DI** | UHL_DP0 | DM_DIN |  |  |  |  |  |
| GPD15 | 126 | SPI0_DO_D0 | 0x2 | GPIOD15 | KPI_SI1 | **SPI0_DO** | UHL_DM0 |  |  |  |  |  |  |
| GPE0 | 71 | LCD_DATA16 | 0x2 | GPIOE0 | SHSYNC | **LVDATA16** | SPI0_D2 | RMII_RXD1 |  |  |  |  |  |
| GPE1 | 72 | LCD_DATA17 | 0x2 | GPIOE1 | SVSYNC | **LVDATA17** | SPI0_D3 | RMII_RXERR |  |  |  |  |  |
| GPE2 | 5 | SD0_DAT0 | 0x2 | GPIOE2 | TDI_b | **SDDAT0** | SDDAT0 |  |  |  |  |  |  |
| GPE3 | 6 | SD0_DAT1 | 0x2 | GPIOE3 | TDO_b | **SDDAT1** | SDDAT1 |  |  |  |  |  |  |
| GPE4 | 1 | SD0_DAT2 | 0x2 | GPIOE4 | TRST_b | **SDDAT2** | SDDAT2 | LVD_O |  |  |  |  |  |
| GPE5 | 2 | SD0_DAT3 | 0x2 | GPIOE5 | TIC_DO3 | **SDDAT3** | SDDAT3 | POR_O |  |  |  |  |  |
| GPE6 | 3 | SD0_CMD | 0x2 | GPIOE6 | TMS_b | **SDCMD** | SDCMD |  |  |  |  |  |  |
| GPE7 | 4 | SD0_CLK | 0x2 | GPIOE7 | TCK_b | **SDCLK** | SDCLK |  |  |  |  |  |  |
| GPE8 | 122 | SPI0_D2 | 0x4 | GPIOE8 |  | NCS0 | NCS0 | **SPI0_D2** |  |  |  |  |  |
| GPE9 | 121 | SPI0_D3 | 0x4 | GPIOE9 | USB_PWEN | NCS1 | NCS1 | **SPI0_D3** |  |  |  |  |  |
| GPE10 | 120 | GPE10_GPIO | 0x0 | **GPIOE10** | SDDAT2_0 | NALE | NALE |  |  |  |  |  |  |
| GPE11 | 119 | GPE11_GPIO | 0x0 | **GPIOE11** | SDDAT2_1 | NCLE | NCLE |  |  |  |  |  |  |
| GPE12 | 110 | ND3_CHIPCFG3 | 0x0 | **ND3** | SDDAT2_3 | ND3 | ND3 |  |  |  |  |  |  |
| GPG2 | 88 | SPI1_CLK | 0x2 | GPIOG2 | SDIO_CMD | **SPI1_CLK** | I2S_DOUT | ISCK |  | S2DATA7 |  |  | RXERR |
| GPG3 | 85 | SPI1_CS0 | 0x2 | GPIOG3 | SDIO_CLK | **SPI1_CS0** | I2S_BCLK |  |  | S2DATA6 |  |  | CRSDV |
| GPG4 | 87 | SPI1_DI | 0x2 | GPIOG4 | SDIO_CD | **SPI1_DI** | I2S_WS |  |  | S2DATA5 |  |  | RXD1 |
| GPG5 | 86 | SPI1_DO | 0x2 | GPIOG5 | ISDA | **SPI1_DO** | I2S_MCLK | ISDA |  | S2DATA4 |  |  | RXD0 |
| GPG7 | 38 | ADC_VSENSE | 0x0 | **GPIOG7** | KPI_SI0 |  |  |  |  |  |  |  |  |
| GPG8 | 40 | ADC_AIN2 | 0x0 | **GPIOG8** |  |  |  |  |  |  |  |  |  |
| GPG9 | 39 | ADC_AHS_AIN1 | 0x0 | **GPIOG9** | KPI_SI1 | I2S_DI |  |  |  |  |  |  |  |
| GPG12 | 37 | TP_YP | 0x0 | **GPIOG12** | SDIO_D0 | SPI1_CLK |  |  |  |  |  |  |  |
| GPG13 | 36 | TP_XP | 0x0 | **GPIOG13** | SDIO_D1 | SPI1_CS0 |  |  |  |  |  |  |  |
| GPG14 | 34 | TP_XM | 0x0 | **GPIOG14** | SDIO_D2 | SPI1_DI |  |  |  |  |  |  |  |
| GPG15 | 35 | TP_YM | 0x0 | **GPIOG15** | SDIO_D3 | SPI1_DO |  |  |  |  |  |  |  |
