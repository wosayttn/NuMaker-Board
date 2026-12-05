import argparse
import importlib
import json
import math
import os
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path


UNITS_PER_MM = 1_500_000
CAM_OMISSION = "*REMARK* Omitted undecodable CAM output configuration."
DECAL_HEADER = re.compile(
    r"^(\S+)\s+[MI]\s+-?\d+\s+-?\d+\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*$",
    re.MULTILINE,
)


def section(text, name):
    marker = re.search(rf"^\*{name}\*[^\n]*\n", text, re.MULTILINE)
    if marker is None:
        raise ValueError(f"Missing PADS section: {name}")
    following = text[marker.end():]
    ending = re.search(r"^\*(?!REMARK\*)[A-Z]+\*", following, re.MULTILINE)
    return following[:ending.start()] if ending else following


def content_lines(text):
    return [line.strip() for line in text.splitlines()
            if line.strip() and not line.startswith("*REMARK*")]


def read_pieces(lines, cursor, count, styled=False):
    pieces = []
    for _ in range(count):
        header = lines[cursor].split()
        corners = int(header[1])
        vertices = [list(map(float, row.split()))
                    for row in lines[cursor + 1:cursor + corners + 1]]
        pieces.append({"kind": header[0], "width": float(header[2]),
                       "level": int(header[4 if styled else 3]), "vertices": vertices})
        cursor += corners + 1
    return pieces, cursor


def parse_decals(text):
    data = section(text, "PARTDECAL")
    matches = list(DECAL_HEADER.finditer(data))
    decals = {}
    for index, match in enumerate(matches):
        name, piece_count, terminal_count, stack_count, text_count, label_count = match.groups()
        ending = matches[index + 1].start() if index + 1 < len(matches) else len(data)
        lines = content_lines(data[match.end():ending])
        pieces, cursor = read_pieces(lines, 0, int(piece_count), styled=text.startswith("!PADS-POWERPCB-V10.0-"))
        cursor += 3 * (int(text_count) + int(label_count))
        terminals = {}
        for line in lines[cursor:cursor + int(terminal_count)]:
            terminal = line[1:].split()
            terminals[terminal[4]] = list(map(float, terminal[:2]))
        cursor += int(terminal_count)
        stacks = {}
        for _ in range(int(stack_count)):
            _, pin, row_count = lines[cursor].split()
            row_count = int(row_count)
            stacks[pin] = [row.split() for row in lines[cursor + 1:cursor + 1 + row_count]]
            cursor += row_count + 1
        if cursor != len(lines) or len(terminals) != int(terminal_count):
            raise ValueError(f"Unparsed decal content: {name}")
        decals[name] = {"pieces": pieces, "terminals": terminals, "stacks": stacks}
    return decals


def raw_position(part, point):
    local_x, local_y = point
    radians = math.radians(part["angle"])
    rotated_x = local_x * math.cos(radians) - local_y * math.sin(radians)
    rotated_y = local_x * math.sin(radians) + local_y * math.cos(radians)
    if part["layer"] == "B":
        rotated_x = -rotated_x
    return [part["x"] + rotated_x, part["y"] + rotated_y]


def route_data(text):
    start = text.index("*ROUTE*")
    end = text.index("*POUR*", start)
    pin_nets = {}
    endpoints = []
    paths = []
    net = None
    references = None
    vertices = []

    def finish_path():
        if references and vertices:
            endpoints.extend(zip(references, (vertices[0], vertices[-1])))
            paths.append((net, vertices.copy()))

    for line in text[start:end].splitlines():
        if not line.strip() or line.startswith("*REMARK*"):
            continue
        if line.startswith("*SIGNAL*"):
            finish_path()
            references, vertices = None, []
            net = line.split()[1]
        elif net and re.match(r"^\S+\.\S+\s+\S+\.\S+\s*$", line):
            finish_path()
            references, vertices = line.split(), []
            for reference in references:
                existing = pin_nets.setdefault(reference, net)
                if existing != net:
                    raise ValueError(f"Conflicting net for {reference}")
        elif net and re.match(r"^-?\d+\s+-?\d+\s+\d+\s+\d+\s+\d+", line):
            vertices.append(line.split())
    finish_path()
    return pin_nets, endpoints, paths


