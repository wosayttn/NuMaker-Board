"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const crypto = require("node:crypto");
const { createRequire } = require("node:module");
const { parseArgs } = require("node:util");
const { profiles, cpuCores } = require("../../tools/power_on_profiles.js");

const boardDir = path.resolve(__dirname,"..");
const root = path.resolve(boardDir,"..");
const coreBuilder = path.join(root,"tools/build_power_on_setting.js");
const templateFile = path.join(root,"tools/power-on-setting.template.html");
const outputFile = path.join(root,"gh-pages",profiles.m55m1d.siteDirectory,"index.html");
const readJson = filename => JSON.parse(fs.readFileSync(filename,"utf8"));
const hash = filename => crypto.createHash("sha256").update(fs.readFileSync(filename)).digest("hex");
const json = value => JSON.stringify(value).replace(/</g,"\\u003c");
const escapeHtml = value => String(value).replace(/[&<>"']/g,character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[character]));

function boardPath(relative) {
  const target = path.resolve(boardDir,relative);
  const local = path.relative(boardDir,target);
  if (path.isAbsolute(relative) || local === ".." || local.startsWith(".."+path.sep)) throw new Error("Assembly path leaves board directory");
  return target;
}

function collectAssembly(configuration, profile) {
  if (configuration.boards.length !== 3 || new Set(configuration.boards.map(board => board.id)).size !== 3) throw new Error("M55M1D requires three distinct boards");
  const data = {boards:{},placements:{},components:{},referenceLabels:{}};
  const settings = readJson(boardPath(profile.settingsSource));
  let dimensions;
  for (const definition of configuration.boards) {
    const geometry = readJson(boardPath(definition.boardJson));
    const projection = readJson(boardPath(definition.assets+"/projection.json"));
    const size = [projection.width,projection.height];
    if (!dimensions) dimensions = size;
    if (JSON.stringify(size) !== JSON.stringify(dimensions)) throw new Error("Assembly board canvases must have identical dimensions");
    const board = {...definition,images:{}};
    if (definition.id !== "main") {
      const report = readJson(boardPath(definition.assets+"/gerber-render-report.json"));
      if (report.inputs.boardJson !== hash(boardPath(definition.boardJson))) throw new Error("Stale daughterboard geometry: "+definition.id);
      for (const [name,expected] of Object.entries(report.inputs.layers)) {
        if (hash(boardPath(definition.gerberDir+"/"+name)) !== expected) throw new Error("Stale daughterboard Gerber: "+name);
      }
      for (const side of ["F","B"]) {
        const assessment = report.layers[side].alignment;
        if (assessment.method !== "exhaustive-all-pad-centers" || assessment.ratio !== 1 || !assessment.non_collinear || Math.max(...assessment.negative_control_ratios) >= .97) throw new Error("Unverified daughterboard alignment");
        const bytes = fs.readFileSync(boardPath(definition.assets+"/board-"+(side === "F"?"front":"back")+".png"));
        if (bytes.readUInt32BE(16) !== size[0] || bytes.readUInt32BE(20) !== size[1]) throw new Error("Daughterboard image dimensions differ");
        board.images[side] = "data:image/png;base64,"+bytes.toString("base64");
      }
    }
    const bounds = geometry.pcbdata.edges_bbox;
    board.sizeMm = [(bounds.maxx-bounds.minx).toFixed(2),(bounds.maxy-bounds.miny).toFixed(2)];
    data.boards[definition.id] = board;
    for (const component of definition.components) {
      const reference = definition.id === "main" ? component.ref : definition.id+"."+component.ref;
      const footprint = geometry.pcbdata.footprints.find(item => item.ref === component.ref);
      if (!footprint || footprint.bbox.angle !== 0) throw new Error("Missing or rotated assembly footprint: "+reference);
      const box = footprint.bbox;
      const center = [box.pos[0]+box.relpos[0]+box.size[0]/2,box.pos[1]+box.relpos[1]+box.size[1]/2];
      const matrix = projection.matrices[footprint.layer];
      const placement = {boardId:definition.id,side:footprint.layer,
        x:(matrix.a*center[0]+matrix.c*center[1]+matrix.e)/size[0],
        y:(matrix.b*center[0]+matrix.d*center[1]+matrix.f)/size[1],
        width:box.size[0]*Math.abs(matrix.a)/size[0],height:box.size[1]*Math.abs(matrix.d)/size[1],boardCenter:center};
      if (![placement.x,placement.y,placement.width,placement.height].every(Number.isFinite) || placement.x < 0 || placement.x > 1 || placement.y < 0 || placement.y > 1) throw new Error("Invalid assembly placement: "+reference);
      data.placements[reference] = placement;
      const annotation = definition.id === "main" ? settings.components[component.ref] : component;
      if (!annotation?.description || !annotation.manualPages?.length) throw new Error("Missing assembly manual annotation: "+reference);
      data.components[reference] = {name:component.name,type:component.type,function:"assembly",description:annotation.description,manualPages:annotation.manualPages};
      data.referenceLabels[reference] = component.ref;
      profile.names[reference] = component.name;
      profile.icons[reference] = component.icon;
    }
  }
  if (!data.boards.main || !data.boards.cmos || !data.boards.lcd) throw new Error("Incomplete M55M1D assembly");
  for (const reference of Object.keys(profile.names)) data.referenceLabels[reference] ||= reference;
  return data;
}

function replaceOnce(template, before, after) {
  if (template.indexOf(before) < 0 || template.indexOf(before) !== template.lastIndexOf(before)) throw new Error("Shared template anchor changed: "+before.slice(0,80));
  return template.replace(before,() => after);
}

function adaptTemplate(template, assembly, configuration) {
  template = template.replace(/\r\n/g,"\n");
  const replace = (before,after) => { template = replaceOnce(template,before,after); };
  const selectors = configuration.boards.map(board => '<button data-board="'+escapeHtml(board.id)+'" aria-pressed="'+(board.id === "main")+'">'+escapeHtml(board.label)+'</button>').join("");
  replace('<div class="board-top"><h2>板上位置</h2>', '<div class="segmented assembly-selector" role="group" aria-label="板卡">'+selectors+'</div><div class="board-top"><h2>板上位置</h2>');
  replace('</style>', '.assembly-selector{margin-bottom:14px}.assembly-selector button{font-size:12px;overflow-wrap:anywhere}.board-meta{min-height:36px;min-width:0;flex:1}.assembly-part{padding:10px 0;border-bottom:1px solid var(--line);font-size:12px}.assembly-part-refs{display:flex;gap:12px;flex-wrap:wrap;margin-top:7px}</style>');
  const parts = configuration.boards.map(board => '<div class="assembly-part"><strong>'+escapeHtml(board.name)+' '+escapeHtml(board.revision)+'</strong><div class="assembly-part-refs">'+board.components.map(component => {
    const reference = board.id === "main" ? component.ref : board.id+"."+component.ref;
    return '<button class="reference" data-ref="'+escapeHtml(reference)+'">'+escapeHtml(component.ref)+' · '+escapeHtml(component.name)+'</button>';
  }).join("")+'</div></div>').join("");
  replace('      <section class="section">\n        <div class="section-heading"><h2>{{FLASHING_HEADING}}</h2>', '      <section class="section"><div class="section-heading"><h2>三板組件</h2></div>'+parts+'</section>\n      <section class="section">\n        <div class="section-heading"><h2>{{FLASHING_HEADING}}</h2>');
  replace('<script type="application/json" id="guide-data">', '<script type="application/json" id="assembly-data">'+json(assembly)+'</script><script type="application/json" id="guide-data">');
  replace('      HardwareGuide.validatePlacements(data.placements);', `      const assembly = JSON.parse(document.getElementById("assembly-data").textContent);
      const boards = assembly.boards;
      boards.main.images = data.images;
      Object.values(data.placements).forEach(placement => { placement.boardId = "main"; });
      Object.assign(data.placements,assembly.placements);
      Object.assign(HardwareGuide.components,assembly.components);
      HardwareGuide.validatePlacements(data.placements);`);
  replace('side:"F", zoom:1, selected:null', 'board:"main", side:"F", zoom:1, selected:null');
  replace('for (const side of ["F","B"]) { images[side] = new Image(); images[side].src = data.images[side]; }', 'for (const board of Object.values(boards)) for (const side of ["F","B"]) { const key = board.id+"/"+side; images[key] = new Image(); images[key].src = board.images[side]; }');
  replace('      function drawDetail(reference) {', '      function drawDetail(reference) {\n        if (state.selected !== reference) return;');
  replace('const source = images[placement.side];', 'const source = images[placement.boardId+"/"+placement.side];');
  replace('highlight.hidden = !placement || placement.side !== state.side;', 'highlight.hidden = !placement || placement.boardId !== state.board || placement.side !== state.side;');
  replace('byId("board-highlight-label").textContent = state.selected;', 'byId("board-highlight-label").textContent = assembly.referenceLabels[state.selected];');
  replace('        if (!placement) return;\n        state.selected', '        if (!placement) return;\n        if (placement.boardId !== state.board || placement.side !== state.side) setBoard(placement.boardId,placement.side);\n        state.selected');
  replace('byId("popup-reference").textContent = reference;', 'byId("popup-reference").textContent = assembly.referenceLabels[reference];');
  replace('byId("popup-side").textContent = placement.side==="F"?"正面 F":"背面 B";', 'byId("popup-side").textContent = boards[placement.boardId].name+" · "+(placement.side==="F"?"正面 F":"背面 B");');
  replace('byId("popup-overview-image").src = data.images[placement.side];', 'byId("popup-overview-image").src = boards[placement.boardId].images[placement.side];');
  replace('          setSide(data.placements[reference].side);', '          setBoard(data.placements[reference].boardId,data.placements[reference].side);');
  replace('if (placement.side !== state.side) continue;', 'if (placement.boardId !== state.board || placement.side !== state.side) continue;');
  replace('marker.title = reference + " · " + names[reference];', 'marker.title = assembly.referenceLabels[reference] + " · " + names[reference];');
  replace('state.side = side; image.src = data.images[side]; image.alt = profile.product + " " + (side==="F"?"正面":"背面") + "配置圖";', 'state.side = side; const board = boards[state.board]; image.src = board.images[side]; image.alt = board.name + " " + (side==="F"?"正面":"背面") + "配置圖";');
  replace('byId("board-meta").textContent = side==="F"?profile.frontLabel:profile.backLabel;', 'byId("board-meta").textContent = board.name+" "+board.revision+" · "+board.sizeMm.join(" × ")+" mm";');
  replace('byId("board-side-note").textContent = side==="F"?profile.frontNote:profile.backNote;', 'byId("board-side-note").textContent = side==="F"?board.frontNote:board.backNote;');
  replace('      const legend = byId("board-legend");', '      function renderLegend() {\n      const legend = byId("board-legend"); legend.replaceChildren();');
  replace('for (const reference of Object.keys(names)) {', 'for (const reference of Object.keys(names).filter(reference => data.placements[reference].boardId === state.board)) {');
  replace('button.textContent = reference; wireReference(button);', 'button.textContent = assembly.referenceLabels[reference]; wireReference(button);');
  replace('      function zoomTo(value)', `      }
      function setBoard(id, side = boards[id].defaultSide) {
        const changed = state.board !== id;
        closePopup(true); state.board = id; zoomTo(1);
        if (changed) renderLegend();
        document.querySelectorAll("[data-board]").forEach(button => button.setAttribute("aria-pressed",String(button.dataset.board===id)));
        setSide(side);
      }
      function zoomTo(value)`);
  replace('      setPreset(); setSide("F");', '      document.querySelectorAll("[data-board]").forEach(button => button.addEventListener("click",() => setBoard(button.dataset.board)));\n      renderLegend(); setPreset(); setSide("F");');
  return template;
}

async function build({verifyOnly = false} = {}) {
  const configuration = readJson(path.join(__dirname,"assembly.json"));
  const profile = structuredClone(profiles.m55m1d);
  delete profile.guideBuilder;
  profile.subtitle = configuration.boards.map(board => board.name).join(" / ");
  const assembly = collectAssembly(configuration,profile);
  const template = adaptTemplate(fs.readFileSync(templateFile,"utf8"),assembly,configuration);
  const coreRequire = createRequire(coreBuilder);
  let generated;
  const interceptedFs = {...fs,readFileSync:(file,...options) => path.resolve(String(file)) === templateFile ? template : fs.readFileSync(file,...options),
    writeFileSync:(file,value,...options) => {
      if (String(file).endsWith(".html")) {
        if (path.resolve(String(file)) !== outputFile || generated !== undefined) throw new Error("Unexpected base guide output");
        generated = value;
      } else fs.writeFileSync(file,value,...options);
    }};
  const sandbox = {__dirname:path.dirname(coreBuilder),__filename:coreBuilder,module:{exports:{}},process,Buffer,fetch:globalThis.fetch,
    console:{log:() => {},error:console.error},require:name => {
      if (name === "node:fs") return interceptedFs;
      if (name === "node:util") return {parseArgs:() => ({values:{board:"m55m1d","verify-only":false}})};
      if (name === "./power_on_profiles.js") return {profiles:{...profiles,m55m1d:profile},cpuCores};
      return coreRequire(name);
    }};
  await new vm.Script(fs.readFileSync(coreBuilder,"utf8"),{filename:coreBuilder}).runInNewContext(sandbox);
  if (generated === undefined) throw new Error("Shared builder did not produce an assembly base guide");
  for (const match of generated.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (match[1].includes("application/json")) JSON.parse(match[2]);
    else new vm.Script(match[2]);
  }
  if (!verifyOnly) fs.writeFileSync(outputFile,generated,"utf8");
  const locations = new Set([...Object.keys(readJson(boardPath(profile.settingsSource)).components),...Object.keys(assembly.placements)]).size;
  console.log("Verified M55M1D assembly: 3 boards, 6 embedded Gerber views, "+locations+" scoped component locations.");
  return generated;
}

module.exports = {build,collectAssembly,adaptTemplate};
if (require.main === module) {
  const {values} = parseArgs({options:{board:{type:"string",default:"m55m1d"},"verify-only":{type:"boolean",default:false}}});
  if (values.board !== "m55m1d") throw new Error("This builder is only for M55M1D");
  build({verifyOnly:values["verify-only"]}).catch(error => {console.error(error);process.exitCode=1;});
}