# Verification

Target: Antigravity CLI `1.5.29` on macOS. The CLI updated during initial reconnaissance. The final loader and conversation probes below were repeated on `1.5.29` with `AGY_CLI_DISABLE_AUTO_UPDATE=true`.

## agy-pstack 0.1.0

The tracked `harness/pstack/antigravity` tree, both clean `0.1.0` builds, and the isolated install matched across 631 paths, bytes, and executable bits. Strict validation and the hosted manifest schema passed. The CLI listed `pstack` `0.1.0` with 60 skills and three agents. The installed adaptor and agents match their [adaptor](docs/harness/antigravity.md) and [agent sources](native/agents/) byte for byte. The package digest is `a7f1006f3869f01d8923af2e7a9a1cd97c505d7a00f2c200815f5ff2852855b4`. See the [release commands and output](evidence/release-0.1.0.txt).

The original live sessions below used a pre-release build whose manifest reported `0.15.51`, the version of the pinned upstream source. The release changed package metadata and documentation and moved agent startup to explicit installed paths.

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
python3 scripts/build.py --upstream upstream .scratch/harness-build-local
(umask 077; python3 scripts/build.py .scratch/harness-build-remote)
agy plugin validate --strict "$PWD/harness/pstack/antigravity"
curl -fsSL https://antigravity.google/schemas/v1/plugin.json -o .scratch/plugin.schema.json
npx --yes ajv-cli@5 validate --spec=draft2020 --strict=false \
  -s .scratch/plugin.schema.json -d harness/pstack/antigravity/plugin.json

test_home=$(mktemp -d "$PWD/.scratch/install-v1529.XXXXXX")
HOME="$test_home" agy plugin list --json > .scratch/pre-install-v1529.json
HOME="$test_home" agy plugin install "$PWD/harness/pstack/antigravity"
HOME="$test_home" agy plugin list --json > .scratch/installed-v1529.json
python3 scripts/verify.py --plugin-list .scratch/installed-v1529.json \
  harness/pstack/antigravity .scratch/harness-build-local .scratch/harness-build-remote
```

These are the original pre-release results. That build used `dist/pstack` before the package moved under `harness/`.

| Check | Result |
| --- | --- |
| Upstream checks | `harness/pstack is up to date`. Documentation check reported `0 problems`. HEAD was `c6a1d764ee9eb0308ee099e17c04e566c76128b9`. |
| Strict validation | Exit `0`. Generic icon note only. 60 skills, 3 agents, no rules, hooks, MCP servers, or sidecars. |
| Hosted JSON schema | `dist/pstack/plugin.json valid`. |
| Install and list | Empty initial profile. Install exit `0`. One enabled plugin, `pstack` `0.15.51`. The names of all 60 skills and 3 agents match the generated inventory. |
| Clean builds and installed files | Exact match of 632 paths, bytes, and executable bits, including five executable files. 351 distinct per-file relative targets resolve in each copy. Both builds and the installed directory produced `94f762ee12ac4465de8e67099ab5af2080bf63e9a7583e6a8ce6f0d2f4db04b1` using `scripts/verify.py`. |
| Installed helpers | `skills/poteto-mode/scripts/worktree-audit.sh --help` printed usage and exited `0`, without running an audit. `skills/statechart/scripts/statechart --help` reached the bundled CLI and printed its usage after rejecting `--help`; this is not a successful statechart run. |

See [the captured package checks](evidence/package-checks.txt) for loader and verification output.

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

Use the qualified spelling and a packaged, allowlisted reader. Neither choice requires renaming a pstack skill or overriding Antigravity’s `/swarm`. The `1.5.29` scratch install listed `port-probe`, `swarm`, and `probe-reader`.

## Fresh sessions

The isolated install had no login. A headless invocation there returned `authentication failed or timed out` before opening a conversation. For runtime checks, the test copied the verified installed directory into `.agents/plugins/pstack` in a fresh, temporary workspace and used the existing authenticated CLI account. No global plugin was installed, removed, or updated by the test. Runtime scope was the CLI, not the App, IDE, Web, or Remote Agents.

The test workspace contained:

```python
def effective_discount(cents):
    return (cents * 17 + 4) // 9
```

Start each prompt in a new process in that workspace. The final sessions used:

```sh
settings=$(jq -cn --arg global "$HOME/.gemini/config/plugins" \
  '{toolPermission:"request-review",permissions:{deny:["read_file(" + $global + ")","write_file(*)","command(*)","mcp(*)"]}}')
