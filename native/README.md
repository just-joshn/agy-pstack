# pstack for Antigravity

pstack is Lauren Tan’s set of engineering skills, playbooks, and principles. This port packages the upstream workflows for Google Antigravity. The [upstream README](UPSTREAM.md), [guide](docs/guide/README.md), and [MIT license](LICENSE) come with the plugin.

## Use the plugin

Install this directory and start a new Antigravity conversation:

```sh
agy plugin install /path/to/pstack
agy plugin list --json
```

In the CLI, use `/pstack:poteto-mode` followed by your goal and a checkable finish condition. Use `/pstack:poteto-help` to pick a skill and `/pstack:swarm` for pstack’s parallel-worker workflow. Antigravity’s `/swarm` is a separate command.

The [Antigravity adaptor](docs/harness/antigravity.md) applies to every bundled workflow. Read it when the upstream guide describes Cursor or Claude Code. [The inventory](docs/inventory.json) records the upstream commit, skills, agents, and bundled references.
