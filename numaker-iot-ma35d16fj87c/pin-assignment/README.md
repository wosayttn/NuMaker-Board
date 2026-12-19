# NuMaker-IoT-MA35D16FJ87C pin assignment

板子：NuMaker-IoT-MA35D1-A1，PCB V1.1（repo README / ibom metadata）。
主控：BOM 寫 `MA35D16FJ(I)87C`（U1，footprint P216QFP / LQFP216）；
部署目錄名與 BSP DTS（512 MB）對應 **MA35D16FJ87C**，LQFP-EP 216-pin
（24×24 mm、0.4 mm pitch、底部 EPAD 接地）MCP，堆疊 512 MB DDR3L。
注意 BOM 的 `(I)` 寫法本身有歧義（I = 256 MB 變體），本表依板目錄名/DTS
以 FJ87C 為準；LQFP216 pinout 在 F7/F8/F9 變體間相同，不影響腳位表。

## 檔案

```
board_pins.toml            216 支 physical pin + EPAD 全部落表（single source of truth）
alt_functions.toml         晶片層級 alt function 表（154 支 bonded GPIO 腳）
generated/alt_functions.md / .csv   alt function 表（粗體/board_selected = 本板選用）
```

## 來源（未執行 repo 任何 script，未上板驗證）

- Physical pin ↔ chip pin：MA35D1 Series Datasheet Rev 1.13（2025-12-15）
  §4.2.1 LQFP-EP 216 pinout function table（MA35D16F9(J)87C，pp.50–58），
  逐 pad 與 ibom U1（217 pads = 216 pin + EPAD，pin1 marker、幾何順序）核對：
  所有 net 名為 GPIO 腳名的 pad 都與 datasheet 腳名一致，0 mismatch。
- Board function：UM Rev 1.12（45 頁）connector tables（Table 3-2/3-3 QSPI/NAND、
  3-17 SWJ、3-22 Raspberry Pi CON4、3-23/3-24 key/LED、3-25 CCAP0 CON3、
  3-26 SD1、3-29~3-32 Arduino NU1–NU4）+ ibom net tracing
  （646 components / 461 nets，MCU pad net → 串聯電阻另一端 → 目的地）+
  UM ch.6 schematic figures 的 MCU symbol 標籤（如 AUDIO_JKEN#/JKDET）。
  UM 沒有 MCU 專頁 schematic，不需要另下載官方 schematic。
- MFP nibble 與 alt table：OpenNuvoton `MA35D1_linux-5.10.y`
  `drivers/pinctrl/nuvoton/pinctrl-ma35d1.c`（commit
  ebe7c9541dc1ea46a5d76282235d2f5fae343978，sparse clone 後只讀文字解析）
  的 NVT_PIN/NVT_MUX 表，逐支腳查值、不用功能群組推測；
  board 選用功能與同 repo `ma35d1-iot-ma35d16fj0-v1-512m.dts` 對照。
  SYS_GPx_MFPL/MFPH 每支腳一個 nibble，0x0 = GPIO。

## 數量

- 216 physical pin + EPAD；154 支 bonded GPIO（與 datasheet LQFP 版 154 GPIO 一致）、
  62 支電源/專用腳（VDD_CORE、VDDIO0–10、MVDD、USB/RTC/晶振等）。
- MFP：110 支選非零功能、44 支 GPIO（mfp 0，含 3 支 NC：PA15 pin41、PJ4 pin82、PK12 pin167）。
- Group counts（216 pin，EPAD 另計 power）：power 48、gpio 37、ccap 16、nand 15、
  rgmii 14、uart 13、rmii 10、usb 8、can 8、i2c 8、sdhci 7、qspi 6、spi 5、
  i2s 5、rtc 4、nc 3、analog 2、audio 2、clock 2、adc 2、reset 1。
- Confidence：high 207、medium 9、low 0。

## 解析時抓到的衝突點（重要）

- **PG11–PG15（pin 50–54）**：fitted 0Ω（R145/R146/R147/R149/R151）接 NAU88C22
  I2S0；JTAG/SWD（CON12）那側是 NC 電阻（R41–R45）。本表選 I2S0；
  但 chip 進 debug mode 會硬體強制 JTAG/SWD，I2S 功能被停用（UM Table 3-17 note）。
