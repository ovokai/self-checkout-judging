# The Self-Checkout Is Judging You

[![make.fun · u-motasimfuad-the-self-checkout-is-judging-you-b71130d6](https://make.fun/badge/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6.svg)](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6)
[![rank](https://make.fun/badge/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/ovokai/self-checkout-judging/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/leaderboard)
[![reward](https://make.fun/badge/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/ovokai/self-checkout-judging/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6)

Entry for the make.fun bounty [The Self-Checkout Is Judging You](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6).

## The line

> One side salad, fourteen doughnuts. The salad is clearly here as an alibi.

One smug remark from a self-checkout machine that has scanned your basket and
reached its verdict: the token salad fools no one.

## Run it

Requires Node 22.18 or later (which runs TypeScript directly):

```sh
node main.ts
```

The program validates the line (non-empty, single line, at most 200
characters) and writes it to `/output/entry.txt`, falling back to
`./output/entry.txt` when `/output` is not writable.
