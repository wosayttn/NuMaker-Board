"use strict";

module.exports = {
  "source": "numaker-iot-ma35d16fj87c",
  "boardJson": "build-data/NuMaker-IoT-MA35D16FJ0 V11-0618.ibom.json",
  "pcbSource": "source/NuMaker-IoT-MA35D16FJ0 V11-0618.asc",
  "bomSource": "source/BM_NUMAKER_IOT_MA35D16FJ0_V11.xls",
  "importBom": true,
  "rendering": {
    "mode": "gerber",
    "gerberDir": "source/Gerber",
    "outputDir": "power-on-assets",
    "camOffsetMm": 254
  },
  "settingsSource": "tools/power_on_settings.json",
  "deployment": "numaker-iot-ma35d16fj87c",
  "filename": "numaker-iot-ma35d16fj87c-powner-on-setting.html",
  "product": "NuMaker-IoT-MA35D16FJ87C",
  "shortName": "MA35D16FJ87C",
  "revision": "V1.1",
  "subtitle": "V1.1 · 板型 MA35D16FJ0 · MCU MA35D16FJ(I)87C",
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
  "names": {
    "J1": "RTC 電池接點",
    "SW1": "RTC Wakeup",
    "SW2": "Reset",
    "U9": "功能介面 U9",
    "NU2": "UNO 相容擴充 NU2",
    "U1": "MA35D1 主處理器",
    "U7": "功能介面 U7",
    "CON2": "5V 電源入口",
    "CON3": "功能介面 CON3",
    "CON12": "功能介面 CON12",
    "SW6": "功能介面 SW6",
    "SW5": "功能介面 SW5",
    "SW4": "功能介面 SW4",
    "SW3": "功能介面 SW3",
    "CON10": "USB0 Host/Device",
    "CON9": "UART0 VCOM",
    "NU3": "UNO 相容擴充 NU3",
    "NU4": "UNO 相容擴充 NU4",
    "NU1": "UNO 相容擴充 NU1",
    "LEDG1": "板上指示燈 LEDG1",
    "U11": "1.8V QSPI0 SPI NAND",
    "U14": "RGMII PHY",
    "J9": "NUC123 ICE",
    "J5": "功能介面 J5",
    "U16": "RMII PHY",
    "U12": "平行 NAND",
    "CON7": "RMII1 RJ45",
    "CON4": "功能介面 CON4",
    "U15": "Gigabit 變壓器",
    "LEDY1": "板上指示燈 LEDY1",
    "LEDR1": "板上指示燈 LEDR1",
    "CON6": "RGMII0 RJ45",
    "CON11": "功能介面 CON11",
    "CON5": "SD1 microSD",
    "J10": "功能介面 J10",
    "J7": "喇叭輸出",
    "R42": "焊接路由選項 R42",
    "U17": "網路變壓器",
    "U19": "NUC123 VCOM MCU",
    "U2": "電源轉換 U2",
    "U6": "電源轉換 U6",
    "R252": "焊接路由選項 R252",
    "R253": "焊接路由選項 R253",
    "U18": "音訊 Codec",
    "SW7": "開機 DIP SW7",
    "CON8": "耳機音訊"
  },
  "icons": {
    "SW7": "cpu",
    "CON2": "power",
    "CON9": "usb",
    "CON10": "usb",
    "CON6": "network",
    "CON7": "network",
    "CON5": "memory-stick",
    "U11": "memory-stick",
    "U12": "memory-stick",
    "SW2": "rotate-ccw"
  },
  "storage": [
    {
      "id": "spinand",
      "label": "SPI NAND · QSPI0",
      "caption": "QSPI0 Flash · 1-bit",
      "ref": "U11"
    },
    {
      "id": "sd1",
      "label": "microSD · SD1",
      "caption": "SD1 卡槽 · 4-bit",
      "ref": "CON5"
    },
    {
      "id": "nand",
      "label": "Raw NAND · NFI",
      "caption": "Raw NAND",
      "ref": "U12"
    },
    {
      "id": "spinor",
      "label": "SPI NOR · 條件式",
      "caption": "僅 IBR 編碼；須換料及電壓確認",
      "ref": "SW7"
    },
    {
      "id": "usb",
      "label": "USB Device",
      "caption": "USB0 Device",
      "ref": "CON10"
    }
  ],
  "downloadRef": "CON10",
  "downloadCable": "USB-C",
  "connections": [
    {
      "icon": "power",
      "name": "USB-C · 5V 電源",
      "detail": "板檔網路：USB_C_5VIN",
      "refs": [
        "CON2"
      ]
    },
    {
      "icon": "usb",
      "name": "USB0 · NuWriter",
      "detail": "USB-C · USB0_D+ / USB0_D-",
      "refs": [
        "CON10"
      ]
    },
    {
      "icon": "usb",
      "name": "VCOM · UART0",
      "detail": "USB-C · VCOM_D+ / VCOM_D- · 115200 8N1",
      "refs": [
        "CON9"
      ]
    },
    {
      "icon": "network",
      "name": "LAN · RJ45",
      "detail": "兩個 RJ45 接頭均位於背面",
      "refs": [
        "CON6",
        "CON7"
      ]
    },
    {
      "icon": "memory-stick",
      "name": "microSD · SD1",
      "detail": "卡槽位於背面",
      "refs": [
        "CON5"
      ]
    }
  ],
  "connectionNotice": "本板電源 CON2、VCOM CON9、USB0 CON10 均為 USB-C，與原文的 Micro-USB 描述不同。NuWriter 請接 CON10，勿接 CON9。 依 IoT-MA35D1-A1 Rev1.12 手冊核對，保留板檔為 V1.1；手冊另含 V2.4 支援 USB Host1 的新功能，不套用於此 V1.1。SPI NAND 預設 PG1 已修正為 1.8V。文件電源為 DC 插座，實際 CON2 為 USB-C；VCOM/USB0 亦依 PCB 接頭。沒有已實裝 eMMC，SD 卡不使用 8-bit。",
  "frontLabel": "元件面 · V1.1",
  "backLabel": "背面 · SD1 / RJ45",
  "frontNote": "microSD CON5、RJ45 CON6 / CON7 位於背面。",
  "backNote": "背面依實際翻板方向鏡射；CON5 為 SD1，CON6 / CON7 為 RJ45。",
  "boardSource": "位置依 MA35D16FJ0 V1.1 PADS / BOM；板圖由 Gerber 遮罩與絲印渲染，焊墊中心已交叉驗證。",
  "markerRefs": [
    "SW7",
    "CON2",
    "CON9",
    "CON10",
    "CON6",
    "CON7",
    "CON5",
    "U11",
    "U12",
    "SW2"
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
      "caption": "下載一律接 CON10 / USB0 Device，非選定來源接頭"
    }
  ],
  "switchNotice": "設定依手冊 p.11、12、13、14、25、26；未指定尾端欄位是可編輯基準，不是出廠裝配保證。依 IoT-MA35D1-A1 Rev1.12 手冊核對，保留板檔為 V1.1；手冊另含 V2.4 支援 USB Host1 的新功能，不套用於此 V1.1。SPI NAND 預設 PG1 已修正為 1.8V。文件電源為 DC 插座，實際 CON2 為 USB-C；VCOM/USB0 亦依 PCB 接頭。沒有已實裝 eMMC，SD 卡不使用 8-bit。",
  "flashingHeading": "啟動與 USB 下載接線",
  "flashingSteps": [
    {
      "text": "依手冊核對供電、實際儲存裝置與映像；USB 下載選 USB Device，不強制 Host。",
      "ref": "SW7"
    },
    {
      "text": "PC 接目標 USB0 CON10，而非 Console/VCOM 接頭。",
      "ref": "CON10"
    },
    {
      "text": "使用另備的官方 NuWriter 工具與相容映像，依對應工具文件操作；本頁不產生未經手冊確認的批次命令。"
    }
  ],
  "flashingNote": "來源為保留的板卡使用者手冊；工具、驅動與映像需另備。Secure Boot DIP 不表示可解除 OTP／金鑰或已完成安全配置。",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/export/resource-files/en-us--UM_NuMaker_IoT_MA35D1_A3_EN_Rev1.00.pdf",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102026041001571051&currentFolder=/products/microprocessors/arm-cortex-a35-mpus/ma35d1-high-performance-edge-iiot-series/",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102026041001571051&currentFolder=/products/microprocessors/arm-cortex-a35-mpus/ma35d1-high-performance-edge-iiot-series/"
  }
};
