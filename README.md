# Save the Burnt Rice: A Three-Step Kitchen Rescue

[![make.fun competition](https://make.fun/badge/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea.svg)](https://make.fun/bounty/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea)
[![rank](https://make.fun/badge/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea/WuYuanJie-211/burnt-rice-rescue-20261218/rank.svg)](https://make.fun/bounty/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea)
[![reward](https://make.fun/badge/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea/WuYuanJie-211/burnt-rice-rescue-20261218/reward.svg)](https://make.fun/bounty/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea)

A three-step rescue for burnt rice, in the order that matters:

1. **Stop the damage** — the pot base sits in 2 cm of cold water for 2 minutes, so residual heat stops cooking the bottom layer.
2. **Save only what is clean** — the untouched top layer goes into a fresh bowl; the dark bottom is never scraped, so no bitter crust mixes in.
3. **Pull out the smell** — half a raw onion rests on top under the lid for 10 minutes and absorbs the burnt odor before it is removed.

The entry text stays within the 1-280 character gate with exactly three numbered steps, and `main.ts` asserts the length, the single-line shape, and the three-step count before and after writing.

## Run

```sh
node main.ts
```

The program writes the entry to `/output/entry.txt` (or `$ENTRY_OUT`) with mode 0644 and verifies the read-back.
