# pstack in Antigravity

pstack skills use Cursor names. In Antigravity, read this file once per session and use the mappings below. `<pstack>` is the installed plugin root. Find it two directories above the active skill’s directory, `skills/<name>/`. Resolve other relative paths from the file that names them. Use the live tool schema and keep Antigravity permissions in force.

## Tools

| Cursor | Antigravity |
| --- | --- |
| `Task` | `invoke_subagent`. Add the [worker kickoff](#subagent-fields) before any brief quoted in a skill. |
| `AskQuestion` | `ask_question` when available. Otherwise ask in chat. |
| Open a todolist | Use an available task-list tool or keep the playbook steps in an in-chat checklist. |
| Run another pstack skill | Read `<pstack>/skills/<name>/SKILL.md` in full with `read_file` and follow the requested phase. For a leaf principle, use `principle-<name>`. Keep explicit-only skills off automatic activation. Tell CLI users to type `/pstack:<name>`. `/swarm` is Antigravity’s own command. |
| `Read`, `Write`, `Edit`, `Bash`, `Grep`, `Glob` | Use `read_file`, `write_file`, `edit_file`, `run_command`, and the available search tools. Fall back to `rg` where shell access is allowed. |

## Subagent fields

Start `Prompt` with `Read <absolute-path-to-pstack>/skills/poteto-mode/worker.md before anything else.` Put any brief supplied by a skill after that line. Give `poteto-agent` the absolute path to `skills/poteto-mode/SKILL.md` too. The documented `invoke_subagent` fields are `Prompt`, `Role`, `TypeName`, and optional `Workspace` in `Subagents`.

| Cursor | Antigravity |
| --- | --- |
| `subagent_type: generalPurpose`, `readonly: false` | Use `TypeName: "self"` unless the workflow names a bundled agent. |
| `poteto-agent`, `comment-sicko` | Use the matching bundled `TypeName`. Give Comment Sicko scoped files or a saved diff. The parent handles shell and history checks and reviews any edits. |
| `readonly: true` | Use `pstack-reader`. It can read files and message the parent, without shell, writes, or MCP. Gather any needed read-only command output in the parent. Report checks the role cannot run. |
| `model` and `effort` | See [Models](#models). |
| `environment: "cloud"`, `environment: "local"` | Use `Workspace: "branch"` for an isolated local Git worktree or `"inherit"` for the same workspace. Give writable workers separate outputs. |
| `cloud_base_branch` | Give the exact base ref in the brief. Have the worker verify its checkout before making changes. |
| `run_in_background: true` | Omit. Wait for the native child result. |
| `resume` | Start a fresh child by default. If the workflow permits reusing state, use `send_message` with the idle child’s conversation ID. |
| `file_attachments` | Give absolute paths in the brief. |

## Models

| Cursor | Antigravity |
| --- | --- |
| `auto`, `inherit-parent` | Use native `inherit`. Report when a role falls back to inheritance. |
| Exact model IDs, `effort`, `-fast`, or role defaults | The documented `invoke_subagent` call has no exact model or effort field. `agy models` lists available models. `--model` and `--effort` configure the CLI session. A custom agent’s tier does not establish a vendor or effort. |
| Arena, Interrogate, model races, and cross-model judges | Use inherited delegates for work that does not require diversity. Skip evaluation seats that require a distinct model or vendor you cannot select and verify. Leave any required independent verdict open. |

## setup-pstack

Skip the model detection, budget, and model-rule steps. There is no per-role rule this port can apply. Offer the project verification and formal-verification skills when steps 7 and 8 call for them.

## Paths

| Cursor | Antigravity |
| --- | --- |
| `.cursor/skills/`, `~/.cursor/skills/` | Use `.agents/skills/<name>/SKILL.md` or `~/.gemini/config/skills/<name>/SKILL.md`. Apply these paths to skill creation and maintenance. Keep nested paths only when registered. |
| `~/.cursor/plugins/`, `.cursor-plugin/plugin.json` | Use `~/.gemini/config/plugins/<plugin_name>/` or workspace `.agents/plugins/`. The standalone manifest is `plugin.json` at the plugin root. Treat the installed package as read-only. |
| `.cursor/rules/*.mdc`, always-applied rules | Use `.agents/rules/*.md` or `~/.gemini/config/rules/*.md`. Use `trigger: always_on` for an always-applied rule within its intended scope. |
| Upstream pstack documentation links | Read the bundled file if present. The upstream README is `<pstack>/UPSTREAM.md`. Links to omitted files point to the pinned source. |
| `agent-transcripts/` | Use `/resume` or `agy --conversation <id>` for the in-scope conversation. Read the transcript in the UI, from an in-scope supplied file, or from a transcript URI returned for that child. If the record is unavailable, leave history and audit claims unverified. |

## Cursor-only features

For an unavailable step, write `Skipped in Antigravity: <step>. <reason>.` Name any missing value or open gate. Continue with steps whose prerequisites still hold.

| Cursor | Antigravity |
| --- | --- |
| Cursor Automations, `update_state`, webhook routines, `SendToUser`, Benny | Skip Cursor’s routine, webhook, and sender-key steps. Keep independently useful work. |
| `/loop` timed wake | Use `/schedule` if available and authorized. Keep the finish predicate and bound the timer to the live conversation. |
| Bugbot and built-in PR tools | Review existing bot threads and use the playbook’s forge CLI commands. Skip starting or configuring Cursor Bugbot. |
| Cursor cloud agents, Projects, and dashboards | Use local `Workspace: "branch"` isolation where that suffices. Skip machine and dashboard operations. |
| Custom Mode, `/in-cloud` | Invoke `/pstack:poteto-mode` explicitly where needed. |
| Cursor worktree transcript audit | Use Git and forge evidence, and check worktree use separately. Unknown use cannot authorize deletion. |
| `deslop`, control skills, `/visualize`, and media | Use installed helpers or available native tools. Report anything you cannot run or render. |
