"use strict";

module.exports = {
  "source": "numaker-m3351kj",
  "deployment": "numaker-m3351kj",
  "boardJson": "build-data/NuMaker-M3351KJ_V1.0_Layout.ibom.json",
  "pcbSource": "source/NuMaker-M3351KJ_V1.0_Layout.asc",
  "bomSource": "source/NuMaker-M3351KJ_V1.0-BOM.xlsx",
  "importBom": true,
  "boardMetadata": {
    "title": "NuMaker-M3351KJ",
    "revision": "V1.0"
  },
  "rendering": {
    "mode": "gerber",
    "gerberDir": "source/Gerber/NuMaker-M3351KJ_V1.0_GBR",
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
  "product": "NuMaker-M3351KJ",
  "shortName": "M3351KJ",
  "revision": "V1.0",
  "familyLabel": "NuMaker · Hardware configuration",
  "pageHeading": "ICP 與 VCOM 設定",
  "subtitle": "V1.0 · M3351KJCAE / Nu-Link2-Me V3.2",
  "scenarioHeading": "SWD / ICP",
  "storageLabel": "目標裝置",
  "switchHeading": "Nu-Link2-Me VCOM",
  "bootSwitch": "ICESW2",
  "signals": [
    "MCU_TX",
    "MCU_RX",
    "--",
    "MSG_EN"
  ],
  "switchOnLabel": "ON = 開關導通",
  "switchOffLabel": "OFF = 開關斷開",
  "switchNotice": "手冊 p.25、29：第 1、2 位 ON 啟用 UART0 VCOM；第 3、4 位保留實際設定。第 4 位在 PCB 接 MSG_EN，並非儲存媒體開機選擇。",
  "customNotice": "VCOM 通路未完整啟用：請核對第 1、2 位。",
  "names": {
    "U1": "M3351KJ 目標 MCU",
    "ICESW2": "Nu-Link2-Me VCOM 開關",
    "ICEJ2": "Nu-Link2-Me USB-C",
    "SW1": "目標 MCU Reset",
    "J3": "目標 USB-C",
    "JP1": "外部 VDD",
    "JP2": "外部 VSS / GND",
    "SW2": "目標 VDD 選擇",
    "AMMETER": "MCU 電流量測",
    "R16": "量測旁路 0-ohm",
    "VREF1": "外部 ADC 參考",
    "L5": "VREF 磁珠",
    "ICEJPR1": "MCUVCC 焊接選擇",
    "ICEJPR2": "ICEVCC 焊接選擇",
    "ICEUP1": "Nu-Link 3.3V",
    "ICEUP2": "Nu-Link 1.8V",
    "UP1": "目標板 3.3V",
    "UP2": "VIN 轉 5V",
    "NU1": "UNO 電源",
    "NU2": "UNO A0-A5",
    "NU3": "UNO D0-D7",
    "NU4": "UNO D8-D13 / I2C",
    "NU5": "UNO 輔助訊號",
    "JP3": "全腳位 1-32",
    "JP4": "全腳位 65-96",
    "JP5": "全腳位 33-64",
    "JP6": "全腳位 97-128",
    "VDDIO": "VDDIO 兩針連接",
    "ICEU1": "Nu-Link M48SSIDAE",
    "ICEU2": "Nu-Link SPI 儲存",
    "ICESW1": "離線 ICP 按鍵",
    "LEDG1": "電源 LED",
    "LEDR1": "PB14 LED",
    "ICES0": "Nu-Link ICE 狀態",
    "ICES1": "Nu-Link 燒錄狀態",
    "ICES2": "Nu-Link 錯誤狀態",
    "ICES3": "Nu-Link 連線狀態"
  },
  "icons": {
    "U1": "cpu",
    "ICESW2": "cpu",
    "ICEJ2": "usb",
    "SW1": "rotate-ccw",
    "J3": "usb",
    "SW2": "power",
    "AMMETER": "power",
    "VREF1": "power",
    "ICEJPR1": "power",
    "ICEJPR2": "power"
  },
  "markerRefs": [
    "U1",
    "ICEJ2",
    "ICESW2",
    "SW1",
    "J3",
    "SW2",
    "AMMETER",
    "VREF1",
    "ICEJPR1",
    "ICEJPR2"
  ],
  "markerOffsets": {
    "ICEJPR1": {
      "x": -14,
      "y": 0
    }
  },
  "storage": [
    {
      "id": "flash",
      "label": "M3351KJ · ICP",
      "caption": "M3351KJCAE 目標 MCU",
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
      "name": "Nu-Link2-Me · SWD / ICP",
      "detail": "PC 以 USB-C 資料線連接 ICEJ2；不要接到目標 USB J3。",
      "refs": [
        "ICEJ2"
      ]
    },
    {
      "icon": "usb",
      "name": "Debug Console · UART0 VCOM",
      "detail": "PB13 TX / PB12 RX；ICESW2 第 1、2 位 ON。手冊 115200 baud 為範例，依韌體設定。",
      "refs": [
        "ICESW2"
      ]
    },
    {
      "icon": "rotate-ccw",
      "name": "目標 MCU Reset",
      "detail": "SW1 接 TICERST；ICESW1 則是 Nu-Link 離線 ICP 按鍵。",
      "refs": [
        "SW1"
      ]
    },
    {
      "icon": "power",
      "name": "目標 VDD · 不使用 5V",
      "detail": "按手冊 1.8-3.6V 警告，禁止 SW2.1 / ICEJPR1 的 5V 路徑。焊接電阻需核對實板。",
      "refs": [
        "SW2",
        "ICEJPR1"
      ]
    },
    {
      "icon": "power",
      "name": "外部電源 / 量測",
      "detail": "JP1 是 VDD；VREF1 是 AVDD / VREF，並非 GND / VREF。電流量測須處理旁路 R16。",
      "refs": [
        "JP1",
        "VREF1",
        "AMMETER"
      ]
    }
  ],
  "connectionSubtitle": "Nu-Link2-Me / USB-C / UART0",
  "connectionNotice": "手冊 Rev 1.00 內部有 5V 與 1.8-3.6V 矛盾，本指南不提供 5V 預設。J3 的 HS/FS 稱呼、ICEU2 MCU 錯號、圖 3-5 的 ICEJ3 與不存在的 JP7 均依實際 PCB 核對；LEDR1 實接 PB14，不是照片的 PC14。BOM R12=0R，ASC=0(NC)，裝配狀態未經實板確認。PCB 絲印為 M3351KJ V1.0，JOBNAME 留有 M3351KI V1.2；手冊封面日期 2026-06-09、修訂表 2026-11-03 亦不一致。",
  "flashingHeading": "燒錄與偵錯",
  "flashingSteps": [
    {
      "text": "依手冊 p.20-23 核對供電模式；Nu-Link 供電時 SW2 OFF，確認 MCUVCC / ICEVCC 焊接選擇及實際電壓。",
      "ref": "SW2"
    },
    {
      "text": "將 ICESW2 第 1、2 位設為 ON，第 3、4 位保留原設定。",
      "ref": "ICESW2"
    },
    {
      "text": "PC 以 USB-C 資料線接 ICEJ2；安裝 Nu-Link USB Driver，確認 Nuvoton Virtual COM Port。",
      "ref": "ICEJ2"
    },
    {
      "text": "開啟 M3351 BSP Template 專案；依手冊 p.31-39 設定 Nu-Link 偵錯器，編譯、下載至 Flash 並執行。",
      "ref": "U1"
    }
  ],
  "flashingNote": "驅動、BSP、IDE 與燒錄映像需另備。離線 ICP 需先準備離線資料；不把 ICESW2 當作 ROM 開機來源設定。",
  "frontLabel": "正面 · M3351KJ / Nu-Link2-Me",
  "backLabel": "背面 · 電源焊接選擇",
  "frontNote": "位置與接線依 V1.0 PCB；用途依 Rev 1.00 手冊及同套件電路圖核對。",
  "backNote": "背面鏡射顯示；ICEJPR1 / ICEJPR2 是 0-ohm 焊接選擇。USB 接頭四個定位孔未命中底層阻焊，差異保留於報告。",
  "boardSource": "PADS V9.5 BASIC-250L 定位與 Gerber 等比例板圖；BOM 僅匯入匹配的參考與封裝。",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG132026110406232657&currentFolder=/products/microcontrollers/arm-cortex-m33-mcus/m3351-series/&t=1794462186",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102026110407034086&currentFolder=/products/microcontrollers/arm-cortex-m33-mcus/m3351-series/&t=1794462186",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102026110407034086&currentFolder=/products/microcontrollers/arm-cortex-m33-mcus/m3351-series/&t=1794462186"
  }
};
