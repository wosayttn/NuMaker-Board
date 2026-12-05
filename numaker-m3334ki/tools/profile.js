"use strict";

module.exports = {
  "source": "numaker-m3334ki",
  "deployment": "numaker-m3334ki",
  "boardJson": "build-data/NuMaker-M3334KI_V2.1_Layout.ibom.json",
  "pcbSource": "source/NuMaker-M3334KI_V2.1_Layout.asc",
  "bomSource": "source/NuMaker-M3334KI_V2.1_BOM.xlsx",
  "importBom": true,
  "boardMetadata": {
    "title": "NuMaker-M3334KI",
    "revision": "V2.1"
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
  "product": "NuMaker-M3334KI",
  "shortName": "M3334KI",
  "revision": "V2.1",
  "familyLabel": "NuMaker · Hardware configuration",
  "pageHeading": "ICP 與 VCOM 設定",
  "subtitle": "V2.1 · M3334KIGAE / Nu-Link2-Me V3.2",
  "scenarioHeading": "ICP 燒錄",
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
  "switchNotice": "第 1、2 位設為 ON，啟用 UART0 VCOM。第 3、4 位未在原設定中指定，請保留實際板上的設定；它們不是開機來源選擇。",
  "customNotice": "VCOM 通路未完整啟用：請核對第 1、2 位。",
  "names": {
    "U1": "M3334KI 目標 MCU",
    "ICESW2": "Nu-Link2-Me VCOM 開關",
    "ICEJ2": "Nu-Link2-Me USB-C",
    "SW1": "目標 MCU Reset",
    "J3": "目標 HS-USB",
    "JP1": "外部 VDD",
    "JP2": "外部 VSS / GND",
    "JP7": "5V 電源排針",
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
    "ICEU1": "Nu-Link M48SSIDAE",
    "ICEU2": "Nu-Link SPI 儲存",
    "ICESW1": "離線 ICP 按鍵",
    "LEDG1": "電源 LED",
    "LEDR1": "PC14 LED",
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
      "label": "M3334KI · ICP",
      "caption": "M3334KI 目標 MCU",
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
      "detail": "PC 以 USB-C 線連接 Nu-Link2-Me USB 接頭。",
      "refs": [
        "ICEJ2"
      ]
    },
    {
      "icon": "usb",
      "name": "Debug Console · UART0 VCOM",
      "detail": "PB13 TX / PB12 RX；第 1、2 位 ON。手冊示例 115200 baud，格式依韌體。",
      "refs": [
        "ICESW2"
      ]
    },
    {
      "icon": "rotate-ccw",
      "name": "目標 MCU Reset",
      "detail": "SW1 接至目標 TICERST。",
      "refs": [
        "SW1"
      ]
    },
    {
      "icon": "power",
      "name": "目標電源 · 1.8-3.6V",
      "detail": "禁止 SW2.1 的 5V 路徑及 ICEJPR1 的 5V 選擇；JP7 在此板接 5V 電源軌。",
      "refs": [
        "SW2",
        "ICEJPR1",
        "JP7"
      ]
    },
    {
      "icon": "power",
      "name": "外部電源 / 量測",
      "detail": "供電、參考電壓與電流量測按手冊及板檔核對，量測旁路為 R16。",
      "refs": [
        "JP1",
        "VREF1",
        "AMMETER"
      ]
    }
  ],
  "connectionSubtitle": "Nu-Link2-Me / USB-C / UART0",
  "connectionNotice": "定位依 V2.1 板檔；手冊 Rev 1.00 圖片為 V2.0，J2 / J3、ICEU2 / ICEU1、JP7 電源標示有差異。目標 VDD 限 1.8-3.6V，不可接 5V；R12 裝配文字差異仍須核對實際板。",
  "flashingSteps": [
    {
      "text": "將 Nu-Link2-Me DIP 第 1、2 位設為 ON；第 3、4 位保留原設定。",
      "ref": "ICESW2"
    },
    {
      "text": "PC 以 USB-C 線連接 Nu-Link2-Me USB 接頭。",
      "ref": "ICEJ2"
    },
    {
      "text": "啟動 Nuvoton ICP Programming Tool，選擇對應的 Target series，並進行 programming。",
      "ref": "U1"
    }
  ],
  "flashingNote": "ICP 工具、驅動程式與燒錄映像需另行準備。",
  "frontLabel": "正面 · M3334KI / Nu-Link2-Me",
  "backLabel": "背面 · V2.1",
  "frontNote": "元件用途依使用者手冊 Rev 1.00，位置與接線依 V2.1 板檔核對。",
  "backNote": "背面依實際翻板方向鏡射顯示。USB 接頭四個定位點未命中底層阻焊，差異保留於繪圖報告。",
  "boardSource": "位置依 PADS V9.5 BASIC 板檔，板圖由 Gerber 渲染；BOM 以匹配的參考與封裝匯入。",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG132026032603222854&currentFolder=/products/microcontrollers/arm-cortex-m33-mcus/m3334-series/",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102026032603280495&currentFolder=/products/microcontrollers/arm-cortex-m33-mcus/m3334-series/",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102026032603280495&currentFolder=/products/microcontrollers/arm-cortex-m33-mcus/m3334-series/"
  }
};