def validate_positions(parts, decals, endpoints):
    by_ref = {part["ref"]: part for part in parts}
    errors = []
    checked = Counter()
    for reference, vertex in endpoints:
        ref, pin = reference.rsplit(".", 1)
        part = by_ref.get(ref)
        if part is not None:
            pin = next((number for number, name in part.get("pin_names", {}).items() if name == pin), pin)
        if part is None or pin not in decals[part["decal"]]["terminals"]:
            raise ValueError(f"Unresolved routed pin: {reference}")
        expected = raw_position(part, decals[part["decal"]]["terminals"][pin])
        error = math.dist(expected, list(map(float, vertex[:2])))
        checked[part["layer"]] += 1
        if error > 100:
            errors.append((reference, round(error, 2), expected, vertex[:2]))
    if errors:
        raise ValueError(f"Pad transform mismatches ({len(errors)}): {errors[:5]}")
    return dict(checked)


def decode_pads_text(raw):
    try:
        return raw.decode("utf-8-sig")
    except UnicodeDecodeError:
        try:
            return raw.decode("cp950")
        except UnicodeDecodeError:
            cam = re.search(rb"^CAM_SECTION PARENT\r*\n.*?(?=^\*MISC\*)", raw, re.MULTILINE | re.DOTALL)
            if cam is None:
                raise
            geometry = raw[:cam.start()] + CAM_OMISSION.encode("ascii") + b"\n" + raw[cam.end():]
            try:
                return geometry.decode("utf-8-sig")
            except UnicodeDecodeError:
                return geometry.decode("cp950")


def inventory(source):
    text = decode_pads_text(source.read_bytes())
    text = text.replace("\r\n", "\n")
    if not re.match(r"!PADS-POWERPCB-V(?:2007\.0|9\.[05]|10\.0)-BASIC(?:-250L)?!", text):
        raise ValueError("This converter expects PADS V2007, V9.0, V9.5 or V10 BASIC ASCII")
    decals = parse_decals(text)
    part_types = dict(re.findall(
        r"^(\S+)\s+(\S+)\s+(?:UND|OSC|RES|CAP|IND|DIO|CON|IC|CMO|GEN|TRX|SW|SOI)\s+",
        section(text, "PARTTYPE"), re.MULTILINE,
    ))
    named_pin_types = {}
    for match in re.finditer(
        r"^(\S+)[ \t]+\S+[ \t]+[A-Z]+[ \t]+0[ \t]+0[ \t]+([1-9]\d*)[ \t]+\d+[ \t]+[YN][ \t]*\n([^\n]+)",
        section(text, "PARTTYPE"), re.MULTILINE,
    ):
        part_type, count, names = match.groups()
        names = names.split()
        if len(names) != int(count):
            raise ValueError(f"Incomplete named pins: {part_type}")
        named_pin_types[part_type] = {str(index + 1): name for index, name in enumerate(names)}
    pattern = re.compile(
        r"^(\S+)\s+(\S+)\s+(-?\d+)\s+(-?\d+)\s+(-?[\d.]+)"
        r"\s+[UG]\s+([NM])\s+(\d+)\s+-?\d+\s+-?\d+\s+-?\d+\s+(\d+)\s*$",
        re.MULTILINE,
    )
    parts = []
    for match in pattern.finditer(section(text, "PART")):
        ref, part_type, xpos, ypos, angle, mirror, alternate, labels = match.groups()
        decal = part_types[part_type].split(":")[int(alternate)]
        if decal not in decals:
            raise ValueError(f"Missing decal {decal} for {ref}")
        parts.append({
            "ref": ref, "part_type": part_type, "decal": decal,
            "x": int(xpos), "y": int(ypos), "angle": float(angle),
            "layer": "B" if mirror == "M" else "F", "labels": int(labels),
            "label_data": [],
        })
        if part_type in named_pin_types:
            names = named_pin_types[part_type]
            if set(names) != set(decals[decal]["terminals"]):
                raise ValueError(f"Named pins do not match decal: {ref}")
            parts[-1]["pin_names"] = names
        label_lines = content_lines(section(text, "PART")[match.end():])
        for label_index in range(int(labels)):
            label_header, font, field = label_lines[3 * label_index:3 * label_index + 3]
            parts[-1]["label_data"].append((label_header.split(), font, field))
    if not parts or len({part["ref"] for part in parts}) != len(parts):
        raise ValueError("Missing or duplicate component references")
    return text, parts, decals


