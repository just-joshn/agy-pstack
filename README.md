# agy-pstack

This is the Google Antigravity port of Lauren Tan’s pstack. Install [`dist/pstack`](dist/pstack) with Antigravity CLI:

```sh
agy plugin install "$PWD/dist/pstack"
```

Start a new conversation and use `/pstack:poteto-mode` with a goal and a checkable finish condition. Use `/pstack:poteto-help` to find a workflow.

agy-pstack has its own release version in `VERSION`. The [changelog](CHANGELOG.md) lists the upstream pstack version bundled in each release.

## Rebuild

Use Python 3.10 or later and Git. The build fetches the exact commit in [`upstream.lock`](upstream.lock) and reads the Git tree at that commit. It does not need an npm install or an editable upstream checkout.

```sh
python3 scripts/build.py dist/rebuild
python3 scripts/verify.py dist/pstack dist/rebuild
agy plugin validate --strict dist/rebuild
```

To build offline, pass `--upstream /path/to/cursor/plugins` with the same commit already present. The output directory must be new. Files in `dist/pstack` are generated. Update `native/` for Antigravity-specific changes and `upstream.lock` for source updates.

The [contract](CONTRACT.md) lists the upstream behaviors and how they map to Antigravity. The [adaptor](dist/pstack/docs/harness/antigravity.md) describes the installed workflow. The [verification record](VERIFICATION.md) gives the exact commands and observed results.
