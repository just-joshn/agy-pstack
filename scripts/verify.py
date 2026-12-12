#!/usr/bin/env python3
import argparse
import hashlib
import json
import stat
from pathlib import Path

from build import File, directories, inventory


def snapshot(root):
    files = {}
    for path in sorted(root.rglob("*")):
        if path.is_symlink():
            raise SystemExit(f"Unexpected symlink: {path}")
        if path.is_dir():
            continue
        mode = path.stat().st_mode
        if not stat.S_ISREG(mode):
            raise SystemExit(f"Unexpected non-file: {path}")
        files[path.relative_to(root).as_posix()] = File(path.read_bytes(), bool(mode & 0o111))
    return files


def check(root, files):
    expect = json.loads(files["docs/inventory.json"].text())
    actual = inventory(files)
    if expect != actual:
        raise SystemExit(f"Inventory drift: {root}")
    existing = set(files) | directories(files)
    missing = [(path, target) for path, links in actual["localLinks"].items() for target in links
               if target not in existing]
    if missing:
        raise SystemExit(f"Broken local links in {root}: {missing}")
    digest = hashlib.sha256()
    for name, file in files.items():
        digest.update(name.encode() + b"\0")
        digest.update(b"x" if file.executable else b"-")
        digest.update(hashlib.sha256(file.data).digest())
    links = sum(len(targets) for targets in actual["localLinks"].values())
    print(f"{root}: {len(files)} files, {len(actual['executableFiles'])} executables, "
          f"{links} local references, SHA-256 {digest.hexdigest()}")
    return expect


def main():
    parser = argparse.ArgumentParser(description="Check packaged and installed pstack files and loader inventory.")
    parser.add_argument("package", type=Path)
    parser.add_argument("compare", nargs="*", type=Path)
    parser.add_argument("--plugin-list", type=Path, help="JSON from agy plugin list --json in a fresh profile.")
    args = parser.parse_args()
    files = snapshot(args.package)
    expect = check(args.package, files)
    comparisons = args.compare
    if args.plugin_list:
        entries = json.loads(args.plugin_list.read_text())
        manifest = json.loads(files["plugin.json"].text())
        if len(entries) != 1:
            raise SystemExit("Expected exactly one plugin in the isolated CLI profile")
        entry = entries[0]
        for key in ("name", "version"):
            if manifest[key] != entry.get(key):
                raise SystemExit(f"Installed {key} differs: {entry.get(key)}")
        if entry.get("enabled") is not True:
            raise SystemExit("Plugin is disabled")
        for field, names in expect["components"].items():
            if sorted(entry.get(field, [])) != names:
                raise SystemExit(f"Loader inventory differs for {field}: {entry.get(field)}")
        print("Installed Antigravity component inventory matches")
        comparisons = [*comparisons, Path(entry["path"])]

    for root in comparisons:
        other = snapshot(root)
        different = sorted(name for name in files.keys() | other.keys() if files.get(name) != other.get(name))
        if different:
            raise SystemExit(f"Different paths, bytes, or executable bits in {root}: {different}")
        check(root, other)


if __name__ == "__main__":
    main()
