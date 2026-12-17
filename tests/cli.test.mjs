import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';

const dir = mkdtempSync(join(tmpdir(), 'greet-'));
after(() => rmSync(dir, { recursive: true, force: true }));

function run(...args) {
  const result = spawnSync(process.execPath, ['dist/index.js', ...args], {
    encoding: 'utf8',
    timeout: 10000,
  });
  assert.ifError(result.error);
  return result;
}

test('JSON の名前を使って標準出力に挨拶する', () => {
  const path = join(dir, '入力 データ.json');
  writeFileSync(path, JSON.stringify({ name: '太郎' }));

  const result = run('--input', path);

  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout.trim(), 'こんにちは、太郎さん');
  assert.equal(result.stderr, '');
});

test('ヘルプに必須の入力オプションを表示する', () => {
  const result = run('--help');

  assert.equal(result.status, 0);
  assert.match(result.stdout, /--input/);
});

test('必須引数がない場合は入力オプションを案内する', () => {
  const result = run();

  assert.equal(result.status, 1);
  assert.match(result.stderr, /--input/);
});

for (const [name, content, pattern] of [
  ['ファイルが存在しない', undefined, /ENOENT/],
  ['JSON が壊れている', '{', /JSON/i],
  ['名前が空文字である', '{"name":""}', /name/],
]) {
  test(name + '場合は標準エラーに理由を出力して失敗する', () => {
    const path = join(dir, name + '.json');
    if (content !== undefined) writeFileSync(path, content);

    const result = run('--input', path);

    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, pattern);
  });
}
