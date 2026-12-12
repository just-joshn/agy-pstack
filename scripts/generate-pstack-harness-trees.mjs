#!/usr/bin/env node

// Builds the Antigravity tree from cursor/plugins' pstack/ at the commit in scripts/upstream.json.
//   node scripts/generate-pstack-harness-trees.mjs                  write harness/pstack/
//   node scripts/generate-pstack-harness-trees.mjs --check          fail if harness/pstack/ is out of date
//   node scripts/generate-pstack-harness-trees.mjs --update <ref>   pin a cursor/plugins branch or full commit SHA, then write

import { execFileSync } from "node:child_process";
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, posix, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_FILE = join(ROOT, "scripts", "upstream.json");
// Skills copied once from cursor-team-kit, which is no longer maintained. They live only in the generated tree, which
// keeps them as they are. pstack's workflows call the first three, and control-ui names verify-this.
const TEAM_KIT_SKILLS = ["control-cli", "control-ui", "deslop", "verify-this"];
const OUT = join(ROOT, "harness", "pstack");
const TREE = "antigravity";
const ADAPTER = "docs/harness/antigravity.md";
const GUIDE = "docs/guide";
// The SKILL.md frontmatter fields Antigravity documents for plugin skills. Others, such as Cursor's icon, are dropped.
const SKILL_FIELDS = new Set(["name", "description", "disable-model-invocation", "license", "compatibility"]);
const SCHEMA = "https://antigravity.google/schemas/v1/plugin.json";
const COMMAND = "node scripts/generate-pstack-harness-trees.mjs";

// Upstream's pstack/ at the pinned commit, in a temporary clone that only downloads the files under pstack/.
const UPSTREAM = mkdtempSync(join(tmpdir(), "pstack-upstream-"));
process.on("exit", () => rmSync(UPSTREAM, { recursive: true, force: true }));
const git = (...args) => execFileSync("git", ["-C", UPSTREAM, ...args], { encoding: "utf8" }).trim();
const source = JSON.parse(readFileSync(SOURCE_FILE, "utf8"));
const update = process.argv.includes("--update") ? process.argv[process.argv.indexOf("--update") + 1] : undefined;
if (update !== undefined && (!update || update.startsWith("-") || /^[0-9a-f]{7,39}$/.test(update))) {
  console.log("FAIL --update takes a cursor/plugins branch, such as main, or a full 40-character commit SHA");
  process.exit(1);
}
git("init", "-q");
git("fetch", "-q", "--depth=1", "--filter=blob:none", `${source.repository}.git`, update ?? source.commit);
git("sparse-checkout", "set", "--no-cone", "/pstack/");
git("-c", "advice.detachedHead=false", "checkout", "-q", "FETCH_HEAD");
if (update !== undefined) {
  source.commit = git("rev-parse", "FETCH_HEAD");
  writeFileSync(SOURCE_FILE, `${JSON.stringify(source, null, 2)}\n`);
}
const { repository: GITHUB, commit: COMMIT } = source;
const PSTACK = join(UPSTREAM, "pstack");
const SKILLS = join(PSTACK, "skills");
// The adapter is maintained in the generated tree. It goes where upstream keeps its Claude Code adapter.
copyFileSync(join(OUT, TREE, ADAPTER), join(PSTACK, ADAPTER));
const LINK = /\]\(([^)\s]+)\)/g;
const INSTALL = "agy plugin install https://github.com/just-joshn/agy-pstack/tree/main/harness/pstack/antigravity";
// Upstream writes Claude Code's install and setup notes into these shared passages. The Antigravity tree carries
// Antigravity's in their place.
const HOST_TEXT = [
  {
    path: "README.md",
    claude: /^in claude code:\n[\s\S]*?^claude code installs a generated copy[^\n]*\n/m,
    antigravity: `in antigravity:

\`\`\`bash
${INSTALL}
\`\`\`

antigravity has no update command for a plugin installed from github, so pstack stays on the version you installed. to update, run the same \`agy plugin install\` command again. it replaces the installed copy.

antigravity prefixes plugin skills, so \`/poteto-mode\` is \`/pstack:poteto-mode\`. the [antigravity adapter](./${ADAPTER}) maps every other cursor name. in antigravity, \`/pstack:setup-pstack\` writes your model choices to \`~/.gemini/config/rules/pstack-models.md\`, and a step that needs a cursor-only feature, such as bugbot or automations, is skipped with a one-line note. the antigravity plugin also bundles \`deslop\`, \`control-cli\`, \`control-ui\`, and \`verify-this\` from \`cursor-team-kit\`, so you don't install anything else.

antigravity installs a generated copy of pstack, including this readme and the guide, from [\`harness/pstack/antigravity/\`](https://github.com/just-joshn/agy-pstack/tree/main/harness/pstack/antigravity) in [agy-pstack](https://github.com/just-joshn/agy-pstack). to change the antigravity copy, edit that repository's \`harness/pstack/${TREE}/${ADAPTER}\` or generator, run \`${COMMAND}\` from its root, and commit the result. ci fails while the generated copy is out of date.
`,
  },
  {
    path: `${GUIDE}/01-setup.md`,
    claude: /^In Claude Code, run [^\n]*\n/m,
    antigravity: `In Antigravity, run \`${INSTALL}\`. Antigravity prefixes plugin skills, so each command in this guide takes a \`pstack:\` prefix there, such as \`/pstack:setup-pstack\`, which writes its model rule to \`~/.gemini/config/rules/pstack-models.md\`. The [Antigravity adapter](../harness/antigravity.md) covers the other differences.\n`,
  },
  {
    path: "skills/poteto-help/SKILL.md",
    claude: /^pstack is built for Cursor, and it also installs in Claude Code [^\n]*\n/m,
    antigravity: `pstack is built for Cursor, and it also installs in Antigravity with \`${INSTALL}\`. There, each command takes a \`pstack:\` prefix, such as \`/pstack:poteto-mode\`. The [Antigravity adapter](../../${ADAPTER}) maps the Cursor names, and a step that needs a Cursor-only feature, such as Bugbot or Automations, is skipped with a one-line note.\n`,
  },
];

