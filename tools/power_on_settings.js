(function (root) {
  "use strict";

  function createSettings(source) {
    const data = JSON.parse(JSON.stringify(source));
    const count = data.switchCount;
    if (!Number.isInteger(count) || count < 1 || !data.presets || !data.components || !data.fields || !Array.isArray(data.rows) || data.rows.length !== count) {
      throw new TypeError("Invalid power-on settings data");
    }
    const unspecified = data.unspecifiedSwitches || [];
    if (!Array.isArray(unspecified) || new Set(unspecified).size !== unspecified.length || unspecified.some(index => !Number.isInteger(index) || index < 0 || index >= count)) {
      throw new RangeError("Invalid unspecified switch index");
    }

    function validateBits(bits) {
      if (!Array.isArray(bits) || bits.length !== count || Array.from(bits).some((bit,index) => typeof bit !== "boolean" && !(bit === null && unspecified.includes(index)))) {
        throw new TypeError(data.bootSwitch + " requires " + count + " boolean switch states");
      }
    }

    function validateRule(rule) {
      if (rule === null || typeof rule !== "object") return;
      if (Object.hasOwn(rule,"invert") && typeof rule.invert !== "boolean") throw new TypeError("Invalid bit polarity rule");
      const indices = [];
      if (Object.hasOwn(rule,"bit")) indices.push(rule.bit);
      if (Object.hasOwn(rule,"ifBit")) indices.push(rule.ifBit);
      if (rule.bits) indices.push(...rule.bits);
      if (indices.some(index => !Number.isInteger(index) || index < 0 || index >= count)) throw new RangeError("Invalid switch index in settings data");
      if (indices.some(index => unspecified.includes(index))) throw new RangeError("Cannot decode an unspecified switch");
      if (rule.field && !Object.hasOwn(data.fields,rule.field)) throw new RangeError("Unknown decoded field: " + rule.field);
      Object.values(rule).forEach(validateRule);
    }
    Object.values(data.fields).forEach(validateRule);
    data.rows.forEach(row => validateRule(row.value));
    for (const modes of Object.values(data.presets)) for (const bits of Object.values(modes)) validateBits(bits);

    function decode(rule, bits, summary) {
      if (rule === null || typeof rule !== "object") return rule;
      if (Object.hasOwn(rule,"bySource")) {
        return decode(Object.hasOwn(rule.bySource,summary.sourceCode) ? rule.bySource[summary.sourceCode] : rule.default,bits,summary);
      }
      if (Object.hasOwn(rule,"ifBit")) return decode(bits[rule.ifBit] ? rule.then : rule.else,bits,summary);
      let value;
      if (Object.hasOwn(rule,"field")) {
        if (!Object.hasOwn(summary,rule.field)) throw new Error("Decode prerequisite not available: " + rule.field);
        value = summary[rule.field];
      } else if (Object.hasOwn(rule,"bits")) {
        value = rule.bits.reduce((total,index,position) => total + Number(rule.invert ? !bits[index] : bits[index]) * 2 ** position,0);
      } else if (Object.hasOwn(rule,"bit")) {
        return bits[rule.bit] ? rule.on : rule.off;
      } else throw new TypeError("Unknown settings decode rule");
      return rule.values ? (Object.hasOwn(rule.values,value) ? rule.values[value] : rule.default) : value;
    }

    function getPreset(storage, mode) {
      const modes = Object.hasOwn(data.presets,storage) && data.presets[storage];
      const bits = modes && Object.hasOwn(modes,mode) && modes[mode];
      if (!bits) throw new RangeError("Unknown storage or operation mode");
      return bits.slice();
    }

    function matchesPreset(bits, storage, mode) {
      validateBits(bits);
      const expected = getPreset(storage,mode);
      return bits.every((bit,index) => expected[index] === null || bit === expected[index]);
    }

    function describe(bits) {
      validateBits(bits);
      const summary = {};
      for (const [name,rule] of Object.entries(data.fields)) summary[name] = decode(rule,bits,summary);
      summary.onSwitches = bits.flatMap((bit,index) => bit === true ? [index + 1] : []);
      summary.offSwitches = bits.flatMap((bit,index) => bit === false ? [index + 1] : []);
      if (unspecified.length) summary.unspecifiedSwitches = bits.flatMap((bit,index) => bit === null ? [index + 1] : []);
      return summary;
    }

    function getLogicRows(bits) {
      const summary = describe(bits);
      return data.rows.map(row => ({signal:row.signal,label:row.label,value:decode(row.value,bits,summary)}));
    }

    function validatePlacements(placements) {
      for (const reference of Object.keys(data.components)) {
        const placement = placements[reference];
        if (!placement || !["F","B"].includes(placement.side) ||
            ![placement.x,placement.y,placement.width,placement.height].every(Number.isFinite) ||
            placement.x < 0 || placement.x > 1 || placement.y < 0 || placement.y > 1) {
          throw new Error("Invalid board placement for " + reference);
        }
      }
      return true;
    }

    return {getPreset,matchesPreset,describe,getLogicRows,validatePlacements,components:data.components};
  }

  if (typeof module !== "undefined" && module.exports) {
    const fs = require("node:fs");
    const path = require("node:path");
    const crypto = require("node:crypto");

    function readBoardData(boardDirectory) {
      const boardDir = path.resolve(boardDirectory);
      const profile = require(path.join(boardDir,"tools/profile.js"));
      const filename = path.resolve(boardDir,profile.settingsSource);
      const relative = path.relative(boardDir,filename);
      if (path.isAbsolute(profile.settingsSource) || relative === ".." || relative.startsWith(".." + path.sep) || path.isAbsolute(relative)) {
        throw new Error("Settings source must stay inside the board directory");
      }
      const data = JSON.parse(fs.readFileSync(filename,"utf8"));
      if (data.board !== profile.deployment || data.bootSwitch !== profile.bootSwitch || !Array.isArray(profile.signals) || data.switchCount !== profile.signals.length) {
        throw new Error("Settings data does not match the board definition");
      }
      if (data.manual) {
        const manual = path.resolve(boardDir,data.manual.file);
        const local = path.relative(boardDir,manual);
        if (path.isAbsolute(data.manual.file) || local === ".." || local.startsWith(".."+path.sep)) throw new Error("User manual must stay inside the board directory");
        const hash = crypto.createHash("sha256").update(fs.readFileSync(manual)).digest("hex");
        if (hash !== data.manual.sha256) throw new Error("User manual changed; review component descriptions before rebuilding");
      }
      return data;
    }

    function loadBoardSettings(boardDir) { return createSettings(readBoardData(boardDir)); }

    function browserSettingsSource(boardDir) {
      const data = readBoardData(boardDir);
      createSettings(data);
      const serialized = JSON.stringify(data).replace(/</g,"\\u003c");
      return fs.readFileSync(__filename,"utf8") + "\nglobalThis.HardwareGuide = globalThis.createPowerOnSettings(" + serialized + ");\n";
    }

    module.exports = {createSettings,loadBoardSettings,browserSettingsSource};
  } else root.createPowerOnSettings = createSettings;
})(typeof globalThis !== "undefined" ? globalThis : this);