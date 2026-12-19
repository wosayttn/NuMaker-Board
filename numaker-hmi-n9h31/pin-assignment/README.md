# NuMaker-HMI-N9H31 pin assignment

來源：`NUMAKER-HMI-N9H31_V11.pdf`（Rev 1.1，12 頁）
主控：N9H31K51IFC，LQFP128（sheet 4）；板級功能對照 sheet 2 GPIO List。

## 檔案

```
board_pins.toml          128 支 physical pin 全部落表（single source of truth）
alt_functions.toml       晶片層級 alt function 表（89 支 bonded 腳，TRM pp.70-106）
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

## MFP 值依據

N9H31 沒有 Cortex-M 那種 `SYS_GPA_MFPL_PA0MFP_xxx` macro，MFP 是
`REG_SYS_GPx_MFPL/MFPH` 每支腳一個 nibble，值依功能群組：
`0x0=GPIO 0x1=RMII 0x2=LCD 0x6=SD0 0x7=USB 0x8=I2C/I2S 0x9=UART
0xB=SPI 0xC=CAN 0xD=PWM`。例外：**PE12/13 的 UART3 是 0xA**
（同腳 0x9 是 UR8_RTS/CTS），不是 0x9。

每個值都與 OpenNuvoton/N9H31_NonOS BSP 範例交叉核對過：
UART0 PE0/1=0x99（sys_uart.c）、UART1 PI5-8=0x9（UART sample）、
RMII PF0-9=0x1（LwIP eth0）、SD0 PD=0x6（SD_FATFS）、
SPI0 PB6-9=0xB（SPI_FLASH）、I2C0 PG0/1=0x88（I2C_EEPROM）、
I2S PG10-14=0x8（I2S_NAU8822）、CAN0 PI3/4=0xC（CAN sample）、
PWM PH2/PH3=0xD（pwm.c PWM2_GPH2 / PWM3_GPH3）、
LCD PA/PD/PG=0x2（LCD sample）、USB0_VBUSVLD PH0=0x7（usbd.c）。

## 解析時抓到的衝突點（重要）

- **PD7**：symbol alt function 是 SD0PWR，BSP SD 範例把 PD0-7 全設 0x6；
  但這塊板 PD7 是 LCD_CS（GPIO），產生碼只設 PD0-6=0x6 並把 PD7 清成 GPIO。
- **PF10**：symbol 是 USBPWREn/WDT_nRst，板上是 LED2（GPIO），保持 MFP 0。
- **PI5-8**：symbol 名稱列 SD1CMD/CLK/D0/D1，GPIO List 是 RS232_1/RS485_1，
  MFP 0x9 選 UART1（與 BSP UART sample 一致）。
- **PE12/13**：symbol 列 UR8RTS/UR3Tx、UR8CTS/UR3Rx，板上用 UART3；
  TRM 定義這兩支 1001=UR8_RTS/CTS、**1010=UR3_TXD/RXD**，MFP 必須設 0xA
  （初版誤設 0x9，2026-12-19 對 TRM 時修正；nk-n9h30 同腳 UART3=0x9 是
  N9H30 的編碼，不能套到 N9H31）。
- **PB10/11**：symbol 列 UR10Tx/Rx 與 SPI0D2/D3，板上是 SPI flash quad DATA2/3；
  PB12/13 才是 UART10。
- **PA0-9**：同時是 PwrOnSet0-9 開機 strap，reset 時被取樣，之後切 LCD_DATA。
- **PH2 LCD_PWM / PH3 Buzzer**：以 PWM2/PWM3（MFP 0xD）產生；
  若想用 GPIO toggling，把 TOML 的 mfp 改 0、group 改 gpio 重新產生即可
  （N9H31 ST70 LCD 範例就是把 PH2 當 GPIO）。
- **PI1 LCD_INT / PH1 KEY2**：以 GPIO input 產生；alt 是 Int6/Int1，
  要用 EINT 把 mfp 改 0xF。
- PJ0-4 JTAG、ADC4-7 觸控、USB DP/DM/ID、晶振、電源腳沒有 MFP，不產生寫入。
- 未 bond out 的腳（PB0-5、PC、PE2-11/14/15、PF11-15、PG2-5/15、PH4-15、
  PI0/2）不在 LQFP128 封裝上，TOML 只列實際 128 支。

## 驗證

- 產生器驗證：128 支 physical pin 無重複、84 支 MFP 腳 port/bit 與腳名一致。
- `nu_pin_init.c` 以 stub board.h 做 gcc -fsyntax-only -Wall -Wextra 通過。
- 2026-12-19 已對 N9H31 TRM Rev 1.00 的 SYS_GPx_MFPL/MFPH 暫存器說明
  （pp.70-106）逐支核對全部 84 支 MFP 腳：82 支與初版一致，PE12/13
  UART3 由 0x9 修正為 0xA。PD7 在 TRM 只有 GPIO（無 SD0PWR），
  LCD_CS 用 GPIO 與 TRM 一致。
- 未上板驗證。
