"use strict";

module.exports = {
  "source": "numaker-iot-ma35d03f80",
  "boardJson": "build-data/NUMAKER-IOT-MA35D03F80_V11.ibom.json",
  "pcbSource": "source/NUMAKER-IOT-MA35D03F80_V11.asc",
  "bomSource": "source/BOM_NuMaker-IOT-MA35D03F80_V11_20250515.xls",
  "importBom": true,
  "rendering": {
    "mode": "gerber",
    "gerberDir": "source/Gerber",
    "outputDir": "power-on-assets",
    "camOffsetMm": 254
  },
  "settingsSource": "tools/power_on_settings.json",
  "deployment": "numaker-iot-ma35d03f80",
  "filename": "numaker-iot-ma35d03f80-powner-on-setting.html",
  "product": "NuMaker-IoT-MA35D03F80",
  "shortName": "MA35D03F80",
  "revision": "V1.1",
  "subtitle": "V1.1 · A1 20250514 · BOM MCU MA35D03F864C",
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
    "R252": "焊接路由選項 R252",
    "U16": "功能介面 U16",
    "LEDY1": "板上指示燈 LEDY1",
    "U6": "電源轉換 U6",
    "R253": "焊接路由選項 R253",
    "U2": "電源轉換 U2",
    "J72": "USB0 強制 Host 跳線",
    "CON3": "USB0 Host/Device",
    "U1": "MA35D0 主處理器",
    "LEDR1": "板上指示燈 LEDR1",
    "LEDG1": "板上指示燈 LEDG1",
    "J10": "RTC 電池接點",
    "SW2": "Reset",
    "SW1": "RTC Wakeup",
    "U11": "1.8V QSPI0 SPI NAND",
    "U25": "功能介面 U25",
    "J14": "主 MPU SWD",
    "SW7": "開機 DIP SW7",
    "J63": "UART6 接收路徑選擇",
    "CON32": "SD1 標準 SD",
    "CON8": "耳機音訊",
    "U21": "音訊 Codec",
    "J73": "喇叭輸出",
    "J16": "NUC123 ICE",
    "U24": "NUC123 VCOM MCU",
    "CON9": "UART0 VCOM",
    "SW5": "功能介面 SW5",
    "SW4": "功能介面 SW4",
    "SW3": "功能介面 SW3",
    "U52": "功能介面 U52",
    "U7": "CAN 收發器",
    "CON37": "第二組 Ethernet RJ45",
    "CON7": "Ethernet RJ45",
    "U43": "功能介面 U43",
    "U12": "平行 NAND",
    "J37": "功能介面 J37",
    "CON13": "功能介面 CON13",
    "U17": "功能介面 U17",
    "J2": "CAN 匯流排",
    "CON34": "SD0 microSD",
    "J68": "UART16 接收路徑選擇",
    "J65": "UART16 RS485",
    "J71": "UART6 RS485",
    "J75": "功能介面 J75",
    "J76": "功能介面 J76",
    "U44": "功能介面 U44",
    "U53": "功能介面 U53",
    "U51": "功能介面 U51",
    "CON1": "USB-C 5V 電源",
    "U50": "功能介面 U50",
    "CON24": "UART6 RS232",
    "CON25": "UART16 RS232",
    "U20": "功能介面 U20",
    "J35": "功能介面 J35"
  },
  "icons": {
    "SW7": "cpu",
    "J63": "cable",
    "CON1": "power",
    "CON3": "usb",
    "CON9": "usb",
    "CON7": "network",
    "CON37": "network",
    "CON32": "memory-stick",
    "CON34": "memory-stick",
    "U11": "memory-stick",
    "U12": "memory-stick",
    "SW2": "rotate-ccw"
  },
  "markerOffsets": {
    "J63": {
      "x": 0,
      "y": 18
    }
  },
  "storage": [
    {
      "id": "sd0",
      "label": "microSD · SD0",
      "caption": "手冊快速啟動範例 · CON34",
      "ref": "CON34"
    },
    {
      "id": "spinand",
      "label": "SPI NAND · QSPI0",
      "caption": "QSPI0 Flash · 1-bit",
      "ref": "U11"
    },
    {
      "id": "sd1",
      "label": "SD 卡 · SD1",
      "caption": "SD1 大卡槽 · 4-bit",
      "ref": "CON32"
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
      "ref": "CON3"
    }
  ],
  "downloadRef": "CON3",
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
      "detail": "Micro-USB · HSUSB0 資料接頭",
      "refs": [
        "CON3"
      ]
    },
    {
      "icon": "usb",
      "name": "VCOM · UART0",
      "detail": "Micro-USB · VCOM_D+ / VCOM_D- · 115200 8N1",
      "refs": [
        "CON9"
      ]
    },
    {
      "icon": "network",
      "name": "LAN · RJ45",
      "detail": "兩個 RJ45 接頭均位於正面",
      "refs": [
        "CON7",
        "CON37"
      ]
    },
    {
      "icon": "memory-stick",
      "name": "SD1 · SD 大卡槽",
      "detail": "本頁 SD1 / 4-bit 預設對應此卡槽",
      "refs": [
        "CON32"
      ]
    },
    {
      "icon": "memory-stick",
      "name": "SD0 · microSD",
      "detail": "小卡槽屬於 SD0，不是本頁 SD1 預設",
      "refs": [
        "CON34"
      ]
    },
    {
      "icon": "cable",
      "name": "RS-232 SOL · J63",
      "detail": "1-2 短接：UART6_RXD 接 RS-232；第 3 腳接 RS-485",
      "refs": [
        "J63"
      ]
    }
  ],
  "connectionNotice": "RS-232 SOL 依原文需短接 J63 的 1-2 腳。SD1 請插 CON32，CON34 為 SD0；本板 SD 8-bit 不支援。NuWriter 接 CON3，勿接 VCOM 的 CON9。 依 MA35D0-A1 手冊（檔名 Rev1.03，但文件封面實為 Rev1.02）核對。SPI NAND 的 QSPI0 為 1.8V，舊預設 PG1 已修正；p.19/20 的『只有 SD0』與 p.25/26 的 SD1 不符，保留兩個實際卡槽。手冊型號／電壓／部分路由與保留 V1.1 PCB 有差異，依實板確認。",
  "frontLabel": "元件面 · V1.1",
  "backLabel": "背面 · V1.1",
  "frontNote": "SW7、J63、USB、RJ45 與兩個 SD 卡槽均在正面。",
  "backNote": "背面依實際翻板方向鏡射；本頁操作元件都位於正面。",
  "boardSource": "位置依 MA35D03F80 V1.1 PADS / BOM；板圖由 Gerber 遮罩與絲印渲染，1,823 個 SMD 焊墊中心已核對。BOM 有缺值與一筆封裝名稱差異，詳見 README。",
  "markerRefs": [
    "SW7",
    "J63",
    "CON1",
    "CON3",
    "CON9",
    "CON7",
    "CON37",
    "CON32",
    "CON34",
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
      "caption": "下載一律接 CON3 / USB0 Device，非選定來源接頭"
    }
  ],
  "switchNotice": "設定依手冊 p.18、19、20、21、27、28；未指定尾端欄位是可編輯基準，不是出廠裝配保證。依 MA35D0-A1 手冊（檔名 Rev1.03，但文件封面實為 Rev1.02）核對。SPI NAND 的 QSPI0 為 1.8V，舊預設 PG1 已修正；p.19/20 的『只有 SD0』與 p.25/26 的 SD1 不符，保留兩個實際卡槽。手冊型號／電壓／部分路由與保留 V1.1 PCB 有差異，依實板確認。",
  "flashingHeading": "啟動與 USB 下載接線",
  "flashingSteps": [
    {
      "text": "依手冊核對供電、實際儲存裝置與映像；USB 下載選 USB Device，不強制 Host。",
      "ref": "SW7"
    },
    {
      "text": "PC 接目標 USB0 CON3，而非 Console/VCOM 接頭。",
      "ref": "CON3"
    },
    {
      "text": "使用另備的官方 NuWriter 工具與相容映像，依對應工具文件操作；本頁不產生未經手冊確認的批次命令。"
    }
  ],
  "flashingNote": "來源為保留的板卡使用者手冊；工具、驅動與映像需另備。Secure Boot DIP 不表示可解除 OTP／金鑰或已完成安全配置。",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG132024030709082445&currentFolder=/products/microprocessors/arm-cortex-a35-mpus/ma35d0-industrial-edge-device-series/",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102024040907233501&currentFolder=/products/microprocessors/arm-cortex-a35-mpus/ma35d0-industrial-edge-device-series/",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102024040907233501&currentFolder=/products/microprocessors/arm-cortex-a35-mpus/ma35d0-industrial-edge-device-series/"
  }
};
