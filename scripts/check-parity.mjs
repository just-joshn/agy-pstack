import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, posix } from "node:path";
import { isDeepStrictEqual as equal } from "node:util";
import { deps, derivedFields, output, readEntry, readJson, root, walk, withUpstream } from "./upstream.mjs";
import { routeKey, terms } from "./terms.mjs";

const oldAdapter = "docs/harness/claude-code.md";
const newAdapter = "docs/harness/antigravity.md";
const claudeLine = "In Claude Code, read [the Claude Code adapter](../../docs/harness/claude-code.md) once per session before you follow this skill. It maps the Cursor names in pstack skills to Claude Code.";
const agyLine = "In Antigravity, read [the Antigravity adapter](../../docs/harness/antigravity.md) once per conversation before you follow this skill. It maps the Cursor names in pstack skills to Antigravity.";
const repoAdapter = "https://github.com/cursor/plugins/blob/main/pstack/docs/harness/claude-code.md";
const hasLine = (bytes, line) => bytes.toString("utf8").split("\n").includes(line);
const stripLine = (bytes, line, path) => path.endsWith("/SKILL.md")
  ? Buffer.from(bytes.toString("utf8").replace(`\n\n${line}\n\n`, "\n\n"))
  : bytes;
const hasPrefix = (path, prefix) => path.startsWith(`${prefix}/`);

function sections(text) {
  const headings = new Map();
  let name;
  for (const line of text.split("\n")) {
    if (line.startsWith("## ")) {
      name = line.slice(3).trim();
      headings.set(name, new Set());
    }
    const key = /^\|\s*([^|]+?)\s*\|/.exec(line)?.[1];
    if (name && key && !/^(Cursor|:?-+:?)$/.test(key)) headings.get(name).add(key);
  }
  return headings;
}

function schemaErrors(value, schema, path = "plugin.json") {
  if (schema.oneOf) return schema.oneOf.filter((rule) => !schemaErrors(value, rule, path).length).length === 1
    ? [] : [`${path} does not match exactly one allowed form`];
  const type = Array.isArray(value) ? "array" : value === null ? "null" : typeof value;
  if (type !== schema.type) return [`${path} must be ${schema.type}`];
  if (type === "string" && schema.pattern && !new RegExp(schema.pattern).test(value)) {
    return [`${path} does not match ${schema.pattern}`];
  }
  if (type === "array") {
    if (value.length > schema.maxItems) return [`${path} has more than ${schema.maxItems} items`];
    return value.flatMap((item, i) => schemaErrors(item, schema.items, `${path}[${i}]`));
  }
  if (type !== "object") return [];
  return [
    ...(schema.required ?? []).filter((key) => !Object.hasOwn(value, key)).map((key) => `${path}.${key} is required`),
    ...Object.entries(value).flatMap(([key, item]) => {
      const rule = Object.hasOwn(schema.properties ?? {}, key) ? schema.properties[key] : schema.additionalProperties;
      if (rule === false) return [`${path}.${key} is not allowed`];
      return rule ? schemaErrors(item, rule, `${path}.${key}`) : [];
    }),
  ];
}

