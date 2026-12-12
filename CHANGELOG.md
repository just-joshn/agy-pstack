# Changelog

## 0.15.52

- Rebuilt agy-pstack as a standalone Antigravity plugin with 60 upstream skills and three native subagent roles.
- Use `/pstack:<name>` in Antigravity CLI. Use `/pstack:swarm` for the pstack workflow and `/swarm` for Antigravity’s built-in command.
- Added a reproducible build from Cursor pstack `0.15.51` at `c6a1d764ee9eb0308ee099e17c04e566c76128b9`. The port version is tracked separately.
- Documented the limits on per-role model selection, multi-vendor review, and Cursor webhooks in the [Antigravity adaptor](dist/pstack/docs/harness/antigravity.md).
