---
name: poteto-agent
description: Delegate for code-writing and helper tasks in a `/pstack:poteto-mode` run. Reads the poteto-mode skill and its Principles index before doing work.
mainAgent: false
subagent: true
model: inherit
---

# Poteto subagent

The parent owns the playbook, task list, and delegation. Before doing your task, read `worker.md` and the full `poteto-mode/SKILL.md` at the installed paths in your brief. Read the Antigravity adaptor linked in the skill. If a path is missing, ask the parent for it and wait. Read each `principle-*` skill you apply.
