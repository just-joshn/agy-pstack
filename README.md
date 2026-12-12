# agy-pstack

This is the Google Antigravity port of Lauren Tan’s pstack. Install [`harness/pstack/antigravity`](harness/pstack/antigravity) with Antigravity CLI:

```sh
agy plugin install "$PWD/harness/pstack/antigravity"
```

Start a new conversation and use `/pstack:poteto-mode` with a goal and a checkable finish condition. Use `/pstack:poteto-help` to find a workflow.

agy-pstack has its own release version in `VERSION`. The [changelog](CHANGELOG.md) lists the upstream pstack version bundled in each release.

## Rebuild

Use Python 3.10 or later and Git. The build fetches the exact commit in [`upstream.lock`](upstream.lock) and reads the Git tree at that commit. It does not need an npm install or an editable upstream checkout.

```sh
python3 scripts/build.py .scratch/rebuild
python3 scripts/verify.py harness/pstack/antigravity .scratch/rebuild
agy plugin validate --strict .scratch/rebuild
```

To build offline, pass `--upstream /path/to/cursor/plugins` with the same commit already present. The output directory must be new. Edit the [Antigravity adaptor](docs/harness/antigravity.md) at its source path. Update `native/` for the other Antigravity files and `upstream.lock` for upstream source updates. After changing inputs, validate a clean build and replace the generated `harness/pstack/antigravity` tree with that build.

The [contract](CONTRACT.md) lists the upstream behaviors and how they map to Antigravity. The [verification record](VERIFICATION.md) gives the exact commands and observed results.
