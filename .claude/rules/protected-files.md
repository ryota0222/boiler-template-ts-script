---
description: Why the files that enforce lint, verification, secret-scanning, and supply-chain gates are protected, and what to do instead of editing them
paths:
  [
    'eslint.config.ts',
    '.claude/settings.json',
    '.claude/hooks/**',
    'pnpm-workspace.yaml',
    'lefthook.yaml',
    '.secretlintrc.json',
    '.github/workflows/**',
    'REVIEW.md',
  ]
---

# Protected Files

These files enforce the repository's lint, verification, secret-scanning, and supply-chain gates. Editing them to make a lint error, a failing hook, a scan error, or a blocked install go away silently removes the protection the gate exists to provide.

`.claude/settings.json` denies edits to `lefthook.yaml` and asks the user before Claude's file tools edit the others (`permissions.deny`, `permissions.ask`). Those rules do not cover a script run through Bash, so do not edit them that way either. When a change is genuinely needed, describe the change and the reason, and ask the user.

## lefthook.yaml

Do not edit `lefthook.yaml` directly. If a change is needed, describe the required change and ask the user to make it manually. `.claude/settings.json` denies `git commit --no-verify` and `LEFTHOOK=0` for the same reason.

## eslint.config.ts

Fix the code instead of loosening a rule. `lefthook.yaml` rejects `eslint-disable` comments in `src/`, so a rule cannot be suppressed in one place either.

## .claude/settings.json and .claude/hooks/

Do not disable a hook, widen a permission, or skip a check to get past a failure.

## .github/workflows/

Do not remove a check or skip it.

## .secretlintrc.json

Do not loosen this ruleset to get past a finding. Report the finding to the user.

## REVIEW.md

It tells `/code-review` what not to report. Do not add an exclusion or lower the Nit cap to make a finding go away.

## pnpm-workspace.yaml

pnpm reads install settings from it, such as which packages may run build scripts (`allowBuilds`). Do not add one to get a blocked install through.
