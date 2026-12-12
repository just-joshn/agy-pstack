#!/usr/bin/env python3
import argparse
import io
import json
import posixpath
import re
import subprocess
import tarfile
import tempfile
from dataclasses import dataclass
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
NATIVE = ROOT / "native"
UPSTREAM = "https://github.com/cursor/plugins"
PIN = (ROOT / "upstream.lock").read_text().strip()
ADAPTOR = "docs/harness/antigravity.md"
INTRO = (
    f"In Antigravity, read [the Antigravity adaptor](../../{ADAPTOR}) before following "
    "this skill. It takes precedence over host-specific instructions in pstack.\n\n"
)
LINK = re.compile(r'\]\(<?([^\s)>]+)>?(?:\s+"[^"]*")?\)')
SKILL_FILE = re.compile(r"skills/([a-z0-9-]+)/SKILL\.md")
FRONTMATTER = re.compile(r"\A---\n(.*?)\n---\n", re.DOTALL)


@dataclass(frozen=True)
class File:
    data: bytes
    executable: bool = False

    def text(self):
        return self.data.decode("utf-8")


def git(repo, *args):
    return subprocess.check_output(["git", "-C", repo, *args])


def source_files(repo):
    archive = git(repo, "archive", "--format=tar", PIN, "pstack")
    files = {}
    with tarfile.open(fileobj=io.BytesIO(archive)) as tar:
        for entry in tar:
            if entry.isdir():
                continue
            if not entry.isfile() or not entry.name.startswith("pstack/"):
                raise ValueError(f"Unexpected upstream archive member: {entry.name}")
            path = entry.name.removeprefix("pstack/")
            files[path] = File(tar.extractfile(entry).read(), bool(entry.mode & 0o111))
    return files


def directories(files):
    return {parent.as_posix() for path in files for parent in Path(path).parents}


def link_target(path, href):
    url = urlsplit(href)
    if url.scheme or url.netloc or not url.path:
        return None
    return posixpath.normpath(posixpath.join(posixpath.dirname(path), unquote(url.path)))


def rewrite_links(path, text, files, source):
    available_dirs = directories(files)
    source_dirs = directories(source)

    def replace(match):
        href = match[1]
        target = link_target(path, href)
        if target is None or target in available_dirs:
            return match[0]
        if target == "README.md":
            replacement = posixpath.relpath("UPSTREAM.md", posixpath.dirname(path) or ".")
        elif target in files:
            return match[0]
        elif target in source or target in source_dirs:
            kind = "tree" if target in source_dirs else "blob"
            replacement = f"{UPSTREAM}/{kind}/{PIN}/pstack/{quote(target)}"
        else:
            raise ValueError(f"{path} has an unresolved upstream link: {href}")
        suffix = re.search(r"[?#].*$", href)
        if suffix:
            replacement += suffix[0]
        return match[0].replace(href, replacement, 1)

    return LINK.sub(replace, text)


def native_agent(name, text):
    frontmatter = FRONTMATTER.match(text)
    upstream_fields = re.sub(r"^(?:is_background|model):.*\n?", "", frontmatter[1], flags=re.M)
    header = (NATIVE / "agent-headers" / f"{name}.md").read_text().strip()
    intro = (NATIVE / "agent-intros" / f"{name}.md").read_text().strip()
    return f"---\n{upstream_fields.rstrip()}\n{header}\n---\n\n{intro}\n{text[frontmatter.end():]}"


