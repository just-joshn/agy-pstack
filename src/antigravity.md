# pstack in Antigravity

pstack skills use Cursor names. In Antigravity, read this file once per conversation, then map each Cursor name in a skill with the tables below. `<pstack>` means the folder that holds `skills/` and `docs/`. Once installed, that folder is `~/.gemini/config/plugins/agy-pstack/`. If a Cursor field has no row, drop it and say so. Never pass a field or value the tool schema rejects.

## Tools

| Cursor | Antigravity |
| --- | --- |
| `Task` | `invoke_subagent`. Pass `TypeName`, `Role`, `Prompt`, and the fields below. It returns the subagent's conversation ID. The subagent sends its result to you as a message when it goes idle. |
| `AskQuestion` | `ask_question`. Each entry in `questions` takes `question`, `options`, and `is_multi_select`. In headless `agy -p` it returns an empty answer, so ask in plain text. |
| Open a todolist, or copy steps into the todolist tool | `update_steps`. Send the whole list on every call. Each step has a `title` and a `status` of `pending`, `in_progress`, `done`, `skipped`, or `failed`. |
| Run another pstack skill (`/name` or "the **name** skill") | `read_file` `<pstack>/skills/<name>/SKILL.md` and follow it. When you tell the user to type it, write `/agy-pstack:<name>`. Antigravity prefixes plugin skills with the plugin name, and a bare `/<name>` does not run them. |
| `Read`, `Write`, `Edit`, `Bash` | `read_file`, `write_file`, `edit_file`, `run_command`. |
| `Grep`, `Glob` | `run_command` with `rg`. Antigravity has no separate search tools. |

## Subagent fields

| Cursor | Antigravity |
| --- | --- |
| `subagent_type: generalPurpose` | `TypeName: "self"`. It copies your instructions and tools, MCP servers included. |
| `poteto-agent`, `comment-sicko` | `TypeName: "poteto-agent"` and `TypeName: "comment-sicko"`. The plugin registers both agents without a prefix. |
| The `model:` line in `poteto-agent`'s file | This plugin drops it, as Antigravity's Claude Code import does, so the agent file names no model. Pick the model for every spawn with the Models table. |
| `readonly: true` | `TypeName: "research"`, the built-in agent for read-only codebase research. It has no `write_file` or `edit_file`, and its shell runs in a read-only sandbox. Still include "do not edit files" in the brief and check `git status` afterward. |
| `readonly: false` | `TypeName: "self"`. |
| `environment: "cloud"` | `Workspace: "branch"`, which gives the subagent its own Git worktree. Name the branch or commit the worker checks out. |
| `environment: "local"` | Omit. `Workspace` defaults to `inherit`. |
| `cloud_base_branch: <b>` | Tell the worker to check out `<b>` first. |
| `run_in_background: true` | Omit. Subagents always run in the background and message you when they go idle. |
| `resume` | `send_message` with the subagent's conversation ID as `Recipient`. An idle subagent wakes with its earlier context. A killed subagent cannot wake, so spawn a new one and paste the earlier result into its brief. |
| `file_attachments` | List the paths in the brief. |

## Models

`invoke_subagent` takes only a tier in `Model`, one of `inherit`, `flash_lite`, `flash`, or `pro`. It cannot pin a model. A swarm worker can. `swarm{action:"add", name, brief, model}` starts a worker on any ID that `agy models` lists, and the worker posts its result to the swarm board.

| Cursor | Antigravity |
| --- | --- |
| `claude-<family>-<version>-<effort>[-fast]`, such as `claude-opus-5-5-xhigh` | The `agy models` ID for that family and version, at the highest listed effort at or below the slug's effort, such as `claude-opus-5-5-high`. Drop `-fast`. Antigravity lists no Fable model, so treat a `claude-fable-*` slug as `inherit-parent` and say so. |
| A `gemini-*` or other non-Claude slug | The `agy models` ID when it is listed, such as `gemini-4-neon-xhigh`. Otherwise, as for a `grok-` or `gpt-` slug, treat it as `inherit-parent` and say so. |
| `auto` or `inherit-parent` | `invoke_subagent` with `Model: "inherit"`. |
| A role value `<model> <effort>`, such as `opus high` | In Antigravity a role value is one `agy models` ID whose last token is the effort, such as `claude-opus-5-5-high`. When the session already has an active `/swarm`, spawn via `swarm{action:"add", name, brief, model}` (with `workspace: "branch"` when isolation is required) and have the worker report back to `@coordinator`; you receive its post reactively. A worker has no `TypeName`, so a `poteto-agent` brief opens with the `worker.md` line and the absolute `poteto-mode/SKILL.md` path. Outside an active `/swarm` (or if `swarm` is unavailable), Antigravity's `swarm` tool cannot be started unprompted, so fall back to `invoke_subagent` with `Model: "inherit"` and say so. |
| The `pstack-models.mdc` rule, `~/.cursor/rules/pstack-models.mdc` | `~/.gemini/config/rules/pstack-models.md`. Antigravity loads it into every turn, so its role lines are already in context. If they are not, read the file. If the file or the role's line is missing, use the skill's default slug. |

## setup-pstack

Antigravity loads every `.md` file in `~/.gemini/config/rules/` that declares a valid `trigger`, so `setup-pstack` writes its rule there. Follow its steps with these changes:

