#!/bin/bash

if ! FILE_PATH=$(jq -ers 'if length == 1 then .[0].tool_input.file_path | strings else empty end' 2> /dev/null); then
  echo "フックの入力を解析できません。jq（mise install）と入力 JSON を確認してください。" >&2
  exit 2
fi

if [[ "$FILE_PATH" != *.ts ]]; then
  exit 0
fi

if [[ "$FILE_PATH" == *.config.ts ]]; then
  exit 0
fi

RESULTS=""

if ! LINT_OUTPUT=$(cd "$CLAUDE_PROJECT_DIR" && pnpm exec eslint "$FILE_PATH" 2>&1); then
  RESULTS="ESLint errors:\n$LINT_OUTPUT"
fi

if ! FMT_OUTPUT=$(cd "$CLAUDE_PROJECT_DIR" && pnpm exec prettier --check "$FILE_PATH" 2>&1); then
  RESULTS="$RESULTS\n\nPrettier errors:\n$FMT_OUTPUT"
fi

if ! TEST_OUTPUT=$(cd "$CLAUDE_PROJECT_DIR" && pnpm exec vitest run 2>&1); then
  RESULTS="$RESULTS\n\nTest failures:\n$TEST_OUTPUT"
fi

if [ -n "$RESULTS" ]; then
  printf '%b' "$RESULTS" | jq -Rs '{hookSpecificOutput: {hookEventName: "PostToolUse", additionalContext: .}}'
fi