function checkParity(upstream) {
  const claudeDir = join(upstream, "harness/pstack/claude-code");
  const cursorDir = join(upstream, "pstack");
  const kitDir = join(upstream, "cursor-team-kit");
  const shipped = new Set(existsSync(output) ? walk(output) : []);
  const claude = walk(claudeDir);
  const classifications = new Map();
  const rows = [];
  const details = [];
  const report = (check, counts, issues, skipped = false) => {
    const result = skipped ? "SKIP" : issues.length ? "FAIL" : "PASS";
    rows.push([check, result, counts]);
    console.log(`${result} ${check}: ${counts}`);
    for (const issue of issues) console.log(`  ${issue}`);
    if (issues.length) {
      process.exitCode = 1;
      details.push(`### ${check}\n\n${issues.map((issue) => `- ${issue}`).join("\n")}`);
    }
  };

  const manifestPaths = new Set(["plugin.json", ".claude-plugin/plugin.json"]);
  const mapPath = (path) => path === oldAdapter ? newAdapter : manifestPaths.has(path) ? "plugin.json" : path;
  const allow = new Map([
    ["assets/logo.png", "Antigravity plugin logo"],
    ["licenses/cursor-team-kit-LICENSE", "License for the bundled dependencies"],
  ]);
  for (const dep of deps) {
    for (const path of walk(join(kitDir, "skills", dep))) {
      allow.set(`skills/${dep}/${path}`, `Bundled cursor-team-kit skill: ${dep}`);
    }
  }
  const mapped = new Set(claude.map(mapPath));
  const missing = [...mapped, ...allow.keys()].filter((path) => !shipped.has(path));
  const extras = [...shipped].filter((path) => !mapped.has(path));
  report("Claude file set", `${claude.length} Claude files; ${mapped.size} counterparts; ${extras.length} extras`,
    [...missing.map((path) => `Missing ${path}`), ...extras.filter((path) => !allow.has(path)).map((path) => `Unexpected ${path}`)]);
  for (const path of extras) classifications.set(path, allow.get(path) ?? "Unexpected extra");

  let identical = 0;
  let adapterLine = 0;
  let adapterHref = 0;
  const contentIssues = [];
  for (const path of mapped) {
    if (path === "plugin.json" || path === newAdapter || hasPrefix(path, "agents")) {
      classifications.set(path, path === newAdapter ? "Antigravity adapter" : path === "plugin.json" ? "Antigravity manifest" : "Converted agent");
      continue;
    }
    if (!shipped.has(path)) {
      contentIssues.push(`Missing ${path}`);
      continue;
    }
    const a = readEntry(join(claudeDir, path));
    const b = readEntry(join(output, path));
    const left = stripLine(a.bytes, claudeLine, path);
    const right = stripLine(b.bytes, agyLine, path);
    let classification;
    if (a.executable !== b.executable) contentIssues.push(`${path}: executable bit differs`);
    if (a.bytes.equals(b.bytes)) {
      identical++;
      classification = "Byte-identical";
    } else if (left.equals(right)) {
      adapterLine++;
      classification = "Identical after adapter line";
    } else if (path.endsWith(".md") && left.includes(Buffer.from("claude-code.md")) &&
        right.equals(Buffer.from(left.toString("utf8").replace(/\]\(([^)\s]+)\)/g, (link, href) =>
          posix.normalize(posix.join(posix.dirname(path), href.split(/[?#]/)[0])) === oldAdapter
            ? `](${repoAdapter}${href.slice(href.search(/[?#]|$/))})` : link)))) {
      adapterHref++;
      classification = "Claude adapter href rewritten to GitHub";
      if (hasLine(a.bytes, claudeLine)) classification += "; adapter line replaced";
    } else {
      contentIssues.push(`${path}: content differs`);
      classification = "Content differs";
    }
    classifications.set(path, classification);
  }
  report("Claude content", `${identical} byte-identical; ${adapterLine} identical after adapter line; ${adapterHref} with required Claude adapter href rewrite`, contentIssues);

  const wrappedClaude = claude.filter((path) => path.endsWith("/SKILL.md") &&
    hasLine(readFileSync(join(claudeDir, path)), claudeLine));
  const wrappedAgy = [...shipped].filter((path) => path.endsWith("/SKILL.md") &&
    hasLine(readFileSync(join(output, path)), agyLine));
  const wrappedPstack = wrappedAgy.filter((path) => !deps.some((dep) => hasPrefix(path, `skills/${dep}`)));
  report("Wrapped skills", `${wrappedClaude.length} Claude; ${wrappedPstack.length} Antigravity pstack; ${wrappedAgy.length - wrappedPstack.length} bundled`,
    [...wrappedClaude.filter((path) => !wrappedPstack.includes(path)).map((path) => `Missing adapter line: ${path}`),
      ...wrappedPstack.filter((path) => !wrappedClaude.includes(path)).map((path) => `Unexpected adapter line: ${path}`)]);

  const agents = walk(join(cursorDir, "agents")).map((path) => `agents/${path}`);
  const expectedTools = {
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
  const agentIssues = [];
  for (const path of agents) {
    if (!shipped.has(path)) {
      agentIssues.push(`Missing ${path}`);
      continue;
    }
    const source = readFileSync(join(cursorDir, path), "utf8");
    const actual = readFileSync(join(output, path), "utf8");
    const header = (text) => /^---\n([\s\S]*?)\n---(?=\n|$)/.exec(text);
    const old = header(source);
    const next = header(actual);
    const nameLine = old?.[1].match(/^name:.*$/m)?.[0];
    const descLine = old?.[1].match(/^description:.*$/m)?.[0];
    const agentName = nameLine?.slice("name:".length).trim().replace(/^(["'])(.*)\1$/, "$2");
    const tools = expectedTools[agentName];
    const expectedDesc = agentName === "poteto-agent"
      ? descLine?.replaceAll("Substituting `generalPurpose`", "Substituting `self`")
      : descLine;
    const expectedHeader = tools && nameLine && expectedDesc
      ? [nameLine, expectedDesc, "subagent: true", "mainAgent: false", "tools:", ...tools.map((t) => `  - ${t}`)]
      : null;
    if (!next || !expectedHeader || !equal(next[1].split("\n"), expectedHeader)) {
      agentIssues.push(`${path}: incorrect frontmatter`);
    }
    let expectedBody = old ? source.slice(old[0].length) : null;
    if (expectedBody !== null && agentName === "poteto-agent") {
      expectedBody = expectedBody
        .replaceAll("search `~/.cursor/plugins/`", "search `.agents/plugins/` and `~/.gemini/config/plugins/`")
        .replaceAll(".cursor-plugin/plugin.json", "plugin.json");
    }
    if (!old || !next || expectedBody !== actual.slice(next[0].length)) {
      agentIssues.push(`${path}: prompt body differs`);
    }
  }
  report("Agent parity", `${agents.length - new Set(agentIssues.map((issue) => issue.split(":")[0])).size} of ${agents.length} agents checked without differences`, agentIssues);

  const sources = new Map();
  for (const prefix of ["skills", "docs/guide"]) {
    for (const path of walk(join(cursorDir, prefix))) sources.set(`${prefix}/${path}`, cursorDir);
  }
  for (const [path] of allow) {
    if (hasPrefix(path, "skills")) sources.set(path, kitDir);
  }
  const sourceIssues = [];
  let normalized = 0;
  const normalizeLinks = (bytes) => bytes.toString("utf8").replace(/\]\([^)\r\n]*\)/g, "]()");
  for (const [path, dir] of sources) {
    if (!shipped.has(path)) {
      sourceIssues.push(`Missing ${path}`);
      continue;
    }
    const source = readEntry(join(dir, path));
    const actual = readEntry(join(output, path));
    const clean = stripLine(actual.bytes, agyLine, path);
    if (source.executable !== actual.executable) sourceIssues.push(`${path}: executable bit differs`);
    if (!source.bytes.equals(clean)) {
      if (path.endsWith(".md") && normalizeLinks(source.bytes) === normalizeLinks(clean)) normalized++;
      else sourceIssues.push(`${path}: content differs`);
    }
  }
  report("Cursor plugin content", `${sources.size} skill and guide files; ${normalized} needed href normalization; ${agents.length} agents checked separately`, sourceIssues);

  const coverageIssues = [];
  const oldSections = sections(readFileSync(join(claudeDir, oldAdapter), "utf8"));
  const newSections = sections(shipped.has(newAdapter) ? readFileSync(join(output, newAdapter), "utf8") : "");
  for (const [section, keys] of oldSections) {
    if (!newSections.has(section)) coverageIssues.push(`Missing section: ${section}`);
    for (const key of keys) {
      if (!newSections.get(section)?.has(key)) coverageIssues.push(`${section}: missing row ${key}`);
    }
  }
  const used = new Set();
  const skillNames = [...sources.keys()].flatMap((path) => /^skills\/([^/]+)\/SKILL\.md$/.exec(path)?.[1] ?? []);
  for (const [path, dir] of sources) {
    if (!shipped.has(path) || !hasPrefix(path, "skills") || !path.endsWith(".md")) continue;
    const skill = path.split("/")[1];
    for (const text of [readFileSync(join(dir, path), "utf8"), stripLine(readFileSync(join(output, path)), agyLine, path).toString("utf8")]) {
      for (const [key, re] of terms) if (re.test(text)) used.add(key);
      if (text.split("\n").some((line) => skillNames.some((name) => name !== skill &&
          (line.includes(`the **${name}** skill`) || line.includes(`\`/${name}\``)) &&
          !line.includes(`(../${name}/`)))) used.add(routeKey);
    }
  }
  const newKeys = [...newSections.values()].flatMap((keys) => [...keys]);
  for (const key of used) {
    if (!newSections.has(key) && !newKeys.some((row) => row.includes(key))) coverageIssues.push(`Missing used term: ${key}`);
  }
  const rowCount = [...oldSections.values()].reduce((sum, keys) => sum + keys.size, 0);
  report("Adapter coverage", `${oldSections.size} Claude sections; ${rowCount} Claude rows; ${used.size} used keys`, coverageIssues);

  const manifestIssues = [];
  try {
    const manifest = readJson(join(output, "plugin.json"));
    const schema = readJson(join(root, "scripts/plugin.schema.json"));
    manifestIssues.push(...schemaErrors(manifest, schema));
    const expected = {
      $schema: schema.$id,
      name: "agy-pstack",
      displayName: "pstack",
      logo: "assets/logo.png",
      suggestedPrompts: [
        "/agy-pstack:setup-pstack pick a reasoning budget and my models",
        "/agy-pstack:poteto-mode fix this bug: repro first, then fix and verify",
        "/agy-pstack:how does this subsystem work?",
      ],
    };
    const source = readJson(join(cursorDir, "plugin.json"));
    for (const field of derivedFields) expected[field] = source[field];
    for (const [key, value] of Object.entries(expected)) {
      if (!Object.hasOwn(manifest, key) || !equal(manifest[key], value)) manifestIssues.push(`${key}: differs from expected value`);
    }
    for (const key of Object.keys(manifest)) {
      if (!Object.hasOwn(expected, key)) manifestIssues.push(`${key}: unexpected field`);
    }
  } catch (error) {
    manifestIssues.push(error.message);
  }
  report("Manifest", `${derivedFields.length} upstream fields; 5 Antigravity fields; ${manifestIssues.length} issues`, manifestIssues);

  const validation = spawnSync("agy", ["plugin", "validate", "--strict", "--json", "agy-pstack"], { cwd: root, encoding: "utf8" });
  let validationOutput;
  if (validation.error?.code === "ENOENT") {
    report("agy strict validation", "agy not on PATH", [], true);
  } else {
    const issues = [];
    let findings = [];
    try {
      validationOutput = JSON.parse(validation.stdout);
      if (!Array.isArray(validationOutput.findings)) throw new Error("Validation JSON has no findings array.");
      findings = validationOutput.findings;
    } catch (error) {
      issues.push(error.message);
      validationOutput = validation.stdout || validation.stderr;
    }
    if (validation.status !== 0) issues.push(`Validation exit status: ${validation.status ?? validation.error?.message ?? validation.signal}`);
    const bad = findings.filter((finding) => ["error", "warning"].includes(finding.severity));
    issues.push(...bad.map((finding) => JSON.stringify(finding)));
    report("agy strict validation", `${findings.length} findings; ${bad.length} errors or warnings`, issues);
  }

  const table = rows.map((row) => `| ${row.join(" | ")} |`).join("\n");
  const perFile = [...classifications].sort(([a], [b]) => a.localeCompare(b))
    .map(([path, classification]) => `| \`${path}\` | ${classification} |`).join("\n");
  const validationDetail = validationOutput === undefined ? "" :
    `\n\n## agy validation output\n\n\`\`\`json\n${JSON.stringify(validationOutput, null, 2)}\n\`\`\``;
  writeFileSync(join(root, "PARITY.md"), `# Plugin parity\n\n| Check | Result | Counts |\n| --- | --- | --- |\n${table}${details.length ? `\n\n${details.join("\n\n")}` : ""}${validationDetail}\n\n## File classifications\n\n| File | Classification |\n| --- | --- |\n${perFile}\n`);
}

withUpstream(checkParity);
