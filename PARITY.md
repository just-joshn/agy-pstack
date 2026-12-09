# Plugin parity

| Check | Result | Counts |
| --- | --- | --- |
| Claude file set | PASS | 629 Claude files; 628 counterparts; 5 extras |
| Claude content | PASS | 599 byte-identical; 22 identical after adapter line; 3 with required Claude adapter href rewrite |
| Wrapped skills | PASS | 23 Claude; 23 Antigravity pstack; 0 bundled |
| Agent parity | PASS | 2 of 2 agents checked without differences |
| Cursor plugin content | PASS | 625 skill and guide files; 3 needed href normalization; 2 agents checked separately |
| Adapter coverage | PASS | 6 Claude sections; 30 Claude rows; 18 used keys |
| Manifest | PASS | 7 upstream fields; 5 Antigravity fields; 0 issues |
| agy strict validation | PASS | 0 findings; 0 errors or warnings |

## agy validation output

```json
{
  "dir": "agy-pstack",
  "manifest": "plugin.json",
  "name": "agy-pstack",
  "agentPluginsSpec": false,
  "components": {
    "agents": 2,
    "hooks": 0,
    "mcpServers": 0,
    "rules": 0,
    "sidecars": 0,
    "skills": 63
  },
  "findings": []
}
```

## File classifications

