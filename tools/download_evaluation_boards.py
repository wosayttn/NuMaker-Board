import argparse
import hashlib
import json
import re
import shutil
import stat
import subprocess
import tempfile
import zipfile
from datetime import datetime, timezone
from email.parser import Parser
from html import escape
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath
from urllib.parse import parse_qs, quote, unquote, urljoin, urlsplit, urlunsplit


GENERAL_URL = "https://www.nuvoton.com/tool-and-software/evaluation-board/general/"
OUTPUT = Path(__file__).resolve().parent.parent / "schematics"
MANIFEST = "evaluation-board-manifest.json"
INDEX = "evaluation-boards.md"
HTML_INDEX = "evaluation-boards.html"
OFFICIAL_HTML_INDEX = "evaluation-boards-official.html"
GERBER_SUFFIXES = {".pho", ".gbr", ".ger", ".gtl", ".gbl", ".gts", ".gbs", ".gto", ".gbo", ".gko", ".gm1"}


def normalized(text):
    return " ".join(text.split())


class BoardPage(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.rows = []
        self.row = None
        self.cell = None
        self.link = None

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "tr":
            self.row = []
        elif tag in ("td", "th") and self.row is not None:
            self.cell = {"parts": [], "links": []}
        elif tag == "a":
            self.link = {"href": attributes.get("href", ""), "parts": []}
        elif tag in ("p", "br") and self.cell is not None:
            self.cell["parts"].append("\n")

    def handle_data(self, data):
        if self.cell is not None:
            self.cell["parts"].append(data)
        if self.link is not None:
            self.link["parts"].append(data)

    def handle_endtag(self, tag):
        if tag == "a" and self.link is not None:
            link = {
                "href": self.link["href"],
                "label": normalized("".join(self.link["parts"])),
            }
            self.links.append(link)
            if self.cell is not None:
                self.cell["links"].append(link)
            self.link = None
        elif tag == "p" and self.cell is not None:
            self.cell["parts"].append("\n")
        elif tag in ("td", "th") and self.cell is not None:
            text = "".join(self.cell.pop("parts"))
            self.cell["text"] = normalized(text)
            self.cell["lines"] = [normalized(line) for line in text.splitlines() if normalized(line)]
            self.row.append(self.cell)
            self.cell = None
        elif tag == "tr" and self.row is not None:
            if self.row:
                self.rows.append(self.row)
            self.row = None


def fetch_page(url):
    response = subprocess.run(
        ["curl.exe", "--fail", "--silent", "--show-error", "--location",
         "--proto", "=https", "--proto-redir", "=https", "--max-time", "90", url],
        capture_output=True, check=True,
    )
    page = BoardPage()
    page.feed(response.stdout.decode("utf-8-sig"))
    return page


def architecture_pages(page):
    categories = {}
    for link in page.links:
        url = urljoin(GENERAL_URL, link["href"]).rstrip("/") + "/"
        if url.startswith(GENERAL_URL) and url != GENERAL_URL and "Evaluation Board" in link["label"]:
            slug = urlsplit(url).path.rstrip("/").split("/")[-1]
            categories[slug] = {"id": slug, "label": link["label"], "url": url}
    return list(categories.values())


def board_records(page, category):
    boards = []
    for cells in page.rows:
        if len(cells) < 5 or cells[1]["text"] in ("", "Ordering No."):
            continue
        if not cells[0]["lines"]:
            continue
        downloads = []
        for link in cells[2]["links"]:
            label = link["label"].lower()
            kind = "manual" if "user manual" in label else "hardware" if "gerber" in label else "schematic" if "schematic" in label else None
            if kind and link["href"] and not link["href"].startswith("javascript:"):
                downloads.append({"kind": kind, "label": link["label"], "url": urljoin(category["url"], link["href"])})
        boards.append({
            "name": cells[0]["lines"][0],
            "orderingNumber": cells[1]["text"],
            "directory": safe_name(cells[1]["text"] if cells[1]["text"] != "-" else cells[0]["lines"][0]),
            "listingText": cells[0]["text"],
            "supportedDevices": cells[3]["text"],
            "sourcePage": category["url"],
            "boardLinks": [{"label": link["label"], "url": urljoin(category["url"], link["href"])} for link in cells[0]["links"]],
            "downloads": downloads,
            "missingDownloads": [kind for kind in ("manual", "hardware") if not any(item["kind"] == kind for item in downloads)],
        })
    return boards


def safe_name(name):
    name = re.sub(r"[^A-Za-z0-9._-]", "_", name).strip(".")
    if not name:
        raise ValueError("Empty filename or board identifier.")
    return name


def safe_download_name(name):
    if not name or name in (".", "..") or re.search(r'[<>:"/\\|?*\x00-\x1f]', name) or name.endswith((".", " ")):
        raise ValueError("Unsafe official filename: " + name)
    return name


def secure_url(url):
    parts = urlsplit(url)
    if parts.hostname not in ("www.nuvoton.com", "nuvoton.com") or parts.username or parts.password or parts.port not in (None, 443):
        raise ValueError("Download URL is not a public official Nuvoton URL: " + url)
    return urlunsplit(("https", parts.netloc, quote(parts.path, safe="/%:@+~!$&'()*,-._"), quote(parts.query, safe="=&%:/?+~!$'()*,-._"), ""))


def safe_member(name):
    normalized_name = name.replace("\\", "/")
    path = PurePosixPath(normalized_name)
    if path.is_absolute() or ".." in path.parts or re.match(r"^[A-Za-z]:", normalized_name):
        raise ValueError("Unsafe archive member: " + name)


def sha256_file(path):
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def archive_kind(header):
    if header.startswith((b"PK\x03\x04", b"PK\x05\x06")):
        return "zip"
    if header.startswith(b"Rar!\x1a\x07"):
        return "rar"
    if header.startswith(b"7z\xbc\xaf\x27\x1c"):
        return "7z"
    return None


def rar_regular_members(names, details):
    if len(names) != len(details):
        raise ValueError("Archive name/type listing lengths differ.")
    files = []
    for name, detail in zip(names, details):
        safe_member(name)
        if detail.startswith("-"):
            files.append(name)
        elif not detail.startswith("d"):
            raise ValueError("Archive contains a link or unsupported entry: " + name)
    return files


def inspect_pdf(content, name):
    import pymupdf

    result = {"classification": "unresolved", "method": "pdf-text-inspection"}
    try:
        with pymupdf.open(stream=content, filetype="pdf") as document:
            result["pages"] = len(document)
            result["title"] = document.metadata.get("title", "")
            if document.needs_pass:
                result["reason"] = "PDF requires a password; schematic identity could not be verified."
                return result
            if re.search(r"readme|revision[ _-]history|licen[cs]e|eula|manual", PurePosixPath(name).name, re.IGNORECASE):
                result.update({"classification": "document", "method": "non-schematic-document-name", "reason": "Readme/revision/license/manual PDF, not a standalone circuit schematic."})
                return result
            text = "\n".join(document[index].get_text() for index in range(min(3, len(document))))
    except (RuntimeError, ValueError) as error:
        result["reason"] = "PDF could not be parsed: " + str(error)
        return result
    if re.search(r"\bCAM350\b", text, re.IGNORECASE):
        result.update({"classification": "pcb-plot", "reason": "CAM350 PCB layer plot, not a circuit schematic."})
        return result
    if re.search(r"\b(?:user\s+manual|technical\s+reference\s+manual|datasheet|application\s+note)\b", text[:8000], re.IGNORECASE):
        result.update({"classification": "document", "reason": "Manual/datasheet document, not a standalone circuit schematic."})
        return result
    heading = bool(re.search(r"\bSheet\b", text, re.IGNORECASE) and re.search(r"\b(?:Date|Rev|Revision)\b", text, re.IGNORECASE) and re.search(r"\b(?:Title|Document\s+Number)\b", text, re.IGNORECASE))
    labels = set(re.findall(r"\b(?:GND|AGND|DGND|VSS|VDD\w*|VCC\w*|[RCUD]\d{1,4})\b", text, re.IGNORECASE))
    named_schematic = bool(re.search(r"(?:^|[/!_ -])(?:sch|schematic|schematics|schemaitc)(?:[./_ -]|$)", name, re.IGNORECASE))
    if len(labels) >= 5 and (heading or named_schematic):
        result.update({"classification": "schematic", "method": "circuit-labels-and-title-block" if heading else "circuit-labels-and-schematic-name", "circuitLabels": len(labels), "titleBlock": heading})
    else:
        result["reason"] = "No verifiable schematic title block/circuit labels; retain as an unresolved PDF candidate."
    return result


def inspect_archive(path, prefix="", depth=0, collect_pdfs=False, pdf_sink=None, pdf_reviews=None):
    if depth > 8:
        raise ValueError("Archive nesting exceeds eight levels.")
    with path.open("rb") as stream:
        kind = archive_kind(stream.read(16))
    records = []
    pdf_records = []
    counts = {"zipArchives": 0, "rarArchives": 0, "7zArchives": 0, "members": 0}

    def inspect_member(name, content):
        safe_member(name)
        member_name = prefix + name
        nested_kind = archive_kind(content[:16])
        if nested_kind:
            with tempfile.TemporaryDirectory() as staging:
                nested = Path(staging) / ("nested." + nested_kind)
                nested.write_bytes(content)
                result = inspect_archive(nested, member_name + "!", depth + 1, collect_pdfs, pdf_sink, pdf_reviews)
            records.extend(result["gerberFiles"])
            pdf_records.extend(result["pdfFiles"])
            for key in counts:
                counts[key] += result[key]
        elif PurePosixPath(name).suffix.lower() in GERBER_SUFFIXES:
            if b"%FS" in content[:65536] or b"%MO" in content[:65536]:
                records.append({"member": member_name, "bytes": len(content), "sha256": hashlib.sha256(content).hexdigest()})
        elif collect_pdfs and PurePosixPath(name).suffix.lower() == ".pdf":
            record = {"member": member_name, "bytes": len(content), "sha256": hashlib.sha256(content).hexdigest(), **inspect_pdf(content, member_name)}
            review = (pdf_reviews or {}).get(record["sha256"])
            if review:
                if review.get("classification") not in ("schematic", "document", "pcb-plot") or not review.get("evidence") or not review.get("pages"):
                    raise ValueError("Incomplete exact-hash PDF review: " + member_name)
                record.update({"classification": review["classification"], "method": "visual-review", "reviewedPages": review["pages"], "reviewEvidence": review["evidence"]})
                record.pop("reason", None)
            pdf_records.append(record)
            if pdf_sink is not None and record["classification"] == "schematic":
                pdf_sink(record, content)

    if kind == "zip":
        counts["zipArchives"] = 1
        with zipfile.ZipFile(path) as archive:
            for entry in archive.infolist():
                safe_member(entry.filename)
                if stat.S_ISLNK(entry.external_attr >> 16):
                    raise ValueError("Archive symlink: " + entry.filename)
                if entry.is_dir():
                    continue
                counts["members"] += 1
                inspect_member(entry.filename, archive.read(entry))
    elif kind in ("rar", "7z"):
        counts["rarArchives" if kind == "rar" else "7zArchives"] = 1
        listing = subprocess.run(["tar.exe", "-tf", str(path)], capture_output=True, check=True)
        names = listing.stdout.decode("utf-8").splitlines()
        details = subprocess.run(["tar.exe", "-tvf", str(path)], capture_output=True, check=True).stdout.decode("utf-8").splitlines()
        files = rar_regular_members(names, details)
        if files:
            subprocess.run(["tar.exe", "-xOf", str(path), *files], stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, check=True)
        for name in files:
            counts["members"] += 1
            if PurePosixPath(name).suffix.lower() in GERBER_SUFFIXES | {".zip", ".rar", ".7z"} | ({".pdf"} if collect_pdfs else set()):
                content = subprocess.run(["tar.exe", "-xOf", str(path), name], capture_output=True, check=True).stdout
                inspect_member(name, content)
    else:
        raise ValueError("Hardware download is not a ZIP/RAR/7z archive: " + str(path))
    return {"format": kind, **counts, "gerberFiles": records, "pdfFiles": pdf_records}


def download_file(item, board, output):
    with tempfile.TemporaryDirectory(prefix=".evaluation-download-", dir=output) as staging:
        temporary = Path(staging)
        payload = temporary / "payload"
        headers = temporary / "headers"
        response = subprocess.run(
            ["curl.exe", "--fail", "--silent", "--show-error", "--location",
             "--proto", "=https", "--proto-redir", "=https", "--connect-timeout", "30",
             "--max-time", "240", "--retry", "2", "--dump-header", str(headers),
             "--output", str(payload), "--write-out", "%{json}", secure_url(item["url"])],
            capture_output=True, check=True,
        )
        metadata = json.loads(response.stdout)
        blocks = headers.read_text(encoding="iso-8859-1").strip().split("\n\n")
        message = Parser().parsestr(blocks[-1].partition("\n")[2])
        filename = message.get_filename() or unquote(PurePosixPath(urlsplit(metadata["url_effective"]).path).name)
        safe_download_name(filename)
        with payload.open("rb") as stream:
            header = stream.read(1024)
        if item["kind"] in ("manual", "schematic") and header.startswith(b"%PDF-"):
            verification = {"format": "pdf"}
            if item["kind"] == "schematic":
                verification.update(inspect_pdf(payload.read_bytes(), filename))
                if verification["classification"] != "schematic":
                    raise ValueError("Official schematic link returned a PDF without verified circuit schematic content: " + metadata["url_effective"])
        else:
            if item["kind"] in ("manual", "schematic") or not archive_kind(header):
                raise ValueError("Expected " + ("User Manual PDF" if item["kind"] == "manual" else "Gerber ZIP/RAR/7z") + "; received " + metadata["content_type"] + ": " + metadata["url_effective"])
            verification = inspect_archive(payload)
        destination = output / board["directory"] / item["kind"] / filename
        destination.parent.mkdir(parents=True, exist_ok=True)
        checksum = sha256_file(payload)
        if destination.exists():
            if sha256_file(destination) != checksum:
                raise ValueError("Existing file differs; not overwritten: " + str(destination))
        else:
            payload.rename(destination)
        return {
            "status": "downloaded", "path": destination.relative_to(output).as_posix(),
            "filename": filename, "resolvedUrl": metadata["url_effective"],
            "contentType": metadata["content_type"], "bytes": destination.stat().st_size,
            "sha256": checksum, "verification": verification,
        }


def resource_key(url):
    query = parse_qs(urlsplit(url).query)
    return query.get("tp_GUID", [url])[0]


def verified_path(item, output):
    if item.get("status") != "downloaded":
        return None
    path = (output / item["path"]).resolve()
    if not path.is_relative_to(output.resolve()):
        raise ValueError("Manifest path escapes output directory.")
    if path.is_file() and path.stat().st_size == item["bytes"] and sha256_file(path) == item["sha256"]:
        return path
    return None


def retain_schematic(record, content, board, source, output):
    filename = PurePosixPath(record["member"].replace("\\", "/").split("!")[-1]).name
    safe_download_name(filename)
    safe_member(board["directory"])
    destination = output / board["directory"] / "schematic" / filename
    if destination.exists() and sha256_file(destination) != record["sha256"]:
        destination = destination.parent / record["sha256"][:16] / filename
    destination.parent.mkdir(parents=True, exist_ok=True)
    if destination.exists():
        if sha256_file(destination) != record["sha256"]:
            raise ValueError("Existing schematic differs; not overwritten: " + str(destination))
    else:
        with destination.open("xb") as stream:
            stream.write(content)
    if sha256_file(destination) != record["sha256"]:
        raise ValueError("Schematic source/copy hash mismatch: " + str(destination))
    return {
        "kind": "schematic", "status": "downloaded", "path": destination.relative_to(output).as_posix(),
        "filename": filename, "bytes": record["bytes"], "sha256": record["sha256"],
        "sourceArchive": source["path"], "sourceArchiveSha256": source["sha256"],
        "member": record["member"], "url": source["url"],
        "verification": {"format": "pdf", **{key: value for key, value in record.items() if key not in ("member", "bytes", "sha256")}},
    }


def extract_board_schematics(board, output, cache=None, pdf_reviews=None):
    cache = {} if cache is None else cache
    retained = []
    checked = []
    candidates = []
    for source in board["downloads"]:
        if source["kind"] != "hardware" or source.get("status") != "downloaded":
            continue
        path = verified_path(source, output)
        if path is None:
            raise ValueError("Hardware source hash changed: " + source["path"])
        records = []
        if source["sha256"] in cache:
            result, previous_records = cache[source["sha256"]]
            for previous in previous_records:
                content_path = verified_path(previous, output)
                if content_path is None:
                    raise ValueError("Cached schematic changed: " + previous["path"])
                record = {"member": previous["member"], "bytes": previous["bytes"], "sha256": previous["sha256"], **previous["verification"]}
                records.append(retain_schematic(record, content_path.read_bytes(), board, source, output))
        else:
            result = inspect_archive(path, collect_pdfs=True, pdf_sink=lambda record, content: records.append(retain_schematic(record, content, board, source, output)), pdf_reviews=pdf_reviews)
            if result["gerberFiles"] != source["verification"]["gerberFiles"]:
                raise ValueError("Gerber inventory changed while extracting PDFs: " + source["path"])
            cache[source["sha256"]] = (result, records)
        source["verification"] = result
        checked.append({"path": source["path"], "sha256": source["sha256"], "pdfFiles": len(result["pdfFiles"])})
        candidates.extend({"sourceArchive": source["path"], **record} for record in result["pdfFiles"] if record["classification"] == "unresolved")
        retained.extend(records)
    board["schematics"] = list({(record["path"], record["member"]): record for record in retained}.values())
    direct = [item for item in board["downloads"] if item["kind"] == "schematic" and item.get("status") == "downloaded"]
    if retained or direct:
        status, reason = "downloaded", "Circuit schematic PDFs retained from verified official sources."
    elif candidates:
        status, reason = "unresolved", "PDF candidates exist, but their circuit schematic content needs manual review."
    elif not checked:
        status, reason = "source-unavailable", "No available verified official hardware archive or schematic PDF link."
    else:
        status, reason = "not-in-package", "No circuit schematic PDF identified in the official hardware package."
    board["schematicStatus"] = {"status": status, "reason": reason, "checkedArchives": checked, "candidates": candidates}
    return board["schematics"]


def resource_state(board, kind):
    if kind == "schematic":
        entries = board.get("schematics", []) + [item for item in board["downloads"] if item["kind"] == "schematic"]
        if any(item.get("status") == "downloaded" and item.get("verification", {}).get("classification") == "schematic" for item in entries):
            return {"code": "ready", "label": "\u5df2\u53d6\u5f97", "reason": "", "entries": entries}
        status = board.get("schematicStatus", {}).get("status", "pending")
        reasons = {
            "pending": "\u96fb\u8def\u5716 PDF \u5c1a\u672a\u5b8c\u6210\u5957\u4ef6\u6838\u5c0d\u3002",
            "source-unavailable": "\u5b98\u65b9\u786c\u9ad4\u5957\u4ef6\u9023\u7d50\u7f3a\u5c11\u3001\u5931\u6548\u6216\u56de\u50b3\u932f\u8aa4\u985e\u578b\uff0c\u7121\u53ef\u6838\u5c0d\u7684\u96fb\u8def\u5716 PDF\u3002",
            "not-in-package": "\u5df2\u6838\u5c0d\u5b98\u65b9\u5957\u4ef6\uff0c\u672a\u627e\u5230\u96fb\u8def\u5716 PDF\uff1bPCB \u5716\u5c64 PDF\u3001\u4f7f\u7528\u624b\u518a\u4e0d\u4ee3\u66ff\u96fb\u8def\u5716\u3002",
            "unresolved": "\u5957\u4ef6\u6709 PDF \u5019\u9078\u6a94\uff0c\u4f46\u96fb\u8def\u5716\u5167\u5bb9\u7121\u6cd5\u81ea\u52d5\u78ba\u8a8d\uff0c\u9700\u4eba\u5de5\u6838\u5c0d\u3002",
            "error": "\u96fb\u8def\u5716 PDF \u53d6\u51fa\u6216\u6821\u9a57\u5931\u6557\uff0c\u8a73\u898b\u539f\u59cb\u6838\u5c0d\u7d00\u9304\u3002",
        }
        return {"code": "schematic-missing", "label": "\u9700\u4eba\u5de5\u6838\u5c0d" if status == "unresolved" else "\u672a\u53d6\u5f97", "reason": reasons.get(status, reasons["pending"]), "entries": entries}
    entries = [item for item in board["downloads"] if item["kind"] == kind]
    resource = "User Manual" if kind == "manual" else "PCB Gerber"
    if any(item.get("status") == "downloaded" and (kind == "manual" or item.get("verification", {}).get("gerberFiles")) for item in entries):
        return {"code": "ready", "label": "\u5df2\u53d6\u5f97", "reason": "", "entries": entries}
    if not entries:
        return {"code": "missing", "label": "\u7f3a\u5c11\u9023\u7d50", "reason": "\u5b98\u7db2\u5206\u985e\u8868\u672a\u63d0\u4f9b " + resource + " \u4e0b\u8f09\u9023\u7d50\u3002", "entries": entries}
    if kind == "hardware" and any("BSP" in item.get("filename", "").upper() for item in entries):
        filenames = ", ".join(item.get("filename", "") for item in entries)
        return {"code": "bsp", "label": "\u8aa4\u6307 BSP", "reason": "PCB Gerber \u9023\u7d50\u5be6\u969b\u4e0b\u8f09 BSP \u8edf\u9ad4\u5305\uff0c\u5167\u7121 Gerber\uff1a" + filenames, "entries": entries}
    if kind == "hardware" and any(item.get("invalidResolvedUrl", "").lower().endswith(".pdf") or ".pdf" in item.get("sourceIssue", "").lower() for item in entries):
        return {"code": "pdf", "label": "\u8aa4\u6307 PDF", "reason": "PCB Gerber \u9023\u7d50\u5be6\u969b\u5c0e\u5411\u4f7f\u7528\u624b\u518a PDF\uff0c\u4e0d\u662f PCB\uff0fGerber \u58d3\u7e2e\u6a94\u3002", "entries": entries}
    if any(item.get("status") == "error" for item in entries):
        reason = "\u5b98\u65b9\u9023\u7d50\u56de\u50b3 HTML\uff0f\u67e5\u7121\u8cc7\u6599\uff0c\u672a\u53d6\u5f97 " + resource + " \u6a94\u6848\u3002"
        if any("different NuMaker-ML51PC" in item.get("sourceIssue", "") for item in entries):
            reason = "\u5206\u985e\u8868\u624b\u518a\u9023\u7d50\u56de\u8986\u300c\u67e5\u7121\u8cc7\u6599\u300d\uff1bQuick Start \u537b\u9023\u5230 ML51PC \u624b\u518a\uff08\u4e0d\u662f MS51PC\uff09\uff0c\u672a\u66ff\u4ee3\u4e0b\u8f09\u3002"
        return {"code": "broken", "label": "\u9023\u7d50\u5931\u6548", "reason": reason, "entries": entries}
    if any(item.get("status") == "downloaded" for item in entries):
        return {"code": "no-gerber", "label": "\u672a\u627e\u5230 Gerber", "reason": "\u5b98\u65b9\u58d3\u7e2e\u6a94\u5167\u672a\u627e\u5230\u53ef\u9a57\u8b49\u7684 Gerber \u5716\u5c64\u3002", "entries": entries}
    return {"code": "pending", "label": "\u5c1a\u672a\u4e0b\u8f09", "reason": resource + " \u4e0b\u8f09\u5c1a\u672a\u5b8c\u6210\u3002", "entries": entries}


def catalog_link(url, label, local=False):
    if local:
        safe_member(url)
        target = quote(url, safe="/")
        attributes = ""
    else:
        if not url:
            return ""
        parts = urlsplit(url)
        if parts.scheme not in ("http", "https") or parts.hostname not in ("www.nuvoton.com", "nuvoton.com"):
            return escape(url)
        target = url
        attributes = ' target="_blank" rel="noopener noreferrer"'
    return '<a href="' + escape(target, quote=True) + '"' + attributes + '>' + escape(label) + '</a>'


def resource_sources(board, kind, entries):
    sources = entries
    if kind == "schematic":
        sources = [next((source for source in board["downloads"] if source.get("path") == item.get("sourceArchive")), item) if item.get("sourceArchive") else item for item in entries]
        if not sources:
            sources = [source for source in board["downloads"] if source["kind"] == "hardware"]
    return sources


def resource_source_links(board, kind, entries):
    links = {}
    for source in resource_sources(board, kind, entries):
        label = "\u539f\u59cb\u5957\u4ef6\u9023\u7d50" if kind == "schematic" and (source["kind"] == "hardware" or source.get("sourceArchive")) else "\u539f\u4e0b\u8f09\u9023\u7d50"
        original = source.get("originalUrl") or source.get("url")
        if original:
            links[original] = label
        if source.get("originalUrl") and source.get("url") != original:
            links[source["url"]] = "\u5df2\u4fee\u6b63\u9023\u7d50"
    parts = []
    for url, label in links.items():
        link = catalog_link(url, label)
        if not link.startswith("<a "):
            link = '<span class="nonpublic-source">' + escape(label + "\uff08\u975e\u516c\u958b\u4f4d\u5740\uff09\uff1a") + link + '</span>'
        parts.append('<div class="source-link" title="' + escape(url, quote=True) + '">' + link + '</div>')
    return ''.join(parts)


def render_official_catalog_html(catalog, output):
    shared_template = Path(__file__).with_name("evaluation-boards.template.html").read_text(encoding="utf-8")
    if shared_template.count("<style>") != 1 or shared_template.count("</style>") != 1:
        raise ValueError("Expected one shared catalog stylesheet.")
    styles = shared_template.partition("<style>")[2].partition("</style>")[0]
    icon_path = Path(__file__).with_name("lucide-icons.json")
    icons = json.loads(icon_path.read_text(encoding="utf-8"))
    rows = []
    options = []
    distinct_boards = set()
    for category in catalog["categories"]:
        label = category["label"].replace("NuMicro ", "").replace(" Evaluation Board", "")
        if label not in ("8051", "Arm9"):
            label = "Cortex-" + label
        options.append('<option value="' + escape(category["id"], quote=True) + '">' + escape(label) + '</option>')
        for board in category.get("boards", []):
            distinct_boards.add(board["directory"])
            cells = []
            for kind in ("manual", "hardware", "schematic"):
                entries = [item for item in board["downloads"] if item["kind"] == kind]
                links = {}
                for source in resource_sources(board, kind, entries):
                    original = source.get("originalUrl") or source.get("url")
                    if not original:
                        continue
                    text = "User Manual" if kind == "manual" else "PCB Gerber" if kind == "hardware" else "\u96fb\u8def\u5716 PDF" if source["kind"] == "schematic" else "\u539f\u59cb\u5957\u4ef6"
                    link = catalog_link(original, text)
                    if link.startswith("<a "):
                        links[original] = '<div class="resource-link" title="' + escape(original, quote=True) + '">' + link + '</div>'
                cell_label = {"manual": "User Manual", "hardware": "PCB Gerber", "schematic": "\u96fb\u8def\u5716\uff08\u5b98\u65b9\u5957\u4ef6\uff09"}[kind]
                cells.append('<td' + (' class="schematic-cell"' if kind == "schematic" else '') + ' data-label="' + cell_label + '">' + (''.join(links.values()) or '<span class="muted">-</span>') + '</td>')
            name = "ND-NUC972" if board["name"].startswith("(Please contact") else board["name"]
            search_text = normalized(" ".join([name, board["orderingNumber"], board.get("supportedDevices", ""), label])).casefold()
            rows.append('<tr data-board="' + escape(board["directory"], quote=True) + '" data-architecture="' + escape(category["id"], quote=True) + '" data-search="' + escape(search_text, quote=True) + '">' +
                        '<td class="board-cell"><strong>' + escape(name) + '</strong><span class="ordering">' + escape(board["orderingNumber"]) + '</span></td>' +
                        '<td data-label="CPU \u5206\u985e">' + escape(label) + '</td>' + ''.join(cells) + '</tr>')
    values = {
        "@@STYLES@@": styles, "@@ROWS@@": "\n".join(rows), "@@ARCHITECTURES@@": ''.join(options),
        "@@DATE@@": escape(catalog["retrievedOn"]), "@@BOARD_COUNT@@": str(len(distinct_boards)), "@@ROW_COUNT@@": str(len(rows)),
        "@@CPU_ICON@@": icons["icons"]["cpu"], "@@RESET_ICON@@": icons["icons"]["rotate-ccw"],
        "@@LICENSE@@": escape(icons["license"]),
    }
    html = Path(__file__).with_name("evaluation-boards-official.template.html").read_text(encoding="utf-8")
    for marker, value in values.items():
        html = html.replace(marker, value)
    output.mkdir(parents=True, exist_ok=True)
    path = output / OFFICIAL_HTML_INDEX
    path.write_text(html, encoding="utf-8")
    return path


def render_catalog_html(catalog, output):
    template_path = Path(__file__).with_name("evaluation-boards.template.html")
    icon_path = Path(__file__).with_name("lucide-icons.json")
    icons = json.loads(icon_path.read_text(encoding="utf-8"))
    rows = []
    options = []
    for category in catalog["categories"]:
        label = category["label"].replace("NuMicro ", "").replace(" Evaluation Board", "")
        if label not in ("8051", "Arm9"):
            label = "Cortex-" + label
        options.append('<option value="' + escape(category["id"], quote=True) + '">' + escape(label) + '</option>')
        for board in category.get("boards", []):
            states = {kind: resource_state(board, kind) for kind in ("manual", "hardware", "schematic")}
            issues = {state["code"] for state in states.values() if state["code"] != "ready"}
            if states["hardware"]["code"] in ("bsp", "no-gerber"):
                issues.add("no-gerber")
            repaired = any(item.get("sourceRepair") for item in board["downloads"])
            if repaired:
                issues.add("repaired")
            complete = all(state["code"] == "ready" for state in states.values())
            cells = []
            reasons = []
            records = []
            for kind, state in states.items():
                resource = {"manual": "User Manual", "hardware": "PCB Gerber", "schematic": "\u96fb\u8def\u5716 PDF"}[kind]
                parts = ['<span class="status ' + state["code"] + '">' + escape(state["label"]) + '</span>']
                if state["reason"]:
                    reasons.append('<li><strong>' + resource + '</strong> ' + escape(state["reason"]) + '</li>')
                for item in state["entries"]:
                    if item.get("status") == "downloaded":
                        link_label = item["filename"] if kind == "schematic" else "PDF" if kind == "manual" else "Gerber" if item.get("verification", {}).get("gerberFiles") else "BSP \u5b58\u6a94"
                        parts.append('<div class="resource-link">' + catalog_link(item["path"], link_label, local=True) + '</div>')
                        if kind == "hardware" and item.get("verification", {}).get("gerberFiles"):
                            parts.append('<span class="muted">' + str(len(item["verification"]["gerberFiles"])) + ' \u5c64 Gerber</span>')
                        records.append('<li>' + catalog_link(item["path"], item["filename"], local=True) + '</li>')
                        if kind == "schematic" and item.get("sourceArchive"):
                            records.append('<li>\u96fb\u8def\u5716\u4f86\u6e90\uff1a' + catalog_link(item["sourceArchive"], item["sourceArchive"], local=True) + ' / ' + escape(item["member"]) + '</li>')
                        if kind == "schematic" and item.get("verification", {}).get("method") == "visual-review":
                            records.append('<li class="raw-record">\u6b64\u7cbe\u78ba\u96dc\u6e4a\u7684 PDF \u5df2\u7d93\u9801\u9762\u5f71\u50cf\u6838\u5c0d\uff08\u539f\u59cb\u5b57\u578b\u7121\u53ef\u9760\u6587\u5b57\u5c0d\u7167\uff09\uff1a' + escape(item["verification"]["reviewEvidence"]) + '</li>')
                    if item.get("url"):
                        records.append('<li>' + resource + ' \u5b98\u65b9\u9023\u7d50\uff1a' + catalog_link(item["url"], resource) + '</li>')
                    for field in ("sourceIssue", "error", "sourceRepair"):
                        if item.get(field):
                            records.append('<li class="raw-record">' + escape(item[field]) + '</li>')
                parts.append(resource_source_links(board, kind, state["entries"]))
                cells.append('<td' + (' class="schematic-cell"' if kind == "schematic" else '') + ' data-label="' + resource + '">' + ''.join(parts) + '</td>')
            if board.get("schematicStatus") and states["schematic"]["code"] != "ready":
                records.append('<li class="raw-record">' + escape(board["schematicStatus"]["reason"]) + '</li>')
                for candidate in board["schematicStatus"].get("candidates", []):
                    records.append('<li class="raw-record">PDF \u5019\u9078\u6a94\uff1a' + escape(candidate["member"]) + ' / ' + escape(candidate.get("reason", "")) + '</li>')
            if repaired:
                reasons.append('<li class="repair-note">\u5df2\u4fee\u6b63\u9023\u7d50\uff1a\u539f\u59cb\u7db2\u5740\u6307\u5411\u79c1\u6709 IP\uff1b\u6539\u7528\u540c\u6a94\u540d\u3001\u5df2\u6821\u9a57\u7684\u516c\u958b\u5b98\u65b9\u7db2\u5740\u3002</li>')
            for follow_up in board.get("followUp", []):
                records.append('<li>\u88dc\u5145\u6838\u5c0d\uff1a' + catalog_link(follow_up["page"], "Quick Start") + '</li>')
            search_text = normalized(" ".join([board["name"], board["orderingNumber"], board.get("supportedDevices", ""), label] + [state["reason"] for state in states.values()])).casefold()
            notes = '<ul class="reasons">' + ''.join(reasons) + '</ul>' if reasons else '<span class="muted">\u624b\u518a\u3001Gerber \u8207\u96fb\u8def\u5716 PDF \u7686\u5df2\u53d6\u5f97\u3002</span>'
            if records:
                notes += '<details><summary>\u539f\u59cb\u6838\u5c0d\u7d00\u9304</summary><ul class="records">' + ''.join(records) + '</ul></details>'
            badge = '<span class="board-status ' + ('ready' if complete else 'incomplete') + '">' + ('\u5df2\u53d6\u5f97' if complete else '\u672a\u9f4a\u5099') + '</span>'
            name = 'ND-NUC972' if board["name"].startswith("(Please contact") else board["name"]
            rows.append('<tr data-board="' + escape(board["directory"], quote=True) + '" data-architecture="' + escape(category["id"], quote=True) + '" data-complete="' + str(complete).lower() + '" data-issues="' + escape(" ".join(sorted(issues)), quote=True) + '" data-search="' + escape(search_text, quote=True) + '">' +
                        '<td class="board-cell"><strong>' + escape(name) + '</strong>' + badge + '<span class="ordering">' + escape(board["orderingNumber"]) + '</span></td>' +
                        '<td data-label="CPU \u5206\u985e">' + catalog_link(category["url"], label) + '</td>' + ''.join(cells) +
                        '<td class="notes-cell" data-label="\u539f\u56e0\u8207\u7d00\u9304">' + notes + '</td></tr>')
    summary = catalog["summary"]
    values = {
        "@@ROWS@@": "\n".join(rows), "@@ARCHITECTURES@@": "".join(options),
        "@@DATE@@": escape(catalog["retrievedOn"]), "@@BOARD_COUNT@@": str(summary["uniqueBoards"]),
        "@@ROW_COUNT@@": str(summary["boardRows"]), "@@MANUAL_COUNT@@": str(summary["manualFiles"]),
        "@@GERBER_COUNT@@": str(summary["gerberPackages"]), "@@MISSING_COUNT@@": str(summary["unavailableBoards"]),
        "@@SCHEMATIC_COUNT@@": str(summary.get("schematicFiles", 0)),
        "@@CPU_ICON@@": icons["icons"]["cpu"], "@@RESET_ICON@@": icons["icons"]["rotate-ccw"],
        "@@LICENSE@@": escape(icons["license"]),
    }
    html = template_path.read_text(encoding="utf-8")
    for marker, value in values.items():
        html = html.replace(marker, value)
    output.mkdir(parents=True, exist_ok=True)
    path = output / HTML_INDEX
    path.write_text(html, encoding="utf-8")
    return path


def save_catalog(catalog, output):
    output.mkdir(parents=True, exist_ok=True)
    for category in catalog["categories"]:
        for board in category.get("boards", []):
            for item in board["downloads"]:
                if item.get("status") == "downloaded" and item["kind"] == "hardware" and not item["verification"]["gerberFiles"]:
                    item["sourceIssue"] = "Official Gerber link returned an archive without verified Gerber layers: " + item["filename"]
                elif item.get("sourceIssue", "").startswith("Official Gerber link returned an archive without verified Gerber layers:"):
                    item.pop("sourceIssue", None)
    boards = [board for category in catalog["categories"] for board in category.get("boards", [])]
    files = {item["path"]: item for board in boards for item in board["downloads"] if item.get("status") == "downloaded"}
    files.update({item["path"]: item for board in boards for item in board.get("schematics", []) if item.get("status") == "downloaded"})
    unavailable = {}
    for board in boards:
        missing = [kind for kind in ("manual", "hardware", "schematic") if resource_state(board, kind)["code"] != "ready"]
        if missing:
            unavailable[board["directory"]] = {"board": board["name"], "orderingNumber": board["orderingNumber"], "missing": missing, "sourcePage": board["sourcePage"]}
    catalog["summary"] = {
        "architectures": len(catalog["categories"]), "boardRows": len(boards),
        "uniqueBoards": len({board["directory"] for board in boards}), "retainedFiles": len(files),
        "manualFiles": sum(item["kind"] == "manual" for item in files.values()),
        "gerberPackages": sum(item["kind"] == "hardware" and bool(item["verification"]["gerberFiles"]) for item in files.values()),
        "mislabeledPackages": sum(item["kind"] == "hardware" and not item["verification"]["gerberFiles"] for item in files.values()),
        "schematicFiles": sum(item["kind"] == "schematic" for item in files.values()),
        "schematicBoards": len({board["directory"] for board in boards if resource_state(board, "schematic")["code"] == "ready"}),
        "unavailableBoards": len(unavailable),
    }
    catalog["unavailableBoards"] = list(unavailable.values())
    path = output / MANIFEST
    temporary = path.with_suffix(".json.tmp")
    temporary.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temporary.replace(path)
    lines = ["# Nuvoton General Evaluation Boards", "", "Retrieved: " + catalog["retrievedOn"], "",
             "Source: [General - Nuvoton](" + GENERAL_URL + ")", "",
             "Official page categories are retained as published, including duplicate listings and NRND boards.",
             "A category is not independent certification of each board's CPU architecture.",
             "Original download filenames are retained; existing files are not overwritten.",
             "Hardware archives include the original schematic/PCB/BOM files when bundled with Gerber.",
             "Original archives are retained intact. Verified circuit schematic PDFs are also retained separately; PCB plots/manuals are not substituted.",
             "Missing links and failed downloads are listed explicitly; no substitute manuals are invented.",
             "", "Details and SHA256: [evaluation-board-manifest.json](evaluation-board-manifest.json)", ""]
    summary = catalog["summary"]
    lines.extend([str(summary["boardRows"]) + " listed rows / " + str(summary["uniqueBoards"]) + " distinct boards; " +
                  str(summary["manualFiles"]) + " manuals and " + str(summary["gerberPackages"]) + " packages containing Gerber.",
                  str(summary["schematicFiles"]) + " circuit schematic PDFs / " + str(summary["schematicBoards"]) + " boards; incomplete status requires all three resource types.",
                  str(summary["mislabeledPackages"]) + " mislabeled archives are retained for provenance, not counted as Gerber packages.", "",
                  "| Official Architecture Category | Listed Board Rows |", "| --- | ---: |"])
    for category in catalog["categories"]:
        lines.append("| [" + category["label"] + "](" + category["url"] + ") | " + str(len(category.get("boards", []))) + " |")
    lines.extend(["", "## Unavailable or Mislabeled Resources", "",
                  "These items could not be completed from verified official links. Board-page follow-up URLs are retained in the manifest.", "",
                  "| Board / Ordering No. | Unavailable | Official Source Issue |", "| --- | --- | --- |"])
    distinct_boards = {board["directory"]: board for board in boards}
    for directory, missing in unavailable.items():
        board = distinct_boards[directory]
        reasons = [item.get("sourceIssue") or item.get("error") for item in board["downloads"] if item.get("status") == "error" or item.get("sourceIssue")]
        if "schematic" in missing["missing"]:
            reasons.append(board.get("schematicStatus", {}).get("reason", "Schematic PDF package review pending."))
        if board["missingDownloads"]:
            reasons.insert(0, "No official listing link: " + ", ".join(board["missingDownloads"]))
        reason = "; ".join(reasons).replace("|", "/").replace("\n", " ")
        lines.append("| " + board["name"].replace("|", "/") + " / " + board["orderingNumber"] + " | " + ", ".join(missing["missing"]) + " | " + reason + " |")
    lines.append("")
    for category in catalog["categories"]:
        lines.extend(["## " + category["label"], "", "[Official listing](" + category["url"] + ")", "",
                      "| Board / Ordering No. | User Manual | PCB Gerber Package | Circuit Schematic PDF |", "| --- | --- | --- | --- |"])
        for board in category.get("boards", []):
            cells = []
            for kind in ("manual", "hardware"):
                entries = [item for item in board["downloads"] if item["kind"] == kind]
                parts = []
                for item in entries:
                    if item.get("status") == "downloaded":
                        label = "PDF" if kind == "manual" else "Archive"
                        parts.append("[" + label + "](" + item["path"].replace(" ", "%20") + ")")
                        if kind == "hardware":
                            count = len(item["verification"]["gerberFiles"])
                            parts.append(str(count) + " Gerber layers" if count else "SOURCE MISMATCH: no Gerber found")
                    elif item.get("status") == "error":
                        parts.append("Download failed: " + item["error"].replace("|", "/").replace("\n", " ")[:140])
                    else:
                        parts.append("Pending")
                cells.append("; ".join(parts) if parts else "No link on official listing")
            schematics = list({item["path"]: item for item in resource_state(board, "schematic")["entries"] if item.get("status") == "downloaded"}.values())
            cells.append("; ".join("[" + item["filename"].replace("|", "/") + "](" + quote(item["path"], safe="/") + ")" for item in schematics) if schematics else board.get("schematicStatus", {}).get("reason", "Schematic PDF package review pending."))
            name = board["name"].replace("|", "/")
            lines.append("| " + name + " / " + board["orderingNumber"] + " | " + " | ".join(cells) + " |")
        lines.append("")
    (output / INDEX).write_text("\n".join(lines), encoding="utf-8")
    render_catalog_html(catalog, output)


def main():
    parser = argparse.ArgumentParser(description="Download official evaluation-board manuals and Gerber packages.")
    parser.add_argument("--architecture", help="Architecture page slug to select.")
    parser.add_argument("--output", type=Path, default=OUTPUT)
    parser.add_argument("--catalog-only", action="store_true")
    parser.add_argument("--html-only", action="store_true", help="Render the retained manifest to offline HTML without changing data or downloading files.")
    parser.add_argument("--official-html-only", action="store_true", help="Write a separate HTML containing only original public official download URLs.")
    parser.add_argument("--download", action="store_true")
    parser.add_argument("--schematics", action="store_true", help="Retain circuit schematic PDFs from verified hardware archives and rebuild catalog outputs.")
    parser.add_argument("--cached", action="store_true", help="Use retained category listings without fetching pages again.")
    parser.add_argument("--verify", action="store_true", help="Verify retained download hashes without modifying files.")
    parser.add_argument("--archives", action="store_true", help="With --verify, repeat recursive archive and Gerber checks.")
    parser.add_argument("--limit", type=int, help="Maximum board rows to download in this invocation.")
    parser.add_argument("--start", type=int, default=0, help="Zero-based first board row in each selected category.")
    args = parser.parse_args()
    output = args.output.resolve()
    manifest_path = output / MANIFEST
    catalog = json.loads(manifest_path.read_text(encoding="utf-8")) if manifest_path.exists() else {"source": GENERAL_URL, "categories": []}
    if args.official_html_only:
        if not manifest_path.exists():
            parser.error("--official-html-only requires a retained download manifest.")
        print("Created " + str(render_official_catalog_html(catalog, output)), flush=True)
        return
    if args.html_only:
        if not manifest_path.exists():
            parser.error("--html-only requires a retained download manifest.")
        print("Created " + str(render_catalog_html(catalog, output)), flush=True)
        return
    if args.verify:
        checked = set()
        archive_paths = set()
        archive_results = {}
        for category in catalog["categories"]:
            for board in category.get("boards", []):
                for schematic in board.get("schematics", []):
                    if verified_path(schematic, output) is None:
                        raise ValueError("Changed or missing schematic PDF: " + schematic["path"])
                    checked.add(schematic["path"])
                for item in board["downloads"]:
                    if item.get("status") == "downloaded":
                        path = verified_path(item, output)
                        if path is None:
                            raise ValueError("Changed or missing download: " + item["path"])
                        checked.add(item["path"])
                        if args.archives and item["kind"] == "hardware":
                            if item["sha256"] not in archive_results:
                                archive_results[item["sha256"]] = inspect_archive(path, collect_pdfs=bool(item["verification"].get("pdfFiles")), pdf_reviews=catalog.get("pdfReviews"))
                            if archive_results[item["sha256"]]["gerberFiles"] != item["verification"]["gerberFiles"]:
                                raise ValueError("Gerber inventory differs: " + item["path"])
                            if item["verification"].get("pdfFiles") and archive_results[item["sha256"]]["pdfFiles"] != item["verification"]["pdfFiles"]:
                                raise ValueError("PDF inventory differs: " + item["path"])
                            archive_paths.add(item["path"])
        print("Verified " + str(len(checked)) + " retained download hashes and " + str(len(archive_paths)) + " hardware archives.", flush=True)
        return
    categories = catalog["categories"] if args.cached else architecture_pages(fetch_page(GENERAL_URL))
    if args.architecture:
        categories = [category for category in categories if category["id"] == args.architecture]
        if not categories:
            parser.error("Architecture is not linked from the General page.")
    previous = {category["id"]: category for category in catalog["categories"]}
    for category in categories:
        if not args.cached:
            category["boards"] = board_records(fetch_page(category["url"]), category)
            retained = {board["orderingNumber"]: board for board in previous.get(category["id"], {}).get("boards", [])}
            for board in category["boards"]:
                old_board = retained.get(board["orderingNumber"], {})
                for field in ("followUp", "productDownloadReview", "schematics", "schematicStatus"):
                    if field in old_board:
                        board[field] = old_board[field]
                old = {}
                for existing in old_board.get("downloads", []):
                    old[resource_key(existing["url"])] = existing
                    if "originalUrl" in existing:
                        old[resource_key(existing["originalUrl"])] = existing
                for item in board["downloads"]:
                    existing = old.get(resource_key(item["url"]), {})
                    if existing.get("status") in ("downloaded", "error"):
                        if existing.get("originalUrl") == item["url"]:
                            item["url"] = existing["url"]
                        item.update({key: value for key, value in existing.items() if key not in ("kind", "label", "url")})
        if not category["boards"]:
            raise ValueError("No board rows found: " + category["url"])
        previous[category["id"]] = category
        print(category["label"] + ": " + str(len(category["boards"])) + " board rows", flush=True)
    ordered_categories = list(previous.values()) if args.architecture else categories
    catalog.update({"retrievedOn": datetime.now(timezone.utc).date().isoformat(), "categories": ordered_categories})
    if not (args.catalog_only or args.download or args.schematics):
        print(json.dumps(catalog, ensure_ascii=True, indent=2))
        return
    save_catalog(catalog, output)
    failures = 0
    if args.download:
        cached_files = {}
        for category in catalog["categories"]:
            for board in category.get("boards", []):
                for item in board["downloads"]:
                    if verified_path(item, output):
                        cached_files[resource_key(item["url"])] = item
        completed_boards = 0
        for category in categories:
            for board in category["boards"][args.start:]:
                if args.limit is not None and completed_boards >= args.limit:
                    break
                for item in board["downloads"]:
                    if verified_path(item, output):
                        continue
                    try:
                        shared = cached_files.get(resource_key(item["url"]))
                        if shared:
                            source = verified_path(shared, output)
                            destination = output / board["directory"] / item["kind"] / shared["filename"]
                            destination.parent.mkdir(parents=True, exist_ok=True)
                            if destination.exists() and sha256_file(destination) != shared["sha256"]:
                                raise ValueError("Existing shared download differs: " + str(destination))
                            if not destination.exists():
                                shutil.copyfile(source, destination)
                            item.update({key: value for key, value in shared.items() if key not in ("kind", "label", "url", "path")})
                            item["path"] = destination.relative_to(output).as_posix()
                        else:
                            item.update(download_file(item, board, output))
                        item.pop("error", None)
                        cached_files[resource_key(item["url"])] = item
                        print("Downloaded " + board["orderingNumber"] + " " + item["kind"] + ": " + item["filename"], flush=True)
                    except (OSError, ValueError, subprocess.CalledProcessError, zipfile.BadZipFile) as error:
                        detail = str(error)
                        if isinstance(error, subprocess.CalledProcessError) and error.stderr:
                            detail = error.stderr.decode("utf-8", errors="replace").strip()
                        item.update({"status": "error", "error": detail})
                        failures += 1
                        print("FAILED " + board["orderingNumber"] + " " + item["kind"] + ": " + detail, flush=True)
                    save_catalog(catalog, output)
                completed_boards += 1
    if args.schematics:
        cache = {}
        for category in categories:
            for board in category["boards"][args.start:]:
                try:
                    records = extract_board_schematics(board, output, cache, catalog.get("pdfReviews"))
                    print("Schematic PDFs " + board["orderingNumber"] + ": " + str(len(records)) + " (" + board["schematicStatus"]["status"] + ")", flush=True)
                except (OSError, ValueError, subprocess.CalledProcessError, zipfile.BadZipFile) as error:
                    board["schematicStatus"] = {"status": "error", "reason": str(error), "candidates": [], "checkedArchives": []}
                    failures += 1
                    print("FAILED schematic PDFs " + board["orderingNumber"] + ": " + str(error), flush=True)
                save_catalog(catalog, output)
    if failures:
        raise SystemExit(str(failures) + " resources failed; details retained in manifest.")


if __name__ == "__main__":
    main()