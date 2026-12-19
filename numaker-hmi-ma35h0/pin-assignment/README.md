# NuMaker-HMI-MA35H04F70 pin assignment

主控：MA35H04F764C，LQFP-EP 216-Pin + EPAD（U1，DDR2 128MB MCP，650MHz）
板子：NuMaker-HMI-MA35H04F70 V1.0（NK-HMA35H0A1 RTP kit 的主板）
UM：Rev1.06（60pp）

## 檔案

```
board_pins.toml          216 pin + EPAD 全部落表（154 GPIO + 63 power/dedicated/analog）
alt_functions.toml       晶片層級 alt function 表（154 支 bonded GPIO）
generated/alt_functions.md / .csv   alt function 表（粗體 = 本板選用）
```

## 來源與方法

- Pin map：MA35H0 Datasheet Rev1.06 §4.2.1 LQFP-EP 216-Pin Pinout Function Table
  （此版 part number 正是 MA35H04F764C）。與 ibom U1 pad 順序對照驗證：
  pad 順序即 pin 1–216，117 支 net 名 = pin 名、43 支 = alt function 名，
  其餘為 power/board net 名；第 217 個 pad 是 EPAD（VSS）。
- MFP nibble 值：OpenNuvoton MA35D1_linux-5.10.y
  `drivers/pinctrl/nuvoton/pinctrl-ma35h0.c`（SYS_GPx_MFPL/MFPH，每支腳一個 nibble）。
- 板級功能：ibom net tracing（含 fitted resistor 一跳）+ UM Rev1.06 connector 表 +
  vendor DTS `ma35h0-hmi-128m.dts` pinctrl groups。
- 驗證：產生時 assert 每支板選 mfp 都是該腳 alt 表中的合法值，全過；
  TOML 以 tomllib 解析通過。未上板驗證。

## 統計

- 217 entries：154 GPIO（110 支 mfp≠0）、51 power、8 dedicated、4 analog。
- Group：gpio 36、lcd 28、sd 16（SD0 microSD + SD1 SD）、nand 15、uart 10、
  ethernet 10（RMII0）、boot-strap 8（PG0–PG7，SW7）、i2c 6、qspi 6、adc 6、
  i2s 5、usb 3、pwm 2、can 2、eint 1。
- Confidence：high 127（datasheet/net/UM）、medium 90（vendor DTS / tracing / header GPIO）。
- 未 bonded（pinctrl 表有、LQFP216 無）：PB0–PB7、PD12–PD15、PF10–PF14、PH8/PH9、
  PI0–PI7、PJ0–PJ3/PJ12–PJ15、PK0–PK3/PK5–PK8/PK13–PK15、PL0–PL11、PM12–PM15、PN8/PN9。

## D1 vs H0 差異（已逐支比對，不可互套）

- pinctrl-ma35h0.c 與 mainline pinctrl-ma35d1.c 比對：218 vs 222 支，
  H0 無 PC8–PC11；60 支 pin 的 mux 表不同，主要是 D1 有 USBHLx_DM/DP 而 H0 沒有。
- H0 datasheet pin table 列的 alt function 比 pinctrl-ma35h0.c 少很多
  （例如 PL12–PL15 datasheet 只列少數功能，pinctrl 表還列 CAN2/3、RGMII、CCAP、
  UART7/14、I2S1 等 D1 味的功能）。H0 規格是 2×CAN FD、RMII（非 RGMII）、無 CCAP，
  這些多出來的 alt 很可能是 vendor 從 D1 表複製未清乾淨；alt_functions.toml 照
  pinctrl 原表收錄，但這批功能在 H0 上是否真的存在未經 TRM 證實，使用前須查證。
  本板選用的功能都不在這批可疑清單內。
- PB15 datasheet Rev1.01/1.06 都寫 UART4_RXD（與 PB14 重複），pinctrl 表為
  UART4_TXD，依 pinctrl 為準，疑 datasheet typo。

## 衝突與判讀（重要）

- PG11–PG15：本板是 I2S0（到 NAU88C22 codec）；JTAG 路徑 R368–R372 是 optional
  debug resistor（UM/README 明說不預設有裝），與 D1 板 PG11–PG15 直接接 JTAG 不同。
- PD6/PD7 不是 I2C0：本板 I2C0 在 PM8/PM9（到 codec U21）。PD6 只到 CON35 header，
  PD7 DTS assign EPWM0_CH1。Datasheet「PD6/PD7 預設 I2C0 給 PMIC」的註記不適用本板
  （離散電源、無 PMIC）。
- PA15 net 是 LCM_BLEN_R（LCD 背光 enable，GPIO），但 datasheet 註明此腳預設為
  PMIC_nIRQ 輸入；firmware 是否衝突未驗證。
- PC0–PC5：DTS 命名 eMMC0_*，本板是 SD0 microSD（CON34），signal 寫 SD0_*，mfp 相同。
  PC6=SD0_nCD、PC7=SD0_WP（UM 表 + tracing 確認）。
- PK12 net INT2，tracing 到 TOUCH_INT；signal 保留 INT2（mfp 為 INT2 的值）。
- 21 支只接到 CON35 GPIO header（PL14/PL15、PD6、PM3、PN0/PN1/PN4/PN5、PE10–PE13、
  PF2–PF9、PB8 等），無固定板級功能，signal=pin 名、mfp=0、confidence medium。
- KEY0/1/2（PK10/PK11/PM2）、LED0/1/2（PN6/PN7/PN10）、AUDIO_JKEN/JKDET（PM6/PM7）、
  SD_NRST（PK9）、SD_LP（PN11）、SD0_PWR_CTRL（PM10）、LCM_CS/RST（PF0/PF1）皆為 GPIO，
  由 net 名 + 連接元件確認。PM11 LCM_PWM 以 EPWM1_CH3 產生（UM LCM 表 LCM_PWM=PM11）。

## 未驗證範圍

- 57 支功能來自 vendor DTS（confidence medium），未逐支實板確認。
- alt 表中 datasheet 未列的功能（見上）未經 H0 TRM 證實；本次未取得 MA35H0 TRM。
- NC/option resistor fitted 狀態依 ibom BOM 判讀，未實板確認。
- 未上板、未量測、未跑 firmware。
