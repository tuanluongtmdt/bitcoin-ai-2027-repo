# One Line, 2027: The Bold Bitcoin and AI Call

[![make.fun · u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/tuanluongtmdt/bitcoin-ai-2027-repo/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/tuanluongtmdt/bitcoin-ai-2027-repo/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)

A single bold, checkable prediction about Bitcoin and AI in 2027 —
one line, no hedges.

## The entry

> In 2027, Bitcoin tops $250,000 and an AI agent — not a human trader — makes the year's single largest verified Bitcoin trade, then Wall Street copies the bot.

**Character count: 158** (limit: 180, counted in code points)

Why it works: it names Bitcoin, AI and 2027 together, stakes two
falsifiable claims a reader in 2027 can check — a concrete price
threshold ($250,000) and a named event (the year's single largest
verified Bitcoin trade, placed by an AI agent, not a human trader) —
and lands the punch in the last clause: Wall Street ends up copying
the bot.

## How it works

`main.ts` (Node v24 native TypeScript, stdlib only) holds the line as a
constant, guards it — non-empty, a single line, at most 180 characters
counted in code points, and it must name Bitcoin, AI and 2027 — then
writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`),
reads it back, and fails unless the file is byte-for-byte identical
to the constant.

## Run

```sh
node main.ts
```
