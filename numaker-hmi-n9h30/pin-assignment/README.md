# NuMaker-HMI-N9H30 pin assignment

來源：`UM_NuMaker-emWin-N9H30_User_Manual_EN_Rev2.12.pdf`（Rev 2.12，36 頁，
GPIO List 電路圖 p.23、N9H30F61IEC 電路圖 p.25、連接器表 pp.6-15）、
`build-data/hardware-facts.json`（U5，LQFP-216，216 pads，net 名多為 pin 名）。
主控：N9H30F61IEC，LQFP216（U5；64MB DDR MCP）。板名 NuMaker-emWin-N9H30 /
NK-N9H30 V2.1。

## 檔案

```
board_pins.toml          216 支 physical pin 全部落表（single source of truth）
alt_functions.toml       晶片層級 alt function 表（146 支 bonded 腳，TRM pp.84-121）
gen_pins.py              Python 產生器（標準函式庫，Python 3.11+）
generated/
  nu_pin_init.c          Nuvoton MFP 設定，RT-Thread nk-n9h30 nu_pin_init.c 風格
  board_pins.h           signal -> pin / MFP define
  board_pins.md / .csv   腳位表
  alt_functions.md/.csv  alt function 表（粗體/board_selected = 本板選用）
```

重新產生：

```
python3 gen_pins.py board_pins.toml --format all
```

（`generated/alt_functions.md/.csv` 由 alt_functions.toml 產生，不在 gen_pins.py
的 --format all 內。）

## 數量

- Physical pin：216 支全落表。
- MFP 腳：141 支（PA16 + PB16 + PC15 + PD16 + PE16 + PF15 + PG15 + PH16 + PI16）。
  PF15、PG15 在 TRM 有定義但 LQFP216 未 bond out，不列入；PC 只有 PC0-14。
- alt_functions.toml：146 支 = 141 支 MFP 腳 + PJ0-4（JTAG，MFP 0xF 由 S4 strap
  決定、不產生 firmware 寫入，比照 N9H31 格式）。
- group 計數：vpost 28、uart 28、emac 20、fmi 15、gpio 13、vcap 10、sdh 7、
  spi 6、i2s 5、i2c 4、pwm 2、can 2、usbd 1（合計 141）。

## MFP 值依據

N9H30 與 N9H31/nk-n9h30 相同，MFP 是 `REG_SYS_GPx_MFPL/MFPH` 每支腳一個
nibble，gen_pins.py 只在 GROUP_ORDER 加了 `fmi`（NAND）與 `vcap`（CMOS
sensor），暫存器命名不需改。

每個 nibble 都逐支取自 N9H30 TRM Rev1.02（2018-08-15）的
SYS_GPx_MFPL/MFPH 說明（pp.84-121），程式解析後再與板級選用交叉檢查：
141 支板級 mfp 全部是該腳 alt 表中的合法值（mfp=0 的 GPIO 除外，本來就合法）。
功能群組值大致為 `0x1=RMII 0x2=LCD 0x3=VCAP 0x5=NAND 0x6=SD/eMMC
0x7=USB 0x8=I2C/I2S 0x9=UART 0xB=SPI 0xC=CAN 0xD=PWM`，但逐支以 TRM 為準，
沒有用群組推測（例如 PI5 的 SD1_CMD 是 0x4、PE12/13 的 UART3 是 0xA）。

板級功能對照 UM GPIO List（p.23）+ 連接器表 + hardware-facts.json net
tracing（U7/U8 SPI flash、U9 NAND、U14/U16 RMII PHY、CON3 SD、CON7 擴充、
K1-K6 key matrix、SW4/S2-S9 strap 等），並與 Lin 的 RT-Thread nk-n9h30
`nu_pin_init.c` 對照：UART0/1/2/4/5/7/8/10、EMAC0/1、SDH0、QSPI0、I2C0/1、
PWM0/1（PB2 LCD_PWM、PB3 Buzzer）、I2S、CAN0、VPOST、USB0_VBUSVLD 的
nibble 全部一致。差異有三處，都是刻意的：

- nk-n9h30 的 NAND 是依 PWRON bit 在 PI/PC 之間二選一；本板 NAND 在 PC0-14、
  PI 給 VCAP/CAN/UART7，所以這裡 PC 無條件設 0x5，並另外產生 vcap/can。
- nk-n9h30 的 PD8-15 LCD_DATA16-23 只在 32bpp 時設；本板是 24-bit RGB888，
  無條件設 0x2。
- PE12/13 UART3：見下方衝突點。

## 解析時抓到的衝突點（重要）

