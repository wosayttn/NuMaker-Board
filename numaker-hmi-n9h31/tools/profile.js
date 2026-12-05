"use strict";

module.exports = {
  "source": "numaker-hmi-n9h31",
  "deployment": "numaker-hmi-n9h31",
  "boardJson": "build-data/N9H31.ibom.json",
  "pcbSource": "source/NUMAKER-HMI-N9H31_V11.asc",
  "bomSource": "source/NUMAKER-HMI-N9H31_V11_BOM.xlsx",
  "importBom": false,
  "boardMetadata": {
    "title": "NuMaker-HMI-N9H31",
    "revision": "V1.1"
  },
  "settingsSource": "tools/power_on_settings.json",
  "rendering": {
    "mode": "gerber",
    "gerberDir": "source/Gerber",
    "outputDir": "power-on-assets",
    "camOffsetMm": 254
  },
  "product": "NuMaker-HMI-N9H31",
  "shortName": "N9H31-A2",
  "revision": "V1.1",
  "familyLabel": "ARM9 · N9H31K51IFC",
  "subtitle": "NK-N9H31A2 · A1/A2 共用主板 V1.1 · A2 為 CTP 子板套件",
  "bootSwitch": "SW1",
  "signals": [
    "PA0",
    "PA1",
    "PA2",
    "PA3",
    "PA4",
    "PA5"
  ],
  "switchOnLabel": "ON = 低電位 · 0",
  "switchOffLabel": "OFF = 高電位 · 1",
  "names": {
    "SW1": "六位開機 DIP",
    "CON1": "USB-C 5V / UART0 VCOM",
    "CON10": "USB0 Device / NuWriter",
    "CON11": "USB1 Host",
    "J8": "USB0 ID / 強制 Host",
    "U5": "N9H31K51IFC 主處理器",
    "U6": "NUC123 VCOM 控制器",
    "U8": "SPI0 NOR Flash",
    "U7": "替代 SPI Flash 封裝位置",
    "CON32": "SD0 標準 SD 卡槽",
    "CON13": "Ethernet0 RJ45",
    "U16": "Ethernet PHY",
    "U17": "Ethernet 磁性元件",
    "SW2": "N9H31 系統 Reset",
    "CON12": "LCD / CTP 子板接頭",
    "U9": "NAU88C22 音訊 Codec",
    "CON5": "CTIA 耳機／麥克風插座",
    "CON4": "喇叭輸出",
    "M1": "板載麥克風",
    "CON2": "N9H31 JTAG 接頭",
    "J2": "NUC123 ICE 接頭",
    "J3": "UART0 邏輯訊號",
    "CON8": "UART1 RS-232 DB9",
    "U11": "UART1 RS-232 收發器",
    "U12": "UART1 RS-485 收發器",
    "J4": "UART1 RS-485 端子",
    "J5": "UART1 RX 來源選擇",
    "CON9": "UART8 RS-232 DB9",
    "U14": "UART8 RS-232 收發器",
    "U13": "UART8 RS-485 收發器",
    "J7": "UART8 RS-485 端子",
    "J6": "UART8 RX 來源選擇",
    "CON6": "CAN0 端子",
    "U10": "CAN0 收發器",
    "CON7": "UART / GPIO 擴充接頭",
    "SW3": "KEY1 使用者按鍵",
    "SW4": "KEY2 使用者按鍵",
    "LEDG2": "PI10 綠色使用者 LED",
    "LEDY1": "PF10 黃色使用者 LED",
    "BZ1": "PH3 蜂鳴器",
    "J1": "RTC 備援電源接點",
    "J9": "替代 SPI 訊號接點 J9",
    "J10": "替代 SPI 訊號接點 J10",
    "U1": "輸入電源保護 IC",
    "LEDG1": "電源狀態綠燈",
    "LEDR1": "電源保護紅燈"
  },
  "icons": {
    "SW1": "cpu",
    "CON1": "usb",
    "CON10": "usb",
    "CON11": "usb",
    "U5": "cpu",
    "U8": "memory-stick",
    "CON32": "memory-stick",
    "CON13": "network",
    "SW2": "rotate-ccw",
    "CON12": "monitor",
    "CON4": "volume-2",
    "J8": "cable"
  },
  "markerRefs": [
    "SW1",
    "CON1",
    "CON10",
    "CON11",
    "U5",
    "U8",
    "CON32",
    "CON13",
    "SW2",
    "CON12",
    "CON4"
  ],
  "storageLabel": "開機來源",
  "modes": [
    {
      "id": "boot",
      "label": "所選來源開機",
      "caption": "依所選來源設定 SW1.1/2"
    },
    {
      "id": "download",
      "label": "USB 下載",
      "caption": "SW1.1/2 = ON / ON"
    }
  ],
  "storage": [
    {
      "id": "spinor",
      "label": "SPI NOR",
      "caption": "U8 SPI0 Flash · 核對實裝料號與映像",
      "ref": "U8",
      "script": "NuWriter.exe"
    },
    {
      "id": "nand",
      "label": "NAND",
      "caption": "支援 NAND 開機編碼；此主板未驗證 NAND 裝置與連接",
      "ref": "SW1",
      "script": "NuWriter.exe"
    },
    {
      "id": "emmc",
      "label": "eMMC",
      "caption": "核對實際 eMMC 裝置；CON32 是 SD0 卡槽，非已裝配 eMMC 的證明",
      "ref": "SW1",
      "script": "NuWriter.exe"
    },
    {
      "id": "usb",
      "label": "USB",
      "caption": "CON10 USB0 Device · J8 不可強制為 Host",
      "ref": "CON10",
      "script": "NuWriter.exe"
    }
  ],
  "downloadRef": "CON10",
  "downloadCable": "Micro-USB",
  "connectionSubtitle": "USB-C 5V/VCOM · Micro-USB USB0",
  "connections": [
    {
      "icon": "usb",
      "name": "5V 電源 / UART0 VCOM",
      "detail": "CON1 USB-C 接 PC 供電及 NUC123 VCOM；手冊示例115200，實際韌體設定須相符。",
      "refs": [
        "CON1",
        "U6"
      ]
    },
    {
      "icon": "usb",
      "name": "USB0 Device / NuWriter",
      "detail": "CON10 Micro-AB 接 Micro-USB 線；J8 保持不強制 Host，不要接錯 CON1 VCOM 或 CON11 Host。",
      "refs": [
        "CON10",
        "J8"
      ]
    },
    {
      "icon": "memory-stick",
      "name": "SPI NOR / SD0",
      "detail": "U8 是手冊指定 SPI0 Flash；CON32 為標準 SD 卡槽。實際裝配、容量及映像仍須確認。",
      "refs": [
        "U8",
        "CON32"
      ]
    },
    {
      "icon": "cable",
      "name": "NAND / eMMC 開機編碼",
      "detail": "提供手冊中的開機選項，不代表此主板已裝配可啟動的 NAND 或 eMMC。",
      "refs": [
        "SW1"
      ],
      "unverified": true
    },
    {
      "icon": "network",
      "name": "Ethernet0",
      "detail": "CON13 RJ45 經 U16 PHY、U17 磁性元件連至 RMII0；韌體決定網路配置。",
      "refs": [
        "CON13",
        "U16",
        "U17"
      ]
    }
  ],
  "switchNotice": "SW1.1/2：SPI OFF/OFF、NAND ON/OFF、eMMC OFF/ON、USB ON/ON。本頁基準 SW1.3~6=ON/ON/OFF/ON：12MHz、WDT關、JTAG、UART訊息開；這是可調整的明示基準，不是已驗證的出廠位置。",
  "connectionNotice": "板面採 PADS F/B：F 對應手冊背面，B 對應手冊正面。J3 的 PE1/PE0 功能以 PCB 與電路圖核對；手冊 p.15 的 TX/RX 欄位有顛倒。RS485 標題亦有 UART6/16 誤植，實際為 UART1 與 UART8。",
  "flashingSteps": [
    {
      "text": "準備手冊 p.25~29 的 CDC 與 NuWriter/WinUSB 驅動、NuWriter.exe、N9H31 DDR 初始化檔及已確認的映像。"
    },
    {
      "text": "斷電，設定 SW1.1/2 都 ON 選 USB ISP；核對 SW1.3~6 的時脈、WDT、JTAG及UART條件。",
      "ref": "SW1"
    },
    {
      "text": "PC 用 USB-C 連 CON1，提供5V與UART0 VCOM；終端機示例為115200，須配合實際韌體。",
      "ref": "CON1"
    },
    {
      "text": "以 Micro-USB 連 CON10 USB0 Device，確認 J8 未短接為強制 Host。",
      "ref": "CON10"
    },
    {
      "text": "開啟 NuWriter.exe，Target 選 N9H31，選擇適用的 DDR 初始化檔後按 Continue；燒錄目標與映像須符合實際裝置。"
    },
    {
      "text": "完成後斷電，依所選來源設定 SW1.1/2，再上電；USB模式保持ON/ON。此處不猜測燒錄位址、擦寫選項或映像檔名。",
      "ref": "SW1"
    }
  ],
  "flashingNote": "依使用者確認，以 Rev1.00 手冊取代未提供的上電文字檔。手冊列四種開機編碼，但主板已核對的儲存介面為 SPI0 與 SD0。A2 的 CTP 子板未在本頁偽造組合幾何；未作實機或 TRM 認證。",
  "frontLabel": "PADS F · 手冊背面 · LCD/音訊",
  "backLabel": "PADS B · 手冊正面 · CPU/SW1/接頭",
  "frontNote": "此面是手冊 p.12 的背面：LCD接頭、Codec、麥克風、按鍵及使用者LED。",
  "backNote": "此面是手冊 p.11 的正面：主CPU、SW1、VCOM、USB、網路及儲存；按實際翻板方向鏡射。",
  "boardSource": "位置來自原始 PADS V2007 與已核對的主板 Gerber V1.1；功能依 Rev1.00 手冊及電路圖。A1/A2 共用主板，A2 為 CTP 子板版本。",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG132024073008315603&currentFolder=/products/gui-solution/gui-platform/numaker-hmi-n9h31-a1/",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102024073008572307&currentFolder=/products/gui-solution/gui-platform/numaker-hmi-n9h31-a1/",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102024073008572307&currentFolder=/products/gui-solution/gui-platform/numaker-hmi-n9h31-a1/"
  }
};
