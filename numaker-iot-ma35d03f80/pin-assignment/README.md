# NuMaker-IoT-MA35D03F80 pin assignment

主控：**MA35D03F864C**，LQFP-EP 216（24×24 mm，MCP DDR3L 256 MB）+ EPAD。
板名 MA35D03F80 是 PCB/EVB 名稱（NK-IMA35D0A1 / NuMaker-IoT-MA35D0-A1），
BOM（U1 = MA35D03F864C）與 UM Target Chip 一致，不存在型號衝突；
MA35D03F80 本身不是晶片型號。PCB Rev 1.1。

## 檔案

```
board_pins.toml          216 支 physical pin + EPAD 全部落表
alt_functions.toml       晶片層級 alt function 表（154 支 bonded GPIO 腳）
generated/alt_functions.md/.csv  alt 表（粗體/board_selected = 本板選用）
```

## 來源

- Physical pin / net：repo `build-data/NUMAKER-IOT-MA35D03F80_V11.ibom.json`
  U1（P216QFP，217 pads = 216 + EPAD）；pad 順序即 pin 順序，
  pin1 marker 與 pad 幾何（四邊單調遞增）已核對。
- Pin 名稱 / alt function 清單：MA35D0 datasheet Rev 1.00（2024-02-28）
  §4.2.1 LQFP-EP 216-Pin Pinout Function Table（pp.31-37），
  官方 PDF：nuvoton.com `en-us--DS_MA35D0_Series_EN_Rev1.00.pdf`。
- MFP nibble 值：OpenNuvoton `MA35D1_linux-6.6.y`
  `include/dt-bindings/pinctrl/ma35d0-pinfunc.h`（master，1619 行）。
  此 header 是 MA35D0 家族超集（含 D05K 新功能），alt 表只收 datasheet
  216-pin 表列出的功能；與 `MA35D1_linux-5.10.y` 版 diff 只有新增、
  無既有值變更。MA35D1 的 pinctrl-ma35d1.c 是不同晶片，未使用。
- 板級功能：UM `en-us--UM_NuMaker_IoT_MA35D0_A1_EN_Rev1.03.pdf`
  （檔名 Rev1.03，封面實為 Rev 1.02，2025-05-14，50 頁）Chapter 3 表格
  + ibom net tracing（MCU net → 其他元件/連接器）。未執行 repo 任何 script。

## 統計

- 217 列（216 pin + EPAD）；154 支 MFP 腳，其中 109 支選非 GPIO 功能、45 支 GPIO。
- Group：power 51、gpio 45、uart 36、rmii 20、nand 15、dedicated 12、
  sd1 8、sd0 8、can 6、qspi 6、i2s 5、usb 3、i2c 2。
- Confidence：high 190、medium 27、low 0。medium 多為 J35/J37 header
  GPIO 腳（net 名 = pin 名、無 UM default function 表，預設 GPIO）。

## 衝突與注意事項

- **PG11–PG15**：預設 I2S0（R44–R48 0Ω 到 NAU88C22 U21），
  JTAG/SWD 經 R368–R372 NC 電阻到 J14，預設不接（UM Table 3-2/3-24）；
  debug mode 時硬體強制 JTAG。本表選 I2S0。
- **PD6/PD7**：datasheet 預設 I2C0_SDA/SCL（PMIC），本板只拉到 J37 header
  當 GPIO；板上 I2C0 實際在 PM8/PM9（pin 77/78）接 codec。
- **PA15（pin 41）**：datasheet 預設 PMIC_nIRQ，本板只拉到 J37.26 當 GPIO。
- **PG0–PG7**：同時是 SW7 power-on setting strap 與 J37 header GPIO。
- **PM10（pin 79）SD0_PWR_CTRL#**：UM Table 3-34 說 R400 NC、功能停用；
  ibom net 經 R402 0Ω，實際 population 未核實，confidence medium。
- **VBAT（pin 10）**：net 名 N30，經 R251 0Ω / C67；UM 說 RTC 電源預設
  VDD3V3、J10 可接電池。
- **NAND_RDY1（PG11）/ NAND_nCS1（PG14）**：datasheet 216-pin 表有列，
  但 pinfunc header 與 MA35D0 NonOS BSP `sys.h` 都沒有這兩個功能的 MFP 值，
  alt 表省略，未臆測。
- LCM_MPU_* 是 LCM_DATA*/VSYNC/HSYNC/DEN 的 MPU 模式別名，同 MFP 值，
  alt 表以 `FUNC/ALIAS` 併列；eMMC0/1_* 與 SD0/1_* 同值併列。

## 驗證

- 產生時 assert：每支 board-selected mfp 都是該腳 alt 表的合法值，
  且 signal 與 alt 表該值功能一致（154/154 通過）。
- TOML 以 Python tomllib 解析通過；physical pin 1–216 連續無重複 + EPAD；
  board_pins 與 alt_functions 的 board_signal/board_mfp/physical_pin 全一致。
- 未上板驗證；NC 電阻 population 以 UM 文字為準，未實測。
