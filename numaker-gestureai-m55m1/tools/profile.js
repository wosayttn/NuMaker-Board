"use strict";

module.exports = {
  "source": "numaker-gestureai-m55m1",
  "deployment": "numaker-gestureai-m55m1",
  "boardJson": "build-data/NuGestureAI-M55M1_V10-0115.ibom.json",
  "pcbSource": "source/NuGestureAI-M55M1_V10-0115.asc",
  "importBom": false,
  "boardMetadata": {
    "title": "NuMaker-GestureAI-M55M1",
    "revision": "V1.0"
  },
  "settingsSource": "tools/power_on_settings.json",
  "rendering": {
    "mode": "gerber",
    "gerberDir": "source/Gerber",
    "outputDir": "power-on-assets",
    "camOffsetMm": 254,
    "alignmentSampling": "all-pads",
    "rotation": 90,
    "layers": {
      "F": {
        "mask": "Solder Mask TOP.pho",
        "silk": "Silkscreen_TOP.pho"
      },
      "B": {
        "mask": "Solder Mask Bottom.pho",
        "silk": "Silkscreen_Bottom.pho"
      }
    }
  },
  "product": "NuMaker-GestureAI-M55M1",
  "shortName": "GestureAI-M55M1",
  "revision": "V1.0",
  "familyLabel": "Cortex-M55 · M55M1 Series",
  "pageHeading": "開機／韌體更新",
  "subtitle": "主板 V1.0 · M55M1R2LJAE · User Manual Rev1.00 / 2026-01-16",
  "scenarioHeading": "應用與 USB 更新",
  "storageLabel": "韌體映像",
  "switchHeading": "Reset 時的使用者按鍵",
  "controlType": "button",
  "bootSwitch": "BTN2",
  "signals": [
    "PA.4 / BTN"
  ],
  "switchOnLabel": "按住 = PA.4 低電位",
  "switchOffLabel": "放開 = 上拉高電位",
  "names": {
    "BTN2": "使用者鍵／更新入口",
    "BTN1": "目標 Reset 按鍵",
    "U3": "M55M1R2LJAE 主控",
    "J1": "目標 HS USB Type-C",
    "J2": "外接 ICE 除錯介面",
    "J3": "UART5 TX／RX 接頭",
    "J4": "I²C1 SCL／SDA 接頭",
    "VC1": "GC0308 CMOS 模組接頭",
    "U4": "MEMS 數位麥克風",
    "U5": "microSD 卡槽",
    "LED_Y": "PA.7 黃色使用者 LED",
    "U1": "主 3.3V 降壓電源",
    "U2": "1.8V 電源預留支路",
    "X1": "主控 HXT 晶體",
    "L1": "3.3V 降壓電感",
    "L2": "1.8V 支路電感位置",
    "L3": "VREF 濾波連接",
    "L4": "AVDD 濾波連接",
    "L5": "類比地連接元件",
    "L6": "USB 屏蔽連接元件",
    "L7": "USB 地連接元件",
    "L8": "microSD 供電濾波",
    "TP1": "主 3.3V 測點",
    "TP2": "VDD18 條件式測點",
    "TP3": "USB VBUS 測點",
    "TP4": "CMOS 保留訊號測點",
    "R23": "使用者 LED 限流電阻",
    "R24": "Reset 上拉電阻",
    "R25": "使用者鍵上拉電阻",
    "C35": "Reset 濾波電容"
  },
  "icons": {
    "BTN2": "hand",
    "BTN1": "rotate-ccw",
    "J1": "usb",
    "J2": "cpu",
    "J3": "terminal",
    "J4": "cable",
    "U3": "cpu",
    "U4": "mic",
    "U5": "memory-stick",
    "VC1": "camera",
    "LED_Y": "lightbulb"
  },
  "markerRefs": [
    "BTN2",
    "BTN1",
    "J1",
    "J2",
    "J3",
    "J4",
    "U3",
    "U4",
    "U5",
    "VC1",
    "LED_Y"
  ],
  "storage": [
    {
      "id": "uvc",
      "label": "含 UVC 預覽",
      "caption": "zephyr_uvc.bin：相容應用可經 USB 輸出影像",
      "ref": "U3"
    },
    {
      "id": "nonpreview",
      "label": "不含 UVC 預覽",
      "caption": "zephyr_non-preview.bin：無 USB 影像預覽；UART5 輸出依韌體",
      "ref": "U3"
    }
  ],
  "modes": [
    {
      "id": "boot",
      "label": "正常執行",
      "caption": "Reset 時 BTN2 放開，執行已安裝應用"
    },
    {
      "id": "download",
      "label": "USB 韌體更新",
      "caption": "Reset 時按住 BTN2；進入更新流程後放開"
    }
  ],
  "downloadRef": "J1",
  "downloadCable": "USB Type-C 資料線",
  "connectionSubtitle": "目標 HS USB / 外接 ICE / UART5",
  "connections": [
    {
      "icon": "usb",
      "name": "J1 · USB Type-C",
      "detail": "PC 以可傳資料的 Type-C 線連背面 J1；5V 供電、Bootloader 更新與 UVC 共用目標 HS USB，並非 Nu-Link VCOM。",
      "refs": [
        "J1"
      ]
    },
    {
      "icon": "hand",
      "name": "BTN2 + BTN1 · USB 更新",
      "detail": "按住 BTN2，按下再放開 BTN1 Reset，然後放開 BTN2。須有相容預載 Bootloader，確認 M55M1 磁碟後才複製 .bin。",
      "refs": [
        "BTN2",
        "BTN1"
      ]
    },
    {
      "icon": "cpu",
      "name": "J2 · 外接 ICE",
      "detail": "1=HSUSB_VDD33、2=PF.0/DAT、3=PF.1/CLK、4=nRESET、5=GND。板上沒有 Nu-Link；先核對外接除錯器電壓及供電方向。",
      "refs": [
        "J2"
      ]
    },
    {
      "icon": "terminal",
      "name": "J3 · UART5 / J4 · I²C1",
      "detail": "J3.1=PB.5 TX、.2=PB.4 RX；J4.1=PB.1 SCL、.2=PB.0 SDA。兩個接頭均無 GND 腳，需另核對共地；不可直接接 RS-232 電壓。",
      "refs": [
        "J3",
        "J4"
      ]
    }
  ],
  "switchNotice": "這是 Reset 當下的瞬時按鍵狀態，不是 DIP 或永久開機選擇。USB 更新依賴預載 Bootloader；已進入磁碟模式後放開 BTN2，不代表立即退出。手冊 BTN_1／BTN_2 對應本版 PCB 的 BTN1／BTN2。",
  "customNotice": "按鍵狀態與所選流程不同；請核對 Reset 的先後順序與 Bootloader 是否仍存在。",
  "connectionNotice": "手冊 Table 3-3 將 VC1.10 留白，PCB 卻接未命名網路及 TP4，不能當成可任意使用的 GPIO。1.8V 支路含 NC 標記，不能假定已供電；不要從外部接頭回灌不同電源。",
  "flashingHeading": "USB Bootloader 更新流程",
  "flashingSteps": [
    {
      "text": "依手冊 p.12-13，從相符的 OpenNuvoton ML_M55M1_SampleCode / ZephyrSamples / SampleCode / ObjectDetection_Zephyr_yoloxn / firmware / NuGestureAI-M55M1 取得 zephyr_uvc.bin 或 zephyr_non-preview.bin；先確認板型及映像相容。",
      "ref": "U3"
    },
    {
      "text": "使用可傳資料的 USB Type-C 線將 PC 接到背面 J1；僅接 5V 變壓器可供電，但不能進行檔案傳輸。",
      "ref": "J1"
    },
    {
      "text": "按住使用者鍵 BTN2；保持按住時，按下再放開 BTN1 Reset，之後放開 BTN2。這不是持續短接的跳線。",
      "ref": "BTN2"
    },
    {
      "text": "確認 PC 出現名稱為 M55M1 的 Mass Storage USB。沒有出現時先核對資料線、按鍵順序與 Bootloader，不保證任意已改寫的 Flash 都有此功能。",
      "ref": "J1"
    },
    {
      "text": "將正確的 .bin 複製到 M55M1 磁碟，完成傳輸後再按 BTN1 Reset，執行更新的應用。不要在傳輸中拔線或斷電。",
      "ref": "BTN1"
    }
  ],
  "flashingNote": "依 Rev1.00 p.12-14；磁碟名稱與 UVC 是指定韌體行為，不是 ROM ISP、板載 Nu-Link 或 VCOM。此包不附 Bootloader／應用二進位，未作實機燒錄或辨識效能認證。相機模組只定位 VC1，未捏造外接 GC0308 感測器座標。",
  "frontLabel": "正面 · MCU / 按鍵 / ICE",
  "backLabel": "背面 · USB / CMOS / SD / MIC",
  "frontNote": "元件與按鍵使用實際 PCB 參照；J2 需要外接 ICE，J3／J4 沒有接地腳。",
  "backNote": "背面按實際翻板方向鏡射。GC0308 外接模組沒有本包獨立 PCB 定位，僅標示 VC1 主板接頭。",
  "boardSource": "主板 V1.0 PADS V2007 BASIC-250L / Gerber，CAM 原點 254mm；以兩面完整焊盤獨立驗證，座標與裁切共用投影。",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/export/resource-files/en-us--UM_NuMaker-GestureAI-M55M1_EN_Rev1.00.pdf",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102026031109591132&currentFolder=/products/microcontrollers/arm-cortex-m55-mcus/m55m1-series/",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102026031109591132&currentFolder=/products/microcontrollers/arm-cortex-m55-mcus/m55m1-series/"
  }
};
