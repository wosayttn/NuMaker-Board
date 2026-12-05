# NuMakerBoards Tool Contract

All commands below run from the workspace root. Replace placeholders from
verified input facts; do not use a previous board's references as defaults.

## Existing Profiles

Root `tools/power_on_profiles.js` indexes board-local `tools/profile.js` files.
Current IDs/directories are:

- `ma35d03f80`: `numaker-iot-ma35d03f80`
- `ma35d05ki1`: `numaker-iot-ma35d05ki1`
- `ma35d16fj87c`: `numaker-iot-ma35d16fj87c`
- `ma35h0`: `numaker-hmi-ma35h0` (Cortex-A35 / main V1.0 / A1 RTP / Rev1.06 manual)
- `ma35d1`: `numaker-hmi-ma35d1` (Cortex-A35 / S1 kit / base V2.1 locations / SOM V2.2 evidence / Rev1.09 manual)
- `nuc980g2`: `numaker-iot-nuc980g2`
- `nuc980g1`: `numaker-iot-nuc980g1` (ARM9 / shared V1.1 PCB / G1 Rev1.01 manual)
- `n9h30`: `numaker-hmi-n9h30` (ARM9 / NK-N9H30 V2.1 / PADS V9.0 / Rev2.12 manual)
- `n9h31`: `numaker-hmi-n9h31` (ARM9 / NK-N9H31A2 common V1.1 main board / Rev1.00 manual)
- `n9h26`: `numaker-hmi-n9h26` (ARM9 / main V3.1 / JP1 jumper / Rev1.00 manual)
- `n9h20`: `numaker-hmi-n9h20` (ARM9 / main V2.0 / JP1 jumper / Rev1.01 manual)
- `m5531`: `numaker-m5531` (Nu-Link2-Me ICP / UART0 VCOM)
- `m55m1d`: `numaker-x-m55m1d` (Nu-Link2-Me ICP / UART0 VCOM, r2.1 design)
- `gestureaim55m1`: `numaker-gestureai-m55m1` (V1.0 / Rev1.00 manual / BTN2-at-Reset USB Bootloader)
- `m3334ki`: `numaker-m3334ki` (Nu-Link2-Me ICP / UART0 VCOM, PADS V9.5 BASIC)
- `m3351kj`: `numaker-m3351kj` (Cortex-M33 / V1.0 / Rev1.00 manual / ICESW2 UART0 VCOM)
- `m467hj`: `numaker-m467hj` (Nu-Link2-Me V1.0 / Micro-USB ICP / UART0 VCOM)
- `m487`: `numaker-pfm-m487` (Cortex-M4 / V3.0 / ISW1 TX,RX,VCOM,MSG / Rev1.01 manual)
- `m2354`: `numaker-m2354` (non-IoT V1.1 / Micro-USB ICP / VCOM)
- `iotm2354`: `numaker-iot-m2354` (IoT V1.1 / U4 P125/P126 UART0 / Micro-USB ICP)
- `m2l31ki`: `numaker-m2l31ki` (Gerber V3.0 / older ASC V2.3 / ICEJ4 USB-C ICP)

Root shared tools are the rebuild orchestrator, PADS converter, Gerber renderer,
settings engine, HTML builder, template, shared icon cache (`tools/lucide-icons.json`)
and profile index. Board-specific data (`profile.js` and `power_on_settings.json`)
remain under the corresponding deployment directory's `tools/`. Do not create
per-board `tools/power_on_settings.js` or `tools/render_gerber.py` wrappers.

The workspace-level board directories own source data and assets, not generated
HTML. Both build entries write public HTML to `gh-pages/<cpu-core>/<board-dir>/`:
the guide is `index.html`, and the interactive BOM is `bom.html`. The site
homepage links to these explicit files for offline `file://` and GitHub Pages.
Legacy board-local HTML snapshots were removed after the authorized source
synchronization and output migration. Do not recreate them or their old BOM
directories. Preserve public edits before changing the output workflow and port
approved visible edits into template/profile; synchronize copies only if asked.

