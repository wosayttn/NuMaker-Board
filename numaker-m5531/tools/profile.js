"use strict";

module.exports = {
  "source": "numaker-m5531",
  "deployment": "numaker-m5531",
  "boardJson": "build-data/NuMaker-M5531_V10-0709.ibom.json",
  "pcbSource": "source/NuMaker-M5531_V10-0709.asc",
  "bomSource": "source/複本 NUMAKER-M5531_V10_BOM.xlsx",
  "importBom": false,
  "boardMetadata": {
    "title": "NuMaker-M5531",
    "revision": "V1.0"
  },
  "rendering": {
    "mode": "gerber",
    "gerberDir": "source/Gerber",
    "outputDir": "power-on-assets",
    "camOffsetMm": 254
  },
  "settingsSource": "tools/power_on_settings.json",
  "product": "NuMaker-M5531",
  "shortName": "M5531",
  "revision": "V1.0",
  "familyLabel": "NuMaker · Hardware configuration",
  "pageHeading": "ICP 與 VCOM 設定",
  "subtitle": "V1.0 · Nu-Link2-Me V3.2 / Nuvoton ICP Programming Tool",
  "scenarioHeading": "ICP 燒錄",
  "storageLabel": "目標裝置",
  "switchHeading": "Nu-Link2-Me VCOM",
  "setupLabel": "VCOM 開關",
  "scenarioNote": "",
  "footerNotice": "",
  "bootSwitch": "ICESW2",
  "signals": [
    "MCU_TX",
    "MCU_RX",
    "--",
    "MSG_EN"
  ],
  "switchOnLabel": "ON = 開關導通",
  "switchOffLabel": "OFF = 開關斷開",
  "switchNotice": "依手冊 p.27、31，ICESW2 第 1、2 位 ON 啟用 PB13 / UART0_TXD、PB12 / UART0_RXD VCOM；第 3、4 位保留實際設定，不作開機來源。",
  "customNotice": "VCOM 通路未完整啟用：請核對第 1、2 位。",
  "names": {
    "U33": "VIN 電源穩壓",
    "RESET": "目標 MCU Reset",
    "BTN1": "按鍵／電源控制",
    "BTN0": "按鍵／電源控制",
    "U1": "M5531 target MCU",
    "NU4": "UNO 相容擴充",
    "VBAT": "RTC 電源接點",
    "NU1": "UNO 相容擴充",
    "J1": "主 MCU SWD 排針",
    "AMMETER": "MCU 電流量測",
    "VREF": "外部 ADC 參考",
    "J2": "目標 USB／電源介面",
    "U32": "目標板電源穩壓",
    "J5": "功能擴充接點 J5",
    "NU2": "UNO 相容擴充",
    "NU3": "UNO 相容擴充",
    "J12": "目標 USB／電源介面",
    "JP1": "電源接點",
    "JP2": "共同接地接點",
    "J13": "目標 USB／電源介面",
    "ICEJPR1": "Nu-Link 電源焊接選擇",
    "ICEJPR2": "Nu-Link 電源焊接選擇",
    "ICESW1": "Nu-Link 離線 ICP 按鍵",
    "ICESW2": "Nu-Link VCOM 開關",
    "ICEUP1": "Nu-Link 穩壓器",
    "ICEUP2": "Nu-Link 穩壓器",
    "ICEU1": "Nu-Link 除錯 MCU",
    "ICEJ2": "Nu-Link USB",
    "ICES0": "Nu-Link 狀態 LED",
    "ICES1": "Nu-Link 狀態 LED",
    "ICES2": "Nu-Link 狀態 LED",
    "ICES3": "Nu-Link 狀態 LED",
    "J7": "目標 USB／電源介面",
    "J15": "功能擴充接點 J15",
    "J3": "功能擴充接點 J3",
    "J6": "功能擴充接點 J6"
  },
  "icons": {
    "ICESW2": "cpu",
    "ICEJ2": "usb",
    "U1": "cpu",
    "RESET": "rotate-ccw"
  },
  "storage": [
    {
      "id": "flash",
      "label": "M5531 · ICP",
      "caption": "M5531 目標 MCU",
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
  "downloadRef": "ICEJ2",
  "downloadCable": "USB-C",
  "connections": [
    {
      "icon": "usb",
      "name": "Nu-Link2-Me · ICP",
      "detail": "PC 以 USB-C 線連接 Nu-Link2-Me 的 USB 接頭。",
      "refs": [
        "ICEJ2"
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
      "detail": "RESET 接至目標的 TICERST。",
      "refs": [
        "RESET"
      ]
    }
  ],
  "connectionSubtitle": "Nu-Link2-Me / USB-C / UART0",
  "connectionNotice": "手冊 Rev 1.01 p.9/27 把 Reset 稱 J1，但實際 J1 為 SWD 排針，按鍵是 RESET；照片 LED 標示亦有舊字樣。接線與位置依 V1.0 PCB。 ICP/VCOM 接 ICEJ2，與目標 USB 分開；手冊終端設定為示例，實際依韌體。",
  "flashingSteps": [
    {
      "text": "依匹配的使用者手冊確認供電與隔離，ICESW2 第 1、2 位 ON，第 3、4 位保留實際設定。",
      "ref": "ICESW2"
    },
    {
      "text": "PC 連接 Nu-Link USB 接頭並安裝對應驅動，確認 VCOM 與目標裝置。",
      "ref": "ICEJ2"
    },
    {
      "text": "使用匹配的 BSP、IDE／官方工具進行 SWD 偵錯或 ICP；離線燒錄前須先準備離線資料。",
      "ref": "U1"
    }
  ],
  "flashingNote": "設定來源為保留的板卡使用者手冊；驅動、BSP、工具與映像需另備，未進行實機認證。",
  "frontLabel": "正面 · M5531 / Nu-Link2-Me",
  "backLabel": "背面 · V1.0",
  "frontNote": "Nu-Link2-Me 位於板圖右側；ICEJ2 與 ICESW2 皆在正面。",
  "backNote": "背面依實際翻板方向鏡射顯示。",
  "boardSource": "位置依 PADS 板檔，板圖由 Gerber 渲染；原始 BOM 保留但未匯入數值。",
  "markerRefs": [
    "ICESW2",
    "ICEJ2",
    "U1",
    "RESET"
  ],
  "markerOffsets": {
    "ICESW2": {
      "x": 0,
      "y": -16
    }
  },
  "flashingHeading": "燒錄與偵錯接線",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG132025091610463701&currentFolder=/products/microcontrollers/arm-cortex-m55-mcus/m5531-series/",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102025091707512412&currentFolder=/products/microcontrollers/arm-cortex-m55-mcus/m5531-series/",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102025091707512412&currentFolder=/products/microcontrollers/arm-cortex-m55-mcus/m5531-series/"
  }
};
