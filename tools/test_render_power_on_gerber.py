import contextlib
import hashlib
import importlib.util
import io
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from PIL import Image, ImageOps
import render_power_on_gerber as renderer


class ProfileRendererTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.addCleanup(self.temporary.cleanup)
        self.board_dir = Path(self.temporary.name).resolve()
        (self.board_dir / "tools").mkdir()
        (self.board_dir / "build-data").mkdir()
        (self.board_dir / "build-data/selected.json").write_text("{}", encoding="utf-8")
        (self.board_dir / "build-data/decoy.ibom.json").write_text("{}", encoding="utf-8")
        (self.board_dir / "source/Gerber").mkdir(parents=True)
        self.assets = self.board_dir / "assets"
        self.assets.mkdir()

    def profile(self, **changes):
        settings = {"mode": "gerber", "gerberDir": "source/Gerber",
                    "outputDir": "assets", "camOffsetMm": 17.5}
        settings.update(changes)
        profile = {"boardJson": "build-data/selected.json", "rendering": settings}
        (self.board_dir / "tools/profile.js").write_text(
            "module.exports = " + json.dumps(profile) + ";", encoding="utf-8")

    def test_explicit_paths_and_inspection(self):
        self.profile()
        with patch.object(renderer, "render_board", return_value={"status": "ok"}) as render:
            self.assertEqual(renderer.render_profile(self.board_dir, inspect_only=True), {"status": "ok"})
        render.assert_called_once_with(
            self.board_dir / "build-data/selected.json", self.board_dir / "source/Gerber", self.assets,
            dimensions=None, cam_offset=17.5, inspect_only=True,
        )

    def test_optional_dimensions(self):
        self.profile(dimensions=[800, 600])
        with patch.object(renderer, "render_board") as render:
            renderer.render_profile(self.board_dir)
        self.assertEqual(render.call_args.kwargs["dimensions"], (800, 600))
        self.assertFalse(render.call_args.kwargs["inspect_only"])

    def test_optional_board_rotation(self):
        self.profile(rotation=90)
        with patch.object(renderer, "render_board") as render:
            renderer.render_profile(self.board_dir, inspect_only=True)
        self.assertEqual(render.call_args.kwargs["rotation"], 90)

    def test_rotation_preserves_pixels_projection_and_scale(self):
        image = Image.new("RGB", (7, 11), "white")
        image.putpixel((1, 2), (10, 30, 70))
        for side in ("F", "B"):
            matrix = {"a": 3 if side == "F" else -3, "b": 0, "c": 0, "d": 3, "e": 2, "f": 4}
            for rotation in (0, 90, 180, 270):
                rotated, projected = renderer.rotate_board_side(image, matrix, rotation)
                expected_image = image
                for quarter in range(rotation // 90):
                    expected_image = expected_image.transpose(Image.Transpose.ROTATE_270)
                self.assertEqual(rotated.size, expected_image.size)
                self.assertEqual(rotated.tobytes(), expected_image.tobytes())
                for board_x, board_y in ((0, 0), (1, -2), (-3, 5)):
                    xpos = matrix["a"] * board_x + matrix["c"] * board_y + matrix["e"]
                    ypos = matrix["b"] * board_x + matrix["d"] * board_y + matrix["f"]
                    width, height = image.size
                    for quarter in range(rotation // 90):
                        xpos, ypos = height - ypos, xpos
                        width, height = height, width
                    self.assertEqual(projected["a"] * board_x + projected["c"] * board_y + projected["e"], xpos)
                    self.assertEqual(projected["b"] * board_x + projected["d"] * board_y + projected["f"], ypos)
                self.assertEqual(projected["a"] ** 2 + projected["b"] ** 2, 9)
                self.assertEqual(projected["c"] ** 2 + projected["d"] ** 2, 9)
        with self.assertRaises(ValueError):
            renderer.rotate_board_side(image, matrix, 45)

    def test_explicit_all_pad_sampling(self):
        self.profile(alignmentSampling="all-pads")
        with patch.object(renderer, "render_board") as render:
            renderer.render_profile(self.board_dir, inspect_only=True)
        self.assertEqual(render.call_args.kwargs["sampling"], "all-pads")

    def test_all_pad_sampling_uses_actual_through_hole_positions(self):
        board = {"pcbdata": {"footprints": [{"ref": "CON1", "pads": [
            {"type": "smd", "layers": ["B"], "pos": [2, -2]},
            {"type": "th", "layers": ["F", "B"], "pos": [8, -8]},
        ]}]}}
        layer = Image.new("RGBA", (100, 100), (0, 0, 0, 0))
        layer.putpixel((20, 80), (255, 255, 255, 255))
        layer.putpixel((80, 20), (255, 255, 255, 255))
        bounds = {"minx": 0, "maxx": 10, "miny": 0, "maxy": 10}
        standard = renderer.alignment(board, "B", layer, bounds, 0)
        complete = renderer.alignment(board, "B", layer, bounds, 0, pad_types=("smd", "th"))
        self.assertEqual(standard["samples"], 1)
        self.assertEqual(complete["samples"], 2)
        self.assertEqual(complete["matched"], 2)

    def test_explicit_original_layer_names(self):
        board = {"pcbdata": {"footprints": [{"ref": "R1", "pads": [
            {"type": "smd", "layers": ["F"], "pos": [2, -2]},
        ]}]}}
        layer = Image.new("RGBA", (100, 100), (0, 0, 0, 0))
        layer.putpixel((20, 80), (255, 255, 255, 255))
        bounds = {"minx": 20, "maxx": 30, "miny": 30, "maxy": 40}
        self.assertEqual(renderer.alignment(board, "F", layer, bounds, [20, 30])["matched"], 1)
        self.assertEqual(renderer.alignment(board, "F", layer, bounds, [20.5, 30])["matched"], 0)
        self.assertEqual(renderer.alignment(board, "F", layer, bounds, [20, 30.5])["matched"], 0)
        for offset in ([1], [1, 2, 3], [1, float("nan")]):
            with self.assertRaises(ValueError):
                renderer.cam_offset_pair(offset)
        layers = {"F": {"mask": "sm001021.pho", "silk": "sst001026.pho"},
                  "B": {"mask": "sm002028.pho", "silk": "ssb002029.pho"}}
        self.profile(layers=layers)
        with patch.object(renderer, "render_board") as render:
            renderer.render_profile(self.board_dir, inspect_only=True)
        self.assertEqual(render.call_args.kwargs["layers"], layers)

    def test_rejects_layer_path_escape(self):
        with self.assertRaisesRegex(ValueError, "inside the Gerber"):
            renderer.render_layer(self.board_dir, "../outside.pho")

    def retained(self):
        self.profile(mode="retained")
        projection = {"canvasSize": 32, "matrices": {
            side: {"a": 1, "b": 0, "c": 0, "d": 1, "e": 0, "f": 0} for side in ("F", "B")}}
        (self.assets / "projection.json").write_text(json.dumps(projection), encoding="utf-8")
        for filename in ("board-front.png", "board-back.png"):
            Image.new("RGB", (32, 32), "green").save(self.assets / filename)

    def test_retained_assets_are_read_only(self):
        self.retained()
        before = {file.name: hashlib.sha256(file.read_bytes()).hexdigest() for file in self.assets.iterdir()}
        with patch.object(renderer, "render_board") as render, contextlib.redirect_stdout(io.StringIO()):
            report = renderer.render_profile(self.board_dir)
        render.assert_not_called()
        self.assertEqual(report["renderer"], "retained")
        self.assertEqual(report["image_size"], [32, 32])
        after = {file.name: hashlib.sha256(file.read_bytes()).hexdigest() for file in self.assets.iterdir()}
        self.assertEqual(before, after)

    def test_retained_dimensions_must_match(self):
        self.retained()
        Image.new("RGB", (16, 32)).save(self.assets / "board-back.png")
        with self.assertRaisesRegex(ValueError, "dimensions differ"):
            renderer.render_profile(self.board_dir, inspect_only=True)

    def test_rejects_external_paths(self):
        self.profile(outputDir="../outside")
        with self.assertRaisesRegex(ValueError, "inside the board"):
            renderer.render_profile(self.board_dir)

    def test_rejects_unknown_mode(self):
        self.profile(mode="unknown")
        with self.assertRaisesRegex(ValueError, "Unknown rendering mode"):
            renderer.render_profile(self.board_dir)

    def test_side_composition_preserves_mirror_and_projection(self):
        points = [(0, -10), (10, -10), (10, 0), (0, 0)]
        board = {"pcbdata": {
            "edges_bbox": {"minx": 0, "maxx": 10, "miny": -10, "maxy": 0},
            "edges": [{"type": "segment", "start": point} for point in points],
            "footprints": [{"pads": [{"type": "th", "layers": ["F", "B"], "pos": [2, -4], "drillsize": [1, 1]}]}],
        }}
        layer = Image.new("RGBA", (100, 100), (0, 0, 0, 0))
        bounds = {"minx": 0, "maxx": 10, "miny": 0, "maxy": 10}
        front, front_matrix = renderer.compose_board_side(
            board, "F", layer, bounds, layer, bounds, dimensions=(100, 100), cam_offset=0)
        back, back_matrix = renderer.compose_board_side(
            board, "B", layer, bounds, layer, bounds, dimensions=(100, 100), cam_offset=0)
        self.assertEqual(front.size, (100, 100))
        self.assertEqual(back.tobytes(), ImageOps.mirror(front).tobytes())
        self.assertEqual(back_matrix["a"], -front_matrix["a"])
        self.assertEqual(back_matrix["e"], 100 - front_matrix["e"])
        self.assertEqual(back_matrix["d"], front_matrix["d"])
        shifted_bounds = {"minx": 20, "maxx": 30, "miny": 30, "maxy": 40}
        shifted, shifted_matrix = renderer.compose_board_side(
            board, "F", layer, shifted_bounds, layer, shifted_bounds, dimensions=(100, 100), cam_offset=[20, 30])
        self.assertEqual(shifted.tobytes(), front.tobytes())
        self.assertEqual(shifted_matrix, front_matrix)

    def test_panel_extents_are_clipped_before_resizing(self):
        points = [(0, -10), (10, -10), (10, 0), (0, 0)]
        board = {"pcbdata": {
            "edges_bbox": {"minx": 0, "maxx": 10, "miny": -10, "maxy": 0},
            "edges": [{"type": "segment", "start": point} for point in points],
            "footprints": [],
        }}
        mask = Image.new("RGBA", (30, 30), "white")
        silk = Image.new("RGBA", (30, 30), (0, 0, 0, 0))
        local = {"minx": 0, "maxx": 10, "miny": 0, "maxy": 10}
        panel = {"minx": -1000, "maxx": 1000, "miny": -1000, "maxy": 1000}
        safety_limit = Image.MAX_IMAGE_PIXELS
        for side in ("F", "B"):
            expected, projection = renderer.compose_board_side(
                board, side, mask, local, silk, local, dimensions=(100, 100), cam_offset=0)
            actual, actual_projection = renderer.compose_board_side(
                board, side, mask, panel, silk, panel, dimensions=(100, 100), cam_offset=0)
            self.assertEqual(actual.tobytes(), expected.tobytes())
            self.assertEqual(actual_projection, projection)
        self.assertEqual(Image.MAX_IMAGE_PIXELS, safety_limit)

    def test_standard_renderer_still_rejects_small_samples(self):
        board = {"pcbdata": {"edges_bbox": {"minx": 0, "maxx": 10, "miny": -10, "maxy": 0}}}
        source = self.board_dir / "build-data/selected.json"
        source.write_text(json.dumps(board), encoding="utf-8")
        layer = Image.new("RGBA", (100, 100), "white")
        bounds = {"minx": 0, "maxx": 10, "miny": 0, "maxy": 10}
        with patch.object(renderer, "render_layer", return_value=(layer, bounds, 0)), \
                patch.object(renderer, "alignment", return_value={"samples": 1, "matched": 1, "ratio": 1}):
            for sampling in ("smd", "all-pads"):
                with self.assertRaisesRegex(ValueError, "alignment failed"):
                    renderer.render_board(source, self.board_dir / "source/Gerber", self.assets, sampling=sampling)

    def test_all_pad_sampling_keeps_minimum_ratio_gate(self):
        board = {"pcbdata": {"edges_bbox": {"minx": 0, "maxx": 10, "miny": -10, "maxy": 0}}}
        source = self.board_dir / "build-data/selected.json"
        source.write_text(json.dumps(board), encoding="utf-8")
        layer = Image.new("RGBA", (100, 100), "white")
        bounds = {"minx": 0, "maxx": 10, "miny": 0, "maxy": 10}
        with patch.object(renderer, "render_layer", return_value=(layer, bounds, 0)), \
                patch.object(renderer, "alignment", return_value={"samples": 100, "matched": 96, "ratio": .96}):
            with self.assertRaisesRegex(ValueError, "alignment failed"):
                renderer.render_board(source, self.board_dir / "source/Gerber", self.assets, sampling="all-pads")

    def test_exhaustive_daughterboard_alignment_rejects_wrong_origin(self):
        filename = Path(__file__).resolve().parent.parent / "numaker-x-m55m1d/tools/render_assembly_gerber.py"
        specification = importlib.util.spec_from_file_location("assembly_renderer", filename)
        module = importlib.util.module_from_spec(specification)
        specification.loader.exec_module(module)
        points = [(2, -2), (8, -2), (2, -8), (8, -8)]
        board = {"pcbdata": {"footprints": [{"ref": "CON1", "pads": [
            {"pos": position, "layers": ["F", "B"], "type": "th"} for position in points]}]}}
        layer = Image.new("RGBA", (100, 100), (0, 0, 0, 0))
        for horizontal, vertical in ((20, 20), (20, 80), (80, 20), (80, 80)):
            layer.putpixel((horizontal, vertical), (255, 255, 255, 255))
        bounds = {"minx": 0, "maxx": 10, "miny": 0, "maxy": 10}
        report = module.verify_exhaustive_alignment(board, "F", layer, bounds, 0)
        self.assertEqual(report["matched"], 4)
        self.assertEqual(report["ratio"], 1)
        with self.assertRaisesRegex(ValueError, "Exhaustive daughterboard alignment failed"):
            module.verify_exhaustive_alignment(board, "F", layer, bounds, .5)


if __name__ == "__main__":
    unittest.main()