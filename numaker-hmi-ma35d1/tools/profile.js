"use strict";

module.exports = {
  "source": "numaker-hmi-ma35d1",
  "deployment": "numaker-hmi-ma35d1",
  "pcbSource": "source/package/NUMAKER_BASE_MA35D1_V21_1213.zip-extracted/NUMAKER_MA35D1_BASE_V21-VX.asc",
  "bomSource": "source/package/NUMAKER_BASE_MA35D1_V21_1213.zip-extracted/BM_NUMAKER_MA35D1_BASE_V21.xls",
  "importBom": true,
  "boardJson": "build-data/MA35D1-base.ibom.json",
  "boardMetadata": {
    "title": "NuMaker-BASE-MA35D1B1",
    "revision": "V2.1"
  },
  "rendering": {
    "mode": "gerber",
    "gerberDir": "source/Gerber/base",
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
  "product": "NuMaker-HMI-MA35D1-S1",
  "shortName": "MA35D1-S1",
  "revision": "BASE V2.1 / SOM V2.2",
  "subtitle": "底板定位 · MA35D16A887C / eMMC1 在 SOM · 手冊 Rev 1.09",
  "bootSwitch": "SW4",
  "signals": [
    "PG0",
    "PG1",
    "PG2",
    "PG3",
    "PG4",
    "PG5",
    "PG6",
    "PG7"
  ],
  "storageLabel": "預定開機來源",
  "switchOnLabel": "ON = H / 1",
  "switchOffLabel": "OFF = L / 0",
  "switchNotice": "依手冊 p.34-36、55-56；eMMC1 4/8-bit 可選，預設採 1.8V / 8-bit。未指定尾端欄位是可編輯基準，不是出廠設定。NAND Page/ECC=00 Ignore，須另核對映像；USB Host 開機在 S1 不支援。",
  "bootNotice": "CPU 與 eMMC 在 SOM，不在底板 U1/U3。本頁 eMMC 位置連結指向底板 SOM 介面 CON3，不是 eMMC 晶片座標。U8 是 1.8V SPI NAND；SPI NOR 僅編碼示例，須換料並核對兩板電壓。SD0 僅 4-bit。",
  "modes": [
    {
      "id": "boot",
      "label": "來源開機",
      "caption": "依 SW4 與已備妥的映像"
    },
    {
      "id": "download",
      "label": "USB Device 下載",
      "caption": "下載一律接 CON5 / USB0 Device，非選定來源接頭"
    }
  ],
  "storage": [
    {
      "id": "emmc8",
      "label": "eMMC1 · 8-bit",
      "caption": "SOM U3 · 1.8V；位置連結為底板介面",
      "ref": "CON3"
    },
    {
      "id": "emmc4",
      "label": "eMMC1 · 4-bit",
      "caption": "SOM U3 · 1.8V；位置連結為底板介面",
      "ref": "CON3"
    },
    {
      "id": "sd0",
      "label": "SD 卡 · SD0",
      "caption": "CON4 標準 SD · 3.3V / 4-bit",
      "ref": "CON4"
    },
    {
      "id": "spinand",
      "label": "SPI NAND · QSPI0",
      "caption": "U8 · 1.8V / 1-bit",
      "ref": "U8"
    },
    {
      "id": "nand",
      "label": "Raw NAND",
      "caption": "U4 · Page / ECC 須核對",
      "ref": "U4"
    },
    {
      "id": "spinor",
      "label": "SPI NOR · 條件式",
      "caption": "僅 IBR 編碼；須換料並核對電壓",
      "ref": "SW4"
    },
    {
      "id": "usb",
      "label": "USB Device",
      "caption": "CON5 · USB0 Device",
      "ref": "CON5"
    }
  ],
  "names": {
    "SW4": "開機 DIP",
    "CON1": "DC 5V / 2A",
    "SW1": "5V 電源滑動開關",
    "CON2": "SOM P1 介面",
    "CON3": "SOM P2 介面（非 eMMC 位置）",
    "U8": "1.8V SPI NAND",
    "U4": "Raw NAND",
    "CON4": "SD0 標準 SD",
    "CON5": "USB0 Host / Device",
    "CON6": "USB1 Host",
    "CON21": "UART0 VCOM",
    "U29": "NUC123 VCOM MCU",
    "J9": "NUC123 ICE 選配",
    "R89": "USB0 強制 Host 焊接選配",
    "U9": "RGMII0 變壓器",
    "U10": "RGMII0 RJ45",
    "U11": "RGMII1 RJ45",
    "U12": "RGMII1 變壓器",
    "CON7": "CCAP0",
    "CON8": "CCAP1",
    "J6": "EADC0 輸入",
    "CON10": "EBI 擴充",
    "CON19": "SWJ / JTAG",
    "CON20": "ETM 追蹤",
    "J8": "SWD",
    "J7": "SWJ Reset 跳線",
    "J1": "UART0 / Tamper / CAN（無 GND）",
    "CON13": "RS232 / UART11",
    "CON14": "RS232 / UART16",
    "CON15": "RS485 / UART12",
    "CON16": "RS485 / UART14",
    "U21": "UART11 RS232",
    "U22": "UART16 RS232",
    "U23": "UART12 RS485",
    "U24": "UART14 RS485",
    "CON17": "CAN1 L / H",
    "CON18": "CAN3 L / H",
    "U25": "CAN1 收發器",
    "U26": "CAN3 收發器",
    "J12": "RS485 / VSS 擴充",
    "J10": "2-pin 風扇",
    "J11": "4-pin 風扇選配",
    "SW2": "底板目標 Reset",
    "SW3": "RTC Wakeup 選配位置",
    "CON9": "LCD7 主板介面",
    "U18": "NAU88C22 音訊",
    "CON11": "CTIA 耳機",
    "M1": "板上麥克風",
    "CON12": "SC0 SIM 卡",
    "SW5": "KEY1 / PD8",
    "SW6": "KEY2 / PD9",
    "SW7": "KEY3 / PF14 1.8V",
    "LEDG4": "LED0 / PJ14",
    "LEDR1": "LED1 / PJ15",
    "U31": "MEMS 數位麥克風",
    "U32": "MPU6500 六軸感測器",
    "T14": "右喇叭焊點",
    "T15": "左喇叭焊點",
    "T23": "蜂鳴器正端",
    "T24": "蜂鳴器 VSS",
    "R42": "SD0 電源控制選配",
    "T1": "5V 輸入焊點 T1",
    "T2": "5V 輸入焊點 T2",
    "T3": "VSS 焊點 T3",
    "T4": "VSS 焊點 T4",
    "T5": "VSS 焊點 T5",
    "T6": "VSS 焊點 T6",
    "T7": "VSS 焊點 T7",
    "T8": "VSS 焊點 T8"
  },
  "icons": {
    "SW4": "cpu",
    "CON1": "power",
    "SW1": "power",
    "CON2": "cable",
    "CON3": "cable",
    "U8": "memory-stick",
    "U4": "memory-stick",
    "CON4": "memory-stick",
    "CON5": "usb",
    "CON6": "usb",
    "CON21": "usb",
    "U10": "network",
    "U11": "network",
    "SW2": "rotate-ccw",
    "CON9": "cable"
  },
  "markerRefs": [
    "SW4",
    "CON1",
    "SW1",
    "CON3",
    "U8",
    "U4",
    "CON4",
    "CON5",
    "CON21",
    "U10",
    "U11",
    "SW2",
    "CON9"
  ],
  "downloadRef": "CON5",
  "downloadCable": "Micro-USB",
  "connections": [
    {
      "icon": "power",
      "name": "電源 · DC 5V / 2A",
      "detail": "CON1 接正確極性的電源供應器，再將底板 SW1 滑到 ON；不是 USB-C 供電。",
      "refs": [
        "CON1",
        "SW1"
      ]
    },
    {
      "icon": "cable",
      "name": "SOM 必要組件",
      "detail": "CPU、PMIC、16GB eMMC 在 SOM；CON2 / CON3 分別接 SOM P1 / P2。本圖只定位底板。",
      "refs": [
        "CON2",
        "CON3"
      ]
    },
    {
      "icon": "usb",
      "name": "USB0 · Device 下載",
      "detail": "PC 接 CON5；R89 不可強制 Host。S1 不支援 USB Host 開機。",
      "refs": [
        "CON5",
        "R89"
      ]
    },
    {
      "icon": "usb",
      "name": "UART0 · VCOM",
      "detail": "PC 接 CON21。手冊 p.57 範例 115200、8N1、無流控；實際依韌體。",
      "refs": [
        "CON21"
      ]
    },
    {
      "icon": "memory-stick",
      "name": "eMMC1 與 SD0",
      "detail": "eMMC1 是 SOM U3；底板 CON4 為標準 SD0，不是 microSD 或 SD1 卡槽。",
      "refs": [
        "CON3",
        "CON4"
      ]
    },
    {
      "icon": "cable",
      "name": "V2.1 擴充注意",
      "detail": "J1 包含 UART0、Tamper、CAN，沒有 GND。另從已確認的 VSS 接點共地。",
      "refs": [
        "J1",
        "J12"
      ]
    }
  ],
  "connectionNotice": "本頁採 V2.1 底板，不套用舊 V2.0 的 J1 腳位；V2.1 J1 沒有 GND。SW3 在 V2.1 列 NC，不作必要啟動按鍵。CAN 手冊為 TCAN337GDR，但 PCB/BOM 為 TLE9351VSJ；照片 U8 型號舊字樣與文字/BOM 亦不同。PHY、CPU、PMIC、eMMC 位於獨立 SOM，不能以底板同名 U 參考替代。",
  "flashingHeading": "啟動與 USB 下載接線",
  "flashingSteps": [
    {
      "text": "確認 V2.2 SOM 已按方向接上 V2.1 底板，兩組 120-pin 介面均正確就位；選定已備妥映像的來源。",
      "ref": "CON3"
    },
    {
      "text": "依手冊 eMMC1 快速啟動採 1.8V、SD/eMMC、Port1；4/8-bit 須與映像配置一致。USB 下載則選 USB Device 模式。",
      "ref": "SW4"
    },
    {
      "text": "接 DC 5V / 2A 至 CON1，將底板 SW1 設為 ON。需要下載時，PC 資料線接 CON5，不接 VCOM CON21。",
      "ref": "CON1"
    },
    {
      "text": "選用 CON21 觀察 UART0；更改開機設定後按底板 SW2 Reset。工具、驅動與映像依另備的官方文件操作。",
      "ref": "SW2"
    }
  ],
  "flashingNote": "不產生未經手冊確認的批次燒錄命令。Secure Boot DIP 不表示已配置或可解除 OTP／金鑰。RTC Wakeup SW3 的選配空位不是出貨已裝的保證。",
  "frontLabel": "底板正面 · V2.1",
  "backLabel": "底板背面 · V2.1",
  "frontNote": "定位為 NuMaker-BASE-MA35D1B1；SOM 與 LCD 原檔另保留，不混入底板座標。",
  "backNote": "背面鏡射；RJ45、音訊、按鍵、感測器與 LCD 接頭依真實板面顯示。",
  "boardSource": "V2.1 PADS/BOM 與原始 Gerber；SOM V2.2 另有獨立 JSON/報告作來源核對。",
  "officialDownloads": {
    "manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG132022101900252882",
    "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102022102107140870",
    "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102022102107140870"
  }
};