## Dependencies And Supported Inputs

- The gen-html workflow uses matching board user documentation as the source
  for power-on settings, connector instructions and component descriptions.
  Discover the manual in the supplied package's `manual/` folder, retained board
  directory or safely inspected archives. Generate `power_on_settings.json`
  directly from verified tables and page references; no `POWER_ON_SETTING.txt`
  is required, requested or generated, and no separate approval is needed to
  use a matching manual when that legacy text file is absent. Preserve existing
  legacy files unless removal is explicitly requested.
- If matching board user documentation is unavailable, request that document.
  PCB/schematic/BOM verify mappings and resolve documented discrepancies but
  do not justify inventing missing boot modes, defaults or fitted hardware.
- Node.js supporting `node:util.parseArgs` and `fetch`.
- Selected Python with `jsonschema`; `xlrd` for XLS and `openpyxl` for XLSX; Pillow for image
  validation/rendering and `pygerber==2.4.3` for the Gerber backend.
- Existing InteractiveHtmlBom checkout, default
  `%LOCALAPPDATA%/NuMakerBoards/InteractiveHtmlBom`, or converter `--ibom-root`.
- Headless upstream invocation sets `INTERACTIVE_HTML_BOM_CLI_MODE` and
  `INTERACTIVE_HTML_BOM_NO_DISPLAY`; do not install KiCad/wxPython unnecessarily.
- Current PADS parser accepts V2007/V9.0/V9.5/V10 BASIC with optional `-250L`, strict UTF-8-sig
  then CP950 decoding, CRLF normalization, and 1,500,000 BASIC units/mm.
  V9.0 supports explicit GEN/TRX/SW/SOI part types and ordered unused-pin names
  from PARTTYPE, shared by routed-endpoint validation and output pad nets.
  Explicit per-pin pad stacks do not require a default `0` stack; the default
  is consulted only when the requested pin has no explicit stack. Missing
  explicit and default definitions still fail. GestureAI covers this case.
  M487 V9.5 contains undecodable bytes only in unused CAM output configuration.
  After both strict decoders fail, only the bounded `CAM_SECTION` before `*MISC*`
  may be omitted in memory, with an explicit conversion-report record. The
  original source remains unchanged; geometry text still requires strict decoding.
- Current BOM parser supports XLS/XLSX headers `Part` or `Value`, Quantity,
  Reference and PCB Footprint, including multiline reference groups. It reads
  the first matching primary columns, not comparison/History data automatically.
  The verified `PCB footrint` spelling is normalized in memory only; all strict
  reference, quantity and footprint checks remain unchanged.
  No-footprint assembly descriptions are logged separately. PCB quantity and
  duplicate-reference checks remain strict.
- V10 line-style/round-corner/drill fields and 26/29 silk layers are handled
  separately from V2007. For ambiguous multi-variant titles, supply converter
  `--title` and `--revision` together; `profile.boardMetadata` forwards them.
- OrCAD binary DSN, PDF and placement-XLSX conversion are not implemented here.
  Gerber alone does not supply the footprint/ref data required by these helpers.

## Low-Level Bootstrap Commands

```powershell
python tools/pads_to_ibom.py "<board-dir>/source/<board>.asc" --inspect
python tools/pads_to_ibom.py "<board-dir>/source/<board>.asc" --bom "<board-dir>/source/<bom>.xls" --output "<board-dir>/build-data/<board>.ibom.json" --html-dir "gh-pages/<cpu-core>/<board-dir>"
python tools/render_power_on_gerber.py --board-dir "<board-dir>" --inspect
python tools/render_power_on_gerber.py --board-dir "<board-dir>"
node tools/build_power_on_setting.js --board <board-id> --verify-only
node tools/build_power_on_setting.js --board <board-id>
python tools/rebuild_board.py --board <board-id> --check
```

