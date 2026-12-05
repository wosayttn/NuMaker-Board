"use strict";

module.exports = {
  "source": "numaker-iot-nuc980g1",
  "deployment": "numaker-iot-nuc980g1",
  "boardJson": "build-data/NUC980G1.ibom.json",
  "pcbSource": "source/NuMaker-IIoT-NUC980(G1_G2)_V11.asc",
  "bomSource": "source/NuMaker-IIoT-NUC980(G1_G2)_V11 BOM.xlsx",
  "importBom": true,
  "boardMetadata": {
    "title": "NuMaker-IIoT-NUC980G1",
    "revision": "V1.1"
  },
  "settingsSource": "tools/power_on_settings.json",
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
  "product": "NuMaker-IIoT-NUC980G1",
  "shortName": "NUC980G1",
  "revision": "V1.1",
  "familyLabel": "ARM9 · NUC980",
  "subtitle": "NK-980IOTG1 · G1/G2 共用 V1.1 PCB · G1 User Manual Rev1.01",
  "bootSwitch": "SW1",
  "signals": [
    "PG0",
    "PG1"
  ],
  "switchOnLabel": "ON = 低電位 · 0",
  "switchOffLabel": "OFF = 高電位 · 1",
  "names": {
    "SW1": "兩位開機 DIP",
    "U5": "NUC980 主處理器",
    "CON4": "UART0 VCOM / USB-C",
    "U6": "NUC123 VCOM 控制器",
    "CON9": "USB0 Device / NuWriter",
    "JP1": "USB0 ID / 強制 Host",
    "CON10": "USB1 Type-A Host",
    "JP14": "外部 +5V 輸入",
    "JP15": "RTC 備援電源",
    "K3": "系統 Reset 按鍵",
    "K1": "PE10 使用者按鍵",
    "K2": "PE12 使用者按鍵",
    "U8": "SPI NAND Flash",
    "U7": "替代 SPI Flash 封裝位置",
    "R24": "PG3 Watchdog 焊接設定",
    "R25": "PG5 UART 訊息焊接設定",
    "R26": "PG8 QSPI 子類型設定",
    "R27": "PG9 QSPI 子類型設定",
    "CON8": "SD1 / microSD 卡槽",
    "CON5": "Ethernet0 RJ45",
    "U9": "Ethernet PHY",
    "CON12": "主 CPU JTAG / UART0",
    "CON3": "NUC123 VCOM ICE",
    "U11": "NAU88C22 音訊 Codec",
    "M1": "板載麥克風",
    "CON6": "喇叭輸出",
    "CON7": "耳機音訊插座",
    "CN1": "音訊 AUX 輸入／輸出",
    "LED1": "紅色電源保護燈",
    "LED2": "綠色電源狀態燈",
    "LED3": "PB8 黃色使用者 LED",
    "LED4": "PG15 綠色使用者 LED",
    "LED5": "PB13 紅色使用者 LED",
    "NU1": "Arduino 電源排針",
    "NU2": "Arduino PWM / SPI / I2C 排針",
    "NU3": "Arduino UART / ADC 排針",
    "NU4": "Arduino UART / I2C 排針",
    "NU5": "Arduino SPI0 排針",
    "CON11": "EBI / ADC 擴充接頭",
    "U15": "CAN0 收發器",
    "U14": "CAN1 收發器",
    "U13": "CAN2 收發器",
    "U16": "CAN3 收發器",
    "CON15": "CAN0 H/L 端子",
    "CON14": "CAN1 H/L 端子",
    "JP2": "CAN2 H/L 端子",
    "JP13": "CAN3 H/L 端子",
    "JP10": "PC3 EBI / CAN0 RX 選擇",
    "JP11": "PC4 EBI / CAN0 TX 選擇",
    "JP4": "PG13 JTAG / CAN1 RX 選擇",
    "JP5": "PG14 JTAG / CAN1 TX 選擇",
    "JP3": "PB8 LED / CAN2 RX 選擇",
    "JP12": "PC0 EBI / CAN2 TX 選擇",
    "JP7": "PA0 I2C / CAN3 RX 選擇",
    "JP8": "PA1 I2C / CAN3 TX 選擇"
  },
  "icons": {
    "SW1": "cpu",
    "CON4": "usb",
    "CON9": "usb",
    "CON5": "network",
    "CON8": "memory-stick",
    "U8": "memory-stick",
    "U5": "cpu",
    "K3": "rotate-ccw",
    "R26": "cable",
    "R27": "cable"
  },
  "markerRefs": [
    "SW1",
    "CON4",
    "CON9",
    "CON5",
    "CON8",
    "U8",
    "U5",
    "K3",
    "R26",
    "R27"
  ],
  "markerOffsets": {
    "R26": {
      "x": 0,
      "y": -18
    },
    "R27": {
      "x": 0,
      "y": 18
    }
  },
  "storageLabel": "開機來源",
  "modes": [
    {
      "id": "boot",
      "label": "所選來源開機",
      "caption": "依 G1 手冊設定 SW1.1/2"
    },
    {
      "id": "download",
      "label": "USB ISP 下載",
      "caption": "SW1.1/2 = ON / ON"
    }
  ],
  "storage": [
    {
      "id": "spinand",
      "label": "SPI NAND",
      "caption": "QSPI0 · R27焊接；R26焊接為1-bit、移除為4-bit，須核對實裝",
      "ref": "U8",
      "script": "NuWriter.exe"
    },
    {
      "id": "spinor",
      "label": "SPI NOR",
      "caption": "QSPI0 · R27移除；R26焊接為4-bit、移除為1-bit，非已裝配NOR保證",
      "ref": "R26",
      "script": "NuWriter.exe"
    },
    {
      "id": "sd",
      "label": "SD/eMMC",
      "caption": "CON8 SD1介面 · 需符合實際卡片／eMMC裝置與映像",
      "ref": "CON8",
      "script": "NuWriter.exe"
    },
    {
      "id": "nand",
      "label": "NAND",
      "caption": "平行NAND開機編碼；不能當成板載U8 SPI NAND的同一設定",
      "ref": "SW1",
      "script": "NuWriter.exe"
    },
    {
      "id": "usb",
      "label": "USB",
      "caption": "CON9 USB0 Device · JP1不可強制Host，不接錯CON4 VCOM",
      "ref": "CON9",
      "script": "NuWriter.exe"
    }
  ],
  "downloadRef": "CON9",
  "downloadCable": "USB-C",
  "connectionSubtitle": "USB-C VCOM / USB0 / +5V",
  "connections": [
    {
      "icon": "usb",
      "name": "UART0 VCOM · USB-C",
      "detail": "CON4經NUC123 U6提供UART0 VCOM；手冊示例115200，實際韌體設定須相符。",
      "refs": [
        "CON4",
        "U6"
      ]
    },
    {
      "icon": "usb",
      "name": "USB0 Device · NuWriter",
      "detail": "CON9 USB-C是目標USB0，JP1短接會強制Host；USB ISP時SW1.1/2都ON。",
      "refs": [
        "CON9",
        "JP1",
        "SW1"
      ]
    },
    {
      "icon": "plug",
      "name": "5V電源與RTC",
      "detail": "手冊列CON4、CON9或JP14的5V供電方式；核對實板隔離，勿任意並接。JP15是RTC備援，不是5V輸入。",
      "refs": [
        "JP14",
        "JP15"
      ]
    },
    {
      "icon": "memory-stick",
      "name": "QSPI Flash與焊接條件",
      "detail": "SW1兩位OFF只選QSPI0；NOR/NAND與位寬依R26/R27，R26沒有BOM料值，不推定已拆除。",
      "refs": [
        "U8",
        "R26",
        "R27"
      ]
    },
    {
      "icon": "memory-stick",
      "name": "SD1/eMMC1",
      "detail": "CON8位於背面，實體為microSD/TF卡槽；eMMC裝置與有效映像須另外確認。",
      "refs": [
        "CON8"
      ]
    },
    {
      "icon": "network",
      "name": "Ethernet0 · RJ45",
      "detail": "CON5經U9 PHY連RMII_PE，介面位址與DHCP由實際韌體配置。",
      "refs": [
        "CON5",
        "U9"
      ]
    }
  ],
  "switchNotice": "依SW1.1/2順序：QSPI=OFF/OFF、SD/eMMC=OFF/ON、平行NAND=ON/OFF、USB=ON/ON。R24~R27是焊接選項，不是額外DIP位元；QSPI預設不保證實際Flash裝配或位寬。",
  "connectionNotice": "G1手冊列NUC980DK63YC，共用BOM卻列DK71YC，請先識別實際晶片／DDR再選初始化檔。手冊p.8將Reset誤寫K2；PCB與電路圖確認K3才是Reset，K2為PE12使用者鍵。",
  "flashingSteps": [
    {
      "text": "依手冊p.15~19準備CDC與NuWriter/WinUSB驅動，以及符合實際NUC980晶片／DDR的初始化檔與映像。"
    },
    {
      "text": "斷電，將SW1.1與SW1.2都設ON，選USB ISP。",
      "ref": "SW1"
    },
    {
      "text": "PC用USB-C連CON9目標USB0，確認JP1未短接強制Host；若要UART0 Console，另連CON4並核對多USB供電條件。",
      "ref": "CON9"
    },
    {
      "text": "開啟NuWriter.exe，Target選NUC980，載入適用DDR初始化檔後Continue；不直接把手冊示例當成所有實板通用設定。"
    },
    {
      "text": "使用SPI NAND時依手冊p.26~29選適當Image Type，逐一核對SPL、U-Boot、DTB、Kernel與Environment及分區。示例位址必須與實際BSP／Flash布局相符，不能無條件照抄。",
      "ref": "U8"
    },
    {
      "text": "完成後斷電，選擇所需來源並核對焊接條件；QSPI時SW1.1/2都OFF，仍須確認R26/R27的NOR/NAND與位寬。",
      "ref": "R26"
    }
  ],
  "flashingNote": "依G1 Rev1.01手冊，不依賴上電文字檔。手冊的SPI NAND是QSPI Flash，不同於平行NAND開機編碼；未知裝配、CPU型號與DDR差異保留註記，未作實機或TRM認證。",
  "frontLabel": "元件面 · CPU/USB/SW1/CAN",
  "backLabel": "背面 · SD/AUX/ICE/焊接設定",
  "frontNote": "元件位置由共用V1.1 PCB核對；K3為Reset，不能沿用手冊誤寫的K2。",
  "backNote": "背面依實際翻板方向鏡射。R26/R27圖示使用引線錯開，但選取框與裁切保持真實座標。",
  "boardSource": "G1包的ASC/BOM與G2保留來源相同；四個Gerber圖層及完整幾何核對後才重用已驗證板圖。設定與說明依G1手冊獨立建立。",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG132024061706015586&currentFolder=/products/iot-solution/iot-platform/numaker-iiot-nuc980g1/",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102024061803025572&currentFolder=/products/microprocessors/arm9-mpus/nuc980-industrial-control-iot-series/",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102024061803025572&currentFolder=/products/microprocessors/arm9-mpus/nuc980-industrial-control-iot-series/"
  }
};
