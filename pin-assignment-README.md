# NuMaker-Board 非 Cortex-M 板子腳位表

來源 repo：wosayttn/NuMaker-Board main 61a717d（2026-12-19 本地處理、未執行 repo 腳本；2026-12-20 commit 21f70d1）。
範圍：非 Cortex-M 11 片（Lin 2026-12-19 定），Cortex-M 10 片未做。每片含 board_pins.toml（板級 assignment）、alt_functions.toml（晶片層級 alt function + 本板選用標記）、README.md（來源/衝突/未驗證範圍）、generated/（md/csv，ARM9 板另含 gen_pins.py + nu_pin_init.c）。

| 板 | 主控 | 封裝 | 總腳 | alt 表腳 |
|---|---|---|---|---|
| numaker-hmi-ma35d1 | MA35D16A887C | BGA312 (SOM+base) | 312 | 208 |
| numaker-hmi-ma35h0 | MA35H04F764C | LQFP-EP216 | 217 | 154 |
| numaker-hmi-n9h20 | N9H20K51N | LQFP128 | 132* | 70 |
| numaker-hmi-n9h26 | N9H26K61N | LQFP128 | 128 | 81 |
| numaker-hmi-n9h30 | N9H30F61IEC | LQFP216 | 216 | 146 |
| numaker-hmi-n9h31 | N9H31K51IFC | LQFP128 | 128 | 89 |
| numaker-iot-ma35d03f80 | MA35D03F864C | LQFP-EP216 | 217 | 154 |
| numaker-iot-ma35d05ki1 | MA35D05KI67C | LQFP-EP128 | 129 | 73 |
| numaker-iot-ma35d16fj87c | MA35D16FJ87C | LQFP-EP216 | 217 | 154 |
| numaker-iot-nuc980g1 | NUC980DK63YC | LQFP128 | 128 | 92 |
| numaker-iot-nuc980g2 | NUC980DK71YC | LQFP128 | 128 | 92 |

*n9h20 含 4 筆 footprint marker NC。

## 驗證範圍（共通）
- 每片 assert：板選 mfp 為該腳合法 alt 值；TOML 可解析；ARM9 板 nu_pin_init.c gcc syntax check 過。
- MFP 來源：N9H30/N9H31/NUC980 對 TRM 逐支；N9H20 由 BSP driver 解碼（無 TRM）；N9H26 TRM 公開鏡像；MA35 由 BSP pinctrl/pinfunc（TRM 不列 nibble 編碼）。
- 全部未上板、未量測；medium/low 判定逐支在 TOML notes 與各板 README。
- 重要：N9H30 PE12/13 UART3 依 TRM Rev1.02 為 0xA（nk-n9h30 現行 0x9 選到 UR8_RTS/CTS），待上板定案。
