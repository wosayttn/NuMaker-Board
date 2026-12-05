"use strict";

module.exports = {
  "source": "numaker-hmi-n9h26",
  "deployment": "numaker-hmi-n9h26",
  "boardJson": "build-data/N9H26.ibom.json",
  "pcbSource": "source/NUMAKER-HMI-N9H26_V31.asc",
  "bomSource": "source/NK-N9H26 3ND BOM X 100.xls",
  "importBom": false,
  "boardMetadata": {
    "title": "NuMaker-HMI-N9H26",
    "revision": "V3.1"
  },
  "settingsSource": "tools/power_on_settings.json",
  "rendering": {
    "mode": "gerber",
    "gerberDir": "source/Gerber",
    "outputDir": "power-on-assets",
    "camOffsetMm": 254,
    "alignmentSampling": "all-pads"
  },
  "product": "NuMaker-HMI-N9H26",
  "shortName": "N9H26",
  "revision": "V3.1",
  "familyLabel": "ARM9 · N9H26K61N",
  "subtitle": "主板 V3.1 · User Manual Rev1.00 · JP1 Normal / USB Recovery",
  "bootSwitch": "JP1",
  "signals": [
    "ND0 / CHIPCFG0"
  ],
  "controlType": "jumper",
  "switchHeading": "啟動跳線",
  "switchOnLabel": "短接 1-2 · Recovery",
  "switchOffLabel": "開路 · Normal",
  "names": {
    "JP1": "Normal / Recovery 跳線",
    "U9": "N9H26K61N 主處理器",
    "CON2": "USB Device / Recovery",
    "CON3": "+5V DC 電源輸入",
    "CON8": "UART0 RS-232 DB9",
    "U8": "RS-232 收發器",
    "CON1": "USB Host Type-A",
    "J1": "USB Host 電源使能選擇",
    "U1": "USB Host 電源開關",
    "CON4": "SD0 microSD / TF 卡槽",
    "U6": "SPI Flash 16腳位置",
    "U7": "SPI Flash 8腳位置",
    "CON5": "LCD / 擴充組合接頭",
    "JP2": "GPIO 擴充接頭",
    "CON6": "SPI-to-UART 擴充接頭",
    "CON7": "主 CPU JTAG 接頭",
    "S8": "系統 Reset 按鍵",
    "S7": "RTC 喚醒按鍵",
    "J2": "功率放大器喇叭輸出",
    "U10": "音訊功率放大器",
    "M1": "麥克風輸入",
    "S1": "矩陣按鍵 S1",
    "S2": "矩陣按鍵 S2",
    "S3": "矩陣按鍵 S3",
    "S4": "矩陣按鍵 S4",
    "S5": "矩陣按鍵 S5",
    "S6": "矩陣按鍵 S6",
    "TP1": "記憶體電源測點",
    "TP2": "5V 輸入測點",
    "TP3": "電源使能測點",
    "TP4": "RTC 電源測點",
    "TP5": "核心電源測點",
    "TP6": "I/O 電源測點",
    "TP9": "類比地測點",
    "X1": "RTC 晶體",
    "X2": "12MHz 系統晶體",
    "LED1": "電源指示燈"
  },
  "icons": {
    "JP1": "cpu",
    "CON2": "usb",
    "CON3": "plug",
    "CON8": "cable",
    "CON4": "memory-stick",
    "U9": "cpu",
    "U6": "memory-stick",
    "S8": "rotate-ccw",
    "S7": "power",
    "CON5": "monitor",
    "CON1": "usb",
    "J2": "volume-2"
  },
  "markerRefs": [
    "JP1",
    "CON2",
    "CON3",
    "CON8",
    "CON4",
    "U9",
    "U6",
    "S8",
    "S7",
    "CON5",
    "CON1",
    "J2"
  ],
  "markerOffsets": {
    "S7": {
      "x": 48,
      "y": 20
    }
  },
  "storageLabel": "啟動條件",
  "storage": [
    {
      "id": "normal",
      "label": "Normal · SD → SPI → USB",
      "caption": "JP1 開路時依手冊順序嘗試開機，不是三種獨立的來源選擇",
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
      "label": "USB Recovery",
      "caption": "JP1 1-2 短接"
    }
  ],
  "downloadRef": "CON2",
  "downloadCable": "Micro-USB",
  "connectionSubtitle": "5V DC / USB Device / RS-232",
  "connections": [
    {
      "icon": "plug",
      "name": "主電源 · +5V DC",
      "detail": "CON3 接正確極性的5V電源；手冊照片的電源S3標示與保留PCB不一致，不把矩陣S3當電源開關。",
      "refs": [
        "CON3"
      ]
    },
    {
      "icon": "usb",
      "name": "USB Device · Recovery",
      "detail": "CON2 實際為 Micro-AB 封裝，手冊稱 Mini USB；依實裝接頭選線，不接 CON1 Host。",
      "refs": [
        "CON2",
        "JP1"
      ]
    },
    {
      "icon": "cable",
      "name": "UART0 · RS-232",
      "detail": "CON8 DB9 經 U8 轉換，並非 USB VCOM；終端機設定應配合實際韌體。",
      "refs": [
        "CON8",
        "U8"
      ]
    },
    {
      "icon": "memory-stick",
      "name": "Normal 啟動條件",
      "detail": "JP1 開路：SD→SPI→USB；核對 CON4 的卡片及實裝 SPI。不能保證任一映像能啟動。",
      "refs": [
        "JP1",
        "CON4",
        "U6",
        "U7"
      ]
    },
    {
      "icon": "usb",
      "name": "USB Host",
      "detail": "CON1 為 Type-A Host；J1 決定供電開關使能來源，不是 Recovery 接頭。",
      "refs": [
        "CON1",
        "J1"
      ]
    }
  ],
  "switchNotice": "JP1 不是 DIP：短接1-2是USB Recovery，開路為Normal（SD→SPI→USB）。更動前關閉電源，不將其他型號的多位開關設定套用到本板。",
  "connectionNotice": "CON2 依保留PCB為 Micro-AB，與手冊 Mini USB 文字不同。手冊將電源開關標S3，但PCB S3為矩陣按鍵；TP7/TP8未在保留板檔解析到。CON5 部分供電／腳位表亦與PCB有差異，請查看元件說明。",
  "flashingHeading": "USB Recovery 接線",
  "flashingSteps": [
    {
      "text": "關閉板子電源，將 JP1 的1-2短接，選 Recovery。",
      "ref": "JP1"
    },
    {
      "text": "使用正確極性的 +5V DC 電源接 CON3，核對實板供電狀態。",
      "ref": "CON3"
    },
    {
      "text": "PC 接 CON2 USB Device；依實裝 Micro-AB 接頭選擇適用線材，不接 CON1 Host。",
      "ref": "CON2"
    },
    {
      "text": "使用適用 N9H26 的 BSP／下載工具及已確認映像；手冊未提供可直接採用的燒錄位址、擦寫選項或映像檔名。"
    },
    {
      "text": "完成後關閉電源，移除 JP1 短路帽，依 Normal 的 SD→SPI→USB 順序重新上電。",
      "ref": "JP1"
    },
    {
      "text": "UART0除錯使用相容RS-232介面接CON8；速率與格式依實際韌體，不推定固定115200。",
      "ref": "CON8"
    }
  ],
  "flashingNote": "依使用者同意，以 Rev1.00 手冊及PCB取代未提供的上電文字檔。只提供有來源的 Normal／USB Recovery，不捏造獨立NAND/eMMC開機。LCD子板保留於原始ZIP，本頁只定位主板。",
  "frontLabel": "PADS F · LCD/擴充/矩陣按鍵",
  "backLabel": "PADS B · CPU/JP1/外部接頭",
  "frontNote": "主板正面為 CON5、CON6、JP2 與 S1~S6；不是完整子板組合照片。",
  "backNote": "主板背面依實際翻板方向鏡射。完整焊盤對位含安裝孔：H1~H4不在遮罩開孔內，已記錄而未隱藏。",
  "boardSource": "原始 PADS 與 V3.1 Gerber 定位；功能依 Rev1.00 手冊及電路圖。下載包V1.01不等於PCB版本。",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG1320220328153029&currentFolder=/products/gui-solution/gui-platform/numaker-hmi-n9h26/",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL1020220422115234&currentFolder=/products/gui-solution/gui-platform/numaker-hmi-n9h26/",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL1020220422115234&currentFolder=/products/gui-solution/gui-platform/numaker-hmi-n9h26/"
  }
};