Omit `--bom` when values are unavailable; keep them blank. `rebuild_board.py`
requires `pcbSource` for every board and `bomSource` only when `importBom` is
true. With `importBom: false`, omit the BOM path instead of inventing an XLS.
Existing strict reference, quantity and footprint checks still apply whenever
BOM import is enabled.

`rebuild_board.py --check` is not a bootstrap command: it expects retained
Generic JSON and assets, compares freshly converted JSON, then validates
Gerber/guide. Without `--check`, it rewrites requested board outputs.

Normal rebuilds keep JSON/reports and rendered assets in the source board and
write only HTML to `gh-pages/`. The PADS converter defaults to the matching
`gh-pages/` board directory when the source is inside a `numaker-*` board directory;
`--html-dir` remains an explicit override for bootstrap/testing. Its HTML name
is always `bom.html`. Generic sources outside those directories retain their
JSON output directory as the default HTML directory. `--check` uses temporary
BOM output and guide `--verify-only`, preserving deployed HTML.

`pads_to_ibom.py --inspect` checks geometry only and exits before BOM import.
Standard boards use `tools/render_power_on_gerber.py --board <board-id>` (or
`--board-dir <board-dir>`) directly without a board-local wrapper. In Gerber
mode, `--inspect` renders mask data in memory and checks alignment. In retained
mode, normal and inspection invocations validate PNG/projection consistency
without replacing assets.
`build_power_on_setting.js --verify-only` validates HTML without writing it,
but can fetch/cache missing icons into `tools/lucide-icons.json`. Validate BOM
import separately when needed.

## Required Profile Fields

Paths are relative to the workspace or board as indicated. Keep source data
inside the board directory, not a deletable original download folder.

```javascript
module.exports = {
  source: "<board-dir>", deployment: "<board-dir>",
  boardJson: "build-data/<board>.ibom.json",
  pcbSource: "source/<board>.asc", bomSource: "source/<bom>.xls",
  importBom: true, settingsSource: "tools/power_on_settings.json",
  rendering: {
    mode: "gerber", gerberDir: "source/Gerber",
    outputDir: "power-on-assets", camOffsetMm: 254.0,
  },
  product: "<verified board name>", shortName: "<board id>",
  revision: "<verified revision>", subtitle: "<source identification>",
  bootSwitch: "<verified switch ref>", signals: ["<signal per switch>"],
  names: { "<REF>": "<display name>" },
  icons: { "<REF>": "<Lucide icon name>" },
  storage: [{id:"<storage>",label:"<label>",caption:"<caption>",ref:"<REF>",script:"<command>"}],
  downloadRef: "<REF>", downloadCable: "<verified cable type>",
  connections: [{icon:"usb",name:"<name>",detail:"<facts>",refs:["<REF>"]}],
  connectionNotice: "<important source differences or safety requirements>",
  frontLabel: "<front label>", backLabel: "<back label>",
  frontNote: "<front facts>", backNote: "<back facts>",
  boardSource: "<position/image provenance>",
};
```

Optional `boardMetadata: {title,revision}` specifies a verified intended board
when artwork carries several variant labels. Both converter flags are required.
Legacy `filename` metadata is not an HTML output override; the guide builder
always writes `gh-pages/<siteDirectory>/index.html`. The registry derives
`siteDirectory` as `<cpu-core>/<deployment>` from its `cpuCores` groups; both
`source` and `deployment` remain the workspace-level board directory. The BOM
converter and rebuild orchestrator use this same classified destination.
Optional `switchOnLabel`/`switchOffLabel`, `bootNotice` and `connectionSubtitle`
preserve chip polarity and unresolved conditions. `flashingSteps` is an array
of `{text,ref?}` for source-provided GUI workflows; `flashingNote` records tools
that must be separately supplied. Otherwise the original MA35 flow is used.

