#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import {
  chmodSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, posix } from "node:path";
import { parseArgs } from "node:util";

const root = dirname(import.meta.dirname);
const input = join(root, "src");
const upstream = "https://github.com/cursor/plugins";
const pin = readFileSync(join(root, "upstream.lock"), "utf8").trim();
const adaptor = "docs/harness/antigravity.md";
const intro = `In Antigravity, read [the Antigravity adaptor](../../${adaptor}) once per session before you follow this skill. It maps the Cursor names in pstack skills to Antigravity.`;
const claudeCode = "harness/pstack/claude-code";
const claudeIntro = "In Claude Code, read [the Claude Code adapter](../../docs/harness/claude-code.md) once per session before you follow this skill. It maps the Cursor names in pstack skills to Claude Code.";
const link = /\]\(<?([^\s)>]+)>?(?:\s+"[^"]*")?\)/g;
const heading = /^(# .*)\n+/m;

export type PackageFile = { data: Buffer; executable: boolean };
export type Files = Map<string, PackageFile>;

export function directories(files: Files) {
  const paths = new Set(["."]);
  for (const path of files.keys()) {
    for (let parent = posix.dirname(path); parent !== "."; parent = posix.dirname(parent)) {
      paths.add(parent);
    }
  }
  return paths;
}

function sourceFiles(repo: string): Files {
  const tree = execFileSync("git", ["-C", repo, "ls-tree", "-rlz", pin, "--", "pstack"], { encoding: "utf8" });
  const entries = tree.split("\0").filter(Boolean).map((entry) => {
    const match = /^(100644|100755) blob ([0-9a-f]{40}) +(\d+)\tpstack\/([\s\S]+)$/.exec(entry);
    if (!match) throw new Error(`Unexpected upstream tree entry: ${entry}`);
    const [, mode, object, size, path] = match;
    return { path, object, size: Number(size), executable: mode === "100755" };
  });
  const blobs = execFileSync("git", ["-C", repo, "cat-file", "--batch"], {
    input: entries.map(({ object }) => `${object}\n`).join(""),
    maxBuffer: entries.reduce((total, { size }) => total + size + 80, 0),
  });
  const files: Files = new Map();
  let offset = 0;
  for (const { path, object, size, executable } of entries) {
    const header = `${object} blob ${size}\n`;
    const start = offset + header.length;
    const end = start + size;
    if (blobs.toString("ascii", offset, start) !== header || blobs[end] !== 10) {
      throw new Error(`Unexpected Git blob response for ${path}`);
    }
    files.set(path, { data: blobs.subarray(start, end), executable });
    offset = end + 1;
  }
  return files;
}

function skillsWithIntro(repo: string) {
  const matches = execFileSync("git", [
    "-C", repo, "grep", "-lFz", "-e", claudeIntro, pin, "--", `:(glob)${claudeCode}/skills/*/SKILL.md`,
  ], { encoding: "utf8" });
  const prefix = `${pin}:${claudeCode}/`;
  return new Set(matches.split("\0").filter(Boolean).map((path) => path.slice(prefix.length)));
}

function linkTarget(path: string, href: string): string | undefined {
  const pathname = href.split(/[?#]/, 1)[0];
  if (!pathname || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(pathname)) return;
  const decoded = pathname.replace(/(?:%[0-9a-f]{2})+/gi, (escaped) =>
    Buffer.from(escaped.replaceAll("%", ""), "hex").toString("utf8")
  );
  const target = posix.isAbsolute(decoded) ? decoded : posix.join(posix.dirname(path), decoded);
  return posix.normalize(target).replace(/\/$/, "") || "/";
}

export function localLinks(path: string, text: string) {
  const targets = new Set<string>();
  for (const [, href] of text.matchAll(link)) {
    const target = linkTarget(path, href);
    if (target !== undefined) targets.add(target);
  }
  return targets;
}

function rewriteLinks(path: string, text: string, files: Files, availableDirs: Set<string>, source: Files, sourceDirs: Set<string>) {
  return text.replace(link, (match: string, href: string) => {
    const target = linkTarget(path, href);
    if (!target || availableDirs.has(target)) return match;
    let replacement;
    if (target === "README.md") {
      replacement = posix.relative(posix.dirname(path), "UPSTREAM.md");
    } else if (files.has(target)) {
      return match;
    } else if (source.has(target) || sourceDirs.has(target)) {
      const kind = sourceDirs.has(target) ? "tree" : "blob";
      const encoded = target.split("/").map(encodeURIComponent).join("/");
      replacement = `${upstream}/${kind}/${pin}/pstack/${encoded}`;
    } else {
      throw new Error(`${path} has an unresolved upstream link: ${href}`);
    }
    return match.replace(href, () => replacement + (href.match(/[?#].*$/)?.[0] ?? ""));
  });
}

function packageFiles(source: Files, wrappedSkills: Set<string>): Files {
  const files: Files = new Map([...source].filter(([path]) =>
    path.startsWith("skills/") || path.startsWith("docs/guide/") || path === "LICENSE"
  ));
  files.set("UPSTREAM.md", source.get("README.md")!);
  for (const agent of readdirSync(join(input, "agents")).filter((name) => name.endsWith(".md"))) {
    files.set(`agents/${agent}`, { data: readFileSync(join(input, "agents", agent)), executable: false });
  }
  const availableDirs = directories(files);
  const sourceDirs = directories(source);
  for (const [path, file] of files) {
    if (path.startsWith("agents/") || !path.endsWith(".md")) continue;
    let text = rewriteLinks(path, file.data.toString("utf8"), files, availableDirs, source, sourceDirs);
    if (wrappedSkills.has(path)) {
      if (!heading.test(text)) throw new Error(`No heading for the adaptor line in ${path}`);
      text = text.replace(heading, (_, title: string) => `${title}\n\n${intro}\n\n`);
    }
    files.set(path, { data: Buffer.from(text), executable: file.executable });
  }

  files.set(adaptor, { data: readFileSync(join(input, "antigravity.md")), executable: false });
  files.set("README.md", { data: readFileSync(join(input, "README.md")), executable: false });
  const metadata = JSON.parse(source.get("plugin.json")!.data.toString("utf8"));
  const manifest = {
    $schema: "https://antigravity.google/schemas/v1/plugin.json",
    name: metadata.name,
    displayName: "pstack",
    version: readFileSync(join(root, "VERSION"), "utf8").trim(),
    description: "Engineering workflows for code investigation, design, implementation, review, and verification.",
    author: metadata.author,
    homepage: `${upstream}/tree/${pin}/pstack`,
    license: metadata.license,
    keywords: metadata.keywords,
  };
  files.set("plugin.json", { data: Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`), executable: false });
  return files;
}

function main() {
  const { values, positionals } = parseArgs({
    options: { upstream: { type: "string" }, help: { type: "boolean", short: "h" } },
    allowPositionals: true,
  });
  const usage = "Usage: node scripts/build.ts [--upstream <pinned-git-repo>] <new-output-directory>";
  if (values.help) {
    console.log(usage);
    return;
  }
  if (positionals.length !== 1) throw new Error(usage);
  const [output] = positionals;
  if (lstatSync(output, { throwIfNoEntry: false })) throw new Error(`Output already exists: ${output}`);
  if (!/^[0-9a-f]{40}$/.test(pin)) throw new Error("upstream.lock must contain a full commit SHA");

  const temporary = values.upstream === undefined;
  const repo = values.upstream ?? mkdtempSync(join(tmpdir(), "pstack-upstream-"));
  let files;
  try {
    if (temporary) {
      execFileSync("git", ["-C", repo, "init", "-q"]);
      execFileSync("git", ["-C", repo, "fetch", "--depth=1", `${upstream}.git`, pin]);
    }
    files = packageFiles(sourceFiles(repo), skillsWithIntro(repo));
  } finally {
    if (temporary) rmSync(repo, { recursive: true, force: true });
  }

  mkdirSync(dirname(output), { recursive: true });
  mkdirSync(output);
  try {
    for (const [path, { data, executable }] of files) {
      const destination = join(output, path);
      mkdirSync(dirname(destination), { recursive: true });
      writeFileSync(destination, data, { flag: "wx" });
      chmodSync(destination, executable ? 0o755 : 0o644);
    }
  } catch (error) {
    rmSync(output, { recursive: true, force: true });
    throw error;
  }
  console.log(`Built ${files.size} files at ${output}`);
}

if (import.meta.main) main();
