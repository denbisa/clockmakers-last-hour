# clockmakers-last-hour

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

**The Clockmaker's Last Hour**: an original escape room game built for the
[make.fun](https://make.fun) bounty
[Make the best escape room game](https://make.fun/bounty/best-escape-room-game-20261221-1600).

Midnight. The clockmaker has vanished, the great clock stopped at **7:25**, and
the door wears **three locks** — a padlock, a symbol dial, and a keyhole that
turns for no bare hand. Everything you need is hidden in plain sight.

## Play

Open `game/index.html` in a desktop browser, or serve the entry locally:

```sh
node serve.ts
# then open http://localhost:8080
```

One room in a single frame, drawn as layered inline SVG: moonlit arched window,
bookshelf, a painting that swings open, a desk with a locked drawer, a plant
hiding a brass key, a Meridian safe with a keypad, a sleeping cat, and the
three-lock door. No build step, no network requests, no external assets; sound
is synthesized with WebAudio.

## The puzzle chain

1. Search the room — something glints in the plant pot.
2. The brass key opens the desk drawer: a screwdriver and a torn note,
   *"Time is the key. Four numbers, hour first."*
3. The great clock stopped at 7:25, so the safe keypad takes **0725**:
   inside are the clock's missing gear and its crank.
4. Screwdriver the clock panel, fit gear and crank, and wind — the chime
   swings the painting open on a hidden safe holding a heavy iron key.
5. Iron key to the door padlock, then turn the symbol dial through the
   painting's order **☾ ⚙ ⚿**. The great keyhole turns by itself: dawn.

Inventory bar (click an item, then where it belongs), objective line, lock
counter, timer, progressive hints (`H`), mute, and an escape screen with your
time, hints used, and a clockmaker rank.

## Layout

- `game/index.html` — page shell, styles, title / keypad / win overlays
- `game/src/scene.js` — the one room as layered inline SVG
- `game/src/puzzles.js` — items, codes, hints, state
- `game/src/inventory.js` — the inventory bar
- `game/src/audio.js` — synthesized WebAudio effects
- `game/src/main.js` — hotspots, puzzle flow, keypad, dial, win screen
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` with the vendored make.fun library
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
- `screenshots/` — real renders of the game in a browser; the first is the cover
- `serve.ts` — a tiny static server for local play
- `LICENSE` — MIT

## Check the hand-in locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/denbisa/clockmakers-last-hour/rank.svg) ![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/denbisa/clockmakers-last-hour/reward.svg)

