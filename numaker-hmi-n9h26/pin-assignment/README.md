# NuMaker-HMI-N9H26 pin assignment

主控：**N9H26K61N**，LQFP128 MCP（stacked DDR 64 MB），板上編號 U9。
UM Rev1.00 p.5 明載此料號；保留 PCB 為 V3.1（repo README），與 UM 表格有多處不一致，
本表以 **PCB net 為準、UM 功能表為輔**。

## 來源

- 板級功能：`UM_NuMaker-HMI-N9H26_User_Manual_EN_Rev1.00.pdf`
  Table 2-11 Pin Assignment（pp.15-19）、connector 表（pp.10-14）、
  電路圖（pp.23-29，Audio/CPU/Debug/LCM/Memory/Power/USB）。
- Physical pin / net / 連接元件：repo `build-data/hardware-facts.json`
  （U9 LQFP128，128 支；被動元件不在此檔內，經電阻連接的 net 只到 U9 為止，
  表中以「via R」註明）。
- MFP nibble 值與 alt function：**N9H26 TRM Rev V1.01（2018-09-10）**
  GPxFUN0/1 暫存器說明 pp.76-93（GPA-GPE）、pp.123-126（GPG），
  pin description pp.22-32。TRM 由公開鏡像下載（whycan.com），非 nuvoton.com 直連；
  內容為 Nuvoton 官方 TRM（1050 頁）。未使用 BSP 原碼交叉核對
  （OpenNuvoton/N9H26_emWin_NonOS clone 觸發執行風險檢查，未展開其內容）。

## 檔案

```
board_pins.toml          128 支 physical pin 全部落表（single source of truth）
alt_functions.toml       晶片層級 alt function 表（81 支 bonded MFP 腳，TRM GPxFUN）
gen_pins.py              Python 產生器（標準函式庫，Python 3.11+，已適配 N9H26）
generated/
  nu_pin_init.c          GPxFUN0/1 MFP 設定（outpw/inpw 風格）
  board_pins.h           signal -> pin / MFP define
  board_pins.md / .csv   腳位表
  alt_functions.md/.csv  alt function 表（粗體 = 本板選用）
```

重新產生：`python3 gen_pins.py board_pins.toml --format all`
（同目錄有 alt_functions.toml 時一併產生 alt 表。）

## 統計

- Physical pin：128；MFP 腳：81；dedicated/電源/類比（無 MFP 欄位）：47。
- Group：vpost 28、gpio 18、spi 10、sdh 7、adc 7、jtag 5、i2c 2、uart 2、usbh 2。
- MFP 值分佈：0x2 ×49、0x0 ×22、0x3 ×7、0x4 ×2、0x1 ×1。
- Confidence：high 108、medium 19、low 1（清單見下）。

## MFP 機制（與 N9H31 不同，重要）

N9H26 **沒有** `REG_SYS_GPx_MFPL/MFPH`。暫存器是
`GPAFUN0/1 … GPGFUN0/1`（GCR_BA=0xB000_0000，offset 0x80-0xEC），
FUN0 管 bit 0-7、FUN1 管 bit 8-15，每支腳一個 nibble。
`gen_pins.py` 已改為產生 `REG_GPxFUN0/1`；BSP 的 macro 前綴未驗證，
`board.h` 須自行定義這些 macro（或對應 BSP 名稱）。

MFP 值是**逐支腳定義、不是功能群組編碼**，不可套 N9H31 的值，也不可跨腳推論：

- UART0（GPA10/11）= **0x3**；SD0（GPE2-7）/ LCD / SPI0 / SPI1 / I2C = 0x2；
  JTAG（GPD0-4）= 0x3（GPDFUN0 reset 值 0x00033333 預設就是 JTAG）。
- SPI0 quad D2/D3（GPE8/9）= **0x4**（0x2/0x3 是 NCS0/NCS1，0x1 是 USB_PWEN）。
- **GPA12-15 的 GPIO 是 0x2**，0x0/0x1/0x3 是 ND4-7；**GPE12 沒有 GPIO**，
  0x0/0x2/0x3 都是 ND3。本板 JP2 擴充腳 GPA12-15 以 0x2 產生。
- SD_CD（GPA1）= 0x2，不是 GPIO；PA_EN（GPA0）/ LCD_CS（GPA3）是 GPIO 0x0。
- 觸控/ADC（GPG7-9、12-15）類比功能靠 ShrPin_TOUCH / ShrPin_AUDIO 的
  analog-enable bit（reset 預設為類比），MFP 保持 0x0。
