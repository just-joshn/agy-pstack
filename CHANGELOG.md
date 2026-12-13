# Changelog

The plugin's version is the version of pstack it bundles.

## Unreleased

- Renamed the repository and project documentation from `agy-pstack` to `pstack-agy-adaptor`. The plugin name stays `pstack`, and the install command now uses `https://github.com/just-joshn/pstack-agy-adaptor/tree/main/harness/pstack/antigravity`.

## 0.15.51

The first release of pstack for Antigravity.

- Bundles pstack 0.15.51 from cursor/plugins at `c6a1d764ee9eb0308ee099e17c04e566c76128b9`: 60 skills and the `poteto-agent` and `comment-sicko` agents.
- Bundles `deslop`, `control-cli`, `control-ui`, and `verify-this` from cursor-team-kit.
- Adds the Antigravity adapter, `docs/harness/antigravity.md`, which maps pstack's Cursor names to Antigravity. The 23 skills that point to the Claude Code adapter in cursor/plugins point to it.
- Installs with `agy plugin install https://github.com/just-joshn/pstack-agy-adaptor/tree/main/harness/pstack/antigravity`. Skills run as `/pstack:<name>`.
