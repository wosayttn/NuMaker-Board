import argparse
import hashlib
import json
import math
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path


BOARD_DIR = Path(__file__).resolve().parent.parent
ROOT = BOARD_DIR.parent
sys.path.insert(0, str(ROOT))

from tools.render_power_on_gerber import compose_board_side, render_layer, render_profile


def board_path(relative):
    target = (BOARD_DIR / relative).resolve()
    if Path(relative).is_absolute() or not target.is_relative_to(BOARD_DIR):
        raise ValueError("Assembly path must stay inside the board directory")
    return target


def assess_all_pads(board, side, image, bounds, offset):
    alpha = image.getchannel("A")
    positions = []
    matched = 0
    misses = []
    for footprint in board["pcbdata"]["footprints"]:
        for pad in footprint["pads"]:
            if side not in pad["layers"]:
                continue
            position = tuple(pad["pos"])
            if not all(math.isfinite(value) for value in position):
                raise ValueError("Non-finite daughterboard pad position")
            positions.append(position)
            xpos = round((position[0] + offset - bounds["minx"]) * image.width / (bounds["maxx"] - bounds["minx"]))
            ypos = round((bounds["maxy"] + position[1] - offset) * image.height / (bounds["maxy"] - bounds["miny"]))
            hits = [alpha.getpixel((xpos + horizontal, ypos + vertical))
                    for horizontal in (-1, 0, 1) for vertical in (-1, 0, 1)
                    if 0 <= xpos + horizontal < image.width and 0 <= ypos + vertical < image.height]
            if hits and max(hits):
                matched += 1
            elif len(misses) < 10:
                misses.append(footprint["ref"])
    unique = sorted(set(positions))
    non_collinear = len(unique) >= 3 and any(
        abs((first[0] - unique[0][0]) * (second[1] - unique[0][1])
            - (first[1] - unique[0][1]) * (second[0] - unique[0][0])) > 1e-8
        for first in unique[1:] for second in unique[2:])
    return {"samples": len(positions), "unique_positions": len(unique), "matched": matched,
            "ratio": matched / len(positions) if positions else 0,
            "non_collinear": non_collinear, "miss_examples": misses}


def verify_exhaustive_alignment(board, side, image, bounds, offset):
    result = assess_all_pads(board, side, image, bounds, offset)
    if not result["non_collinear"] or result["matched"] != result["samples"]:
        raise ValueError(f"Exhaustive daughterboard alignment failed for {side}: {result}")
    controls = [assess_all_pads(board, side, image, bounds, offset + delta)["ratio"] for delta in (-4.5, 4.5)]
    if max(controls) >= .97:
        raise ValueError(f"Daughterboard origin is not discriminated for {side}: {controls}")
    result.update({"method": "exhaustive-all-pad-centers", "negative_control_ratios": controls})
    return result


def convert_daughterboard(definition, inspect_only):
    retained = board_path(definition["boardJson"])
    with tempfile.TemporaryDirectory(prefix="m55m1d-daughterboard-") as directory:
        scratch = Path(directory)
        generated = scratch / retained.name
        subprocess.run([sys.executable, str(ROOT / "tools/pads_to_ibom.py"),
                        str(board_path(definition["pcbSource"])), "--output", str(generated),
                        "--html-dir", str(scratch / "bom"), "--title", definition["name"],
                        "--revision", definition["revision"]], cwd=ROOT, check=True, capture_output=True)
        if inspect_only:
            if json.loads(generated.read_text(encoding="utf-8")) != json.loads(retained.read_text(encoding="utf-8")):
                raise ValueError("Daughterboard data differs from retained JSON: " + definition["id"])
        else:
            shutil.copyfile(generated, retained)
            shutil.copyfile(scratch / "conversion-report.json", retained.parent / "conversion-report.json")


def render_assembly(inspect_only=False):
    render_profile(BOARD_DIR, inspect_only=inspect_only)
    configuration = json.loads(board_path("tools/assembly.json").read_text(encoding="utf-8"))
    projection = json.loads(board_path("power-on-assets/projection.json").read_text(encoding="utf-8"))
    dimensions = (projection["width"], projection["height"])
    reports = {}
    for definition in configuration["boards"]:
        if definition["id"] == "main":
            continue
        convert_daughterboard(definition, inspect_only)
        board = json.loads(board_path(definition["boardJson"]).read_text(encoding="utf-8"))
        gerber = board_path(definition["gerberDir"])
        offset = definition["camOffsetMm"]
        report = {"board": definition["name"], "cam_offset_mm": offset, "image_size": list(dimensions), "layers": {},
              "inputs": {"boardJson": hashlib.sha256(board_path(definition["boardJson"]).read_bytes()).hexdigest(),
                     "layers": {name: hashlib.sha256((gerber / name).read_bytes()).hexdigest()
                        for name in ("SolderMask-TOP.pho", "SolderMask-BOT.pho", "Silkscreen_TOP.pho", "Silkscreen_BOT.pho")}}}
        verified_layers = []
        for side, suffix in (("F", "TOP"), ("B", "BOT")):
            mask, bounds, normalized = render_layer(gerber, f"SolderMask-{suffix}.pho")
            assessment = verify_exhaustive_alignment(board, side, mask, bounds, offset)
            report["layers"][side] = {"alignment": assessment, "mask_bounds_mm": bounds, "normalized_apertures": normalized}
            verified_layers.append((side, suffix, mask, bounds))
        if not inspect_only:
            output = board_path(definition["assets"])
            matrices = {}
            for side, suffix, mask, bounds in verified_layers:
                silk, silk_bounds, normalized = render_layer(gerber, f"Silkscreen_{suffix}.pho")
                image, matrix = compose_board_side(board, side, mask, bounds, silk, silk_bounds,
                                                   dimensions=dimensions, cam_offset=offset)
                output.mkdir(parents=True, exist_ok=True)
                image.convert("RGB").save(output / f"board-{'front' if side == 'F' else 'back'}.png")
                matrices[side] = matrix
                report["layers"][side].update({"silk_bounds_mm": silk_bounds})
                report["layers"][side]["normalized_apertures"] += normalized
            (output / "projection.json").write_text(json.dumps({"width": dimensions[0], "height": dimensions[1], "matrices": matrices}, indent=2), encoding="utf-8")
            (output / "gerber-render-report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
        reports[definition["id"]] = report
    print(json.dumps(reports, indent=2))
    return reports


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Render the M55M1D three-board exception")
    parser.add_argument("--inspect", action="store_true")
    render_assembly(parser.parse_args().inspect)