function hostText(path, text) {
  for (const passage of HOST_TEXT.filter((passage) => passage.path === path)) {
    if (text.match(new RegExp(passage.claude.source, "gm"))?.length !== 1)
      throw new Error(`${path}: expected one Claude Code passage matching ${passage.claude}`);
    text = text.replace(passage.claude, () => passage.antigravity);
  }
  return text;
}
const README = `# pstack harness tree

This folder is generated from \`pstack/\` in [cursor/plugins@${COMMIT.slice(0, 7)}](${GITHUB}/tree/${COMMIT}/pstack), the commit in \`scripts/upstream.json\`. Do not edit it by hand, except for \`${TREE}/${ADAPTER}\` and the ${TEAM_KIT_SKILLS.map((skill) => `\`${TREE}/skills/${skill}\``).join(", ")} skills, which are maintained here. The skills were copied once from cursor-team-kit.

Antigravity installs \`${TREE}/\`. The tree leaves out the rest of \`pstack/\`, such as \`pstack/automations\` and \`pstack/assets\`. A relative link to a pstack file that the tree leaves out points at that file in cursor/plugins at that commit instead.

After editing them, run \`${COMMAND}\` from the repository root and commit the result. To move to a newer pstack, run \`${COMMAND} --update main\`.
`;

const TERMS = [
  { key: "`Task`", re: /`Task`|\bTask (tool|subagent|call)/ },
  { key: "`AskQuestion`", re: /AskQuestion/ },
  { key: "todolist", re: /\btodo ?list\b/i },
  { key: "generalPurpose", re: /generalPurpose/ },
  { key: "poteto-agent", re: /poteto-agent/ },
  { key: "comment-sicko", re: /comment-sicko/ },
  { key: "`readonly: true`", re: /readonly: (true|false)|readonly\/Ask/ },
  { key: "`environment: \"cloud\"`", re: /environment: "(cloud|local)"/ },
  { key: "cloud_base_branch", re: /cloud_base_branch/ },
  { key: "`run_in_background: true`", re: /run_in_background/ },
  { key: "`resume`", re: /`resume`/ },
  { key: "`file_attachments`", re: /file_attachments/ },
  { key: "claude-", re: /\bclaude-[a-z]+-\d/ },
  { key: "grok-", re: /\bgrok-\d/ },
  { key: "gpt-", re: /\bgpt-\d/ },
  { key: "inherit-parent", re: /inherit-parent/ },
  { key: "pstack-models.mdc", re: /pstack-models\.mdc/ },
  { key: ".cursor/skills/", re: /\.cursor\/skills/ },
  { key: "~/.cursor/plugins/", re: /\.cursor\/plugins|\.cursor-plugin/ },
  { key: ".cursor/rules/", re: /\.cursor\/rules|always-applied rule/ },
  { key: "agent-transcripts", re: /agent-transcripts|\.cursor\/projects/ },
  { key: "cursor-team-kit", re: /cursor-team-kit/ },
  { key: "Cursor-only features", re: /Bugbot|Cursor [Aa]utomation|cursor\.(sh|com)\/automations|[Cc]loud [Aa]gent|built-in PR tool/ },
];
const ROUTE_KEY = "Run another pstack skill";
const SKILL_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (name === ".DS_Store" || name === "node_modules") return [];
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

