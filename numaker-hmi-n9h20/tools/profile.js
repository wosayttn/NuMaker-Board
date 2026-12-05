"use strict";

module.exports = {
  "source": "numaker-hmi-n9h20",
  "deployment": "numaker-hmi-n9h20",
  "boardJson": "build-data/N9H20.ibom.json",
  "pcbSource": "source/NK-N9H20_V2.0.asc",
  "bomSource": "source/NK-N9H20_V2.0 BOM.xls",
  "importBom": false,
  "boardMetadata": {
    "title": "NuMaker-HMI-N9H20",
    "revision": "V2.0"
  },
  "settingsSource": "tools/power_on_settings.json",
  "rendering": {
    "mode": "gerber",
    "gerberDir": "source/Gerber",
    "outputDir": "power-on-assets",
    "camOffsetMm": 254
  },
  "product": "NuMaker-HMI-N9H20",
  "shortName": "N9H20",
  "revision": "V2.0",
  "familyLabel": "ARM9 · N9H20K51N",
  "subtitle": "主板 V2.0 · User Manual Rev1.01 · JP1 Normal / USB Booting",
  "bootSwitch": "JP1",
  "signals": [
    "JP1 1-2"
  ],
  "controlType": "jumper",
  "switchHeading": "啟動跳線",
  "switchOnLabel": "短接 1-2 · USB",
  "switchOffLabel": "開路 · Normal",
  "names": {
    "JP1": "Normal / USB 跳線",
    "U1": "N9H20K51N 主處理器",
    "CON6": "USB Device / USB Booting",
    "CON3": "+5V DC 電源輸入",
    "S3": "電源使能開關",
    "LED1": "電源指示燈",
    "CON11": "主 CPU JTAG",
    "CON12": "UART0 RS-232 DB9",
    "U9": "UART0 RS-232 收發器",
    "CON2": "SPI-to-UART 擴充接頭",
    "CON1": "LCD / CMOS 擴充接頭",
    "CON8": "SD0 microSD / TF 卡槽",
    "CON7": "另一組 SD 設計位置",
    "U6": "NAND Flash 設計位置",
    "U7": "SPI Flash 16腳位置",
    "U5": "SPI Flash 8腳位置",
    "U10": "音訊 Codec",
    "CON9": "耳機／Line 音訊插座",
    "JP2": "音訊 Auxiliary 輸出",
    "JP3": "音訊 Auxiliary 輸入",
    "JP4": "Codec 喇叭輸出",
    "M1": "麥克風 M1",
    "M2": "麥克風 M2",
    "SW3": "系統 Reset 按鍵",
    "K1": "矩陣按鍵 K1",
    "K2": "矩陣按鍵 K2",
    "K3": "矩陣按鍵 K3",
    "K4": "矩陣按鍵 K4",
    "K5": "矩陣按鍵 K5",
    "K6": "矩陣按鍵 K6",
    "CON4": "外部電池接頭 CON4",
    "CON5": "外部電池接頭 CON5",
    "U8": "音訊放大器",
    "X1": "RTC 晶體",
    "X2": "系統晶體位置"
  },
  "icons": {
    "JP1": "cpu",
    "U1": "cpu",
    "CON6": "usb",
    "CON3": "plug",
    "S3": "power",
    "CON12": "cable",
    "CON8": "memory-stick",
    "U6": "memory-stick",
    "U7": "memory-stick",
    "SW3": "rotate-ccw",
    "CON1": "monitor",
    "JP4": "volume-2"
  },
  "markerRefs": [
    "JP1",
    "U1",
    "CON6",
    "CON3",
    "S3",
    "CON12",
    "CON8",
    "U6",
    "U7",
    "SW3",
    "CON1",
    "JP4"
  ],
  "markerOffsets": {
    "JP1": {
      "x": -24,
      "y": -24
    },
    "S3": {
      "x": 48,
      "y": 20
    }
  },
  "storageLabel": "啟動條件",
  "storage": [
    {
      "id": "normal",
      "label": "Normal 模式",
      "caption": "JP1 開路；手冊未給各儲存來源的獨立選擇或完整優先順序",
      "ref": "JP1",
      "script": ""
    }
  ],
  "modes": [
    {
      "id": "boot",
      "label": "Normal 開機",
      "caption": "JP1 1-2 開路"
    },
    {
      "id": "download",
      "label": "USB Booting",
      "caption": "JP1 1-2 短接"
    }
  ],
  "downloadRef": "CON6",
  "downloadCable": "Micro-USB",
  "connectionSubtitle": "5V DC / USB Device / RS-232",
  "connections": [
    {
      "icon": "plug",
      "name": "主電源",
      "detail": "手冊列 CON3 5V DC、CON4/5 電池及USB VBUS供電路徑；接線前核對極性與實板電源，不任意並接多來源。",
      "refs": [
        "CON3",
        "S3",
        "CON4",
        "CON5"
      ]
    },
    {
      "icon": "usb",
      "name": "USB Device / USB Booting",
      "detail": "CON6 保留PCB為Micro-AB，手冊文字稱Mini USB；JP1短接選USB Booting，不是USB VCOM。",
      "refs": [
        "CON6",
        "JP1"
      ]
    },
    {
      "icon": "cable",
      "name": "UART0 RS-232",
      "detail": "CON12 DB9經U9收發器；不是TTL GPIO插座，序列速率與格式須配合實際韌體。",
      "refs": [
        "CON12",
        "U9"
      ]
    },
    {
      "icon": "memory-stick",
      "name": "板載儲存介面",
      "detail": "主板有SPI、NAND與SD相關設計；JP1只選Normal/USB，不捏造個別儲存開機預設。",
      "refs": [
        "U6",
        "U7",
        "U5",
        "CON8",
        "CON7"
      ]
    }
  ],
  "switchNotice": "手冊p.11：JP1 1-2開路為Normal，短接為USB Booting。沒有據此新增獨立SPI/NAND/eMMC選擇，也不照搬N9H26的Normal順序。",
  "connectionNotice": "CON6 依PCB為Micro-AB，與手冊Mini USB不同。手冊部分表格將SPI擴充CON2誤標CON1，將音訊Codec誤標U1；實際U1是主CPU、U10是Codec。腳位及裝配依實板確認。",
  "flashingHeading": "USB Booting 接線",
  "flashingSteps": [
    {
      "text": "關閉電源，將JP1的1-2短接，選擇手冊定義的USB Booting。",
      "ref": "JP1"
    },
    {
      "text": "核對CON3的5V輸入與S3供電狀態；若使用USB VBUS或電池路徑，先確認實板設計與隔離，不任意並接。",
      "ref": "CON3"
    },
    {
      "text": "PC接CON6 USB Device，依實裝Micro-AB接頭選Micro-USB線。",
      "ref": "CON6"
    },
    {
      "text": "使用符合N9H20的BSP／下載工具與已確認映像；此套手冊未提供可直接採用的映像檔名、燒錄位址或擦寫選項。"
    },
    {
      "text": "完成後關閉電源，移除JP1短路帽，再以Normal條件上電；實際啟動裝置與映像需另外確認。",
      "ref": "JP1"
    },
    {
      "text": "除錯Console使用相容RS-232介面接CON12，終端設定依實際韌體；不要當USB VCOM。",
      "ref": "CON12"
    }
  ],
  "flashingNote": "使用者同意以 Rev1.01 手冊及PCB取代未提供的上電文字檔。本頁只提供Normal/USB設定，不猜ROM啟動優先順序。LCD4.3與SPI2UART擴充屬獨立設計，本頁不偽造組合幾何。",
  "frontLabel": "PADS F · LCD/擴充/麥克風/按鍵",
  "backLabel": "PADS B · CPU/JP1/電源/儲存",
  "frontNote": "主板正面是CON1/CON2、M1/M2與K1~K6；不把子板同名元件混入主板。",
  "backNote": "背面依實際翻板方向鏡射；JP1是2針啟動跳線，其他S/SW焊接選項不是多位開機DIP。",
  "boardSource": "原始PADS與V2.0 Gerber定位，功能依 Rev1.01 手冊與電路圖核對。下載包V1.00不等於主板版本。",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG1320220325102946&currentFolder=/products/gui-solution/gui-platform/numaker-hmi-n9h20/",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL1020220422140823&currentFolder=/products/gui-solution/gui-platform/numaker-hmi-n9h20/",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL1020220422140823&currentFolder=/products/gui-solution/gui-platform/numaker-hmi-n9h20/"
  }
};
