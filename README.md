# agy-pstack

This is the Google Antigravity port of Lauren Tan’s pstack. Install [`harness/pstack/antigravity`](harness/pstack/antigravity) with Antigravity CLI:

```sh
agy plugin install "$PWD/harness/pstack/antigravity"
```

Start a new conversation and use `/pstack:poteto-mode` with a goal and a checkable finish condition. Use `/pstack:poteto-help` to find a workflow.

agy-pstack has its own release version in `VERSION`. The [changelog](CHANGELOG.md) lists the upstream pstack version bundled in each release.

## Rebuild

Use Node.js 22.18 or later and Git. The build fetches the exact commit in [`upstream.lock`](upstream.lock) and reads its Git objects. It needs no npm install or upstream checkout.

```sh
node scripts/build.ts .scratch/rebuild
node scripts/verify.ts harness/pstack/antigravity .scratch/rebuild
agy plugin validate --strict .scratch/rebuild
```

To build offline, pass `--upstream /path/to/cursor/plugins` with the same commit already present. The output directory must be new. Edit the [Antigravity adaptor](src/antigravity.md) or the agent definitions in [`src/agents/`](src/agents) at their source paths. When updating `upstream.lock`, review the Antigravity agent definitions against any upstream agent changes. Validate a clean build before replacing the generated tree.

The [contract](CONTRACT.md) lists the upstream behaviors and how they map to Antigravity. The [verification record](VERIFICATION.md) gives the exact commands and observed results.
