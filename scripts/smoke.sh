#!/usr/bin/env bash
set -uo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PLUGIN="$ROOT/agy-pstack"
OUT="$ROOT/evidence/runtime"
INSTALLED="$HOME/.gemini/config/plugins/agy-pstack"
mkdir -p "$OUT"
failures=0

check() {
	if eval "$2"; then echo "PASS $1"; else
		echo "FAIL $1"
		failures=$((failures + 1))
	fi
}

agy --version >"$OUT/agy-version.txt"

agy plugin validate --strict --json "$PLUGIN" >"$OUT/validate.json"
check "agy plugin validate --strict exits 0" "[ $? -eq 0 ]"
check "validate reports no errors or warnings" \
	"node -e 'const r=require(process.argv[1]);process.exit(r.findings.some(f=>f.severity!==\"note\")?1:0)' '$OUT/validate.json'"

agy plugin uninstall agy-pstack >/dev/null 2>&1
agy plugin install "$PLUGIN" >"$OUT/install.txt" 2>&1
check "agy plugin install exits 0" "[ $? -eq 0 ]"

agy plugin list --json >"$OUT/list.json"
expected_skills=$(ls "$PLUGIN/skills" | wc -l | tr -d ' ')
check "installed skill count is $expected_skills" \
	"node -e 'const p=require(process.argv[1]).find(p=>p.name===\"agy-pstack\");process.exit(p&&p.enabled&&p.skills.length===Number(process.argv[2])?0:1)' '$OUT/list.json' $expected_skills"
check "installed agents are comment-sicko and poteto-agent" \
	"node -e 'const p=require(process.argv[1]).find(p=>p.name===\"agy-pstack\");process.exit(JSON.stringify([...p.agents].sort())===JSON.stringify([\"comment-sicko\",\"poteto-agent\"])?0:1)' '$OUT/list.json'"
check "installed tree is byte-identical to agy-pstack/" "diff -r '$PLUGIN' '$INSTALLED' > '$OUT/installed-diff.txt'"

agy -p "/agy-pstack:poteto-mode This is a harness check, not a task. Do not edit files or spawn agents. Read the adapter the skill tells you to read, then answer in exactly three lines: ADAPTER=<absolute path you read>; TODO_TOOL=<tool that replaces the Cursor todolist tool>; GENERAL_PURPOSE=<TypeName that replaces subagent_type generalPurpose>." \
	--print-timeout 300s >"$OUT/skill-probe.txt" 2>&1
check "poteto-mode resolved the installed adapter" "grep -q 'plugins/agy-pstack/docs/harness/antigravity.md' '$OUT/skill-probe.txt'"
check "poteto-mode mapped the todolist to update_steps" "grep -q 'update_steps' '$OUT/skill-probe.txt'"
check "poteto-mode mapped generalPurpose to self" "grep -Eq 'GENERAL_PURPOSE=.*self' '$OUT/skill-probe.txt'"

agy -p 'This is a harness check. Call invoke_subagent once with TypeName "comment-sicko", Role "smoke", Workspace "inherit", Model "inherit", and Prompt "Scope is only this two-line snippet, not any file: // increment the counter / i++. Report only; touch no files." Wait for its result message. Then print only CHILD=<the conversationId that invoke_subagent returned>.' \
	--print-timeout 300s >"$OUT/agent-probe.txt" 2>&1
child=$(grep -Eo 'CHILD=[0-9a-f-]{36}' "$OUT/agent-probe.txt" | head -1 | cut -d= -f2)
transcript="$HOME/.gemini/antigravity-cli/brain/$child/.system_generated/logs/transcript.jsonl"
node -e 'for (const l of require("fs").readFileSync(process.argv[1], "utf8").split("\n").filter(Boolean)) { const s = JSON.parse(l); if (s.type === "PLANNER_RESPONSE") { console.log(s.content); break } }' "$transcript" >"$OUT/agent-first-output.txt" 2>&1
check "comment-sicko's first output is its pstack opener" "grep -qx 'Yes... Ha ha ha... Yes!' '$OUT/agent-first-output.txt'"

echo "$failures failure(s). Outputs in $OUT"
exit $((failures > 0))
