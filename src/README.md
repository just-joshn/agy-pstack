# pstack for Antigravity

pstack is Lauren Tan’s set of engineering skills, playbooks, and principles. This package installs in Google Antigravity. It includes the [upstream README](UPSTREAM.md), [guide](docs/guide/README.md), and [MIT license](LICENSE). The upstream README and guide also describe Cursor and Claude Code. Links to the Claude Code adaptor point to the pinned upstream source.

## Use the plugin

Install this directory and start a new Antigravity conversation:

```sh
agy plugin install /path/to/pstack
agy plugin list --json
```

In the CLI, use `/pstack:poteto-mode` followed by your goal and a checkable finish condition. Use `/pstack:poteto-help` to pick a skill and `/pstack:swarm` for pstack’s parallel-worker workflow. Antigravity’s `/swarm` is a separate command.

Read the [Antigravity adaptor](docs/harness/antigravity.md) when a skill points to it or the upstream guide describes Cursor or Claude Code.