def inventory(files):
    skills = {match[1]: path for path in files if (match := SKILL_FILE.fullmatch(path))}
    names = "|".join(sorted(skills, key=lambda name: (-len(name), name)))
    mention = re.compile(rf"(?:`/(?:pstack:)?({names})\b|\*\*({names})\*\*|`({names})`)")
    routes = {}
    links = {}
    for path, file in sorted(files.items()):
        if not path.endswith(".md"):
            continue
        text = file.text()
        targets = {link_target(path, href) for href in LINK.findall(text)}
        local = sorted(targets - {None})
        if local:
            links[path] = local
        if path.startswith(("skills/", "agents/")):
            mentioned = {next(value for value in match.groups() if value) for match in mention.finditer(text)}
            mentioned.update(match[1] for target in local if (match := SKILL_FILE.fullmatch(target)))
            if entrypoint := SKILL_FILE.fullmatch(path):
                mentioned.discard(entrypoint[1])
            if mentioned:
                routes[path] = sorted(mentioned)
    return {
        "upstream": {"repository": UPSTREAM, "commit": PIN},
        "components": {
            "skills": sorted(skills),
            "agents": sorted(Path(path).stem for path in files if path.startswith("agents/")),
            "rules": [],
            "hooks": [],
            "mcpServers": [],
            "sidecars": [],
        },
        "explicitOnlySkills": [
            name for name, path in sorted(skills.items())
            if "disable-model-invocation: true" in FRONTMATTER.match(files[path].text())[1].splitlines()
        ],
        "skillMentions": routes,
        "localLinks": links,
        "executableFiles": sorted(path for path, file in files.items() if file.executable),
    }


def package(source):
    files = {
        path: file
        for path, file in source.items()
        if path.startswith(("skills/", "agents/", "docs/guide/"))
        or path == "LICENSE"
    }
    files["UPSTREAM.md"] = source["README.md"]
    for path, file in list(files.items()):
        if not path.endswith(".md"):
            continue
        text = rewrite_links(path, file.text(), files, source)
        if SKILL_FILE.fullmatch(path):
            frontmatter = FRONTMATTER.match(text)
            if not frontmatter:
                raise ValueError(f"No skill frontmatter: {path}")
            start = frontmatter.end()
            text = text[:start] + "\n" + INTRO + text[start:].lstrip("\n")
        elif path.startswith("agents/"):
            text = native_agent(Path(path).stem, text)
        files[path] = File(text.encode(), file.executable)

    files[ADAPTOR] = File((ROOT / ADAPTOR).read_bytes())
    for path in ("README.md", "agents/pstack-reader.md"):
        files[path] = File((NATIVE / path).read_bytes())

    upstream_manifest = json.loads(source["plugin.json"].text())
    manifest = {
        "$schema": "https://antigravity.google/schemas/v1/plugin.json",
        "name": upstream_manifest["name"],
        "displayName": "pstack",
        "version": (ROOT / "VERSION").read_text().strip(),
        "description": "Engineering workflows for code investigation, design, implementation, review, and verification.",
        "author": upstream_manifest["author"],
        "homepage": f"{UPSTREAM}/tree/{PIN}/pstack",
        "license": upstream_manifest["license"],
        "keywords": upstream_manifest["keywords"],
    }
    files["plugin.json"] = File(json_bytes(manifest))
    files["docs/inventory.json"] = File(json_bytes(inventory(files)))
    return files


def json_bytes(value):
    return (json.dumps(value, indent=2, ensure_ascii=False) + "\n").encode()


def main():
    parser = argparse.ArgumentParser(description="Build pstack for Antigravity from the pinned upstream Git tree.")
    parser.add_argument("--upstream", type=Path, help="Use a Git repository that already contains the pinned commit.")
    parser.add_argument("output", type=Path, help="Output directory. It must not exist.")
    args = parser.parse_args()
    if args.output.exists() or args.output.is_symlink():
        parser.error(f"output already exists: {args.output}")
    if not re.fullmatch(r"[0-9a-f]{40}", PIN):
        parser.error("upstream.lock must contain a full commit SHA")

    if args.upstream:
        files = package(source_files(args.upstream))
    else:
        with tempfile.TemporaryDirectory(prefix="pstack-upstream-") as repo:
            git(repo, "init", "-q")
            git(repo, "fetch", "--depth=1", f"{UPSTREAM}.git", PIN)
            files = package(source_files(repo))

    args.output.mkdir(parents=True)
    for path, entry in sorted(files.items()):
        destination = args.output / path
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_bytes(entry.data)
        destination.chmod(0o755 if entry.executable else 0o644)
    print(f"Built {len(files)} files at {args.output}")


if __name__ == "__main__":
    main()
