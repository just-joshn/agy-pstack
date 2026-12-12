# Antigravity port contract

The port preserves upstream pstack workflows where Antigravity exposes an equivalent interface. It uses only the pinned [Cursor plugins repository](https://github.com/cursor/plugins/tree/c6a1d764ee9eb0308ee099e17c04e566c76128b9) as source for pstack. No prior Antigravity port is an input.

## Inputs and package boundary

The build reads upstream `pstack/skills/`, `pstack/docs/guide/`, `pstack/README.md`, `pstack/LICENSE`, and the metadata in `pstack/plugin.json`. See the [generated tree](https://github.com/cursor/plugins/tree/c6a1d764ee9eb0308ee099e17c04e566c76128b9/harness/pstack), [Claude Code adaptor](https://github.com/cursor/plugins/blob/c6a1d764ee9eb0308ee099e17c04e566c76128b9/harness/pstack/claude-code/docs/harness/claude-code.md), [upstream scripts](https://github.com/cursor/plugins/tree/c6a1d764ee9eb0308ee099e17c04e566c76128b9/scripts), and [harness generator](https://github.com/cursor/plugins/blob/c6a1d764ee9eb0308ee099e17c04e566c76128b9/scripts/generate-pstack-harness-trees.mjs). The Claude Code tree keeps all skill directories, their references, scripts and fixtures, the agents, the guide, the original README and the MIT license. It adds the host adaptor and a loader entry for it, and exports links to source-only files. It excludes Cursor assets and the Benny automation pack.

The generated Antigravity tree lives at [`harness/pstack/antigravity/`](harness/pstack/antigravity/). It uses that content boundary and ships one host adaptor, `docs/harness/antigravity.md`. Its agent files are copied from [`native/agents/`](native/agents), where the two upstream roles are adapted to Antigravity and attributed through the bundled upstream license. The original README is available as `UPSTREAM.md`. Links in the upstream README and guide to the Claude Code adaptor point to its source at the pinned commit. The package uses a native `plugin.json`.

The expected source inventory is 60 skills, including 24 principles and 22 poteto-mode playbooks, two upstream agents, and five Git-executable files. Only `setup-pstack` is model-invocable. All frontmatter activation settings are preserved. The build emits a source and component inventory with per-file skill references. A reference is not necessarily a call: guides and examples also name skills. Explicit routes that need particular handling include `teach` to `how`, `why`, and `unslop`, `architect` to `arena`, `interrogate` to selected `arena` steps, and `poteto-mode` to its playbooks, principles, and triggered skills. A routed call loads the full local file, even if the description mentions the target.

## Antigravity interfaces

Authorities: [Build plugins](https://antigravity.google/docs/build-plugins/), [Plugins](https://antigravity.google/docs/plugins/), [manifest schema](https://antigravity.google/schemas/v1/plugin.json), [customization discovery](https://antigravity.google/docs/customization-discovery/), [Skills](https://antigravity.google/docs/skills/), [Subagents](https://antigravity.google/docs/subagents/), [Rules](https://antigravity.google/docs/rules/), [permissions](https://antigravity.google/docs/permissions/), and the [CLI reference](https://antigravity.google/docs/cli/reference/).

| Upstream behavior | Classification | Antigravity contract |
| --- | --- | --- |
| Plug-in manifest | Direct | Standalone root `plugin.json`. Use only shared fields with camelCase spellings, a lowercase kebab-case `name`, and a SemVer `version`. Use default component paths. |
| A person invokes a pstack skill | Direct on CLI | Use `/pstack:<name>` in the tested CLI, including `/pstack:swarm`, which preserves the pstack workflow without shadowing Antigravity’s `/swarm`. App and IDE dispatch are unverified. |
| Explicit-only skills | Direct | Preserve `disable-model-invocation: true`. Agent-triggered pstack routing starts only when an active authorized workflow calls for it. Do not recommend disabling the flag. |
| Skill-to-skill routes and bundled references | Documented fallback | Use `read_file` on the installed `SKILL.md` and follow the named phases, like the Claude Code port’s read fallback. Resolve links relative to the referring file, not the workspace. |
| Read, edit, write, shell, grep, and glob | Direct / fallback | `read_file`, `edit_file`, `write_file`, and `run_command`. Use the available search tools or `rg` only where shell use is permitted. |
| AskQuestion and todos | Documented fallback | Ask in chat if no structured question tool is exposed. Keep playbook steps in an in-chat checklist when no dedicated todo tool is exposed. |
| `Task`, background workers, `resume`, attachments | Direct / fallback | `invoke_subagent`; wait for a real child result. Prefer fresh workers. Message an idle child with its conversation ID when the playbook permits retaining state. Pass absolute file paths in the brief. |
| `poteto-agent` | Direct | Custom subagent only. Keep the worker instruction and full poteto-mode read. Use the native inherited model unless a supported explicit choice is available. |
| `comment-sicko` | Direct | Custom subagent only. Allow file reads and edits to existing files. Block shell and MCP. Scope edits to comments and have the parent review the diff. |
| `generalPurpose`, `readonly: false` | Direct | Built-in `self` for the parent’s toolset. Use named pstack workers where specified. |
| `readonly: true` | Documented fallback | Use a native allowlisted reader for filesystem-only reviews. A prose request alone cannot guarantee read-only operation. Shell or MCP investigations require a role with that access and cannot be represented as this read-only role. |
| `environment: cloud/local`, `cloud_base_branch` | Documented fallback | Use a native `branch` workspace for local Git isolation. Use `inherit` for the same workspace. Put the exact base ref in the brief when the workflow needs one and verify the child started there. Remote machine and Cursor Project coordinator features have no equivalent plugin mapping. |
| Model config, role table and budgets | Partial, see model rows | Upstream roles are feature/refactoring, bug-fix, perf-issue, hillclimb, judgment/prose, arena runners, arena cross-judge pool, swarm workers, and interrogate reviewers. A CLI model catalog does not prove a subagent can use the same model ID or effort. |
| `auto` / `inherit-parent` | Direct | Native `inherit`. Keep the named role when it is needed for its instructions or permissions. |
| Exact per-call model + effort, `fast`, exclusive Fable rules, multi-vendor judge | Unsupported without a verified native model identity | Do not pass Cursor IDs, treat tiers as vendors, invent seats, or count a missing independent verdict as a pass. Continue unaffected or same-model work when that satisfies the original requirement. |
| Persistent model rule and `/setup-pstack` | Partial | A user-owned rules file can be always-on through `~/.gemini/config/rules/` and `trigger: always_on`. The native setup must not persist knobs the delegated workflow cannot honor. Preserve the two optional project verification-skill offers. |
| Cursor rules, Custom Mode, skill authoring and maintenance | Direct / fallback | Project rules in `.agents/rules/` with documented triggers. Project and user skills use `.agents/skills/` and `~/.gemini/config/skills/` respectively. Preserve nested paths only with documented registration. Treat installation files as read-only. Invoke poteto-mode in the conversation; no Cursor Custom Mode toggle or mode registration. |
| Transcript discovery, history mining and audit | Partial | Use the current project’s CLI conversation picker and `agy --conversation <id>` or an in-scope transcript supplied by the user. Do not guess storage paths, traverse other projects, or treat missing transcripts as empty results. |
| PR tool, CI and Bugbot threads | Documented fallback | Use the existing `gh` or `origin` commands in the playbook. Judge existing threads; omit starting/configuring a Cursor bot. |
| `/loop`, timed follow-ups | Documented fallback | `/schedule` for bounded checks in a live conversation, where supported. Keep the finish predicate and stop condition. Do not substitute a persistent sidecar or schedule for Cursor’s event contract. |
| Cursor webhooks, `update_state`, `SendToUser` secret cards, Benny | Unsupported | No fake webhook, key flow or Cursor cloud robot. Keep provider-independent work only if it makes sense without the missing contract. |
| `deslop`, `control-cli`, `control-ui`, `/visualize` and video | Documented fallback / unsupported | Use a separately available helper when authorized. Keep scripted verification and diagrams using available native or local tools. Omit an unavailable named helper or renderer explicitly. No video delivery claim without a video tool. |
| Cursor `worktree-audit.sh` transcript scan | Unsupported | Its Cursor-only evidence must not authorize deletion. Use Git and forge evidence and verify worktree use separately. |

For an unavailable step, write `Skipped in Antigravity: <step>. <reason>.` and name any missing value. Proceed only where the rest of the workflow remains valid. Never downgrade a required independent review, real run, or deletion approval into a pass.

## Document discrepancies

- The Build plugins name regex requires lowercase kebab-case. The linked schema permits capitals and underscores. It also accepts snake_case aliases and source metadata that the guide’s displayed schema omits. Use `pstack`, `displayName`, and the common public fields. The schema’s remote-logo option and the guide’s local-logo requirements do not affect a local install without a logo.
- Build plugins and Plugins describe `/<name>`. Customization discovery states that plugin skills have a `<plugin>:<skill>` name. The CLI dispatch probe distinguishes the two with and without a built-in collision.
- Skills describes `name` as optional for general skills. Build plugins requires a plugin skill’s explicit `name` to match its folder. Preserve the explicit upstream names. The general skills field table omits `disable-model-invocation`; Build plugins documents it for plugin skills.
- Build plugins lists `flash_lite` alongside `inherit`, `flash`, and `pro` for agent `model`. Subagents omits `flash_lite` in its YAML field table. The inherited role uses `inherit`, which both documents list.
- The plugins guide calls an absent `tools` field “all tools”. The subagents guide shows `[]` as the default. Use a nonempty, explicit allowlist where the package relies on a restriction. Verify actual child execution rather than inferring it from field defaults.

## Verification gates

1. Run the pinned upstream generation and documentation checks.
2. Test CLI discovery and slash dispatch in a disposable plugin. Test static and transient read-only delegation if both are available.
3. Build twice from the Git commit rather than a mutable checkout. Compare paths, bytes, and executable bits. Validate the public schema and all bundled paths.
4. Validate strict, install under a scratch home, compare `plugin list --json` with the expected inventory, and verify installed files and references.
5. Start fresh, authenticated CLI conversations against the generated package. Use stream events and artifacts to verify explicit skill dispatch, a nested skill route, and real child delegation.
