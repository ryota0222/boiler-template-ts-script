#!/bin/bash
set -o pipefail

if ! FILE_PATH=$(jq -ers 'if length == 1 then .[0].tool_input.file_path | strings else empty end' 2> /dev/null); then
  echo "フックの入力を解析できません。jq（mise install）と入力 JSON を確認してください。" >&2
  exit 2
fi

[ -z "$FILE_PATH" ] && exit 0
[ -f "$FILE_PATH" ] || exit 0

if [ -z "$CLAUDE_PROJECT_DIR" ] || ! cd "$CLAUDE_PROJECT_DIR"; then
  echo "CLAUDE_PROJECT_DIR が未設定のため、シークレット検査をスキップしました。" >&2
  exit 0
fi

if [ ! -x node_modules/.bin/secretlint ]; then
  echo "secretlint が未インストールのため、シークレット検査をスキップしました。'pnpm install' を実行してください。" >&2
  exit 0
fi

RESULT=$(node_modules/.bin/secretlint "$FILE_PATH" 2>&1)
STATUS=$?

if [ "$STATUS" -ne 0 ]; then
  {
    echo "$FILE_PATH にシークレットの可能性がある文字列が検出されました。検出された値を <REDACTED> などのプレースホルダに置換してください。"
    printf '%s\n' "$RESULT"
  } >&2
  exit 2
fi

exit 0
