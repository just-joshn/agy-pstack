# pstack in Antigravity

pstack skills use Cursor names. In Antigravity, read this file once per session, then map each Cursor name in a skill with the tables below. `<pstack>` means the folder that holds `skills/` and `docs/`. If a Cursor field has no row, drop it and say so. Never pass a field or value the tool schema rejects.

## Tools

| Cursor | Antigravity |
| --- | --- |
| `Task` | `invoke_subagent`. When the worker's role names a model, use `swarm` with `action: "add"` instead. See Models. |
| `AskQuestion` | `ask_question`. In `-p` mode it returns `User Skipped`, so ask in plain text. |
| Open a todolist, or copy steps into the todolist tool | Use `update_steps` if the session offers it. It holds at most 12 steps, so merge the rest. Otherwise keep the list in your reply and update it at each phase. |
| Run another pstack skill (`/name` or "the **name** skill") | `read_file` `<pstack>/skills/<name>/SKILL.md` and follow it. Antigravity loads only `setup-pstack` and the `cursor-team-kit` skills on its own. When you tell the user to type it, write `/pstack:<name>`. |
| `/deslop`, `control-cli`, or `control-ui` from `cursor-team-kit` | The plugin bundles them, and `verify-this`, so run them like another pstack skill. For `control-ui`, use Antigravity's `browser` subagent, or `/browser` in the CLI, when the repo has no browser harness of its own. |
| `Grep`, `Glob` | `run_command` with `rg` when the session has no search tool. |

## Subagent fields

| Cursor | Antigravity |
| --- | --- |
| `subagent_type: generalPurpose` | `TypeName: "self"` |
| `poteto-agent`, `comment-sicko` | `TypeName: "poteto-agent"`, `TypeName: "comment-sicko"` |
| The `model:` line in `poteto-agent`'s file | The plugin sets it to `inherit`. To run `poteto-agent` on its role's model, spawn it with `swarm` `add` and the `model` from the Models table, and tell the worker to read `<pstack>/agents/poteto-agent.md` and follow it. |
| `readonly: true` | `TypeName: "research"`. It keeps `run_command`, so the brief also says "do not edit files", and you check `git status` afterward. |
| `readonly: false` | `self`. It keeps the session's tools. |
| `environment: "cloud"` | `Workspace: "branch"`, or `workspace: "branch"` on `swarm` `add`. Name the branch or commit the worker checks out. |
| `environment: "local"` | Omit. |
| `cloud_base_branch: <b>` | Tell the worker to check out `<b>` first. |
| `run_in_background: true` | Omit. Subagents and `swarm` workers run in the background. Brief each `swarm` worker to post to `@coordinator` when it finishes, which wakes you. |
| `resume` | Spawn a new agent and paste the earlier result into its brief. |
| `file_attachments` | List the paths in the brief. |

## Models

| Cursor | Antigravity |
| --- | --- |
| `claude-<family>-<version>-<effort>[-fast]`, such as `claude-opus-5-5-xhigh` | `swarm` `add` with `model: "claude-<family>-<version>-<effort>"`. `model` takes only the IDs that `swarm` lists for `action: "models"`. Drop `-fast`, and use `high` for `xhigh` or `max`. A Fable slug has no Antigravity model, so treat it as `inherit-parent` and say so. |
| A `gemini-*` or other non-Claude slug | `swarm` `add` with that slug when `action: "models"` lists it, such as `gemini-4-neon-xhigh`. Otherwise omit `model` so the worker runs on the session model, and say so. |
| `auto` or `inherit-parent` | `invoke_subagent` with no `Model`. |
| The `pstack-models.mdc` rule, `~/.cursor/rules/pstack-models.mdc` | `~/.gemini/config/rules/pstack-models.md`. Antigravity loads it into every new session, so its role lines are already in context. If they are not, read the file. If the file or the role's line is missing, use the skill's default slug. |
| A role value `<model> <effort>`, such as `opus high` | `swarm` `add` with the matching ID from `action: "models"`, such as `claude-opus-5-5-high`. |

## setup-pstack

Antigravity loads every rule in `~/.gemini/config/rules/` into each new session, so `setup-pstack` writes its rule there. Follow its steps with these changes:

- Detect. The detected models are the IDs that `swarm` lists for `action: "models"` with `all: true`. Each ID ends in its effort, such as `claude-opus-5-5-high`, so the budget step works as written.
- Defaults. Map each default slug with the rows above: `claude-opus-5-5-xhigh-fast` is `claude-opus-5-5-high`, `claude-opus-5-5-high-fast` is `claude-opus-5-5-high`, `claude-fable-5-2-high` is `inherit-parent`, and `gemini-4-neon-xhigh` stays `gemini-4-neon-xhigh`.
- Write. Write `~/.gemini/config/rules/pstack-models.md` with the frontmatter `trigger: always_on`, then the comment lines, the `# budget` line, and one line per role from step 5. Overwrite the whole file. Never put the role lines in `AGENTS.md` or `GEMINI.md`.

## Paths

| Cursor | Antigravity |
| --- | --- |
| `.cursor/skills/`, `~/.cursor/skills/` | `.agents/skills/`, `~/.gemini/config/skills/` |
| `~/.cursor/plugins/`, `.cursor-plugin/plugin.json` | `~/.gemini/config/plugins/`, `plugin.json` at the plugin root |
| `.cursor/rules/*.mdc`, always-applied rules | `AGENTS.md`, or `.agents/rules/<name>.md` with `trigger: always_on`. Antigravity drops a rule file with no valid `trigger`. The model rule is the exception. See Models. |
| `https://github.com/cursor/plugins/blob/main/pstack/<path>` | `<pstack>/<path>` when that file exists. The plugin ships the skills, `docs/guide/`, and `README.md`. Read the local copy and never fetch it. Give the user the URL when they need a link. |
| Transcripts in `~/.cursor/projects/<slug>/agent-transcripts/` | The system prompt names this conversation's transcript, `<appDataDir>/brain/<conversation-id>/.system_generated/logs/transcript.jsonl`, with one step per line. `transcript_full.jsonl` beside it keeps the fields that `transcript.jsonl` truncates. `brain/` holds every workspace's conversations, so list the active workspace's IDs with `sqlite3 <appDataDir>/conversation_summaries.db "select conversation_id from conversation_summaries where workspace_uris like '%<workspace path>%' order by last_modified_time desc"` and read only those. |

## Cursor-only features

Antigravity has no Cursor Automations, Bugbot, Cursor cloud agents, or built-in PR tool. When a step needs one, put one line in your reply, `Skipped in Antigravity: <step>. <reason>.`, then go on to the next step. Do not stop, ask, or retry. When a later step needs what the skipped step made, such as a URL or a key, leave a placeholder and name it in the line.

| Cursor | Antigravity |
| --- | --- |
| Cursor Automations: routines, `update_state` routine calls, `api2.cursor.sh/automations` webhooks, routine wakes, and `SendToUser` secret requests | Skip with the line. |
| Bugbot | Bugbot comments on a GitHub PR are ordinary review threads, so triage them with the forge command that the step gives. Skip a step that starts, waits for, or configures Bugbot when the PR has no Bugbot check or comment. |
| Cursor cloud agents | `environment: "cloud"` maps to a branch workspace, as in Subagent fields. Skip a step that needs the cloud agent itself, such as its dashboard status or its own machine. |
| A built-in PR tool | Use the forge command that the step gives, such as `gh pr create`. That is not a skip, so write no line. |
