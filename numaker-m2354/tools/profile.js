"use strict";

module.exports = {
  "source": "numaker-m2354",
  "deployment": "numaker-m2354",
  "boardJson": "build-data/NUMAKER-M2354_V1.1-VX.ibom.json",
  "pcbSource": "source/NUMAKER-M2354_V1.1-VX.asc",
  "bomSource": "source/NuMaker-M2354_V1.1_BOM.xlsx",
  "importBom": false,
  "boardMetadata": {
    "title": "NuMaker-M2354",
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
  "product": "NuMaker-M2354",
  "shortName": "M2354",
  "revision": "V1.1",
  "familyLabel": "NuMaker · Hardware configuration",
  "pageHeading": "ICP 與 VCOM 設定",
  "subtitle": "V1.1 · M2354KJFAE / Nu-Link2-Me V1.0",
  "scenarioHeading": "ICP 燒錄",
  "storageLabel": "目標裝置",
  "switchHeading": "Nu-Link2-Me VCOM",
  "bootSwitch": "ICESW2",
  "signals": [
    "P50 / TX",
    "P51 / RX",
    "--",
    "MSG_EN"
  ],
  "switchOnLabel": "ON = 開關導通",
  "switchOffLabel": "OFF = 開關斷開",
  "switchNotice": "依手冊 p.27、30，ICESW2 第 1、2 位 ON 啟用 PA7 / UART0_TXD、PA6 / UART0_RXD VCOM；第 3、4 位保留實際設定，不作開機來源。",
  "customNotice": "VCOM 通路未完整啟用：請核對第 1、2 位。",
  "names": {
    "NU4": "UNO 相容擴充",
    "JP8": "功能擴充接點 JP8",
    "JP7": "目標 USB／電源介面",
    "ICEUP1": "Nu-Link 穩壓器",
    "ICESW2": "Nu-Link VCOM 開關",
    "JP15": "電源接點",
    "JP14": "電源接點",
    "JP4": "共同接地接點",
    "NU1": "UNO 相容擴充",
    "NU3": "UNO 相容擴充",
    "SW1": "目標 MCU Reset",
    "U9": "microSD 卡槽",
    "NU2": "UNO 相容擴充",
    "SW2": "按鍵／電源控制",
    "R16": "電流量測旁路",
    "JP10": "共同接地接點",
    "JP11": "共同接地接點",
    "JP6": "功能擴充接點 JP6",
    "JP9": "功能擴充接點 JP9",
    "U1": "M2354 target MCU",
    "U10": "ESP-12 Wi-Fi 模組",
    "ICEJ3": "Nu-Link USB",
    "ICEU2": "Nu-Link SPI 儲存",
    "J5": "ESP-12 韌體更新接點",
    "AMMETER": "MCU 電流量測",
    "VDDIO": "I/O 電源域接點",
    "VREF1": "外部 ADC 參考",
    "ICES0": "Nu-Link 狀態 LED",
    "ICES1": "Nu-Link 狀態 LED",
    "ICES2": "Nu-Link 狀態 LED",
    "ICES3": "Nu-Link 狀態 LED",
    "J2": "目標 USB／電源介面",
    "ICEJPR2": "Nu-Link 電源焊接選擇",
    "ICEJPR1": "Nu-Link 電源焊接選擇",
    "ICEUP2": "Nu-Link 穩壓器",
    "ICESW1": "Nu-Link 離線 ICP 按鍵",
    "ICEU1": "Nu-Link 除錯 MCU"
  },
  "icons": {
    "ICESW2": "cpu",
    "ICEJ3": "usb",
    "U1": "cpu",
    "SW1": "rotate-ccw"
  },
  "storage": [
    {
      "id": "flash",
      "label": "M2354 · ICP",
      "caption": "M2354 目標 MCU",
      "ref": "U1"
    }
  ],
  "modes": [
    {
      "id": "program",
      "label": "ICP 燒錄 / VCOM",
      "caption": "Nu-Link2-Me · VCOM"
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
      "name": "Debug Console · VCOM",
      "detail": "第 1、2 位 ON，接通 P50 TX / P51 RX；GPIO 多功能、鮑率與格式依韌體。",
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
  "connectionSubtitle": "Nu-Link2-Me / Micro-USB / VCOM",
  "connectionNotice": "手冊 Rev 1.00 的 ICEU2 MCU 標號與 PCB 不符；PCB 的 ICEU2 為 SPI 儲存，除錯 MCU 另依 ICEU1。SW1 是 Reset，SW2 是使用者鍵，不是 VCOM；擴充腳以 V1.1 板檔核對。 ICP/VCOM 接 ICEJ3，與目標 USB 分開；手冊終端設定為示例，實際依韌體。",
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
      "ref": "U1"
    }
  ],
  "flashingNote": "設定來源為保留的板卡使用者手冊；驅動、BSP、工具與映像需另備，未進行實機認證。",
  "frontLabel": "正面 · M2354 / Nu-Link2-Me",
  "backLabel": "背面 · V1.1",
  "frontNote": "ICEJ3、ICESW2、U1 與 SW1 皆位於正面。",
  "backNote": "背面依實際翻板方向鏡射顯示。",
  "boardSource": "位置依 PADS V10 BASIC 板檔，板圖由 Gerber 渲染；BOM 原檔保留但未匯入數值。",
  "markerRefs": [
    "ICESW2",
    "ICEJ3",
    "U1",
    "SW1"
  ],
  "flashingHeading": "燒錄與偵錯接線",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=EV0120201230182459",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL1020201102161956",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL1020201102161956"
  }
};
