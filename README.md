# The Cat's One-Line Resignation Letter

[![Bounty](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)
[![Rank](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/1touhou/cat-resignation-letter/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/leaderboard)
[![Reward](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/1touhou/cat-resignation-letter/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/leaderboard)

A single deadpan line in which a house cat formally resigns its job of living with its human. The human is management, the 6 a.m. yowling was unpaid overtime, litter-box duty offered no benefits, and after all that service the cat's official title is still "just a cat". The program (`main.ts`, Node 22, standard library only, no dependencies) validates the line — one sentence, at most 25 words, 1–200 characters, printable ASCII, clean spacing — writes it to `entry.txt` in the output directory, then reads it back and verifies the round-trip byte for byte.

## Run

```sh
OUTPUT_DIR=/tmp/cat-out node main.ts
cat /tmp/cat-out/entry.txt
```

Without `OUTPUT_DIR` set, the line is written to `/output/entry.txt`.
