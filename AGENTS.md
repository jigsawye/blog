<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Checks in this project

- Run the linter and the type check as `bun run lint` and `bun run types:check`. Both generate the types they need first, which `bun lint` and `tsc --noEmit` on their own do not.
- Do not run `bun lint --fix`: some of its fixes change what the code does. Run `bunx refined-typescript@latest fix`, which applies only the safe ones and lists the rest.

<!-- BEGIN:refined-typescript -->

## TypeScript checks

This project is set up with refined-typescript: a strict `tsconfig.json` and oxlint config, where each compiler option and lint rule has a comment that says why it is set.

- Before you say a change is done, run `bun lint` in the root, and `tsc --noEmit` in each folder that has a `tsconfig.json`, and fix what they report.
- Do not edit `tsconfig.refined.json`, `oxlint.refined.json` or any other `*.refined.*` file. refined-typescript writes them again on every run.
- Do not turn off or loosen a compiler option or a lint rule, and do not add a disable comment, `@ts-ignore`, `@ts-expect-error`, `any`, a non-null assertion or a cast to make a report go away. Fix the code. When a report cannot be fixed without one of those, leave it and say so.
- Do not edit `oxlint-suppressions.json` or a line marked `// refined-typescript: pending.` by hand. They hold what the code did not pass yet when it was set up. To work them down, run `npx refined-typescript@latest skill fix`, read what it prints in full and follow it.

<!-- END:refined-typescript -->
