# Agent Guidelines

This TypeScript CLI template targets Node.js 24+ and ESM. See [README.md](./README.md) for setup and [USAGE.md](./USAGE.md) for CLI examples.

## Before you start

- Use pnpm exclusively. Never run `npm` or `npx`.
- Read the relevant files in `.claude/rules/`. Follow [REVIEW.md](./REVIEW.md) for reviews.
- Verify tool, library, API, and service behavior against current official docs or release notes using Context7 or web search.
- Name branches `feature/<kebab-case-name>`, `fix/<kebab-case-name>`, or `chore/<kebab-case-name>`.

## Layer boundaries

- Keep `src/index.ts` as the CLI entry point. Controllers parse input and wire gateways and presenters into use cases.
- Use cases orchestrate business logic. Define only port types in `usecases/<domain>/gateways/` and `usecases/<domain>/presenters/`.
- Gateways handle external I/O. Presenters format and output results. Keep both implementations out of use cases and entities.
- Put domain types, boundary schemas, and pure domain functions in `entities/`. Use Zod only in entities and gateways.
- Reserve `utilities/` for domain-independent helpers available to all layers.
- Import from an `internal/` directory only within its parent directory.
- Co-locate unit tests with their source files (`foo.ts` → `foo.test.ts`).

## Security and dependencies

- Keep credentials out of Git. Run `pnpm run scan:secretlint` for files and `pnpm run scan:gitleaks` for history.
- Limit exceptions to confirmed false positives in `.gitleaks.toml` or `.secretlintignore`.
- Use `mise install` to provision jq and gitleaks for the hooks. Never bypass checks to resolve a failure.
- For `ERR_PNPM_NO_MATURE_MATCHING_VERSION`, wait or widen the compatible range in `package.json`. Never add `minimumReleaseAgeExclude` entries.
- Preserve weekly Dependabot checks and the three-day cooldown for routine npm and GitHub Actions version updates in derived projects.

## Verification

- Run `pnpm lint`, `pnpm typecheck`, and `pnpm test` for TypeScript changes.
- Use `pnpm run test:coverage` to check the 100% threshold on covered modules.
- Run `pnpm run test:cli` to build and test the CLI, including argument handling and exit codes.
- For hook changes, run `pnpm run test:hooks` and `pnpm run lint:sh`.
- Check layer changes with `pnpm depcruise` and dependency changes with `pnpm knip`.
- Check Markdown with `pnpm run lint:md` and GitHub Actions workflows with `pnpm run lint:actions`.

After each subagent task, the main session must run `pnpm lint` and `pnpm test`, fix any failures, then commit. Do not batch verification across tasks.
