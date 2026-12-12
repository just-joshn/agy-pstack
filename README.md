# agy-pstack

pstack for Google Antigravity. It is built the same way as the Claude Code version of pstack in [cursor/plugins](https://github.com/cursor/plugins), with Antigravity in place of Claude Code.

## Install

```sh
agy plugin install https://github.com/just-joshn/agy-pstack/tree/main/harness/pstack/antigravity
```

Start a new conversation and run `/pstack:poteto-help` or `/pstack:poteto-mode`.

## Layout

| Path | What it is |
| --- | --- |
| `pstack/` | pstack, copied from cursor/plugins at `c6a1d764ee9eb0308ee099e17c04e566c76128b9`, plus the Antigravity install lines in its README, guide page 1, and `poteto-help`. |
| `cursor-team-kit/` | The `deslop`, `control-cli`, and `control-ui` skills and their license, copied from cursor/plugins at the same commit. pstack's workflows call them. |
| `pstack/docs/harness/antigravity.md` | The Antigravity adapter. Skills that use Cursor names point to it. |
| `scripts/generate-pstack-harness-trees.mjs` | Writes `harness/pstack/antigravity/` from `pstack/` and `cursor-team-kit/`. `--check` fails when the tree is out of date. |
| `scripts/check-pstack-docs.mjs` | Checks the pstack README and guide against the skills. |
| `harness/pstack/antigravity/` | The generated plugin that Antigravity installs. Do not edit it by hand. |

After you change `pstack/`, run `node scripts/generate-pstack-harness-trees.mjs` and commit the result. CI fails while the generated tree is out of date.