- Detect. The detected models are the IDs that `agy models` prints, or that `swarm{action:"models"}` returns. Standard model IDs (excluding `gemini-pro-orchestrator*`) end in their reasoning effort, such as `claude-opus-5-5-high` or `gemini-4-neon-xhigh`, so the budget step works as written. No ID has a `-fast` suffix, so never write one.
- Defaults. Map each default slug with the rows above. `claude-opus-5-5-xhigh-fast` is `claude-opus-5-5-high`, `claude-opus-5-5-high-fast` is `claude-opus-5-5-high`, `claude-fable-5-2-high` is `inherit-parent`, and `gemini-4-neon-xhigh` stays `gemini-4-neon-xhigh`.
- Write. Write `~/.gemini/config/rules/pstack-models.md`. Replace the `.mdc` frontmatter with the block below, then write the comment lines, the `# budget` line, and one line per role from step 5. Overwrite the whole file. Antigravity silently drops a rule file without a valid `trigger`. Never put the role lines in `AGENTS.md` or `GEMINI.md`. Antigravity rereads rules before each turn, so the rule applies from the next message.

```
---
trigger: always_on
description: pstack per-role model choices (overrides skill defaults)
---
```

## Paths

| Cursor | Antigravity |
| --- | --- |
| `.cursor/skills/`, `~/.cursor/skills/` | `.agents/skills/`, `~/.gemini/config/skills/` |
| `~/.cursor/plugins/`, `.cursor-plugin/plugin.json` | `~/.gemini/config/plugins/` (workspace `.agents/plugins/`), `plugin.json` or `.antigravity-plugin/plugin.json`. This plugin installs to `~/.gemini/config/plugins/agy-pstack/`. |
| `.cursor/rules/*.mdc`, always-applied rules | `AGENTS.md` or `GEMINI.md` with no frontmatter, or `.agents/rules/<name>.md` with `trigger: always_on`. Antigravity never reads `.mdc` files. The model rule is the exception. See Models. |
| `https://github.com/cursor/plugins/blob/main/pstack/<path>` | `<pstack>/<path>` when that file exists. The plugin ships the skills, `docs/guide/`, and `README.md`. Read the local copy and never fetch it. Give the user the URL when they need a link. |
| Transcripts in `~/.cursor/projects/<slug>/agent-transcripts/` | `~/.gemini/antigravity-cli/brain/<conversation-id>/.system_generated/logs/transcript.jsonl`, one JSON object per step with `step_index`, `type`, `status`, `created_at`, and `content`. `$ANTIGRAVITY_CONVERSATION_ID` in `run_command` names the current conversation. A subagent's ID is the one `invoke_subagent` or `swarm` returned, and the built-in `conversations` skill lists a conversation's children by `parentConversationId`. Every workspace shares the `brain/` folder, so read only conversations whose transcript shows work in this workspace. |

## Cursor-only features

Antigravity has no Cursor Automations, Bugbot, Cursor cloud agents, or built-in PR tool. When a step needs one, put one line in your reply, `Skipped in Antigravity: <step>. <reason>.`, then go on to the next step. Do not stop, ask, or retry. When a later step needs what the skipped step made, such as a URL or a key, leave a placeholder and name it in the line.

| Cursor | Antigravity |
| --- | --- |
| Cursor Automations: routines, `update_state` routine calls, `api2.cursor.sh/automations` webhooks, routine wakes, and `SendToUser` secret requests | Skip with the line. Antigravity sidecars and `/schedule` do not implement the Cursor routine or webhook contract. |
| Bugbot | Bugbot comments on a GitHub PR are ordinary review threads, so triage them with the forge command that the step gives. Skip a step that starts, waits for, or configures Bugbot when the PR has no Bugbot check or comment. |
| Cursor cloud agents | `environment: "cloud"` maps to `Workspace: "branch"`, as in Subagent fields. Skip a step that needs the cloud agent itself, such as its dashboard status or its own machine. |
| A built-in PR tool | Use the forge command that the step gives, such as `gh pr create`. That is not a skip, so write no line. |

## Other Cursor names

| Cursor | Antigravity |
| --- | --- |
| `/loop` | `/goal <finish condition>` keeps a conversation working until the goal is verified complete. Only the user can start it. When a step calls for `/loop`, tell the user once to send `/goal` with the finish condition, then keep working. |
| Custom Mode | Antigravity has no mode that keeps a skill on every turn. Tell the user to start each task with `/agy-pstack:poteto-mode`. |
| `/add-plugin` | `agy plugin install <agy-pstack folder or GitHub URL>` in a shell, or `/plugin install` in the CLI. |
| Project worker | `invoke_subagent` with `TypeName: "poteto-agent"`. Its kickoff opens with the `worker.md` line from Subagent fields. |
| `/visualize` | A Mermaid diagram in your reply. |
| `/create-skill` | The built-in `/agy-customizations` skill, or write `.agents/skills/<name>/SKILL.md` by hand. |
| `deslop`, `control-cli`, `control-ui` from `cursor-team-kit` | This plugin bundles them. Run them as `/agy-pstack:deslop`, `/agy-pstack:control-cli`, and `/agy-pstack:control-ui`. |
| `make-bot-ui` | The skill needs Cursor Automations, so skip it with the line. |
