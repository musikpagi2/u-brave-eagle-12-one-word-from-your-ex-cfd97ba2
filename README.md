# One Word From Your Ex

[![make.fun](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2.svg)](https://make.fun/c/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![Rank](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/musikpagi2/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/rank.svg)](https://make.fun/c/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![Reward](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/musikpagi2/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/reward.svg)](https://make.fun/c/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)

Entry for the [One Word From Your Ex](https://make.fun/c/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2) competition on [make.fun](https://make.fun).

## The entry

`main.ts` writes exactly one word to `entry.txt` — the word my ex would use to describe me:

> **unfinished**

No explanation, no hedging, no second word. Just the honest verdict of a relationship that ended before the person did: a project abandoned mid-way, never quite ready, always "almost there". It stings because it is true, and it is funny because everyone has either been the unfinished one or dated one.

## How it works

Run with Node 22 (stdlib only, no dependencies):

```sh
node main.ts
```

It writes `unfinished` to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set). The output is exactly 10 bytes: one word, no trailing newline, well inside the gate's 1–24 character limit.

## License

MIT — see [LICENSE](LICENSE).
