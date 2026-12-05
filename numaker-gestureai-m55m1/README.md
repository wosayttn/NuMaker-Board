# NuMaker-GestureAI-M55M1

## 離線入口

- [互動開機與 USB 更新指南](../openbmc-gh-pages/cortex-m55/numaker-gestureai-m55m1/index.html)
- [互動 BOM／PCB](../openbmc-gh-pages/cortex-m55/numaker-gestureai-m55m1/bom.html)

分類為 Cortex-M55，主控 M55M1R2LJAE，主板 V1.0。指南和 BOM 都是完整離線 HTML，僅保留於公開目錄；沒有板級 HTML 副本、遠端圖示或執行時 PDF／JSON 依賴。部署檔案已備妥，尚未遠端發布。

## 文件與來源

設定直接依據 [User Manual Rev1.00](en-us--UM_NuMaker-GestureAI-M55M1_EN_Rev1.00.pdf)，日期 2026-01-16，共 27 頁，SHA256 為 `39ac20305f67f9114db00a5ff82bfd9df83eb651869121e284d321c3964000fd`。不需要也未產生 POWER_ON_SETTING.txt。

原始來源為 schematics/NK-GestureAI-M55M1。完整硬體 ZIP、ASC、原 BOM、座標表、電路圖與內層 Gerber ZIP 均原樣保留；解出的最小轉換輸入不能取代完整 PCB／DSN／製造資料，完整設計請回查所保留原始包。[來源雜湊清單](build-data/source-copy.json)記錄 11 個檔案，外層及 Gerber ZIP 的成員路徑與 CRC 均已檢查。

- [完整原始硬體包](source/en-us--NuMaker-GestureAI-M55M1.zip)
- [原始 PADS ASC](source/NuGestureAI-M55M1_V10-0115.asc)
- [原始 BOM](source/NuMaker-GestureAI-M55M1_V10_BOM.xlsx)
- [主板電路圖](source/SCH_NuMaker-GestureAI-M55M1_V10.pdf)

PADS V2007 BASIC-250L 幾何包含 94 個元件、321 個焊盤、69 個網路，458 個走線端點均通過檢查。所有 ASC Value 原為空白；嚴格 BOM 匯入器拒絕合法非數字結尾參照 `LED_Y`，因此未匯入 BOM，也未修改原始工作表或猜填料值。該表名稱另保留舊版字樣，不能將檔名或表名當成實際組裝狀態證明。

## 手冊導出的操作

手冊 p.12-14 定義兩個映像：`zephyr_uvc.bin` 含 USB 影像輸出，`zephyr_non-preview.bin` 沒有影像預覽。映像不隨此包附送；官方來源為 OpenNuvoton 的 ML_M55M1_SampleCode / ZephyrSamples / SampleCode / ObjectDetection_Zephyr_yoloxn / firmware / NuGestureAI-M55M1。選擇映像不是選擇不同硬體開機儲存裝置。

正常執行：Reset 時 BTN2 放開，由已安裝韌體執行應用。USB 更新：PC 以資料線連背面 J1，按住 BTN2，按下再放開 BTN1 Reset，然後放開 BTN2；確認磁碟名稱 M55M1，完成 .bin 複製後再按 BTN1。按住 BTN2 為 PA.4 低電位，放開為上拉高電位，這是 Reset 當下的瞬時按鍵狀態，不是 DIP 或可維持的電源跳線。已進入磁碟後放開 BTN2，不等於即時退出磁碟模式。

上述流程依賴相容預載 USB Bootloader，不是 ROM ISP。已擦除或改寫 Bootloader 的板子不保證仍會出現磁碟；Reset 不會自動修復它。沒有新增手冊未提供的 SD／SPI／eMMC 開機選擇。

## 介面與文件差異

