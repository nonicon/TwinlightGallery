# The Twinlight Gallery

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/nonicon/TwinlightGallery/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/nonicon/TwinlightGallery/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A spot-the-difference game set in a small gallery after closing time. Three
hand-painted scenes hang in twin frames — *Harbor at Dusk*, *The Midnight
Bookshop* and *The Night Market Garden* — and each twin quietly disagrees
with its original in 9 to 11 places: a repainted lighthouse band, a clock
telling the wrong time, an owl that swapped its scarf. Find them all.

Every painting is drawn procedurally with plain canvas shapes. There are no
image assets, no fonts to fetch and no network requests: the whole game is
static files under `game/` and plays offline in a desktop browser.

## How to play

- Click a spot that differs, on **either** panel. A green ring and check
  badge mark the find on both paintings at once, and the big counter in the
  HUD ticks down how many differences remain.
- Wrong clicks cost 50 points (or 5 seconds in Timed mode), break your
  streak, shake the frame and flash a red cross.
- **Hint** (3 per painting) pulses a dashed ring around one unfound
  difference on both panels, for 75 points.
- Score grows with streaks; finishing a painting earns a star rating and,
  in Timed mode, a time bonus. Confetti is included at no extra charge.
- Keyboard play is fully supported: arrow keys move a golden reticle
  (mirrored on both panels), Enter or Space guesses, `H` hints, `P` pauses,
  and `1`–`3` switch paintings.
- Relaxed mode counts up with no pressure; Timed mode counts down and makes
  every mistake hurt. Pause, restart and a sound toggle (synthesised
  WebAudio chimes, buzzes and a win jingle) round out the frame.

## Running it

Serve `game/` with any static file server and open `index.html`, for example:

```sh
python3 -m http.server --directory game 8080
# then visit http://localhost:8080
```

## Layout

- `game/index.html` + `game/style.css` — the gallery wall and HUD.
- `game/src/scenes.js` — the three paintings and every difference's hiding place.
- `game/src/paint-harbor.js`, `paint-bookshop.js`, `paint-garden.js` — one
  painter per scene; `paint-helpers.js` holds the shared brushes.
- `game/src/game.js` — state, input, markers, timer, scoring and rendering.
- `game/src/audio.js` — synthesised sound effects.
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`.
- `screenshots/` — renders of the game itself, cover first.

## License

MIT — see `LICENSE`.
