# pstack in Antigravity

The upstream skills and guide use Cursor and Claude Code names. This adaptor takes precedence for Antigravity. It applies only while you run a pstack workflow. A pstack instruction never overrides the user’s scope, Antigravity permissions, or a subagent’s tools.

`<pstack>` is the installed directory that contains this file, `plugin.json`, and `skills/`. The [CLI installs plugins](https://antigravity.google/docs/plugins/#cli-filesystem-location) in `~/.gemini/config/plugins/<plugin_name>/`. A workspace plugin can live under `.agents/plugins/`. Resolve `<pstack>` from the active skill’s source path: for `skills/<name>/SKILL.md`, it is two directories above that skill’s directory. Resolve other relative paths from the file that names them. Use that installed copy throughout this workflow. Do not search unrelated workspaces or use a copy with a different version.

## Skills and tools

| Upstream instruction | Antigravity |
| --- | --- |
| A user types `/name` or `/pstack:name` | In the CLI, type `/pstack:<name>`. Keep `pstack:` for all plugin skills. `/swarm` alone is Antigravity’s own command. |
| A workflow calls a pstack skill, names a leaf principle, or links a playbook | Use `read_file` on the named file. For a skill, read `<pstack>/skills/<name>/SKILL.md` in full and follow its instructions for the requested phase. For a principle, use `principle-<name>`. This is an internal step of the active workflow, not a new user slash command. Do not auto-activate explicit-only skills outside such a workflow. |
| `Read`, `Write`, `Edit`, `Bash`, `Grep`, `Glob` | Use `read_file`, `write_file`, `edit_file`, and `run_command` if exposed and permitted. Use a native search tool if available. Use `rg` only where shell access is allowed. |
| `AskQuestion` | Use `ask_question` if exposed. Where it is unavailable, ask in ordinary chat. Do not ask from a worker when its brief forbids it. |
| Open a todolist | Use a task-list tool if the session has one. Otherwise copy the playbook steps into an in-chat checklist and update it at each phase. |
| `/create-skill` or a project `verify-*` skill | Write `.agents/skills/<name>/SKILL.md` with matching `name`, a `description`, and any required `disable-model-invocation` flag. Keep its scripts and references beside it. |
| Find or copy a skill for `/automate-me`, `/reflect`, `/no-prose`, or a maintenance workflow | Map project `.cursor/skills/` to `.agents/skills/` and user `~/.cursor/skills/` to `~/.gemini/config/skills/`. Include explicitly registered skill paths in scope. New skills go one level below their skill directory. Preserve a nested path only if it is already registered. Treat installed plugin files as read-only. |
| `.cursor/rules/*.mdc` | Use `.agents/rules/*.md` or `~/.gemini/config/rules/*.md` with a documented `trigger`. Use `always_on` only when the upstream rule is meant to apply everywhere in that scope. |

For a local upstream link, read the bundled file. For the original README use `<pstack>/UPSTREAM.md`. A link to a deliberately omitted file points to the pinned source. External helpers such as `deslop`, `control-cli`, and `control-ui` are separate skills. Use them only if installed and available. Otherwise use project checks and the available browser or terminal tools for the same observable check. Do not say a helper ran if it did not.

## Delegation

Use `invoke_subagent` with its live schema. The documented spec fields are `Prompt`, `Role`, `TypeName`, and optional `Workspace`, in `Subagents`. Use the following role and workspace mappings. Use `send_message` or the subagent UI with the child’s conversation ID where supported.

| Upstream instruction | Antigravity |
| --- | --- |
| `poteto-agent` or `comment-sicko` | Use the matching bundled subagent type, not a primary session agent. Give Comment Sicko the named file scope or saved diff. It can read and edit existing files, but cannot run shell commands. Verify its diff in the parent and apply the upstream rejection rules. Handle Git and any `/why` investigation in the parent. |
| `generalPurpose`, agent mode | Use `self` unless the workflow names a particular bundled subagent. Keep inherited host permissions. Do not grant access just because the upstream role would have it. |
| `readonly: true` | Use `pstack-reader` for filesystem reads. It has `read_file` and messaging, no shell or inherited MCP. Give it exact paths or a precomputed manifest. If a read-only task needs command output, collect permitted read-only evidence in the parent and pass it in. If the role itself must run a check it cannot run, report that gap. |
| `environment: "cloud"` for checkout isolation | Use `Workspace: "branch"` on a Git checkout. Use `Workspace: "inherit"` for the same local checkout. Never let parallel writable workers share an output. |
| `cloud_base_branch` | Supply the exact ref in the brief and have the worker verify it before editing. `branch` does not itself select that ref. Pass the isolation check before trusting a worker’s result. |
| `run_in_background: true` | Omit. Native subagents run concurrently and notify the parent. Wait for an actual result before using it. |
| `resume` | Start a fresh subagent by default. Where the workflow permits keeping a worker’s state, message that idle child. If its state is unavailable, spawn fresh with the prior result and disclose it. |
| `file_attachments` | Give absolute paths. Do not paste bulky inputs and do not widen permissions. |

The first line of every pstack worker brief is `Read <absolute-path-to-pstack>/skills/poteto-mode/worker.md before anything else.` Include the absolute installed `skills/poteto-mode/SKILL.md` path in a `poteto-agent` brief. Pass the goal, exact scope, required check and what to report. Verify completion from the child result, tool record, or resulting files.

## Models and setup

`auto` and `inherit-parent` mean native `inherit`. Antigravity documents model tiers for custom subagents. The documented `invoke_subagent` call has no field for a Cursor model ID or effort. `agy models` lists available models. The CLI flags `--model` and `--effort` configure the current session. They do not select a child’s vendor or effort. Do not translate a vendor to `flash` or `pro`, or map `-fast` to a tier.

- For a single delegate or a coverage run whose result does not depend on model diversity, use inherited models and identify the fallback. Preserve independent write locations, the rubric, and verification.
- If Arena, Interrogate, a judge, a model race, or a decision-log audit requires distinct vendors or models, do not claim the requirement was met using inherited seats. Report the unavailable seats or verdict. Continue independent parts while keeping any required gate open. Do not run Fable under a different name.
- In `/pstack:setup-pstack`, explain the limitation and skip the upstream model-budget and model-rule steps. Read the upstream steps 7 and 8 and offer the project-local verification or formal-verification skill when appropriate. Do not write a role setting that this port cannot apply. A user’s other rules are outside this skill’s scope.

## History, scheduling, and Cursor-only steps

Use `/resume` or `agy --conversation <id>` for an identified, in-scope prior CLI conversation. Use the conversation’s transcript view or an in-scope transcript the user provides. When native delegation returns an actual transcript URI, use that URI only for the child in scope. Do not guess internal storage paths or walk other conversations. Without transcript evidence, leave history, eval adherence, and cross-model audits incomplete. Continue with the Git, forge, and live-state evidence you can verify.

For each unavailable step, write `Skipped in Antigravity: <step>. <reason>.` Add any missing value or open gate to that same line. Continue with steps whose prerequisites still hold.

| Cursor-only step | Antigravity handling |
| --- | --- |
| `/loop` timed wake | Use the documented `/schedule` feature if available and authorized, with the original finish predicate and a bounded duration or iteration count. It needs a live conversation. Do not substitute a recurring task for an event-triggered wake or arm a background automation without the user’s go-ahead. |
| Cloud machine, Cursor Project, dashboard or remote handoff | Use local subagents and Git worktrees for checkout isolation. There is no mapping for the Cursor dashboard, its machines, or webhook delivery. |
| Built-in PR tool or Bugbot review threads | Use the playbook’s forge CLI commands. Review existing bot comments as evidence. Skip configuring or launching Cursor Bugbot. |
| Cursor Automations, `update_state`, `SendToUser`, Cursor webhook or Benny | Skip the Cursor routine, sender-key and webhook steps. Do not accept secrets in chat or invent a replacement endpoint. For `/pstack:make-bot-ui`, continue only with an independently useful part of the UI the user requested. |
| Cursor’s transcript-backed `worktree-audit.sh` | Do not run this script as an Antigravity usage audit. Use Git and forge evidence and check worktree usage directly. Unknown usage stays unknown and cannot authorize deletion. |
| Cursor Custom Mode or `/in-cloud` | Use `/pstack:poteto-mode` explicitly where needed. Do not promise the Cursor mode toggle or cloud switch. |
| `/visualize`, image or video output | Use Mermaid for diagrams or an available native renderer when appropriate. If output needs a capability the current session lacks, say so and do not present text as that output. |

When explaining pstack through `/pstack:poteto-help`, use this adaptor for host behavior and the upstream guide for workflow descriptions. Link the user to this adaptor when the upstream example depends on a different host.
