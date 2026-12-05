import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
SITE_DIR = "gh-pages"


def load_profiles():
    result = subprocess.run(
        ["node", "-e", "process.stdout.write(JSON.stringify(require('./tools/power_on_profiles.js').profiles))"],
        cwd=ROOT, check=True, capture_output=True, encoding="utf-8",
    )
    return json.loads(result.stdout)


def convert_board(profile, output, html_dir):
    board_dir = ROOT / profile["deployment"]
    command = [sys.executable, str(ROOT / "tools/pads_to_ibom.py"),
               str(board_dir / profile["pcbSource"]), "--output", str(output), "--html-dir", str(html_dir)]
    if profile["importBom"]:
        command.extend(["--bom", str(board_dir / profile["bomSource"])])
    if profile.get("boardMetadata"):
        command.extend(["--title", profile["boardMetadata"]["title"], "--revision", profile["boardMetadata"]["revision"]])
    subprocess.run(command, cwd=ROOT, check=True)


def process_board(board_id, profile, check_only):
    board_dir = ROOT / profile["deployment"]
    if profile.get("renderEntry"):
        renderer_relative = Path(profile["renderEntry"])
        renderer_entry = (board_dir / renderer_relative).resolve()
        if renderer_relative.is_absolute() or not renderer_entry.is_relative_to(board_dir.resolve()):
            raise ValueError("Renderer entry must stay inside the board directory")
        render_command = [sys.executable, str(renderer_entry)]
    else:
        render_command = [sys.executable, str(ROOT / "tools/render_power_on_gerber.py"), "--board-dir", str(board_dir)]
    required_inputs = [profile["pcbSource"]]
    if profile.get("importBom", True):
        required_inputs.append(profile["bomSource"])
    for relative_path in required_inputs:
        if not (board_dir / relative_path).is_file():
            raise FileNotFoundError(board_dir / relative_path)
    output = board_dir / profile["boardJson"]
    print(f"[{board_id}] {'Checking' if check_only else 'Rebuilding'} local conversion inputs", flush=True)
    if check_only:
        with tempfile.TemporaryDirectory(prefix="numaker-conversion-") as temporary:
            scratch = Path(temporary)
            generated = scratch / output.name
            convert_board(profile, generated, scratch / "bom")
            actual = json.loads(generated.read_text(encoding="utf-8"))
            expected = json.loads(output.read_text(encoding="utf-8"))
            if actual != expected:
                raise ValueError(f"Converted board data differs from retained JSON: {board_id}")
    else:
        convert_board(profile, output, ROOT / SITE_DIR / profile.get("siteDirectory", profile["deployment"]))
    command = list(render_command)
    if check_only:
        command.append("--inspect")
    subprocess.run(command, cwd=ROOT, check=True)
    command = ["node", str(ROOT / "tools/build_power_on_setting.js"), "--board", board_id]
    if check_only:
        command.append("--verify-only")
    subprocess.run(command, cwd=ROOT, check=True)
    print(f"PASS: {board_id} {'check' if check_only else 'rebuild'} completed", flush=True)


def main():
    profiles = load_profiles()
    parser = argparse.ArgumentParser(description="Rebuild boards using only board-local inputs and shared tools")
    selection = parser.add_mutually_exclusive_group(required=True)
    selection.add_argument("--board", choices=list(profiles))
    selection.add_argument("--all", action="store_true")
    parser.add_argument("--check", action="store_true", help="Convert in temporary files and validate without overwriting deployed pages")
    args = parser.parse_args()
    boards = profiles if args.all else {args.board: profiles[args.board]}
    for board_id, profile in boards.items():
        process_board(board_id, profile, args.check)


if __name__ == "__main__":
    main()