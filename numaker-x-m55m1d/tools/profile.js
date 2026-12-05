"use strict";

module.exports = {
  source: "numaker-x-m55m1d", deployment: "numaker-x-m55m1d",
  boardJson: "build-data/NuMaker-X-M55M1_V21_0416.ibom.json",
  pcbSource: "source/NuMaker-X-M55M1_V21_0416.asc", importBom: false,
  boardMetadata: { title:"NuMaker-X-M55M1D", revision:"V2.1" },
  rendering: { mode:"gerber", gerberDir:"source/Gerber", outputDir:"power-on-assets", camOffsetMm:254 },
  settingsSource: "tools/power_on_settings.json",
  renderEntry: "tools/render_assembly_gerber.py", guideBuilder: "tools/build_assembly_guide.js",
  product: "NuMaker-X-M55M1D", shortName: "X-M55M1D", revision: "V2.1",
  familyLabel: "NuMaker · Hardware configuration", pageHeading: "ICP 與 VCOM 設定",
  subtitle: "V2.1 · NuMaker-X-M55M1 設計 / Nu-Link2-Me V3.2",
  scenarioHeading: "ICP 燒錄", storageLabel: "目標裝置", switchHeading: "Nu-Link2-Me VCOM",
  bootSwitch: "ICESW2", signals: ["MCU_TX", "MCU_RX", "--", "MSG_EN"],
  switchOnLabel: "ON = 開關導通", switchOffLabel: "OFF = 開關斷開",
  switchNotice: "第 1、2 位設為 ON，啟用 UART0 VCOM。第 3、4 位未在原設定中指定，請保留實際板上的設定；它們不是開機來源選擇。",
  customNotice: "VCOM 通路未完整啟用：請核對第 1、2 位。",
  names: { ICESW2:"Nu-Link2-Me VCOM 開關", ICEJ2:"Nu-Link2-Me USB-C", U1:"M55M1 目標 MCU", RESET:"目標 MCU Reset" },
  icons: { ICESW2:"cpu", ICEJ2:"usb", U1:"cpu", RESET:"rotate-ccw" },
  markerOffsets: { ICESW2:{x:0,y:-14} },
  storage: [{ id:"flash", label:"M55M1 · ICP", caption:"M55M1 目標 MCU", ref:"U1" }],
  modes: [{ id:"program", label:"ICP 燒錄 / VCOM", caption:"Nu-Link2-Me · UART0 VCOM" }],
  downloadRef: "ICEJ2", downloadCable: "USB-C",
  connections: [
    { icon:"usb", name:"Nu-Link2-Me · ICP", detail:"PC 以 USB-C 線連接 Nu-Link2-Me 的 USB 接頭。", refs:["ICEJ2"] },
    { icon:"usb", name:"Debug Console · UART0 VCOM", detail:"Nu-Link2-Me VCOM；ICESW2 第 1、2 位設為 ON。", refs:["ICESW2"] },
    { icon:"rotate-ccw", name:"目標 MCU Reset", detail:"RESET 接至目標的 TICERST。", refs:["RESET"] },
  ],
  connectionSubtitle: "Nu-Link2-Me / USB-C / UART0",
  connectionNotice: "ICP 與 VCOM 使用 ICEJ2，不是目標 MCU 的 J12 / J13。UART0 的鮑率與資料格式依韌體設定。版本依 NuMaker-X-M55M1 r2.1 原理圖；PADS 仍含舊 BETA 標示。",
  flashingSteps: [
    { text:"將 Nu-Link2-Me DIP 第 1、2 位設為 ON；第 3、4 位保留原設定。", ref:"ICESW2" },
    { text:"PC 以 USB-C 線連接 Nu-Link2-Me USB 接頭。", ref:"ICEJ2" },
    { text:"啟動 Nuvoton ICP Programming Tool，選擇對應的 Target series，並進行 programming。", ref:"U1" },
  ],
  flashingNote: "ICP 工具、驅動程式與燒錄映像需另行準備。",
  frontLabel: "正面 · M55M1 / Nu-Link2-Me", backLabel: "背面 · V2.1",
  frontNote: "Nu-Link2-Me 位於板圖右側；ICEJ2 與 ICESW2 皆在正面。",
  backNote: "背面依實際翻板方向鏡射顯示。",
  boardSource: "位置依 PADS 板檔，板圖由 Gerber 渲染；套件未附 BOM，未知元件數值保持空白。",
};
const manualSettings = require("./power_on_settings.json");
module.exports.markerRefs = ["ICESW2","ICEJ2","U1","RESET"];
module.exports.names = Object.fromEntries(Object.entries(manualSettings.components).map(([reference,component]) => [reference,component.name]));
module.exports.switchNotice = "依手冊 p.32、44，ICESW2 第 1、2 位 ON 啟用 PB13 / UART0_TXD、PB12 / UART0_RXD VCOM；第 3、4 位保留實際設定，不作開機來源。";
module.exports.connectionNotice = "手冊 Rev 1.01 有 M467HJ 等沿用文字，主板以 M55M1H2LJAE V2.1 PCB 核對；子板位置仍使用各自驗證的座標。 ICP/VCOM 接 ICEJ2，與目標 USB 分開；手冊終端設定為示例，實際依韌體。";
module.exports.flashingHeading = "燒錄與偵錯接線";
module.exports.flashingSteps = [{text:"依匹配的使用者手冊確認供電與隔離，ICESW2 第 1、2 位 ON，第 3、4 位保留實際設定。",ref:"ICESW2"},{text:"PC 連接 Nu-Link USB 接頭並安裝對應驅動，確認 VCOM 與目標裝置。",ref:"ICEJ2"},{text:"使用匹配的 BSP、IDE／官方工具進行 SWD 偵錯或 ICP；離線燒錄前須先準備離線資料。",ref:"U1"}];
module.exports.flashingNote = "設定來源為保留的板卡使用者手冊；驅動、BSP、工具與映像需另備，未進行實機認證。";

module.exports.markerRefs.push("CON1","CON2","cmos.VC1","cmos.CON1","lcd.CON1","lcd.CON2","lcd.CON3","lcd.J1");
module.exports.officialDownloads = {"manual": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=UG132025091911464523&currentFolder=/products/microcontrollers/arm-cortex-m55-mcus/m55m1-series/", "schematic": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102025092207032917&currentFolder=/products/microcontrollers/arm-cortex-m55-mcus/m55m1-series/", "hardware": "https://www.nuvoton.com/resource-download.jsp?tp_GUID=HL102025092207032917&currentFolder=/products/microcontrollers/arm-cortex-m55-mcus/m55m1-series/"};
