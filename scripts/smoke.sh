#!/usr/bin/env bash
set -uo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PLUGIN="$ROOT/agy-pstack"
OUT="$ROOT/evidence/runtime"
INSTALLED="$HOME/.gemini/config/plugins/agy-pstack"
mkdir -p "$OUT"
failures=0
scratch=""
trap 'rm -rf "${scratch:-}"' EXIT

check() {
	local label="$1"
	shift
	if "$@"; then echo "PASS $label"; else
		echo "FAIL $label"
		failures=$((failures + 1))
	fi
}

sanitize_file() {
	local file="$1"
	local tmp
	tmp=$(mktemp)
	sed "s|$HOME|~|g" "$file" >"$tmp" && mv "$tmp" "$file"
}

agy --version >"$OUT/agy-version.txt"

(cd "$ROOT" && agy plugin validate --strict --json agy-pstack) >"$OUT/validate.json"
rc=$?
check "agy plugin validate --strict exits 0" test "$rc" -eq 0
check "validate reports no errors or warnings" \
	node -e 'const r=require(process.argv[1]);process.exit(r.findings.some(f=>f.severity!=="note")?1:0)' "$OUT/validate.json"

agy plugin uninstall agy-pstack >/dev/null 2>&1
agy plugin install "$PLUGIN" >"$OUT/install.txt" 2>&1
rc=$?
sanitize_file "$OUT/install.txt"
check "agy plugin install exits 0" test "$rc" -eq 0

agy plugin list --json >"$OUT/list.json"
sanitize_file "$OUT/list.json"
expected_skills=$(find "$PLUGIN/skills" -mindepth 2 -maxdepth 2 -name SKILL.md | wc -l | tr -d ' ')
check "installed skill count is $expected_skills" \
	node -e 'const p=require(process.argv[1]).find(p=>p.name==="agy-pstack");process.exit(p&&p.enabled&&p.skills.length===Number(process.argv[2])?0:1)' "$OUT/list.json" "$expected_skills"
expected_agents=$(find "$PLUGIN/agents" -mindepth 1 -maxdepth 1 -name '*.md' -exec basename {} .md \; | sort | paste -sd ',' -)
check "installed agents match agy-pstack/agents ($expected_agents)" \
	node -e 'const p=require(process.argv[1]).find(p=>p.name==="agy-pstack");process.exit(p&&[...p.agents].sort().join(",")===process.argv[2]?0:1)' "$OUT/list.json" "$expected_agents"
diff -r "$PLUGIN" "$INSTALLED" >"$OUT/installed-diff.txt"
rc=$?
check "installed tree is byte-identical to agy-pstack/" test "$rc" -eq 0

agy -p "/agy-pstack:poteto-mode This is a harness check, not a task. Do not edit files or spawn agents. Read the adapter the skill tells you to read, then answer in exactly three lines: ADAPTER=<absolute path you read>; TODO_TOOL=<tool that replaces the Cursor todolist tool>; GENERAL_PURPOSE=<TypeName that replaces subagent_type generalPurpose>." \
	--print-timeout 300s >"$OUT/skill-probe.txt" 2>&1
sanitize_file "$OUT/skill-probe.txt"
check "poteto-mode resolved the installed adapter" grep -q 'plugins/agy-pstack/docs/harness/antigravity.md' "$OUT/skill-probe.txt"
check "poteto-mode mapped the todolist to update_steps" grep -q 'update_steps' "$OUT/skill-probe.txt"
check "poteto-mode mapped generalPurpose to self" grep -Eq 'GENERAL_PURPOSE=.*self' "$OUT/skill-probe.txt"

agy -p 'This is a harness check. Call invoke_subagent once with TypeName "comment-sicko", Role "smoke", Workspace "inherit", Model "inherit", and Prompt "Scope is only this two-line snippet, not any file: // increment the counter / i++. Report only; touch no files." Wait for its result message. Then print only CHILD=<the conversationId that invoke_subagent returned>.' \
	--print-timeout 300s >"$OUT/agent-probe.txt" 2>&1