Optional `modes` declares `{id,label,caption}` operation choices; the default
is the original `download`/`boot` pair. Each storage/mode combination must exist
in the model. The guide starts with the first declared storage and mode, not a
hardcoded SPI NAND selection. `familyLabel`, `pageHeading`, `scenarioHeading`,
`storageLabel`, `switchHeading`, `setupLabel`, `switchNotice` and `customNotice`
can adapt visible labels to non-MA35 workflows without duplicating the template.
M5531 and M55M1D use one `flash`/`program` ICP preset, not invented boot-source
modes. Optional `scenarioNote` and `footerNotice` default to empty strings;
the approved scenario reminder/footer warning removal applies to all boards.
shared `tools/render_power_on_gerber.py` CLI directl
Normal boards use the uniform `tools/render_gerber.py` entry. The approved
M55M1D three-board exception declares board-relative `renderEntry` and
`guideBuilder`, both restricted to its directory. Named tools reuse the shared
side compositor and guarded template adapter to embed CMOS-720p/TFT-LCD5
views. Other boards retain their existing path. For verified retained views use
`rendering: {mode: "retained", outputDir: "power-on-assets"}` without a Gerber
directory or CAM offset. The HTML builder also reads `rendering.outputDir`.
Optional `rendering.dimensions: [width,height]` overrides automatic sizing;
keep overrides in the profile, not the entry.
Optional `rendering.rotation` selects 0/90/180/270 degrees clockwise after the
normal board composition, rotating pixels and the full affine projection
together without stretching. The default is 0 for existing boards; GestureAI
uses 90 for its landscape guide. The builder derives projected selection bounds
from both matrix axes, including swapped width/height for quarter turns.
Optional `markerOffsets` maps refs to `{x,y}` CSS-pixel leader offsets; the
actual projected position and selection box must remain unchanged.
Optional `controlType: "jumper"` renders a real open/short two-pin control instead
of a DIP, retaining the shared boolean model: true=shorted, false=open. N9H26 and
N9H20 both use JP1; only N9H26's manual states Normal SD -> SPI -> USB ordering.
Do not fabricate independent boot-media selections from that single jumper.
Optional `flashingHeading` replaces the default Windows flashing heading for
source-limited wiring workflows. The M55M1D template adapter uses its placeholder.
Optional `controlType: "button"` renders a momentary button's state at Reset,
not a persistent DIP/jumper. GestureAI uses BTN2: false=released/application,
true=held at Reset/request USB Bootloader, then released. Firmware and a retained
Bootloader determine enumeration; this state alone does not certify USB mode.
Narrow popups avoid their trigger, cap height and scroll internally so native
pointer input remains usable even for tall board overviews and long descriptions.

Registration is one CJS require under `profiles` in `tools/power_on_profiles.js`:

```javascript
"<board-id>": require("../<board-dir>/tools/profile.js")
```

Also add the board ID to the verified `cpuCores` group in that registry. Supported
categories are `cortex-m0`, `cortex-m23`, `cortex-m4`, `cortex-m33`, `cortex-m55`,
`cortex-a35` and `arm9`. M2354 and IoT-M2354 belong to Cortex-M23; M3334KI belongs
to Cortex-M33. Empty categories show a zero-result state, not unrelated boards.
The shared `board_navigation.js` renders the homepage CPU filter and each guide's
CPU/board selectors. Run `node tools/board_navigation.js` after registry changes
to refresh existing navigation without rebuilding PCB content. This tool also
migrates legacy flat board directories, preserves originals and records SHA256
under `.pytest_cache/cpu-core-migration/`; BOM HTML remains byte-identical.

## Settings Model API

The shared `tools/power_on_settings.js` engine loads each board directly via
`loadBoardSettings(boardDir)` and `browserSettingsSource(boardDir)`. Do not
create per-board `tools/power_on_settings.js` wrapper files.

`settingsSource` is an explicit path relative to the board directory.
The shared loader reads its `tools/profile.js`, rejects external data paths,
and verifies JSON `board`/`bootSwitch`/`switchCount` against the profile.