def point_mm(point):
    return [round(point[0] / UNITS_PER_MM, 6), round(-point[1] / UNITS_PER_MM, 6)]


def piece_points(piece):
    vertices = piece["vertices"]
    points = []
    for index, vertex in enumerate(vertices):
        points.append(vertex[:2])
        if len(vertex) >= 8:
            begin, sweep = vertex[2] / 10, vertex[3] / 10
            minx, miny, maxx, maxy = vertex[4:8]
            center_x, center_y = (minx + maxx) / 2, (miny + maxy) / 2
            radius_x, radius_y = (maxx - minx) / 2, (maxy - miny) / 2
            steps = max(2, math.ceil(abs(sweep) / 3))
            for step in range(1, steps):
                radians = math.radians(begin + sweep * step / steps)
                points.append([center_x + radius_x * math.cos(radians),
                               center_y + radius_y * math.sin(radians)])
    return points


def piece_drawings(piece, transform):
    kind = piece["kind"]
    if kind not in {"OPEN", "CLOSED", "CIRCLE", "COPCLS"}:
        return []
    points = [point_mm(transform(point)) for point in piece_points(piece)]
    width = max(piece["width"] / UNITS_PER_MM, 0.02)
    if kind == "CIRCLE":
        first, second = points[:2]
        return [{"type": "circle", "start": [(first[0] + second[0]) / 2,
                                               (first[1] + second[1]) / 2],
                 "radius": math.dist(first, second) / 2, "width": width}]
    if kind == "COPCLS":
        return [{"type": "polygon", "pos": [0, 0], "angle": 0,
                 "polygons": [points], "filled": 1, "width": width}]
    return [{"type": "segment", "start": start, "end": end, "width": width}
            for start, end in zip(points, points[1:]) if start != end]


def make_pad(part, pin, location, stacks, pin_nets, v10=False):
    rows = stacks[pin] if pin in stacks else stacks["0"]
    top = next(row for row in rows if row[0] == "-2")
    diameter = float(top[1]) / UNITS_PER_MM
    code = top[2]
    fin_angle = float(top[3]) if code in {"RF", "OF"} else 0
    length = float(top[4]) / UNITS_PER_MM if code in {"RF", "OF"} else diameter
    drill_index = 6 if code in {"RF", "OF"} else 3
    if v10 and code == "RF":
        drill_index = 7
    elif v10 and code == "S":
        drill_index = 4
    drill = float(top[drill_index]) / UNITS_PER_MM if len(top) > drill_index else 0
    shape = {"RF": "rect", "OF": "oval", "S": "rect", "R": "circle", "A": "circle"}[code]
    orientation = part["angle"] + fin_angle
    offset = float(top[5]) if code in {"RF", "OF"} else 0
    radians = math.radians(fin_angle)
    shifted = [location[0] + offset * math.cos(radians),
               location[1] + offset * math.sin(radians)]
    pad = {
        "layers": ["F", "B"] if drill else [part["layer"]],
        "pos": point_mm(raw_position(part, shifted)), "size": [length, diameter],
        "angle": orientation if part["layer"] == "B" else -orientation,
        "shape": shape, "type": "th" if drill else "smd",
    }
    if v10 and code in {"RF", "S"}:
        radius = float(top[6 if code == "RF" else 3]) / UNITS_PER_MM
        if radius > 0:
            pad["shape"] = "roundrect"
            pad["radius"] = min(radius, min(pad["size"]) / 2)
    if drill:
        drill_length_index = drill_index + 3
        drill_length = float(top[drill_length_index]) / UNITS_PER_MM if len(top) > drill_length_index else drill
        pad["drillshape"] = "oblong" if drill_length != drill else "circle"
        pad["drillsize"] = [drill_length, drill]
    if pin in {"1", "A1"}:
        pad["pin1"] = 1
    logical_pin = part.get("pin_names", {}).get(pin, pin)
    net = pin_nets.get(f"{part['ref']}.{logical_pin}")
    if net:
        pad["net"] = net
    return pad


