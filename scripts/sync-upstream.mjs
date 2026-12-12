#!/usr/bin/env node

// Copies pstack/ and cursor-team-kit/ from one cursor/plugins commit into this repository, then regenerates the Antigravity tree.
//   node scripts/sync-upstream.mjs <full commit SHA | branch>   replace both folders with that commit's
//   node scripts/sync-upstream.mjs --check                        fail if either folder differs from scripts/upstream.json

import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = join(ROOT, "scripts", "upstream.json");
const REPOSITORY = "https://github.com/cursor/plugins";
const FOLDERS = ["pstack", "cursor-team-kit"];
// This repository's file inside pstack/, where upstream keeps its Claude Code adapter. Syncing keeps it and --check skips it.
const ADAPTER = "pstack/docs/harness/antigravity.md";

function git(cwd, args, env = {}) {
  return execFileSync("git", args, { cwd, env: { ...process.env, ...env }, encoding: "utf8" }).trim();
}

function scratch(prefix, use) {
  const dir = mkdtempSync(join(tmpdir(), prefix));
  try {
    return use(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// The git tree hash of the files under a folder that this repository would commit, so files git ignores, such as
// .DS_Store, don't count. Any changed byte, file mode, added file, or removed file changes it.
function treeOf(folder) {
  const dir = join(ROOT, folder);
  const paths = git(ROOT, ["ls-files", "-z", "-c", "-o", "--exclude-standard", "--deduplicate", "--", folder])
    .split("\0")
    .filter((path) => path && path !== ADAPTER && existsSync(join(ROOT, path)))
    .map((path) => relative(dir, join(ROOT, path)));
  return scratch("upstream-tree-", (repo) => {
    git(repo, ["init", "-q"]);
    const env = { GIT_DIR: join(repo, ".git"), GIT_WORK_TREE: dir };
    execFileSync("git", ["-c", "core.autocrlf=false", "add", "-f", "--pathspec-from-file=-", "--pathspec-file-nul"], {
      cwd: dir,
      env: { ...process.env, ...env },
      input: paths.join("\0"),
    });
    return git(dir, ["write-tree"], env);
  });
}

const ref = process.argv[2];

if (ref === "--check") {
  const source = JSON.parse(readFileSync(SOURCE, "utf8"));
  const drifted = FOLDERS.filter((folder) => treeOf(folder) !== source.trees[folder]);
  for (const folder of drifted)
    console.log(`FAIL ${folder}/ differs from ${folder}/ in cursor/plugins@${source.commit}`);
  if (drifted.length > 0) {
    console.log("Do not edit pstack/ or cursor-team-kit/ by hand. Run `node scripts/sync-upstream.mjs <commit>` to change it.");
    process.exit(1);
  }
  console.log(`pstack/ and cursor-team-kit/ match cursor/plugins@${source.commit}.`);
  process.exit(0);
}

if (!ref || ref.startsWith("-") || /^[0-9a-f]{7,39}$/.test(ref)) {
  console.error("Usage: node scripts/sync-upstream.mjs <full 40-character commit SHA | branch> | --check");
  process.exit(2);
}

const adapter = readFileSync(join(ROOT, ADAPTER));
const source = scratch("upstream-clone-", (clone) => {
  // A blobless shallow fetch with a sparse checkout downloads only the files under the two folders.
  git(clone, ["init", "-q"]);
  git(clone, ["fetch", "-q", "--depth=1", "--filter=blob:none", `${REPOSITORY}.git`, ref]);
  git(clone, ["sparse-checkout", "set", "--no-cone", ...FOLDERS.map((folder) => `/${folder}/`)]);
  git(clone, ["-c", "advice.detachedHead=false", "checkout", "-q", "FETCH_HEAD"]);
  const commit = git(clone, ["rev-parse", "FETCH_HEAD"]);
  const trees = {};
  for (const folder of FOLDERS) {
    trees[folder] = git(clone, ["rev-parse", `${commit}:${folder}`]);
    rmSync(join(ROOT, folder), { recursive: true, force: true });
    cpSync(join(clone, folder), join(ROOT, folder), { recursive: true });
    if (folder === "pstack") writeFileSync(join(ROOT, ADAPTER), adapter);
    if (treeOf(folder) !== trees[folder]) throw new Error(`${folder}/ did not copy exactly`);
  }
  return { repository: REPOSITORY, commit, folders: FOLDERS, trees };
});
writeFileSync(SOURCE, `${JSON.stringify(source, null, 2)}\n`);
console.log(`pstack/ and cursor-team-kit/ now match cursor/plugins@${source.commit}.`);
execFileSync(process.execPath, [join(ROOT, "scripts", "generate-pstack-harness-trees.mjs")], { stdio: "inherit" });