The common engine returns the same API to Node `module.exports` and browser
`globalThis.HardwareGuide`. The builder embeds the shared engine plus serialized
data; it never puts the Node-only entry's `require` calls into the HTML.

- `components`: reference-keyed `{name, function, type}` for verified hotspots.
- Optional component `description` and `manualPages` retain concise source-grounded
  location details. The shared popup appends plain text, never raw document HTML.
- `getPreset(storage, mode)`: independent boolean array matching switch count.
- `matchesPreset(bits, storage, mode)`: checks a custom state against its preset.
- `describe(bits)`: at least `onSwitches` and `offSwitches`; include board facts.
- `getLogicRows(bits)`: `{signal,label,value}` per switch. All boards provide
  this through the shared engine; the template has no six-switch fallback.
- `validatePlacements(placements)`: finite normalized center/bounds and valid
  `F`/`B` side for every component reference; fail on unresolved positions.

## Settings JSON Data

The board-local JSON provides:

- `board`: exact profile `deployment` identifier.
- `bootSwitch` and `switchCount`: verified switch reference and bit count.
- `presets`: storage IDs containing `download`/`boot` boolean arrays.
- `components`: verified reference-keyed `{name,function,type}` definitions.
- `fields`: ordered rules for the decoded summary. Declare prerequisite fields
  before rules that consume them.
- `rows`: one `{signal,label,value}` object per switch; `value` is a decode rule.

The runtime schema keeps `manual: {file,revision,date,sha256}` optional for
compatibility with legacy models, but the gen-html workflow requires it for new
or updated guides generated from board user documentation. It records a retained
board-local source. Node loaders reject external paths or changed hashes; browser
guides embed the annotations and never fetch the manual. M3334KI uses this
for 37 component descriptions, retaining explicit manual/PCB disagreements.
The workflow requires documentation review, unchanged retention and these
provenance fields, including when updating existing boards. Add verified
`description` and `manualPages` to each resolved functional
component it describes; a manual does not override actual PCB coordinates or
unresolved revision differences. Validation-only checks of legacy models remain
supported, but missing documentation must be supplied before new manual-based
generation; never fall back to a settings text file. A changed document requires
reviewing annotations before updating its hash, not simply accepting the new
checksum to pass validation.
Optional profile `markerRefs` limits only visible marker icons on dense boards;
all component references still retain verified placement/focus/click popups.

Optional `unspecifiedSwitches` lists zero-based positions whose settings are
not supplied. Only these positions may use `null` in a preset; it means retain
the physical setting, never OFF. Decode rules cannot read these positions.
`matchesPreset` treats preset nulls as unconstrained, while `describe` keeps
unknown positions separate from its ON/OFF lists. The UI disables these controls
and displays a retained-state label. M5531 positions 3/4 use this mechanism;
only positions 1/2 are prescribed ON to enable VCOM. M55M1D uses the same
verified Nu-Link2-Me signal connections in its own board-local model.

Rule forms are deliberately small and declarative:

```json
{
  "singleBit": {"bit": 0, "on": "Disabled", "off": "Enabled"},
  "sourceCode": {"bits": [2, 3]},
  "activeLowSource": {"bits": [0, 1], "invert": true},
  "sourceName": {"field": "sourceCode", "values": ["QSPI", "SD", "NAND", "USB"]},
  "sourceSpecific": {"bySource": {"3": {"field": "usbBootMode"}}, "default": "--"},
  "condition": {"ifBit": 4, "then": {"field": "usbHostPort"}, "else": "--"}
}
```

These are rule examples, not a board preset. Bit indexes are zero-based;
multi-bit lists are least-significant first; optional boolean `invert` flips
physical ON values for verified active-low encoding. Single-bit rules supply `on`/`off`;
field lookup rules may provide `values`/`default`; row values may also be literal
strings. Reuse a real board JSON as the starting point and adapt it only from
verified source facts. Do not place functions or executable code in data.

