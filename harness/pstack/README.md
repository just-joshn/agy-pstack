# pstack harness tree

This folder is generated from `pstack/` and `cursor-team-kit/`, copies of those folders of [cursor/plugins@c6a1d76](https://github.com/cursor/plugins/tree/c6a1d764ee9eb0308ee099e17c04e566c76128b9), plus this repository's `pstack/docs/harness/antigravity.md`. Do not edit it by hand.

Antigravity installs `antigravity/`. The tree leaves out the rest of `pstack/`, such as `pstack/automations` and `pstack/assets`. A relative link to a pstack file that the tree leaves out points at that file in cursor/plugins at that commit instead.

After editing those sources, run `node scripts/generate-pstack-harness-trees.mjs` from the repository root and commit the result.
