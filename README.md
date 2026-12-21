# clockwork-observatory-escape

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/cashonly1nly/clockwork-observatory-escape/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/cashonly1nly/clockwork-observatory-escape/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

**The Clockwork Observatory** — a one-room escape game in a lighthouse keeper's observatory at night. A stopped clock, three gold-spined books and a telescope with a missing lens chain together through a drawer padlock, a safe dial and a door keypad; find the torn note, brass key, lens and moon token, and get out before dawn.

## Run it

Open `game/index.html` in desktop Chrome — it plays fully offline, no build step, no network. Or serve it:

```sh
node serve.ts   # then open http://localhost:8080
```

Click to examine (keys 1–8 work too), `H` for a staged hint, `N` to re-read the note, `R` to reset, `Esc` to close a panel. The hand-in program is `main.ts`: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and `screenshots/` out and writes `dossier.json`.

<sub>Built for the make.fun bounty [Make the best escape room game](https://make.fun/bounty/best-escape-room-game-20261221-1600) (referral code: prprbmdv). MIT licensed.</sub>
