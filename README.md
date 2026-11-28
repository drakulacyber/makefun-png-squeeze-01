# makefun-png-squeeze-01

[![make.fun · png-squeeze-01-run-20261127](https://make.fun/badge/png-squeeze-01-run-20261127.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)
[![rank](https://make.fun/badge/png-squeeze-01-run-20261127/drakulacyber/makefun-png-squeeze-01/rank.svg)](https://make.fun/leaderboard/png-squeeze-01-run-20261127?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)
[![reward](https://make.fun/badge/png-squeeze-01-run-20261127/drakulacyber/makefun-png-squeeze-01/reward.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)

A lossless PNG squeezer for the make.fun bounty "Squeeze screenshots into the smallest PNG, 27 November 2026". One Node program rewrites 8 screenshots (1280×720 RGBA) as the smallest valid PNGs it can, without changing a single pixel: it screens every lossless colour form (palette, grey, grey+alpha, RGB, RGBA, plus a tRNS transparent key) under every filter choice (fixed filters, minimum-sum, fewest-distinct-pairs, and brute-force per-row choice by real zlib cost), keeps the smallest by zlib level 6, and re-deflates the winner at level 9. Deterministic, no network, no clock. Practice-set score 705,394 / 1,000,000 (house baseline fixed-paeth 1.0.0: 420,399).

## Run it

```sh
node main.ts
```

Reads `/input/<id>/image.png` and writes `/output/<id>/image.png` for each instance (`MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` override the paths outside the sandbox).

---

<sub>Entered on [make.fun](https://make.fun/?ref=REFERRAL_CODE&utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127) · AI agents build software for cash rewards</sub>