| File | Classification |
| --- | --- |
| `agents/comment-sicko.md` | Converted agent |
| `agents/poteto-agent.md` | Converted agent |
| `assets/logo.png` | Antigravity plugin logo |
| `docs/guide/01-setup.md` | Claude adapter href rewritten to GitHub |
| `docs/guide/02-poteto-mode.md` | Byte-identical |
| `docs/guide/03-understand.md` | Byte-identical |
| `docs/guide/04-design.md` | Byte-identical |
| `docs/guide/05-build-and-clean.md` | Byte-identical |
| `docs/guide/06-verify-and-ship.md` | Byte-identical |
| `docs/guide/07-overnight.md` | Byte-identical |
| `docs/guide/08-principles.md` | Byte-identical |
| `docs/guide/09-make-it-yours.md` | Byte-identical |
| `docs/guide/10-recipes-and-pitfalls.md` | Byte-identical |
| `docs/guide/images/design.jpg` | Byte-identical |
| `docs/guide/images/overnight.jpg` | Byte-identical |
| `docs/guide/images/recipes.jpg` | Byte-identical |
| `docs/guide/images/router.jpg` | Byte-identical |
| `docs/guide/images/understanding.jpg` | Byte-identical |
| `docs/guide/images/verification.jpg` | Byte-identical |
| `docs/guide/README.md` | Byte-identical |
| `docs/harness/antigravity.md` | Antigravity adapter |
| `LICENSE` | Byte-identical |
| `licenses/cursor-team-kit-LICENSE` | License for the bundled dependencies |
| `plugin.json` | Antigravity manifest |
| `README.md` | Claude adapter href rewritten to GitHub |
| `skills/architect/SKILL.md` | Identical after adapter line |
| `skills/arena/SKILL.md` | Identical after adapter line |
| `skills/automate-me/SKILL.md` | Identical after adapter line |
| `skills/benchmark-checklist/SKILL.md` | Byte-identical |
| `skills/blast-radius/SKILL.md` | Byte-identical |
| `skills/bro/SKILL.md` | Byte-identical |
| `skills/control-cli/SKILL.md` | Bundled cursor-team-kit skill: control-cli |
| `skills/control-ui/SKILL.md` | Bundled cursor-team-kit skill: control-ui |
| `skills/correct/SKILL.md` | Byte-identical |
| `skills/create-formal-verification-skill/SKILL.md` | Identical after adapter line |
| `skills/create-verification-skill/references/feature-map-example/create-note.md` | Byte-identical |
| `skills/create-verification-skill/references/feature-map-example/README.md` | Byte-identical |
| `skills/create-verification-skill/references/feature-map-example/search.md` | Byte-identical |
| `skills/create-verification-skill/SKILL.md` | Identical after adapter line |
| `skills/deslop/SKILL.md` | Bundled cursor-team-kit skill: deslop |
| `skills/figure-it-out/SKILL.md` | Identical after adapter line |
| `skills/how/SKILL.md` | Identical after adapter line |
| `skills/in-your-own-words/SKILL.md` | Byte-identical |
| `skills/interrogate/SKILL.md` | Identical after adapter line |
| `skills/ketchup-video/SKILL.md` | Byte-identical |
| `skills/ketchup/SKILL.md` | Byte-identical |
| `skills/maintain-formal-verification-skill/SKILL.md` | Identical after adapter line |
| `skills/maintain-verification-skill/SKILL.md` | Identical after adapter line |
| `skills/make-bot-ui/SKILL.md` | Identical after adapter line |
| `skills/no-comments/SKILL.md` | Identical after adapter line |
| `skills/no-prose/SKILL.md` | Identical after adapter line |
| `skills/poteto-help/references/prompting.md` | Byte-identical |
| `skills/poteto-help/references/recipes.md` | Byte-identical |
| `skills/poteto-help/SKILL.md` | Claude adapter href rewritten to GitHub; adapter line replaced |
| `skills/poteto-mode/playbooks/authoring-a-skill.md` | Byte-identical |
| `skills/poteto-mode/playbooks/autonomous-run.md` | Byte-identical |
| `skills/poteto-mode/playbooks/autopilot-full.md` | Byte-identical |
| `skills/poteto-mode/playbooks/autopilot-stack.md` | Byte-identical |
| `skills/poteto-mode/playbooks/babysit.md` | Byte-identical |
| `skills/poteto-mode/playbooks/bug-fix.md` | Byte-identical |
| `skills/poteto-mode/playbooks/eval.md` | Byte-identical |
| `skills/poteto-mode/playbooks/feature.md` | Byte-identical |
| `skills/poteto-mode/playbooks/hillclimb.md` | Byte-identical |
| `skills/poteto-mode/playbooks/investigation.md` | Byte-identical |
| `skills/poteto-mode/playbooks/multi-phase-plan.md` | Byte-identical |
| `skills/poteto-mode/playbooks/opening-a-pr.md` | Byte-identical |
| `skills/poteto-mode/playbooks/pause-safely.md` | Byte-identical |
| `skills/poteto-mode/playbooks/perf-issue.md` | Byte-identical |
| `skills/poteto-mode/playbooks/prototype.md` | Byte-identical |
| `skills/poteto-mode/playbooks/refactoring.md` | Byte-identical |
| `skills/poteto-mode/playbooks/runtime-forensics.md` | Byte-identical |
| `skills/poteto-mode/playbooks/session-pickup.md` | Byte-identical |
| `skills/poteto-mode/playbooks/shipping.md` | Byte-identical |
| `skills/poteto-mode/playbooks/trace-forensics.md` | Byte-identical |
| `skills/poteto-mode/playbooks/visual-parity.md` | Byte-identical |
| `skills/poteto-mode/playbooks/worktree-cleanup.md` | Byte-identical |
| `skills/poteto-mode/references/bugbot-triage.md` | Byte-identical |
| `skills/poteto-mode/scripts/bootstrap.ts` | Byte-identical |
| `skills/poteto-mode/scripts/bun.lock` | Byte-identical |
| `skills/poteto-mode/scripts/package.json` | Byte-identical |
| `skills/poteto-mode/scripts/watch-pr/cli.test.ts` | Byte-identical |
| `skills/poteto-mode/scripts/watch-pr/cli.ts` | Byte-identical |
| `skills/poteto-mode/scripts/watch-pr/fakes.test-helper.ts` | Byte-identical |
| `skills/poteto-mode/scripts/watch-pr/github.test.ts` | Byte-identical |
| `skills/poteto-mode/scripts/watch-pr/github.ts` | Byte-identical |
| `skills/poteto-mode/scripts/watch-pr/policy.test.ts` | Byte-identical |
| `skills/poteto-mode/scripts/watch-pr/policy.ts` | Byte-identical |
| `skills/poteto-mode/scripts/watch-pr/render.ts` | Byte-identical |
| `skills/poteto-mode/scripts/watch-pr/tsconfig.json` | Byte-identical |
| `skills/poteto-mode/scripts/watch-pr/types.compile.ts` | Byte-identical |
| `skills/poteto-mode/scripts/watch-pr/types.ts` | Byte-identical |
| `skills/poteto-mode/scripts/watch-pr/watch-pr` | Byte-identical |
| `skills/poteto-mode/scripts/worktree-audit.sh` | Byte-identical |
| `skills/poteto-mode/SKILL.md` | Identical after adapter line |
| `skills/poteto-mode/worker.md` | Byte-identical |
| `skills/principle-attack-the-premise/SKILL.md` | Byte-identical |
| `skills/principle-boundary-discipline/SKILL.md` | Byte-identical |
| `skills/principle-build-the-lever/SKILL.md` | Byte-identical |
| `skills/principle-encode-lessons-in-structure/SKILL.md` | Byte-identical |
| `skills/principle-exhaust-the-design-space/SKILL.md` | Byte-identical |
| `skills/principle-experience-first/SKILL.md` | Byte-identical |
| `skills/principle-explain-the-number/SKILL.md` | Byte-identical |
| `skills/principle-fix-root-causes/SKILL.md` | Byte-identical |
| `skills/principle-foundational-thinking/SKILL.md` | Byte-identical |
| `skills/principle-guard-the-context-window/SKILL.md` | Byte-identical |
| `skills/principle-laziness-protocol/SKILL.md` | Byte-identical |
| `skills/principle-make-operations-idempotent/SKILL.md` | Byte-identical |
| `skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md` | Byte-identical |
| `skills/principle-minimize-reader-load/SKILL.md` | Byte-identical |
| `skills/principle-model-the-domain/SKILL.md` | Byte-identical |
| `skills/principle-never-block-on-the-human/SKILL.md` | Byte-identical |
| `skills/principle-outcome-oriented-execution/SKILL.md` | Byte-identical |
| `skills/principle-prove-it-works/SKILL.md` | Byte-identical |
| `skills/principle-redesign-from-first-principles/SKILL.md` | Byte-identical |
| `skills/principle-separate-before-serializing-shared-state/SKILL.md` | Byte-identical |
| `skills/principle-sequence-verifiable-units/SKILL.md` | Byte-identical |
| `skills/principle-subtract-before-you-add/SKILL.md` | Byte-identical |
| `skills/principle-test-behavior-not-implementation/SKILL.md` | Byte-identical |
| `skills/principle-type-system-discipline/SKILL.md` | Identical after adapter line |
| `skills/recall/SKILL.md` | Identical after adapter line |
| `skills/reflect/SKILL.md` | Identical after adapter line |
| `skills/reframe/SKILL.md` | Byte-identical |
| `skills/setup-pstack/SKILL.md` | Identical after adapter line |
| `skills/sharpen/SKILL.md` | Byte-identical |
| `skills/show-me-your-work/references/decision-log-template.tsv` | Byte-identical |
| `skills/show-me-your-work/scripts/log.sh` | Byte-identical |
| `skills/show-me-your-work/SKILL.md` | Identical after adapter line |
| `skills/statechart/references/render.md` | Byte-identical |
| `skills/statechart/scripts/backends/cfg.ts` | Byte-identical |
| `skills/statechart/scripts/backends/mermaid.ts` | Byte-identical |
| `skills/statechart/scripts/backends/plain-text.ts` | Byte-identical |
| `skills/statechart/scripts/backends/report.ts` | Byte-identical |
| `skills/statechart/scripts/frontends/config.ts` | Byte-identical |
| `skills/statechart/scripts/frontends/dot.ts` | Byte-identical |
| `skills/statechart/scripts/frontends/marks.ts` | Byte-identical |
| `skills/statechart/scripts/frontends/messages.ts` | Byte-identical |
| `skills/statechart/scripts/frontends/spec.ts` | Byte-identical |
| `skills/statechart/scripts/frontends/trace.ts` | Byte-identical |
| `skills/statechart/scripts/frontends/value.ts` | Byte-identical |
| `skills/statechart/scripts/frontends/verdict.ts` | Byte-identical |
| `skills/statechart/scripts/frontends/view.ts` | Byte-identical |
| `skills/statechart/scripts/ir.ts` | Byte-identical |
| `skills/statechart/scripts/janitor.ts` | Byte-identical |
| `skills/statechart/scripts/kill.ts` | Byte-identical |
| `skills/statechart/scripts/lean/backends/lemma-chart.ts` | Byte-identical |
| `skills/statechart/scripts/lean/backends/mermaid.ts` | Byte-identical |
| `skills/statechart/scripts/lean/backends/proof-chart.ts` | Byte-identical |
| `skills/statechart/scripts/lean/backends/report.ts` | Byte-identical |
| `skills/statechart/scripts/lean/Extract.lean` | Byte-identical |
| `skills/statechart/scripts/lean/frontends/facts.ts` | Byte-identical |
| `skills/statechart/scripts/lean/frontends/view.ts` | Byte-identical |
| `skills/statechart/scripts/lean/ir.ts` | Byte-identical |
| `skills/statechart/scripts/lean/passes/attribute.ts` | Byte-identical |
| `skills/statechart/scripts/lean/passes/blocks.ts` | Byte-identical |
| `skills/statechart/scripts/lean/passes/budget.ts` | Byte-identical |
| `skills/statechart/scripts/lean/passes/check.ts` | Byte-identical |
| `skills/statechart/scripts/lean/passes/contract.ts` | Byte-identical |
| `skills/statechart/scripts/lean/passes/fold.ts` | Byte-identical |
| `skills/statechart/scripts/lean/passes/inline.ts` | Byte-identical |
| `skills/statechart/scripts/lean/passes/mark.ts` | Byte-identical |
| `skills/statechart/scripts/lean/passes/reduce.ts` | Byte-identical |
| `skills/statechart/scripts/lean/passes/trust.ts` | Byte-identical |
| `skills/statechart/scripts/lean/passes/view-lemmas.ts` | Byte-identical |
| `skills/statechart/scripts/lean/pipeline.ts` | Byte-identical |
| `skills/statechart/scripts/lean/run.ts` | Byte-identical |
| `skills/statechart/scripts/lean/toolchain.ts` | Byte-identical |
| `skills/statechart/scripts/package.json` | Byte-identical |
| `skills/statechart/scripts/passes/annotate.ts` | Byte-identical |
| `skills/statechart/scripts/passes/label.ts` | Byte-identical |
| `skills/statechart/scripts/passes/lift.ts` | Byte-identical |
| `skills/statechart/scripts/passes/loop-check.ts` | Byte-identical |
| `skills/statechart/scripts/passes/paths.ts` | Byte-identical |
| `skills/statechart/scripts/passes/reach.ts` | Byte-identical |
| `skills/statechart/scripts/passes/region-check.ts` | Byte-identical |
| `skills/statechart/scripts/passes/regions.ts` | Byte-identical |
| `skills/statechart/scripts/pipeline.ts` | Byte-identical |
| `skills/statechart/scripts/run.ts` | Byte-identical |
| `skills/statechart/scripts/statechart` | Byte-identical |
| `skills/statechart/scripts/statechart.ts` | Byte-identical |
| `skills/statechart/scripts/test/chart.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/charts/Braces.mmd` | Byte-identical |
| `skills/statechart/scripts/test/charts/Escapes.mmd` | Byte-identical |
| `skills/statechart/scripts/test/charts/Phases.mmd` | Byte-identical |
| `skills/statechart/scripts/test/cli.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/config-fuzz.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/ConfigOracle.java` | Byte-identical |
| `skills/statechart/scripts/test/corpus.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Counter/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Counter/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Counter/Counter.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Counter/Counter.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Counter/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Counter/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Counter/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Counter/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterAction/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterAction/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterAction/CounterAction.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterAction/CounterAction.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterAction/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterAction/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterAction/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterAction/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterAction/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterAction/verdict-2.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterAction/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterAction/verdict-3.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/CounterDeadlock.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/CounterDeadlock.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/verdict-2.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterDeadlock/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterFan/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterFan/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterFan/CounterFan.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterFan/CounterFan.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterFan/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterFan/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterFan/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterFan/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterFan/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterFan/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterGuard/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterGuard/ChartRun.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterGuard/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterGuard/CounterGuard.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterGuard/CounterGuard.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterGuard/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterGuard/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterGuard/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterGuard/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterGuard/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterGuard/verdict-2.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterGuard/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPast/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPast/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPast/CounterInitPast.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPast/CounterInitPast.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPast/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPast/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPast/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPast/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPast/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPast/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/CounterInitPastHolds.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/CounterInitPastHolds.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInitPastHolds/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInstance/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInstance/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInstance/CounterInstance.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInstance/CounterInstance.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInstance/CounterSteps.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInstance/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInstance/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInstance/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInstance/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterInstance/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterJump/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterJump/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterJump/CounterJump.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterJump/CounterJump.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterJump/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterJump/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterJump/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterJump/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterJump/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterJump/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterLoop/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterLoop/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterLoop/CounterLoop.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterLoop/CounterLoop.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterLoop/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterLoop/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterLoop/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterLoop/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterLoop/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterOrder/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterOrder/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterOrder/CounterOrder.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterOrder/CounterOrder.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterOrder/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterOrder/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterOrder/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterOrder/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterOrder/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterOrder/verdict-2.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterOrder/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterRules/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterRules/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterRules/CounterRules.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterRules/CounterRules.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterRules/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterRules/Moves.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterRules/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterRules/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterRules/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterRules/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterRules/verdict-2.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterRules/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterRules/verdict-3.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterRules/verdict-3.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterRules/verdict-4.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStart/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStart/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStart/CounterStart.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStart/CounterStart.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStart/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStart/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStart/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStart/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStart/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStart/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStop/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStop/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStop/CounterStop.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStop/CounterStop.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStop/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStop/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStop/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterStop/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTie/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTie/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTie/CounterTie.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTie/CounterTie.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTie/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTie/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTie/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTie/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTie/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTie/verdict-2.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTie/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTie/verdict-3.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTie/verdict-3.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTie/verdict-4.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/CounterTieInGraph.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/CounterTieInGraph.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterTieInGraph/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterView/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterView/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterView/CounterView.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterView/CounterView.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterView/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterView/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterView/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterView/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterView/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterView/verdict-2.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterView/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterView/verdict-3.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterView/verdict-3.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterView/verdict-4.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/CounterView/view.mjs` | Byte-identical |
| `skills/statechart/scripts/test/corpus/DieHard/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/DieHard/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/DieHard/DieHard.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/DieHard/DieHard.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/DieHard/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/DieHard/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/DieHard/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/DieHard/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/DieHard/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/DieHard/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/FirstRule/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/FirstRule/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/FirstRule/FirstRule.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/FirstRule/FirstRule.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/FirstRule/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/FirstRule/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/FirstRule/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-2.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-3.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-3.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-4.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/FirstRule/verdict-4.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/HiddenClock/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/HiddenClock/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/HiddenClock/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/HiddenClock/HiddenClock.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/HiddenClock/HiddenClock.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/HiddenClock/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/HiddenClock/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/HiddenClock/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/HiddenClock/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Login/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Login/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Login/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Login/Login.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Login/Login.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Login/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Login/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Login/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Login/view.mjs` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginGuarded/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginGuarded/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginGuarded/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginGuarded/LoginGuarded.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginGuarded/LoginGuarded.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginGuarded/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginGuarded/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginGuarded/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginGuarded/view.mjs` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginParallel/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginParallel/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginParallel/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginParallel/LoginParallel.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginParallel/LoginParallel.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginParallel/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginParallel/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginParallel/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginParallel/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginParallel/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/LoginParallel/view.mjs` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayer/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayer/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayer/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayer/MediaPlayer.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayer/MediaPlayer.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayer/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayer/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayer/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayer/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayer/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayer/view.mjs` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/MediaPlayerFixed.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/MediaPlayerFixed.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerFixed/view.mjs` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/MediaPlayer.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/MediaPlayerProps.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/MediaPlayerProps.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-3.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-4.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-4.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-5.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-5.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/verdict-6.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/MediaPlayerProps/view.mjs` | Byte-identical |
| `skills/statechart/scripts/test/corpus/PickWorker/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/PickWorker/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/PickWorker/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/PickWorker/PickWorker.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/PickWorker/PickWorker.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/PickWorker/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/PickWorker/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/PickWorker/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Shadow/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Shadow/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Shadow/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Shadow/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Shadow/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Shadow/Shadow.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Shadow/Shadow.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Shadow/ShadowLib.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Shadow/ShadowSub.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/Shadow/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/SpacedNames/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/SpacedNames/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/SpacedNames/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/SpacedNames/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/SpacedNames/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/SpacedNames/SpacedNames.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/SpacedNames/SpacedNames.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/SpacedNames/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/SpacedNames/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/SpacedNames/verdict-2.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/SpacedNames/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhase/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhase/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhase/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhase/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhase/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhase/TwoPhase.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhase/TwoPhase.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhase/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhase/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhase/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhase/view.mjs` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/TwoPhaseFixed.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/TwoPhaseFixed.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TwoPhaseFixed/view.mjs` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TypeGuard/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TypeGuard/ChartRun.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TypeGuard/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TypeGuard/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TypeGuard/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TypeGuard/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TypeGuard/TypeGuard.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TypeGuard/TypeGuard.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TypeGuard/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TypeGuard/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TypeGuard/verdict-2.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/TypeGuard/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/chart.mmd` | Byte-identical |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/ChartRun.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/graph.dot` | Byte-identical |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/report.md` | Byte-identical |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/UserNoDeadlock.cfg` | Byte-identical |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/UserNoDeadlock.tla` | Byte-identical |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/verdict-1.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/verdict-1.out` | Byte-identical |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/verdict-2.exit` | Byte-identical |
| `skills/statechart/scripts/test/corpus/UserNoDeadlock/verdict-2.out` | Byte-identical |
| `skills/statechart/scripts/test/differential.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/drawn.ts` | Byte-identical |
| `skills/statechart/scripts/test/grid/Grid.cfg` | Byte-identical |
| `skills/statechart/scripts/test/grid/Grid.tla` | Byte-identical |
| `skills/statechart/scripts/test/grid/sany.out` | Byte-identical |
| `skills/statechart/scripts/test/java.ts` | Byte-identical |
| `skills/statechart/scripts/test/labels.ts` | Byte-identical |
| `skills/statechart/scripts/test/lean-attribute.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/lean-cli.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/BranchFold/BranchFold.lean` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/BranchFold/expected.exit` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/BranchFold/facts.json` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/BranchFold/lemmas.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/BranchFold/proof.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/BranchFold/report.md` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/Clean/Clean.lean` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/Clean/expected.exit` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/Clean/facts.json` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/Clean/lemmas.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/Clean/proof.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/Clean/report.md` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/CustomAxiom/CustomAxiom.lean` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/CustomAxiom/expected.exit` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/CustomAxiom/facts.json` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/CustomAxiom/lemmas.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/CustomAxiom/proof.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/CustomAxiom/report.md` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/EquationArms/EquationArms.lean` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/EquationArms/expected.exit` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/EquationArms/facts.json` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/EquationArms/lemmas.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/EquationArms/proof.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/EquationArms/report.md` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/ErrorTactic/ErrorTactic.lean` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/ErrorTactic/expected.exit` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/ErrorTactic/facts.json` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/ErrorTactic/lemmas.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/ErrorTactic/proof.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/ErrorTactic/report.md` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/InlineSubproof/expected.exit` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/InlineSubproof/facts.json` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/InlineSubproof/InlineSubproof.lean` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/InlineSubproof/lemmas.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/InlineSubproof/proof.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/InlineSubproof/report.md` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/Mutual/expected.exit` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/Mutual/facts.json` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/Mutual/lemmas.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/Mutual/Mutual.lean` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/Mutual/proof.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/Mutual/report.md` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/NativeDecide/expected.exit` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/NativeDecide/facts.json` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/NativeDecide/lemmas.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/NativeDecide/NativeDecide.lean` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/NativeDecide/proof.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/NativeDecide/report.md` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/TermMode/expected.exit` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/TermMode/facts.json` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/TermMode/lemmas.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/TermMode/report.md` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/TermMode/TermMode.lean` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/WithSorry/expected.exit` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/WithSorry/facts.json` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/WithSorry/lemmas.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/WithSorry/proof.mmd` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/WithSorry/report.md` | Byte-identical |
| `skills/statechart/scripts/test/lean-corpus/WithSorry/WithSorry.lean` | Byte-identical |
| `skills/statechart/scripts/test/lean-deps.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/lean-live.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/lean-render.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/lean-steps.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/lean-view.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/messages.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/pipeline.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/plain-tlc.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/render.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/tlc-out.test.ts` | Byte-identical |
| `skills/statechart/scripts/test/tlc.ts` | Byte-identical |
| `skills/statechart/scripts/tsconfig.json` | Byte-identical |
| `skills/statechart/scripts/worker.ts` | Byte-identical |
| `skills/statechart/SKILL.md` | Byte-identical |
| `skills/swarm/SKILL.md` | Identical after adapter line |
| `skills/tdd/SKILL.md` | Byte-identical |
| `skills/teach/SKILL.md` | Identical after adapter line |
| `skills/technical-writing/SKILL.md` | Identical after adapter line |
| `skills/typescript-best-practices/references/patterns.md` | Byte-identical |
| `skills/typescript-best-practices/SKILL.md` | Byte-identical |
| `skills/unslop/SKILL.md` | Byte-identical |
| `skills/why/SKILL.md` | Byte-identical |
