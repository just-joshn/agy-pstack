# pstack harness tree

This folder is generated from `pstack/skills`, `pstack/agents`, `pstack/docs/guide`, `pstack/README.md`, `pstack/LICENSE`, and `pstack/plugin.json` in [cursor/plugins](https://github.com/cursor/plugins) `main`. Do not edit it by hand, except for `antigravity/docs/harness/antigravity.md` and `antigravity/skills/control-cli`, `antigravity/skills/control-ui`, `antigravity/skills/deslop`, `antigravity/skills/verify-this`, which are maintained here.

Antigravity installs `antigravity/`. The tree leaves out the rest of `pstack/`, such as `pstack/automations` and `pstack/assets`. A relative link to a pstack file that the tree leaves out points at that file on GitHub `main` instead.

After editing those files, run `node scripts/generate-pstack-harness-trees.mjs` from the repository root and commit the result.
