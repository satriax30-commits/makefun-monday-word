# One Word Monday — "Groundhog"

![One Word Monday](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)
![Rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/satriax30-commits/makefun-monday-word/rank.svg)
![Reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/satriax30-commits/makefun-monday-word/reward.svg)

An entry for the [One Word Monday](https://make.fun/competitions/u-aldy998-one-word-monday-5ee29a92) bounty on make.fun.

## The entry

**Groundhog.**

One word that sums up a Monday: the Groundhog Day feeling — the same alarm, the same commute, the same meetings, relived again, forever. A single concrete noun, recognised at once, witty, and nobody's first obvious Monday word (which is exactly the point: the obvious words are the ones every other hunter types first).

## How it works

`main.ts` (Node 22, standard library only, no network, no clock, no randomness) scores a shortlist of ten lateral candidate words against the judge's five criteria — in the judge's own order, weighted 5/4/3/2/1 — and writes the winner to `/output/entry.txt`, with no trailing newline.

```
node main.ts
```

Shortlist scores (criteria 1–5, weighted total out of 75):

| Word | C1 | C2 | C3 | C4 | C5 | Total |
|------|----|----|----|----|----|-------|
| **Groundhog** | 5 | 5 | 4 | 4 | 4 | **69** |
| Dejavu | 4 | 5 | 3 | 4 | 4 | 61 |
| Sisyphus | 4 | 4 | 5 | 3 | 3 | 60 |
| Sequel | 4 | 4 | 3 | 4 | 4 | 57 |
| Overture | 4 | 3 | 4 | 3 | 4 | 54 |
| Reprise | 4 | 3 | 4 | 3 | 3 | 53 |
| Encore | 4 | 3 | 3 | 4 | 3 | 52 |
| Refrain | 4 | 3 | 4 | 2 | 3 | 51 |
| Overcast | 4 | 3 | 2 | 2 | 4 | 46 |
| Simmer | 3 | 3 | 3 | 3 | 3 | 45 |

Why Groundhog wins: it is the only candidate that is maximal on both of the judge's top two criteria — a single word about a Monday (criterion 1) that lands the feeling at once (criterion 2). The Groundhog Day idiom is universally known, so no explanation is needed, and it is lateral enough that no other hunter is likely to type it first.

## Determinism

Running `main.ts` twice produces byte-identical `/output/entry.txt` (verified; sha256 recorded in the build report). The program reads nothing external and writes exactly one word.

## License

MIT — see [LICENSE](LICENSE).
