import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("../", import.meta.url));
export const output = join(root, "agy-pstack");
export const deps = ["deslop", "control-cli", "control-ui"];
export const derivedFields = ["version", "description", "author", "homepage", "repository", "license", "keywords"];
export const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

export function withUpstream(run, { allowCheck = false } = {}) {
  const { repository, commit } = readJson(join(root, "upstream.json"));
  let directory = process.env.AGY_PSTACK_UPSTREAM;
  let check = false;
  let temporary;
  try {
    const args = process.argv.slice(2);
    while (args.length) {
      const arg = args.shift();
      if (arg === "--upstream" && args[0] && !args[0].startsWith("--")) directory = args.shift();
      else if (arg === "--check" && allowCheck) check = true;
      else throw new Error(`Invalid argument: ${arg}`);
    }
    if (!directory) {
      temporary = mkdtempSync(join(tmpdir(), "agy-pstack-"));
      directory = join(temporary, "plugins");
      execFileSync("git", ["clone", "--no-checkout", repository, directory], { stdio: "inherit" });
      execFileSync("git", ["-C", directory, "checkout", "--detach", commit], { stdio: "inherit" });
    }
    directory = resolve(directory);
    const head = execFileSync("git", ["-C", directory, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
    if (head !== commit) throw new Error(`${directory} has HEAD ${head}; expected ${commit}`);
    run(directory, check);
  } catch (error) {
    console.error(`FAIL ${error.message}`);
    process.exitCode = 1;
  } finally {
    if (temporary) rmSync(temporary, { recursive: true, force: true });
  }
}

export function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if ([".DS_Store", "node_modules"].includes(entry.name)) return [];
    if (entry.isDirectory()) return walk(join(directory, entry.name)).map((path) => `${entry.name}/${path}`);
    if (!entry.isFile()) throw new Error(`Not a regular file: ${join(directory, entry.name)}`);
    return [entry.name];
  }).sort();
}

export function readEntry(path) {
  return { bytes: readFileSync(path), executable: Boolean(statSync(path).mode & 0o111) };
}
