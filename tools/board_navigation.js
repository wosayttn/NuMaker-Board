"use strict";

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { profiles, cpuCores } = require("./power_on_profiles.js");

const boards = cpuCores.flatMap(core => core.boards.map(id => ({
  id, cpuCore:core.id, name:profiles[id].product, directory:profiles[id].siteDirectory,
})));
const json = value => JSON.stringify(value).replace(/</g,"\\u003c");
const escapeHtml = value => String(value).replace(/[&<>"']/g,character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[character]));
const coreOptions = selected => '<option value="">&#20840;&#37096; CPU</option>' + cpuCores.map(core =>
  '<option value="'+core.id+'"'+(core.id===selected?' selected':'')+'>'+core.label+' ('+core.boards.length+')</option>').join("");

const styles = `<style>
  [hidden] { display:none !important; }
  .cpu-navigation { display:flex; flex-wrap:wrap; align-items:end; gap:12px 18px; max-width:1320px; margin:auto; padding:14px 28px; }
  .cpu-navigation label { display:grid; gap:4px; min-width:0; color:var(--muted); font-size:12px; }
  .cpu-navigation select { display:block; font:inherit; font-size:13px; color:var(--ink); background:#fff; border:1px solid var(--line); border-radius:4px; min-height:38px; width:100%; min-width:0; padding:7px 28px 7px 9px; }
  .cpu-navigation select:focus-visible { outline:3px solid #359782; outline-offset:3px; }
  .cpu-navigation .cpu-field { flex:0 1 190px; }
  .cpu-navigation .board-field { flex:1 1 260px; max-width:370px; }
  .cpu-navigation .site-home { align-self:center; font-size:13px; color:var(--green); white-space:nowrap; }
  .cpu-navigation .cpu-count { color:var(--muted); font-size:12px; align-self:center; }
  .cpu-empty { color:var(--muted); padding:22px 0; }
  main > .cpu-navigation { padding:8px 0 16px; border-bottom:1px solid var(--line); }
  @media(max-width:600px) { .cpu-navigation { padding:12px 16px; gap:10px 12px; } .cpu-navigation .cpu-field { flex:1 1 160px; } .cpu-navigation .board-field { flex:1 1 100%; max-width:none; } }
</style>`;

function renderGuideNavigation(profile) {
  const options = boards.filter(board => board.cpuCore===profile.cpuCore).map(board =>
    '<option value="'+board.directory+'"'+(board.directory===profile.siteDirectory?' selected':'')+'>'+escapeHtml(board.name)+'</option>').join("");
  return `<!-- board-navigation:start -->
${styles}
<nav class="cpu-navigation" aria-label="&#38283;&#30332;&#26495;&#23566;&#35261;">
  <a class="site-home" href="../../index.html">&#25152;&#26377;&#38283;&#30332;&#26495;</a>
  <label class="cpu-field" for="cpu-core-filter">CPU &#26680;&#24515;<select id="cpu-core-filter">${coreOptions(profile.cpuCore)}</select></label>
  <label class="board-field" for="board-select">&#38283;&#30332;&#26495;<select id="board-select">${options}</select></label>
</nav>
<script type="application/json" id="board-navigation-data">${json(boards)}</script>
<script>
(() => {
  const boards = JSON.parse(document.getElementById("board-navigation-data").textContent);
  const core = document.getElementById("cpu-core-filter");
  const select = document.getElementById("board-select");
  const current = ${json(profile.siteDirectory)};
  function filterBoards() {
    const matches = boards.filter(board => !core.value || board.cpuCore===core.value);
    select.replaceChildren(new Option(matches.length ? "\u9078\u64c7\u958b\u767c\u677f" : "\u6b64\u6838\u5fc3\u5c1a\u7121\u958b\u767c\u677f", ""));
    for (const board of matches) select.add(new Option(board.name, board.directory));
    select.value = matches.some(board => board.directory===current) ? current : "";
    select.disabled = matches.length===0;
  }
  core.addEventListener("change",filterBoards);
  select.addEventListener("change",() => {
    if (boards.some(board => board.directory===select.value)) location.href = "../../"+select.value+"/index.html";
  });
  filterBoards();
})();
</script>
<!-- board-navigation:end -->`;
}

function renderHomepageFilter() {
  return `<!-- cpu-filter:start -->
${styles}
<div class="cpu-navigation">
  <label class="cpu-field" for="cpu-core-filter">CPU &#26680;&#24515;<select id="cpu-core-filter">${coreOptions("")}</select></label>
  <span class="cpu-count" id="board-count" role="status" aria-live="polite"></span>
</div>
<p class="cpu-empty" id="cpu-empty" hidden>&#27492;&#26680;&#24515;&#23578;&#28961;&#38283;&#30332;&#26495;</p>
<script type="application/json" id="board-navigation-data">${json(boards)}</script>
<script>
document.addEventListener("DOMContentLoaded",() => {
  const boards = JSON.parse(document.getElementById("board-navigation-data").textContent);
  const core = document.getElementById("cpu-core-filter");
  const entries = Array.from(document.querySelectorAll("main article"));
  for (const entry of entries) {
    const board = boards.find(board => entry.querySelector('a[href="'+board.directory+'/index.html"]'));
    if (!board) throw new Error("Unclassified board entry");
    entry.dataset.cpuCore = board.cpuCore;
  }
  function filterBoards() {
    let count = 0;
    for (const entry of entries) {
      entry.hidden = Boolean(core.value && entry.dataset.cpuCore!==core.value);
      if (!entry.hidden) count++;
    }
    document.getElementById("board-count").textContent = count+" \u5f35\u958b\u767c\u677f";
    document.getElementById("cpu-empty").hidden = count!==0;
  }
  core.addEventListener("change",filterBoards);
  filterBoards();
});
</script>
<!-- cpu-filter:end -->`;
}

function renderOfficialLinks(profile) {
  const downloads = profile.officialDownloads;
  if (!downloads) return "";
  const items = [
    ["manual", "User Manual", "新唐官方 User Manual 下載"],
    ["schematic", "Schematic", "新唐官方電路圖下載（含於官方硬體套件）"],
    ["hardware", "Hardware (BOM)", "新唐官方硬體套件下載（含 Schematic / PCB / Gerber / BOM）"],
  ];
  const links = [];
  for (const [key, label, title] of items) {
    const url = downloads[key];
    if (!url) continue;
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" || (parsed.hostname !== "www.nuvoton.com" && parsed.hostname !== "nuvoton.com")) {
      throw new Error("Official download URL must use nuvoton.com HTTPS: " + url);
    }
    links.push('<a class="official-link" href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer" title="' + escapeHtml(title) + '">' + escapeHtml(label) + '</a>');
  }
  return links.length ? '<!-- official-links:start -->' + links.join("") + '<!-- official-links:end -->' : "";
}

function updateSite() {
  const root = path.resolve(__dirname,"..");
  const site = path.join(root,"gh-pages");
  const backup = path.join(root,".pytest_cache/cpu-core-migration");
  const records = [];
  const hash = data => crypto.createHash("sha256").update(data).digest("hex");
  const retain = (relative, data) => {
    const target = path.join(backup,relative);
    fs.mkdirSync(path.dirname(target),{recursive:true});
    if (!fs.existsSync(target)) fs.writeFileSync(target,data);
    return hash(fs.readFileSync(target));
  };
  for (const core of cpuCores) fs.mkdirSync(path.join(site,core.id),{recursive:true});
  for (const profile of Object.values(profiles)) {
    const source = path.join(site,profile.deployment);
    const destination = path.join(site,profile.siteDirectory);
    if (fs.existsSync(source) && fs.existsSync(destination) && fs.readdirSync(destination).length) {
      throw new Error("Both old and classified board directories exist: "+profile.deployment);
    }
    const existing = fs.existsSync(source) ? source : destination;
    for (const name of ["index.html","bom.html"]) {
      const before = fs.readFileSync(path.join(existing,name));
      const retained = retain(profile.deployment+"/"+name,before);
      records.push({from:profile.deployment+"/"+name,to:profile.siteDirectory+"/"+name,before:retained,previous:hash(before)});
    }
  }
  for (const profile of Object.values(profiles)) {
    const source = path.join(site,profile.deployment);
    const destination = path.join(site,profile.siteDirectory);
    if (fs.existsSync(source)) {
      if (fs.existsSync(destination)) fs.rmdirSync(destination);
      fs.renameSync(source,destination);
    }
    const filename = path.join(destination,"index.html");
    const original = fs.readFileSync(filename,"utf8");
    const clean = original.replace(/\s*<!-- board-navigation:start -->[\s\S]*?<!-- board-navigation:end -->/g,"");
    if (!clean.includes("</header>")) throw new Error("Missing board header: "+filename);
    const updated = clean.replace("</header>",() => "</header>\n"+renderGuideNavigation(profile));
    fs.writeFileSync(filename,updated,"utf8");
    if (updated.replace(/\s*<!-- board-navigation:start -->[\s\S]*?<!-- board-navigation:end -->/g,"")!==clean) {
      throw new Error("Board content changed outside navigation: "+filename);
    }
  }
  const homeFile = path.join(site,"index.html");
  const before = fs.readFileSync(homeFile);
  const retainedHome = retain("index.html",before);
  let home = before.toString("utf8").replace(/\s*<!-- cpu-filter:start -->[\s\S]*?<!-- cpu-filter:end -->/g,"");
  for (const profile of Object.values(profiles)) {
    home = home.replaceAll('href="'+profile.deployment+'/', 'href="'+profile.siteDirectory+'/');
  }
  for (const profile of Object.values(profiles)) {
    if (home.includes('href="'+profile.siteDirectory+'/index.html"')) continue;
    const image = fs.readFileSync(path.join(root,profile.source,profile.rendering.outputDir,"board-front.png")).toString("base64");
    const entry = '<article><img class="board-image" src="data:image/png;base64,'+image+'" alt="'+escapeHtml(profile.product)+'"><div><h2>'+escapeHtml(profile.product)+'</h2><nav class="links" aria-label="'+escapeHtml(profile.shortName)+'"><a href="'+profile.siteDirectory+'/index.html">&#38651;&#28304;&#33287;&#38283;&#27231;&#35373;&#23450;</a><a href="'+profile.siteDirectory+'/bom.html">&#20114;&#21205; BOM</a>'+renderOfficialLinks(profile)+'</nav></div></article>';
    home = home.replace("</main>",() => entry+"\n  </main>");
  }
  for (const profile of Object.values(profiles)) {
    const official = renderOfficialLinks(profile);
    if (!official) continue;
    const bomAnchor = '<a href="'+profile.siteDirectory+'/bom.html">&#20114;&#21205; BOM</a>';
    const bomAnchorUtf8 = '<a href="'+profile.siteDirectory+'/bom.html">互動 BOM</a>';
    const target = home.includes(bomAnchorUtf8) ? bomAnchorUtf8 : bomAnchor;
    const pattern = new RegExp(target.replace(/[.*+?^${}()|[\]\\]/g,"\\$&") + '(?:<!-- official-links:start -->[\\s\\S]*?<!-- official-links:end -->)?');
    if (!pattern.test(home)) throw new Error("Missing homepage BOM link for: "+profile.deployment);
    home = home.replace(pattern, () => target + official);
  }
  const main = '<main class="container">';
  if (!home.includes(main)) throw new Error("Missing homepage board list");
  home = home.replace(main,() => main+"\n"+renderHomepageFilter());
  fs.writeFileSync(homeFile,home,"utf8");
  records.push({from:"index.html",to:"index.html",before:retainedHome,previous:hash(before)});
  for (const record of records) {
    record.after = hash(fs.readFileSync(path.join(site,record.to)));
    if (record.to.endsWith("/bom.html") && record.previous!==record.after) throw new Error("BOM changed: "+record.to);
  }
  fs.writeFileSync(path.join(backup,"manifest.json"),JSON.stringify(records,null,2)+"\n");
  console.log("Updated "+boards.length+" boards in "+cpuCores.length+" CPU categories; original HTML and hashes retained in "+backup);
}

module.exports = { renderGuideNavigation, renderHomepageFilter, renderOfficialLinks, updateSite };
if (require.main===module) updateSite();