Preset tables remain internal data, not a required exported `presets` API field.
Validate malformed bit counts/types, unsupported states and mutable-array leaks.
`node tools/test_power_on_settings.js` exercises all registered boards,
currently 1314 states, Node/browser parity, defaults and invalid data. When registering
another board, update the test's registered-board state expectation and add
expected source-specific values; do not merely change counts to hide regressions.

`python -m unittest discover -s tools -p test_html_outputs.py` checks public HTML
destinations, generic/temporary overrides, check-mode isolation, all registered
guide outputs and preservation of the approved visible-text removals.

## Gerber Rendering And Assets

All board-local entries must have the same implementation:

```python
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent.parent
Run the shared renderer directly from the workspace root (no per-board
`tools/render_gerber.py` wrapper is required):

```powershell
python tools/render_power_on_gerber.py --board <board-id> [--inspect]
python tools/render_power_on_gerber.py --board-dir <board-dir> [--inspect]
```

Shared Lucide SVG icons and license text are cached once in
`tools/lucide-icons.json` (not duplicated per board).uired names are `SolderMask-TOP.pho`, `SolderMask-BOT.pho`,
`Silkscreen_TOP.pho`, `Silkscreen_BOT.pho` by default. For original names, set
`rendering.layers` explicitly: `{F:{mask,silk},B:{mask,silk}}`, each filename
relative to `gerberDir`. Paths escaping that directory are rejected. NUC980
uses `sm001021.pho`, `sm002028.pho`, `sst001026.pho`, `ssb002029.pho`; retain
those original names rather than guessing layers or inventing aliases.

The renderer uses public `pygerber.gerberx3.api.v2`, strict errors, memory-only
numeric `%ADD` ID normalization, 20 dpmm and mask-alpha pad-center checks.
Both sides must have at least 100 samples and 97% hits. Existing Gerber boards match
100% at 254 mm; determine the offset independently for a new board.
`camOffsetMm` can also be `[x,y]` when the source CAM uses distinct origins.
N9H30 requires `[381,254]`; its 616 front and 729 back SMD samples all match,
and independent 4.5mm wrong-X/wrong-Y controls must be rejected. Single-number
profiles keep their original arithmetic, projection and output behavior.

Optional `rendering.alignmentSampling: "all-pads"` uses only actual SMD and
through-hole pads instead of the default SMD-only population. The 100-sample
and 97% gates are unchanged, and the wrong-origin candidate must be rejected.
M3334KI selects this mode because its back has only 89 SMD pads; all actual
back pads yield 296/300 matches, with four USB locator discrepancies recorded.

M55M1D daughterboards use a separate complete-population method, not a lowered
threshold: all pad centers including through-holes must match on both sides,
include non-collinear positions and reject incorrect origins. CMOS has 58/135
samples at 25.4 mm; LCD has 70/232 at 254 mm. Render reports retain JSON/Gerber
hashes checked before embedding. Standard render_board keeps its original gate.

Gerber outputs are front/back PNGs, `projection.json` and `gerber-render-report.json`.
Retained mode only validates existing PNG dimensions/format and finite matrices.
Projection contains `width`, `height`, `matrices.F` and `matrices.B`; older
square exports can contain `canvasSize`. Each matrix has `a,b,c,d,e,f`.
PNG dimensions must exactly match projection dimensions. Back views are mirrored.

The guide uses official iBOM footprint refs/bboxes in Generic JSON and these
matrices to compute normalized hotspots. Gerber mask/silk gives visual detail;
drills are schematic PADS geometry. These are not manufacturing/DRC outputs.
Gerber output can include large off-board CAM marks. The compositor crops to
the output canvas intersection before raster resizing, preserving projection
and Pillow's decompression-bomb safety limit instead of allocating an oversized
intermediate or disabling safety checks. GestureAI is a regression case.

Cache official Lucide SVGs and license in `power-on-assets/lucide-icons.json`.
The final page embeds assets and source model; do not add runtime CDN requests.