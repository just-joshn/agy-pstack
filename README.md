# pstack-agy-adaptor

pstack for Google Antigravity. It is built the same way as the Claude Code version of pstack in [cursor/plugins](https://github.com/cursor/plugins), with Antigravity in place of Claude Code.

## Install

```sh
agy plugin install https://github.com/just-joshn/pstack-agy-adaptor/tree/main/harness/pstack/antigravity
```

Start a new conversation and run `/pstack:poteto-help` or `/pstack:poteto-mode`. The [changelog](CHANGELOG.md) lists what each release bundles.

## Layout

| Path | What it is |
| --- | --- |
| `harness/pstack/antigravity/` | The plugin that Antigravity installs. The generator writes it from cursor/plugins' `pstack/`, so don't edit it by hand, apart from the files below. |
| `harness/pstack/antigravity/docs/harness/antigravity.md` | The Antigravity adapter, which maps pstack's Cursor names to Antigravity. Edit it in place. |
| `harness/pstack/antigravity/skills/{deslop,control-cli,control-ui,verify-this}` | Copied once from cursor-team-kit, which is no longer maintained. Edit them in place. |
| `scripts/generate-pstack-harness-trees.mjs` | cursor/plugins' generator for its Claude Code tree, changed for Antigravity. It downloads `pstack/` from cursor/plugins' `main` to a temporary directory and writes the plugin from it, keeping the adapter and the four skills above. `--check` fails when the plugin is out of date. |

## Update pstack

```sh
node scripts/generate-pstack-harness-trees.mjs
```

The generator always uses pstack from cursor/plugins' `main`, so CI fails once upstream changes until someone reruns it. Commit the regenerated plugin with a changelog entry for the new pstack version. Run the same command after editing the adapter, the four skills, or the generator.
