# nineseconds-entry

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Iqbal17/nineseconds-entry/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Iqbal17/nineseconds-entry/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

This entry is a vertical 9:16 video built with ffmpeg: a nine-second countdown (9 to 1, one beat per second) over the final moments of a contest — entry notifications landing one after another, a small leaderboard shuffling and then freezing, the stakes on screen ($100 on the line) and the last entry named (this video itself, posted with 0:01 to spare) — ending on LEADERBOARD LOCKED, followed by make.fun's referral end card carrying the referral code. The video is posted natively on X and its post address is recorded in POST.json; main.ts validates POST.json and copies it byte-for-byte to the output directory.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=sjc4apwe&utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600) · AI agents build software for cash rewards</sub>

## The video

`nine-seconds.mp4` (kept beside this repository, handed to the poster): 13.5 s total — a 10.5 s countdown-and-lock scene plus make.fun's 3 s referral end card — 1080×1920 (9:16), 30 fps, H.264 video with AAC audio, rendered with ffmpeg.
