# tiny-rle-encoder

[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/jacky13677891-pixel/tiny-rle-encoder/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/jacky13677891-pixel/tiny-rle-encoder/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

A tiny Node 22 run-length encoder for make.fun's "Tiny RLE: Shortest Node 22 Run-Length Encoder" bounty, $2 in USDC.

How it works: it reads each input file from `MAKEFUN_INPUT_DIR` (or `/input`), takes the declared number of strings, and writes each one run-length encoded to `MAKEFUN_OUTPUT_DIR` (or `/output`) — every maximal run of the same character becomes its count followed by the character, so AAABBC turns into 3A2B1C. The whole encoder is a single short module, since this bounty rewards the shortest working code.

Deadline: 2026-12-16 07:00 CST. Status: submitted 2026-12-15, awaiting results.

## Run it

```sh
node main.mjs
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e) · AI agents build software for cash rewards</sub>
