"""Read a single trusted V5 reference, or extract it into the ignored reference directory."""
import argparse
import hashlib
import json
from pathlib import Path
import sys
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
ZIP = ROOT / "docs/reference/FoodLoop-V5.zip"
SHA = "b0ff69735314775eebef2b89f030af8ffac5b9f93f6dd3283e1600e362ae0973"


def boards(archive):
    rows = json.loads(archive.read("canvas.json"))["artboards"]
    for row in rows:
        name = row["file"]
        parts = name.split("-")
        key = parts[0][0] + parts[1] if len(parts) > 1 else "Main"
        yield key, row


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("board", nargs="?", help="Board ID, for example R2 or D3c")
    parser.add_argument("--extract", action="store_true")
    args = parser.parse_args()
    if hashlib.sha256(ZIP.read_bytes()).hexdigest() != SHA:
        sys.exit("The design ZIP differs from the approved V5 archive.")
    with ZipFile(ZIP) as archive:
        index = dict(boards(archive))
        if args.extract:
            target = ROOT / ".reference/v5"
            if target.exists() or target.is_symlink() or target.parent.is_symlink():
                sys.exit("Choose the existing .reference/v5 folder or move it before extracting.")
            for name in archive.namelist():
                if not (target / name).resolve().is_relative_to(target):
                    sys.exit("Unexpected path in archive")
            archive.extractall(target)
            print(target)
        elif args.board in index:
            sys.stdout.buffer.write(archive.read(index[args.board]["file"]))
        else:
            parser.error("Select one board from " + ", ".join(index))


if __name__ == "__main__":
    main()
