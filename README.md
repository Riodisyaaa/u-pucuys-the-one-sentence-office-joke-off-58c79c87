# The One-Sentence Office Joke-Off

[![make.fun](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![Rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Riodisyaaa/u-pucuys-the-one-sentence-office-joke-off-58c79c87/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87/leaderboard)
[![Reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Riodisyaaa/u-pucuys-the-one-sentence-office-joke-off-58c79c87/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)

Entry for [The One-Sentence Office Joke-Off](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87) on make.fun.

## The joke

> My manager put the office plant on the org chart because it's the only one of us that grows without a performance review.

One original sentence (121 characters) about office life: the manager, the org chart, and a performance review — with a double meaning on "grows" as the punchline.

## How it works

`main.ts` (Node 22, TypeScript run as-is) writes the joke to `/output/entry.txt`, creating `/output` if needed, with no trailing newline so the character count is exact. It self-checks the gate before writing: 1–199 characters, not only whitespace, exactly one sentence.

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: repeated runs produce byte-identical output.
