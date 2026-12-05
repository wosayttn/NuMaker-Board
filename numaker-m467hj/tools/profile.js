"use strict";

module.exports = {
  "source": "numaker-m467hj",
  "deployment": "numaker-m467hj",
  "boardJson": "build-data/NUMAKER-M467HJ_V1.0_LAYOUT-VX24.ibom.json",
  "pcbSource": "source/NUMAKER-M467HJ_V1.0_LAYOUT-VX24.asc",
  "bomSource": "source/NUMAKER-M467HJ_V1.0_BOM.xlsx",
  "importBom": false,
  "boardMetadata": {
    "title": "NuMaker-M467HJ",
    "revision": "V1.0"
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
        "mask": "sm004028.pho",
        "silk": "ssb004029.pho"
      }
    }
  },
  "settingsSource": "tools/power_on_settings.json",
  "product": "NuMaker-M467HJ",
  "shortName": "M467HJ",
  "revision": "V1.0",
  "familyLabel": "NuMaker · Hardware configuration",
  "pageHeading": "ICP 與 VCOM 設定",
  "subtitle": "V1.0 · M467HJHAN / Nu-Link2-Me V1.0",
  "scenarioHeading": "ICP 燒錄",
  "storageLabel": "目標裝置",
  "switchHeading": "Nu-Link2-Me VCOM",
  "bootSwitch": "ICESW2",
  "signals": [
    "COM_TX",
    "COM_RX",
    "--",
    "MSG_EN"
  ],
  "switchOnLabel": "ON = 開關導通",
  "switchOffLabel": "OFF = 開關斷開",
  "switchNotice": "依手冊 p.30、34，ICESW2 第 1、2 位 ON 啟用 PB13 / UART0_TXD、PB12 / UART0_RXD VCOM；第 3、4 位保留實際設定，不作開機來源。",
  "customNotice": "VCOM 通路未完整啟用：請核對第 1、2 位。",
  "names": {
    "U1": "M467HJ target MCU",
    "VDDIO": "I/O 電源域接點",
    "J3": "目標 USB／電源介面",
    "J2": "目標 USB／電源介面",
    "ICEJ3": "Nu-Link USB",
    "J5": "目標 USB／電源介面",
    "NU1": "UNO 相容擴充",
    "NU5": "UNO 相容擴充",
    "ICEJPR1": "Nu-Link 電源焊接選擇",
    "ICEJPR2": "Nu-Link 電源焊接選擇",
    "ICESW1": "Nu-Link 離線 ICP 按鍵",
    "ICESW2": "Nu-Link VCOM 開關",
    "ICEUP1": "Nu-Link 穩壓器",
    "JP1": "電源接點",
    "JP2": "共同接地接點",
    "ICEU2": "Nu-Link SPI 儲存",
    "RESET": "目標 MCU Reset",
    "AMMETER": "MCU 電流量測",
    "ICES0": "Nu-Link 狀態 LED",
    "ICES1": "Nu-Link 狀態 LED",
    "ICES2": "Nu-Link 狀態 LED",
    "ICES3": "Nu-Link 狀態 LED",
    "U5": "SD 卡槽",
    "CON1": "CMOS 介面",
    "VBAT": "RTC 電源接點",
    "VREF": "外部 ADC 參考",
    "LED_PWR": "板上指示 LED",
    "SD_PWR": "板上指示 LED",
    "CON2": "LCD 介面",
    "U10": "溫度感測器",
    "NU2": "UNO 相容擴充",
    "NU3": "UNO 相容擴充",
    "NU4": "UNO 相容擴充",
    "U11": "SPI Flash",
    "J4": "功能擴充接點 J4",
    "J6": "功能擴充接點 J6",
    "J7": "目標 USB／電源介面",
    "ICEU1": "Nu-Link 除錯 MCU"
  },
  "icons": {
    "ICESW2": "cpu",
    "ICEJ3": "usb",
    "U1": "cpu",
    "RESET": "rotate-ccw"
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
      "label": "M467HJ · ICP",
      "caption": "M467HJ 目標 MCU",
      "ref": "U1"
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
      "detail": "Nu-Link2-Me VCOM；ICESW2 第 1、2 位設為 ON。",
      "refs": [
        "ICESW2"
      ]
    },
    {
      "icon": "rotate-ccw",
      "name": "目標 MCU Reset",
      "detail": "RESET 接至目標 TICERST。",
      "refs": [
        "RESET"
      ]
    }
  ],
  "connectionSubtitle": "Nu-Link2-Me / Micro-USB / UART0",
  "connectionNotice": "匹配手冊封面為 M467HJ，但頁眉留有 M031KG 舊字樣；手冊 ICEU2 MCU 錯號依實際板檔區分，USB 接頭採 PCB Micro-AB，不套用新款 USB-C 名稱。 ICP/VCOM 接 ICEJ3，與目標 USB 分開；手冊終端設定為示例，實際依韌體。",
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
  "frontLabel": "正面 · M467HJ / Nu-Link2-Me",
  "backLabel": "背面 · V1.0",
  "frontNote": "ICEJ3、ICESW2、U1 與 RESET 皆位於正面。",
  "backNote": "背面依實際翻板方向鏡射顯示。",
  "boardSource": "位置依 PADS V10 BASIC 板檔，板圖由 Gerber 渲染；原始 BOM 保留但未匯入數值。",
  "markerRefs": [
    "ICESW2",
    "ICEJ3",
    "U1",
    "RESET"
  ],
  "flashingHeading": "燒錄與偵錯接線",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG132022072705350809",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=EV012022072705411161",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=EV012022072705411161"
  }
};
