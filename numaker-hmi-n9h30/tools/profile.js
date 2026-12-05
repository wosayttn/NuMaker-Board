"use strict";

module.exports = {
  "source": "numaker-hmi-n9h30",
  "deployment": "numaker-hmi-n9h30",
  "boardJson": "build-data/N9H30.ibom.json",
  "pcbSource": "source/NK-N9H30 V2_1_V90.asc",
  "bomSource": "source/NK-N9H30 V2.1 BOM.xls",
  "importBom": false,
  "boardMetadata": {
    "title": "NuMaker-emWin-N9H30",
    "revision": "V2.1"
  },
  "settingsSource": "tools/power_on_settings.json",
  "rendering": {
    "mode": "gerber",
    "gerberDir": "source/Gerber",
    "outputDir": "power-on-assets",
    "camOffsetMm": [
      381,
      254
    ],
    "layers": {
      "F": {
        "mask": "sm001021.pho",
        "silk": "sst001026.pho"
      },
      "B": {
        "mask": "sm004028.pho",
        "silk": "ssb004029.pho"
      }
    }
  },
  "product": "NuMaker-HMI-N9H30",
  "shortName": "N9H30",
  "revision": "V2.1",
  "familyLabel": "ARM9 · N9H30F61IEC",
  "subtitle": "NuMaker-emWin-N9H30 / NK-N9H30 V2.1 · User Manual Rev2.12",
  "bootSwitch": "SW4",
  "signals": [
    "PA0",
    "PA1"
  ],
  "switchOnLabel": "ON = 低電位 · 0",
  "switchOffLabel": "OFF = 高電位 · 1",
  "names": {
    "SW4": "開機 DIP 開關",
    "CON14": "USB0 Device / NuWriter",
    "CON2": "UART0 / RS-232 DB9",
    "CON1": "+5V DC 電源輸入",
    "SW_POWER1": "主電源開關",
    "U5": "N9H30F61IEC 主處理器",
    "U7": "SPI NOR 封裝位置 U7",
    "U8": "SPI NOR 封裝位置 U8",
    "SW5": "系統 Reset",
    "CON3": "microSD / TF 卡槽",
    "CON8": "LCD / 觸控組合接頭",
    "U9": "NAND Flash",
    "U10": "NAU88C22 音訊 Codec",
    "M1": "麥克風",
    "CON4": "耳機輸出",
    "J4": "喇叭輸出",
    "BZ1": "蜂鳴器",
    "J3": "UART0 邏輯訊號",
    "U6": "UART0 RS-232 收發器",
    "CON6": "UART2 / RS-232 DB9",
    "J6": "UART2 邏輯訊號",
    "U12": "UART2 RS-232 收發器",
    "CON5": "RS-485_6 端子",
    "J5": "RS-485_6 擴充腳",
    "U11": "RS-485 收發器",
    "SW6": "RS-485 / I2S TX 焊接選項",
    "SW7": "RS-485 / I2S RX 焊接選項",
    "SW8": "RS-485 / I2S 控制焊接選項",
    "CON9": "背面 CMOS 感測器接頭",
    "CON10": "正面 CMOS 感測器接頭",
    "CON11": "CAN0 端子",
    "U13": "CAN 收發器",
    "SW9": "CAN RX / CMOS CLK 焊接選項",
    "SW10": "CAN TX / CMOS PCLK 焊接選項",
    "CON7": "UART / GPIO 擴充接頭",
    "J2": "JTAG ICE 接頭",
    "S2": "系統時脈焊接選項",
    "S3": "Watchdog 焊接選項",
    "S4": "GPIO / JTAG 焊接選項",
    "S5": "UART0 訊息焊接選項",
    "S6": "NAND Page 設定 bit 0",
    "S7": "NAND Page 設定 bit 1",
    "S8": "NAND ECC 設定 bit 0",
    "S9": "NAND ECC 設定 bit 1",
    "CON12": "RJ45 / RMII0",
    "CON13": "RJ45 / RMII1",
    "U14": "RMII0 Ethernet PHY",
    "U16": "RMII1 Ethernet PHY",
    "CON15": "USB1 Host",
    "BT1": "RTC 電池座",
    "J1": "RTC 外部電源接點",
    "U1": "輸入電源保護 IC",
    "LED1": "紅色保護狀態燈",
    "LED2": "綠色電源狀態燈",
    "LED3": "GPH2 使用者指示燈",
    "K1": "使用者矩陣按鍵 K1",
    "K2": "使用者矩陣按鍵 K2",
    "K3": "使用者矩陣按鍵 K3",
    "K4": "使用者矩陣按鍵 K4",
    "K5": "使用者矩陣按鍵 K5",
    "K6": "使用者矩陣按鍵 K6"
  },
  "icons": {
    "SW4": "cpu",
    "CON14": "usb",
    "CON2": "cable",
    "CON1": "plug",
    "SW_POWER1": "power",
    "U7": "memory-stick",
    "U8": "memory-stick",
    "CON12": "network",
    "CON13": "network",
    "CON3": "memory-stick",
    "SW5": "rotate-ccw",
    "CON8": "monitor",
    "U9": "memory-stick",
    "U10": "volume-2"
  },
  "markerRefs": [
    "SW4",
    "CON14",
    "CON2",
    "CON1",
    "SW_POWER1",
    "U7",
    "CON12",
    "CON13",
    "CON3",
    "SW5",
    "CON8",
    "U9",
    "U10"
  ],
  "storageLabel": "開機來源",
  "modes": [
    {
      "id": "boot",
      "label": "所選來源開機",
      "caption": "依所選來源設定 SW4"
    },
    {
      "id": "download",
      "label": "USB 下載",
      "caption": "SW4.1/2 = ON / ON"
    }
  ],
  "storage": [
    {
      "id": "spinor",
      "label": "SPI NOR",
      "caption": "核對 U7/U8 實際裝配、容量與映像",
      "ref": "U7",
      "script": "NuWriter"
    },
    {
      "id": "nand",
      "label": "NAND",
      "caption": "核對 U9 及 S6~S9 Page / ECC 焊接設定",
      "ref": "U9",
      "script": "NuWriter"
    },
    {
      "id": "emmc",
      "label": "eMMC",
      "caption": "晶片支援的開機編碼；須另確認 eMMC 裝置及連接",
      "ref": "SW4",
      "script": "NuWriter"
    },
    {
      "id": "usb",
      "label": "USB",
      "caption": "CON14 USB0 Device · 不是 USB Host 隨身碟開機",
      "ref": "CON14",
      "script": "NuWriter"
    }
  ],
  "downloadRef": "CON14",
  "downloadCable": "Micro-USB",
  "connectionSubtitle": "5V DC / RS-232 UART0 / USB0",
  "connections": [
    {
      "icon": "plug",
      "name": "主電源 · +5V DC",
      "detail": "CON1 電源輸入；以 SW_POWER1 控制上電，不把 USB Host 當作電源輸入口。",
      "refs": [
        "CON1",
        "SW_POWER1"
      ]
    },
    {
      "icon": "cable",
      "name": "Debug Console · UART0",
      "detail": "CON2 DB9 RS-232 · 115200 8N1；使用相容 RS-232 介面。本板沒有板載 USB VCOM。",
      "refs": [
        "CON2",
        "J3"
      ]
    },
    {
      "icon": "usb",
      "name": "USB0 Device · NuWriter",
      "detail": "CON14 Micro-AB 接 Micro-USB Device 線；USB0 ID=1 為 Device。不是 CON15 USB Host。",
      "refs": [
        "CON14",
        "CON15"
      ]
    },
    {
      "icon": "memory-stick",
      "name": "SPI NOR · 正常開機",
      "detail": "SW4.1/2 都 OFF；手冊稱 U7/U8 僅可擇一使用，燒錄前核對實裝封裝、容量及映像。",
      "refs": [
        "SW4",
        "U7",
        "U8"
      ]
    },
    {
      "icon": "memory-stick",
      "name": "NAND · 開機",
      "detail": "SW4.1 ON、SW4.2 OFF；核對 U9 映像，以及 S6/S7 Page Size、S8/S9 ECC 與實裝裝置相符。",
      "refs": [
        "SW4",
        "U9",
        "S6",
        "S7",
        "S8",
        "S9"
      ]
    },
    {
      "icon": "cable",
      "name": "eMMC · 開機編碼",
      "detail": "SW4.1 OFF、SW4.2 ON；此版主板未驗證 eMMC 裝置與連接，CON3 microSD 不代表已具備可開機的 eMMC。",
      "refs": [
        "SW4"
      ],
      "unverified": true
    },
    {
      "icon": "network",
      "name": "雙 RJ45",
      "detail": "CON12 為 RMII0、CON13 為 RMII1；網路配置由實際韌體決定。",
      "refs": [
        "CON12",
        "CON13"
      ]
    }
  ],
  "switchNotice": "依 SW4.1 / SW4.2 順序：SPI NOR = OFF/OFF，NAND = ON/OFF，eMMC = OFF/ON，USB = ON/ON。USB 下載操作一律使用 ON/ON；S2~S9 仍須核對實際焊接設定。",
  "connectionNotice": "UART0 是 CON2 的 RS-232，不是 USB VCOM；J3 僅有 PE1 RX / PE0 TX，沒有 GND 腳，不能直接接 RS-232 電壓。手冊 p.12 的 J4.2 應為 J3.2；真正 J4 是喇叭輸出。",
  "flashingSteps": [
    {
      "text": "關閉板子電源，將背面 SW4.1 與 SW4.2 都設 ON，選擇 USB Download。",
      "ref": "SW4"
    },
    {
      "text": "使用 +5V DC 電源接 CON1，透過 SW_POWER1 上電。",
      "ref": "CON1"
    },
    {
      "text": "PC 使用 Micro-USB 線接 CON14 USB0 Device，不接 UART0 或 CON15 Host。",
      "ref": "CON14"
    },
    {
      "text": "以 NuWriter 選擇符合實裝儲存裝置的目標與已確認的映像；映像、位址及擦寫設定須另行備妥。"
    },
    {
      "text": "完成後關閉電源，改選所需開機來源：SW4.1/2 依序為 SPI NOR OFF/OFF、NAND ON/OFF、eMMC OFF/ON、USB ON/ON，再重新上電。",
      "ref": "SW4"
    },
    {
      "text": "PC 使用相容 RS-232 介面連 CON2，開啟 UART0 Console，115200 8N1。",
      "ref": "CON2"
    }
  ],
  "flashingNote": "四種開機來源依 Rev2.12 手冊 p.13 的 SW4 表格。NAND 須核對 Page/ECC 焊接設定；eMMC 須另確認裝置與連接；USB 為 CON14 Device 下載。提供開關預設不代表已確認各儲存裝置可於實板啟動。",
  "frontLabel": "正面 · LCD / NAND / 音訊",
  "backLabel": "背面 · N9H30 / SW4 / 外部接頭",
  "frontNote": "依 PADS 元件面及手冊 p.10：LCD 接頭、NAND、音訊與電源按鍵。",
  "backNote": "依手冊 p.16 的背面配置；板圖按實際翻板方向鏡射。SW4、UART0、USB0、SPI NOR 與主 CPU 都在此面。",
  "boardSource": "原始 PADS V9.0、主板 Gerber V2.1；功能說明依 Rev2.12 手冊及 PCB 網路交叉核對。LCD 子板設計保留在原始 ZIP，本頁只定位主板。",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG1320210329155300&currentFolder=/products/microprocessors/arm9-mpus/-n9h-series/",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL1020201117191514&currentFolder=/products/microprocessors/arm9-mpus/-n9h-series/",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL1020201117191514&currentFolder=/products/microprocessors/arm9-mpus/-n9h-series/"
  }
};
