# boiler-template-ts-script

TypeScript スクリプト開発用のボイラープレートテンプレート。

## セットアップ

[mise](https://mise.jdx.dev/) を用意し、リポジトリのルートで実行します。`mise install` で Node.js 24、pnpm 10、Claude Code のフックに必要な jq などを導入します。

```bash
mise install
pnpm install
pnpm exec lefthook install
pnpm run build
```

## サンプルの実行

```bash
mkdir -p tmp
printf '%s\n' '{"name":"太郎"}' > tmp/greeting.json
pnpm run dev --input tmp/greeting.json
```

`こんにちは、太郎さん` と表示されます。ビルド後の実行方法と入力形式は [USAGE.md](./USAGE.md) を参照してください。

## スクリプト一覧

| コマンド                 | 説明                              |
| ------------------------ | --------------------------------- |
| `pnpm run build`         | tsup でビルド                     |
| `pnpm run typecheck`     | 型チェック                        |
| `pnpm run lint`          | ESLint 実行                       |
| `pnpm run format`        | Prettier チェック                 |
| `pnpm run format:fix`    | Prettier 自動修正                 |
| `pnpm run lint:sh`       | ShellCheck 実行                   |
| `pnpm run format:sh`     | shfmt フォーマットチェック        |
| `pnpm run format:sh:fix` | shfmt 自動修正                    |
| `pnpm run test`          | テスト実行                        |
| `pnpm run test:watch`    | テスト (watch モード)             |
| `pnpm run test:coverage` | カバレッジ付きテスト              |
| `pnpm run test:cli`      | ビルド後に CLI の結合テストを実行 |
| `pnpm run test:hooks`    | フックのテストを実行（jq が必要） |
| `pnpm run knip`          | 未使用コード検出                  |
| `pnpm run depcruise`     | 依存ルールチェック                |
| `pnpm run dev`           | tsx で TypeScript 直接実行        |

## ファイル構成

```text
.
├── src/
│   ├── index.ts             # CLI エントリーポイント
│   ├── entities/            # 型定義・Zod スキーマ・純粋関数
│   ├── gateways/            # 外部データソースとの I/O
│   ├── controllers/         # 入力を受け取り Usecase を呼び出す
│   ├── usecases/            # ビジネスロジック
│   │   └── <domain>/
│   │       ├── gateways/    # gateway のポート型定義のみ（実装は含まない）
│   │       └── presenters/  # presenter のポート型定義のみ（実装は含まない）
│   ├── presenters/          # Usecase の結果を出力形式に変換
│   └── utilities/           # 各層から利用可能な横断的ユーティリティ
├── docs/                      # 仕様書
├── dist/                      # コンパイル済み JavaScript
├── .claude/                   # Claude Code 設定・ルール
├── .dependency-cruiser.cjs    # 依存ルール設定
├── lefthook.yaml              # Git Hooks 設定
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── vitest.config.ts
├── eslint.config.ts
├── .prettierrc
├── .prettierignore
├── .mise.toml                 # mise バージョン管理設定
└── README.md
```

## Git Hooks

| フック     | チェック内容                                                                                    |
| ---------- | ----------------------------------------------------------------------------------------------- |
| pre-commit | lint, format, typecheck, knip, depcruise, markdownlint, actionlint, shellcheck, shfmt, gitleaks |
| commit-msg | commitlint (Conventional Commits)                                                               |
| pre-push   | Vitest（カバレッジ付き）、gitleaks                                                              |

## 技術スタック

- **Runtime**: Node.js v24+ (ESM)
- **Language**: TypeScript 6.x (strict mode)
- **CLI**: citty で引数を解析し、Zod で入力を検証。エラーは Effect の `Either` で扱う
- **Build**: tsup
- **Test**: Vitest + v8 coverage
- **Lint**: ESLint (strict + stylistic + perfectionist)
- **Format**: Prettier
- **Git Hooks**: lefthook + commitlint
- **Static Analysis**: knip (未使用コード検出) + dependency-cruiser (依存ルール)
- **AI**: Claude Code (rules, hooks, settings)
