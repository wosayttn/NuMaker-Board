"use strict";

const profiles = {
  ma35d1: require("../numaker-hmi-ma35d1/tools/profile.js"),
  ma35h0: require("../numaker-hmi-ma35h0/tools/profile.js"),
  m3351kj: require("../numaker-m3351kj/tools/profile.js"),
  gestureaim55m1: require("../numaker-gestureai-m55m1/tools/profile.js"),
  m487: require("../numaker-pfm-m487/tools/profile.js"),
  nuc980g1: require("../numaker-iot-nuc980g1/tools/profile.js"),
  n9h26: require("../numaker-hmi-n9h26/tools/profile.js"),
  n9h20: require("../numaker-hmi-n9h20/tools/profile.js"),
  n9h31: require("../numaker-hmi-n9h31/tools/profile.js"),
  n9h30: require("../numaker-hmi-n9h30/tools/profile.js"),
    m2l31ki: require("../numaker-m2l31ki/tools/profile.js"),
    iotm2354: require("../numaker-iot-m2354/tools/profile.js"),
    m2354: require("../numaker-m2354/tools/profile.js"),
    m467hj: require("../numaker-m467hj/tools/profile.js"),
    m3334ki: require("../numaker-m3334ki/tools/profile.js"),
    m55m1d: require("../numaker-x-m55m1d/tools/profile.js"),
    m5531: require("../numaker-m5531/tools/profile.js"),
    nuc980g2: require("../numaker-iot-nuc980g2/tools/profile.js"),
    ma35d03f80: require("../numaker-iot-ma35d03f80/tools/profile.js"),
    ma35d05ki1: require("../numaker-iot-ma35d05ki1/tools/profile.js"),
    ma35d16fj87c: require("../numaker-iot-ma35d16fj87c/tools/profile.js"),
};

const cpuCores = [
  {id:"cortex-m0",label:"Cortex-M0",boards:[]},
  {id:"cortex-m23",label:"Cortex-M23",boards:["m2l31ki","m2354","iotm2354"]},
  {id:"cortex-m4",label:"Cortex-M4",boards:["m467hj","m487"]},
  {id:"cortex-m33",label:"Cortex-M33",boards:["m3334ki","m3351kj"]},
  {id:"cortex-m55",label:"Cortex-M55",boards:["m55m1d","m5531","gestureaim55m1"]},
  {id:"cortex-a35",label:"Cortex-A35",boards:["ma35d03f80","ma35d05ki1","ma35d16fj87c","ma35h0","ma35d1"]},
  {id:"arm9",label:"ARM9",boards:["nuc980g1","nuc980g2","n9h30","n9h31","n9h26","n9h20"]},
];

for (const core of cpuCores) for (const boardId of core.boards) {
  const profile = profiles[boardId];
  profile.cpuCore = core.id;
  profile.siteDirectory = core.id + "/" + profile.deployment;
}
for (const profile of Object.values(profiles)) {
  if (!profile.cpuCore) throw new Error("Missing CPU core: " + profile.deployment);
}

module.exports = { profiles, cpuCores };