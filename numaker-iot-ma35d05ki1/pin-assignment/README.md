# NuMaker-IoT-MA35D05KI1 pin assignment

主控：**MA35D05KI67C**，LQFP-EP 128（14×14 mm，MCP DDR3L 256 MB）+ EPAD，
dual Cortex-A35 + Cortex-M4 + TSI。板名 MA35D05KI1 是 PCB 名稱
（NK-IMA35D0A2 / NuMaker-IoT-MA35D0-A2 "Chili Pro"，45×45 mm），
UM 明載 Target Chip (U1) = MA35D05KI67C。PCB Rev 1.0。
ibom 中 U1 無 BOM value（footprint LQFP-128-14X14-EPD，129 pads）。

## 檔案

```
board_pins.toml          128 支 physical pin + EPAD 全部落表
alt_functions.toml       晶片層級 alt function 表（73 支 bonded GPIO 腳）
generated/alt_functions.md/.csv  alt 表（粗體/board_selected = 本板選用）
```

## 來源

- Physical pin / net：repo `build-data/NUMAKER_IOT_MA35D05KI1_V10.ibom.json`
  U1（129 pads = 128 + EPAD）；pad 順序即 pin 順序，pin1 marker 與幾何已核對。
  多數 net 名就是 GPIO 名，板級功能靠 UM 表格判定。
- Pin 名稱 / alt function 清單：MA35D0 datasheet Rev 1.06（2026-05-11）
  §4.2.1 LQFP-EP 128-Pin Pinout Function Table（pp.39-43），
  經 nuvoton.com resource-download（tp_GUID=DA00-MA35D0）取得。
  Rev 1.00 datasheet 只有 216-pin（MA35D03F7/864C），128-pin D05K 是後加 variant，
  pinmux 功能比 D03 多（UART7、I2S1、QSPI1、RGMII0、CAN2、SPI2、ECAP/QEI 等），
  不能直接套 D03 alt 表。
- MFP nibble 值：OpenNuvoton `MA35D1_linux-6.6.y`
  `include/dt-bindings/pinctrl/ma35d0-pinfunc.h`（master）。
  5.10.y 版 header 沒有 D05K 新功能（UART7/CAN2/QSPI1 等），6.6.y 版才有；
  兩版 diff 只有新增 273 行、無既有值變更。alt 表只收 datasheet 128-pin 表列出的功能。
- 板級功能：UM `en-us--UM_NuMaker_IoT_MA35D0_A2_EN_Rev1.01.pdf`
  （Rev 1.01，2026-08-13，39 頁）Table 3-2/3-9/3-10/3-12/3-13/3-14/3-15/3-16/3-17
  + ibom net tracing。未執行 repo 任何 script。

## 統計

- 129 列（128 pin + EPAD）；73 支 MFP 腳，其中 71 支選非 GPIO 功能、2 支 GPIO
  （PG4 與 LED_0/PB8；INT2/PL15 選 INT 功能）。
- Group：power 46、uart 14、rgmii 14、dedicated 10、qspi 10、can 8、sd1 8、
  i2c 6、jtag 5、usb 3、gpio 3、adc 2。
- Confidence：high 127、medium 2（PA15、PJ4）、low 0。

## 衝突與注意事項

- **PA15（pin 23）**：CON3.6 default CAN2_RXD（UM Table 3-17），同時是
  PMIC_nIRQ 預留腳，R12 NC by default（UM Table 3-2 note）。本表選 CAN2_RXD。
- **PJ4（pin 46）SD1_WP**：只接 TP11 test point，schematic 標 SD1_WP (NC)，
  未接到 CON4 microSD 槽；microSD 本無 WP 接點。
- **PG0/PG2/PG3/PG6**：同時是 SW2 power-on strap 與 CON2 default function
  （UART7_TXD/UART9_RXD/UART9_TXD/UART5_RXD）。
- **PG4（pin 27）**：SW2.4 USB boot strap + SD1 VDD_SDCard 電源控制，
  經 R50 0Ω 與 nRESET 相連；USB Host boot 需移除 R50（UM Table 3-7）。
  本表選 GPIO。
- **PG11–PG15**：CON3 JTAG/SWD，debug mode 硬體強制 JTAG。
- **PD6/PD7**：I2C0 專用控制 PMIC DA9062（U2），datasheet 預設功能。
- **VBAT（pin 8）**：net 名 VDD3V，直接接 3V 電源網（U2.1 VLDO1 3V）。
- 電源腳 net 名與 datasheet 名不同者以 datasheet 名為 pin/signal、net 欄保留板上 net：
  pin 48 VDDIO3（net VDD_SD1）、65 VDDIO5（net VDD_QSPI0，1.8V）、
  91/95 VDDIO6/VDDIO7（net VDDIOX_VDD3V3）、99 VDDIO10（net VDDIOX_VDD3V3）、
  114 VDDIO8（net VDDIO8_VDD1V8，RGMII 1.8V）、96/100/101/102 PLL 電源
  （net AVDD12_PLL/AVDD33_PLL）。

## 驗證

- 產生時 assert：每支 board-selected mfp 都是該腳 alt 表的合法值，
  且 signal 與 alt 表該值功能一致（73/73 通過）。
- TOML 以 Python tomllib 解析通過；physical pin 1–128 連續無重複 + EPAD；
  board_pins 與 alt_functions 的 board_signal/board_mfp/physical_pin 全一致。
- 未上板驗證；NC 電阻 population 以 UM 文字為準，未實測。
