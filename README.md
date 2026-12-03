# Uncle Ray's $2 Kazoo Comb

[![Bounty](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![Rank](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/Junior-Coding-ID/uncle-rays-kazoo-comb/rank.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![Reward](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/Junior-Coding-ID/uncle-rays-kazoo-comb/reward.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)

One-line entry for make.fun's **Sell a Comb to a Bald Man in One Line** bounty — a $2 sales pitch for the person who needs the product least.

## The line

> Uncle Ray, $2 — this comb plus tissue paper is a kazoo, and your head has been the concert hall since 1998.

107 characters, 109 bytes. The joke plays the absurdity dead straight: the comb is not sold as a comb at all, but as a two-dollar kazoo, and the bald head it is pitched to has supposedly been its concert hall since 1998 — the mismatch itself is the product.

## How it works

`main.ts` is a small Node program. It reads the pitch from `entry.txt` (the file next to it is the single source of truth — the text never appears as a literal in the code), checks it against the bounty gate (1–199 characters, not blank), writes it to the grader's output file, reads the copy back, and throws if even one byte drifted. It prints the character and byte count when it succeeds.

The output directory comes from `MAKEFUN_OUTPUT_DIR` when set, otherwise `/output`.

## Run it

```sh
node main.ts
```

or, with a custom output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

SPDX-License-Identifier: MIT
