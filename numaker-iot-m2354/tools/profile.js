"use strict";

module.exports = {
  "source": "numaker-iot-m2354",
  "deployment": "numaker-iot-m2354",
  "boardJson": "build-data/NUMAKER-IOT-M2354_V1.1-VX.ibom.json",
  "pcbSource": "source/NUMAKER-IOT-M2354_V1.1-VX.asc",
  "bomSource": "source/NUMAKER-IOT-M2354_V1.1_BOM.xlsx",
  "importBom": false,
  "boardMetadata": {
    "title": "NuMaker-IoT-M2354",
    "revision": "V1.1"
  },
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
  "settingsSource": "tools/power_on_settings.json",
  "product": "NuMaker-IoT-M2354",
  "shortName": "IoT-M2354",
  "revision": "V1.1",
  "familyLabel": "NuMaker-IoT · Hardware configuration",
  "pageHeading": "ICP 與 VCOM 設定",
  "subtitle": "V1.1 · M2354KJFAE / Nu-Link2-Me V1.0",
  "scenarioHeading": "ICP 燒錄",
  "storageLabel": "目標裝置",
  "switchHeading": "Nu-Link2-Me VCOM",
  "bootSwitch": "ICESW2",
  "signals": [
    "P125 / TX",
    "P126 / RX",
    "--",
    "MSG_EN"
  ],
  "switchOnLabel": "ON = 開關導通",
  "switchOffLabel": "OFF = 開關斷開",
  "switchNotice": "依手冊 p.26、29，ICESW2 第 1、2 位 ON 啟用 PB9 / UART0_TXD、PB8 / UART0_RXD VCOM；第 3、4 位保留實際設定，不作開機來源。",
  "customNotice": "VCOM 通路未完整啟用：請核對第 1、2 位。",
  "names": {
    "LEDG1": "板上指示 LED",
    "LEDR1": "板上指示 LED",
    "NU1": "UNO 相容擴充",
    "U14": "RS485 收發器",
    "NU4": "UNO 相容擴充",
    "NU3": "UNO 相容擴充",
    "NU2": "UNO 相容擴充",
    "ICEJ3": "Nu-Link USB",
    "ICEJPR1": "Nu-Link 電源焊接選擇",
    "ICEJPR2": "Nu-Link 電源焊接選擇",
    "ICESW1": "Nu-Link 離線 ICP 按鍵",
    "ICESW2": "Nu-Link VCOM 開關",
    "ICEUP1": "Nu-Link 穩壓器",
    "ICEUP2": "Nu-Link 穩壓器",
    "JP1": "電源接點",
    "VREF1": "外部 ADC 參考",
    "SW2": "按鍵／電源控制",
    "JP2": "共同接地接點",
    "ICEU2": "Nu-Link SPI 儲存",
    "SW1": "目標 MCU Reset",
    "AMMETER": "MCU 電流量測",
    "VDDIO": "I/O 電源域接點",
    "R16": "電流量測旁路",
    "U4": "IoT-M2354 target MCU",
    "J2": "功能擴充接點 J2",
    "JP7": "CAN 匯流排",
    "JP8": "RS485 匯流排",
    "U11": "環境感測器",
    "U13": "CAN 收發器",
    "SW5": "Wi-Fi 韌體更新按鍵",
    "SW8": "Wi-Fi 電源開關",
    "SW9": "LoRa 電源開關",
    "U21": "Wi-Fi 電源電路",
    "U22": "LoRa 電源電路",
    "CON3": "外部電源接點",
    "JP10": "共同接地接點",
    "JP9": "功能擴充接點 JP9",
    "J10": "天線相關接點",
    "SW10": "使用者按鍵",
    "U9": "Wi-Fi 模組",
    "U10": "LoRa 模組",
    "ICES0": "Nu-Link 狀態 LED",
    "ICES1": "Nu-Link 狀態 LED",
    "ICES2": "Nu-Link 狀態 LED",
    "ICES3": "Nu-Link 狀態 LED",
    "MBUS1": "mikroBUS 擴充",
    "ICEU1": "Nu-Link 除錯 MCU"
  },
  "icons": {
    "ICESW2": "cpu",
    "ICEJ3": "usb",
    "U4": "cpu",
    "SW1": "rotate-ccw"
  },
  "markerOffsets": {
    "ICESW2": {
      "x": 0,
      "y": -14
    }
  },
  "storage": [
    {
      "id": "flash",
      "label": "IoT-M2354 · ICP",
      "caption": "IoT-M2354 目標 MCU",
      "ref": "U4"
    }
  ],
  "modes": [
    {
      "id": "program",
      "label": "ICP 燒錄 / VCOM",
      "caption": "Nu-Link2-Me · UART0 VCOM"
    }
  ],
  "downloadRef": "ICEJ3",
  "downloadCable": "Micro-USB",
  "connections": [
    {
      "icon": "usb",
      "name": "Nu-Link2-Me · ICP",
      "detail": "PC 以 Micro-USB 線連接 Nu-Link2-Me 的 ICEJ3。",
      "refs": [
        "ICEJ3"
      ]
    },
    {
      "icon": "usb",
      "name": "Debug Console · UART0 VCOM",
      "detail": "第 1、2 位 ON；U4 P125 TX / P126 RX 接 Nu-Link，鮑率與格式依韌體。",
      "refs": [
        "ICESW2"
      ]
    },
    {
      "icon": "rotate-ccw",
      "name": "目標 MCU Reset",
      "detail": "SW1 接至目標 P64 / nRESET。",
      "refs": [
        "SW1"
      ]
    }
  ],
  "connectionSubtitle": "Nu-Link2-Me / Micro-USB / UART0",
  "connectionNotice": "採 IoT-M2354U/C 共用手冊，實際無線模組型號／裝配需核對；目標 MCU 為 U4，不是一般 M2354 的 U1。LED 圖文與 ICEU2 標號有舊字樣，依實際 PCB 網路核對。 ICP/VCOM 接 ICEJ3，與目標 USB 分開；手冊終端設定為示例，實際依韌體。",
  "flashingSteps": [
    {
      "text": "依匹配的使用者手冊確認供電與隔離，ICESW2 第 1、2 位 ON，第 3、4 位保留實際設定。",
      "ref": "ICESW2"
    },
    {
      "text": "PC 連接 Nu-Link USB 接頭並安裝對應驅動，確認 VCOM 與目標裝置。",
      "ref": "ICEJ3"
    },
    {
      "text": "使用匹配的 BSP、IDE／官方工具進行 SWD 偵錯或 ICP；離線燒錄前須先準備離線資料。",
      "ref": "U4"
    }
  ],
  "flashingNote": "設定來源為保留的板卡使用者手冊；驅動、BSP、工具與映像需另備，未進行實機認證。",
  "frontLabel": "正面 · IoT-M2354 / Nu-Link2-Me",
  "backLabel": "背面 · V1.1",
  "frontNote": "ICEJ3、ICESW2、U4 與 SW1 皆位於正面。",
  "backNote": "背面依實際翻板方向鏡射顯示。",
  "boardSource": "位置依 IoT 版 PADS V10 BASIC 板檔，板圖由 Gerber 渲染；BOM 原檔保留但未匯入數值。",
  "markerRefs": [
    "ICESW2",
    "ICEJ3",
    "U4",
    "SW1"
  ],
  "flashingHeading": "燒錄與偵錯接線",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG1320210728155203",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL1020211126143351",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL1020211126143351"
  }
};
