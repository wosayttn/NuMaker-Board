"use strict";

const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const { createSettings, loadBoardSettings, browserSettingsSource } = require("./power_on_settings.js");
const { profiles } = require("./power_on_profiles.js");
const baseline = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2],"utf8")) : null;
let checkedStates = 0;

for (const [id,profile] of Object.entries(profiles)) {
  const boardDir = path.resolve(__dirname,"..",profile.deployment);
  const model = loadBoardSettings(boardDir);
  const data = JSON.parse(fs.readFileSync(path.join(boardDir,profile.settingsSource),"utf8"));
  assert.ok(!fs.existsSync(path.join(boardDir,"tools/power_on_settings.js")),id+" should not retain redundant tools/power_on_settings.js wrapper");
  assert.ok(!fs.existsSync(path.join(boardDir,"tools/render_gerber.py")),id+" should not retain redundant tools/render_gerber.py wrapper");
  assert.ok(!fs.existsSync(path.join(boardDir,profile.rendering.outputDir,"lucide-icons.json")),id+" should use shared tools/lucide-icons.json");
  for (const kind of ["manual","schematic","hardware"]) {
    const url = profile.officialDownloads?.[kind];
    assert.ok(typeof url === "string" && url.startsWith("https://www.nuvoton.com/"),id+" requires official Nuvoton download URL for "+kind);
  }
  assert.ok(data.manual?.file&&data.manual.revision&&data.manual.date&&/^[a-f0-9]{64}$/.test(data.manual.sha256),id+" requires retained manual provenance");
  for (const [reference,component] of Object.entries(data.components)) {
    assert.ok(component.description?.length>30,id+" "+reference+" requires a manual-derived description");
    assert.ok(component.manualPages?.length&&component.manualPages.every(page=>Number.isInteger(page)&&page>0),id+" "+reference+" requires PDF pages");
  }
  const context = vm.createContext({});
  vm.runInContext(browserSettingsSource(boardDir),context);
  const browser = context.HardwareGuide;
  const normalize = value => JSON.parse(JSON.stringify(value));
  for (let value=0;value<2**data.switchCount;value++) {
    const bits = Array.from({length:data.switchCount},(_,index) => Boolean(value & (1 << index)));
    const summary = model.describe(bits);
    const rows = model.getLogicRows(bits);
    assert.deepEqual(normalize(browser.describe(bits)),summary);
    assert.deepEqual(normalize(browser.getLogicRows(bits)),rows);
    assert.equal(rows.length,data.switchCount);
    if (baseline) {
      assert.deepEqual(summary,baseline[id].interpretations[value].summary);
      assert.deepEqual(rows,baseline[id].interpretations[value].rows);
    }
    checkedStates++;
  }
  if (baseline) assert.deepEqual(model.components,baseline[id].components);
  for (const storage of profile.storage) for (const {id:mode} of profile.modes || [{id:"download"},{id:"boot"}]) {
    const bits = model.getPreset(storage.id,mode);
    if (baseline) assert.deepEqual(bits,baseline[id].presets[storage.id+"/"+mode]);
    assert.deepEqual(normalize(browser.getPreset(storage.id,mode)),bits);
    assert.equal(model.matchesPreset(bits,storage.id,mode),true);
    bits[0] = !bits[0];
    assert.equal(model.matchesPreset(bits,storage.id,mode),false);
    assert.notDeepEqual(model.getPreset(storage.id,mode),bits);
  }
  assert.throws(() => model.describe([]),TypeError);
  assert.throws(() => model.describe(Array(data.switchCount)),TypeError);
  assert.throws(() => model.getPreset("unknown","boot"),RangeError);
  assert.throws(() => model.validatePlacements({}),Error);
  const badData = structuredClone(data);
  const bitRule = Object.values(badData.fields).find(rule => Object.hasOwn(rule,"bit") || Object.hasOwn(rule,"bits"));
  if (Object.hasOwn(bitRule,"bit")) bitRule.bit = data.switchCount;
  else bitRule.bits[0] = data.switchCount;
  assert.throws(() => createSettings(badData),RangeError);
  console.log("PASS: "+id+" state/row/preset parity, browser output and invalid-state validation");
}
assert.equal(checkedStates,Object.values(profiles).reduce((total,profile) => total + 2 ** profile.signals.length,0));
const unsupported = loadBoardSettings(path.resolve("numaker-iot-ma35d03f80"));
const sdBits = unsupported.getPreset("sd1","boot"); sdBits[7] = true;
assert.equal(unsupported.describe(sdBits).sdBus,"Not supported");
const fixture = fs.mkdtempSync(path.join(os.tmpdir(),"numaker-settings-fixture-"));
try {
  const source = JSON.parse(fs.readFileSync(path.resolve("numaker-iot-ma35d05ki1/tools/power_on_settings.json"),"utf8"));
  for (const kind of ["valid","external","mismatch","wrongBoard","manual","changedManual","externalManual"]) {
    const directory = path.join(fixture,kind);
    fs.mkdirSync(path.join(directory,"tools"),{recursive:true});
    const data = structuredClone(source);
    delete data.manual;
    if (["manual","changedManual","externalManual"].includes(kind)) {
      const content = Buffer.from("retained manual source fixture");
      fs.writeFileSync(path.join(directory,"manual.pdf"),content);
      data.manual = {file:kind === "externalManual" ? "../outside.pdf" : "manual.pdf",
        sha256:kind === "changedManual" ? "0".repeat(64) : crypto.createHash("sha256").update(content).digest("hex")};
    }
    fs.writeFileSync(path.join(directory,"tools/data.json"),JSON.stringify(data));
    const profile = {deployment:kind==="wrongBoard"?"another-board":source.board,
      settingsSource:kind==="external"?"../outside.json":"tools/data.json",
      bootSwitch:kind==="mismatch"?"WRONG":source.bootSwitch,signals:Array(source.switchCount).fill("GPIO")};
    fs.writeFileSync(path.join(directory,"tools/profile.js"),"module.exports="+JSON.stringify(profile)+";");
    if (kind==="valid") assert.equal(loadBoardSettings(directory).getPreset("spinand","boot").length,6);
    if (kind==="external") assert.throws(() => loadBoardSettings(directory),/inside the board/);
    if (kind==="mismatch") assert.throws(() => loadBoardSettings(directory),/does not match/);
    if (kind==="wrongBoard") assert.throws(() => loadBoardSettings(directory),/does not match/);
    if (kind==="manual") assert.equal(loadBoardSettings(directory).getPreset("spinand","boot").length,6);
    if (kind==="changedManual") assert.throws(() => loadBoardSettings(directory),/User manual changed/);
    if (kind==="externalManual") assert.throws(() => loadBoardSettings(directory),/User manual must stay inside/);
  }
} finally { fs.rmSync(fixture,{recursive:true,force:true}); }
console.log("PASS: "+checkedStates+" states verified; MA35D03 SD 8-bit restriction preserved.");
for (const id of ["ma35d03f80","ma35d16fj87c"]) {
  const model=loadBoardSettings(path.resolve(profiles[id].deployment));
  assert.equal(model.getPreset("spinand","boot")[1],true,id+" SPI NAND must select 1.8V");
}
{
  const model=loadBoardSettings(path.resolve(profiles.ma35d05ki1.deployment));
  for (const target of profiles.ma35d05ki1.storage) {
    const bits=model.getPreset(target.id,"download");
    assert.equal(bits[5],false,"USB Device download must not force ID low / Host");
    assert.equal(model.describe(bits).usb0Role,"Cable-defined / Device compatible");
  }
  const host=model.getPreset("usbh0","boot");
  assert.equal(host[5],true);
  assert.equal(model.describe(host).usb0Role,"Host (ID forced low)");
}
{
  const model=loadBoardSettings(path.resolve(profiles.nuc980g2.deployment));
  assert.deepEqual(model.getPreset("sd","boot"),[false,true]);
  assert.deepEqual(model.getPreset("nand","boot"),[true,false]);
  assert.equal(model.describe([false,true]).bootSource,"SD/eMMC");
  assert.equal(model.describe([true,false]).bootSource,"NAND Flash");
}
console.log("PASS: every registered board has manual provenance/annotations; corrected USB ID, 1.8V QSPI and G2 SD/NAND tables are enforced.");
const lowActive = createSettings({bootSwitch:"SW1",switchCount:2,presets:{flash:{boot:[false,false],download:[true,true]}},components:{},
  fields:{sourceCode:{bits:[0,1],invert:true},bootSource:{field:"sourceCode",values:["USB","NAND","SD","QSPI"]}},
  rows:[{signal:"PG0",label:"bit 0",value:{bit:0,on:"0",off:"1"}},{signal:"PG1",label:"bit 1",value:{bit:1,on:"0",off:"1"}}]});