function file(path) {
  return { bytes: readFileSync(path), executable: (statSync(path).mode & 0o111) !== 0 };
}

const skills = readdirSync(SKILLS).filter((name) => existsSync(join(SKILLS, name, "SKILL.md")));

function classify(skill) {
  const dir = join(SKILLS, skill);
  const others = skills.filter((name) => name !== skill).join("|");
  const route = new RegExp(`the \\*\\*(?<bold>${others})\\*\\* skill|\`/(?<command>${others})\``, "g");
  const linksToSkill = (line, name) => line.includes(`(../${name}/`);
  const namesBareSkill = (line) =>
    [...line.matchAll(route)].some(({ groups }) => !linksToSkill(line, groups.bold ?? groups.command));
  const usesCursorNames = new Set();
  for (const path of walk(dir).filter((path) => path.endsWith(".md"))) {
    const text = readFileSync(path, "utf8");
    for (const term of TERMS) if (term.re.test(text)) usesCursorNames.add(term.key);
    if (text.split("\n").some(namesBareSkill)) usesCursorNames.add(ROUTE_KEY);
  }
  const text = readFileSync(join(dir, "SKILL.md"), "utf8");
  const wrap = usesCursorNames.size > 0 && /^# /m.test(text);
  return { usesCursorNames, wrap };
}

