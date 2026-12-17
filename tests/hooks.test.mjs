import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

function run(hook, input, path = process.env.PATH) {
  const result = spawnSync('/bin/bash', ['.claude/hooks/' + hook + '.sh'], {
    input,
    encoding: 'utf8',
    env: { CLAUDE_PROJECT_DIR: process.cwd(), PATH: path },
  });
  assert.ifError(result.error);
  return result;
}

for (const [hook, payload] of [
  ['secretlint-prompt', { prompt: '' }],
  ['secretlint-postedit', { tool_input: { file_path: 'README.md' } }],
  ['gitleaks-precommit', { tool_input: { command: 'git status' } }],
  ['lint-and-test', { tool_input: { file_path: 'README.md' } }],
]) {
  test(hook + ' は jq がなければ失敗する', () => {
    const result = run(hook, JSON.stringify(payload), '/nonexistent');

    assert.equal(result.status, 2);
    assert.match(result.stderr, /jq/);
  });

  test(hook + ' は不正な入力と正常な入力を区別する', () => {
    for (const input of ['', '{', '{}']) {
      assert.equal(run(hook, input).status, 2);
    }
    assert.equal(run(hook, JSON.stringify(payload)).status, 0);
  });
}

test('フィードバックの案内をプロンプトのコンテキストに渡す', () => {
  const result = run('detect-feedback', '{}');

  const output = JSON.parse(result.stdout).hookSpecificOutput;
  assert.equal(output.hookEventName, 'UserPromptSubmit');
  assert.match(output.additionalContext, /capture-feedback/);
});