- **PE12/13 UART3（未解，confidence=medium）**：TRM Rev1.02 的
  SYS_GPE_MFPH 明寫 PE12 `1001=UR8_RTS, 1010=UR3_TXD`、PE13
  `1001=UR8_CTS, 1010=UR3_RXD`，即 UART3 是 **0xA**，與 N9H31 相同；
  但 nk-n9h30 `nu_pin_init.c` 對 PE12/13 寫的是 0x9（`0x00990000`），
  若 TRM 正確，那實際選到的是 UART8 的 RTS/CTS 而非 UART3。本表採 TRM 的
  0xA，產生的 nu_pin_init.c 因此與 nk-n9h30 在這兩支不同。哪邊對需要實板
  量測或更新版 TRM/BSP 佐證，本次沒有。
- **PG11/12/13 雙用途（SW6/SW7/SW8，confidence=medium）**：2-3 短路 =
  I2S（PG11 DO、PG12 DI、PG13 BCLK，MFP 0x8，接 NAU88C22 U10）；
  1-2 短路 = RS-485_6（UART6 TX/RX/ENB=RTS，MFP 0x9，接 MAX3485 U11 /
  CON5）。本表選 I2S，RS-485 選項寫在 notes。UM p.13 的 RS-485 表把 ENB
  也寫成 GPG12（與 RX 重複），依 GPIO List 與電路圖 p.28 應為 PG13。
- **PI3/PI4 雙用途（SW9/SW10，confidence=medium）**：1-2 = CAN0
  （PI3 RXD、PI4 TXD，MFP 0xC，接 SN65HVD230 U13 / CON11）；
  2-3 = CMOS sensor（PI3 S_CLK=VCAP_CLKO、PI4 S_PCLK=VCAP_PCLK，
  MFP 0x3）。本表選 CAN0（與 nk-n9h30 一致），其餘 PI5/6/8-15 選 VCAP。
  要用 CMOS sensor 需把 PI3/4 改 0x3 並把 SW9/SW10 切到 2-3。
- **PI0 VCAP_PWDN / PI7 VCAP_nRST（confidence=medium）**：TRM 中 PI0 的
  alt 只有 0xE=EBI_DATA0、PI7 的 0x3 是 VCAP_FIELD，都沒有 PWDN/nRST
  功能，所以這兩支以 GPIO（mfp=0）產生，方向推測為 output。
- **PH3 LCD_BLEN（confidence=medium）**：以 GPIO output 產生；alt 0xD=
  PWM3 理論上可做背光調光，nk-n9h30 沒有設定 PH3，無法確認原廠用法。
- **PD7 LCD_CS**：TRM 中 PD7 只有 GPIO（無 SD0PWR），與 N9H31 相同；
  SD0 只設 PD0-6=0x6。
- **PF10 KEY_Row0 / PE14 KEY_Row2 / PE15 KEY_Row1**：GPIO，alt 分別是
  USBH_PPWR / USBH_PPWR1 / USBH_PPWR0（0x7），本板不用 USB host 電源控制。
- **PA0-9**：同時是 PwrOnSet0-9 開機 strap（PA0/PA1 = SW4.1/SW4.2 選
  SPI/NAND/eMMC/USB 開機，PA2-9 = S2-S9 設定），reset 時取樣，之後切
  LCD_DATA0-9。
- **PB3**：PCB net 名是 BEEPER，pin 是 PB3，PWM1（0xD）驅動 BZ1。
- **ADC1/ADC2**：GPIO List 功能欄空白，查無板級用途，signal 就寫 ADC1/ADC2
  （confidence=medium）。
- **pin 65 VREF、67 SYS_PWREN、68 SYS_nWAKEUP、209 USB1_REXT、
  215 USB0_REXT（confidence=medium）**：名稱來自 N9H30 datasheet
  Rev1.43 pin list；hardware-facts.json 中這些 net 是自動命名或空白
  （串聯電阻不在 facts 內），板上實際連接未逐一核實。
- UM p.12 把 UART0_TXD 寫成 J4.2，PCB/電路圖是 J3.2（J4 是喇叭輸出），
  本表用 J3.2。

## 驗證

- 產生器驗證：216 支 physical pin 無重複、141 支 MFP 腳 port/bit 與腳名一致。
- 獨立交叉檢查（解析兩份 TOML）：board mfp 與 alt_functions 的
  board_mfp/board_signal/physical_pin 逐支一致；mfp≠0 者全部是該腳 alt 表
  的合法 nibble；alt 表 146 支無重複。
- `nu_pin_init.c` 以 stub board.h 做 gcc -fsyntax-only -Wall -Wextra 通過。
- 未上板驗證。PE12/13 的 0xA vs 0x9、PG11-13 / PI3-4 的雙用途預設選項、
  PI0/PI7/PH3 的 GPIO 推測都沒有實板證據。
- OpenNuvoton N9H30_emWin_NonOS BSP 本次未實際用來交叉核對（clone 後
  執行風險檢查阻擋後續處理，未讀取其內容）；MFP 依據只有 TRM Rev1.02 +
  datasheet Rev1.43 pin list + nk-n9h30 nu_pin_init.c。
