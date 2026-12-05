"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { parseArgs } = require("node:util");
const { profiles } = require("./power_on_profiles.js");
const { loadBoardSettings, browserSettingsSource } = require("./power_on_settings.js");
const { renderGuideNavigation } = require("./board_navigation.js");

async function main() {
  const { values } = parseArgs({ options:{ board:{type:"string",default:"ma35d05ki1"}, "verify-only":{type:"boolean",default:false} } });
  const profile = profiles[values.board];
  if (!profile) throw new Error("Unknown board profile: " + values.board);
  const settingsDirectory = path.resolve(__dirname,"..",profile.deployment);
  const settings = JSON.parse(fs.readFileSync(path.join(settingsDirectory,profile.settingsSource),"utf8"));
  if (!settings.manual?.file || !settings.manual.revision || !settings.manual.date || !/^[a-f0-9]{64}$/.test(settings.manual.sha256 || "")) {
    throw new Error("Guide generation requires a retained matching user manual with revision, date and SHA256");
  }
  for (const [reference,component] of Object.entries(settings.components)) {
    if (!component.description || !Array.isArray(component.manualPages) || !component.manualPages.length || !component.manualPages.every(page => Number.isInteger(page) && page > 0)) {
      throw new Error("Guide component requires manual description and PDF pages: " + reference);
    }
  }
  if (profile.guideBuilder) {
    const boardDirectory = path.resolve(__dirname,"..",profile.deployment);
    const builder = path.resolve(boardDirectory,profile.guideBuilder);
    const relative = path.relative(boardDirectory,builder);
    if (path.isAbsolute(profile.guideBuilder) || relative === ".." || relative.startsWith(".."+path.sep)) throw new Error("Guide builder must stay inside the board directory");
    return require(builder).build({verifyOnly:values["verify-only"]});
  }
  const modes = profile.modes || [
    {id:"download",label:"USB 下載 / 燒錄",caption:"USB0 Device 下載"},
    {id:"boot",label:"正常開機",caption:"儲存媒體開機"},
  ];
  const root = path.resolve(__dirname,"..");
  const folder = path.join(root,profile.source);
  const deploymentFolder = path.join(root,profile.deployment);
  const guide = loadBoardSettings(deploymentFolder);
  for (const storage of profile.storage) for (const mode of modes) guide.getPreset(storage.id,mode.id);
  const assetFolder = path.join(folder,profile.rendering.outputDir);
  const template = fs.readFileSync(path.join(__dirname,"power-on-setting.template.html"),"utf8");
  const board = JSON.parse(fs.readFileSync(path.join(folder,profile.boardJson),"utf8"));
  const projection = JSON.parse(fs.readFileSync(path.join(assetFolder,"projection.json"),"utf8"));
  const imageWidth = projection.width || projection.canvasSize;
  const imageHeight = projection.height || projection.canvasSize;
  const iconCache = path.join(__dirname,"lucide-icons.json");
  const cache = fs.existsSync(iconCache) ? JSON.parse(fs.readFileSync(iconCache,"utf8")) : { icons:{} };
  const requiredIcons = [...new Set(Array.from(template.matchAll(/\{\{ICON:([a-z-]+)\}\}/g),match => match[1])
    .concat(Object.values(profile.icons),profile.connections.map(item => item.icon)))];
  let cacheChanged = false;
  for (const name of requiredIcons) {
    if (cache.icons[name]) continue;
    const response = await fetch("https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/"+name+".svg");
    if (!response.ok) throw new Error("Unable to download Lucide icon "+name);
    cache.icons[name] = (await response.text()).replace("<svg",'<svg class="icon" aria-hidden="true"');
    cacheChanged = true;
  }
  if (!cache.license) {
    const response = await fetch("https://raw.githubusercontent.com/lucide-icons/lucide/main/LICENSE");
    if (!response.ok) throw new Error("Unable to load Lucide license");
    cache.license = await response.text(); cacheChanged = true;
  }
  if (cacheChanged) fs.writeFileSync(iconCache,JSON.stringify(cache,null,2));
  const placements = {};
  for (const reference of Object.keys(guide.components)) {
    const footprint = board.pcbdata.footprints.find(item => item.ref===reference);
    if (!footprint) throw new Error("Missing verified footprint "+reference);
    const box = footprint.bbox;
    if (box.angle!==0) throw new Error("Unsupported rotated selection box for "+reference);
    const center = [box.pos[0]+box.relpos[0]+box.size[0]/2,box.pos[1]+box.relpos[1]+box.size[1]/2];
    const matrix = projection.matrices[footprint.layer];
    placements[reference] = {
      side:footprint.layer,
      x:(matrix.a*center[0]+matrix.c*center[1]+matrix.e)/imageWidth,
      y:(matrix.b*center[0]+matrix.d*center[1]+matrix.f)/imageHeight,
      width:(box.size[0]*Math.abs(matrix.a)+box.size[1]*Math.abs(matrix.c))/imageWidth,
      height:(box.size[0]*Math.abs(matrix.b)+box.size[1]*Math.abs(matrix.d))/imageHeight,
      boardCenter:center,
    };
  }
  guide.validatePlacements(placements);
  const images = {};
  for (const [side,name] of [["F","front"],["B","back"]]) {
    const png = fs.readFileSync(path.join(assetFolder,"board-"+name+".png"));
    if (png.readUInt32BE(16)!==imageWidth || png.readUInt32BE(20)!==imageHeight) throw new Error("Image/projection dimensions differ");
    images[side] = "data:image/png;base64,"+png.toString("base64");
  }
  const json = value => JSON.stringify(value).replace(/</g,"\\u003c");
  const escapeHtml = value => String(value).replace(/[&<>"']/g,character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[character]));
  const referenceHtml = reference => '<button class="reference" data-ref="'+escapeHtml(reference)+'">'+escapeHtml(reference)+'</button>';
  const scenarioNote = profile.scenarioNote ?? "";
  const footerNotice = profile.footerNotice ?? "";
  let html = template.replace(/\{\{ICON:([a-z-]+)\}\}/g,(_,name) => cache.icons[name]);
  const replacements = {
    BOARD_NAVIGATION:renderGuideNavigation(profile),
    PRODUCT:escapeHtml(profile.product), SHORT_NAME:escapeHtml(profile.shortName), REVISION:escapeHtml(profile.revision),
    FAMILY_LABEL:escapeHtml(profile.familyLabel || "NuMaker-IoT · Hardware configuration"),
    PAGE_HEADING:escapeHtml(profile.pageHeading || "電源與開機設定"),
    SCENARIO_HEADING:escapeHtml(profile.scenarioHeading || "開機情境"),
    SCENARIO_NOTE:scenarioNote ? '<span class="section-note">'+escapeHtml(scenarioNote)+'</span>' : "",
    STORAGE_LABEL:escapeHtml(profile.storageLabel || "儲存媒體"),
    SWITCH_HEADING:escapeHtml(profile.switchHeading || "開機選擇"),
    SWITCH_NOTICE:escapeHtml(profile.switchNotice || "依原說明，"+profile.bootSwitch+" 調整後請先斷電，再重新上電。"+(profile.bootNotice || "")),
    FOOTER_NOTICE:footerNotice ? " · "+escapeHtml(footerNotice) : "",
    SUBTITLE:escapeHtml(profile.subtitle), BOOT_SWITCH:escapeHtml(profile.bootSwitch),
    DOWNLOAD_REF:escapeHtml(profile.downloadRef), DOWNLOAD_CABLE:escapeHtml(profile.downloadCable),
    FRONT_LABEL:escapeHtml(profile.frontLabel), FRONT_NOTE:escapeHtml(profile.frontNote),
    BOARD_SOURCE:escapeHtml(profile.boardSource), IMAGE_WIDTH:String(imageWidth), IMAGE_HEIGHT:String(imageHeight),
    CONNECTION_NOTICE:escapeHtml(profile.connectionNotice),
    SWITCH_ON_LABEL:escapeHtml(profile.switchOnLabel || "ON = 高電位 · 3.3V"),
    SWITCH_OFF_LABEL:escapeHtml(profile.switchOffLabel || "OFF = 低電位 · 內部下拉"),
    BOOT_NOTICE:escapeHtml(profile.bootNotice || ""),
    CONNECTION_SUBTITLE:escapeHtml(profile.connectionSubtitle || "5V 電源 / USB0 / LAN"),
    FLASHING_STEPS:profile.flashingSteps ? profile.flashingSteps.map(step => '<li>'+escapeHtml(step.text)+(step.ref?' '+referenceHtml(step.ref):'')+'</li>').join("\n") : [
      '<li>斷電，將 '+referenceHtml(profile.bootSwitch)+' 設為 <strong>USB 下載 / 燒錄</strong>，再上電。</li>',
      '<li>PC 以 '+escapeHtml(profile.downloadCable)+' 連接 USB0 '+referenceHtml(profile.downloadRef)+'。</li>',
      '<li>首次使用先準備 NuWriter 環境：<code>install_nuwriter.bat</code>。</li>',
      '<li>執行 <code id="program-script">'+escapeHtml(profile.storage[0].script)+'</code>。</li>',
      '<li>斷電，將 '+referenceHtml(profile.bootSwitch)+' 改為 <strong>正常開機</strong>，再重新上電。</li>',
    ].join("\n"),
    FLASHING_NOTE:escapeHtml(profile.flashingNote || "原說明提到的 .bat 檔需另備妥；此資料夾並未附帶 NuWriter 腳本。"),
    FLASHING_HEADING:escapeHtml(profile.flashingHeading || "Windows 燒錄流程"),
    STORAGE_OPTIONS:profile.storage.map((item,index) => '<button id="storage-'+item.id+'" data-storage="'+item.id+'" aria-pressed="'+(index===0)+'">'+escapeHtml(item.label)+'</button>').join("\n"),
    MODE_OPTIONS:modes.map((item,index) => '<button id="mode-'+item.id+'" data-mode="'+item.id+'" aria-pressed="'+(index===0)+'">'+escapeHtml(item.label)+'</button>').join("\n"),
    CONNECTIONS:profile.connections.map(item => '<div class="connection'+(item.unverified?' unverified':'')+'">'+cache.icons[item.icon]+'<div><div class="connection-name">'+escapeHtml(item.name)+'</div><div class="connection-detail">'+escapeHtml(item.detail)+'</div></div><div class="connection-references">'+item.refs.map(referenceHtml).join(" ")+(item.unverified?'<span class="unverified-tag">待確認</span>':'')+'</div></div>').join("\n"),
  };
  html = html.replace(/\{\{([A-Z_]+)\}\}/g,(original,key) => replacements[key]===undefined?original:replacements[key]);
  html = html.replace("{{GUIDE_DATA}}",() => json({images,placements,icons:cache.icons,profile,modes,imageWidth,imageHeight}));
  html = html.replace("{{ICON_LICENSE}}",() => json(cache.license));
  html = html.replace("{{FRONT_IMAGE}}",() => images.F);
  html = html.replace("{{GUIDE_MODEL}}",() => browserSettingsSource(deploymentFolder));
  if (/\{\{[A-Z][^}]*\}\}/.test(html)) throw new Error("Unexpanded template placeholder");
  for (const match of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (match[1].includes("application/json")) JSON.parse(match[2]);
    else new vm.Script(match[2]);
  }
  const outputFolder = path.join(root,"gh-pages",profile.siteDirectory);
  const output = path.join(outputFolder,"index.html");
  if (!values["verify-only"]) {
    fs.mkdirSync(outputFolder,{recursive:true});
    fs.writeFileSync(output,html,"utf8");
    console.log("Created "+output);
  }
  console.log("Verified "+profile.product+": "+profile.storage.length*modes.length+" presets, "+Object.keys(placements).length+" placements, embedded board assets and JavaScript syntax.");
}

module.exports = main().catch(error => { console.error(error); process.exitCode = 1; });