for (const [bits,expected] of [[[true,true],"USB"],[[false,true],"NAND"],[[true,false],"SD"],[[false,false],"QSPI"]]) assert.equal(lowActive.describe(bits).bootSource,expected);
console.log("PASS: active-low two-switch decode distinguishes USB/NAND/SD/QSPI without changing active-high board rules.");
if (profiles.ma35d1) {
  const profile=profiles.ma35d1,model=loadBoardSettings(path.resolve(profile.deployment));
  const expected={emmc8:[true,true,true,false,false,false,true,true],emmc4:[true,true,true,false,false,false,true,false],
    sd0:[true,false,true,false,false,false,false,false],spinand:[true,true,false,false,false,false,false,false],
    nand:[true,false,false,true,false,false,false,false],spinor:[true,true,false,false,false,false,false,true],
    usb:[true,false,true,true,false,false,false,false]};
  assert.equal(profile.cpuCore,"cortex-a35");
  assert.equal(profile.bootSwitch,"SW4");
  assert.equal(profile.downloadRef,"CON5");
  for (const [storage,bits] of Object.entries(expected)) {
    assert.deepEqual(model.getPreset(storage,"boot"),bits);
    assert.deepEqual(model.getPreset(storage,"download"),expected.usb);
  }
  for (let value=0;value<256;value++) {
    const bits=Array.from({length:8},(_,index)=>Boolean(value&(1<<index))),summary=model.describe(bits);
    assert.equal(summary.bootSource,["QSPI0 Flash","SD / eMMC","Raw NAND","USB"][(value>>2)&3]);
    assert.equal(summary.sdBus,bits[6]?(bits[7]?"8-bit":"4-bit"):(bits[7]?"Not supported for SD0":"4-bit"));
    assert.equal(summary.spiType,["SPI NAND 1-bit","Reserved","SPI NOR 1-bit","Reserved"][(value>>6)&3]);
    assert.equal(summary.nandPage,["Ignore","2KB","4KB","8KB"][(value>>4)&3]);
    assert.equal(summary.nandEcc,["Ignore","BCH T12","BCH T24","No ECC"][(value>>6)&3]);
    assert.equal(summary.usbBootMode,bits[4]?"Not supported (USB Host on S1)":"USBD Device");
  }
  assert.deepEqual(Object.keys(model.components).sort(),Object.keys(profile.names).sort());
  const retained=JSON.parse(fs.readFileSync(path.resolve(profile.deployment,profile.boardJson),"utf8"));
  for (const [reference,component] of Object.entries(model.components)) {
    assert.ok(retained.pcbdata.footprints.some(part=>part.ref===reference),reference);
    assert.ok(component.description.length>30,reference);
    assert.ok(component.manualPages.length>0&&component.manualPages.every(page=>page>=1&&page<=101));
  }
  assert.ok(model.components.J1.type.includes("no GND"));
  assert.ok(model.components.CON3.description.includes("SOM U3"));
  assert.equal(model.components.U1,undefined);
  assert.throws(()=>model.getPreset("usbh0","boot"),RangeError);
  console.log("PASS: MA35D1-S1 14 presets, 256 decodes, eMMC1 4/8-bit, SD0 restrictions and unsupported USB Host boot.");
}
if (profiles.ma35h0) {
  const profile=profiles.ma35h0, model=loadBoardSettings(path.resolve(profile.deployment));
  const heads={sd0:[true,false,true,false,false,false,false,false],spinand:[true,true,false,false,false,false,false,false],
    sd1:[true,false,true,false,false,false,true,false],nand:[true,false,false,true,false,false,false,false],
    spinor:[true,true,false,false,false,false,false,true],usb:[true,false,true,true,false,false,false,false],
    usbh0:[true,false,true,true,true,false,false,false],usbh1:[true,false,true,true,true,true,false,false]};
  assert.equal(profile.cpuCore,"cortex-a35");
  for (const [storage,bits] of Object.entries(heads)) {
    assert.deepEqual(model.getPreset(storage,"boot"),bits);
    assert.deepEqual(model.getPreset(storage,"download"),heads.usb);
  }
  for (let value=0;value<256;value++) {
    const bits=Array.from({length:8},(_,index)=>Boolean(value&(1<<index))), summary=model.describe(bits);
    assert.equal(summary.bootSource,["QSPI0 Flash","SD / eMMC","Raw NAND","USB"][(value>>2)&3]);
    assert.equal(summary.spiType,["SPI NAND 1-bit","Reserved","SPI NOR 1-bit","Reserved"][(value>>6)&3]);
    assert.equal(summary.nandPage,["Ignore","2KB","4KB","8KB"][(value>>4)&3]);
    assert.equal(summary.nandEcc,["Ignore","BCH T12","BCH T24","No ECC"][(value>>6)&3]);
    assert.equal(summary.sdBus,bits[7]?"Not supported":"4-bit");
  }
  const retained=JSON.parse(fs.readFileSync(path.resolve(profile.deployment,profile.boardJson),"utf8"));
  assert.deepEqual(Object.keys(model.components).sort(),Object.keys(profile.names).sort());
  for (const [reference,component] of Object.entries(model.components)) {
    assert.ok(retained.pcbdata.footprints.some(part=>part.ref===reference),reference);
    assert.ok(component.description.length>30,reference);
    assert.ok(component.manualPages.length>0&&component.manualPages.every(page=>page>=1&&page<=60));
  }
  assert.equal(profile.downloadRef,"CON3");
  assert.ok(model.components.R210.description.includes("RTC3V3"));
  assert.ok(model.components.CON14.description.includes("RTP"));
  assert.throws(()=>model.getPreset("emmc","boot"),RangeError);
  console.log("PASS: MA35H0 256 decodes, 16 source/mode presets, real main-board references and explicit NAND/NOR/RTC limitations.");
}
if (profiles.m3351kj) {
  const profile = profiles.m3351kj;
  const model = loadBoardSettings(path.resolve(profile.deployment));
  assert.equal(profile.cpuCore,"cortex-m33");
  assert.equal(profile.bootSwitch,"ICESW2");
  assert.equal(profile.downloadRef,"ICEJ2");
  assert.equal(profile.importBom,true);
  assert.deepEqual(model.getPreset("flash","program"),[true,true,null,null]);
  for (let value=0;value<16;value++) {
    const bits=Array.from({length:4},(_,index)=>Boolean(value&(1<<index)));
    assert.equal(model.describe(bits).vcom,["Disconnected","TX only","RX only","TX and RX connected"][value&3]);
    assert.equal(model.matchesPreset(bits,"flash","program"),(value&3)===3);
  }
  assert.equal(Object.keys(model.components).length,37);
  assert.equal(model.components.JP7,undefined);
  assert.ok(model.components.LEDR1.type.includes("PB14"));
  assert.ok(model.components.J3.description.includes("HS-USB"));
  assert.ok(model.components.SW2.description.includes("1.8-3.6V"));
  assert.throws(()=>model.getPreset("sd","boot"),RangeError);
  assert.throws(()=>model.describe([null,true,false,false]),TypeError);
  const retained=JSON.parse(fs.readFileSync(path.resolve(profile.deployment,profile.boardJson),"utf8"));
  for (const [reference,component] of Object.entries(model.components)) {
    assert.ok(retained.pcbdata.footprints.some(part=>part.ref===reference),reference);
    assert.ok(component.description.length>30);
    assert.ok(component.manualPages.length>0&&component.manualPages.every(page=>page>=1&&page<=45));
  }
  console.log("PASS: M3351KJ four VCOM states, retained MSG setting, 37 manual references and no invented boot media / JP7.");
}
if (profiles.gestureaim55m1) {
  const profile = profiles.gestureaim55m1;
  const model = loadBoardSettings(path.resolve(profile.deployment));
  assert.equal(profile.controlType,"button");
  assert.equal(profile.bootSwitch,"BTN2");
  assert.equal(profile.downloadRef,"J1");
  assert.equal(profile.importBom,false);
  assert.equal(profile.rendering.alignmentSampling,"all-pads");
  for (const storage of ["uvc","nonpreview"]) {
    assert.deepEqual(model.getPreset(storage,"boot"),[false]);
    assert.deepEqual(model.getPreset(storage,"download"),[true]);
  }
  assert.equal(model.describe([true]).gpioLevel,"L / 0");
  assert.equal(model.describe([false]).gpioLevel,"H / 1");
  assert.equal(model.describe([true]).bootSource,"USB Bootloader entry request");
  assert.equal(model.describe([false]).bootSource,"Installed application");
  assert.throws(()=>model.getPreset("sd","boot"),RangeError);
  assert.throws(()=>model.getPreset("spinor","download"),RangeError);
  assert.throws(()=>model.describe([null]),TypeError);
  const retained=JSON.parse(fs.readFileSync(path.resolve(profile.deployment,profile.boardJson),"utf8"));
  assert.equal(Object.keys(model.components).length,30);
  for (const [reference,component] of Object.entries(model.components)) {
    assert.ok(retained.pcbdata.footprints.some(part=>part.ref===reference),reference);
    assert.ok(component.description.length>30);
    assert.ok(component.manualPages.length>0&&component.manualPages.every(page=>page>=1&&page<=27));
  }
  for (const reference of ["J1","VC1","U4","U5"]) assert.equal(retained.pcbdata.footprints.find(part=>part.ref===reference).layer,"B");
  assert.ok(model.components.J3.type.includes("no GND"));
  assert.ok(model.components.J4.type.includes("no GND"));
  console.log("PASS: GestureAI real BTN2 Reset-time states, four firmware/mode presets and 30 verified references; no invented DIP/VCOM/SD boot.");
}
if (profiles.m487) {
  const model = loadBoardSettings(path.resolve(profiles.m487.deployment));
  assert.deepEqual(model.getPreset("flash","program"),[true,true,true,false]);
  assert.deepEqual(model.getPreset("flash","mass"),[true,true,true,true]);
  assert.equal(profiles.m487.bootSwitch,"ISW1");
  assert.equal(profiles.m487.downloadRef,"ICEJ");
  assert.equal(profiles.m487.rendering.camOffsetMm,25.4);
  assert.equal(profiles.m487.importBom,false);
  assert.equal(Object.keys(model.components).length,69);
  for (let value=0;value<16;value++) {
    const bits=Array.from({length:4},(_,index)=>Boolean(value&(1<<index)));
    const summary=model.describe(bits);
    assert.equal(summary.vcom,bits[2] ? ["Disconnected","TX only","RX only","TX and RX connected"][value&3] : "VCOM disabled");
    assert.equal(summary.programming,bits[3] ? "Mass Storage" : "Normal ICE / SWD");
  }
  assert.ok(model.components.U1.type.includes("M487JIDAE"));
  assert.ok(model.components.U8.type.includes("NAU88L25"));
  assert.equal(model.components.ICEJ.type,"Micro-AB / Nu-Link USB");
  const retained=JSON.parse(fs.readFileSync(path.resolve(profiles.m487.deployment,profiles.m487.boardJson),"utf8"));
  for (const [reference,component] of Object.entries(model.components)) {
    assert.ok(retained.pcbdata.footprints.some(part=>part.ref===reference),reference);
    assert.ok(component.description.length>30);
    assert.ok(component.manualPages.length>0&&component.manualPages.every(page=>page>=1&&page<=37));
  }
  assert.throws(()=>model.getPreset("sd","program"),RangeError);
  assert.throws(()=>model.describe([true,true,null,false]),TypeError);
  console.log("PASS: M487 ISW1 TX/RX/VCOM/MSG states, ICP/mass presets and 69 verified manual references.");
}
if (profiles.nuc980g1) {
  const model = loadBoardSettings(path.resolve(profiles.nuc980g1.deployment));
  const expected = {spinand:[false,false],spinor:[false,false],sd:[false,true],nand:[true,false],usb:[true,true]};
  assert.deepEqual(profiles.nuc980g1.storage.map(storage => storage.id),Object.keys(expected));
  for (const [storage,bits] of Object.entries(expected)) {
    assert.deepEqual(model.getPreset(storage,"boot"),bits);
    assert.deepEqual(model.getPreset(storage,"download"),[true,true]);
  }
  for (const [bits,source] of [[[true,true],"USB ISP"],[[false,true],"SD/eMMC"],[[true,false],"Parallel NAND"],[[false,false],"QSPI0 Flash"]]) {
    assert.equal(model.describe(bits).bootSource,source);
  }
  assert.equal(Object.keys(model.components).length,55);
  assert.equal(model.components.CON4.type,"USB-C / NUC123 VCOM");
  assert.equal(model.components.CON9.type,"USB-C / target USB0");
  assert.equal(model.components.K3.type,"NRESET button");
  assert.ok(model.components.K2.type.includes("not Reset"));
  assert.ok(model.components.U5.type.includes("DK63YC") && model.components.U5.type.includes("DK71YC"));
  assert.ok(model.components.R26.type.includes("unknown"));
  assert.equal(profiles.nuc980g1.importBom,true);
  for (const component of Object.values(model.components)) {
    assert.ok(component.description.length>30);
    assert.ok(component.manualPages.length>0 && component.manualPages.every(page => page>=1 && page<=46));
  }
  console.log("PASS: G1 manual boot order, ten presets, 55 annotations, actual K3 reset and conditional QSPI straps.");
}
if (profiles.nuc980g2) {
  const nuc = loadBoardSettings(path.resolve(profiles.nuc980g2.deployment));
  assert.deepEqual(nuc.getPreset("spinand","download"),[true,true]);
  assert.deepEqual(nuc.getPreset("spinand","boot"),[false,false]);
  for (const [bits,expected] of [[[true,true],"USB Download"],[[false,true],"SD/eMMC"],[[true,false],"NAND Flash"],[[false,false],"QSPI Flash_0"]]) assert.equal(nuc.describe(bits).bootSource,expected);
  assert.equal(nuc.components.CON4.type,"USB-C / NUC123 VCOM");
  assert.equal(nuc.components.CON9.type,"USB-C / target USB0");
  assert.equal(nuc.getLogicRows([true,true])[0].value,"L / 0");
  console.log("PASS: NUC980G2 SW1 presets/polarity match manual Rev1.03 p.11/21; SPI subtype remains conditional.");
}
for (const [id,count,recovery,normal,maxPage] of [
  ["n9h26",37,"USB Recovery","Normal: SD -> SPI -> USB",32],
  ["n9h20",35,"USB Booting","Normal Mode",42],
]) if (profiles[id]) {
  const model = loadBoardSettings(path.resolve(profiles[id].deployment));
  assert.equal(profiles[id].controlType,"jumper");
  assert.equal(profiles[id].bootSwitch,"JP1");
  assert.deepEqual(profiles[id].storage.map(storage => storage.id),["normal"]);
  assert.deepEqual(model.getPreset("normal","boot"),[false]);
  assert.deepEqual(model.getPreset("normal","download"),[true]);
  assert.equal(model.describe([false]).bootSource,normal);
  assert.equal(model.describe([true]).bootSource,recovery);
  assert.equal(Object.keys(model.components).length,count);
  assert.throws(() => model.getPreset("nand","boot"),RangeError);
  assert.throws(() => model.getPreset("emmc","boot"),RangeError);
  assert.equal(profiles[id].importBom,false);
  assert.ok(model.components[profiles[id].downloadRef].type.includes("Micro-AB"));
  for (const component of Object.values(model.components)) {
    assert.ok(component.description.length>30);
    assert.ok(component.manualPages.length>0 && component.manualPages.every(page => page>=1 && page<=maxPage));
  }
  console.log("PASS: "+id+" real JP1 open/short states, manual source, no invented DIP or independent boot sources.");
}
if (profiles.n9h31) {
  const model = loadBoardSettings(path.resolve(profiles.n9h31.deployment));
  const tail = [true,true,false,true];
  const expected = {spinor:[false,false],nand:[true,false],emmc:[false,true],usb:[true,true]};
  const decoded = {spinor:"SPI NOR Flash",nand:"NAND Flash",emmc:"eMMC",usb:"USB ISP"};
  assert.deepEqual(profiles.n9h31.storage.map(storage => storage.id),Object.keys(expected));
  for (const [storage,head] of Object.entries(expected)) {
    const boot = model.getPreset(storage,"boot");
    assert.deepEqual(boot,[...head,...tail]);
    assert.deepEqual(model.getPreset(storage,"download"),[true,true,...tail]);
    assert.equal(model.describe(boot).bootSource,decoded[storage]);
    for (let index=2;index<6;index++) {
      const custom = boot.slice(); custom[index] = !custom[index];
      assert.equal(model.describe(custom).bootSource,decoded[storage]);
      assert.equal(model.matchesPreset(custom,storage,"boot"),false);
    }
  }
  const summary = model.describe(model.getPreset("spinor","boot"));
  assert.equal(summary.clock,"12MHz crystal");
  assert.equal(summary.watchdog,"Disabled");
  assert.equal(summary.debugPins,"JTAG ICE");
  assert.equal(summary.uartMessages,"Enabled");
  assert.equal(Object.keys(model.components).length,46);
  assert.equal(model.components.CON1.type,"USB-C / 5VIN / VCOM");
  assert.equal(model.components.CON10.type,"Micro-AB / USB0");
  assert.ok(model.components.U9.type.includes("NAU88C22"));
  assert.equal(profiles.n9h31.storage.find(storage => storage.id==="nand").ref,"SW1");
  assert.equal(profiles.n9h31.importBom,false);
  for (const component of Object.values(model.components)) {
    assert.ok(component.description.length>30);
    assert.ok(component.manualPages.length>0 && component.manualPages.every(page => page>=1 && page<=55));
  }
  console.log("PASS: N9H31 six-bit decode, four boot sources, eight presets, 46 manual components and USB/VCOM distinction.");
}
if (profiles.n9h30) {
  const model = loadBoardSettings(path.resolve(profiles.n9h30.deployment));
  assert.deepEqual(model.getPreset("spinor","download"),[true,true]);
  assert.deepEqual(model.getPreset("spinor","boot"),[false,false]);
  const expectedBoot = {spinor:[false,false],nand:[true,false],emmc:[false,true],usb:[true,true]};
  assert.deepEqual(profiles.n9h30.storage.map(storage => storage.id),Object.keys(expectedBoot));
  assert.equal(profiles.n9h30.modes[0].id,"boot");
  for (const [storage,bits] of Object.entries(expectedBoot)) {
    assert.deepEqual(model.getPreset(storage,"boot"),bits);
    assert.deepEqual(model.getPreset(storage,"download"),[true,true]);
    assert.equal(model.matchesPreset(bits,storage,"boot"),true);
    const changed = model.getPreset(storage,"boot");
    changed[0] = !changed[0];
    assert.deepEqual(model.getPreset(storage,"boot"),bits);
    assert.equal(model.matchesPreset(changed,storage,"boot"),false);
  }
  assert.equal(profiles.n9h30.storage.find(storage => storage.id==="emmc").ref,"SW4");
  for (const [bits,expected] of [[[true,true],"USB Download"],[[false,true],"eMMC"],[[true,false],"NAND Flash"],[[false,false],"SPI NOR Flash"]]) {
    assert.equal(model.describe(bits).bootSource,expected);
  }
  assert.equal(Object.keys(model.components).length,61);
  assert.equal(model.components.CON14.type,"Micro-AB / USB0");
  assert.ok(model.components.CON2.type.includes("RS-232"));
  assert.ok(model.components.J3.description.includes("J3.2"));
  assert.ok(model.components.U7.description.includes("16"));
  assert.equal(profiles.n9h30.importBom,false);
  assert.deepEqual(profiles.n9h30.rendering.camOffsetMm,[381,254]);
  for (const component of Object.values(model.components)) {
    assert.ok(component.description.length>30);
    assert.ok(component.manualPages.length>0);
    assert.ok(component.manualPages.every(page => page>=1 && page<=36));
  }
  assert.throws(() => model.getPreset("sd","boot"),RangeError);
  console.log("PASS: N9H30 SPI NOR/NAND/eMMC/USB presets, USB download, 61 manual components and source differences.");
}
for (const id of ["m5531","m55m1d","m3334ki","m467hj","m2354","iotm2354","m2l31ki"]) if (profiles[id]) {
  const boardDir = path.resolve(profiles[id].deployment);
  const model = loadBoardSettings(boardDir);
  const source = JSON.parse(fs.readFileSync(path.join(boardDir,profiles[id].settingsSource),"utf8"));
  assert.deepEqual(model.getPreset("flash","program"),[true,true,null,null]);
  assert.deepEqual(model.describe([true,true,null,null]),{vcomCode:3,vcom:"TX and RX connected",onSwitches:[1,2],offSwitches:[],unspecifiedSwitches:[3,4]});
  assert.equal(model.matchesPreset([true,true,false,true],"flash","program"),true);
  for (const [bits,expected] of [[[false,false,null,null],"Disconnected"],[[true,false,null,null],"TX only"],[[false,true,null,null],"RX only"]]) {
    assert.equal(model.describe(bits).vcom,expected);
    assert.equal(model.matchesPreset(bits,"flash","program"),false);
  }
  assert.throws(() => model.describe([null,true,null,null]),TypeError);
  assert.throws(() => createSettings({...source,unspecifiedSwitches:[2,2]}),RangeError);
  assert.throws(() => createSettings({...source,unspecifiedSwitches:[4]}),RangeError);
  assert.throws(() => createSettings({...source,fields:{unknown:{bit:2,on:"ON",off:"OFF"}}}),RangeError);
  assert.equal(model.components[profiles[id].downloadRef].type,["m467hj","m2354","iotm2354"].includes(id) ? "Micro-USB / ICP / UART0 VCOM" : "USB-C / ICP / UART0 VCOM");
  if (id === "m2l31ki") {
    assert.equal(profiles[id].downloadRef,"ICEJ4");
    assert.equal(model.components.U1.type,"M2L31KIDAE / LQFP-128");
    assert.ok(model.components.SW1.type.includes("TICERST"));
    assert.ok(!model.components.ICEJ3);
    assert.equal(model.getLogicRows([true,true,null,null])[0].signal,"PB.13 / P118");
    assert.equal(model.getLogicRows([true,true,null,null])[1].signal,"PB.12 / P119");
    assert.equal(profiles[id].boardMetadata.revision,"V3.0");
    assert.ok(profiles[id].connectionNotice.includes("V2.3"));
  }
  if (id === "iotm2354") {
    assert.equal(profiles[id].storage[0].ref,"U4");
    assert.ok(model.components.U4);
    assert.ok(!model.components.U1);
    assert.equal(model.getLogicRows([true,true,null,null])[0].signal,"P125 / MCU_TX");
    assert.equal(model.getLogicRows([true,true,null,null])[1].signal,"P126 / MCU_RX");
  }
  assert.equal(model.components.ICESW2.type.startsWith("4-position DIP"),true);
  console.log("PASS: "+profiles[id].product+" ICP VCOM preset preserves unspecified switches 3 and 4 without inventing boot modes.");
}