const classes = new Map(skills.map((skill) => [skill, classify(skill)]));
const problems = [];
const users = new Map();
for (const [skill, { usesCursorNames, wrap }] of classes) {
  if (usesCursorNames.size > 0 && !wrap) problems.push(`skills/${skill}/SKILL.md uses Cursor names but has no H1`);
  for (const key of usesCursorNames) users.set(key, [...(users.get(key) ?? []), skill]);
  // Cursor runs a skill by its folder name and Antigravity lists it by its frontmatter `name`, so the two must match. The Agent Skills spec limits both to SKILL_NAME.
  const frontmatter = readFileSync(join(SKILLS, skill, "SKILL.md"), "utf8").match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const name = frontmatter.match(/^name:(.*)$/m)?.[1].trim().replace(/^(["'])(.*)\1$/, "$2");
  if (name !== skill) problems.push(`skills/${skill}/SKILL.md has name ${JSON.stringify(name ?? "")}, not its folder name ${skill}`);
  if (!SKILL_NAME.test(skill) || skill.length > 64) problems.push(`skills/${skill} is not lowercase words joined by hyphens, at most 64 characters`);
}
const adapter = readFileSync(join(PSTACK, ADAPTER), "utf8");
for (const [key, using] of users) {
  if (!adapter.includes(key)) problems.push(`Antigravity adapter has no row for ${key}, used by ${using.join(", ")}`);
}
for (const problem of problems) console.log(`FAIL ${problem}`);
if (problems.length > 0) process.exit(1);

// The pstack-relative path that a relative link in `from` points at, if that path exists.
function resolve(from, href) {
  const target = href.replace(/[#?].*/, "");
  if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target)) return undefined;
  const path = posix.join(posix.dirname(from), target).replace(/\/$/, "");
  return existsSync(join(PSTACK, path)) ? path : undefined;
}

function has(files, path) {
  return files.has(path) || [...files.keys()].some((key) => key.startsWith(`${path}/`));
}

function render() {
  // Skills read the adapter, the guide, and the README at runtime, so Antigravity never fetches them.
  const copies = [
    ...walk(SKILLS),
    ...walk(join(PSTACK, "agents")),
    ...walk(join(PSTACK, GUIDE)),
    join(PSTACK, ADAPTER),
    join(PSTACK, "README.md"),
  ];
  const files = new Map(copies.map((path) => [relative(PSTACK, path), file(path)]));
  for (const skill of TEAM_KIT_SKILLS)
    for (const path of walk(join(OUT, TREE, "skills", skill))) files.set(relative(join(OUT, TREE), path), file(path));
  for (const { path } of HOST_TEXT)
    files.get(path).bytes = Buffer.from(hostText(path, files.get(path).bytes.toString("utf8")));
  const line =
    `In Antigravity, read [the Antigravity adapter](../../${ADAPTER}) once per session before you follow this skill. ` +
    "It maps the Cursor names in pstack skills to Antigravity.";
  for (const [skill, { wrap }] of classes) {
    const path = `skills/${skill}/SKILL.md`;
    const text = files
      .get(path)
      .bytes.toString("utf8")
      .replace(/^---\n[\s\S]*?\n---\n/, (frontmatter) =>
        frontmatter.replace(/^(?!---)([A-Za-z_-]+):.*\n(?:[ \t].*\n)*/gm, (field, key) => (SKILL_FIELDS.has(key) ? field : "")),
      );
    files.get(path).bytes = Buffer.from(text);
    if (wrap) files.get(path).bytes = Buffer.from(text.replace(/^(# .*)\n+/m, `$1\n\n${line}\n\n`));
  }
  // Antigravity skips an agent whose model is a Cursor slug, offers every agent as a main agent unless told otherwise,
  // and has no is_background field.
  for (const [path, entry] of files) {
    if (!path.startsWith("agents/")) continue;
    const text = entry.bytes.toString("utf8").replace(/^model: .*$/m, "model: inherit").replace(/^is_background: .*\n/m, "");
    entry.bytes = Buffer.from(text.replace(/^(---\n[\s\S]*?)\n---/, "$1\nmainAgent: false\n---"));
  }
  files.set("LICENSE", file(join(PSTACK, "LICENSE")));
  // With the upstream Agent Plugins $schema, a server flag decides how Antigravity loads the plugin, so declare its own.
  const manifest = {
    ...JSON.parse(readFileSync(join(PSTACK, "plugin.json"), "utf8")),
    $schema: SCHEMA,
    repository: "https://github.com/just-joshn/agy-pstack",
  };
  files.set("plugin.json", { bytes: Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`), executable: false });
  for (const [path, entry] of files) {
    if (!path.endsWith(".md")) continue;
    const text = entry.bytes.toString("utf8").replace(LINK, (link, href) => {
      const target = resolve(path, href);
      if (!target || target.split("/")[0] === ".." || has(files, target)) return link;
      const kind = statSync(join(PSTACK, target)).isDirectory() ? "tree" : "blob";
      return `](${GITHUB}/${kind}/${COMMIT}/pstack/${target}${href.slice(href.search(/[#?]|$/))})`;
    });
    entry.bytes = Buffer.from(text);
  }
  return files;
}

// Antigravity installs only the tree, so a relative link that works from pstack/ has to work inside the tree too.
// Links to pstack files that the tree leaves out already point at GitHub, so a failure here is a link that leaves pstack/.
const files = render();
const rendered = new Map([["README.md", { bytes: Buffer.from(README), executable: false }]]);
const dangling = [];
for (const [path, entry] of files) {
  rendered.set(`${TREE}/${path}`, entry);
  if (!path.endsWith(".md")) continue;
  for (const [, href] of entry.bytes.toString("utf8").matchAll(LINK)) {
    const target = resolve(path, href);
    if (target && !has(files, target)) dangling.push(`harness/pstack/${TREE}/${path} links to ${href}, which is not in the tree`);
  }
}
for (const link of dangling) console.log(`FAIL ${link}`);
if (dangling.length > 0) process.exit(1);

if (process.argv.includes("--check")) {
  const onDisk = new Map(existsSync(OUT) ? walk(OUT).map((path) => [relative(OUT, path), file(path)]) : []);
  const drifted = [...new Set([...rendered.keys(), ...onDisk.keys()])].sort().filter((path) => {
    const [want, have] = [rendered.get(path), onDisk.get(path)];
    return !want || !have || !want.bytes.equals(have.bytes) || want.executable !== have.executable;
  });
  for (const path of drifted.slice(0, 20)) console.log(`harness/pstack/${path}`);
  if (drifted.length > 0) {
    console.log(`harness/pstack is out of date. Run \`${COMMAND}\` and commit the result.`);
    process.exit(1);
  }
  console.log("harness/pstack is up to date.");
} else {
  rmSync(OUT, { recursive: true, force: true });
  for (const [path, { bytes, executable }] of rendered) {
    mkdirSync(dirname(join(OUT, path)), { recursive: true });
    writeFileSync(join(OUT, path), bytes);
    chmodSync(join(OUT, path), executable ? 0o755 : 0o644);
  }
  const wrapped = [...classes.values()].filter(({ wrap }) => wrap).length;
  console.log(`${skills.length} skills, ${wrapped} SKILL.md files with the adapter line`);
}
