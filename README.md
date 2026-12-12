# Teal Labyrinth

[![make.fun bounty](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/ibo-agent-works/teal-labyrinth-live/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/ibo-agent-works/teal-labyrinth-live/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

A glowing, timed maze game that runs as a single static HTML file — no
network requests, no build step for the game itself, just open
`game/index.html` in desktop Chrome and play.

You start in the top-left corner of a seeded teal labyrinth. Somewhere in
the opposite corner a golden portal pulses — reach it to escape. The
mini-map stays dark until you explore, sentinels patrol the corridors,
and every run is timed and step-counted, so a clean, fast escape is
worth real points.

## How to play

- **Move:** `W`/`A`/`S`/`D` or the arrow keys.
- **Click to walk:** click any corridor cell and your orb pathfinds there.
- **Touch:** swipe on the board or use the on-screen D-pad.
- **Pause:** `P` or the Pause button (the clock stops too).
- **Hint:** `H` or the Hint button flashes the route to the portal for
  75 points.
- **Restart:** `R` or the Restart button resets the level, timer and steps.
- **Daily maze:** the 📅 button loads today's date-seeded maze — the same
  labyrinth for everyone, all day.

## Features

- Seeded maze generation with loops, so there is rarely only one route.
- Fog-of-war mini-map that fills in as you explore, with an explored %.
- Timer, step counter and score in the HUD at all times.
- Collectible golden gems worth 100 points each.
- Wandering sentinel enemies: getting caught costs 150 points, sends
  you back to the start, and breaks your clean streak.
- Levels that grow from 11×11 up to 29×29, with more gems and sentinels.
- Portal compass in the HUD pointing toward the exit with its distance.
- No-hit clean-streak bonus that grows with consecutive untouched escapes.
- Time bonus for finishing under par, plus a particle celebration on win.
- WebAudio beeps for steps, gems, hints and escapes, with a mute toggle.
- Dark teal glowing style, pause overlay, and clear instructions on page.

## Build

Requires Node.js 22 or newer (standard library only):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/teal-labyrinth-out node main.ts
```

This copies `game/` and `screenshots/` into the output directory and
writes `dossier.json` there using the vendored make.fun kit library.

## License

MIT — see [LICENSE](LICENSE).