def bounds(pads):
    minx = min(pad["pos"][0] - max(pad["size"]) / 2 for pad in pads)
    miny = min(pad["pos"][1] - max(pad["size"]) / 2 for pad in pads)
    maxx = max(pad["pos"][0] + max(pad["size"]) / 2 for pad in pads)
    maxy = max(pad["pos"][1] + max(pad["size"]) / 2 for pad in pads)
    return {"pos": [minx, miny], "relpos": [0, 0],
            "size": [maxx - minx, maxy - miny], "angle": 0}


def text_drawing(header, value, transform, font_parser, is_reference=False):
    if not value:
        return None
    offset = 1 if header[0] in {"VALUE", "INVISIBLE"} else 0
    if header[0] == "INVISIBLE":
        return None
    xpos, ypos, angle = map(float, header[offset:offset + 3])
    height, thickness = map(float, header[offset + 4:offset + 6])
    mirrored = header[offset + 6] == "M"
    horizontal, vertical = header[offset + 7:offset + 9]
    glyphs = [font_parser.parse_font_char(char) for char in value]
    full_width = sum(glyph["w"] for glyph in glyphs) * height
    pen_x = {"LEFT": 0, "CENTER": -full_width / 2, "RIGHT": -full_width}.get(horizontal, 0)
    shift_y = {"UP": -height, "CENTER": -height / 2, "DOWN": 0}.get(vertical, 0)
    radians = math.radians(angle)
    commands = []
    for glyph in glyphs:
        for polyline in glyph["l"]:
            for index, vertex in enumerate(polyline):
                glyph_x = pen_x + vertex[0] * height
                glyph_y = -vertex[1] * height + shift_y
                if mirrored:
                    glyph_x = -glyph_x
                point = transform([xpos + glyph_x * math.cos(radians) - glyph_y * math.sin(radians),
                                   ypos + glyph_x * math.sin(radians) + glyph_y * math.cos(radians)])
                point = point_mm(point)
                commands.append(f"{'M' if index == 0 else 'L'}{point[0]},{point[1]}")
        pen_x += glyph["w"] * height
    drawing = {"svgpath": " ".join(commands),
               "thickness": min(max(thickness, height * 0.08), height * 0.14) / UNITS_PER_MM}
    if is_reference:
        drawing["ref"] = 1
    return drawing


