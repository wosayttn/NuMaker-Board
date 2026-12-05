"use strict";

module.exports = {
  "source": "numaker-iot-ma35d05ki1",
  "boardJson": "build-data/NUMAKER_IOT_MA35D05KI1_V10.ibom.json",
  "pcbSource": "source/NUMAKER_IOT_MA35D05KI1_V10.asc",
  "bomSource": "source/BM_NUMAKER_IOT_MA35D05KI1_V10.xls",
  "importBom": false,
  "rendering": {
    "mode": "retained",
    "outputDir": "power-on-assets"
  },
  "settingsSource": "tools/power_on_settings.json",
  "deployment": "numaker-iot-ma35d05ki1",
  "filename": "numaker-iot-ma35d05ki1-powner-on-setting.html",
  "product": "NuMaker-IoT-MA35D05KI1",
  "shortName": "MA35D05KI1",
  "revision": "V1.0",
  "subtitle": "V1.0 · QSPI0 SPI NAND / SD1 microSD",
  "bootSwitch": "SW2",
  "signals": [
    "PG0",
    "PG2",
    "PG3",
    "PG4",
    "PG6",
    "USB0 ID"
  ],
  "names": {
    "LED1": "板上指示燈 LED1",
    "U1": "MA35D0 主處理器",
    "U5": "RGMII PHY",
    "SW1": "PMIC Reset",
    "SW2": "開機 DIP SW2",
    "CON6": "USB1 Host",
    "LED2": "板上指示燈 LED2",
    "SW3": "使用者按鍵",
    "CON3": "GPIO / SWJ 擴充",
    "U2": "PMIC 電源管理",
    "CON1": "USB-C 5V / 2A 電源",
    "CON5": "USB0 Host/Device",
    "CON2": "GPIO / UART0 擴充",
    "R50": "PG4 / Reset 路由改裝條件",
    "CON4": "SD1 microSD",
    "U4": "整合變壓器 RJ45",
    "U3": "1.8V QSPI0 SPI NAND"
  },
  "icons": {
    "SW2": "cpu",
    "CON1": "power",
    "CON2": "usb",
    "CON5": "usb",
    "U4": "network",
    "CON4": "memory-stick",
    "U3": "memory-stick",
    "SW1": "rotate-ccw"
  },
  "storage": [
    {
      "id": "spinand",
      "label": "SPI NAND · QSPI0",
      "caption": "QSPI0 Flash",
      "ref": "U3"
    },
    {
      "id": "sd1",
      "label": "microSD · SD1",
      "caption": "SD1 卡槽",
      "ref": "CON4"
    },
    {
      "id": "usb",
      "label": "USB Device",
      "caption": "CON5 · USB0 Device",
      "ref": "CON5"
    },
    {
      "id": "usbh0",
      "label": "USB Host0 · 條件式",
      "caption": "先核對 R50 改裝及線材，非現成保證",
      "ref": "CON5"
    }
  ],
  "downloadRef": "CON5",
  "downloadCable": "Micro-USB",
  "connections": [
    {
      "icon": "power",
      "name": "USB-C · 5V 電源",
      "detail": "板檔網路：USB_C_5VIN",
      "refs": [
        "CON1"
      ]
    },
    {
      "icon": "usb",
      "name": "USB0 · NuWriter",
      "detail": "Micro-USB · Device 下載接頭",
      "refs": [
        "CON5"
      ]
    },
    {
      "icon": "network",
      "name": "LAN · RJ45",
      "detail": "接本地路由器 / 交換器 · DHCP",
      "refs": [
        "U4"
      ]
    },
    {
      "icon": "memory-stick",
      "name": "microSD · SD1",
      "detail": "卡槽位於背面",
      "refs": [
        "CON4"
      ]
    },
    {
      "icon": "usb",
      "name": "UART0 · Debug Console",
      "detail": "USB2UART dongle 接 CON2：PE14 (TXD)、PE15 (RXD)、VSS · 115200 8N1。",
      "refs": [
        "CON2"
      ]
    }
  ],
  "connectionNotice": "電源接 CON1；NuWriter 接 USB0 的 CON5，勿接 UART / VCOM。 依 MA35D0-A2 Rev1.01 手冊核對。SW2.6 ON 是 USB0 ID 拉低強制 Host、OFF 才是不強制角色；USB Device 下載預設已修正為 OFF。USB Host0 開機需按手冊移除 R50 並核對保留 V1.0 PCB 的實際 Reset/PG4 路由。此板只有 SD1 microSD、SPI NAND 1-bit，無已實裝 NAND/eMMC。",
  "frontLabel": "元件面 · V1.0",
  "backLabel": "背面 · microSD SD1",
  "frontNote": "microSD 卡槽 CON4 位於背面。",
  "backNote": "CON4 為 microSD 卡槽；背面依實際翻板方向鏡射顯示。",
  "boardSource": "位置依 PADS 板檔及 BOM；板圖由 InteractiveHtmlBom 渲染。",
  "markerRefs": [
    "SW2",
    "CON1",
    "CON2",
    "CON5",
    "U4",
    "CON4",
    "U3",
    "SW1"
  ],
  "modes": [
    {
      "id": "boot",
      "label": "來源開機",
      "caption": "依手冊與已備妥的映像"
    },
    {
      "id": "download",
      "label": "USB Device 下載",
      "caption": "下載一律接 CON5 / USB0 Device，非選定來源接頭"
    }
  ],
  "switchNotice": "設定依手冊 p.11、12、13、14、18、19；未指定尾端欄位是可編輯基準，不是出廠裝配保證。依 MA35D0-A2 Rev1.01 手冊核對。SW2.6 ON 是 USB0 ID 拉低強制 Host、OFF 才是不強制角色；USB Device 下載預設已修正為 OFF。USB Host0 開機需按手冊移除 R50 並核對保留 V1.0 PCB 的實際 Reset/PG4 路由。此板只有 SD1 microSD、SPI NAND 1-bit，無已實裝 NAND/eMMC。",
  "flashingHeading": "啟動與 USB 下載接線",
  "flashingSteps": [
    {
      "text": "依手冊核對供電、實際儲存裝置與映像；USB 下載選 USB Device，不強制 Host。",
      "ref": "SW2"
    },
    {
      "text": "PC 接目標 USB0 CON5，而非 Console/VCOM 接頭。",
      "ref": "CON5"
    },
    {
      "text": "使用另備的官方 NuWriter 工具與相容映像，依對應工具文件操作；本頁不產生未經手冊確認的批次命令。"
    }
  ],
  "flashingNote": "來源為保留的板卡使用者手冊；工具、驅動與映像需另備。Secure Boot DIP 不表示可解除 OTP／金鑰或已完成安全配置。",
  "switchOnLabel": "ON = 第 1-5 位 PG 拉高；第 6 位 USB ID 拉低",
  "switchOffLabel": "OFF = 第 1-5 位 PG 拉低；第 6 位不強制 USB 角色",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG132026071308553151&currentFolder=/products/microprocessors/arm-cortex-a35-mpus/ma35d0-industrial-edge-device-series/&t=1791964657",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102026071308103070&currentFolder=/products/microprocessors/arm-cortex-a35-mpus/ma35d0-industrial-edge-device-series/&t=1791964717",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102026071308103070&currentFolder=/products/microprocessors/arm-cortex-a35-mpus/ma35d0-industrial-edge-device-series/&t=1791964717"
  }
};
