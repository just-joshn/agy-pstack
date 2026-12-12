# pstack in Antigravity

pstack skills use Cursor names. In Antigravity, read this file once per session, then map each Cursor name in a skill with the tables below. `<pstack>` means the folder that holds `skills/` and `docs/`. If a Cursor field has no row, drop it and say so. Never pass a field or value the tool schema rejects.

## Tools

| Cursor | Antigravity |
| --- | --- |
| `Task` | `invoke_subagent`. Use the live `Subagents` schema and add the [worker kickoff](#subagent-fields) before any brief quoted in a skill. |
| `AskQuestion` | `ask_question` if the session offers it. Otherwise ask in plain text. |
| Open a todolist, or copy steps into the todolist tool | Use a task-list tool if the session offers it. Otherwise keep the list in your reply and update it at each phase. |
| Run another pstack skill (`/name` or "the **name** skill") | `read_file` on `<pstack>/skills/<name>/SKILL.md` and follow it. Keep explicit-only skills off automatic activation. When you tell the user to type it, write `/pstack:<name>`. |
| `Grep`, `Glob` | Use the available search tools, or `run_command` with `rg` when the session has no search tool and allows shell access. |

For `Read`, `Write`, `Edit`, and `Bash`, use `read_file`, `write_file`, `edit_file`, and `run_command` as permitted.

## Subagent fields

Start `Prompt` with `Read <absolute-path-to-pstack>/skills/poteto-mode/worker.md before anything else.` Put any brief supplied by a skill after that line. Give `poteto-agent` the absolute path to `skills/poteto-mode/SKILL.md` too.

| Cursor | Antigravity |
| --- | --- |
| `subagent_type: generalPurpose` | `TypeName: "self"` |
| `poteto-agent`, `comment-sicko` | Use the matching bundled `TypeName`. Give Comment Sicko scoped files or a saved diff. The parent handles shell and history checks and reviews any edits. |
| The `model:` line in `poteto-agent`'s file | It uses `inherit`. `invoke_subagent` has no per-call model or effort field. See Models. |
| `readonly: true` | Use `TypeName: "research"` where existing Antigravity permissions enforce the required scope. Otherwise use read-only tools in the parent and report any required independent review as unavailable. |
| `readonly: false` | `self`. It keeps the session's toolset. |
| `environment: "cloud"` | `Workspace: "branch"`. Name the branch or commit the worker checks out. Give writable workers separate outputs. |
| `environment: "local"` | `Workspace: "inherit"`. |
| `cloud_base_branch: <b>` | Tell the worker to check out `<b>` first and verify that base before making changes. |
| `run_in_background: true` | Omit. Subagents run in the background by default and notify you when they finish. |
| `resume` | Spawn a new agent and paste the earlier result into its brief. If the workflow permits reusing state, use `send_message` with the idle child's conversation ID. |
| `file_attachments` | List the absolute paths in the brief. |

## Models

| Cursor | Antigravity |
| --- | --- |
| `claude-<family>-<version>-<effort>[-fast]`, such as `claude-opus-5-5-xhigh` | Omit model and effort. Custom agent tiers do not select a Claude family, vendor, or effort. |
| A `gemini-*` or other non-Claude slug | Omit model and effort, and say so. `agy models` lists session models, not per-call worker overrides. |
| `auto` or `inherit-parent` | Use `inherit` in custom agent definitions. |
| The `pstack-models.mdc` rule, `~/.cursor/rules/pstack-models.mdc` | No rule maps model or effort to an `invoke_subagent` call. |
| A role value `<model> <effort>`, such as `opus high` | Do not set it. If a role requires a distinct model or vendor you cannot select and verify, leave that seat and its verdict open. |

## setup-pstack

Follow its steps with these changes:

- Detect. Skip per-role model and effort detection. `agy models`, `--model`, and `--effort` apply to the CLI session.
- Defaults. Use inherited models for roles that do not require a specific model or vendor. Skip the budget step.
- Write. Skip writing the model rule. Offer the project verification and formal-verification skills when steps 7 and 8 call for them.

## Paths

| Cursor | Antigravity |
| --- | --- |
| `.cursor/skills/`, `~/.cursor/skills/` | `.agents/skills/`, `~/.gemini/config/skills/`. |
| `~/.cursor/plugins/`, `.cursor-plugin/plugin.json` | `~/.gemini/config/plugins/` or `.agents/plugins/`, `plugin.json` at the plugin root. Treat the installed package as read-only. |
| `.cursor/rules/*.mdc`, always-applied rules | `.agents/rules/*.md` or `~/.gemini/config/rules/*.md` with `trigger: always_on`. See Models for the model rule. |
| `https://github.com/cursor/plugins/blob/main/pstack/<path>` | `<pstack>/<path>` when that file exists. The plugin ships the skills, `docs/guide/`, and `UPSTREAM.md`. Read the local copy. Links to omitted files point at the pinned source. |
| Transcripts in `~/.cursor/projects/<slug>/agent-transcripts/` | Use `/resume` or `agy --conversation <id>` for the in-scope conversation, or a transcript URI returned for the child. Read only the in-scope transcript. Leave history and audit claims unverified if it is unavailable. |

## Cursor-only features

Antigravity has no Cursor Automations, Bugbot, Cursor cloud agents, or built-in PR tool. When a step needs one, put one line in your reply, `Skipped in Antigravity: <step>. <reason>.`, then go on to the next step. Do not stop, ask, or retry. When a later step needs what the skipped step made, such as a URL or a key, leave a placeholder and name it in the line.

| Cursor | Antigravity |
| --- | --- |
| Cursor Automations: routines, `update_state` routine calls, `api2.cursor.sh/automations` webhooks, routine wakes, and `SendToUser` secret requests | Skip with the line. For a timed `/loop` wake, `/schedule` can be used if available and authorized. Keep the finish predicate and bound the timer to the live conversation. |
| Bugbot | Bugbot comments on a GitHub PR are ordinary review threads, so triage them with the forge command that the step gives. Skip a step that starts, waits for, or configures Bugbot when the PR has no Bugbot check or comment. |
| Cursor cloud agents | `environment: "cloud"` maps to a worktree, as in Subagent fields. Skip a step that needs the cloud agent itself, such as its dashboard status or its own machine. |
| A built-in PR tool | Use the forge command that the step gives, such as `gh pr create`. That is not a skip, so write no line. |

For Cursor's transcript-based worktree audit, use Git and forge evidence and verify worktree use separately. Unknown use cannot authorize deletion.
