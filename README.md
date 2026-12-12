# Funniest Loading Screen Tip for Real Life Wins

[![make.fun · u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![rank](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/nguyenhuong74/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![reward](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/nguyenhuong74/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)

A tiny deterministic program that writes one loading screen tip for
surviving everyday adult life.

## The tip

> Tip: fold your laundry the moment the dryer stops, or it will achieve
> sentience and start charging you rent.

One sentence, 19 words, 108 characters — second person, a little fake
helpfulness, and one clean turn on the most familiar adult chore there
is: the laundry that never ends.

## Run it

```sh
node main.ts
```

`main.ts` (Node 22, standard library only) writes the tip to
`/output/entry.txt` and validates it against the bounty gate first:
1–160 characters, not only whitespace, a single sentence of at most
25 words. No network, no randomness: every run writes identical bytes.
