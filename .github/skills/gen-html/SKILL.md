---
name: gen-html
description: 'Generate interactive HTML guides and GitHub Pages board packages directly from matching board user manuals and verified PCB/Gerber data. Use for NuMaker power-on guides, boot DIP or jumper presets, manual-based component location popups, board deployment, and registered-board rebuilds. Discover board documentation in the supplied package and derive settings with page references; no POWER_ON_SETTING.txt dependency.'
argument-hint: '<board-id or source-folder> <board-package or user-manual> [Gerber/archive]'
user-invocable: true
disable-model-invocation: false
---

# Generate Interactive Hardware Guidance

Create the usable board guide, not a marketing page. Derive boot presets,
connection instructions and component descriptions directly from the matching
board user documentation, cross-checked against verified PCB/Gerber data.
Package the result for offline use and GitHub Pages.

This is a workspace skill for NuMakerBoards. Reuse the existing root `tools/`
directly; do not copy shared implementations, wrapper scripts or icon caches
into this skill or into every board directory. Read the
[workspace contract](./references/workspace-contract.md) before editing a
profile, model, renderer entry or build command.

## Inputs And Boundaries

- Required: the user's board identifier, matching board user documentation
  (user manual or board user guide; PDF preferred), and Gerber layers/archive
  or retained verified board views. Discover unambiguous inputs in the supplied
  board package, its `manual/` and `hardware/` folders, the board workspace and
  safely inspected archives. A supplied package folder can provide all inputs.
- `POWER_ON_SETTING.txt` is not an input requirement or a generation dependency.
  Do not request it, create a replacement, or ask permission to use an available
  matching manual instead. Generate the settings JSON directly from the board
  user documentation. Preserve any legacy text file unchanged unless deletion
  is explicitly requested; it is not the authority for generated settings.
- Required for verified location popups with the current toolchain: PADS ASCII
  with footprints/placements, or trustworthy board data that can be adapted to
  the official iBOM Generic JSON schema. Gerber image geometry alone does not
  reliably identify component references or connector functions.
- Optional BOM: import only matching, verified reference/footprint records.
  Do not invent component values, supply voltage, polarity or population state.
- Required documentation review: confirm the board/kit, revision and variant
  before using a manual, including on registered-board rebuilds. A schematic,
  datasheet or TRM can corroborate hardware facts but is not a substitute for
  board user documentation. If matching documentation cannot be found, report
  the searched locations and request that document, not a settings text file.
  Do not substitute another board's manual or download unrelated documents.
- If placement/footprint data is missing, ask for a PADS export, validated
  Generic JSON, or usable placement/footprint data. Do not fabricate hotspots.
  A settings-only draft may mark location information unavailable, but is not
  a completed verified location guide.
- Existing helpers support PADS V2007/V9.0/V9.5/V10 BASIC with optional `-250L`, XLS/XLSX
  BOMs and the Gerber layouts documented in the contract. Other formats need
  a narrow, tested adapter; do not assume they are already supported.
- Preserve originals by default. Move files or delete directories only when
  explicitly requested. Do not commit, push or publish remotely unless asked.

## Procedure

### 1. Route To Existing Or New Board

Read `tools/power_on_profiles.js` and the matching board-local profile.
Existing IDs include `ma35d03f80`, `ma35d05ki1`, `ma35d16fj87c` and `nuc980g2`.

Locate and confirm the matching board user documentation before treating a
registered board as unchanged. Check retained manual metadata and annotations.
A newly supplied or changed manual requires the review in step 2 and model
enrichment in step 5 before generation. A legacy settings text file does not
replace this review. Reuse verified geometry/assets; do not reconvert them
merely to add descriptions.

For a complete, unchanged registered board, run from the workspace root:

```powershell
python tools/rebuild_board.py --board <board-id> --check
```

Then rebuild only the requested board when the user wants regenerated files:

```powershell
python tools/rebuild_board.py --board <board-id>
```

Read existing HTML and source changes before overwriting a manually edited
guide. Published pages live under `gh-pages/<cpu-core>/<board-directory>/` as
`index.html` and `bom.html`. Preserve edited public HTML before changing the
output workflow and verify SHA256; synchronize local copies only when requested.
Port approved visible edits into the template/profile before rebuilding.
Legacy board-local HTML snapshots have been removed after the authorized
synchronization. Do not recreate HTML in workspace-level board directories.
`--check` compares converted data to retained JSON; intended source
updates can produce a difference. Review the difference before updating the
authorized baseline. Never change expected JSON just to make a check pass.

For a new board, continue with the steps below. Do not run `--check` before
bootstrapping its retained JSON/assets: that mode requires an existing baseline.

### 2. Inspect And Verify Hardware Facts

List the supplied board folder and archive contents. Reject extraction paths
that are absolute or escape the chosen folder. Extract only within the board
workspace, without overwriting unrelated files.

Check board name/revision, PADS version/units, routing layer count, BOM headings,
Gerber units/polarity and footprint references. Use installed Python/tool facts
and focused runtime checks when behavior is uncertain.

