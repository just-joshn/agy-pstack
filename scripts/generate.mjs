import { chmodSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { deps, derivedFields, output, readEntry, readJson, root, walk, withUpstream } from "./upstream.mjs";
import { routeKey, terms } from "./terms.mjs";

const adapter = "docs/harness/antigravity.md";
const line = `In Antigravity, read [the Antigravity adapter](../../${adapter}) once per conversation before you follow this skill. It maps the Cursor names in pstack skills to Antigravity.`;
const linkPattern = /\]\(([^)\s]+)\)/g;
const agentTools = {
  "poteto-agent": [
    "read_file",
    "write_file",
    "edit_file",
    "run_command",
    "manage_task",
    "search_web",
    "update_steps",
    "invoke_subagent",
    "define_subagent",
    "manage_subagents",
    "send_message",
  ],
  "comment-sicko": [
    "read_file",
    "edit_file",
    "run_command",
    "manage_task",
    "search_web",
    "send_message",
  ],
};
const prompts = [
  "/agy-pstack:setup-pstack pick a reasoning budget and my models",
  "/agy-pstack:poteto-mode fix this bug: repro first, then fix and verify",
  "/agy-pstack:how does this subsystem work?",
];

function generate(upstream, check) {
  const pstack = join(upstream, "pstack");
  const kit = join(upstream, "cursor-team-kit");
  const files = new Map();
  const origins = new Map();
  function copy(source, path, origin) {
    if (files.has(path)) throw new Error(`Duplicate output: ${path}`);
    files.set(path, readEntry(source));
    if (origin) origins.set(path, origin);
  }
  const skills = readdirSync(join(pstack, "skills")).filter((name) =>
    existsSync(join(pstack, "skills", name, "SKILL.md")));
  for (const name of deps) {
    if (existsSync(join(pstack, "skills", name))) throw new Error(`Skill collision: ${name}`);
  }
  for (const path of walk(join(pstack, "skills"))) {
    copy(join(pstack, "skills", path), `skills/${path}`, pstack);
  }
  for (const name of deps) {
    for (const path of walk(join(kit, "skills", name))) {
      const rel = `skills/${name}/${path}`;
      copy(join(kit, rel), rel, kit);
    }
  }
  for (const path of walk(join(pstack, "docs/guide"))) {
    const rel = `docs/guide/${path}`;
    copy(join(pstack, rel), rel, pstack);
  }
  for (const path of ["README.md", "LICENSE", "assets/logo.png"]) copy(join(pstack, path), path, pstack);
  copy(join(kit, "LICENSE"), "licenses/cursor-team-kit-LICENSE");
  copy(join(root, "src/antigravity.md"), adapter);

  for (const path of walk(join(pstack, "agents")).map((file) => `agents/${file}`)) {
    copy(join(pstack, path), path);
    const entry = files.get(path);
    const text = entry.bytes.toString("utf8");
    const header = text.match(/^---\n([\s\S]*?)\n---(?=\n|$)/);
    const nameLine = header?.[1].match(/^name:.*$/m)?.[0];
    const descriptionLine = header?.[1].match(/^description:.*$/m)?.[0];
    if (!nameLine || !descriptionLine) throw new Error(`Invalid agent frontmatter: ${path}`);
    const agentName = nameLine.slice("name:".length).trim().replace(/^(["'])(.*)\1$/, "$2");
    const tools = agentTools[agentName];
    if (!tools) throw new Error(`No Antigravity tool allowlist configured for agent: ${agentName}`);
    const description = agentName === "poteto-agent"
      ? descriptionLine.replaceAll("Substituting `generalPurpose`", "Substituting `self`")
      : descriptionLine;
    let body = text.slice(header[0].length);
    if (agentName === "poteto-agent") {
      body = body
        .replaceAll("search `~/.cursor/plugins/`", "search `.agents/plugins/` and `~/.gemini/config/plugins/`")
        .replaceAll(".cursor-plugin/plugin.json", "plugin.json");
    }
    const frontmatter = [
      nameLine,
      description,
      "subagent: true",
      "mainAgent: false",
      "tools:",
      ...tools.map((tool) => `  - ${tool}`),
    ].join("\n");
    entry.bytes = Buffer.from(`---\n${frontmatter}\n---${body}`);
  }

  const adapterRows = files.get(adapter).bytes.toString("utf8").split("\n")
    .flatMap((row) => row.match(/^\|\s*([^|]+?)\s*\|/)?.[1] ?? []);
  const problems = [];
  let wrapped = 0;
  const allSkills = [...skills, ...deps].sort();
  for (const skill of allSkills) {
    const folder = `skills/${skill}/`;
    const path = `${folder}SKILL.md`;
    const entry = files.get(path);
    if (!entry) throw new Error(`Missing ${path}`);
    const text = entry.bytes.toString("utf8");
    const name = text.match(/^---\n([\s\S]*?)\n---/)?.[1].match(/^name:(.*)$/m)?.[1]
      .trim().replace(/^(["'])(.*)\1$/, "$2");
    if (name !== skill || skill.length > 64 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(skill)) {
      problems.push(`${path} has invalid name ${JSON.stringify(name)}`);
    }
    const others = allSkills.filter((name) => name !== skill).join("|");
    const route = new RegExp(`the \\*\\*(?<bold>${others})\\*\\* skill|\`/(?<command>${others})\``, "g");
    const used = new Set();
    for (const [path, { bytes }] of files) {
      if (!path.startsWith(folder) || !path.endsWith(".md")) continue;
      const content = bytes.toString("utf8");
      for (const [key, pattern] of terms) if (pattern.test(content)) used.add(key);
      if (content.split("\n").some((line) => [...line.matchAll(route)].some(({ groups }) =>
        !line.includes(`(../${groups.bold ?? groups.command}/`)))) used.add(routeKey);
    }
    for (const key of used) {
      if (key !== "Cursor-only features" && !adapterRows.some((row) => row.includes(key))) {
        problems.push(`Antigravity adapter has no row for ${key}, used by ${skill}`);
      }
      if (key === "Cursor-only features" && !files.get(adapter).bytes.includes(Buffer.from(`\n## ${key}\n`))) {
        problems.push(`Antigravity adapter has no section for ${key}, used by ${skill}`);
      }
    }
    if (!used.size) continue;
    if (!/^# /m.test(text)) problems.push(`${path} uses Cursor names but has no H1`);
    else {
      entry.bytes = Buffer.from(text.replace(/^(# .*)\n+/m, `$1\n\n${line}\n\n`));
      wrapped++;
    }
  }

  const sourceManifest = readJson(join(pstack, "plugin.json"));
  const manifest = {
    $schema: "https://antigravity.google/schemas/v1/plugin.json",
    name: "agy-pstack",
    displayName: "pstack",
    ...Object.fromEntries(derivedFields.map((field) => [field, sourceManifest[field]])),
    logo: "assets/logo.png",
    suggestedPrompts: prompts,
  };
  files.set("plugin.json", { bytes: Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`), executable: false });

  const has = (path) => files.has(path) || [...files.keys()].some((key) => key.startsWith(`${path}/`));
  for (const [path, entry] of files) {
    if (!path.endsWith(".md")) continue;
    const origin = origins.get(path) ?? pstack;
    const original = entry.bytes.toString("utf8");
    const rewritten = original.replace(linkPattern, (link, href) => {
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) return link;
      const local = href.replace(/[#?].*/, "");
      if (!local) return link;
      const target = posix.join(posix.dirname(path), local).replace(/\/$/, "");
      if (has(target)) return link;
      const source = join(origin, target);
      if (!existsSync(source)) return link;
      if (origin === pstack && target.split("/")[0] !== ".." && origins.has(path)) {
        const kind = statSync(source).isDirectory() ? "tree" : "blob";
        return `](https://github.com/cursor/plugins/${kind}/main/pstack/${target}${href.slice(local.length)})`;
      }
      problems.push(`${path} links to ${href}, which is not in the tree`);
      return link;
    });
    if (rewritten !== original) entry.bytes = Buffer.from(rewritten);
  }
  if (problems.length) {
    for (const problem of problems) console.error(`FAIL ${problem}`);
    process.exitCode = 1;
    return;
  }

  if (check) {
    const onDisk = new Set(existsSync(output) ? walk(output) : []);
    const drifted = [...new Set([...files.keys(), ...onDisk])].sort().filter((path) => {
      if (!files.has(path) || !onDisk.has(path)) return true;
      const { bytes, executable } = readEntry(join(output, path));
      const want = files.get(path);
      return !want.bytes.equals(bytes) || want.executable !== executable;
    });
    for (const path of drifted.slice(0, 20)) console.log(`agy-pstack/${path}`);
    if (drifted.length) throw new Error("agy-pstack is out of date. Run `node scripts/generate.mjs`.");
    console.log("agy-pstack is up to date.");
  } else {
    rmSync(output, { recursive: true, force: true });
    for (const [path, { bytes, executable }] of files) {
      const destination = join(output, path);
      mkdirSync(dirname(destination), { recursive: true });
      writeFileSync(destination, bytes);
      chmodSync(destination, executable ? 0o755 : 0o644);
    }
    console.log(`${allSkills.length} skills, ${wrapped} SKILL.md files with the adapter line`);
  }
}

withUpstream(generate, { allowCheck: true });
