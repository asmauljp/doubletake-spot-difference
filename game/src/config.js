'use strict';
/* DOUBLETAKE — the clockmaker's loupe. Shared layout, the plate
   catalogue (6 dioramas x 4 time variants = 24 plates), the four
   modes, and the verdict suspects for each scene. Every headline
   number in the game is computed from this data, never typed twice. */
window.DT = window.DT || {};
DT.W = 1280;
DT.H = 720;
DT.TOP_BAR = 72;
DT.BOTTOM_BAR = 56;
/* Two picture panels with a hero counter column between them. */
DT.PANEL_W = 596;
DT.PANEL_H = 560;
DT.PANEL_Y = 84;
DT.PANEL_AX = 16;
DT.PANEL_BX = 668;
DT.COUNTER_X = 640; /* centre of the middle column */
DT.CLICK_R = 30;    /* generous, fair click radius around a difference */
DT.HINTS_PER_LEVEL = 3;
DT.HEARTS = 3;
DT.LOUPE_ZOOM = 2.5; /* the clockmaker's loupe magnification */
/* Every plate hides exactly 7 slips; scenes differ in time pressure. */
DT.LEVELS = [
  { id: 'vineyard',  name: 'Vineyard Rows',        diffs: 7, time: 150 },
  { id: 'rainforest',name: 'Rainforest Canopy',    diffs: 7, time: 145 },
  { id: 'atelier',   name: 'Clockmaker Atelier',   diffs: 7, time: 140 },
  { id: 'oasis',     name: 'Desert Oasis Caravan', diffs: 7, time: 140 },
  { id: 'bookshop',  name: 'Snowy Bookshop Street',diffs: 7, time: 135 },
  { id: 'station',   name: 'Vintage Train Station',diffs: 7, time: 130 }
];
/* Four time-of-day variants repaint every diorama: a palette wash
   plus its own drifting props (dust motes, sparkles, leaves,
   fireflies) drawn by drawVariantOverlay in scenes.js. */
DT.VARIANTS = [
  { id: 'dawn',     name: 'Dawn',     tint: 'rgba(255,176,92,0.10)',  prop: 'motes' },
  { id: 'midday',   name: 'Midday',   tint: 'rgba(190,226,255,0.07)', prop: 'sparkles' },
  { id: 'dusk',     name: 'Dusk',     tint: 'rgba(232,106,62,0.16)',  prop: 'leaves' },
  { id: 'midnight', name: 'Midnight', tint: 'rgba(24,38,92,0.34)',    prop: 'fireflies' }
];
/* Four modes. Classic keeps both tools; Blink trades the loupe for
   time; Loupe-only trades blink and hints for the big lens; Daily
   is one date-seeded plate for everybody. */
DT.MODES = [
  { id: 'classic', name: 'Classic',    loupe: true,  blink: true,  hints: 3, timeBonus: 0 },
  { id: 'blink',   name: 'Blink',      loupe: false, blink: true,  hints: 2, timeBonus: 25 },
  { id: 'loupe',   name: 'Loupe-only', loupe: true,  blink: false, hints: 1, timeBonus: 15 },
  { id: 'daily',   name: 'Daily',      loupe: true,  blink: true,  hints: 2, timeBonus: 0 }
];
DT.modeById = function (id) {
  for (var i = 0; i < DT.MODES.length; i++)
    if (DT.MODES[i].id === id) return DT.MODES[i];
  return DT.MODES[0];
};
/* The plate catalogue: one entry per diorama x variant pair. */
DT.plates = function () {
  var out = [];
  for (var i = 0; i < DT.LEVELS.length; i++)
    for (var j = 0; j < DT.VARIANTS.length; j++)
      out.push({ level: i, variant: j, diffs: DT.LEVELS[i].diffs });
  return out;
};
DT.PLATE_COUNT = DT.plates().length; /* 24 plates */
/* Total differences across the whole catalogue, summed from the
   mutation data each plate actually deals: 24 plates x 7 = 168. */
DT.totalDifferences = function () {
  return DT.plates().reduce(function (sum, p) { return sum + p.diffs; }, 0);
};
DT.plateSummary = function () {
  return DT.PLATE_COUNT + ' plates · ' + DT.totalDifferences() +
    ' differences · ' + DT.MODES.length + ' modes';
};
/* Verdict suspects: after the last slip is found, accuse whoever
   changed the scene. Each suspect leaves one readable clue; the
   culprit is dealt deterministically from the plate seed. */
DT.SUSPECTS = {
  vineyard: [
    { name: 'The goat',    clue: 'Hoofprints circle the grape baskets.' },
    { name: 'The cat',     clue: 'A grey hair is stuck to the barrel hoop.' },
    { name: 'The vintner', clue: 'A pruning knife was left warm in the sun.' }
  ],
  rainforest: [
    { name: 'The toucan', clue: 'A black feather floats on the pool.' },
    { name: 'The frog',   clue: 'Wet footprints hop across the branch.' },
    { name: 'The snake',  clue: 'A shed skin curls beside the nest.' }
  ],
  atelier: [
    { name: 'The cat',        clue: 'Orange fur is caught on the pendulum.' },
    { name: 'The apprentice', clue: 'A loupe was left warm on the workbench.' },
    { name: 'The draught',    clue: 'The window curtains are still swinging.' }
  ],
  oasis: [
    { name: 'The camel',  clue: 'Saddle tassels are tangled with pool reeds.' },
    { name: 'The cat',    clue: 'Tiny paw prints cross the carpet.' },
    { name: 'The wind',   clue: 'Sand has drifted against the tent door.' }
  ],
  bookshop: [
    { name: 'The cat',       clue: 'Paw prints in the snow lead to the shop door.' },
    { name: 'The snowman',   clue: 'A carrot-orange smear marks the sled.' },
    { name: 'The bookseller',clue: 'A bookmark ribbon trails from the awning.' }
  ],
  station: [
    { name: 'The pigeon',      clue: 'A grey feather rests on the station clock.' },
    { name: 'The cat',         clue: 'Orange fur clings to the suitcase strap.' },
    { name: 'The stationmaster', clue: 'A signal key was left in the lock.' }
  ]
};
DT.FONT = '"Trebuchet MS","Segoe UI",Verdana,sans-serif';
DT.INK = '#241a12';
DT.PAPER = '#f7ead2';
DT.GOLD = '#ffb52e';
DT.TEAL = '#19d3c5';
DT.fmtTime = function (sec) {
  sec = Math.max(0, Math.ceil(sec));
  var m = Math.floor(sec / 60), s = sec % 60;
  return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
};
DT.fmtScore = function (n) {
  return String(Math.max(0, Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