- p.7-11、25 的 BTN_1／BTN_2 對應本版 PCB 的 BTN1／BTN2。BTN1 是目標 Reset，BTN2 接 PA.4；LED_Y 接 PA.7，屬低電位點亮的使用者燈，不是固定成功指示。
- p.8、11、20：J1 是目標 HS USB Type-C 及 5V 入口，並非 Nu-Link USB 或 VCOM；UVC／磁碟列舉能力取決於實際韌體。單純 5V 變壓器不能傳檔。
- p.9、22：J2.1=HSUSB_VDD33、.2=PF.0/DAT、.3=PF.1/CLK、.4=nRESET、.5=GND。沒有板載 Nu-Link；外接 ICE 前需核對電壓、腳序與供電方向。
- p.9-10、22：J3.1=PB.5 UART5 TX，.2=PB.4 RX；J4.1=PB.1 I²C1 SCL，.2=PB.0 SDA。兩個接頭均沒有 GND／電源腳，需另核對共地，不可直接接 RS-232 電平。UART 輸出格式見 p.15-17，沒有推定通用鮑率。
- p.10-11、23：VC1 為 24-pin CMOS FPC，連 I²C0、CCAP、Reset／Power-down；不可與 J4 的 I²C1 混淆。Table 3-3 將 VC1.10 留白，PCB 卻連 TP4 的未命名網路，不能當成可用 GPIO。外接 GC0308 沒有本包獨立 PCB 定位，只定位主板 VC1，不猜鏡頭座標或排線方向。
- p.18：U1/L1 形成主 3.3V，PCB 網名 HSUSB_VDD33 與文件 VDD_MCU/VDD 相對應；U2/L2/TP2 的 1.8V 支路存在 NC 組裝註記，不能假定已安裝、有電或可回灌。TP1 為主 3.3V，TP3 為 USB VBUS，TP4 不是已確認的電源測點。
- p.19-21、24：X1 是 HXT 晶體；U5 是 microSD 卡槽，不代表支援 SD 開機；U4 是 DMIC1 數位麥克風，非類比耳機介面。未知晶體與元件實裝值保持空白，錄音／SD 功能由應用決定。

30 個可解析的功能元件都有繁中用途、頁碼、實際板面及彈窗定位；可見標記只保留主要功能，完整清單仍可定位。所有座標、選框與局部裁切來自 PCB／Gerber 投影，不取自手冊照片。

## 重建與驗證

從工作區根目錄執行，僅改寫本板的正式輸出：

```powershell
python tools/rebuild_board.py --board gestureaim55m1 --check
python tools/rebuild_board.py --board gestureaim55m1
```

板級 [profile](tools/profile.js)、[設定 JSON](tools/power_on_settings.json) 和統一的 [渲染入口](tools/render_gerber.py) 重用根目錄共用工具，不另建解析器或設定引擎。

Gerber CAM 原點為 254mm，完整焊盤驗證正面 215/217（99.08%）、背面 121/121（100%），兩個 U3 未命中保留於報告；錯誤原點 0／25.4mm 全不吻合，249.5mm 亦被拒絕。仍維持每面至少 100 樣本及 97% 門檻。Gerber 含很大的板外 CAM 標記，合成器只縮放畫布可見交集，不停用 Pillow 巨圖安全限制。

板圖以順時針 90° 橫放，輸出 PNG 為 3780×1680，保持主板原始長寬比例、不拉伸。正反面像素、元件中心及選取框一起旋轉；背面仍保留原始翻板鏡射，彈窗整板圖與局部裁切共用旋轉後投影。`rendering.rotation:90` 使後續重建保留橫向設定。軟體驗證不構成實機燒錄、TRM 或手勢辨識效能認證。

已驗證全部 18 板只讀重建、786 個設定狀態、18 項 HTML／解析器測試及 17 項渲染測試。橫向版以 Chrome 原生輸入於 1440／390／320px 逐一檢查全部 30 個元件，合計 90 組 hover／焦點／Enter 固定／Escape；每個寬度均有 30 個不同局部裁切、至少 21913 個非空白抽樣，四組預設／還原、縮放、關閉、兩面標記無碰撞及頁面無橫向溢出。手機彈窗會避讓觸發元件並可內部捲動，截圖與結果保留於工作區暫存驗證目錄。