# NuMaker-HMI-MA35D1-S1 pin assignment

主控：MA35D16A887C，BGA312（SOM U1，NuMaker-SOM-MA35D16A81 V2.2，DDR3L 256MB MCP）
底板：NuMaker-BASE-MA35D1B1 V2.1（SOM P1/P2 ↔ base CON2/CON3，訊號追蹤到 base 元件）
UM：Rev1.09（101pp，circuit pages 為 SOM V2.2 / base V2.1；package 內的 base V2.0 未使用）

## 檔案

```
board_pins.toml          312 顆 ball 全部落表（208 GPIO + 104 power/dedicated/analog）
alt_functions.toml       晶片層級 alt function 表（208 支 bonded GPIO）
generated/alt_functions.md / .csv   alt function 表（粗體 = 本板選用）
```

## 來源與方法

- Ball map：MA35D1 Datasheet Rev1.07 §4.2.2 BGA 312-Ball Pinout Function Table。
  與 SOM ibom U1 pad grid 對照驗證：row letter 依 x 遞增（A B C D E F G H J K L M N P R T U V，
  跳 I/O/Q/S）、column 依 y 遞減 1–18；312 顆中 256 顆 net 名與 datasheet pin 名完全一致，
  其餘為 power net 名（VDD1V2_2 等）與 generic net（Nxxxx），depopulated 位置（E/P 列缺 4 顆、
  F/N 列缺 2 顆）與 ibom grid 完全吻合。Ball 名稱是實證的，不是推測的。
- MFP nibble 值：Linux mainline `drivers/pinctrl/nuvoton/pinctrl-ma35d1.c`
  （SYS_GPx_MFPL/MFPH，每支腳一個 nibble）。MA35D1 TRM（Rev1.13）MFP 暫存器說明
  只寫 "Multi-function Pin Selection"，不列每支腳的 nibble 編碼，故以 pinctrl driver 為準；
  其 function 清單與 datasheet pin table 對照一致（差異僅 SD/eMMC、LCM_MPU、JTAG/SW
  的合併命名，以及 datasheet 未列的 USBHLx_DM/DP）。
- 板級功能：SOM/base ibom net tracing（含 base fitted resistor 一跳追蹤）+ UM Rev1.09
  connector 表 + vendor DTS `ma35d1-som-256m.dts` / `ma35d1-hmi-512m.dts`
  （OpenNuvoton MA35D1_linux-5.10.y）pinctrl groups。
- 驗證：產生時 assert 每支板選 mfp 都是該腳 alt 表中的合法值，312 顆全過；
  TOML 以 tomllib 解析通過。未上板驗證。

## 統計

- 312 balls：208 GPIO（178 支 mfp≠0、30 支 GPIO/boot-strap）、83 power、12 analog、9 dedicated。
- Group：ethernet 28（RGMII0/1）、lcd 28、ccap 26、gpio 22、sd 18（SD0 + eMMC1 8-bit）、
  uart 16、nand 15、i2c 12、i2s 7、qspi 6、jtag 5、adc 4、can 4、usb 3、pwm 3、
  tamper 2、boot-strap 8（PG0–PG7）、ebi 1。
- Confidence：high 118（datasheet/net/UM）、medium 193（vendor DTS 或 tracing 推論）、low 1（PL7 FAN_SP→EPWM0_CH1）。
- 未 bonded：PB0–PB7（EADC0 專用 ball 取代）、PC8–PC11、PN8/PN9 不在 BGA312 上。

## 衝突與判讀（重要）

- Vendor DTS 的 EBI group 是 alternative group，不是本板實際接法。Base fitted resistor
  追蹤證明：PG11–PG15 是 JTAG（R289–R294 0Ω，不是 EBI_AD0–4）、PD13=AUDIO_JKEN#、
  PI0=AUDIO_JKDET、PD12=TOUCH_INT、PI4=FAN_EN、PJ14/PJ15=LED0/LED1、
  PL8=MPU6500_INT（EBI 路徑 R313 NC）、PL9=I2S1_BCLK 到 MP34DT01（EBI 路徑 R314 NC）、
  PL6 兩條 base 路徑皆 NC。PG0–PG7 是 boot strap（SW4），DTS EBI_AD15/ADR16–19/nCS0/nRD
  為 alternative，未採用。
- PL4/PL5：som-256m DTS 為 I2C4_SDA/SCL，hmi-512m DTS 為 SPI3_MOSI/MISO；
  base tracing（R98/R100 → CCAP1_I2C4_SDA/SCL → CON8）證明本板是 I2C4。
- PA15：DTS 寫 EBI_ALE，但 SOM 上接 PMIC DA9062（U2），是 PMIC_nIRQ 預設功能，mfp=0。
- PD6/PD7：接 PMIC 的 I2C0_SDA/SCL（datasheet 註明預設專用）。
- PJ4/PJ5（SD1_WP/SD1_nCD）：ball 在 SOM 上 NC（eMMC1 無 WP/CD），DTS 有 assign 但未接。
- PC0–PC5：DTS 命名 eMMC0_*，本板是 base SD0 slot（CON4），signal 寫 SD0_*，mfp 相同。
- PB12–PB15 ADC0_CH4–7 是 LCD 電阻觸控（LCM_YM/YP/XM/XP）；PB8/PB9 I2C2 到 audio。
- 僅 PD11（EBI_AD10）保留 ebi group：直接接到 base CON10 EBI header，無其他 fitted 路徑，
  confidence medium，實際是否啟用 EBI 未驗證。

## 未驗證範圍

- 161 支功能來自 vendor DTS pinctrl group（confidence medium），未逐支以 UM schematic
  或實板量測確認；其中 CCAP0/1（26 支）與 RGMII（28 支）佔多數，connector 存在性已由
  UM/ibom 確認，但 firmware 是否啟用未驗證。
- NC/option resistor 的 fitted 狀態依 ibom BOM value 判讀（NC 標記），未實板確認。
- 未上板、未量測、未跑 firmware。
