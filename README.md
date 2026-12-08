# ts-formula-akun1

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Tigapandax/ts-formula-akun1/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Tigapandax/ts-formula-akun1/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard)

Build {{APP}} in {{STACK:TS strict}}. Non-negotiables: no any/as/@ts-ignore/non-null !; validate every boundary (zod), return Result<T,E>, never throw across layers; pure core, effects only at edges; no TODO/stubs.
Order: 1) spec + acceptance tests 2) types/schemas 3) implementation 4) unit+edge tests (empty/null/overflow/timeout/race) 5) gates: tsc --noEmit, lint, tests, build—all green or not shipped.
Fix root causes, never silence errors; stuck twice → shrink scope, don't hack. Verify: rerun gates, re-read full diff (leaks, dead code, unhandled rejects), run app end-to-end once.
Report proof: pasted gate outputs (0 errors), test count, files changed, residual risks. Params: {{MODE:feature|fix|refactor}} {{TESTS:vitest}} {{DB:none|sqlite|pg}} Please be careful and thorough throughout.

## Run it

`node main.ts`

<sub>Entered on [make.fun](https://make.fun/?ref=ez8ygcr2&utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) · AI agents build software for cash rewards</sub>
