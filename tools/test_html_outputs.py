import contextlib
import io
import json
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import pads_to_ibom
import rebuild_board


class HtmlOutputTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory(prefix="html-output-tests-")
        self.addCleanup(self.temporary.cleanup)
        self.root = Path(self.temporary.name).resolve()
        self.profile = {
            "deployment": "numaker-fixture",
            "pcbSource": "source/board.asc",
            "bomSource": "source/board.xlsx",
            "boardJson": "build-data/board.json",
        }
        self.board_dir = self.root / self.profile["deployment"]
        (self.board_dir / "source").mkdir(parents=True)
        (self.board_dir / "build-data").mkdir()
        for name in ("board.asc", "board.xlsx"):
            (self.board_dir / "source" / name).touch()
        self.output = self.board_dir / self.profile["boardJson"]
        self.output.write_text('{"retained":true}', encoding="utf-8")

    def test_converter_defaults_to_published_board(self):
        destination = pads_to_ibom.html_output_directory(
            self.board_dir / self.profile["pcbSource"], self.output, None)
        expected = Path(pads_to_ibom.__file__).resolve().parent.parent / "gh-pages" / "numaker-fixture"
        self.assertEqual(destination, expected)

    def test_explicit_html_destination_is_preserved(self):
        destination = self.root / "scratch"
        self.assertEqual(pads_to_ibom.html_output_directory(
            self.board_dir / self.profile["pcbSource"], self.output, destination), destination)

    def test_generic_converter_keeps_output_directory(self):
        source = self.root / "generic.asc"
        self.assertEqual(pads_to_ibom.html_output_directory(source, self.output, None), self.output.parent)

    def test_guide_rejects_missing_manual_evidence(self):
        script = r'''
const fs = require('node:fs');
const path = require('node:path');
const filename = path.resolve('numaker-m5531/tools/power_on_settings.json');
const originalRead = fs.readFileSync;
fs.readFileSync = (file, ...options) => {
    const result = originalRead(file, ...options);
    if (path.resolve(String(file)) !== filename) return result;
    const data = JSON.parse(String(result));
    if (process.argv[1] === 'manual') delete data.manual;
    else delete Object.values(data.components)[0].manualPages;
    return JSON.stringify(data);
};
require('node:util').parseArgs = () => ({values:{board:'m5531','verify-only':true}});
require('./tools/build_power_on_setting.js');
'''
        for kind, message in [("manual", "requires a retained matching user manual"),
                              ("pages", "requires manual description and PDF pages")]:
            with self.subTest(kind=kind):
                result = subprocess.run(["node", "-e", script, kind], cwd=rebuild_board.ROOT,
                                        capture_output=True, encoding="utf-8", timeout=30)
                self.assertNotEqual(result.returncode, 0)
                self.assertIn(message, result.stderr)

    def test_registered_cpu_core_destinations(self):
        expected = {
            "ma35d03f80": "cortex-a35", "ma35d05ki1": "cortex-a35",
            "ma35d16fj87c": "cortex-a35", "nuc980g2": "arm9", "n9h30": "arm9", "n9h31": "arm9",
            "n9h26": "arm9", "n9h20": "arm9",
            "nuc980g1": "arm9",
            "m5531": "cortex-m55", "m55m1d": "cortex-m55",
            "m3334ki": "cortex-m33", "m467hj": "cortex-m4",
            "m2354": "cortex-m23", "iotm2354": "cortex-m23",
            "m2l31ki": "cortex-m23",
            "m487": "cortex-m4",
            "gestureaim55m1": "cortex-m55",
            "m3351kj": "cortex-m33",
            "ma35h0": "cortex-a35",
            "ma35d1": "cortex-a35",
        }
        profiles = rebuild_board.load_profiles()
        self.assertEqual(set(profiles), set(expected))
        for board_id, core in expected.items():
            profile = profiles[board_id]
            with self.subTest(board=board_id):
                self.assertEqual(profile["cpuCore"], core)
                relative = Path(core) / profile["deployment"]
                self.assertEqual(Path(profile["siteDirectory"]), relative)
                source = rebuild_board.ROOT / profile["deployment"] / profile["pcbSource"]
                self.assertEqual(pads_to_ibom.html_output_directory(source, self.output, None),
                                 rebuild_board.ROOT / "gh-pages" / relative)

    def test_pads_v90_basic_geometry(self):
        source = rebuild_board.ROOT / "numaker-hmi-n9h30/source/NK-N9H30 V2_1_V90.asc"
        text, parts, decals = pads_to_ibom.inventory(source)
        self.assertTrue(text.startswith("!PADS-POWERPCB-V9.0-BASIC!"))
        self.assertGreater(len(parts), 100)
        nets, endpoints, paths = pads_to_ibom.route_data(text)
        checked = pads_to_ibom.validate_positions(parts, decals, endpoints)
        self.assertGreater(len(nets), 100)
        self.assertEqual(sum(checked.values()), len(endpoints))
        transistor = next(part for part in parts if part["ref"] == "Q2")
        self.assertEqual(transistor["pin_names"], {"1": "BASE", "2": "EMITTER", "3": "COLLECTOR"})
        decal = decals[transistor["decal"]]
        pad = pads_to_ibom.make_pad(transistor, "2", decal["terminals"]["2"], decal["stacks"], nets)
        self.assertEqual(pad["net"], nets["Q2.EMITTER"])

    def test_undecodable_cam_metadata_does_not_relax_geometry_decoding(self):
        prefix = b"!PADS-POWERPCB-V9.5-BASIC!\nGEOMETRY\n"
        suffix = b"*MISC* PARAMETERS\nRETAINED\n"
        cam = b"CAM_SECTION PARENT\n{\nNUMBER_1 1 P X 0 N 0 0 \xff\n}\n"
        decoded = pads_to_ibom.decode_pads_text(prefix + cam + suffix)
        self.assertEqual(decoded, prefix.decode() + pads_to_ibom.CAM_OMISSION + "\n" + suffix.decode())
        valid = b"CAM_SECTION PARENT\n{\nASCII OUTPUT\n}\n" + suffix
        self.assertEqual(pads_to_ibom.decode_pads_text(valid), valid.decode())
        with self.assertRaises(UnicodeDecodeError):
            pads_to_ibom.decode_pads_text(prefix + b"\xff\n" + cam + suffix)
        with self.assertRaises(UnicodeDecodeError):
            pads_to_ibom.decode_pads_text(prefix + b"\xff\n")
        source = rebuild_board.ROOT / "numaker-pfm-m487/source/NUMAKER-PFM-M487_V3_0.asc"
        text, parts, decals = pads_to_ibom.inventory(source)
        self.assertIn(pads_to_ibom.CAM_OMISSION, text)
        nets, endpoints, paths = pads_to_ibom.route_data(text)
        self.assertGreater(len(parts), 100)
        self.assertEqual(sum(pads_to_ibom.validate_positions(parts, decals, endpoints).values()), len(endpoints))

    def test_explicit_pad_stacks_without_default(self):
        source = rebuild_board.ROOT / "numaker-gestureai-m55m1/source/NuGestureAI-M55M1_V10-0115.asc"
        text, parts, decals = pads_to_ibom.inventory(source)
        nets, endpoints, paths = pads_to_ibom.route_data(text)
        self.assertEqual(sum(pads_to_ibom.validate_positions(parts, decals, endpoints).values()), 458)
        for header, target in [("BTN2.1", "U3.26"), ("BTN1.1", "U3.32"),
                               ("J2.2", "U3.33"), ("J2.3", "U3.34"),
                               ("J3.1", "U3.2"), ("J3.2", "U3.3"),
                               ("J4.1", "U3.6"), ("J4.2", "U3.7"),
                               ("VC1.10", "TP4.1"), ("J2.1", "TP1.1"),
                               ("J1.2", "TP3.1")]:
            self.assertEqual(nets[header], nets[target], header)
        self.assertEqual(nets["BTN2.2"], "GND")
        self.assertNotEqual(nets["TP1.1"], nets["TP3.1"])
        selected = [part for part in parts if "0" not in decals[part["decal"]]["stacks"]]
        self.assertTrue(selected)
        for part in selected:
            decal = decals[part["decal"]]
            for pin, location in decal["terminals"].items():
                with self.subTest(ref=part["ref"], pin=pin):
                    pad = pads_to_ibom.make_pad(part, pin, location, decal["stacks"], nets)
                    fallback = pads_to_ibom.make_pad(part, pin, location,
                                                     {"0": decal["stacks"][pin]}, nets)
                    self.assertEqual(pad, fallback)
            with self.assertRaises(KeyError):
                pads_to_ibom.make_pad(part, "missing", [0, 0], decal["stacks"], nets)

    def test_ma35d1_base_and_som_connections(self):
        profile = rebuild_board.load_profiles()["ma35d1"]
        directory = rebuild_board.ROOT / profile["source"]
        text, parts, decals = pads_to_ibom.inventory(directory / profile["pcbSource"])
        nets, endpoints, paths = pads_to_ibom.route_data(text)
        self.assertEqual(len(parts), 613)
        self.assertEqual(sum(pads_to_ibom.validate_positions(parts, decals, endpoints).values()), 2898)
        som_source = directory / "source/package/NUMAKER-SOM-MA35D16A81_V22_0326.zip-extracted/NUMAKER_SOM_MA35D16A81_V22_20230213-V95.asc"
        som_text, som_parts, som_decals = pads_to_ibom.inventory(som_source)
        som_nets, som_endpoints, som_paths = pads_to_ibom.route_data(som_text)
        self.assertEqual(len(som_parts), 271)
        self.assertEqual(sum(pads_to_ibom.validate_positions(som_parts, som_decals, som_endpoints).values()), 1848)
        for index in range(8):
            self.assertEqual(nets[f"SW4.{index + 1}"], f"PG{index}")
            self.assertEqual(nets[f"CON3.{90 - 2 * index}"], f"PG{index}")
            self.assertEqual(som_nets[f"P2.{90 - 2 * index}"], f"PG{index}")
        for pin in range(1, 7):
            self.assertEqual(nets[f"CON3.{pin}"], "VDD5V")
            self.assertEqual(som_nets[f"P2.{pin}"], "VDD5V")
        for endpoint, net in {
                "J1.1": "PE14", "J1.2": "PE15", "J1.3": "PH8", "J1.4": "PH9",
                "J1.5": "CAN1_H", "J1.6": "CAN3_H", "J1.7": "CAN1_L", "J1.8": "CAN3_L",
                "CON17.1": "CAN1_L", "CON17.2": "CAN1_H", "CON18.1": "CAN3_L", "CON18.2": "CAN3_H",
                "CON5.2": "USB0_D-", "CON21.2": "VCOM_D-", "R89.1": "VSS", "R89.2": "USB0_ID",
                "J7.1": "NRESET", "J7.2": "SWJ_NRESET", "CON4.4": "SD0_VDD3V3"}.items():
            self.assertEqual(nets[endpoint], net, endpoint)
        retained = json.loads((directory / "build-data/MA35D1-som.ibom.json").read_text(encoding="utf-8"))
        values = {part["ref"]: part["val"] for part in retained["components"]}
        self.assertEqual(values["U1"], "MA35D16A887C")
        self.assertEqual(values["U3"], "PTE7A0MI-16GI")

    def test_ma35h0_verified_manual_connections(self):
        profile = rebuild_board.load_profiles()["ma35h0"]
        source = rebuild_board.ROOT / profile["source"] / profile["pcbSource"]
        text, parts, decals = pads_to_ibom.inventory(source)
        nets, endpoints, paths = pads_to_ibom.route_data(text)
        self.assertEqual(len(parts), 608)
        self.assertEqual(sum(pads_to_ibom.validate_positions(parts, decals, endpoints).values()), 2866)
        for index in range(8):
            self.assertEqual(nets[f"SW7.{index + 1}"], f"PG{index}")
        for endpoint, net in {
                "J63.1": "UART6_RXD_RS232", "J63.2": "UART6_RXD", "J63.3": "UART6_RXD_RS485",
                "J68.1": "UART16_RXD_RS232", "J68.2": "UART16_RXD", "J68.3": "UART16_RXD_RS485",
                "J72.1": "HSUSB0_ID", "J72.2": "VSS", "J17.1": "NRESET", "J17.2": "SWJ_NRESET",
                "R210.1": "RTC3V3", "R210.2": "SYSPWR_EN",
                "R250.1": "SYSPWR_EN", "R250.2": "RTC_RPWR",
                "CON34.4": "SD0_VDD3V3", "CON32.4": "VDD_SD",
                "CON3.2": "HSUSB0_D-_R", "CON9.2": "VCOM_D-"}.items():
            self.assertEqual(nets[endpoint], net, endpoint)
        for reference in ["CON7", "CON14", "U21", "SW1", "SW2"]:
            self.assertEqual(next(part for part in parts if part["ref"] == reference)["layer"], "B")

    def test_m3351kj_verified_manual_connections(self):
        source = rebuild_board.ROOT / "numaker-m3351kj/source/NuMaker-M3351KJ_V1.0_Layout.asc"
        text, parts, decals = pads_to_ibom.inventory(source)
        nets, endpoints, paths = pads_to_ibom.route_data(text)
        self.assertEqual(len(parts), 144)
        self.assertEqual(sum(pads_to_ibom.validate_positions(parts, decals, endpoints).values()), 1020)
        self.assertNotIn("JP7", {part["ref"] for part in parts})
        for header, offset in [("JP3", 0), ("JP5", 32), ("JP4", 64), ("JP6", 96)]:
            for pin in range(1, 33):
                self.assertEqual(nets.get(f"{header}.{pin}"), nets.get(f"U1.{offset + pin}"))
        for endpoint, net in {
                "U1.118": "MCU_TX", "U1.119": "MCU_RX", "U1.117": "PB14_LED_R",
                "ICESW2.1": "MCU_TX", "ICESW2.8": "ICE_RX",
                "ICESW2.2": "MCU_RX", "ICESW2.7": "ICE_TX", "ICESW2.5": "MSG_EN",
                "SW1.2": "TICERST", "U1.64": "TICERST",
                "VREF1.1": "AVDD", "VREF1.2": "VREF",
                "AMMETER.1": "VDD", "AMMETER.2": "VDD_MCU",
                "VDDIO.1": "VDD_MCU", "VDDIO.2": "VDDIO",
                "ICEJ2.2": "USB_HS_VBUS", "J3.2": "USB_VBUS"}.items():
            self.assertEqual(nets[endpoint], net, endpoint)
        for reference in ["ICEJPR1", "ICEJPR2", "ICEUP1", "ICEUP2"]:
            self.assertEqual(next(part for part in parts if part["ref"] == reference)["layer"], "B")

    def test_pads_v95_basic_geometry_and_pitch(self):
        source = rebuild_board.ROOT / "numaker-m3334ki/source/NuMaker-M3334KI_V2.1_Layout.asc"
        text, parts, decals = pads_to_ibom.inventory(source)
        self.assertTrue(text.startswith("!PADS-POWERPCB-V9.5-BASIC-250L!"))
        self.assertTrue({"U1", "ICEJ2", "ICESW2"}.issubset({part["ref"] for part in parts}))
        nets, endpoints, paths = pads_to_ibom.route_data(text)
        self.assertGreater(sum(pads_to_ibom.validate_positions(parts, decals, endpoints).values()), 0)
        header = next(part for part in parts if part["ref"] == "ICEJ4")
        pins = decals[header["decal"]]["terminals"]
        first = pads_to_ibom.raw_position(header, pins["1"])
        second = pads_to_ibom.raw_position(header, pins["2"])
        pitch = ((first[0] - second[0]) ** 2 + (first[1] - second[1]) ** 2) ** .5
        self.assertAlmostEqual(pitch / pads_to_ibom.UNITS_PER_MM, 2.54, places=6)

    def test_bom_header_alias_keeps_strict_records(self):
        source = self.board_dir / self.profile["bomSource"]
        for header in ("PCB Footprint", "PCB footrint"):
            rows = [["Item", "Quantity", "Reference", "Part", header, "PCB Footprint"],
                    [1, 1, "R1", "10K", "R0603", "OTHER"]]
            with self.subTest(header=header), \
                    patch.object(pads_to_ibom, "bom_sheets", return_value=[("Fixture", rows)]):
                records = pads_to_ibom.read_bom(source)
                self.assertEqual(records["R1"]["footprint"], "R0603")
                self.assertEqual(records["R1"]["value"], "10K")
        header = ["Item", "Quantity", "Reference", "Part", "PCB footrint"]
        cases = [("Invalid BOM reference", [[1, 1, "VBUS_20V", "10K", "R0603"]]),
                 ("BOM quantity mismatch", [[1, 2, "R1", "10K", "R0603"]]),
                 ("Duplicate BOM reference", [[1, 1, "R1", "10K", "R0603"],
                                               [2, 1, "R1", "10K", "R0603"]])]
        for message, rows in cases:
            with self.subTest(message=message), \
                    patch.object(pads_to_ibom, "bom_sheets", return_value=[("Fixture", [header] + rows)]):
                with self.assertRaisesRegex(ValueError, message):
                    pads_to_ibom.read_bom(source)

    def test_rebuild_writes_html_only_to_submodule(self):
        self.profile["siteDirectory"] = "cortex-m55/numaker-fixture"
        with patch.object(rebuild_board, "ROOT", self.root), \
                patch.object(rebuild_board, "convert_board") as convert, \
                patch.object(rebuild_board.subprocess, "run") as commands, \
                contextlib.redirect_stdout(io.StringIO()):
            rebuild_board.process_board("fixture", self.profile, False)
        convert.assert_called_once_with(
            self.profile, self.output, self.root / "gh-pages" / "cortex-m55/numaker-fixture")
        self.assertEqual(commands.call_args_list[0].args[0][1:],
                         [str(self.root / "tools/render_power_on_gerber.py"), "--board-dir", str(self.board_dir)])
        self.assertEqual(commands.call_args_list[-1].args[0][-2:], ["--board", "fixture"])

    def test_v10_global_drawing_reuse_annotation(self):
        text = """!PADS-POWERPCB-V10.0-BASIC!
*LINES*
OUTLINE BOARD 0 0 1 0 0
.REUSE. 1_1
CLOSED 5 0 0 0
0 0
15000000 0
15000000 15000000
0 15000000
0 0
*TEXT*
"""
        board = {"edges": [], "drawings": {"silkscreen": {"F": [], "B": []}}}
        pads_to_ibom.global_drawings(text, board, None)
        self.assertEqual(len(board["edges"]), 4)
        self.assertEqual({tuple(drawing["start"]) for drawing in board["edges"]},
                         {(0, 0), (10, 0), (10, -10), (0, -10)})

    def test_rebuild_without_bom_when_import_disabled(self):
        self.profile["importBom"] = False
        self.profile.pop("bomSource")
        (self.board_dir / "source/board.xlsx").unlink()
        with patch.object(rebuild_board, "ROOT", self.root), \
                patch.object(rebuild_board, "convert_board") as convert, \
                patch.object(rebuild_board.subprocess, "run"), \
                contextlib.redirect_stdout(io.StringIO()):
            rebuild_board.process_board("fixture", self.profile, False)
        convert.assert_called_once_with(
            self.profile, self.output, self.root / "gh-pages" / "numaker-fixture")

    def test_rebuild_requires_bom_when_import_enabled(self):
        self.profile["importBom"] = True
        (self.board_dir / self.profile["bomSource"]).unlink()
        with patch.object(rebuild_board, "ROOT", self.root), \
                patch.object(rebuild_board, "convert_board") as convert:
            with self.assertRaises(FileNotFoundError):
                rebuild_board.process_board("fixture", self.profile, False)
        convert.assert_not_called()

    def test_converter_omits_bom_argument_when_import_disabled(self):
        self.profile["importBom"] = False
        self.profile.pop("bomSource")
        with patch.object(rebuild_board, "ROOT", self.root), \
                patch.object(rebuild_board.subprocess, "run") as commands:
            rebuild_board.convert_board(self.profile, self.output, self.root / "published")
        self.assertNotIn("--bom", commands.call_args.args[0])

    def test_board_specific_renderer_entry(self):
        self.profile["renderEntry"] = "tools/render_assembly_gerber.py"
        with patch.object(rebuild_board, "ROOT", self.root), \
                patch.object(rebuild_board, "convert_board"), \
                patch.object(rebuild_board.subprocess, "run") as commands, \
                contextlib.redirect_stdout(io.StringIO()):
            rebuild_board.process_board("fixture", self.profile, False)
        self.assertEqual(commands.call_args_list[0].args[0][1], str(self.board_dir / self.profile["renderEntry"]))

    def test_renderer_entry_cannot_escape_board(self):
        self.profile["renderEntry"] = "../outside.py"
        with patch.object(rebuild_board, "ROOT", self.root):
            with self.assertRaisesRegex(ValueError, "inside the board directory"):
                rebuild_board.process_board("fixture", self.profile, False)

    def test_check_uses_temporary_html_and_verify_only(self):
        destinations = []

        def convert(profile, output, html_dir):
            output.write_text(self.output.read_text(encoding="utf-8"), encoding="utf-8")
            destinations.append(html_dir)

        with patch.object(rebuild_board, "ROOT", self.root), \
                patch.object(rebuild_board, "convert_board", side_effect=convert), \
                patch.object(rebuild_board.subprocess, "run") as commands, \
                contextlib.redirect_stdout(io.StringIO()):
            rebuild_board.process_board("fixture", self.profile, True)
        self.assertEqual(len(destinations), 1)
        self.assertFalse(destinations[0].is_relative_to(self.root))
        self.assertIn("--inspect", commands.call_args_list[0].args[0])
        self.assertIn("--verify-only", commands.call_args_list[-1].args[0])
        self.assertEqual(json.loads(self.output.read_text(encoding="utf-8")), {"retained": True})

    def test_guide_outputs_and_manual_markup_changes(self):
        script = r'''
const fs = require('node:fs');
const path = require('node:path');
const util = require('node:util');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { profiles, cpuCores } = require('./tools/power_on_profiles.js');
const { renderHomepageFilter } = require('./tools/board_navigation.js');
const homepage = renderHomepageFilter();
const homepageBoards = JSON.parse(homepage.match(/id="board-navigation-data">([\s\S]*?)<\/script>/)[1]);
const entries = homepageBoards.map(board => ({dataset:{},hidden:false,
    querySelector:selector => selector==='a[href="'+board.directory+'/index.html"]'}));
let initialize, refilter;
const coreSelect = {value:'',addEventListener:(event,callback) => {refilter=callback;}};
const count = {};
const empty = {};
vm.runInNewContext(homepage.match(/<script>([\s\S]*?)<\/script>/)[1],{document:{
    addEventListener:(event,callback) => {assert.equal(event,'DOMContentLoaded');initialize=callback;},
    querySelectorAll:() => entries,
    getElementById:id => ({'board-navigation-data':{textContent:JSON.stringify(homepageBoards)},
        'cpu-core-filter':coreSelect,'board-count':count,'cpu-empty':empty})[id],
}});
assert.equal(typeof initialize,'function');
initialize();
for (const core of [{id:'',boards:Object.keys(profiles)},...cpuCores]) {
    coreSelect.value=core.id;
    refilter();
    assert.equal(entries.filter(entry => !entry.hidden).length,core.boards.length);
    assert.ok(count.textContent.startsWith(String(core.boards.length)+' '));
    assert.equal(empty.hidden,core.boards.length!==0);
}
const parseArgs = util.parseArgs;
const originalWrite = fs.writeFileSync;
const originalLog = console.log;
let current;
let verifyOnly = false;
const outputs = [];
console.log = () => {};
util.parseArgs = options => parseArgs({...options,
  args: ['--board', current, ...(verifyOnly ? ['--verify-only'] : [])]});
fs.writeFileSync = (file, html, ...options) => {
  if (!String(file).endsWith('.html')) return originalWrite(file, html, ...options);
  assert.equal(verifyOnly, false);
    assert.equal(path.resolve(file), path.resolve('gh-pages', profiles[current].siteDirectory, 'index.html'));
  assert.ok(!html.includes('href="bom/ibom.html"'));
  assert.ok(!html.includes('<div class="source-note">'));
  assert.ok(!html.includes('href="POWER_ON_SETTING.txt"'));
    if (current === 'ma35d1') {
        const data = JSON.parse(html.match(/<script type="application\/json" id="guide-data">([\s\S]*?)<\/script>/)[1]);
        assert.equal(Object.keys(data.placements).length,69);
        assert.equal(data.placements.U10.side,'B');
        assert.equal(data.placements.CON3.side,'F');
        assert.ok(!data.placements.U1);
        assert.ok(html.includes('CON5 / USB0 Device'));
        assert.ok(html.includes('no GND'));
        assert.ok(html.includes('Not supported (USB Host on S1)'));
        assert.ok(!html.includes('nuwriter_program_'));
    }
    if (current === 'ma35h0') {
        const data = JSON.parse(html.match(/<script type="application\/json" id="guide-data">([\s\S]*?)<\/script>/)[1]);
        assert.equal(Object.keys(data.placements).length,62);
        assert.equal(data.placements.CON14.side,'B');
        assert.equal(data.placements.CON7.side,'B');
        assert.equal(data.placements.CON34.side,'F');
        assert.ok(!html.includes('nuwriter_program_'));
        assert.ok(html.includes('RTC3V3'));
        assert.ok(html.includes('1.8V'));
    }
    if (current === 'gestureaim55m1') {
        const data = JSON.parse(html.match(/<script type="application\/json" id="guide-data">([\s\S]*?)<\/script>/)[1]);
        const board = JSON.parse(fs.readFileSync(path.resolve(profiles[current].source,profiles[current].boardJson),'utf8'));
        const projection = JSON.parse(fs.readFileSync(path.resolve(profiles[current].source,profiles[current].rendering.outputDir,'projection.json'),'utf8'));
        if (profiles[current].rendering.rotation===90) assert.ok(data.imageWidth>data.imageHeight);
        for (const [reference,placement] of Object.entries(data.placements)) {
            const footprint=board.pcbdata.footprints.find(part=>part.ref===reference);
            const box=footprint.bbox,matrix=projection.matrices[footprint.layer];
            const left=box.pos[0]+box.relpos[0],top=box.pos[1]+box.relpos[1];
            const corners=[[left,top],[left+box.size[0],top],[left,top+box.size[1]],[left+box.size[0],top+box.size[1]]]
                .map(([xpos,ypos])=>[(matrix.a*xpos+matrix.c*ypos+matrix.e)/data.imageWidth,(matrix.b*xpos+matrix.d*ypos+matrix.f)/data.imageHeight]);
            const minx=Math.min(...corners.map(point=>point[0])),maxx=Math.max(...corners.map(point=>point[0]));
            const miny=Math.min(...corners.map(point=>point[1])),maxy=Math.max(...corners.map(point=>point[1]));
            assert.ok(Math.abs(placement.x-(minx+maxx)/2)<1e-10,reference+' center x');
            assert.ok(Math.abs(placement.y-(miny+maxy)/2)<1e-10,reference+' center y');
            assert.ok(Math.abs(placement.width-(maxx-minx))<1e-10,reference+' width');
            assert.ok(Math.abs(placement.height-(maxy-miny))<1e-10,reference+' height');
            assert.ok(placement.width>0&&placement.height>0,reference+' nonzero box');
        }
    }
    assert.ok(html.includes('id="cpu-core-filter"'));
    assert.ok(html.includes('id="board-select"'));
    assert.ok(html.includes('href="../../index.html"'));
    const navigation = JSON.parse(html.match(/<script type="application\/json" id="board-navigation-data">([\s\S]*?)<\/script>/)[1]);
    assert.equal(navigation.length, Object.keys(profiles).length);
    assert.ok(navigation.some(board => board.directory===profiles[current].siteDirectory));
    assert.ok(!html.includes('先斷電，再調整 ' + profiles[current].bootSwitch));
    assert.ok(html.includes('<footer>' + profiles[current].product + ' ' + profiles[current].revision + '</footer>'));
  if (current === 'nuc980g2') {
    assert.equal(profiles[current].bootNotice, '');
        assert.ok(!profiles[current].connectionNotice.includes('Micro-USB'));
        assert.ok(!profiles[current].connectionNotice.includes('NuWriter'));
    assert.ok(html.includes('<div class="notice">' + profiles[current].connectionNotice + '</div>'));
  }
    if (['m5531', 'm55m1d', 'm3334ki', 'm3351kj', 'm467hj', 'm2354', 'iotm2354', 'm2l31ki'].includes(current)) {
        assert.ok(html.includes('<title>' + profiles[current].product + ' ICP'));
        assert.ok(html.includes('id="mode-program"'));
        assert.ok(!html.includes('id="mode-boot"'));
        assert.ok(!html.includes('nuwriter_program_'));
        assert.ok(html.includes('data-ref="' + profiles[current].downloadRef + '"'));
        const guideData = JSON.parse(html.match(/<script type="application\/json" id="guide-data">([\s\S]*?)<\/script>/)[1]);
        assert.equal(guideData.modes.length, 1);
        assert.equal(guideData.modes[0].id, 'program');
        const documented = JSON.parse(fs.readFileSync(path.resolve(profiles[current].source,profiles[current].settingsSource),'utf8'));
        assert.equal(Object.keys(guideData.placements).length,Object.keys(documented.components).length);
        for (const [reference,component] of Object.entries(documented.components)) {
            assert.ok(guideData.placements[reference],reference);
            assert.ok(component.description && component.manualPages.length,reference+' manual evidence');
        }
        if (current === 'm3351kj') {
            assert.ok(!guideData.placements.JP7);
            assert.equal(guideData.placements.ICEJPR1.side, 'B');
            assert.equal(guideData.placements.ICEJPR2.side, 'B');
            assert.ok(html.includes('MSG_EN'));
            assert.ok(html.includes('1.8-3.6V'));
            assert.ok(html.includes('PB14_LED_R'));
            assert.ok(html.includes('2026-11-03'));
        }
        if (current === 'm2l31ki') {
            assert.ok(guideData.placements.ICEJ4);
            assert.ok(guideData.placements.SW1);
            assert.ok(!guideData.placements.ICEJ3);
        }
        if (current === 'm3334ki') {
            assert.ok(html.includes('if (description) byId("popup-description").append'));
            const model = require('./tools/power_on_settings.js').loadBoardSettings('numaker-m3334ki');
            assert.ok(model.components.U1.description.includes('手冊 p.7-8'));
            assert.ok(model.components.JP7.description.includes('NU1_5VCC'));
            assert.ok(model.components.AMMETER.description.includes('R16'));
            assert.equal(model.components.ICEJPR1.manualPages.includes(20), true);
            assert.ok(!guideData.placements.J2);
            assert.equal(guideData.placements.ICEJPR1.side, 'B');
            assert.equal(guideData.placements.ICEJPR2.side, 'B');
            for (const component of Object.values(model.components)) {
                assert.ok(component.description.length > 30);
                assert.ok(component.manualPages.every(page => page >= 1 && page <= 46));
            }
            assert.ok(profiles[current].connectionNotice.includes('1.8-3.6V'));
            assert.ok(!profiles[current].names.J2);
        }
        if (current === 'm55m1d') {
            const assembly = JSON.parse(html.match(/<script type="application\/json" id="assembly-data">([\s\S]*?)<\/script>/)[1]);
            assert.deepEqual(Object.keys(assembly.boards).sort(), ['cmos','lcd','main']);
            assert.equal(Object.keys(assembly.placements).length, 8);
            for (const board of ['cmos','lcd']) for (const side of ['F','B']) assert.ok(assembly.boards[board].images[side].startsWith('data:image/png;base64,'));
        }
    }
  outputs.push(current);
};
(async () => {
for (verifyOnly of [false, true]) {
  for (current of Object.keys(profiles)) {
    delete require.cache[require.resolve('./tools/build_power_on_setting.js')];
        await require('./tools/build_power_on_setting.js');
  }
}
})().catch(error => { console.error(error); process.exitCode = 1; });
process.on('beforeExit', () => {
  assert.ok(!process.exitCode);
  assert.equal(outputs.length, Object.keys(profiles).length);
  originalLog(JSON.stringify(outputs));
});
'''
        result = subprocess.run(["node", "-e", script], cwd=rebuild_board.ROOT,
                                check=True, capture_output=True, encoding="utf-8", timeout=60)
        self.assertEqual(sorted(json.loads(result.stdout)), sorted(rebuild_board.load_profiles()))


if __name__ == "__main__":
    unittest.main()