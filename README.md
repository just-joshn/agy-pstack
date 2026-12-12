# agy-pstack

pstack for Google Antigravity. It is built the same way as the Claude Code version of pstack in [cursor/plugins](https://github.com/cursor/plugins), with Antigravity in place of Claude Code.

## Install

```sh
agy plugin install https://github.com/just-joshn/agy-pstack/tree/main/harness/pstack/antigravity
```

Start a new conversation and run `/pstack:poteto-help` or `/pstack:poteto-mode`. The [changelog](CHANGELOG.md) lists what each release bundles.

## Layout

| Path | What it is |
| --- | --- |
| `pstack/` | An unedited copy of that folder of cursor/plugins, at the commit in `scripts/upstream.json`. |
| `pstack/docs/harness/antigravity.md` | The Antigravity adapter, next to upstream's Claude Code adapter. It is the one file in `pstack/` that this repository writes. |
| `scripts/sync-upstream.mjs` | Replaces `pstack/` with a cursor/plugins commit and regenerates the plugin. `--check` fails if it was edited by hand. |
| `scripts/generate-pstack-harness-trees.mjs` | Writes `harness/pstack/antigravity/` from `pstack/` and the adapter, and adds the Antigravity install notes. `--check` fails when the tree is out of date. |
| `scripts/check-pstack-docs.mjs` | Upstream's check of the pstack README and guide against the skills, reading the cursor-team-kit skills from the plugin. |
| `harness/pstack/antigravity/` | The generated plugin that Antigravity installs. Do not edit it by hand. |
| `harness/pstack/antigravity/skills/{deslop,control-cli,control-ui,verify-this}` | Copied once from cursor-team-kit, which is no longer maintained. The generator keeps them as they are, so edit them in place. |

## Update pstack

```sh
node scripts/sync-upstream.mjs main
```

Pass `main` or a full commit SHA. Commit `pstack/`, `scripts/upstream.json`, and the regenerated plugin together, with a changelog entry for the new pstack version. For an Antigravity change, edit the adapter or `scripts/` and run `node scripts/generate-pstack-harness-trees.mjs`. CI runs both scripts with `--check`.
