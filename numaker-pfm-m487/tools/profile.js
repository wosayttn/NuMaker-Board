"use strict";

module.exports = {
  "source": "numaker-pfm-m487",
  "deployment": "numaker-pfm-m487",
  "boardJson": "build-data/M487.ibom.json",
  "pcbSource": "source/NUMAKER-PFM-M487_V3_0.asc",
  "bomSource": "source/NUMAKER-PFM-M487_V3_0_BOM.xlsx",
  "importBom": false,
  "boardMetadata": {
    "title": "NuMaker-PFM-M487",
    "revision": "V3.0"
  },
  "settingsSource": "tools/power_on_settings.json",
  "rendering": {
    "mode": "gerber",
    "gerberDir": "source/Gerber",
    "outputDir": "power-on-assets",
    "camOffsetMm": 25.4
  },
  "product": "NuMaker-PFM-M487",
  "shortName": "M487",
  "revision": "V3.0",
  "familyLabel": "Cortex-M4 · M480 Series",
  "pageHeading": "Nu-Link / VCOM 設定",
  "subtitle": "主板 V3.0 · M487JIDAE · Nu-Link-Me / User Manual Rev1.01",
  "scenarioHeading": "Nu-Link 操作",
  "storageLabel": "目標裝置",
  "switchHeading": "Nu-Link-Me 功能開關",
  "bootSwitch": "ISW1",
  "signals": [
    "PB.13 TX",
    "PB.12 RX",
    "VCOM_EN",
    "MSG_EN"
  ],
  "switchOnLabel": "ON = 通路導通／功能啟用",
  "switchOffLabel": "OFF = 通路斷開／Normal ICE",
  "names": {
    "ISW1": "Nu-Link 四位功能開關",
    "ICEJ": "Nu-Link-Me Micro-USB",
    "U1": "M487 目標 MCU",
    "ICEU2": "Nu-Link-Me 控制器",
    "ICEU1": "Nu-Link 3.3V 穩壓器",
    "ICEJP1": "Nu-Link MCU 除錯接頭",
    "ICEJP2": "Nu-Link 目標連接介面",
    "JP1": "目標 SWD / UART 擴充介面",
    "SW1": "目標 M487 Reset",
    "SW2": "使用者按鍵 SW2",
    "SW3": "使用者按鍵 SW3",
    "CON1": "目標 HS USB OTG",
    "CON2": "目標 FS USB OTG",
    "CN1": "Ethernet RJ45",
    "U5": "Ethernet PHY",
    "T5": "Ethernet 磁性元件",
    "CN2": "耳機／麥克風插座",
    "U8": "NAU88L25 音訊 Codec",
    "U7": "音訊 1.8V 穩壓器",
    "U9": "microSD / T-Flash 卡槽",
    "U6": "外部 SPI Flash",
    "U4": "主板 3.3V 穩壓器",
    "NU1": "Arduino 電源排針",
    "NU2": "Arduino 類比排針",
    "NU5": "Arduino 數位排針 NU5",
    "NU6": "Arduino 數位／I2C 排針",
    "NU7": "Arduino ICSP / SPI 排針",
    "JP6": "目標擴充接頭 JP6",
    "JP8": "目標擴充接頭 JP8",
    "JP7": "目標擴充接頭 JP7",
    "JP9": "目標擴充接頭 JP9",
    "JP2": "目標 3.3V 接點 JP2",
    "JP3": "目標 3.3V 接點 JP3",
    "JP4": "接地接點 JP4",
    "JP5": "接地接點 JP5",
    "JP10": "接地接點 JP10",
    "JP11": "接地接點 JP11",
    "L2": "L2 地網連接／文件差異",
    "L4": "Nu-Link 至目標電源橋",
    "L5": "主穩壓器電源橋",
    "L9": "Nu-Link USB 5V 路徑",
    "L10": "外部 5V 路徑連接",
    "L11": "HS USB 5V 路徑連接",
    "L12": "FS USB 5V 路徑連接",
    "R60": "心跳 ADC 共用路徑",
    "R68": "DAC / UART RX 共用路徑",
    "R69": "OPA0 輸出選擇",
    "R70": "OPA0 負端選擇",
    "R71": "OPA0 正端選擇",
    "R72": "OPA1 輸出／SPI時脈選擇",
    "R73": "OPA1 負端／SPI MISO選擇",
    "R74": "OPA1 正端／SPI MOSI選擇",
    "R75": "OPA2 輸出選擇",
    "R76": "OPA2 負端選擇",
    "R77": "OPA2 正端選擇",
    "POWER": "主電源指示燈",
    "SD_POWER": "SD 電源相關指示燈",
    "LEDR": "紅色使用者 LED",
    "LEDG": "綠色使用者 LED",
    "LEDY": "黃色使用者 LED",
    "BUSY": "Nu-Link BUSY 指示燈",
    "IDLE": "Nu-Link IDLE 指示燈",
    "ICE": "Nu-Link ICE 狀態燈",
    "ICP": "Nu-Link ICP 狀態燈",
    "DAP": "Nu-Link DAP 控制按鍵",
    "Y1": "Nu-Link 晶體位置",
    "Y2": "目標高速晶體位置",
    "Y3": "目標低速晶體位置",
    "X1": "Ethernet 晶體位置"
  },
  "icons": {
    "ISW1": "cpu",
    "ICEJ": "usb",
    "U1": "cpu",
    "SW1": "rotate-ccw",
    "CON1": "usb",
    "CON2": "usb",
    "CN1": "network",
    "CN2": "volume-2",
    "U9": "memory-stick",
    "U6": "memory-stick"
  },
  "markerRefs": [
    "ISW1",
    "ICEJ",
    "U1",
    "SW1",
    "CON1",
    "CON2",
    "CN1",
    "CN2",
    "U9",
    "U6"
  ],
  "markerOffsets": {
    "SW1": {
      "x": 24,
      "y": 0
    },
    "ISW1": {
      "x": 0,
      "y": 18
    }
  },
  "storage": [
    {
      "id": "flash",
      "label": "M487 · 內部 Flash",
      "caption": "ISW1是Nu-Link功能設定，不是目標MCU開機來源DIP",
      "ref": "U1"
    }
  ],
  "modes": [
    {
      "id": "program",
      "label": "ICP / SWD + VCOM",
      "caption": "ISW1.1~4 = ON / ON / ON / OFF"
    },
    {
      "id": "mass",
      "label": "Mass Storage + VCOM",
      "caption": "ISW1.1~4 = ON / ON / ON / ON"
    }
  ],
  "downloadRef": "ICEJ",
  "downloadCable": "Micro-USB",
  "connectionSubtitle": "Nu-Link Micro-USB / SWD / UART0",
  "connections": [
    {
      "icon": "usb",
      "name": "Nu-Link-Me · 燒錄及VCOM",
      "detail": "PC以Micro-USB連ICEJ；ISW1.1/2接TX/RX，第3位啟用VCOM，第4位OFF選Normal ICE。",
      "refs": [
        "ICEJ",
        "ISW1"
      ]
    },
    {
      "icon": "cpu",
      "name": "目標 MCU",
      "detail": "U1為M487JIDAE LQFP144；手冊部分段落寫JI8AE，不依混用料號推定Flash容量。",
      "refs": [
        "U1",
        "SW1"
      ]
    },
    {
      "icon": "usb",
      "name": "目標 USB OTG",
      "detail": "CON1為HS、CON2為FS目標USB，不是Nu-Link燒錄口。角色與供電須按實際ID訊號、電路及韌體核對。",
      "refs": [
        "CON1",
        "CON2"
      ]
    },
    {
      "icon": "plug",
      "name": "供電與隔離元件",
      "detail": "先核對L4/L5、L9~L12及實板供電，勿任意並接來源。手冊將ICE供電橋寫L2，但PCB L2不是5V路徑。",
      "refs": [
        "L2",
        "L4",
        "L9"
      ]
    }
  ],
  "switchNotice": "基準ICP/SWD＋VCOM：第1、2、3位ON，第4位OFF。拖放燒錄基準四位ON，需相容Nu-Link韌體。第3/4位功能已由手冊定義，不能沿用其他板子的『未指定』狀態。",
  "customNotice": "自訂Nu-Link設定：請核對TX/RX通路、VCOM與MSG模式，並確認心跳感測共用訊號未衝突。",
  "connectionNotice": "手冊p.9將Audio Codec寫U2，但PCB/BOM為U8 NAU88L25；SW1才是目標Reset。手冊部分供電橋與USB ID極性文字和本版電路不一致，不依此指示任意短接或接外部電源。",
  "flashingHeading": "Nu-Link 燒錄流程",
  "flashingSteps": [
    {
      "text": "核對實板供電橋與電源隔離，使用已確認的單一供電方式；不要將手冊L2文字當作本版5V短接位置。",
      "ref": "L9"
    },
    {
      "text": "ICP/SWD模式將ISW1.1/2/3設ON、.4設OFF；如需Mass Storage，依手冊與相容Nu-Link韌體將.4設ON。",
      "ref": "ISW1"
    },
    {
      "text": "PC以Micro-USB連ICEJ，不是目標USB的CON1或CON2。",
      "ref": "ICEJ"
    },
    {
      "text": "SWD/ICP使用相容Nuvoton工具、驅動與已確認的目標映像，核對實際M487型號及保護設定後操作。",
      "ref": "U1"
    },
    {
      "text": "Mass Storage須確認相容Nu-Link韌體已列舉磁碟，再使用符合目標與工具規格的.bin映像；不猜寫入位址或保證任意映像可啟動。"
    },
    {
      "text": "需要UART0時核對ISW1前三位及韌體序列設定；速率與格式不從其他板型推定。",
      "ref": "ISW1"
    }
  ],
  "flashingNote": "依Rev1.01手冊與保留V3.0 PCB建立。這些是明示且可調整的操作基準，不是實測出廠開關位置。外接電源、心跳感測及共用訊號須另核對，非醫療用途，也未作實機或TRM認證。",
  "frontLabel": "正面 · M487 / Nu-Link / 接頭",
  "backLabel": "背面 · SD / Flash / 供電橋",
  "frontNote": "元件位置以實際V3.0 PCB為準；手冊的Codec等部分參照與本版有差異。",
  "backNote": "背面按實際翻板方向鏡射。心跳觸摸區沒有獨立元件參照，未捏造熱點；相關R60/R68~R77可由清單定位。",
  "boardSource": "原始PADS V9.5與CAM原點25.4mm的Gerber對位；來源CAM輸出設定含雜訊，僅於記憶體略過，原檔與雜湊完整保留。",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG0120180420144451",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL0120180420145943",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL0120180420145943"
  }
};
