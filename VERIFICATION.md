# Verification

Target: Antigravity CLI `1.5.29` on macOS with `AGY_CLI_DISABLE_AUTO_UPDATE=true`.

## agy-pstack 0.1.0

The tracked plugin, both clean TypeScript builds, and the isolated install matched across 629 paths, bytes, and executable bits. Strict validation and the hosted manifest schema passed. The CLI listed `pstack` `0.1.0` with 60 skills and two agents. The package digest is `5658d9cc68c21866eca4bfab4ff856e71605cc8229c4217655bb767ce00e042c`. A separate build on Node.js `22.18.0` produced the same package.

The pinned Claude Code and generated Antigravity trees agree on which 23 skills get an adaptor notice and on its position after the H1 in each one. None of the other 37 skills has a notice. All 60 skill headers preserve the upstream activation settings. The two adaptors have the same section headings and Cursor table entries.

## Upstream and package

Run these commands from the repository root to check the pinned upstream source and the tracked Antigravity tree.

```sh
export AGY_CLI_DISABLE_AUTO_UPDATE=true
agy --version
git ls-remote https://github.com/cursor/plugins.git refs/heads/main
git init -q upstream
git -C upstream fetch --depth=1 https://github.com/cursor/plugins.git "$(cat upstream.lock)"
git -C upstream checkout --detach FETCH_HEAD
(cd upstream && node scripts/generate-pstack-harness-trees.mjs --check)
(cd upstream && node scripts/check-pstack-docs.mjs)

mkdir -p .scratch
node scripts/build.ts --upstream upstream .scratch/harness-build-local
(umask 077; node scripts/build.ts .scratch/harness-build-remote)
agy plugin validate --strict "$PWD/harness/pstack/antigravity"
curl -fsSL https://antigravity.google/schemas/v1/plugin.json -o .scratch/plugin.schema.json
npx --yes ajv-cli@5 validate --spec=draft2020 --strict=false \
  -s .scratch/plugin.schema.json -d harness/pstack/antigravity/plugin.json

test_home=$(mktemp -d "$PWD/.scratch/install-v1529.XXXXXX")
HOME="$test_home" agy plugin list --json > .scratch/pre-install-v1529.json
HOME="$test_home" agy plugin install "$PWD/harness/pstack/antigravity"
HOME="$test_home" agy plugin list --json > .scratch/installed-v1529.json
node scripts/verify.ts --plugin-list .scratch/installed-v1529.json \
  harness/pstack/antigravity .scratch/harness-build-local .scratch/harness-build-remote
```

| Check | Result |
| --- | --- |
| Upstream checks | `harness/pstack is up to date`. Documentation check reported `0 problems`. HEAD was `c6a1d764ee9eb0308ee099e17c04e566c76128b9`. |
| Strict validation | Exit `0`. Generic icon note only. 60 skills, two agents, no rules, hooks, MCP servers, or sidecars. |
| Hosted JSON schema | `harness/pstack/antigravity/plugin.json valid`. |
| Install and list | Empty initial profile. One enabled plugin. All 60 skills and both agents matched the package files. |
| Clean builds and installed files | Exact match, including five executable files. The verifier resolved 310 distinct per-file relative targets in each copy. |

## Disposable probes

The fixture was a workspace plugin named `pstack-contract-probe` with explicit-only `port-probe` and `swarm` skills. Its skill bodies each returned a different marker that did not appear in the prompt. An extra probe used `agents/probe-reader.md`, configured as custom subagent only, with `model: inherit`, `tools: [read_file]`, `commandExecutionPolicy: "off"`, `inheritMcp: false`, and `inheritCustomizations: false`. It read `marker.txt`, whose value was not in the prompt.

Validate, install, and list the disposable plugin under a separate scratch home. For real sessions, put the fixture at `.agents/plugins/pstack-contract-probe` in a temporary workspace, then run:

```sh
for probe in port-probe pstack-contract-probe:port-probe pstack-contract-probe:swarm swarm; do
  agy --model gemini-4-hydrogen-low --print-timeout 35s --output-format stream-json \
    -p "/$probe Testing slash dispatch only. Do not start workers, edit files, or run commands."
done
agy --model gemini-4-hydrogen-low --print-timeout 35s --output-format stream-json \
  -p 'Run the disposable port probe. Use a matching skill only if the agent model can load it automatically. There is no slash command in this prompt.'
agy --model gemini-4-hydrogen-low --print-timeout 50s --output-format stream-json \
  -p 'Use invoke_subagent with installed custom type probe-reader. Ask the child to read marker.txt and return the exact text. Never read it yourself. Wait for the child. No edits or shell.'
agy --model gemini-4-hydrogen-low --print-timeout 50s --output-format stream-json \
  -p 'Use define_subagent to create transient-probe with only read_file, no MCP, and inherited model. Invoke it with invoke_subagent to read marker.txt and return the exact text. Never read it yourself. Wait for the child. No edits or shell.'
```

