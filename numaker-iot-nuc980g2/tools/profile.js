"use strict";

module.exports = {
  "source": "numaker-iot-nuc980g2",
  "deployment": "numaker-iot-nuc980g2",
  "boardJson": "build-data/NUC980G2.ibom.json",
  "pcbSource": "source/NuMaker-IIoT-NUC980(G1_G2)_V11.asc",
  "bomSource": "source/NuMaker-IIoT-NUC980(G1_G2)_V11 BOM.xlsx",
  "importBom": true,
  "boardMetadata": {
    "title": "NuMaker-IIoT-NUC980G2",
    "revision": "V1.1"
  },
  "settingsSource": "tools/power_on_settings.json",
  "rendering": {
    "mode": "gerber",
    "gerberDir": "source/Gerber",
    "outputDir": "power-on-assets",
    "camOffsetMm": 254,
    "layers": {
      "F": {
        "mask": "sm001021.pho",
        "silk": "sst001026.pho"
      },
      "B": {
        "mask": "sm002028.pho",
        "silk": "ssb002029.pho"
      }
    }
  },
  "filename": "numaker-iot-nuc980g2-powner-on-setting.html",
  "product": "NuMaker-IIoT-NUC980G2",
  "shortName": "NUC980G2",
  "revision": "V1.1",
  "subtitle": "V1.1 · G1/G2 共用板檔 · BOM SoC NUC980DK71YC",
  "bootSwitch": "SW1",
  "signals": [
    "PG0",
    "PG1"
  ],
  "switchOnLabel": "ON = 低電位 · 0",
  "switchOffLabel": "OFF = 高電位 · 1",
  "names": {
    "SW1": "兩位開機 DIP",
    "U5": "NUC980 主處理器",
    "CON4": "UART0 VCOM / USB-C",
    "U6": "NUC123 VCOM 控制器",
    "CON9": "USB0 Device / NuWriter",
    "JP1": "USB0 ID / 強制 Host",
    "CON10": "USB1 Type-A Host",
    "JP14": "外部 +5V 輸入",
    "JP15": "RTC 備援電源",
    "K3": "系統 Reset 按鍵",
    "K1": "PE10 使用者按鍵",
    "K2": "PE12 使用者按鍵",
    "U8": "SPI NAND Flash",
    "U7": "替代 SPI Flash 封裝位置",
    "R24": "PG3 Watchdog 焊接設定",
    "R25": "PG5 UART 訊息焊接設定",
    "R26": "PG8 QSPI 子類型設定",
    "R27": "PG9 QSPI 子類型設定",
    "CON8": "SD1 / microSD 卡槽",
    "CON5": "Ethernet0 RJ45",
    "U9": "Ethernet PHY",
    "CON12": "主 CPU JTAG / UART0",
    "CON3": "NUC123 VCOM ICE",
    "U11": "NAU88C22 音訊 Codec",
    "M1": "板載麥克風",
    "CON6": "喇叭輸出",
    "CON7": "耳機音訊插座",
    "CN1": "音訊 AUX 輸入／輸出",
    "LED1": "紅色電源保護燈",
    "LED2": "綠色電源狀態燈",
    "LED3": "PB8 黃色使用者 LED",
    "LED4": "PG15 綠色使用者 LED",
    "LED5": "PB13 紅色使用者 LED",
    "NU1": "Arduino 電源排針",
    "NU2": "Arduino PWM / SPI / I2C 排針",
    "NU3": "Arduino UART / ADC 排針",
    "NU4": "Arduino UART / I2C 排針",
    "NU5": "Arduino SPI0 排針",
    "CON11": "EBI / ADC 擴充接頭",
    "U15": "CAN0 收發器",
    "U14": "CAN1 收發器",
    "U13": "CAN2 收發器",
    "U16": "CAN3 收發器",
    "CON15": "CAN0 H/L 端子",
    "CON14": "CAN1 H/L 端子",
    "JP2": "CAN2 H/L 端子",
    "JP13": "CAN3 H/L 端子",
    "JP10": "PC3 EBI / CAN0 RX 選擇",
    "JP11": "PC4 EBI / CAN0 TX 選擇",
    "JP4": "PG13 JTAG / CAN1 RX 選擇",
    "JP5": "PG14 JTAG / CAN1 TX 選擇",
    "JP3": "PB8 LED / CAN2 RX 選擇",
    "JP12": "PC0 EBI / CAN2 TX 選擇",
    "JP7": "PA0 I2C / CAN3 RX 選擇",
    "JP8": "PA1 I2C / CAN3 TX 選擇"
  },
  "icons": {
    "SW1": "cpu",
    "CON4": "usb",
    "CON9": "usb",
    "CON5": "network",
    "CON8": "memory-stick",
    "U8": "memory-stick",
    "R26": "cable",
    "R27": "cable",
    "K3": "rotate-ccw"
  },
  "markerOffsets": {
    "R26": {
      "x": 0,
      "y": -18
    },
    "R27": {
      "x": 0,
      "y": 18
    }
  },
  "storage": [
    {
      "id": "spinand",
      "label": "SPI NAND · 條件式 QSPI",
      "caption": "U8；須核對 R26/R27",
      "ref": "U8"
    },
    {
      "id": "spinor",
      "label": "SPI NOR · 條件式 QSPI",
      "caption": "替代裝配／焊接條件，非已裝 NOR 保證",
      "ref": "SW1"
    },
    {
      "id": "sd",
      "label": "microSD · SD/eMMC 編碼",
      "caption": "CON8 卡槽，不宣稱已裝 eMMC",
      "ref": "CON8"
    },
    {
      "id": "nand",
      "label": "平行 NAND · 編碼",
      "caption": "僅來源編碼，須另核對裝配",
      "ref": "SW1"
    },
    {
      "id": "usb",
      "label": "USB ISP",
      "caption": "CON9 / USB0 Device",
      "ref": "CON9"
    }
  ],
  "downloadRef": "CON9",
  "downloadCable": "USB-C",
  "connectionSubtitle": "VCOM / USB Device / LAN",
  "connections": [
    {
      "icon": "usb",
      "name": "USB Device · NuWriter",
      "detail": "CON9 USB-C · 980_USB5V / USB0_CC1 / DP / DM",
      "refs": [
        "CON9"
      ]
    },
    {
      "icon": "usb",
      "name": "VCOM · UART0",
      "detail": "CON4 USB-C · NUC123 USB-UART · 115200 8N1",
      "refs": [
        "CON4"
      ]
    },
    {
      "icon": "network",
      "name": "LAN · RJ45",
      "detail": "接本地路由器 / 交換器 · DHCP",
      "refs": [
        "CON5"
      ]
    },
    {
      "icon": "memory-stick",
      "name": "microSD",
      "detail": "卡槽位於背面；本頁未新增原文沒有提供的 SD 開機預設",
      "refs": [
        "CON8"
      ]
    },
    {
      "icon": "memory-stick",
      "name": "SPI NAND",
      "detail": "BOM：W25N01GVZEIG；SW1 兩位 OFF 只選 QSPI，子類型須核對",
      "refs": [
        "U8"
      ]
    },
    {
      "icon": "cable",
      "name": "QSPI 焊接選項",
      "detail": "背面 R26→PG8、R27→PG9；R26 無 BOM 料值，R27 列為 10K 下拉",
      "refs": [
        "R26",
        "R27"
      ]
    }
  ],
  "bootNotice": "",
  "connectionNotice": "設定依 G2 Rev1.03 p.11-12、21；SW1.1/2 順序為 USB ON/ON、SD OFF/ON、NAND ON/OFF、QSPI OFF/OFF，舊 SD/NAND 解讀已修正。QSPI 子類型及位寬須查 R26/R27，非由 DIP 單獨保證。手冊 K2 Reset 舊字樣以 PCB 真實 K3 核對。",
  "flashingSteps": [
    {
      "text": "選 USB ISP，SW1 兩位 ON，核對 JP1 不強制 Host。",
      "ref": "SW1"
    },
    {
      "text": "PC 接 CON9 USB0 Device，VCOM 為另一個 CON4。",
      "ref": "CON9"
    },
    {
      "text": "使用另備的官方 NuWriter 與符合 G2/DDR 的映像，依匹配工具文件操作。"
    },
    {
      "text": "選定已備妥映像的來源，關電調整 DIP 及必要裝配後依手冊重新上電。",
      "ref": "SW1"
    }
  ],
  "flashingNote": "手冊為設定依據；工具與映像另備，不保證焊接狀態、實機或 TRM 行為。",
  "frontLabel": "元件面 · V1.1",
  "backLabel": "背面 · SD / PG8 / PG9",
  "frontNote": "SW1、USB-C、RJ45、U8 在正面；CON8 與 R26/R27 位於背面。",
  "backNote": "背面依實際翻板方向鏡射；R26/R27 以引線錯開符號，框選仍對應真實位置。",
  "boardSource": "位置依 PADS V10 / XLSX BOM；Gerber 與 998 個 SMD 中心已核對。來源含 G1/G2 變體，BOM 與焊接條件差異詳見 README。",
  "markerRefs": [
    "SW1",
    "CON4",
    "CON9",
    "CON5",
    "CON8",
    "U8",
    "R26",
    "R27",
    "K3"
  ],
  "modes": [
    {
      "id": "boot",
      "label": "來源開機",
      "caption": "來源、裝配與映像須相符"
    },
    {
      "id": "download",
      "label": "USB ISP 下載",
      "caption": "一律接 CON9 / USB0 Device"
    }
  ],
  "switchNotice": "設定依 G2 Rev1.03 p.11-12、21；SW1.1/2 順序為 USB ON/ON、SD OFF/ON、NAND ON/OFF、QSPI OFF/OFF，舊 SD/NAND 解讀已修正。QSPI 子類型及位寬須查 R26/R27，非由 DIP 單獨保證。手冊 K2 Reset 舊字樣以 PCB 真實 K3 核對。",
  "flashingHeading": "USB ISP 與來源開機接線",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG132023080203213148&currentFolder=/products/iot-solution/iot-platform/numaker-iiot-nuc980g2/%20",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102023080202425536&currentFolder=/products/iot-solution/iot-platform/numaker-iiot-nuc980g2/%20",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102023080202425536&currentFolder=/products/iot-solution/iot-platform/numaker-iiot-nuc980g2/%20"
  }
};