def global_drawings(text, pcbdata, font_parser, omitted_text=None):
    v10 = text.startswith("!PADS-POWERPCB-V10.0-")
    silk_layers = {26: "F", 29: "B"} if v10 else {126: "F", 129: "B"}
    data = section(text, "LINES")
    pattern = re.compile(
        r"^(\S+)\s+(BOARD|LINES|COPPER|KEEPOUT)\s+(-?\d+)\s+(-?\d+)\s+(\d+)\s+(\d+)(?:\s+(\S+))?\s*$",
        re.MULTILINE,
    )
    if v10:
        pattern = re.compile(
            r"^(\S+)[ \t]+(BOARD|LINES|COPPER|KEEPOUT)[ \t]+(-?\d+)[ \t]+(-?\d+)[ \t]+(\d+)[ \t]+(\d+)(?:[ \t]+(\d+))?(?:[ \t]+\S+)*[ \t]*$",
            re.MULTILINE,
        )
    matches = list(pattern.finditer(data))
    for index, match in enumerate(matches):
        _, kind, xpos, ypos, count, _, text_count = match.groups()
        ending = matches[index + 1].start() if index + 1 < len(matches) else len(data)
        lines = [line for line in content_lines(data[match.end():ending]) if not line.startswith(".REUSE.")]
        pieces, cursor = read_pieces(lines, 0, int(count), styled=v10)

        def transform(point):
            return [point[0] + int(xpos), point[1] + int(ypos)]

        for piece in pieces:
            drawings = piece_drawings(piece, transform)
            if kind == "BOARD":
                pcbdata["edges"].extend(drawings)
            elif kind == "LINES" and piece["level"] in silk_layers:
                side = silk_layers[piece["level"]]
                pcbdata["drawings"]["silkscreen"][side].extend(drawings)
        if v10:
            for index in range(int(text_count or 0)):
                header, _, value = lines[cursor + index * 3:cursor + index * 3 + 3]
                header = header.split()
                if int(header[3]) in silk_layers:
                    drawing = text_drawing(header, value, transform, font_parser)
                    if drawing:
                        pcbdata["drawings"]["silkscreen"][silk_layers[int(header[3])]].append(drawing)
    lines = content_lines(section(text, "TEXT"))
    for cursor in range(0, len(lines), 3):
        header, _, value = lines[cursor:cursor + 3]
        header = header.split()
        if int(header[3]) in silk_layers:
            side = silk_layers[int(header[3])]
            if re.fullmatch(r"\u203bChili[?+]?\u00a7", value):
                if omitted_text is not None:
                    omitted_text.append({
                        "text": value, "layer": side,
                        "position_mm": point_mm(list(map(float, header[:2]))),
                        "reason": "Extraneous source annotation shown as garbled silkscreen",
                    })
                continue
            drawing = text_drawing(header, value, lambda point: point, font_parser)
            if drawing:
                pcbdata["drawings"]["silkscreen"][side].append(drawing)


def outer_tracks(paths, back_layer=6):
    tracks = {"F": [], "B": []}
    for net, vertices in paths:
        for start, end in zip(vertices, vertices[1:]):
            layer = int(start[2])
            if layer in {1, back_layer} and start[:2] != end[:2]:
                tracks["F" if layer == 1 else "B"].append({
                    "start": point_mm(list(map(float, start[:2]))),
                    "end": point_mm(list(map(float, end[:2]))),
                    "width": float(start[3]) / UNITS_PER_MM, "net": net,
                })
    return tracks


def board_metadata(text):
    title = re.search(r"^(NuMaker-IoT-\S+)[ \t]+(V\d+(?:\.\d+)+)[ \t]*$",
                      section(text, "TEXT"), re.MULTILINE | re.IGNORECASE)
    if title is None:
        raise ValueError("Board name and revision not found in PADS text")
    return {"title": title.group(1), "revision": title.group(2), "company": "Nuvoton", "date": ""}


def bom_sheets(source):
    if source.suffix.lower() == ".xlsx":
        openpyxl = importlib.import_module("openpyxl")
        book = openpyxl.load_workbook(source, read_only=True, data_only=True)
        try:
            for sheet in book.worksheets:
                yield sheet.title, list(sheet.iter_rows(values_only=True))
        finally:
            book.close()
    else:
        xlrd = importlib.import_module("xlrd")
        book = xlrd.open_workbook(str(source))
        for sheet in book.sheets():
            yield sheet.name, [sheet.row_values(index) for index in range(sheet.nrows)]


