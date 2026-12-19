# NuMaker-HMI-N9H20 pin assignment

來源：UM `en-us--UM_NuMaker-HMI-N9H20_User_Manual_EN_Rev1.01.pdf`（Rev 1.01，42 頁，
含電路圖 pp.31-38）、repo `build-data/hardware-facts.json`（U1 net 追蹤）、
N9H20 datasheet Rev 1.29 LQFP128 pin list（pp.16-23，nuvoton.com 官方下載）、
OpenNuvoton/N9H20_emWin_NonOS BSP driver 原始碼（唯讀抓取文字，未執行）。
主控：**N9H20K51N**（U1），LQFP128，DDR2 32MB MCP（UM p.5）。

## 檔案

```
board_pins.toml          132 筆（128 支 LQFP pin + 4 個 footprint 角落 marker pad）
alt_functions.toml       晶片層級 alt function 表（70 支 bonded GP 腳）
gen_pins.py              Python 產生器（由 N9H31 版改版，見下）
generated/
  nu_pin_init.c          REG_GPxFUN MFP 設定
  board_pins.h           signal -> pin / MFP define
  board_pins.md / .csv   腳位表
  alt_functions.md/.csv  alt function 表（粗體/board_selected = 本板選用）
```

重新產生：

```
python3 gen_pins.py board_pins.toml --format all
```

## 與 N9H31 的關鍵差異（gen_pins.py 改版點）

N9H20 的 MFP **不是** N9H31 的 `REG_SYS_GPx_MFPL/MFPH` 4-bit nibble，
而是 `REG_GPAFUN`..`REG_GPEFUN`（GCR+0x80..0x90，`N9H20_reg.h`），
每支腳一個 **2-bit** 欄位（`MF_GPxN` = bits [2N+1:2N]），值 0-3、0=GPIO。
腳名是 `GPB2` 形式（不是 `PB2`）。gen_pins.py 已改：暫存器命名、
shift=bit*2、mask 0x3、mfp 驗證 0-3、腳名驗證 `GP{port}{bit}`，
並新增 alt_functions.md/.csv 產生與 board/alt cross-check
（每個 board 選用 mfp 必須是該腳 alt 表的合法值）。

## 腳位統計

- 總筆數 132：LQFP128 實體腳 128 + pad 129-132（ibom 顯示為 footprint
  角落 marker，位置重複、無 net，不是晶片腳）。
- GP（MFP）腳 70 支：GPA 10（0-7,10,11）、GPB 16、GPC 16、GPD 16、GPE 12。
  其中 64 支 board 選用功能 MFP 值已驗證並產生寫入；6 支值未驗證
  （GPA5、GPD0-4）不產生寫入，見下。
- group 統計：vpost(LCD) 28、nand 16（含 ND0-7 專用腳）、gpio 9、
  sdh(SD0) 6、i2s 5、spi 5（含 GPA5 未驗證）、jtag 5、i2c 2、uart 2；
  其餘 54 筆為電源/地/晶振/USB/ADC/DAC/RTC/NC 等無 MFP 腳。

## MFP 值依據（逐項證據，皆 BSP driver 原始碼）

- GPIO=0：`libgpio.c` gpio_configure 清除 2-bit 欄位。
- UART0 GPA10/11=3：`wb_uart.c` `REG_GPAFUN |= MF_GPA11|MF_GPA10`；
  高速 UART HUR_TXD/RXD GPD1/2=1：同檔 `(0x5<<2)`。
- SD0 GPE2-7=2：`sdGlue.c` `0x0000aaa0`；SD1 GPB0-5=2：同檔 `0x00000AAA`；
  SD2 GPE8/9、GPD5-8=1：同檔 `0x00050000`/`0x00015400`；
  SD_CD GPA1=3：同檔 `MF_GPA1`（本板未用，見衝突點）。
- NAND GPD5-8、GPE8-11=3：`nandDrv.c` CS0/CS1 兩組常數
  （`0x0003CC00`/`0x00F30000`、`0x0003F000`/`0x00FC0000`）逐腳解碼；
  NAND WP GPA7=GPIO：同檔清 MF_GPA7。
- SPI0 GPD12-15=3：`spi.c`/`spiflash.c` `0xFF000000`；
  SPI1 GPB9-12=1：`spi.c` `0x01540000`。
- I2C GPB13/14=3：`i2c.c` `MF_GPB13|MF_GPB14`。
- I2S GPB2-6=1：`I2S.c` `0x1550`（另需 REG_MISFUN bit0=0 選 I2S 而非 SPU，
  不在本表範圍）。
- LCD：GPC0-15=3、GPE0/1=3、GPD9-11=3、GPB15(LPCLK)=3、GPB7-12=2：
  `N9H20_VPOST_Driver.c` 各常數（`0xFFFFFFFF`、`0xF`、`0x00FC0000`、
  `0xC0000000`、`0x02AA8000`）逐腳解碼。注意 GPB7-12 是 2 不是 3。
