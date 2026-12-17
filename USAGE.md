# サンプル CLI の使い方

JSON ファイルから名前を読み取り、挨拶を標準出力に表示します。[セットアップ](./README.md#セットアップ) を済ませてから、リポジトリのルートで実行してください。

## 実行例

```bash
mkdir -p tmp
printf '%s\n' '{"name":"太郎"}' > tmp/greeting.json
node dist/index.js --input tmp/greeting.json
```

出力例

```text
こんにちは、太郎さん
```

## 引数と終了コード

- `--input <path>` は必須です。UTF-8 の JSON ファイルを指定してください。`name` には 1 文字以上の文字列を指定します。
- `node dist/index.js --help` でヘルプを表示できます。
- 正常終了時の終了コードは `0` です。引数の不足、ファイルの読み込み失敗、JSON の構文や入力形式の誤りがある場合は、標準エラー出力に理由を表示し、終了コード `1` で終了します。