- **JP1/JP2/JP3 跳線選擇（CAN vs Arduino）**：JP2 = PB10/PB11/PB12/PB13/PG8/PG9，
  一側 JP1 接 CAN0/CAN2/CAN3 transceiver（U26/U27/U28 TLE9351，皆 fitted），
  另一側 JP3 接 ADC0_CH2–CH5（Arduino A0/A1/A4/A5）與 AR_D10/D13。
  本表依 BSP DTS 選 CAN0/CAN2/CAN3；改跳線到 JP3 側時須改 MFP
  （PB10–13 → ADC 0x8、PG8/PG9 → GPIO）。
- **PD6/PD7（pin 58/59，medium）**：datasheet/UM 說是 dedicated I2C0_SDA/SCL
  （控制外部 PMIC），但 V1.1 ibom 只接到 Arduino NU3 D4/D5、無 PMIC；
  BSP DTS 又把 PD7 mux 成 EPWM0_CH1。本表以 GPIO 落表，三者衝突待實板/韌體確認。
- **PC12 CCAP0_PWDN（pin 112）**：UM Table 3-25 是 PC12，BSP DTS 的
  powerdown-gpios 卻寫 PK8（該 DTS 有 BGA 板痕跡，如 UART13/14、I2C3 的
  PH12–15/PM14–15 在 LQFP216 上只有部分 bonded）。本表依 UM+ibom 用 PC12 GPIO。
  同理 PM1 CCAP0_nRST 是 GPIO（chip alt 是 CCAP0_SFIELD，不是 nRST）。
- **PC13 RS485 direction（pin 113，medium）**：SN65HVD11 的 RE/DE 綁在 PC13；
  BSP DTS mux UART12_nRTS。本表選 UART12_nRTS，GPIO 控制亦可。
- **PG0–PG7 power-on strap**：SW7 DIP 同時接 PG0–PG7，reset 時取樣決定開機來源；
  PG0 之後是 SPI0_SS0（CON4.24），PG1 只有 strap、無其他 net。
- **J5 UART10 是 TTL**：V1.1 ibom 中 PH4–PH7 直連 J5，無 RS232 transceiver
  （UM 的 V2.3 RS232 / V2.4 定義不適用本板）。
- **電源 domain**：VDDIO5（pin 121，net VDD_QSPI0）預設 1.8V 供 QSPI0 SPI NAND；
  VDDIO3（pin 84，net SD1_VDD）是 SD1 IO 電源、由 PN11 切 3.3V/1.8V、
  PN14 控制 microSD 電源開關；VDDIO8（pin 179）RGMII 1.8V、VDDIO9（pin 191）RMII 3.3V。
  AVDDL_PLL0/AVDDL_PLL1/VDD_PLL1（pin 168/172/173）在 ibom 共用 net AVDD12_PLL。
- **PA15（pin 41）NC**：datasheet 說 dedicated PMIC_nIRQ，但本板 pad 無 net。
- UM 手冊與實板差異（repo README 已記）：手冊寫 Micro-USB/DC jack，
  實板 CON2/CON9/CON10 為 USB-C；本表依 ibom。

## 未驗證範圍

- 未上板驗證；medium 9 支：PG2/PG3、PD6/PD7、PG10/PK4（Arduino D2/D3/D4/D5/D11/D12
  只接到 header，EPWM/SPI2 alt 來自 UM Fig.3-4、DTS 未選）、PC13、PC2/PC3
  （AUDIO_JKEN#/JKDET 來自 UM schematic 標籤，方向為推論）。
- Alt table 來自 BSP pinctrl 表，非 TRM 逐支核對；datasheet pin table 有而
  BSP 表可能缺的功能（如部分 LCM/EBI 變體名）未補。MFP 值本身逐支查 BSP 表，
  且已 assert 每支 board-selected mfp 都是該腳合法 alt 值（154/154 通過）。
- 跳線（JP1–JP3）與 NC 電阻（R41–R45、U10 SPI NOR NC）的實際裝配狀態
  依 ibom/BOM population，未實板確認。
