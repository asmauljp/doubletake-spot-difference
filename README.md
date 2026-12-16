# DOUBLETAKE — the clockmaker's loupe

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![make.fun · rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/asmauljp/doubletake-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![make.fun · reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/asmauljp/doubletake-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Spot 7 slips per plate, blink-compare, name the culprit ·
**24 plates, 168 differences, 4 modes.**

Six hand-built dioramas — a vineyard, a rainforest canopy, the
clockmaker's atelier (the clockmaker herself setting one enormous
regulator clock, her cat asleep on the workbench), a desert oasis
caravan, a snowy bookshop street and a vintage train station — each
repainted in four time variants (Dawn, Midday, Dusk, Midnight, with
their own palette wash and drifting props: dust motes, sparkles,
falling leaves, fireflies). 6 dioramas × 4 variants = 24 plates,
every plate hiding exactly 7 fair slips among dozens of objects:
a candle snuffed out, a gear missing a tooth, a book gone from
the pile, a hat flower lost. Every scene is composed in three
depth planes — a dark cropped foreground, a living hero subject
(the clockmaker, the vintner, the camel handler, the conductor),
and a lit background — so the twin panels read at a glance. The
big counter between the panels always shows how many are still
hiding.

## The clockmaker's tools

- **Loupe 2.5×** — a brass magnifier follows your pointer over
  either panel, rendering a real zoom of the scene beneath it.
  Clicking through the lens registers the find at its centre.
  Press L to put it away.
- **Blink comparator** — hold B (or the HOLD · BLINK pill) and the
  right panel flashes back to the original picture ~3 times a
  second, so changed details jump out.
- **Verdict** — find all 7 slips and the plate ends with an
  accusation: read the clue (orange fur on the pendulum, hoofprints
  by the baskets…) and name who changed the scene — the cat, the
  apprentice, the draught. A correct verdict earns +300.

## Modes

- **Classic** — loupe and blink, 3 hints.
- **Blink** — no loupe, blink comparator, 2 hints, +25 seconds.
- **Loupe-only** — the big lens, no blink, 1 hint, +15 seconds.
- **Daily** — one date-seeded plate, identical for every player
  that day.

Wrong clicks cost 5 seconds and a heart (three hearts and the plate
is lost); hints cost 50 points. Correct finds ring both panels,
burst into sparks and build your streak bonus. Finish a plate for
1–3 stars and a time bonus; clear all six dioramas to complete the
campaign. Keyboard: arrows/WASD + Tab + Enter to guess, B blink,
L loupe, H hint, P pause, M mute. Stars and best score save locally.

## Run it

Static files, no build step, no network: serve `game/` with any
static server (for example `node serve.ts`, then open
http://localhost:8080) or open `game/index.html` in desktop Chrome.

Source layout: `game/src/config.js` (layout, plate catalogue,
modes, verdict suspects — every headline number computed from this
data), `random.js` (seeded RNG), `objects.js` (one painter per
object kind, including the clockmaker), `scenes.js` (six dioramas
+ variant overlays), `world.js` (rules, mutations, loupe / blink /
verdict state, daily plate), `input.js`, `render.js` (panels,
loupe zoom, blink comparator, verdict card), `panel.js` (HUD +
screens), `sound.js` (WebAudio), `shots.js` (deterministic
screenshot autopilot), `main.js` (boot + loop).
