#!/usr/bin/env bash
set -uo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/evidence/tui"
SESSION="agy-pstack-tui-$$"
WORKSPACE="$(mktemp -d)"
mkdir -p "$OUT"
failures=0
trap 'tmux kill-session -t "$SESSION" 2>/dev/null; rm -rf "$WORKSPACE"' EXIT

sanitize() {
	sed -E "s|$HOME|~|g; s/[[:alnum:]._%+-]+@[[:alnum:].-]+/<redacted-email>/g"
}

screen() { tmux capture-pane -pt "$SESSION" | sed '/^[[:space:]]*$/d'; }

waitfor() {
	for _ in $(seq 1 240); do
		grep -Eq "$1" <<<"$(screen)" && return 0
		sleep 0.5
	done
	return 1
}

waitgone() {
	for _ in $(seq 1 240); do
		grep -Eq "$1" <<<"$(screen)" || return 0
		sleep 0.5
	done
	return 1
}

check() {
	if waitfor "$2"; then echo "PASS $1"; else
		echo "FAIL $1"
		failures=$((failures + 1))
	fi
	screen | sanitize >"$OUT/$3.txt"
}

git -C "$WORKSPACE" init -q
tmux new-session -d -s "$SESSION" -x 160 -y 45 -c "$WORKSPACE" -- agy
waitfor 'Do you trust|auto ·|default ·' || true
if grep -q 'Do you trust' <<<"$(screen)"; then tmux send-keys -t "$SESSION" Enter; fi
waitfor '^> *$'

tmux send-keys -t "$SESSION" -l '/agy-pstack:poteto'
check "slash menu offers /agy-pstack:poteto-mode" "/agy-pstack:poteto-mode +poteto's agent style" slash-menu
tmux send-keys -t "$SESSION" Escape
waitgone 'tab Complete'
tmux send-keys -t "$SESSION" C-u
waitfor '^> *$'

tmux send-keys -t "$SESSION" -l '/skills'
waitfor '^> /skills *$'
tmux send-keys -t "$SESSION" Enter
check "/skills lists the plugin as a skill source" 'From ~/.gemini/config/plugins/agy-pstack' skills-panel
tmux send-keys -t "$SESSION" Escape
waitgone 'enter View'

tmux send-keys -t "$SESSION" -l 'Harness check. Call ask_question once with one question "Pick a budget" and options large, medium, small (not multi-select). After I answer, reply with exactly CHOSEN=<my choice> and nothing else.'
tmux send-keys -t "$SESSION" Enter
check "ask_question renders an interactive question" 'Question 1/1: Pick a budget' ask-question-widget
tmux send-keys -t "$SESSION" Down Enter
check "ask_question returns the chosen option" '^[[:space:]]*CHOSEN=medium[[:space:]]*$' ask-question-answer

echo "$failures failure(s). Screens in $OUT"
exit $((failures > 0))
