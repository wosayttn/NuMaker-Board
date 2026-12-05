"use strict";

module.exports = {
  "source": "numaker-hmi-ma35h0",
  "deployment": "numaker-hmi-ma35h0",
  "boardJson": "build-data/MA35H0.ibom.json",
  "pcbSource": "source/package/NuMaker-HMI-MA35H0-A1/NUMAKER-HMI-MA35H04F70 V1.0.zip-extracted/NUMAKER-HMI-MA35H04F70 V1.0/3_Layout/NUMAKER-HMI-MA35H04F70 V10-0927.asc",
  "bomSource": "source/package/NuMaker-HMI-MA35H0-A1/NUMAKER-HMI-MA35H04F70 V1.0.zip-extracted/NUMAKER-HMI-MA35H04F70 V1.0/2_BOM/BOM_NuMaker-HMI-MA35H04F70_V10_2025.05.14.xls",
  "importBom": true,
  "boardMetadata": {
    "title": "NuMaker-HMI-MA35H04F70",
    "revision": "V1.0"
  },
  "rendering": {
    "mode": "gerber",
    "gerberDir": "source/package/NuMaker-HMI-MA35H0-A1/NUMAKER-HMI-MA35H04F70 V1.0.zip-extracted/NUMAKER-HMI-MA35H04F70 V1.0/4_Gerber/Gerber.zip-extracted/Gerber/Gerber",
    "outputDir": "power-on-assets",
    "camOffsetMm": 254
  },
  "settingsSource": "tools/power_on_settings.json",
  "product": "NuMaker-HMI-MA35H0-A1",
  "shortName": "MA35H0",
  "revision": "V1.0",
  "subtitle": "MA35H04F764C · A1 / RTP · 手冊 Rev 1.06",
  "bootSwitch": "SW7",
  "signals": [
    "PG0",
    "PG1",
    "PG2",
    "PG3",
    "PG4",
    "PG5",
    "PG6",
    "PG7"
  ],
  "storageLabel": "開機來源",
  "switchOnLabel": "ON = H / 1",
  "switchOffLabel": "OFF = L / 0",
  "switchNotice": "依手冊 p.19-22、32-33。SD0 是快速啟動範例；其他未指定欄位採明示的可編輯基準，不是出廠裝配保證。NAND Page/ECC 預設 00=Ignore，須另核對映像與實際晶片。",
  "bootNotice": "U11 是 1.8V SPI NAND；SPI NOR 僅為 IBR 編碼示例，須換料並核對電壓。eMMC 未實裝，SD 8-bit 不支援。USB Host 預設低有效過流偵測，仍須核對線材與硬體。",
  "modes": [
    {
      "id": "boot",
      "label": "來源開機",
      "caption": "依 SW7 與已備妥的開機映像"
    },
    {
      "id": "download",
      "label": "USB Device 下載",
      "caption": "下載一律接 CON3 / USB0 Device，非選定來源接頭 · 外部 NuWriter"
    }
  ],
  "storage": [
    {
      "id": "sd0",
      "label": "microSD · SD0",
      "caption": "手冊快速啟動 · 3.3V / 4-bit",
      "ref": "CON34"
    },
    {
      "id": "spinand",
      "label": "SPI NAND · QSPI0",
      "caption": "U11 · 1.8V / 1-bit",
      "ref": "U11"
    },
    {
      "id": "sd1",
      "label": "SD 卡 · SD1",
      "caption": "標準 SD · 3.3V / 4-bit",
      "ref": "CON32"
    },
    {
      "id": "nand",
      "label": "Raw NAND · NFI",
      "caption": "Page / ECC 未指定，須核對",
      "ref": "U12"
    },
    {
      "id": "spinor",
      "label": "SPI NOR · 條件式",
      "caption": "僅 IBR 編碼；須換料及核對電壓",
      "ref": "SW7"
    },
    {
      "id": "usb",
      "label": "USB Device",
      "caption": "CON3 · USB0 Device",
      "ref": "CON3"
    },
    {
      "id": "usbh0",
      "label": "USB Host · Port 0",
      "caption": "CON3 · OTG 線材 / J72 條件",
      "ref": "CON3"
    },
    {
      "id": "usbh1",
      "label": "USB Host · Port 1",
      "caption": "CON13 · Type-A Host",
      "ref": "CON13"
    }
  ],
  "names": {
    "SW7": "開機 DIP",
    "U1": "MA35H04F764C",
    "CON1": "5V / 1.5A 電源",
    "CON3": "USB0 Host / Device",
    "CON9": "UART0 VCOM",
    "CON13": "USB1 Host",
    "CON34": "microSD / SD0",
    "CON32": "標準 SD / SD1",
    "U11": "1.8V SPI NAND",
    "U12": "Raw NAND",
    "SW1": "RTC Wakeup",
    "SW2": "Reset",
    "CON7": "RMII0 RJ45",
    "CON14": "LCM / LCD7",
    "U24": "NUC123 VCOM MCU",
    "J16": "NUC123 ICE",
    "CON12": "SWJ / JTAG",
    "J14": "SWD",
    "J17": "SWJ Reset 跳線",
    "J72": "USB0 ID 強制 Host",
    "J10": "RTC 電池",
    "J63": "UART6 接收選擇",
    "J68": "UART16 接收選擇",
    "J71": "RS485 / UART6",
    "J65": "RS485 / UART16",
    "CON24": "RS232 / UART6",
    "CON25": "RS232 / UART16",
    "J2": "CAN0 H / L",
    "U43": "UART6 RS485",
    "U44": "UART16 RS485",
    "U20": "UART6 RS232",
    "U25": "UART16 RS232",
    "U7": "CAN FD 收發器",
    "U16": "RMII PHY",
    "U17": "網路變壓器",
    "U21": "NAU88C22 音訊",
    "CON8": "CTIA 耳機",
    "M1": "麥克風",
    "J73": "喇叭接點",
    "CON35": "GPIO 擴充",
    "SW3": "KEY0 / PK10",
    "SW4": "KEY1 / PK11",
    "SW5": "KEY2 / PM2",
    "LEDR1": "LED0 / PN6",
    "LEDG1": "LED1 / PN7",
    "LEDY1": "LED2 / PN10",
    "R252": "DDR 1.35V 選擇",
    "R253": "DDR 1.8V 選擇",
    "R189": "RTC 電源控制",
    "R210": "RTC 電源控制",
    "R250": "RTC 電源控制旁路",
    "R400": "SD0 電源控制選配",
    "R368": "JTAG TDI 選配",
    "R369": "SWD DIO 選配",
    "R370": "SWD CLK 選配",
    "R371": "JTAG TRST 選配",
    "R372": "JTAG TDO 選配",
    "U2": "電源轉換 U2",
    "U3": "電源轉換 U3",
    "U4": "電源轉換 U4",
    "U5": "電源轉換 U5",
    "U6": "電源轉換 U6"
  },
  "icons": {
    "SW7": "cpu",
    "U1": "cpu",
    "CON1": "power",
    "CON3": "usb",
    "CON9": "usb",
    "CON13": "usb",
    "CON34": "memory-stick",
    "CON32": "memory-stick",
    "U11": "memory-stick",
    "U12": "memory-stick",
    "SW1": "power",
    "SW2": "rotate-ccw",
    "CON7": "network",
    "CON14": "cable"
  },
  "markerRefs": [
    "SW7",
    "CON1",
    "CON3",
    "CON9",
    "CON34",
    "CON32",
    "U11",
    "U12",
    "SW1",
    "SW2",
    "CON7",
    "CON14"
  ],
  "markerOffsets": {
    "SW1": {
      "x": -18,
      "y": 0
    }
  },
  "downloadRef": "CON3",
  "downloadCable": "Micro-USB",
  "connections": [
    {
      "icon": "power",
      "name": "電源 · USB-C 5V / 1.5A",
      "detail": "CON1 供電；依手冊按 SW1 啟動電源轉換器。",
      "refs": [
        "CON1",
        "SW1"
      ]
    },
    {
      "icon": "usb",
      "name": "USB0 · Device / Host",
      "detail": "下載連 CON3，J72 不可強制 Host；Host0 需正確 OTG 線材及角色設定。",
      "refs": [
        "CON3",
        "J72"
      ]
    },
    {
      "icon": "usb",
      "name": "Debug · UART0 VCOM",
      "detail": "CON9 經 NUC123 連接 UART0；PE15 RX 須有上拉。速率及格式依韌體。",
      "refs": [
        "CON9"
      ]
    },
    {
      "icon": "memory-stick",
      "name": "SD0 / SD1",
      "detail": "CON34 是 SD0 microSD；CON32 是 SD1 標準 SD。沒有實裝 eMMC。",
      "refs": [
        "CON34",
        "CON32"
      ]
    },
    {
      "icon": "cable",
      "name": "UART6 / UART16 接收選擇",
      "detail": "J63 / J68：1-2 選 RS232，2-3 選 RS485；依實際用途配置。",
      "refs": [
        "J63",
        "J68"
      ]
    },
    {
      "icon": "cable",
      "name": "A1 · RTP 顯示套件",
      "detail": "背面 CON14 接 LCD7 子板 CON1；此頁定位僅為主板，非整套機構裝配圖。",
      "refs": [
        "CON14"
      ]
    }
  ],
  "connectionNotice": "手冊 p.20-21 的『只有 SD0』舊註與 p.28-29 / PCB 的 SD1 不符；本頁標示兩個卡槽。SWJ 表 p.25 的 J3 應核對實際 J17；UART16 段落亦有 UART6 舊字樣。RTC_RPWR 控制敘述與 PCB R210 / R250 接法不一致，啟動行為須核對裝配。CON1 BOM 封裝名稱不同，值保留空白；X2 / X4 晶振值差異及 LCD 子板資料見 README。",
  "flashingHeading": "啟動與 USB 下載接線",
  "flashingSteps": [
    {
      "text": "啟動範例：將已備妥的可開機 microSD 插入 SD0，採來源開機預設。其他來源須先確認映像、電壓及裝配。",
      "ref": "CON34"
    },
    {
      "text": "需要 USB 下載時選 USB Device 下載，核對 SW7.3/4 ON、SW7.5 OFF；J72 不得短接強制 Host。",
      "ref": "SW7"
    },
    {
      "text": "以 USB-C 提供 DC 5V / 1.5A，PC 資料線分別接 USB0 CON3 與選用的 VCOM CON9。",
      "ref": "CON1"
    },
    {
      "text": "按 RTC Wakeup SW1 啟動電源轉換器；按 SW2 重新取樣開機設定。NuWriter 操作依另備的官方工具文件。",
      "ref": "SW1"
    }
  ],
  "flashingNote": "手冊只列官方 NuWriter / BSP 資源，沒有批次燒錄命令；工具、映像及操作文件需另備。選擇 Secure Boot 並不代表已配置或可解除 OTP／金鑰。",
  "frontLabel": "正面 · MPU / 開機來源",
  "backLabel": "背面 · LCD / 音訊 / 按鍵",
  "frontNote": "主板 NuMaker-HMI-MA35H04F70 V1.0；A1 是 RTP 套件，不套用 A2 的 CTP 設定。",
  "backNote": "背面鏡射；RJ45、CON14、音訊與 Wakeup / Reset 均依實際 PCB 板面顯示。",
  "boardSource": "位置依原始 PADS 與匹配 BOM；Gerber 等比例渲染，子板資料完整保留但不混入主板座標。",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG132023122102462251&currentFolder=/products/microprocessors/arm-cortex-a35-mpus/ma35h0-industrial-hmi-series/",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102024010902581816&currentFolder=/products/microprocessors/arm-cortex-a35-mpus/ma35h0-industrial-hmi-series/",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102024010902581816&currentFolder=/products/microprocessors/arm-cortex-a35-mpus/ma35h0-industrial-hmi-series/"
  }
};