def read_bom(source, non_component_items=None):
    records = {}
    groups = []
    for sheet_name, rows in bom_sheets(source):
        current = None
        columns = None
        for row_index, row in enumerate(rows):
            cells = [value.strip() if isinstance(value, str) else "" if value is None else value for value in row]
            labels = {}
            for index, value in enumerate(cells):
                label = str(value).casefold()
                labels.setdefault("pcb footprint" if label == "pcb footrint" else label, index)
            if all(label in labels for label in ("item", "quantity", "reference", "pcb footprint")) and ("part" in labels or "value" in labels):
                columns = {"Item": labels["item"], "Quantity": labels["quantity"], "Reference": labels["reference"],
                           "Part": labels["part" if "part" in labels else "value"], "PCB Footprint": labels["pcb footprint"]}
                continue
            if columns is None:
                continue
            item = cells[columns["Item"]]
            if isinstance(item, str) and re.fullmatch(r"\d+(?:\.0+)?", item):
                item = float(item)
            references = str(cells[columns["Reference"]]).strip()
            if isinstance(item, (int, float)):
                footprint = str(cells[columns["PCB Footprint"]]).strip()
                reference_list = [reference.strip() for reference in references.split(",") if reference.strip()]
                if not footprint and reference_list and not all(re.fullmatch(r"[A-Za-z][A-Za-z0-9_]*\d", reference) for reference in reference_list):
                    if non_component_items is not None:
                        non_component_items.append({"sheet": sheet_name, "row": row_index + 1,
                                                    "item": int(item), "quantity": int(cells[columns["Quantity"]]),
                                                    "description": references})
                    current = None
                    continue
                current = {
                    "sheet": sheet_name, "row": row_index + 1, "item": int(item),
                    "quantity": int(cells[columns["Quantity"]]),
                    "value": str(cells[columns["Part"]]).strip(),
                    "footprint": str(cells[columns["PCB Footprint"]]).strip(), "references": [],
                }
                groups.append(current)
            if references and current is not None:
                for reference in references.split(","):
                    reference = reference.strip()
                    if not reference:
                        continue
                    if not re.fullmatch(r"[A-Za-z][A-Za-z0-9_]*\d", reference):
                        raise ValueError(f"Invalid BOM reference at {sheet_name}:{row_index + 1}: {reference}")
                    if reference in records:
                        raise ValueError(f"Duplicate BOM reference: {reference}")
                    current["references"].append(reference)
                    records[reference] = current
    if not records:
        raise ValueError("No BOM component records found")
    for group in groups:
        if len(group["references"]) != group["quantity"]:
            raise ValueError(f"BOM quantity mismatch at {group['sheet']}:{group['row']}")
    return records


def read_xls_bom(source, non_component_items=None):
    return read_bom(source, non_component_items)


def apply_bom(board, parts, records, source):
    report = {"file": source.name, "records": len(records), "applied_components": 0,
              "board_only": [], "bom_only": sorted(set(records) - {part["ref"] for part in parts}),
              "footprint_mismatches": [], "value_conflicts": [], "not_fitted": []}
    for component, part in zip(board["components"], parts):
        reference = component["ref"]
        record = records.get(reference)
        if record is None:
            report["board_only"].append(reference)
            component["extra_fields"]["Population"] = f"Unknown ({reference})"
            continue
        if record["footprint"].casefold() not in {part["decal"].casefold(), part["part_type"].casefold()}:
            report["footprint_mismatches"].append({"ref": reference, "bom": record["footprint"],
                                                    "board": part["decal"]})
            component["extra_fields"]["Population"] = f"Unverified ({reference})"
            continue
        if component["val"] and component["val"] != record["value"]:
            report["value_conflicts"].append({"ref": reference, "pads": component["val"],
                                            "bom": record["value"]})
        component["val"] = record["value"]
        not_fitted = bool(re.search(r"(?<![A-Za-z0-9])(?:NC|DNP|DNI)(?![A-Za-z0-9])",
                                    record["value"], re.IGNORECASE))
        component["extra_fields"].update({
            "Value source": "BOM XLSX" if source.suffix.lower() == ".xlsx" else "BOM XLS", "BOM row": str(record["row"]),
            "Population": "Not fitted" if not_fitted else "Fitted",
        })
        report["applied_components"] += 1
        if not_fitted:
            report["not_fitted"].append(reference)
    return report


