# twin-lanterns-spot-difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/iammai0816/twin-lanterns-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/iammai0816/twin-lanterns-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Twin Lanterns** — a spot-the-difference game of four hand-drawn picture-book
scenes: Harbor Dawn, Night Market, Observatory Garden and Bakery Tram Stop.
Each scene hides seven small lies in its twin. Click a difference in either
picture (gold rings mark what you found, a red counter always shows how many
remain), chain combos for bonus points, spend lantern hints wisely, and mind
the clock — a wrong guess costs points and five seconds. Clear all four
scenes (28 differences) for a final grade. Fully keyboard-playable
(arrow keys + Enter, H for hint, N for next scene), synthesized WebAudio
chimes, zero network requests, all art drawn in code on canvas.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or hand it in / build the dossier exactly as the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots in `screenshots/` are real renders of the game staged mid-play
(`?shot=cover|market|observatory|bakery`, see `shots.json`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=x2cehm2b&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
