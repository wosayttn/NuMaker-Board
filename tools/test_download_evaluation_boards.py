import io
import json
import tempfile
import unittest
import zipfile
from contextlib import redirect_stdout
from pathlib import Path
from unittest.mock import patch

from download_evaluation_boards import GENERAL_URL, BoardPage, archive_kind, board_records, extract_board_schematics, inspect_archive, inspect_pdf, main, rar_regular_members, render_catalog_html, render_official_catalog_html, resource_source_links, resource_state, safe_download_name, safe_member, save_catalog, secure_url, sha256_file


class DownloadEvaluationBoardTests(unittest.TestCase):
    @staticmethod
    def pdf_bytes(text):
        import pymupdf

        with pymupdf.open() as document:
            document.new_page().insert_text((40, 40), text)
            return document.tobytes()

    def test_schematic_pdf_is_not_pcb_plot_or_manual(self):
        circuit = "Title Sheet Date Rev\nGND VDD33 R1 R2 C1 C2 U1"
        self.assertEqual(inspect_pdf(self.pdf_bytes(circuit), "board.pdf")["classification"], "schematic")
        alternate = "Document Number Sheet Date Rev\nGND VDD33 R1 R2 C1 C2 U1"
        self.assertEqual(inspect_pdf(self.pdf_bytes(alternate), "board.pdf")["classification"], "schematic")
        self.assertEqual(inspect_pdf(self.pdf_bytes("CAM350 PCB plot\n" + circuit), "Schematic.pdf")["classification"], "pcb-plot")
        self.assertEqual(inspect_pdf(self.pdf_bytes("User Manual\n" + circuit), "Schematic.pdf")["classification"], "document")
        self.assertEqual(inspect_pdf(self.pdf_bytes(circuit), "Revision History.pdf")["classification"], "document")

    def test_visual_pdf_review_requires_exact_content_hash(self):
        import hashlib

        content = self.pdf_bytes("Unmapped CAD text")
        review = {"classification": "schematic", "pages": [1], "evidence": "Verified circuit page image"}
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "board.zip"
            with zipfile.ZipFile(path, "w") as archive:
                archive.writestr("board.pdf", content)
            unmatched = inspect_archive(path, collect_pdfs=True, pdf_reviews={"0" * 64: review})
            self.assertEqual(unmatched["pdfFiles"][0]["classification"], "unresolved")
            matched = inspect_archive(path, collect_pdfs=True, pdf_reviews={hashlib.sha256(content).hexdigest(): review})
            self.assertEqual(matched["pdfFiles"][0]["classification"], "schematic")
            self.assertEqual(matched["pdfFiles"][0]["method"], "visual-review")

    def test_retain_nested_schematics_and_same_name_without_overwrite(self):
        first = self.pdf_bytes("Title Sheet Date Rev\nGND VDD33 R1 R2 C1 C2 U1")
        second = self.pdf_bytes("Title Sheet Date Rev\nGND VDD33 R1 R2 C1 C2 U1\nSecond revision")
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory)
            nested = io.BytesIO()
            with zipfile.ZipFile(nested, "w") as archive:
                archive.writestr("Schematic/board.pdf", second)
            source = output / "board.zip"
            with zipfile.ZipFile(source, "w") as archive:
                archive.writestr("Schematic/board.pdf", first)
                archive.writestr("daughter.zip", nested.getvalue())
            item = {"kind": "hardware", "status": "downloaded", "path": "board.zip", "bytes": source.stat().st_size, "sha256": sha256_file(source), "url": GENERAL_URL, "verification": inspect_archive(source)}
            board = {"directory": "NK-TEST", "downloads": [item]}
            records = extract_board_schematics(board, output)
            self.assertEqual(len(records), 2)
            self.assertEqual(len({record["path"] for record in records}), 2)
            self.assertEqual({(output / record["path"]).read_bytes() for record in records}, {first, second})
            self.assertEqual({record["filename"] for record in records}, {"board.pdf"})
            self.assertEqual(board["schematicStatus"]["status"], "downloaded")

    def test_board_rows_and_unlinked_download(self):
        page = BoardPage()
        page.feed('<table><tr><th>Part No.</th><th>Ordering No.</th><th>Download</th><th>Devices</th><th>Picture</th></tr>'
                  '<tr><td><p>NuMaker-Test</p><p><a href="/board/test">Quick start</a></p></td><td>NK-TEST</td>'
                  '<td><a href="/resource-download.jsp?tp_GUID=manual&amp;tab=1">User Manual</a><br>Schematic, PCB &amp; Gerber File</td>'
                  '<td>TEST123</td><td></td></tr></table>')
        boards = board_records(page, {"url": "https://www.nuvoton.com/example/"})
        self.assertEqual(len(boards), 1)
        self.assertEqual(boards[0]["name"], "NuMaker-Test")
        self.assertEqual(boards[0]["missingDownloads"], ["hardware"])
        self.assertEqual(boards[0]["downloads"][0]["url"], "https://www.nuvoton.com/resource-download.jsp?tp_GUID=manual&tab=1")

    def test_archive_paths(self):
        for name in ("../file", "/file", "C:/file", "dir/../../file", "..\\file"):
            with self.subTest(name=name), self.assertRaises(ValueError):
                safe_member(name)
        safe_member("Gerber/SolderMask-TOP.pho")

    def test_preserve_official_filename_with_spaces(self):
        filename = "NK-N9H30 V2.11_Gerber.zip"
        self.assertEqual(safe_download_name(filename), filename)
        for name in ("../file.zip", "C:\\file.zip", "file.zip.", "file.zip "):
            with self.subTest(name=name), self.assertRaises(ValueError):
                safe_download_name(name)

    def test_legacy_urls_use_https_without_private_network_access(self):
        self.assertEqual(secure_url("http://www.nuvoton.com/resource-files/User Manual.pdf"), "https://www.nuvoton.com/resource-files/User%20Manual.pdf")
        with self.assertRaises(ValueError):
            secure_url("http://192.168.16.62:8080/resource-files/User Manual.pdf")

    def test_rar_directories_without_trailing_slashes(self):
        names = ["Gerber", "Gerber/top.pho"]
        details = ["drwxr-xr-x directory", "-rw-r--r-- file"]
        self.assertEqual(rar_regular_members(names, details), ["Gerber/top.pho"])
        with self.assertRaises(ValueError):
            rar_regular_members(["link"], ["lrwxr-xr-x link"])

    def test_7z_signature_not_filename(self):
        self.assertEqual(archive_kind(b"7z\xbc\xaf\x27\x1c\x00\x04"), "7z")
        self.assertIsNone(archive_kind(b"Not an archive"))

    def test_nested_archive_and_actual_gerber(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            nested = root / "nested.zip"
            with zipfile.ZipFile(nested, "w") as archive:
                archive.writestr("Gerber/top.pho", b"%FSLAX24Y24*%\n%MOMM*%\nM02*\n")
                archive.writestr("fake.gbr", b"Not Gerber")
            outer = root / "outer.zip"
            with zipfile.ZipFile(outer, "w") as archive:
                archive.write(nested, "board-Gerber.zip")
            result = inspect_archive(outer)
            self.assertEqual(result["zipArchives"], 2)
            self.assertEqual(result["members"], 3)
            self.assertEqual(len(result["gerberFiles"]), 1)
            self.assertEqual(result["gerberFiles"][0]["member"], "board-Gerber.zip!Gerber/top.pho")

    def test_reject_unsafe_zip_without_extraction(self):
        with tempfile.TemporaryDirectory() as directory:
            archive_path = Path(directory) / "unsafe.zip"
            with zipfile.ZipFile(archive_path, "w") as archive:
                archive.writestr("../outside.pho", b"%MOMM*%")
            with self.assertRaises(ValueError):
                inspect_archive(archive_path)
            self.assertFalse((Path(directory).parent / "outside.pho").exists())

    def test_do_not_certify_bsp_as_gerber(self):
        item = {"kind": "hardware", "status": "downloaded", "filename": "BSP.zip", "path": "NK-TEST/hardware/BSP.zip", "verification": {"gerberFiles": []}}
        board = {"name": "Test", "orderingNumber": "NK-TEST", "directory": "NK-TEST", "sourcePage": "https://www.nuvoton.com/", "missingDownloads": ["manual"], "downloads": [item]}
        catalog = {"retrievedOn": "2026-11-13", "categories": [{"id": "test", "label": "Test", "url": "https://www.nuvoton.com/", "boards": [board]}]}
        with tempfile.TemporaryDirectory() as directory:
            save_catalog(catalog, Path(directory))
            retained = json.loads((Path(directory) / "evaluation-board-manifest.json").read_text(encoding="utf-8"))
            self.assertIn("without verified Gerber", retained["categories"][0]["boards"][0]["downloads"][0]["sourceIssue"])
            self.assertIn("SOURCE MISMATCH", (Path(directory) / "evaluation-boards.md").read_text(encoding="utf-8"))
            self.assertIn('data-issues="bsp missing no-gerber schematic-missing"', (Path(directory) / "evaluation-boards.html").read_text(encoding="utf-8"))

    def test_refresh_preserves_verified_repairs_and_failed_links(self):
        private_url = "http://192.168.16.62:8080/resource-files/Test.pdf"
        public_url = "https://www.nuvoton.com/export/resource-files/Test.pdf"
        hardware_url = "https://www.nuvoton.com/resource-download.jsp?tp_GUID=hardware"
        page_url = GENERAL_URL + "8051-evaluation-board/"
        general = BoardPage()
        general.feed('<a href="' + page_url + '">NuMicro 8051 Evaluation Board</a>')
        page = BoardPage()
        page.feed('<table><tr><td><p>Test</p></td><td>NK-TEST</td><td><a href="' + private_url + '">User Manual</a>'
                  '<a href="' + hardware_url + '">PCB Gerber</a></td><td>TEST</td><td></td></tr></table>')
        board = board_records(page, {"url": page_url})[0]
        board["downloads"][0].update({"url": public_url, "originalUrl": private_url, "sourceRepair": "Verified exact public filename", "status": "downloaded", "path": "NK-TEST/manual/Test.pdf", "filename": "Test.pdf", "verification": {"format": "pdf"}})
        board["downloads"][1].update({"status": "error", "error": "Official resource not found"})
        catalog = {"categories": [{"id": "8051-evaluation-board", "label": "NuMicro 8051 Evaluation Board", "url": page_url, "boards": [board]}]}
        with tempfile.TemporaryDirectory() as directory:
            manifest = Path(directory) / "evaluation-board-manifest.json"
            manifest.write_text(json.dumps(catalog), encoding="utf-8")
            with patch("sys.argv", ["download_evaluation_boards.py", "--output", directory, "--catalog-only"]), patch("download_evaluation_boards.fetch_page", side_effect=[general, page]), redirect_stdout(io.StringIO()):
                main()
            refreshed = json.loads(manifest.read_text(encoding="utf-8"))["categories"][0]["boards"][0]["downloads"]
            self.assertEqual(refreshed[0]["url"], public_url)
            self.assertEqual(refreshed[0]["originalUrl"], private_url)
            self.assertEqual(refreshed[0]["sourceRepair"], "Verified exact public filename")
            self.assertEqual(refreshed[1]["error"], "Official resource not found")

    def test_html_resource_issue_categories(self):
        cases = [
            ([], "missing"),
            ([{"kind": "hardware", "status": "error", "error": "HTML returned"}], "broken"),
            ([{"kind": "hardware", "status": "downloaded", "filename": "BSP.zip", "verification": {"gerberFiles": []}}], "bsp"),
            ([{"kind": "hardware", "status": "error", "invalidResolvedUrl": "https://www.nuvoton.com/manual.pdf"}], "pdf"),
            ([{"kind": "hardware", "status": "downloaded", "verification": {"gerberFiles": [{"member": "top.pho"}]}}], "ready"),
        ]
        for downloads, expected in cases:
            with self.subTest(expected=expected):
                self.assertEqual(resource_state({"downloads": downloads}, "hardware")["code"], expected)

    def test_html_escapes_records_and_is_self_contained(self):
        board = {"name": '<img src=x onerror="alert(1)">', "orderingNumber": "NK-TEST", "directory": "NK-TEST", "sourcePage": GENERAL_URL,
                 "missingDownloads": [], "downloads": [{"kind": "manual", "status": "error", "error": "<script>alert(2)</script>"}]}
        catalog = {"retrievedOn": "2026-11-13", "categories": [{"id": "m0", "label": "NuMicro M0 Evaluation Board", "url": GENERAL_URL, "boards": [board]}],
                   "summary": {"uniqueBoards": 1, "boardRows": 1, "manualFiles": 0, "gerberPackages": 0, "unavailableBoards": 1}}
        with tempfile.TemporaryDirectory() as directory:
            html = render_catalog_html(catalog, Path(directory)).read_text(encoding="utf-8")
            self.assertIn('lang="zh-Hant"', html)
            self.assertIn('data-issues="broken missing schematic-missing"', html)
            self.assertIn("&lt;script&gt;alert(2)&lt;/script&gt;", html)
            self.assertNotIn('<img src=x', html)
            self.assertNotIn("<script src=", html)
            self.assertNotIn("@@ROWS@@", html)
            self.assertIn("Lucide", html)

    def test_schematic_is_required_for_complete_resource_state(self):
        board = {"downloads": [], "schematics": [], "schematicStatus": {"status": "not-in-package", "reason": "No schematic PDF"}}
        self.assertEqual(resource_state(board, "schematic")["code"], "schematic-missing")
        board["schematics"] = [{"kind": "schematic", "status": "downloaded", "verification": {"classification": "schematic"}}]
        self.assertEqual(resource_state(board, "schematic")["code"], "ready")

    def test_visible_original_resource_links_and_repairs(self):
        original = "https://www.nuvoton.com/resource-download.jsp?tp_GUID=manual&tab=1"
        repaired = "https://www.nuvoton.com/export/resource-files/manual.pdf"
        manual = {"kind": "manual", "originalUrl": original, "url": repaired}
        board = {"downloads": [manual]}
        html = resource_source_links(board, "manual", [manual])
        self.assertIn('href="https://www.nuvoton.com/resource-download.jsp?tp_GUID=manual&amp;tab=1"', html)
        self.assertIn('href="' + repaired + '"', html)
        self.assertIn('target="_blank" rel="noopener noreferrer"', html)
        self.assertNotIn("<details>", html)
        private = {"kind": "manual", "originalUrl": "http://192.168.16.62:8080/manual.pdf", "url": repaired}
        private_html = resource_source_links({"downloads": [private]}, "manual", [private])
        self.assertNotIn('href="http://192.168.16.62', private_html)
        self.assertIn("http://192.168.16.62:8080/manual.pdf", private_html)

    def test_schematic_original_link_uses_source_archive(self):
        url = "https://www.nuvoton.com/resource-download.jsp?tp_GUID=hardware"
        hardware = {"kind": "hardware", "path": "board/hardware/board.zip", "url": url, "status": "error"}
        pdf = {"kind": "schematic", "sourceArchive": hardware["path"], "url": url}
        board = {"downloads": [hardware]}
        html = resource_source_links(board, "schematic", [pdf, pdf])
        self.assertEqual(html.count('href="' + url + '"'), 1)
        self.assertIn("\u539f\u59cb\u5957\u4ef6\u9023\u7d50", html)
        self.assertIn('href="' + url + '"', resource_source_links(board, "schematic", []))

    def test_official_html_contains_original_downloads_not_local_or_audit_data(self):
        original = "https://www.nuvoton.com/resource-download.jsp?tp_GUID=manual&tab=1"
        repaired = "https://www.nuvoton.com/export/resource-files/repaired.pdf"
        hardware = "https://www.nuvoton.com/resource-download.jsp?tp_GUID=hardware"
        board = {"name": "NuMaker-Test", "orderingNumber": "NK-TEST", "directory": "NK-TEST", "downloads": [
            {"kind": "manual", "originalUrl": original, "url": repaired, "path": "NK-TEST/manual/local.pdf", "error": "PRIVATE AUDIT REASON"},
            {"kind": "hardware", "url": hardware, "path": "NK-TEST/hardware/local.zip", "status": "error"}],
            "schematics": [{"kind": "schematic", "path": "NK-TEST/schematic/local.pdf"}]}
        catalog = {"retrievedOn": "2026-11-13", "categories": [{"id": "m0", "label": "NuMicro M0 Evaluation Board", "boards": [board]}]}
        with tempfile.TemporaryDirectory() as directory:
            html = render_official_catalog_html(catalog, Path(directory)).read_text(encoding="utf-8")
            self.assertIn('href="https://www.nuvoton.com/resource-download.jsp?tp_GUID=manual&amp;tab=1"', html)
            self.assertEqual(html.count('href="' + hardware + '"'), 2)
            self.assertNotIn(repaired, html)
            self.assertNotIn("NK-TEST/manual/", html)
            self.assertNotIn("NK-TEST/hardware/", html)
            self.assertNotIn("NK-TEST/schematic/", html)
            self.assertNotIn("PRIVATE AUDIT REASON", html)
            self.assertNotIn("<details", html)
            self.assertNotIn('id="status"', html)
            self.assertNotIn('href="evaluation-', html)
            self.assertNotIn("@@ROWS@@", html)

    def test_official_html_does_not_emit_private_original_or_corrected_link(self):
        board = {"name": "Test", "orderingNumber": "NK-TEST", "directory": "NK-TEST", "downloads": [{"kind": "manual", "originalUrl": "http://192.168.16.62:8080/manual.pdf", "url": "https://www.nuvoton.com/repaired.pdf"}]}
        catalog = {"retrievedOn": "2026-11-13", "categories": [{"id": "m0", "label": "NuMicro M0 Evaluation Board", "boards": [board]}]}
        with tempfile.TemporaryDirectory() as directory:
            html = render_official_catalog_html(catalog, Path(directory)).read_text(encoding="utf-8")
            self.assertNotIn("192.168.16.62", html)
            self.assertNotIn("repaired.pdf", html)


if __name__ == "__main__":
    unittest.main()