Read the documentation's power-on/boot tables, jumper descriptions, connector
tables and quick-start procedures. Extract explicit control references, GPIOs,
ON/OFF or open/short polarity, supported modes, boot order and cable requirements.
Cross-check references, physical sides and pin connections against the actual
PCB and matching schematic/BOM; record table/page references in the settings
model's component descriptions/manualPages and README. Where sources conflict,
describe the disagreement and leave unverified conditions conditional.

Expose the settings supported by that board's documentation without inventing
additional controls or hardware. Distinguish DIP switches from two-pin jumpers,
chip-supported boot codes from fitted storage, and a Normal boot sequence from
independent media selection. Do not copy another board's modes or polarity.
Unspecified defaults are not factory-state claims; identify any chosen baseline
explicitly. Do not certify a SPI subtype from boot-source selection alone.

Pay particular attention to USB0 versus VCOM, USB-C versus Micro-USB,
SD0 versus SD1, front versus back, jumper pin order, I/O voltage and unsupported
bus modes. Record source disagreements visibly in the guide and README.
Never infer a connector's role from its appearance or another board's numbering.
Use the matching board user documentation as the settings source and the actual
PCB/schematic to verify hardware mappings, not a legacy settings text file.
Do not claim physical-hardware or TRM certification from software checks.

#### Review The Board User Documentation

Confirm the manual's board/kit, revision, date and PDF page numbers. Read its
board overview, front/back component figures, connector tables and relevant
power, jumper, measurement and debugger sections. Read diagrams visually when
text extraction loses pin order, labels or relationships. Do not rely on the
filename alone or assume that a manual describes the retained PCB revision.

For each manual-described functional component that can be resolved on the
actual board, cross-check its reference, side, pins/nets and role against the
PCB and matching BOM/schematic. Summarize its purpose, connections, relevant
settings, limits and prerequisites in concise Traditional Chinese. Keep page
references and explicit manual/PCB disagreements. Coordinates, selection boxes
and crops still come from verified PCB/projection data, never guessed PDF pixels.

Do not silently adopt stale references, voltage labels or example firmware
settings. Distinguish target USB from programmer/VCOM, target reset from offline
ICP, and solder selectors from switches. Manual baud rates or measurement
examples are not universal presets. Keep unresolved details conditional; do not
fabricate missing component values, assembly states or boot/voltage selections.

### 3. Retain Board-Local Inputs

Use the existing deployment naming convention or the user's exact name:

```text
<board-directory>/
  <user-manual.pdf>       verified board documentation, retained unchanged
  source/                 original ASC, optional XLS, required Gerber layers
  build-data/             Generic JSON and conversion/migration reports
  power-on-assets/        board PNGs, projection, render report
  tools/                  profile.js, power_on_settings.json
  README.md
gh-pages/<cpu-core>/<board-directory>/
  index.html              complete interactive guide, not a redirect
  bom.html                standalone interactive BOM
```

HTML is retained only in `gh-pages/`; JSON, reports, source inputs and images
remain local. Do not create duplicate HTML snapshots or legacy BOM directories.
Do not copy README, manuals, legacy settings text or build assets into the public
package. No intermediate power-on text file is generated or required.

Keep original input filenames and provenance. On authorized moves, check
SHA256 before/after and retain a file manifest. Warn that a minimal conversion
package does not replace complete PCB/DSN/PDF/manufacturing archives.

Retain the verified manual unchanged inside the board directory, preserving an
already retained location. Record its board-relative path, revision, date and
SHA256 in the settings model, and its identity/disagreements in the README.
Do not copy the PDF into the public package or require a runtime PDF fetch.

Keep all shared scripts, templates and the single `tools/lucide-icons.json`
icon/license cache at root `tools/`. Do not create per-board wrapper scripts
(`tools/power_on_settings.js`, `tools/render_gerber.py`) or per-board icon caches.

### 4. Bootstrap Board Data And Gerber Views

Use `tools/pads_to_ibom.py --inspect` first to validate component/decal
resolution and named routing endpoint transforms. Resolve local format defects
with the smallest change and rerun the same check.

Generate board-local Generic JSON and BOM using the low-level command in the
contract. Keep unknown values blank/separate; log footprint mismatches, absent
references, source-value conflicts and non-component assembly rows.

Invoke the shared renderer `python tools/render_power_on_gerber.py --board <board-id>`
(or `--board-dir <board-dir>` before registration) directly. Do not create a
board-local `tools/render_gerber.py` wrapper. Configure `boardJson`
and `rendering` in `profile.js`: mode, input/output paths and verified CAM
offset. Most existing Gerber profiles use 254 mm; it is not a universal value.
N9H30 uses `[381,254]` for separate X/Y origins; verify both axes independently.
Run the renderer with `--inspect` before writing images. Compare pad-center hits
against a wrong-origin candidate, and check both sides independently.
For already verified iBOM views, set mode to `retained`; the same CLI checks
PNG/projection consistency without rendering or changing those assets.

Do not bypass the current minimum sample/97% alignment gate. If a new board
cannot satisfy that method, obtain another verified alignment method before
claiming reliable popups. Render with PyGerber, not a hand-written Gerber parser.
Normalize legacy numeric aperture-ID leading zeros in memory only.

