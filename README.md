# agy-pstack

`agy-pstack` is a native [Google Antigravity](https://antigravity.google/docs/plugins) plugin that brings [pstack](https://github.com/cursor/plugins/tree/main/pstack) to the Antigravity CLI. It ships every pstack skill, both pstack subagents, the pstack guide, and the three `cursor-team-kit` skills that pstack depends on (`deslop`, `control-cli`, `control-ui`). It also ships an adapter that maps each Cursor name in the skills to its Antigravity equivalent.

It is the Antigravity counterpart of Cursor's [Claude Code tree](https://github.com/cursor/plugins/tree/main/harness/pstack/claude-code) and its [Claude Code adapter](https://github.com/cursor/plugins/blob/main/harness/pstack/claude-code/docs/harness/claude-code.md).

## Install

```bash
git clone <this repository> agy-pstack
agy plugin install ./agy-pstack/agy-pstack
agy plugin list
```

Antigravity copies the plugin to `~/.gemini/config/plugins/agy-pstack/`.

## Use

Antigravity prefixes plugin skills with the plugin name. Type `/agy-pstack:<skill>`, not `/<skill>`.

1. Run `/agy-pstack:setup-pstack` to pick a reasoning budget and a model per role. It writes `~/.gemini/config/rules/pstack-models.md`.
2. Start a rigorous task with `/agy-pstack:poteto-mode <task>`.

The skills read [`docs/harness/antigravity.md`](agy-pstack/docs/harness/antigravity.md) before they run. It maps Cursor tools, subagent fields, model slugs, paths, and Cursor-only features to Antigravity.

## Layout

| Path | Contents |
| --- | --- |
| `agy-pstack/` | The plugin. It is generated, so do not edit it by hand. |
| `src/antigravity.md` | The adapter source. The generator copies it to `agy-pstack/docs/harness/antigravity.md`. |
| `upstream.json` | The pinned `cursor/plugins` commit that the plugin is generated from. |
| `scripts/generate.mjs` | Renders `agy-pstack/` from the pinned upstream commit. `--check` fails when the tree is out of date. |
| `scripts/check-parity.mjs` | Compares `agy-pstack/` with the Cursor plugin and the Claude Code tree, then writes `PARITY.md`. |
| `PARITY.md` | The latest parity report. |
| `scripts/smoke.sh` | Installs the plugin and runs headless `agy -p` probes of skills, agents, subagent types, model pinning, and `ask_question`. |
| `scripts/tui-smoke.sh` | Drives the interactive `agy` TUI in `tmux` to check the slash menu, the `/skills` panel, and `ask_question`. |
| `evidence/` | The outputs and screens from the latest smoke runs, and the probes of the live `agy` tool schema. |

## Update

1. Change the commit in `upstream.json`, or edit `src/antigravity.md`.
2. Run `npm run generate`, `npm run check`, and `npm run parity`.
3. Commit the result.

Each script clones the pinned commit into a temporary folder. To reuse a local checkout of `cursor/plugins`, pass `--upstream <dir>` or set `AGY_PSTACK_UPSTREAM`.

## License

MIT. pstack and `cursor-team-kit` are MIT-licensed by Cursor. Their licenses ship in `agy-pstack/LICENSE` and `agy-pstack/licenses/`.