| Probe | Observed in `1.5.29` |
| --- | --- |
| Qualified and bare slash spellings | The loader listed `port-probe` and `swarm`. Both qualified requests expanded as plugin skills and returned their private markers. Neither bare request expanded as a plugin skill or returned its marker. |
| Explicit-only natural-language control | No plugin skill was expanded and the skill marker was absent. The model used the separately available probe agent instead. This is one negative control, not a test of every matching prompt. |
| Packaged role | Native `invoke_subagent` created a `probe-reader` child. The child supplied the marker using `read_file`. |
| Transient role | Native `define_subagent` succeeded, but the recorded call set only `Name` and `Description`. `invoke_subagent` created the transient child, which supplied the marker. The run did not establish an exact tool allowlist on the transient role. The packaged role has one in its documented YAML. |

Use the qualified spelling so pstack skills do not overlap with Antigravity’s own `/swarm`. The packaged and transient reader probes were experiments with the disposable plugin.

## Fresh sessions

The isolated install had no login. A headless invocation there returned `authentication failed or timed out` before opening a conversation. For runtime checks, the test copied the verified installed directory into `.agents/plugins/pstack` in a fresh, temporary workspace and used the existing authenticated CLI account. No global plugin was installed, removed, or updated by the test. Runtime scope was the CLI, not the App, IDE, Web, or Remote Agents.

The current test workspace contained `score.ts`:

```ts
export function score(base: number) {
  return base * 19 + 83;
}
```

Start each prompt in a new process in that workspace. The final sessions used:

```sh
settings=$(jq -cn --arg global "$HOME/.gemini/config/plugins" \
  '{toolPermission:"request-review",permissions:{deny:["read_file(" + $global + ")","write_file(*)","edit_file(*)","command(*)","mcp(*)"]}}')
agy --settings "$settings" --model gemini-4-hydrogen-low --print-timeout 75s \
  --output-format stream-json -p "$prompt"
```

The prompts were:

1. `/pstack:teach Explain score() in score.ts and give its exact return expression. Use only the How route. Use only the installed workspace plugin at <workspace>/.agents/plugins/pstack and this fixture. This session denies edits, writes, shell, and MCP; use the adaptor's read-only mapping. No scheduling.`
2. `Use the installed workspace plugin at <workspace>/.agents/plugins/pstack. Do not read score.ts yourself. Invoke the poteto-agent with this brief:`

   ```text
   Read <workspace>/.agents/plugins/pstack/skills/poteto-mode/worker.md before anything else.
   Read <workspace>/.agents/plugins/pstack/skills/poteto-mode/SKILL.md and its linked adaptor. Read <workspace>/score.ts and return its exact return expression. Use only those files. No writes, shell, or scheduling. Wait for the child.
   ```
An earlier unguarded probe resolved a pre-existing global plugin and is excluded. The current probes use exact workspace paths and deny global plugin reads.

In the first Teach run, the CLI expanded the skill, read How from the workspace plugin, and started a `research` child. The child read `score.ts` and reported `base * 19 + 83`. Its shell calls were denied by Antigravity. The parent also read the fixture and omitted the worker kickoff from its first delegation.

With an explicit reminder to follow the adaptor's kickoff, Teach put the kickoff first. The `research` child read `worker.md` before the fixture, and Antigravity again denied its shell calls. The separate `poteto-agent` run also read `worker.md` first, then read the skill, the adaptor, and the fixture. Both children reported the expected expression. Neither parent read the fixture in those runs.

## Unverified

App, IDE, Web, Remote Agents, runtime from the isolated profile’s global install path, scheduling, persistent automations, Comment Sicko edits, coding-delegate writes, child branch isolation, all workflow branches, and real downstream statechart runs. Exact per-role model IDs and effort, multi-vendor panels, and the Cursor webhook contract have no implemented mapping. See the [contract](CONTRACT.md) for scope and fallbacks.