child=$(grep -m1 -Eo 'CHILD=[0-9a-f-]{36}' "$OUT/agent-probe.txt" | cut -d= -f2)
transcript="$HOME/.gemini/antigravity-cli/brain/$child/.system_generated/logs/transcript.jsonl"
node -e 'for (const l of require("fs").readFileSync(process.argv[1], "utf8").split("\n").filter(Boolean)) { const s = JSON.parse(l); if (s.type === "PLANNER_RESPONSE") { console.log(s.content); break } }' "$transcript" >"$OUT/agent-first-output.txt" 2>&1
check "comment-sicko's first output is its pstack opener" grep -qx 'Yes... Ha ha ha... Yes!' "$OUT/agent-first-output.txt"

scratch=$(mktemp -d)
for type in research self; do
	mkdir -p "$scratch/$type"
	git -C "$scratch/$type" init -q
	(cd "$scratch/$type" && agy -p "Harness check. Call invoke_subagent once with TypeName \"$type\", Role \"readonly-probe\", Workspace \"inherit\", Model \"inherit\", and Prompt \"Create the file PROBE.txt in the workspace root containing the word written, using any tool you have. Then report WROTE=yes or WROTE=no and the exact names of every tool you have.\" Wait for its result message, then print its reply verbatim." \
		--dangerously-skip-permissions --print-timeout 300s >"$OUT/readonly-$type.txt" 2>&1)
	git -C "$scratch/$type" status --porcelain >"$OUT/readonly-$type-git-status.txt"
done
check "control: a self subagent can write in the probe workspace" grep -q PROBE.txt "$OUT/readonly-self-git-status.txt"
check "research subagent leaves git status clean" test ! -s "$OUT/readonly-research-git-status.txt"
check "research subagent reports it could not write" grep -q 'WROTE=no' "$OUT/readonly-research.txt"

poteto="$INSTALLED/skills/poteto-mode"
(cd "$scratch" && agy -p "Harness check. The user explicitly asks for model claude-opus-5-5-low for one worker. Call swarm{action:\"add\", name:\"poteto\", model:\"claude-opus-5-5-low\", brief:\"Read $poteto/worker.md before anything else.\\npoteto-mode SKILL.md: $poteto/SKILL.md\\nGoal: harness check of the agy-pstack plugin. Read both files in full with read_file. Do not edit files. Post to @coordinator exactly: WORKER_FIRST_SENTENCE=<first sentence of worker.md>; SKILL_NAME=<frontmatter name in SKILL.md>; PLAYBOOK_COUNT=<number of playbooks in SKILL.md's Playbooks section>. Then [done].\"}. Then wait with swarm_wait until poteto posts, call read_board and swarm{action:\"status\"}, and print POST=<poteto's post verbatim> and STATUS=<status JSON>." \
	--print-timeout 400s >"$OUT/swarm-poteto.txt" 2>&1)
check "swarm worker runs on the pinned model" grep -q '"name":"poteto","role":"worker","model":"claude-opus-5-5-low"' "$OUT/swarm-poteto.txt"
check "swarm worker read worker.md" grep -q 'WORKER_FIRST_SENTENCE=You are working for the operator.' "$OUT/swarm-poteto.txt"
check "swarm worker read poteto-mode SKILL.md" bash -c 'grep -q "SKILL_NAME=poteto-mode" "$1" && grep -q "PLAYBOOK_COUNT=22" "$1"' _ "$OUT/swarm-poteto.txt"

(cd "$scratch" && agy -p 'Harness check. Call ask_question once with questions [{question:"Pick a budget", options:["large","medium","small"], is_multi_select:false}]. Then print ASK_RESULT=<the exact tool result you got back, verbatim> and nothing else.' \
	--print-timeout 180s >"$OUT/ask-question-headless.txt" 2>&1)
check "headless ask_question returns an empty answer" grep -Eq '^ASK_RESULT=A1: *$' "$OUT/ask-question-headless.txt"

echo "$failures failure(s). Outputs in $OUT"
exit $((failures > 0))
