```json
{
  "read_file": {
    "ByteOffset": { "type": "INTEGER" },
    "EndLine": { "type": "INTEGER" },
    "Path": { "type": "STRING" },
    "StartLine": { "type": "INTEGER" }
  },
  "run_command": {
    "CommandLine": { "type": "STRING" },
    "IsDaemon": { "type": "BOOLEAN" },
    "NotificationTimeoutSeconds": { "type": "INTEGER" },
    "WaitMsBeforeAsync": { "type": "INTEGER" },
    "toolSummary": { "type": "STRING" }
  },
  "manage_task": {
    "Action": {
      "type": "STRING",
      "enum": ["list", "kill", "status", "send_input"]
    },
    "Input": { "type": "STRING" },
    "TaskId": { "type": "STRING" }
  },
  "update_steps": {
    "steps": {
      "type": "ARRAY",
      "items": {
        "type": "OBJECT",
        "properties": {
          "status": {
            "type": "STRING",
            "enum": ["pending", "in_progress", "done", "skipped", "failed"]
          },
          "title": { "type": "STRING" }
        }
      }
    }
  },
  "send_message": {
    "Message": { "type": "STRING" },
    "Recipient": { "type": "STRING" }
  },
  "schedule": {
    "CronExpression": { "type": "STRING" },
    "DurationSeconds": { "type": "INTEGER" },
    "ExactTiming": { "type": "BOOLEAN" },
    "IsDaemon": { "type": "BOOLEAN" },
    "MaxIterations": { "type": "INTEGER" },
    "Prompt": { "type": "STRING" },
    "TimerCondition": { "type": "STRING" }
  },
  "invoke_subagent": {
    "Model": {
      "type": "STRING",
      "enum": ["inherit", "flash_lite", "flash", "pro"]
    },
    "Prompt": { "type": "STRING" },
    "Role": { "type": "STRING" },
    "TypeName": { "type": "STRING" },
    "Workspace": { "type": "STRING" }
  },
  "define_subagent": {
    "Description": { "type": "STRING" },
    "EnableMCPTools": { "type": "BOOLEAN" },
    "EnableSubagentTools": { "type": "BOOLEAN" },
    "EnableWriteTools": { "type": "BOOLEAN" },
    "Name": { "type": "STRING" },
    "SystemPrompt": { "type": "STRING" }
  },
  "manage_subagents": {
    "Action": {
      "type": "STRING",
      "enum": ["list", "kill", "kill_all"]
    },
    "ConversationIds": {
      "type": "ARRAY",
      "items": { "type": "STRING" }
    }
  },
  "write_file": {
    "Append": { "type": "BOOLEAN" },
    "ArtifactMetadata": {
      "type": "OBJECT",
      "properties": {
        "RequestFeedback": { "type": "BOOLEAN" },
        "Summary": { "type": "STRING" },
        "UserFacing": { "type": "BOOLEAN" }
      }
    },
    "Content": { "type": "STRING" },
    "Overwrite": { "type": "BOOLEAN" },
    "Path": { "type": "STRING" }
  },
  "edit_file": {
    "ArtifactMetadata": {
      "type": "OBJECT",
      "properties": {
        "RequestFeedback": { "type": "BOOLEAN" },
        "Summary": { "type": "STRING" },
        "UserFacing": { "type": "BOOLEAN" }
      }
    },
    "Edits": {
      "type": "ARRAY",
      "items": {
        "type": "OBJECT",
        "properties": {
          "Replacement": { "type": "STRING" },
          "Target": { "type": "STRING" }
        }
      }
    },
    "Path": { "type": "STRING" },
    "Replacement": { "type": "STRING" },
    "Target": { "type": "STRING" }
  },
  "search_web": {
    "domain": { "type": "STRING" },
    "query": { "type": "STRING" }
  },
  "run_workflow": {
    "Args": { "type": "OBJECT" },
    "Cwd": { "type": "STRING" },
    "Description": { "type": "STRING" },
    "Script": { "type": "STRING" },
    "ScriptPath": { "type": "STRING" },
    "WaitMsBeforeAsync": { "type": "INTEGER" }
  },
  "swarm": {
    "action": {
      "type": "STRING",
      "enum": ["status", "models", "add", "model", "kill", "title"]
    },
    "all": { "type": "BOOLEAN" },
    "brief": { "type": "STRING" },
    "fork": { "type": "STRING" },
    "model": { "type": "STRING" },
    "n": { "type": "INTEGER" },
    "name": { "type": "STRING" },
    "tasks": {
      "type": "ARRAY",
      "items": { "type": "STRING" }
    },
    "title": { "type": "STRING" },
    "workspace": {
      "type": "STRING",
      "enum": ["inherit", "share", "branch"]
    }
  },
  "ask_question": {
    "questions": {
      "type": "ARRAY",
      "items": {
        "type": "OBJECT",
        "properties": {
          "is_multi_select": { "type": "BOOLEAN" },
          "options": {
            "type": "ARRAY",
            "items": { "type": "STRING" }
          },
          "question": { "type": "STRING" }
        }
      }
    }
  }
}
```
