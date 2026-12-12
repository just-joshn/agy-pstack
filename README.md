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
| `harness/pstack/antigravity/` | The plugin that Antigravity installs. The generator writes it from cursor/plugins' `pstack/`, so don't edit it by hand, apart from the files below. |
| `harness/pstack/antigravity/docs/harness/antigravity.md` | The Antigravity adapter, which maps pstack's Cursor names to Antigravity. Edit it in place. |
| `harness/pstack/antigravity/skills/{deslop,control-cli,control-ui,verify-this}` | Copied once from cursor-team-kit, which is no longer maintained. Edit them in place. |
| `scripts/generate-pstack-harness-trees.mjs` | Downloads cursor/plugins' `pstack/` at the pinned commit to a temporary directory and writes the plugin from it. It keeps the adapter and the four skills above, and adds the Antigravity install notes. `--check` fails when the plugin is out of date. |
| `scripts/upstream.json` | The pinned cursor/plugins commit. |

## Update pstack

```sh
node scripts/generate-pstack-harness-trees.mjs --update main
```

Pass `main` or a full commit SHA. Commit `scripts/upstream.json` and the regenerated plugin together, with a changelog entry for the new pstack version. After editing the adapter, the four skills, or the generator, run `node scripts/generate-pstack-harness-trees.mjs`. CI runs it with `--check`.