Create front/back PNGs and matching projection matrices from the renderer,
not desktop screenshots with uncertain DPI or borders. Verify dimensions,
nonblank pixels, aspect ratio and back-side mirroring. Use the same transforms
for hotspot centers, bounds and popup crops.

### 5. Define The Board And Guide

Create board-local `tools/profile.js` and `tools/power_on_settings.json` per
the contract. The profile declares an explicit `settingsSource` path; the shared
`tools/power_on_settings.js` engine loads it directly without a board-local JS
wrapper. Keep all board-specific
presets/components/decode rules in JSON; reuse the shared settings engine
instead of writing another per-board implementation. Validate board identity,
switch count, and row dependencies in the data.
Derive every preset directly from the verified board documentation and retain
the relevant table/page references. Do not transcribe it into a required
`POWER_ON_SETTING.txt` intermediate. Add focused executable assertions for every
documented storage/mode combination, invalid/custom states and important
restrictions. `getPreset` must return copies, not mutable shared arrays.
Use `node tools/test_power_on_settings.js` for Node/browser API consistency;
extend board-specific expected-value checks from the verified settings source
when adding boards. The HTML builder embeds the engine and JSON, not the
Node-only entry or a runtime fetch of the JSON file.
For active-low inputs, use the data rule's verified `invert` polarity and profile
ON/OFF labels. Use `flashingSteps` for source-provided GUI workflows instead of
inventing batch scripts. Retain solder/variant caveats in the profile's notices.

Register the profile in root `tools/power_on_profiles.js` and add its ID to the
verified `cpuCores` group. That registry derives `cpuCore` and `siteDirectory`;
keep `source` and `deployment` as the unchanged workspace-level board directory.
M2354 and IoT-M2354 use Cortex-M23, not Cortex-M33. Run
`node tools/board_navigation.js` to refresh existing page navigation and homepage
filters after changing the registry; it retains original HTML and a hash manifest
under `.pytest_cache/cpu-core-migration/`. Do not regenerate unrelated board data.
Use the shared template/builder. Preserve the user's language and literal
hardware labels; this repository's guide defaults to Traditional Chinese.

For new or updated guides, populate the existing settings JSON `manual` metadata
and component `description` / `manualPages` fields from the workspace contract.
Keep every verified manual-described component locatable through the legend
and popup, even when `markerRefs` limits visible icons. The shared popup embeds
plain-text details with the overview, crop, board side and real coordinates;
do not duplicate the renderer or implement a separate manual viewer.
M3334KI is the existing reference: preserve its 37 annotated functional
components, including the documented J2/J3, ICEU1/ICEU2 and JP7 discrepancies.

Provide storage/mode selection, accurate switch states, signal interpretations,
connection/jumper instructions, front/back views, zoom, and component hover
dialogs with overview plus local crop. Click pins the popup; Escape/close
dismisses it. Support keyboard focus and touch/click alternatives.

Do not fake missing positions. On dense boards, use verified marker leaders
without changing real selection coordinates. Keep controls stable and prevent
text, hotspots or popups from overlapping incoherently.

Before writing the guide, run:

```powershell
node tools/build_power_on_setting.js --board <board-id> --verify-only
```

Then generate only the authorized board. A missing icon cache can still be
populated during validation; `--verify-only` protects HTML, not every cache file.
On Windows certificate errors, use system CA trust; never disable TLS checks.

### 6. Validate And Deliver

Once baseline files exist, run the complete board `--check`. For shared-code
changes, scale regression checks to affected boards and preserve deployed HTML
hashes using validation-only modes.

Open the generated local HTML and verify:

- Correct name/revision, number of switches and every preset/restore operation.
- All verified references: native hover/focus, pinned popup, Escape/close,
  expected side, overview/crop images, accurate selection bounds and no errors.
- Retained documentation hash and revision match the model; every
  annotated component's actual popup contains its description/page references,
  correct side and source-disagreement notes. Check all annotated references,
  not only visible marker icons, and long-description wrapping on mobile.
- Desktop plus 320px/390px viewports: screenshots, nonblank image/canvas pixels,
  readable labels, no page overflow or intersecting markers, bounded popups.
- Default-zoom aspect ratio and zoom/reset behavior; retain accessible text
  alternatives to dense marker icons.
- Homepage guide/BOM links point to explicit HTML files, not directory URLs,
  and resolve within the submodule with exact filename case. Board `index.html`
  must contain the guide, not a redirect; README input/tool links also exist.
- JS/CSS/images needed at runtime are embedded; never depend on an old source
  directory, a remote icon CDN or a dev server for a self-contained guide.

In hidden integrated-browser tabs, animation-frame/Image.decode or native
stable-click waits can stall. Cancel stalled tests safely, use synchronous
layout/canvas checks or standard DOM activation where necessary, and disclose
any native interaction coverage not verified. Do not poll or sleep.

Report the actual local entry path, outputs, checks and unresolved hardware/BOM
differences, including the documentation used and any manual/PCB revision conflicts.
Say "deployment files ready" unless remote publication occurred.
Do not start a server when direct file opening works.