def convert(text, parts, decals, pin_nets, paths, font_parser, omitted_text=None, metadata=None):
    v10 = text.startswith("!PADS-POWERPCB-V10.0-")
    attributes = {}
    for ref, body in re.findall(r"^PART (\S+)\s*\n\{\n([^{}]*)\}", text, re.MULTILINE):
        attributes[ref] = dict(line.split(" ", 1) for line in body.splitlines() if " " in line)
    back_layer = int(re.search(r"^MAXIMUMLAYER\s+(\d+)", text, re.MULTILINE).group(1))
    pcbdata = {
        "edges_bbox": {}, "edges": [], "footprints": [],
        "drawings": {"silkscreen": {"F": [], "B": []}, "fabrication": {"F": [], "B": []}},
        "metadata": metadata if metadata is not None else board_metadata(text),
        "nets": sorted(set(pin_nets.values())), "tracks": outer_tracks(paths, back_layer),
        "zones": {"F": [], "B": []},
    }
    components = []
    for part in parts:
        decal = decals[part["decal"]]
        side = part["layer"]
        pads = [make_pad(part, pin, location, decal["stacks"], pin_nets, v10=v10)
                for pin, location in decal["terminals"].items()]
        footprint = {"ref": part["ref"], "center": point_mm([part["x"], part["y"]]),
                     "bbox": bounds(pads), "pads": pads, "drawings": [], "layer": side}

        def transform(point):
            return raw_position(part, point)

        for piece in decal["pieces"]:
            drawings = piece_drawings(piece, transform)
            if piece["level"] == (26 if v10 else 126):
                pcbdata["drawings"]["silkscreen"][side].extend(drawings)
            elif piece["level"] == (19 if v10 else 119):
                pcbdata["drawings"]["fabrication"][side].extend(drawings)
            elif piece["level"] in {1, back_layer} and piece["kind"] == "COPCLS":
                footprint["drawings"].extend({"layer": side, "drawing": drawing} for drawing in drawings)
        for header, _, field in part["label_data"]:
            if field == "Ref.Des.":
                drawing = text_drawing(header, part["ref"], transform, font_parser, True)
                if drawing:
                    pcbdata["drawings"]["silkscreen"][side].append(drawing)
        value = attributes.get(part["ref"], {}).get("Value", "")
        components.append({"ref": part["ref"], "val": value, "footprint": part["decal"],
                           "layer": side, "attr": "Normal", "extra_fields": {
                               "Part Type": part["part_type"],
                               "Value source": "PADS Value" if value else f"Unavailable ({part['ref']})",
                           }})
        pcbdata["footprints"].append(footprint)
    global_drawings(text, pcbdata, font_parser, omitted_text)
    edge_points = [drawing[key] for drawing in pcbdata["edges"] for key in ("start", "end")]
    pcbdata["edges_bbox"] = {
        "minx": min(point[0] for point in edge_points), "miny": min(point[1] for point in edge_points),
        "maxx": max(point[0] for point in edge_points), "maxy": max(point[1] for point in edge_points),
    }
    return {"spec_version": 1, "pcbdata": pcbdata, "components": components}


def html_output_directory(source, output, requested):
    if requested is not None:
        return requested.resolve()
    for directory in source.resolve().parents:
        if directory.name.startswith("numaker-"):
            from rebuild_board import load_profiles

            site_directory = next((profile["siteDirectory"] for profile in load_profiles().values()
                                   if profile["deployment"] == directory.name), directory.name)
            return Path(__file__).resolve().parent.parent / "gh-pages" / site_directory
    return output.parent


