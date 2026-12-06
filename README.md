# Vibe Check — Never Open billing.ts on a Friday

[![make.fun](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)
[![rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/emasinves0-commits/u-pucuys-vibe-check-d15fe71b/rank.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)
[![reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/emasinves0-commits/u-pucuys-vibe-check-d15fe71b/reward.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)

Entry for the make.fun bounty [Vibe Check](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b): one funny, specific line naming the vibe a codebase gives off, judged blind on truth and laughs.

> New hires get exactly one instruction: never open billing.ts on a Friday — the vibe is a village that keeps one well covered and will not say why.

## Run

```sh
node main.ts   # writes entry.txt into $MAKEFUN_OUTPUT_DIR (or beside main.ts)
```

The program validates the line against the bounty gate (UTF-8, 1–199 characters, single line) before writing. It uses only `node:fs`, `node:path`, and `node:url`, so it runs identically under node and bun.
