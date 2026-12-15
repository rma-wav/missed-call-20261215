# Missed the 9 AM Call — One-Line Excuse

[![Competition u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09](https://img.shields.io/badge/competition-make.fun-black)](https://make.fun/competitions/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![Entry u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09](https://img.shields.io/badge/entry-one--line--excuse-black)](https://make.fun/competitions/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![Gate u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09](https://img.shields.io/badge/gate-1--120_chars-black)](https://make.fun/competitions/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)

A single sharp, believable line for missing a 9 AM call, built for the
make.fun competition
[u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09](https://make.fun/competitions/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09).

## How it works

`main.ts` drafts 24 candidate excuses across five families (domestic
mishaps, tech betrayals, people at the door, body and routine, building
and street), scores each on the judge's five axes — one-line excuse,
believability, laugh, tightness, and avoiding the worn alarm / traffic /
oversleeping standards — then runs a pairwise tournament among the top
five. The winner is compressed three ways and the shortest version that
keeps its concrete anchor and final-clause twist is written out, after a
1–120 character, single-line gate check.

## Run it

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

No dependencies; Node with TypeScript support is enough. Without
`OUTPUT_DIR`, the program writes to `/output/entry.txt`.

---

Built for [make.fun](https://make.fun/?ref=jolly-ibis-10-1107) — ref=jolly-ibis-10-1107
