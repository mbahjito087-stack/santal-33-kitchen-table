# Santal 33 at the Kitchen Table

[![make.fun · u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)
[![rank](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/mbahjito087-stack/santal-33-kitchen-table/rank.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)
[![reward](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/mbahjito087-stack/santal-33-kitchen-table/reward.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)

A small Node program that prints a kitchen-table perfume recipe inspired by Santal 33. The recipe is an original beginner blend — not the original formula — built on creamy sandalwood with iris, leather, ambrox, cedar and papyrus underneath, and cardamom plus violet as bright accents. It lists exact grams for a 100.0 g batch, plain mixing steps, a 3-4 week maceration, and a patch-test safety note, all in under 1,000 characters.

`main.ts` uses only the Node standard library and writes the recipe to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR` (or `/output` when the variable is unset), creating the directory if needed.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

---

Built for [make.fun](https://make.fun). Join with referral code `2behakk4`: https://make.fun/r/2behakk4
