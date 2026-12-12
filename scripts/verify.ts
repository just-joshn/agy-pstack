#!/usr/bin/env node
import { createHash } from "node:crypto";
import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { join, posix } from "node:path";
import { isDeepStrictEqual, parseArgs } from "node:util";
import { directories, localLinks, type Files } from "./build.ts";

function snapshot(root: string): Files {
  if (!lstatSync(root).isDirectory()) throw new Error(`Expected a package directory: ${root}`);
  const files: Files = new Map();
  function walk(parent: string) {
    for (const name of readdirSync(join(root, parent))) {
      const path = posix.join(parent, name);
      const absolute = join(root, path);
      const stats = lstatSync(absolute);
      if (stats.isDirectory()) {
        walk(path);
      } else if (stats.isFile()) {
        files.set(path, { data: readFileSync(absolute), executable: Boolean(stats.mode & 0o111) });
      } else {
        throw new Error(`Unexpected non-regular file: ${absolute}`);
      }
    }
  }
  walk("");
  return files;
}

function check(root: string, files: Files) {
  const existing = directories(files);
  const missing = [];
  let links = 0;
  for (const [path, { data }] of files) {
    if (!path.endsWith(".md")) continue;
    for (const target of localLinks(path, data.toString("utf8"))) {
      if (!files.has(target) && !existing.has(target)) missing.push(`${path} -> ${target}`);
      links++;
    }
  }
  if (missing.length) throw new Error(`Broken local links in ${root}: ${missing.join(", ")}`);

  const digest = createHash("sha256");
  let executables = 0;
  for (const path of [...files.keys()].sort()) {
    const { data, executable } = files.get(path)!;
    if (executable) executables++;
    digest.update(`${path}\0${executable ? "x" : "-"}`);
    digest.update(createHash("sha256").update(data).digest());
  }
  console.log(`${root}: ${files.size} files, ${executables} executables, ${links} local references, SHA-256 ${digest.digest("hex")}`);
}

function main() {
  const { values, positionals } = parseArgs({
    options: { "plugin-list": { type: "string" }, help: { type: "boolean", short: "h" } },
    allowPositionals: true,
  });
  const usage = "Usage: node scripts/verify.ts [--plugin-list <agy-list-json>] <package-directory> [<comparison-directory> ...]";
  if (values.help) {
    console.log(usage);
    return;
  }
  if (positionals.length === 0) throw new Error(usage);
  const [root, ...comparisons] = positionals;
  const files = snapshot(root);
  const manifestFile = files.get("plugin.json");
  if (!manifestFile) throw new Error(`No plugin.json in ${root}`);
  const manifest = JSON.parse(manifestFile.data.toString("utf8"));
  check(root, files);
  if (values["plugin-list"]) {
    const entries = JSON.parse(readFileSync(values["plugin-list"], "utf8"));
    if (!Array.isArray(entries) || entries.length !== 1) {
      throw new Error("Expected exactly one plugin in the isolated CLI profile");
    }
    const [entry] = entries;
    if (!entry || typeof entry.path !== "string") throw new Error("Missing installed plugin path");
    for (const field of ["name", "version"]) {
      if (manifest[field] !== entry[field]) throw new Error(`Installed ${field} differs: ${entry[field]}`);
    }
    if (entry.enabled !== true) throw new Error("Plugin is disabled");
    const paths = [...files.keys()].sort();
    const components = {
      skills: paths.flatMap((path) => /^skills\/([^/]+)\/SKILL\.md$/.exec(path)?.[1] ?? []),
      agents: paths.flatMap((path) => /^agents\/([^/]+)\.md$/.exec(path)?.[1] ?? []),
      rules: [], hooks: [], mcpServers: [], sidecars: [],
    };
    for (const [field, names] of Object.entries(components)) {
      const installed = entry[field] ?? [];
      if (!Array.isArray(installed) || !isDeepStrictEqual([...installed].sort(), names.sort())) {
        throw new Error(`Loader inventory differs for ${field}: ${JSON.stringify(installed)}`);
      }
    }
    console.log("Installed Antigravity component inventory matches");
    comparisons.push(entry.path);
  }

  for (const directory of comparisons) {
    const other = snapshot(directory);
    const paths = new Set([...files.keys(), ...other.keys()]);
    const differences = [...paths].filter((path) => {
      const a = files.get(path);
      const b = other.get(path);
      return !a || !b || a.executable !== b.executable || !a.data.equals(b.data);
    });
    if (differences.length) {
      throw new Error(`Different paths, bytes, or executable bits in ${directory}: ${differences.sort().join(", ")}`);
    }
    check(directory, other);
  }
}

main();
