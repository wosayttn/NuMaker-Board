"use strict";

module.exports = {
  "source": "numaker-m2l31ki",
  "deployment": "numaker-m2l31ki",
  "boardJson": "build-data/NuMaker_M2L31KI_V3.0_Layout.ibom.json",
  "pcbSource": "source/NuMaker_M2L31KI_V3.0_Layout.asc",
  "bomSource": "source/NuMaker_M2L31KI_V3.0_BOM.xlsx",
  "importBom": false,
  "boardMetadata": {
    "title": "NuMaker-M2L31KI",
    "revision": "V3.0"
  },
  "rendering": {
    "mode": "gerber",
    "gerberDir": "source/Gerber",
    "outputDir": "power-on-assets",
    "camOffsetMm": 254,
    "alignmentSampling": "all-pads",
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
  "product": "NuMaker-M2L31KI",
  "shortName": "M2L31KI",
  "revision": "V3.0",
  "familyLabel": "NuMaker · Hardware configuration",
  "pageHeading": "ICP 與 VCOM 設定",
  "subtitle": "Gerber V3.0 · M2L31KIDAE / Nu-Link2-Me V3.0 · ASC V2.3",
  "scenarioHeading": "ICP 燒錄",
  "storageLabel": "目標裝置",
  "switchHeading": "Nu-Link2-Me VCOM",
  "bootSwitch": "ICESW2",
  "signals": [
    "PB.13 TX",
    "PB.12 RX",
    "--",
    "MSG_EN"
  ],
  "switchOnLabel": "ON = 開關導通",
  "switchOffLabel": "OFF = 開關斷開",
  "switchNotice": "依手冊 p.27、31，ICESW2 第 1、2 位 ON 啟用 PB13 / UART0_TXD、PB12 / UART0_RXD VCOM；第 3、4 位保留實際設定，不作開機來源。",
  "customNotice": "VCOM 通路未完整啟用：請核對第 1、2 位。",
  "names": {
    "JP3": "功能擴充接點 JP3",
    "U1": "M2L31KI target MCU",
    "JP4": "目標 USB／電源介面",
    "JP6": "功能擴充接點 JP6",
    "NU1": "UNO 相容擴充",
    "NU4": "UNO 相容擴充",
    "NU3": "UNO 相容擴充",
    "NU2": "UNO 相容擴充",
    "ICEJPR1": "Nu-Link 電源焊接選擇",
    "ICEJPR2": "Nu-Link 電源焊接選擇",
    "ICESW1": "Nu-Link 離線 ICP 按鍵",
    "ICESW2": "Nu-Link VCOM 開關",
    "ICEUP1": "Nu-Link 穩壓器",
    "ICEUP2": "Nu-Link 穩壓器",
    "JP1": "電源接點",
    "LEDG1": "板上指示 LED",
    "LEDR1": "板上指示 LED",
    "SW2": "按鍵／電源控制",
    "JP2": "共同接地接點",
    "ICEU2": "Nu-Link SPI 儲存",
    "SW1": "目標 MCU Reset",
    "R16": "電流量測旁路",
    "JP5": "功能擴充接點 JP5",
    "NU6": "UNO 相容擴充",
    "AMMETER": "MCU 電流量測",
    "VBAT": "RTC 電源接點",
    "VDDIO": "I/O 電源域接點",
    "J2": "目標 USB／電源介面",
    "ICEJ4": "Nu-Link USB",
    "VBUS_20V": "USB PD 電壓偵測選配",
    "U2": "電源轉換",
    "ICES0": "Nu-Link 狀態 LED",
    "ICES1": "Nu-Link 狀態 LED",
    "ICES2": "Nu-Link 狀態 LED",
    "ICES3": "Nu-Link 狀態 LED",
    "ICEU1": "Nu-Link 除錯 MCU"
  },
  "icons": {
    "ICESW2": "cpu",
    "ICEJ4": "usb",
    "U1": "cpu",
    "SW1": "rotate-ccw"
  },
  "storage": [
    {
      "id": "flash",
      "label": "M2L31KI · ICP",
      "caption": "M2L31KI 目標 MCU",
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
  "downloadRef": "ICEJ4",
  "downloadCable": "USB-C",
  "connections": [
    {
      "icon": "usb",
      "name": "Nu-Link2-Me · ICP",
      "detail": "PC 以 USB-C 線連接 Nu-Link2-Me 的 ICEJ4。",
      "refs": [
        "ICEJ4"
      ]
    },
    {
      "icon": "usb",
      "name": "Debug Console · UART0 VCOM",
      "detail": "第 1、2 位 ON；U1 P118 / PB.13 TX、P119 / PB.12 RX 接 Nu-Link，鮑率與格式依韌體。",
      "refs": [
        "ICESW2"
      ]
    },
    {
      "icon": "rotate-ccw",
      "name": "目標 MCU Reset",
      "detail": "SW1 接至 U1 P64 / nRESET，板檔網路名稱為 TICERST。",
      "refs": [
        "SW1"
      ]
    }
  ],
  "connectionSubtitle": "Nu-Link2-Me / USB-C / UART0",
  "connectionNotice": "手冊 Rev 1.00 使用 ICEJ2 名稱，但保留板檔的 Nu-Link USB-C 為 ICEJ4，ICEJ3 是偵錯排針；Gerber V3.0 與 ASC V2.3 的版本差異保留。第 4 位 MSG_EN 的功能依 p.27，VCOM 預設不強制改動它。 ICP/VCOM 接 ICEJ4，與目標 USB 分開；手冊終端設定為示例，實際依韌體。",
  "flashingSteps": [
    {
      "text": "依匹配的使用者手冊確認供電與隔離，ICESW2 第 1、2 位 ON，第 3、4 位保留實際設定。",
      "ref": "ICESW2"
    },
    {
      "text": "PC 連接 Nu-Link USB 接頭並安裝對應驅動，確認 VCOM 與目標裝置。",
      "ref": "ICEJ4"
    },
    {
      "text": "使用匹配的 BSP、IDE／官方工具進行 SWD 偵錯或 ICP；離線燒錄前須先準備離線資料。",
      "ref": "U1"
    }
  ],
  "flashingNote": "設定來源為保留的板卡使用者手冊；驅動、BSP、工具與映像需另備，未進行實機認證。",
  "frontLabel": "正面 · M2L31KI / Nu-Link2-Me",
  "backLabel": "背面 · Gerber V3.0",
  "frontNote": "ICEJ4、ICESW2、U1 與 SW1 皆位於正面。",
  "backNote": "背面依實際翻板方向鏡射顯示；來源包的版本差異保留於接線說明。",
  "boardSource": "位置依原始 PADS V9.5 BASIC 板檔，板圖由來源包 Gerber 渲染；BOM 原檔保留但不匯入。",
  "markerRefs": [
    "ICESW2",
    "ICEJ4",
    "U1",
    "SW1"
  ],
  "flashingHeading": "燒錄與偵錯接線",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG132024062009492968",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102024061911124000&currentFolder=/products/microcontrollers/arm-cortex-m23-mcus/m2l31-series/",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102024061911124000&currentFolder=/products/microcontrollers/arm-cortex-m23-mcus/m2l31-series/"
  }
};