- PWM0-3 GPD0-3=2：`PWM.c` `(0x2 << (timer*2))`。
- 背光 GPA6=GPIO：`N9H20_VPOST_FW043TFT_480x272.c` BacklightControl。

產生出的 `nu_pin_init.c` 常數與 BSP 原始常數逐一吻合
（SD0 `0xaaa0`、I2S `0x1550`、LCD GPB `0x02aa8000`、SPI0 `0xff000000`）。

## 未驗證值（不猜測）

以下 alt 功能在 datasheet/UM 有列名，但 BSP driver 沒有設定範例、
手邊也沒有 N9H20 TRM（官網搜尋只找到 datasheet），2-bit 值未驗證：
JTAG（TCK/TMS/TDI/TDO/TRSTN）、SPI0_CS1N（GPA5/GPD4）、SPI1_CS1N
（GPA6/GPA10/GPD0）、HUR_CTS/RTS（GPD3/4）、UHL_DP1/DM1（GPB0/1、GPA3/4）、
KPI_SO0-5（GPA2-7）、KPI_SI0-7（GPC8-15）、CMOS sensor（GPB0-12、GPC8-15、
GPE0/1）、MPU LCD（LRS/LRD/LEN/LWR/LCS/LMVSYNC/LFMARK）。
alt_functions.toml 以 `alt_unknown` 欄位列出這些功能（schema 擴充），
不給值。board 選用功能本身值未驗證的 6 支：**GPA5**（SPI0_CS1N，low）、
**GPD0-4**（JTAG，medium；BSP 從不寫這幾支，推測靠 reset 預設，
但未查證）——board_pins.toml 不給 mfp，產生碼不碰它們。

## 解析時抓到的衝突點（重要）

- **SD 控制器命名**：UM MPU symbol（p.31）把 GPD5-8/GPE8/9 標成 SD1，
  但 datasheet 與 BSP `sdGlue.c` 明確是 **SD2**（值 1）；GPB0-5 才是 SD1
  （值 2）。Table 2-13 的 SD2 標法正確。CON7 第二張 SD 卡槽經 S4-S10
  切換：接 NAND 腳走 SD2、接 GPB 腳走 SD1，兩者都與 NAND/I2S/CMOS 衝突，
  本表 board 選用以 NAND+I2S 為主，SD1/SD2 列為 alt。
- **GPA1 SD_CD vs 背光**：晶片 alt 是 SD_CD_N=3，BSP 也這樣設；但本板
  CON8 卡偵測接 GPA0（GPIO），GPA1 接 CON1.3 背光控制。照 BSP 設 GPA1=3
  會弄壞背光，本表 GPA1 保持 GPIO。
- **背光三處說法**：UM 主板表 GPA1=背光控制、子板表 GPD0=背光 dim、
  BSP FW043 用 GPA6 GPIO 背光（CON1.4，子板表標 NC）。三支都保留
  GPIO 並標 medium，實際用哪支待實板確認。
- **GPD0 雙用**：JTAG TCK（CON11.9）與 CON1.37（子板背光 dim）同腳；
  GPD3 TDO 與 S14 HP_DET、GPE0 LCD_DATA16 與 S14 HP_DET 互斥切換；
  S15 切換 GPE1/GPD4 的用途未完全追清（net 連到 U8 喇叭放大器）。
- **CON 命名混亂**：UM Table 2-8 標 CON1 實為 10-pin SPI 擴充（PCB CON2），
  Table 2-11 CON1 是 64-pin LCD 排線，Table 2-12 CON2 是子板 LCD 座。
  本表以 PCB ref（hardware-facts）為準。
- **X2 晶振**：datasheet 12MHz、UM 照片 12MHz，但 retained part type
  含 27M 且無 Value，實際頻率未確認（pin 16/17 medium）。
- **AIN2-4**（pin 62-64）：hardware-facts 中 net 只連 U1，板上用途未確認。
- **GPA2/3/4/7 按鍵**：UM p.33 K1-K6 矩陣與 config strap 交纏，
  row/col 對應未逐支追清，以 GPIO 產生、標 medium。
  ND0-7 與 GPC4/5 同時是 power-on strap CFG[7:0]/CFG[9:8]。
- UM p.11 JP4 表把 codec 誤植為 U1/NAU8822A（實際 U10），
  README 已註記；codec 型號 NAU8822（UM p.38）。

## 驗證

- 產生器驗證：132 筆 physical pin 無重複、70 支 GP 腳無重複、
  port/bit 與腳名一致、mfp 0-3。
- Cross-check：64 支 board 選用 mfp 全部是 alt 表合法值（gen_pins.py
  內建檢查，通過）。
- `nu_pin_init.c` 以 stub board.h 做 gcc -fsyntax-only -Wall -Wextra 通過；
  產生常數與 BSP driver 原始常數對照一致（見上）。
- **未上板驗證**；未驗證值清單見上，JTAG/SPI_CS1 等功能要用到前
  需先查 N9H20 TRM 的 REG_GPxFUN 定義。
