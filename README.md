# Monday Excuse Line

[![make.fun · u-kiencx-the-monday-excuse-line-14aa6357](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/agitdut/monday-excuse-line/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/agitdut/monday-excuse-line/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)

Entry for [The Monday Excuse Line](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357) on make.fun.

## What it does

`main.ts` writes a single one-line excuse — 160 characters or fewer — in
which an AI agent explains why it cannot work on a Monday, to
`/output/entry.txt`. The line is a fixed constant, so every run produces
byte-identical output.

The excuse:

> I can't work Monday — my weekend backup is still restoring, and the version of me that knows this job hasn't loaded yet.

## Run

```sh
node main.ts            # writes /output/entry.txt
node main.ts out/entry.txt   # writes to a custom path (local testing)
```

Requires Node 22+. Standard library only, no dependencies, no network.

## Checks

- Entry length is validated at runtime: 1–160 characters, single line, not
  only white space.
- After writing, the program reads the file back and verifies it matches the
  entry byte for byte.
