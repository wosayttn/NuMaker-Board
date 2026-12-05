import argparse
import io
import json
import math
import re
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageOps


DPMM = 20


def cam_offset_pair(offset):
    values = (offset, offset) if isinstance(offset, (int, float)) else tuple(offset)
    if len(values) != 2 or not all(isinstance(value, (int, float)) and math.isfinite(value) for value in values):
        raise ValueError("CAM offset must be a finite number or an X/Y pair")
    return values


def render_layer(gerber_dir, name):
    gerber_dir = Path(gerber_dir).resolve()
    filename = (gerber_dir / name).resolve()
    if Path(name).is_absolute() or not filename.is_relative_to(gerber_dir):
        raise ValueError("Gerber layer path must stay inside the Gerber directory")
    from pygerber.gerberx3.api.v2 import (
        ColorScheme, GerberFile, ImageFormatEnum, OnParserErrorEnum, PixelFormatEnum,
    )

    source = filename.read_text(encoding="ascii")
    normalized, replacements = re.subn(r"(%ADD)0+(?=\d)", r"\1", source)
    parsed = GerberFile.from_str(normalized).parse(on_parser_error=OnParserErrorEnum.Raise)
    info = parsed.get_info()
    buffer = io.BytesIO()
    parsed.render_raster(buffer, dpmm=DPMM, image_format=ImageFormatEnum.PNG,
                         color_scheme=ColorScheme.SILK_ALPHA, pixel_format=PixelFormatEnum.RGBA)
    image = Image.open(buffer).convert("RGBA")
    bounds = {"minx": float(info.min_x_mm), "maxx": float(info.max_x_mm),
              "miny": float(info.min_y_mm), "maxy": float(info.max_y_mm)}
    return image, bounds, replacements


def alignment(board, side, image, bounds, offset, *, pad_types=("smd",)):
    offset_x, offset_y = cam_offset_pair(offset)
    alpha = image.getchannel("A")
    samples = 0
    matched = 0
    misses = []
    for footprint in board["pcbdata"]["footprints"]:
        for pad in footprint["pads"]:
            if pad["type"] not in pad_types or side not in pad["layers"]:
                continue
            samples += 1
            xpos = round((pad["pos"][0] + offset_x - bounds["minx"]) * image.width / (bounds["maxx"] - bounds["minx"]))
            ypos = round((bounds["maxy"] + pad["pos"][1] - offset_y) * image.height / (bounds["maxy"] - bounds["miny"]))
            nearby = [alpha.getpixel((xpos + dx, ypos + dy)) for dx in (-1, 0, 1) for dy in (-1, 0, 1)
                      if 0 <= xpos + dx < image.width and 0 <= ypos + dy < image.height]
            if nearby and max(nearby):
                matched += 1
            elif len(misses) < 10:
                misses.append(footprint["ref"])
    return {"samples": samples, "matched": matched, "ratio": matched / samples if samples else 0,
            "miss_examples": misses}


def tinted(image, color):
    layer = Image.new("RGBA", image.size, color)
    layer.putalpha(image.getchannel("A"))
    return layer


def compose_board_side(board, side, mask, mask_bounds, silk, silk_bounds, *, dimensions, cam_offset):
    offset_x, offset_y = cam_offset_pair(cam_offset)
    bbox = board["pcbdata"]["edges_bbox"]
    width, height = dimensions
    scale = .98 * min(width / (bbox["maxx"] - bbox["minx"]), height / (bbox["maxy"] - bbox["miny"]))
    translate_x = (width - (bbox["maxx"] + bbox["minx"]) * scale) / 2
    translate_y = (height - (bbox["maxy"] + bbox["miny"]) * scale) / 2
    canvas = Image.new("RGBA", (width, height), "white")
    outline = [(drawing["start"][0] * scale + translate_x, drawing["start"][1] * scale + translate_y)
               for drawing in board["pcbdata"]["edges"] if drawing["type"] == "segment"]
    clip = Image.new("L", canvas.size)
    ImageDraw.Draw(clip).polygon(outline, fill=255)
    body = Image.new("RGBA", canvas.size, "#edf4ef")
    canvas.paste(body, (0, 0), clip)
    for source_image, bounds, color in ((mask, mask_bounds, "#b5bfb7"), (silk, silk_bounds, "#24766b")):
        size = (round((bounds["maxx"] - bounds["minx"]) * scale),
                round((bounds["maxy"] - bounds["miny"]) * scale))
        position = (round((bounds["minx"] - offset_x) * scale + translate_x),
                round(-(bounds["maxy"] - offset_y) * scale + translate_y))
        left, top = max(0, position[0]), max(0, position[1])
        right, bottom = min(width, position[0] + size[0]), min(height, position[1] + size[1])
        if right <= left or bottom <= top:
            continue
        source_box = ((left - position[0]) * source_image.width / size[0],
                  (top - position[1]) * source_image.height / size[1],
                  (right - position[0]) * source_image.width / size[0],
                  (bottom - position[1]) * source_image.height / size[1])
        layer = tinted(source_image, color).resize((right - left, bottom - top),
                              Image.Resampling.LANCZOS, box=source_box)
        position = (left, top)
        overlay = Image.new("RGBA", canvas.size)
        overlay.alpha_composite(layer, position)
        canvas.paste(overlay, (0, 0), Image.composite(overlay.getchannel("A"), Image.new("L", canvas.size), clip))
    drawing = ImageDraw.Draw(canvas)
    for footprint in board["pcbdata"]["footprints"]:
        for pad in footprint["pads"]:
            if pad["type"] != "th" or side not in pad["layers"]:
                continue
            xpos, ypos = pad["pos"][0] * scale + translate_x, pad["pos"][1] * scale + translate_y
            radius = pad["drillsize"][0] * scale / 2
            drawing.ellipse((xpos - radius, ypos - radius, xpos + radius, ypos + radius), fill="white", outline="#63776b")
    drawing.line(outline + outline[:1], fill="#273e33", width=2)
    if side == "B":
        canvas = ImageOps.mirror(canvas)
    matrix = {"a": scale if side == "F" else -scale, "b": 0, "c": 0, "d": scale,
              "e": translate_x if side == "F" else width - translate_x, "f": translate_y}
    return canvas, matrix