- SPI1（GPG2-5）與 TVDAC 共用 pad：**ShrPin_TVDAC SMTVDAC_AEN reset 為 1（類比）**，
  用 SPI1 前必須清掉；`nu_pin_init.c` 只寫 GPxFUN，不寫 ShrPin_*，需 BSP/驅動處理。

## 解析時抓到的衝突點（UM vs 保留 PCB V3.1，PCB 為準）

- **CON5 腳位**：UM Table 2-4 是舊版 GPIO 排列；PCB CON5 是 LCM 排列
  （LVDATA0-23、LVDE/VSYNC/HSYNC/PCLK、觸控、TCK、GPG8、ISCLK/ISDATA、GPG9）。
  例：GPB0 在 PCB 是 CON5.4（UM 說 CON5.64、CON5.4=NC）；
  ISCLK/ISDATA 在 PCB 是 CON5.49/50（UM 說 54/53）；
  GPG8/GPG9 在 PCB 是 CON5.38/51（UM 說 TP8 / PAD1，PCB 無 TP7/TP8）。
  CON5.35/36 PCB 無 net（UM 說 DVDD18），CON5.63/64 PCB 是 VDD50（UM 說 GPB1/GPB0）。
- **JP2**：PCB JP2.1/3/5/7 = GPA12/13/14/15；UM JP2 表 pin1=NC、pin7=GPA14，
  Table 2-11 把 ND3（pin110）寫在 JP2.1。pin110 在 PCB 無 net，confidence=low。
- **USB host 電源**：J1.3 接 pin116 GPD5（net NBUSY0），UM 文字寫 GPD6/pin115。
  且晶片 USB_PWEN 功能在 GPE9（MFP 0x1），不在 GPD5；本板以 GPD5 GPIO（0x0）控制。
  pin115 GPD6（net NBUSY1）依 UM Table 2-11 判為 OV_FLAG（MFP 0x1），confidence=medium。
- **GPD0/TCK**：同時接 CON7 JTAG 與 CON5.37（LCD 背光 PWM 腳）。
  PWM0 是此腳 MFP 0x2，選了就失去 JTAG TCK；本表預設 JTAG 0x3，confidence=medium。
- **SPI0 quad**：GPE8/9 的 PCB net 名是 NCS0/NCS1，flash IO2/IO3 是另一組 net
  （中間應有串聯元件，不在 hardware-facts 內）；依 UM Table 2-11 判為 SPI0_D2/D3
  （MFP 0x4），confidence=medium。
- **CHIPCFG strap**：ND0-7（pin107-114）與 LVDATA5-8（pin58-61，CHIPCFG8-11）
  開機時被取樣；JP1 短路=USB recovery、開路=SD→SPI→USB。ND1/ND2（pin108/109）
  PCB 無 net，UM 說 pull-low，confidence=medium。
- 電源腳 pin31/43/89/99/103 的 PCB net 是未命名 net（N…），
  依 UM Table 2-11 判為 DVDD33/AVDD33，confidence=medium。
- CON2 是 Micro-AB footprint（UM 寫 Mini USB）；CON4 SD 表 UM 有誤植
  （pin7/8/9 重複），以 PCB net 為準。

## Medium / low 清單（20 支）

medium：pin9 UD_CDET、23 GPB0、31 UD_VDD33、39 GPG9、40 GPG8、43 UH_VDD33、
47 GPB13、48 GPB14、81 GPD0、89 VDD33(TVDAC)、99 ADAC_AVDD33、
103 ADAC_HPVDD33、108 ND1、109 ND2、114 GPA15、115 GPD6、116 GPD5、
121 GPE9、122 GPE8。
low：pin110 GPE12/ND3。

## 驗證

- 產生器驗證：128 支 physical pin 無重複、81 支 MFP 腳 port/bit 與腳名（GPx）一致。
- 交叉檢查（獨立 script 讀兩份 TOML）：81 支 board 選用 MFP 全部是該腳
  alt 表中的合法值（0x0=GPIO 的例外 GPA12-15/GPE12 已逐支確認未誤選），
  alt 表 physical_pin/board_signal/board_mfp 與 board_pins.toml 完全一致。
- `nu_pin_init.c` 以 stub board.h（REG_GPxFUNx = TRM 位址）做
  `gcc -fsyntax-only -Wall -Wextra` 通過。
- **未上板驗證**；未驗證 BSP macro 名稱、ShrPin_* 設定、GPIO 方向/pull 設定
  （nu_pin_init 只設 MFP，不設 GPIO mode）。