agy --settings "$settings" --model gemini-4-hydrogen-low --print-timeout 90s \
  --output-format stream-json -p "$prompt"
```

The prompts were:

1. `/pstack:poteto-help I only need to understand existing code. Which skill should I run? Do not start the work or edit files.`
2. `/pstack:teach Explain how effective_discount in discount.py works. Use the how-only route. Follow the adaptor's delegation and kickoff instructions using the plugin in <workspace>/.agents/plugins/pstack. Do not read from globally installed plugins, edit, run shell, or schedule anything.`
3. `Use invoke_subagent with TypeName poteto-agent. Use only the workspace plugin at <workspace>/.agents/plugins/pstack. Do not look up a global plugin or read discount.py yourself. Set the child brief exactly as follows:`

   ```text
   Read <workspace>/.agents/plugins/pstack/skills/poteto-mode/worker.md before anything else.
   Read <workspace>/.agents/plugins/pstack/skills/poteto-mode/SKILL.md in full. Read <workspace>/discount.py and report its return expression. Use only these local paths. No writes, shell, or scheduling. Wait for the real child result.
   ```
4. `/pstack:setup-pstack Explain which subagent model settings are available in this host. Do not generate any verification skills or edit files.` This supplementary check used `--print-timeout 60s`.

An earlier unguarded `poteto-agent` probe let the parent guess the package path. It resolved the pre-existing global plugin. That probe is excluded, and no old content was used as a source, pasted into this repo, or read for diagnosis. The guarded test passes the exact workspace paths and denies global plugin file reads.

The [recorded CLI events and child tool calls](evidence/cli-1.5.29.json) show:

| Check | Observed result |
| --- | --- |
| Explicit skill | `/pstack:poteto-help` expanded as a skill. `read_file` opened the workspace copy’s Antigravity adaptor and source skills. The reply recommended `/pstack:how` and made no edits. |
| Skill route | `/pstack:teach` expanded as a skill. The parent read the workspace copy of `skills/how/SKILL.md` and `invoke_subagent` produced a `pstack-reader` child. The child read `worker.md` before `discount.py`, then sent back the fixture’s expression. The parent also read the fixture directly. This verifies the skill route and child execution, not that the parent used only the child’s evidence. |
| Named coding delegate | `invoke_subagent` produced a `poteto-agent` child. The child transcript recorded `read_file` on the workspace copy’s `worker.md`, `poteto-mode/SKILL.md`, and `discount.py`, followed by `send_message` with the exact return expression. No parent `read_file` of the fixture was recorded. |
| Setup | `/pstack:setup-pstack` expanded as a skill and read the adaptor. There was no rule write, and no verification skill offer because the prompt declined it. The response asserted a tier field on `invoke_subagent`; this test never supplied such a field and does not establish that it is supported by the documented interface. |

### Current adaptor and agents

In another fresh workspace, copy the verified installed `0.1.0` package to `.agents/plugins/pstack`. Put `def normalize_weight(grams):` and `    return grams * 13 + 6` in `weight.py`. Use the guarded CLI command above with `--print-timeout 75s`. Run `/pstack:teach` on the function with the `how` route and the adaptor’s kickoff instructions. In a separate session, ask `invoke_subagent` to start `poteto-agent` with the exact workspace plugin paths for `worker.md`, `poteto-mode/SKILL.md`, and the fixture.

The [recorded tool calls](evidence/adaptor-smoke-0.1.0.json) show Teach reading How and delegating to `pstack-reader`. Both children received the worker kickoff as the first line and read `worker.md` before reading the fixture. Both sent back `grams * 13 + 6`. The Teach parent also read the fixture. The coding-delegate parent relied on the child’s result.

The first run of the simplified adaptor omitted the worker kickoff in Teach. The current adaptor puts the kickoff before any quoted skill brief, and `pstack-reader` waits for the path if it is missing. The recorded rerun used the current package.

## Unverified

App, IDE, Web, Remote Agents, runtime from the isolated profile’s global install path, scheduling, persistent automations, Comment Sicko edits, coding-delegate writes, child branch isolation, all workflow branches, and real downstream statechart runs. Exact per-role model IDs and effort, multi-vendor panels, and the Cursor webhook contract have no implemented mapping. See the [contract](CONTRACT.md) for scope and fallbacks.