def main():
    parser = argparse.ArgumentParser(description="Convert this PADS ASCII board to iBOM JSON")
    parser.add_argument("source", type=Path)
    parser.add_argument("--inspect", action="store_true")
    parser.add_argument("--bom", type=Path, help="Import a matching XLS or XLSX BOM")
    parser.add_argument("--ibom-root", type=Path,
                        default=Path(os.environ.get("LOCALAPPDATA", ".")) / "NuMakerBoards/InteractiveHtmlBom")
    parser.add_argument("--output", type=Path)
    parser.add_argument("--html-dir", type=Path, help="Override the default gh-pages board HTML directory")
    parser.add_argument("--title", help="Explicit board title for shared/multi-variant source files")
    parser.add_argument("--revision", help="Explicit board revision; requires --title")
    args = parser.parse_args()
    if bool(args.title) != bool(args.revision):
        parser.error("--title and --revision must be supplied together")
    text, parts, decals = inventory(args.source)
    pin_nets, endpoints, paths = route_data(text)
    checked = validate_positions(parts, decals, endpoints)
    report = {
        "components": len(parts), "sides": dict(Counter(part["layer"] for part in parts)),
        "decals": len(decals), "used_decals": len({part["decal"] for part in parts}),
        "validated_route_endpoints": checked, "connected_pins": len(pin_nets),
        "nets": len(set(pin_nets.values())), "routed_paths": len(paths),
        "pad_shapes": sorted({row[2] for decal in decals.values()
                              for rows in decal["stacks"].values() for row in rows}),
        "piece_types": sorted({piece["kind"] for decal in decals.values()
                               for piece in decal["pieces"]}),
    }
    if CAM_OMISSION in text:
        report["omitted_cam_configuration"] = "Undecodable non-geometric CAM output configuration ignored in memory; original source bytes retained."
    if args.inspect:
        print(json.dumps(report, indent=2))
        return
    os.environ["INTERACTIVE_HTML_BOM_CLI_MODE"] = "1"
    sys.path.insert(0, str(args.ibom_root.resolve()))
    font_parser_type = importlib.import_module("InteractiveHtmlBom.core.fontparser").FontParser
    generic_parser_type = importlib.import_module("InteractiveHtmlBom.ecad.genericjson").GenericJsonParser
    version = importlib.import_module("InteractiveHtmlBom.version").version

    omitted_text = []
    metadata = {"title": args.title, "revision": args.revision, "company": "Nuvoton", "date": ""} if args.title else None
    board = convert(text, parts, decals, pin_nets, paths, font_parser_type(), omitted_text, metadata=metadata)
    if args.bom:
        non_component_items = []
        report["bom"] = apply_bom(board, parts, read_bom(args.bom, non_component_items), args.bom)
        report["bom"]["non_component_items"] = non_component_items
    output = args.output or args.source.parent / "bom" / (args.source.stem + ".ibom.json")
    output = output.resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(board, separators=(",", ":")), encoding="utf-8")
    generic_parser_type(str(output), None, None).get_generic_json_pcb()
    report.update({
        "source": args.source.name, "generator": f"InteractiveHtmlBom {version}",
        "units": "mm", "basic_units_per_mm": UNITS_PER_MM,
        "board_bbox_mm": board["pcbdata"]["edges_bbox"],
        "pads": sum(len(footprint["pads"]) for footprint in board["pcbdata"]["footprints"]),
        "components_with_value": [component["ref"] for component in board["components"] if component["val"]],
        "missing_values": [component["ref"] for component in board["components"] if not component["val"]],
        "omitted_silkscreen_text": omitted_text,
        "limitations": [f"Values are imported from the supplied {args.bom.suffix[1:].upper()} BOM after reference and footprint checks; OrCAD DSN is not parsed."
                if args.bom else "Only explicit PADS PART Value attributes are used; OrCAD DSN is not parsed.",
                        "Unknown values stay blank and are not grouped with other components.",
                        "Internal copper, copper pours, vias and dimension annotations are omitted.",
                        "Curved outlines are tessellated; text uses the iBOM stroke font."],
    })
    if args.bom:
        report["limitations"].append("NC/DNP/DNI BOM designations are marked Not fitted and remain in the table.")
    (output.parent / "conversion-report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    environment = dict(os.environ, INTERACTIVE_HTML_BOM_NO_DISPLAY="1")
    fields = "Value,Footprint,Population" if args.bom else "Value,Footprint,Value source"
    html_dir = html_output_directory(args.source, output, args.html_dir)
    subprocess.run([
        sys.executable, str(args.ibom_root / "InteractiveHtmlBom/generate_interactive_bom.py"), str(output),
        "--no-browser", "--dest-dir", str(html_dir), "--name-format", "bom", "--include-tracks", "--include-nets",
        "--highlight-pin1", "all", "--show-fields", fields,
        "--group-fields", fields, "--extra-data-file", str(output),
    ], check=True, env=environment)
    summary = {key: value for key, value in report.items() if key not in {"missing_values", "components_with_value"}}
    summary["components_with_value"] = len(report["components_with_value"])
    print(json.dumps(summary, indent=2))
    print(f"HTML: {html_dir / 'bom.html'}")


if __name__ == "__main__":
    main()