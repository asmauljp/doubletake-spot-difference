# DOUBLETAKE — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![make.fun · rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/asmauljp/doubletake-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![make.fun · reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/asmauljp/doubletake-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Six hand-built dioramas, each built around one hero subject — a vineyard
at dawn under a low sun, a rainforest canopy with a giant toucan, a
clockmaker's atelier ruled by one enormous regulator clock (and a cat
asleep on the workbench), a desert oasis caravan under a crescent moon,
a snowy bookshop street and a vintage train station. Each scene appears
twice, side by side, with 5–10 sneaky differences hidden among dozens of
small objects: a clock's hands nudged, a candle snuffed out, a gear
missing a tooth, a book gone from the pile, a frame shifted to a
neighbouring colour. The big counter between the panels always shows
how many are still hiding.

## How to play

- Click a difference on either panel (or move the crosshair with the
  arrow keys / WASD, Tab to switch panels, Enter to guess).
- Correct finds ring both panels, burst into sparks and build your
  streak bonus. Wrong clicks cost 5 seconds and a heart — three hearts
  and the level is lost.
- Stuck? Press H or the Hint button (3 per level, −50 points) for a
  pulsing ring. P pauses, M mutes.
- Finish a level for 1–3 stars and a time bonus; clear all six scenes
  to complete the campaign. Stars and best score are saved locally.

## Run it

Static files, no build step, no network: serve `game/` with any static
server (for example `node serve.ts`, then open http://localhost:8080)
or open `game/index.html` in desktop Chrome.

Source layout: `game/src/config.js` (layout + levels), `random.js`
(seeded RNG), `objects.js` (one painter per object kind), `scenes.js`
(six dioramas), `world.js` (rules + mutations), `input.js`, `render.js`,
`panel.js` (HUD + screens), `sound.js` (WebAudio), `shots.js`
(deterministic screenshot autopilot), `main.js` (boot + loop).