def rotate_board_side(canvas, matrix, rotation):
    if rotation not in (0, 90, 180, 270):
        raise ValueError("Board rotation must be 0, 90, 180 or 270 degrees clockwise")
    for quarter in range(rotation // 90):
        height = canvas.height
        canvas = canvas.transpose(Image.Transpose.ROTATE_270)
        matrix = {"a": -matrix["b"], "b": matrix["a"],
                  "c": -matrix["d"], "d": matrix["c"],
                  "e": height - matrix["f"], "f": matrix["e"]}
    return canvas, matrix


def render_board(board_file, gerber_dir, output, *, dimensions=None, cam_offset=254.0, inspect_only=False, layers=None, sampling="smd", rotation=0):
    if sampling not in {"smd", "all-pads"}:
        raise ValueError("Unknown alignment sampling: " + sampling)
    if rotation not in (0, 90, 180, 270):
        raise ValueError("Board rotation must be 0, 90, 180 or 270 degrees clockwise")
    pad_types = ("smd", "th") if sampling == "all-pads" else ("smd",)
    board = json.loads(board_file.read_text(encoding="utf-8"))
    bbox = board["pcbdata"]["edges_bbox"]
    render_width, render_height = dimensions or (1680, round(1680 * (bbox["maxy"] - bbox["miny"]) / (bbox["maxx"] - bbox["minx"])))
    width, height = (render_height, render_width) if rotation in (90, 270) else (render_width, render_height)
    report = {"renderer": "PyGerber 2.4 API", "cam_offset_mm": cam_offset, "dpmm": DPMM,
              "image_size": [width, height], "layers": {}}
    if rotation:
        report["rotation_degrees_clockwise"] = rotation
    if sampling != "smd":
        report["alignment_sampling"] = sampling
    matrices = {}
    for side, suffix in (("F", "TOP"), ("B", "BOT")):
        layer_files = layers[side] if layers is not None else {"mask": f"SolderMask-{suffix}.pho", "silk": f"Silkscreen_{suffix}.pho"}
        mask, mask_bounds, normalized = render_layer(gerber_dir, layer_files["mask"])
        verified = alignment(board, side, mask, mask_bounds, cam_offset, pad_types=pad_types)
        wrong_origin = alignment(board, side, mask, mask_bounds, 249.5, pad_types=pad_types)
        report["layers"][side] = {"mask_bounds_mm": mask_bounds, "normalized_apertures": normalized,
                                 "alignment": verified, "rejected_offset_ratio": wrong_origin["ratio"]}
        if isinstance(cam_offset, (list, tuple)):
            offset_x, offset_y = cam_offset_pair(cam_offset)
            rejected_axes = [alignment(board, side, mask, mask_bounds, candidate, pad_types=pad_types)["ratio"]
                             for candidate in ((offset_x - 4.5, offset_y), (offset_x, offset_y - 4.5))]
            report["layers"][side]["rejected_axis_offset_ratios"] = rejected_axes
            if max(rejected_axes) >= .97:
                raise ValueError("X/Y alignment did not reject an incorrect axis origin")
        if layers is not None:
            report["layers"][side]["files"] = layer_files
        if verified["samples"] < 100 or verified["ratio"] < .97:
            raise ValueError(f"Gerber/PADS alignment failed for {side}: {verified}")
        if sampling == "all-pads" and wrong_origin["ratio"] >= .97:
            raise ValueError("All-pad alignment did not reject the incorrect origin")
        if inspect_only:
            continue
        silk, silk_bounds, silk_normalized = render_layer(gerber_dir, layer_files["silk"])
        report["layers"][side]["silk_bounds_mm"] = silk_bounds
        report["layers"][side]["normalized_apertures"] += silk_normalized
        canvas, matrix = compose_board_side(board, side, mask, mask_bounds, silk, silk_bounds,
                                            dimensions=(render_width, render_height), cam_offset=cam_offset)
        canvas, matrix = rotate_board_side(canvas, matrix, rotation)
        output.mkdir(parents=True, exist_ok=True)
        canvas.convert("RGB").save(output / f"board-{'front' if side == 'F' else 'back'}.png")
        matrices[side] = matrix
    print(json.dumps(report, indent=2))
    if not inspect_only:
        (output / "projection.json").write_text(json.dumps({"width": width, "height": height, "matrices": matrices}, indent=2), encoding="utf-8")
        (output / "gerber-render-report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    return report


def board_path(board_dir, relative_path):
    relative = Path(relative_path)
    target = (board_dir / relative).resolve()
    if relative.is_absolute() or not target.is_relative_to(board_dir):
        raise ValueError(f"Renderer path must stay inside the board directory: {relative_path}")
    return target


def validate_retained_assets(output):
    projection = json.loads((output / "projection.json").read_text(encoding="utf-8"))
    width = projection.get("width", projection.get("canvasSize"))
    height = projection.get("height", projection.get("canvasSize"))
    if not all(isinstance(value, int) and value > 0 for value in (width, height)):
        raise ValueError("Invalid retained image dimensions")
    for side, filename in (("F", "board-front.png"), ("B", "board-back.png")):
        matrix = projection["matrices"][side]
        if not all(isinstance(matrix[key], (int, float)) and math.isfinite(matrix[key])
                   for key in ("a", "b", "c", "d", "e", "f")):
            raise ValueError(f"Invalid retained projection matrix: {side}")
        with Image.open(output / filename) as image:
            if image.size != (width, height):
                raise ValueError(f"Retained image/projection dimensions differ: {filename}")
            image.verify()
    report = {"renderer": "retained", "image_size": [width, height], "status": "validated; no files changed"}
    print(json.dumps(report, indent=2))
    return report


def render_profile(board_dir, *, inspect_only=False):
    board_dir = Path(board_dir).resolve()
    result = subprocess.run(
        ["node", "-e", "process.stdout.write(JSON.stringify(require(process.argv[1])))",
         str(board_dir / "tools/profile.js")],
        cwd=board_dir, check=True, capture_output=True, encoding="utf-8",
    )
    profile = json.loads(result.stdout)
    settings = profile["rendering"]
    board_file = board_path(board_dir, profile["boardJson"])
    if not board_file.is_file():
        raise FileNotFoundError(board_file)
    output = board_path(board_dir, settings["outputDir"])
    if settings["mode"] == "gerber":
        gerber_dir = board_path(board_dir, settings["gerberDir"])
        dimensions = settings.get("dimensions")
        options = {"layers": settings["layers"]} if "layers" in settings else {}
        if "alignmentSampling" in settings:
            options["sampling"] = settings["alignmentSampling"]
        if "rotation" in settings:
            options["rotation"] = settings["rotation"]
        return render_board(board_file, gerber_dir, output,
                            dimensions=tuple(dimensions) if dimensions is not None else None,
                    cam_offset=settings["camOffsetMm"], inspect_only=inspect_only, **options)
    if settings["mode"] == "retained":
        return validate_retained_assets(output)
    raise ValueError(f"Unknown rendering mode: {settings['mode']}")


def main(board_dir=None):
    parser = argparse.ArgumentParser(description="Render or validate board views using tools/profile.js")
    if board_dir is None:
        selection = parser.add_mutually_exclusive_group(required=True)
        selection.add_argument("--board", help="Registered board ID from tools/power_on_profiles.js")
        selection.add_argument("--board-dir", type=Path, help="Path to a board directory containing tools/profile.js")
    parser.add_argument("--inspect", action="store_true", help="Validate without replacing board image assets")
    args = parser.parse_args()
    if board_dir is None:
        if args.board:
            root = Path(__file__).resolve().parent.parent
            result = subprocess.run(
                ["node", "-e", "const p=require('./tools/power_on_profiles.js').profiles[process.argv[1]];if(!p)process.exit(2);process.stdout.write(p.deployment)", args.board],
                cwd=root, check=True, capture_output=True, encoding="utf-8",
            )
            board_dir = root / result.stdout
        else:
            board_dir = args.board_dir
    render_profile(board_dir, inspect_only=args.inspect)


if __name__ == "__main__":
    main()