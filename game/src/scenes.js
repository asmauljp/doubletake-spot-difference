'use strict';
/* Six original dioramas, recomposed around one dominant hero subject
   per scene (a giant regulator clock, a low sunrise and stone hut, a
   toucan, a camel, a bookshop, a locomotive). Each scene = layered
   painted backdrop + a list of 40+ objects in three size tiers around
   the hero. The same list renders both panels; the right panel gets
   only the recorded mutations. Objects tagged with M() form the
   curated mutation pool: the tag names the one fair change that suits
   that object (hands nudge, candle out, tooth lost, book removed). */
function O(kind, x, y, s, c, c2, v, mut) {
  return { kind: kind, x: x, y: y, s: s || 1, c: c, c2: c2, v: v || 0, mut: !!mut, rot: 0, alt: false };
}
function M(o, type) { o.mut = true; o.mutType = type; return o; }
DT.grad = function (g, y0, y1, stops) {
  var gr = g.createLinearGradient(0, y0, 0, y1);
  for (var i = 0; i < stops.length; i++) gr.addColorStop(stops[i][0], stops[i][1]);
  return gr;
};

DT.sceneObjects = function (id) {
  var list = [], i, j, rng;
  if (id === 'atelier') {
    /* COVER v3: the clockmaker herself, waist-up at left, reaching
       to set one giant regulator clock at right — two living focal
       subjects against a dark teal wall, a sleeping cat below.
       Seven smaller clocks orbit at three sizes; the shelf carries
       six big varied objects, never a strip of icons. */
    var clocks = [
      ['clockSq', 64, 96, 0.92, '#2e6d7a', 1.2, 'detail'],
      ['clock', 292, 60, 0.72, '#7a3b4f', 3.1, 'color'],
      ['clock', 458, 76, 0.8, '#3f6d8c', 5.4, 'detail'],
      ['clock', 60, 226, 1.0, '#6d3a5e', 4.0, 'detail'],
      ['clockSq', 542, 202, 0.9, '#2e7d74', 1.8, 'color'],
      ['clock', 458, 322, 0.82, '#4a7a4f', 0.4, 'detail'],
      ['clockSq', 54, 332, 0.84, '#b07a2a', 2.9, 'color']
    ];
    for (i = 0; i < clocks.length; i++) {
      var ck = clocks[i];
      list.push(M(O(ck[0], ck[1], ck[2], ck[3], ck[4], '#ffb52e', ck[5], true), ck[6]));
    }
    list.push(M(O('gear', 348, 312, 0.8, '#c9973f', '#5a3d22', 1, true), 'detail'));
    list.push(O('gear', 544, 118, 0.5, '#b06a3a', '#5a3d22', 4, false));
    list.push(M(O('frame', 128, 58, 0.78, '#7a3b4f', '#f2d492', 22, true), 'detail'));
    list.push(M(O('lamp', 216, 34, 0.9, '#2e6d6a', '#ffd977', 1, true), 'detail'));
    list.push(M(O('lamp', 392, 32, 0.9, '#8c3b2e', '#ffd977', 2, true), 'detail'));
    /* the hero clock — never mutated: its hands stay honest */
    list.push(O('heroClock', 392, 182, 1.13, '#5a3620', '#d9a84e', 2.6, false));
    /* v4: clockmaker larger and NEVER mutated — the scarf colour
       jump was the cover's loudest accidental difference. Fair
       slips now live on supporting objects only. */
    list.push(O('clockmaker', 164, 250, 0.98, '#c23b4e', '#d9a84e', 1, false));
    /* shelf of six big objects (plank painted at y=392) */
    list.push(M(O('books', 54, 366, 1.18, '#7a3b4f', '#3f6d8c', 1, true), 'detail'));
    list.push(M(O('globe', 292, 352, 1.08, '#2e7d8c', '#c9973f', 2, true), 'detail'));
    list.push(M(O('bottle', 358, 362, 1.12, '#3f7d6a', '#e8c84a', 3, true), 'color'));
    list.push(M(O('candle', 408, 364, 1.05, '#f2e3c8', '#ffb52e', 4, true), 'detail'));
    list.push(M(O('plant', 466, 356, 1.18, '#b0552e', '#57a85e', 5, true), 'detail'));
    list.push(M(O('jar', 538, 360, 1.08, '#7a3b6a', '#f2d492', 6, true), 'color'));
    /* workbench foreground: big sleeping cat, leaning gear, lamp */
    list.push(M(O('books', 56, 488, 1.12, '#3f6d8c', '#e8c84a', 11, true), 'detail'));
    list.push(M(O('sleepCat', 212, 476, 1.34, '#e8873a', '#f7ead2', 1, true), 'detail'));
    list.push(M(O('candle', 332, 484, 1.08, '#f2e3c8', '#ffb52e', 12, true), 'detail'));
    list.push(M(O('cup', 372, 500, 1.04, '#2e7d74', '#f7ead2', 13, true), 'color'));
    list.push(M(O('gear', 428, 482, 1.2, '#c9973f', '#5a3d22', 5, true), 'detail'));
    list.push(M(O('jar', 486, 488, 0.98, '#3f6d8c', '#f2d492', 16, true), 'color'));
    list.push(M(O('deskLamp', 538, 454, 1.2, '#2e6d6a', '#ffd977', 1, true), 'detail'));
  } else if (id === 'vineyard') {
    /* Low sunrise + stone hut as heroes; vine rows converge in
       perspective, clusters growing toward the foreground barrels. */
    list.push(M(O('cloud', 118, 76, 1.12, '#ffe3c2', '#fff6e3', 1, true), 'detail'));
    list.push(M(O('cloud', 322, 50, 0.9, '#ffd9b0', '#fff6e3', 2, true), 'detail'));
    list.push(O('cloud', 506, 92, 0.78, '#ffe3c2', '#fff6e3', 3, false));
    var birds = [[86, 140, 0.78], [150, 118, 0.66], [238, 96, 0.9],
      [352, 128, 0.7], [430, 84, 0.82], [520, 150, 0.64]];
    for (i = 0; i < birds.length; i++)
      list.push(M(O('bird', birds[i][0], birds[i][1], birds[i][2],
        i % 2 ? '#c2552e' : '#3f7d8c', '#f7ead2', i + 1, true), i % 2 ? 'detail' : 'hide'));
    list.push(M(O('smoke', 196, 128, 1.05, '#faf6ee', '#eee6da', 1, true), 'detail'));
    var rows = [[306, 0.72, 70, 92], [384, 0.94, 58, 104], [466, 1.14, 92, 118]];
    for (j = 0; j < rows.length; j++)
      for (i = 0; i < 6; i++) {
        var gx = rows[j][2] + i * rows[j][3];
        if (gx > 560) continue;
        list.push(M(O('grape', gx, rows[j][0], rows[j][1],
          ['#6a3d8c', '#7a4a9c', '#8c3b6a'][(i + j) % 3], '#57a85e', i + j, true),
          (i + j) % 2 ? 'detail' : 'color'));
      }
    for (i = 0; i < 8; i++)
      list.push(M(O('leaf', 44 + i * 72, 258 + (i % 3) * 22, 0.95,
        i % 2 ? '#4d8c3f' : '#67a84e', '#3e7d3a', i, true), 'detail'));
    list.push(M(O('butterfly', 262, 196, 1.05, '#e86a92', '#7a4a9c', 1, true), 'hide'));
    list.push(M(O('butterfly', 404, 238, 0.95, '#ffb52e', '#c2552e', 2, true), 'hide'));
    list.push(M(O('sign', 550, 340, 1.02, '#7a4e2c', '#f7ead2', 1, true), 'detail'));
    list.push(M(O('barrel', 68, 488, 1.58, '#8a5a34', '#5a3d22', 1, true), 'detail'));
    list.push(M(O('cat', 68, 424, 0.95, '#8a7a66', '#f7ead2', 2, true), 'detail'));
    list.push(M(O('barrel', 534, 494, 1.38, '#7a4e2c', '#5a3d22', 2, true), 'color'));
    list.push(M(O('basket', 176, 508, 1.36, '#b07a3a', '#e8c84a', 1, true), 'detail'));
    list.push(M(O('basket', 440, 514, 1.2, '#a06a30', '#c23b4e', 2, true), 'color'));
    list.push(M(O('jar', 304, 504, 1.12, '#b0552e', '#f2d492', 3, true), 'detail'));
    /* v4 living hero: the vintner mid-row, basket on her hip */
    list.push(M(O('vintner', 306, 424, 1.52, '#7a3b5e', '#e8c84a', 1, true), 'detail'));
    for (i = 0; i < 8; i++)
      list.push(M(O('flower', 40 + i * 74, 536 - (i % 2) * 14, 0.9,
        ['#e84f5e', '#ffb52e', '#e86a92', '#f7ead2'][i % 4], '#fff3c4', i, true), 'detail'));
    list.push(O('stone', 238, 532, 1.05, '#9a8a76', '#7a6c5a', 1, false));
    list.push(O('stone', 372, 536, 0.9, '#8a7a66', '#6c5c4a', 2, false));
  } else if (id === 'rainforest') {
    /* A giant toucan on a branch is the hero; canopy layers, a rope
       bridge and a waterfall give the depth behind it. */
    for (i = 0; i < 14; i++)
      list.push(M(O('leaf', 28 + (i % 7) * 90, 46 + Math.floor(i / 7) * 70,
        1.3 + (i % 3) * 0.22, i % 2 ? '#1f6d43' : '#2f8c57', '#175733', i, true), 'detail'));
    for (i = 0; i < 8; i++)
      list.push(M(O('flower', 52 + i * 70, 196 + (i % 3) * 42, 0.98,
        ['#e86a92', '#ffb52e', '#b06ae8', '#ff7a59'][i % 4], '#fff3c4', i, true), 'detail'));
    list.push(M(O('toucan', 198, 282, 2.15, '#ffb52e', '#e84f5e', 1, true), 'detail'));
    list.push(M(O('toucan', 492, 306, 1.0, '#ff8a3a', '#3f7d8c', 2, true), 'detail'));
    list.push(M(O('frog', 110, 486, 1.35, '#57b84e', '#e9f2c8', 1, true), 'detail'));
    list.push(M(O('frog', 428, 504, 0.95, '#3fae8c', '#e9f2c8', 2, true), 'detail'));
    for (i = 0; i < 6; i++)
      list.push(M(O('mushroom', 56 + i * 96, 516 - (i % 2) * 22, 0.98,
        ['#c23b4e', '#e8873a', '#7a4a9c'][i % 3], '#fdf3d8', i, true), 'detail'));
    list.push(M(O('butterfly', 330, 238, 1.1, '#19d3c5', '#3f6d8c', 3, true), 'hide'));
    list.push(M(O('butterfly', 140, 384, 0.95, '#b06ae8', '#e86a92', 4, true), 'hide'));
    list.push(M(O('nest', 352, 146, 1.1, '#8a5f36', '#bfe0e8', 1, true), 'detail'));
    list.push(M(O('snake', 268, 420, 1.25, '#57b84e', '#e8c84a', 1, true), 'color'));
    list.push(M(O('snail', 528, 460, 1.0, '#e8873a', '#c2552e', 1, true), 'color'));
    list.push(M(O('bird', 448, 112, 0.92, '#e84f5e', '#f7ead2', 5, true), 'hide'));
    list.push(O('leaf', 36, 520, 2.0, '#175733', '#0e4d33', 21, false));
    list.push(O('leaf', 566, 526, 1.8, '#1f6d43', '#175733', 22, false));
    rng = DT.mulberry32(202);
    for (i = 0; i < 10; i++)
      list.push(O('star', 48 + rng() * 500, 300 + rng() * 180, 0.42, '#ffe98a', '#ffb52e', i, false));
  }
  else if (id === 'oasis') {
    /* A hero camel twice life-size, a glowing tent, a moonlit pool;
       stars, shrubs and camp clutter fill every layer. */
    rng = DT.mulberry32(303);
    for (i = 0; i < 8; i++)
      list.push(O('star', 28 + rng() * 540, 22 + rng() * 140, 0.4 + rng() * 0.55,
        '#ffe98a', '#ffb52e', i, false));
    list.push(M(O('camel', 506, 292, 0.78, '#b07a44', '#3f6d8c', 4, true), 'detail'));
    list.push(M(O('palm', 82, 306, 1.5, '#2f8c57', '#43a866', 1, true), 'detail'));
    list.push(M(O('palm', 520, 330, 1.28, '#2f8c57', '#43a866', 2, true), 'detail'));
    list.push(M(O('tent', 140, 398, 1.68, '#c2552e', '#f2d492', 1, true), 'detail'));
    list.push(M(O('tent', 476, 376, 1.02, '#3f6d8c', '#f7ead2', 2, true), 'color'));
    list.push(M(O('camel', 366, 406, 2.22, '#c98d4b', '#c23b4e', 1, true), 'detail'));
    /* v4 living hero beside the camel: its handler with a lead rope */
    list.push(M(O('handler', 238, 452, 1.34, '#2e6d7a', '#f2d492', 1, true), 'detail'));
    list.push(M(O('fire', 240, 502, 1.22, '#e86a2e', '#ffb52e', 1, true), 'detail'));
    list.push(M(O('jar', 82, 502, 1.22, '#b0552e', '#f2d492', 1, true), 'detail'));
    list.push(M(O('jar', 530, 508, 1.06, '#3f6d8c', '#f7ead2', 2, true), 'color'));
    list.push(M(O('basket', 172, 518, 1.16, '#b07a3a', '#e8c84a', 3, true), 'detail'));
    list.push(M(O('lantern', 288, 338, 1.08, '#8c5a2a', '#ffd977', 1, true), 'detail'));
    list.push(M(O('lantern', 62, 192, 0.96, '#5a3d22', '#ffd977', 2, true), 'detail'));
    list.push(M(O('flag', 548, 216, 1.06, '#e84f5e', '#f7ead2', 1, true), 'color'));
    for (i = 0; i < 7; i++)
      list.push(M(O('shrub', 44 + i * 86, 540 - (i % 2) * 16, 0.94,
        '#8a9c4e', '#6c7d3a', i, true), 'detail'));
    for (i = 0; i < 5; i++)
      list.push(O('stone', 70 + i * 116, 456 + (i % 2) * 36, 0.88, '#c9a878', '#a8885c', i, false));
    list.push(M(O('cat', 452, 514, 0.98, '#4a3a2e', '#f7ead2', 3, true), 'detail'));
    list.push(M(O('flower', 268, 368, 0.88, '#e86a92', '#fff3c4', 2, true), 'detail'));
    list.push(M(O('cup', 332, 526, 0.92, '#3f6d8c', '#f7ead2', 4, true), 'detail'));
    list.push(M(O('books', 404, 532, 0.86, '#7a3b4f', '#e8c84a', 5, true), 'detail'));
  } else if (id === 'bookshop') {
    /* One tall bookshop in the middle, a foreground street lamp as
       second hero, snowy clutter at street level. */
    list.push(M(O('window', 248, 228, 1.38, '#5a3d22', '#ffd977', 1, true), 'detail'));
    list.push(M(O('window', 350, 228, 1.38, '#5a3d22', '#ffd977', 2, true), 'detail'));
    list.push(M(O('window', 248, 360, 1.38, '#4a3421', '#ffd977', 3, true), 'detail'));
    list.push(M(O('window', 350, 360, 1.38, '#4a3421', '#ffd977', 4, true), 'detail'));
    list.push(M(O('window', 84, 216, 1.02, '#5a3d22', '#ffd977', 5, true), 'detail'));
    list.push(M(O('window', 84, 344, 1.02, '#4a3421', '#ffd977', 6, true), 'detail'));
    list.push(M(O('window', 514, 216, 1.02, '#5a3d22', '#ffd977', 7, true), 'detail'));
    list.push(M(O('window', 514, 344, 1.02, '#4a3421', '#ffd977', 8, true), 'detail'));
    list.push(M(O('wreath', 298, 104, 1.45, '#2f7d4f', '#e84f5e', 1, true), 'color'));
    list.push(M(O('wreath', 84, 104, 0.92, '#357a57', '#ffb52e', 2, true), 'color'));
    list.push(M(O('wreath', 514, 104, 0.92, '#2f7d4f', '#19d3c5', 3, true), 'color'));
    list.push(M(O('sign', 298, 158, 1.06, '#5a3d22', '#f7ead2', 2, true), 'detail'));
    list.push(M(O('lampPost', 96, 442, 1.68, '#26303a', '#ffd977', 1, true), 'detail'));
    list.push(M(O('lampPost', 542, 454, 1.16, '#26303a', '#ffd977', 2, true), 'detail'));
    list.push(M(O('snowman', 452, 480, 1.28, '#26303a', '#e84f5e', 1, true), 'detail'));
    list.push(M(O('pine', 186, 472, 1.32, '#2f6d4f', '#e84f5e', 1, true), 'detail'));
    list.push(M(O('pine', 516, 492, 0.98, '#357a57', '#ffb52e', 2, true), 'detail'));
    list.push(M(O('sled', 302, 508, 1.22, '#c23b4e', '#b07a3a', 1, true), 'detail'));
    list.push(M(O('cat', 398, 526, 0.96, '#3a3f4a', '#f7ead2', 1, true), 'detail'));
    for (i = 0; i < 6; i++)
      list.push(M(O('books', 58 + i * 98, 544, 0.82,
        ['#7a3b4f', '#3f6d8c', '#4a7a4f'][i % 3], '#e8c84a', i, true), 'detail'));
    rng = DT.mulberry32(404);
    for (i = 0; i < 12; i++)
      list.push(O('star', 26 + rng() * 544, 20 + rng() * 92, 0.4, '#ffffff', '#bfe0e8', i, false));
    list.push(M(O('lantern', 162, 140, 0.94, '#5a3d22', '#ffd977', 4, true), 'detail'));
    list.push(M(O('lantern', 438, 140, 0.94, '#5a3d22', '#ffd977', 5, true), 'detail'));
    list.push(M(O('cup', 140, 520, 0.94, '#c23b4e', '#f7ead2', 2, true), 'detail'));
    list.push(M(O('bell', 492, 424, 0.96, '#c9973f', '#8c5a2a', 3, true), 'hide'));
    list.push(M(O('key', 404, 452, 0.92, '#c9973f', '#8c5a2a', 6, true), 'hide'));
    list.push(M(O('bird', 186, 58, 0.88, '#3f7d8c', '#f7ead2', 7, true), 'hide'));
  } else { /* station */
    /* A big detailed locomotive under a giant station clock; the
       platform foreground carries the luggage and pigeons. */
    list.push(M(O('clock', 298, 98, 1.92, '#26303a', '#ffb52e', 3, true), 'detail'));
    list.push(O('steam', 104, 138, 1.5, '#faf6ee', '#eee6da', 1, false));
    list.push(O('steam', 168, 104, 1.18, '#faf6ee', '#eee6da', 2, false));
    list.push(O('steam', 232, 82, 0.9, '#faf6ee', '#eee6da', 3, false));
    for (i = 0; i < 4; i++)
      list.push(M(O('window', 356 + i * 62, 262, 0.72, '#26303a', '#ffd977', i, true), 'detail'));
    list.push(M(O('wheel', 92, 334, 1.38, '#8c2e2e', '#c9973f', 1, true), 'color'));
    list.push(M(O('wheel', 178, 334, 1.38, '#8c2e2e', '#c9973f', 2, true), 'color'));
    list.push(M(O('wheel', 252, 342, 1.02, '#8c2e2e', '#c9973f', 3, true), 'color'));
    list.push(M(O('wheel', 392, 342, 0.94, '#6d2e3a', '#c9973f', 4, true), 'color'));
    list.push(M(O('wheel', 508, 342, 0.94, '#6d2e3a', '#c9973f', 5, true), 'color'));
    list.push(M(O('signal', 552, 432, 1.16, '#1d242c', '#e84f5e', 1, true), 'detail'));
    list.push(M(O('lampPost', 42, 440, 1.16, '#26303a', '#ffd977', 1, true), 'detail'));
    list.push(M(O('suitcase', 118, 482, 1.28, '#8c4a2a', '#e8c84a', 1, true), 'detail'));
    list.push(M(O('suitcase', 204, 506, 1.06, '#3f6d8c', '#f7ead2', 2, true), 'detail'));
    list.push(M(O('suitcase', 456, 490, 1.2, '#7a3b4f', '#e8c84a', 3, true), 'detail'));
    list.push(M(O('crate', 300, 498, 1.18, '#b07a3a', '#e8c84a', 1, true), 'detail'));
    list.push(M(O('barrel', 382, 500, 1.12, '#7a4e2c', '#5a3d22', 2, true), 'detail'));
    list.push(M(O('pigeon', 152, 408, 1.1, '#8a97a3', '#bfe0e8', 1, true), 'hide'));
    list.push(M(O('pigeon', 424, 416, 0.98, '#a3aeb8', '#f7ead2', 2, true), 'hide'));
    list.push(M(O('pigeon', 298, 188, 0.9, '#8a97a3', '#bfe0e8', 3, true), 'hide'));
    list.push(M(O('sign', 298, 404, 1.02, '#26303a', '#f7ead2', 1, true), 'detail'));
    /* v4 living hero on the platform: the conductor, flag raised */
    list.push(M(O('conductor', 318, 458, 1.42, '#26303a', '#ffb52e', 1, true), 'detail'));
    list.push(M(O('cat', 524, 520, 0.94, '#e8873a', '#f7ead2', 2, true), 'detail'));
    list.push(M(O('plant', 62, 516, 1.02, '#b0552e', '#57a85e', 1, true), 'detail'));
    list.push(M(O('flag', 544, 124, 1.06, '#3f6d8c', '#f7ead2', 2, true), 'color'));
    list.push(M(O('lantern', 158, 94, 0.96, '#5a3d22', '#ffd977', 3, true), 'detail'));
    list.push(M(O('lantern', 438, 94, 0.96, '#5a3d22', '#ffd977', 4, true), 'detail'));
    for (i = 0; i < 6; i++)
      list.push(O('stone', 60 + i * 96, 546, 0.72, '#8a8f96', '#6c7076', i, false));
    list.push(M(O('books', 216, 434, 0.94, '#4a7a4f', '#e8c84a', 4, true), 'detail'));
    list.push(M(O('cup', 334, 452, 0.94, '#3f6d8c', '#f7ead2', 5, true), 'detail'));
    list.push(M(O('bell', 88, 452, 0.94, '#c9973f', '#8c5a2a', 6, true), 'hide'));
    list.push(M(O('basket', 504, 450, 0.94, '#b07a3a', '#e8c84a', 7, true), 'detail'));
    list.push(M(O('jar', 252, 522, 0.94, '#3f7d6a', '#f2d492', 8, true), 'detail'));
    list.push(M(O('bird', 384, 68, 0.88, '#c2552e', '#f2d492', 9, true), 'hide'));
    list.push(M(O('key', 150, 528, 0.9, '#c9973f', '#8c5a2a', 10, true), 'hide'));
    list.push(M(O('flower', 424, 530, 0.9, '#e86a92', '#fff3c4', 11, true), 'detail'));
  }
  return list;
};

/* Painted backdrop layers behind the objects (identical on both panels).
   Each one builds depth the same way: far layer, mid layer, foreground
   surface, contact shadows, then a vignette to seat the hero. */
DT.vignette = function (g, W, H, strength) {
  var vg = g.createRadialGradient(W / 2, H * 0.44, H * 0.34, W / 2, H * 0.5, H * 0.86);
  vg.addColorStop(0, 'rgba(10,5,2,0)');
  vg.addColorStop(1, 'rgba(10,5,2,' + strength + ')');
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
};
DT.paintBackdrop = function (g, id, t) {
  var W = DT.PANEL_W, H = DT.PANEL_H, i, j;
  if (id === 'atelier') {
    /* Chiaroscuro atelier: dark teal panelled wall so the cream
       hero dial, the clockmaker's skin and scarf and the orange
       cat all jump forward; a round window throws one warm
       diagonal shaft with dust motes across the hero clock. */
    g.fillStyle = DT.grad(g, 0, H, [[0, '#17454a'], [0.55, '#123a40'], [1, '#0b272c']]);
    g.fillRect(0, 0, W, H);
    for (i = 0; i < 6; i++) { /* wall panels, alternating depth */
      g.fillStyle = i % 2 ? 'rgba(255,235,200,0.045)' : 'rgba(0,0,0,0.13)';
      g.fillRect(10 + i * 98, 16, 88, 376);
      g.strokeStyle = 'rgba(6,24,26,0.65)'; g.lineWidth = 2.6;
      g.strokeRect(10 + i * 98, 16, 88, 376);
      g.strokeStyle = 'rgba(160,220,205,0.13)'; g.lineWidth = 1.4;
      g.strokeRect(14 + i * 98, 20, 80, 368);
    }
    /* left side falls into shadow; the window side glows */
    var shadeL = g.createLinearGradient(0, 0, W, 0);
    shadeL.addColorStop(0, 'rgba(4,16,18,0.42)');
    shadeL.addColorStop(0.45, 'rgba(4,16,18,0)');
    shadeL.addColorStop(1, 'rgba(255,205,120,0.10)');
    g.fillStyle = shadeL; g.fillRect(0, 0, W, 448);
    /* round window, top right, with a warm diagonal light shaft */
    var winGlow = g.createRadialGradient(524, 64, 8, 524, 64, 170);
    winGlow.addColorStop(0, 'rgba(255,232,180,0.55)');
    winGlow.addColorStop(1, 'rgba(255,232,180,0)');
    g.fillStyle = winGlow; g.beginPath(); g.arc(524, 64, 170, 0, 6.2832); g.fill();
    g.save();
    g.beginPath(); g.moveTo(486, 26); g.lineTo(562, 100); g.lineTo(360, 448);
    g.lineTo(120, 448); g.closePath();
    var shaft = g.createLinearGradient(530, 40, 240, 448);
    shaft.addColorStop(0, 'rgba(255,228,170,0.26)');
    shaft.addColorStop(1, 'rgba(255,228,170,0.02)');
    g.fillStyle = shaft; g.fill();
    g.restore();
    for (i = 0; i < 34; i++) { /* dust motes drifting in the shaft */
      var mx = 150 + (i * 67) % 390, my = 60 + (i * 89) % 360;
      var drift = Math.sin(t * 0.7 + i * 1.7) * 3;
      DT.circ(g, mx + drift, my, 1.3 + (i % 3) * 0.8,
        'rgba(255,238,190,' + (0.25 + (i % 4) * 0.13) + ')');
    }
    DT.circ(g, 524, 64, 43, '#2e1a0e');
    DT.circ(g, 524, 64, 37, DT.grad(g, 27, 101, [[0, '#fff6dc'], [1, '#e8b46e']]));
    DT.ln(g, 487, 64, 561, 64, 4.4, '#2e1a0e');
    DT.ln(g, 524, 27, 524, 101, 4.4, '#2e1a0e');
    g.beginPath(); g.arc(524, 64, 40, 0, 6.2832);
    g.lineWidth = 3; g.strokeStyle = '#c9973f'; g.stroke();
    DT.ell(g, 510, 48, 13, 7, 'rgba(255,255,255,0.55)', -0.6);
    /* strong gold halo where the hero clock hangs */
    var heroGlow = g.createRadialGradient(392, 182, 40, 392, 182, 245);
    heroGlow.addColorStop(0, 'rgba(255,196,96,0.38)');
    heroGlow.addColorStop(0.6, 'rgba(255,170,80,0.14)');
    heroGlow.addColorStop(1, 'rgba(255,170,80,0)');
    g.fillStyle = heroGlow; g.beginPath(); g.arc(392, 182, 245, 0, 6.2832); g.fill();
    /* trim rail + shelf the big objects sit on, with brackets */
    g.fillStyle = '#0a2226'; g.fillRect(0, 0, W, 12);
    g.fillStyle = 'rgba(255,205,140,0.30)'; g.fillRect(0, 12, W, 2.4);
    g.fillStyle = 'rgba(0,0,0,0.42)'; g.fillRect(0, 404, W, 14);
    g.fillStyle = '#7a4e2c'; g.fillRect(0, 392, W, 11);
    g.fillStyle = '#a8743f'; g.fillRect(0, 392, W, 3.6);
    for (i = 0; i < 5; i++) DT.tri(g, 44 + i * 128, 403, 44 + i * 128, 426, 68 + i * 128, 403, '#33200f');
    g.fillStyle = '#3a2412'; g.fillRect(0, 418, W, 30);
    for (i = 0; i < 6; i++) {
      g.strokeStyle = 'rgba(0,0,0,0.4)'; g.lineWidth = 2.2;
      g.strokeRect(14 + i * 98, 424, 84, 18);
    }
    /* workbench: warm top surface, then a drawer front with brass
       label plates, ring handles and one drawer open on gears */
    g.beginPath(); g.moveTo(0, 448); g.lineTo(W, 448); g.lineTo(W, 502); g.lineTo(0, 502);
    g.closePath();
    g.fillStyle = DT.grad(g, 448, 502, [[0, '#b07f46'], [0.4, '#96683a'], [1, '#7a4e2c']]);
    g.fill();
    for (i = 0; i < 5; i++) {
      g.strokeStyle = 'rgba(58,34,14,0.5)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, 460 + i * 10); g.lineTo(W, 460 + i * 10); g.stroke();
    }
    g.fillStyle = 'rgba(255,228,180,0.22)'; g.fillRect(0, 448, W, 4);
    g.fillStyle = '#4a2c16'; g.fillRect(0, 502, W, 58);
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, 502, W, 5);
    for (i = 0; i < 4; i++) {
      var dx = 16 + i * 148;
      if (i === 2) { /* the open drawer, full of spare gears */
        DT.rr(g, dx, 510, 132, 42, 6, '#241307');
        DT.rr(g, dx + 4, 514, 124, 30, 5, '#5a3a20');
        for (j = 0; j < 4; j++) {
          var gx2 = dx + 24 + j * 30, gy2 = 530 + (j % 2) * 6;
          DT.circ(g, gx2, gy2, 11, j % 2 ? '#c9973f' : '#9aa7b4');
          DT.circ(g, gx2, gy2, 4.4, '#33241a');
          for (var tk = 0; tk < 6; tk++) {
            var ta2 = tk * Math.PI / 3 + j;
            DT.circ(g, gx2 + Math.cos(ta2) * 11.6, gy2 + Math.sin(ta2) * 11.6,
              2.6, j % 2 ? '#c9973f' : '#9aa7b4');
          }
        }
        DT.rr(g, dx - 2, 542, 136, 14, 5, '#6e4a26');
        DT.ell(g, dx + 66, 549, 13, 3.6, '#d9a84e');
      } else {
        DT.rr(g, dx, 514, 132, 38, 6, '#5a3620');
        g.beginPath(); g.roundRect(dx, 514, 132, 38, 6);
        g.lineWidth = 2; g.strokeStyle = 'rgba(255,205,140,0.28)'; g.stroke();
        DT.rr(g, dx + 42, 520, 48, 13, 3, '#c9973f');   /* label plate */
        DT.rr(g, dx + 48, 524.5, 36, 4, 2, '#7a5a24');
        g.beginPath(); g.arc(dx + 66, 543, 6.4, 0, Math.PI);
        g.lineWidth = 3; g.strokeStyle = '#d9a84e'; g.stroke(); /* ring pull */
      }
    }
    DT.vignette(g, W, H, 0.4);
  } else if (id === 'vineyard') {
    /* dawn sky, big low sun with rays, layered clouds and hills,
       a stone hut twice the old size, converging vine rows */
    g.fillStyle = DT.grad(g, 0, H, [[0, '#8fb8cc'], [0.3, '#f2c98e'],
      [0.55, '#eda06a'], [1, '#8c6238']]);
    g.fillRect(0, 0, W, H);
    var sunX = 452, sunY = 196;
    g.save(); g.translate(sunX, sunY);
    for (i = 0; i < 12; i++) {
      g.save(); g.rotate(i * Math.PI / 6 + 0.14);
      var ray = g.createLinearGradient(58, 0, 215, 0);
      ray.addColorStop(0, 'rgba(255,230,170,0.5)');
      ray.addColorStop(1, 'rgba(255,230,170,0)');
      g.fillStyle = ray;
      g.beginPath(); g.moveTo(58, -9); g.lineTo(215, 0); g.lineTo(58, 9);
      g.closePath(); g.fill();
      g.restore();
    }
    g.restore();
    var sg = g.createRadialGradient(sunX, sunY, 8, sunX, sunY, 165);
    sg.addColorStop(0, 'rgba(255,246,205,0.98)');
    sg.addColorStop(0.34, 'rgba(255,214,130,0.8)');
    sg.addColorStop(1, 'rgba(255,190,100,0)');
    g.fillStyle = sg; g.beginPath(); g.arc(sunX, sunY, 165, 0, 6.2832); g.fill();
    /* layered sun: amber corona ring, gold disc, white-hot core */
    DT.circ(g, sunX, sunY, 62, 'rgba(255,158,64,0.55)');
    DT.circ(g, sunX, sunY, 55, '#ffcf7a');
    DT.circ(g, sunX, sunY, 47, '#ffe9ae');
    DT.circ(g, sunX - 8, sunY - 10, 30, '#fff6d8');
    g.beginPath(); g.arc(sunX, sunY, 58, 0, 6.2832);
    g.lineWidth = 2; g.strokeStyle = 'rgba(255,190,100,0.35)'; g.stroke();
    /* far + near hills, graded */
    g.fillStyle = '#b07a68';
    g.beginPath(); g.moveTo(0, 292);
    g.quadraticCurveTo(150, 218, 330, 262);
    g.quadraticCurveTo(470, 296, W, 252);
    g.lineTo(W, H); g.lineTo(0, H); g.fill();
    g.fillStyle = DT.grad(g, 280, H, [[0, '#9c7a48'], [1, '#6d4e2a']]);
    g.beginPath(); g.moveTo(0, 338);
    g.quadraticCurveTo(200, 286, 400, 322);
    g.quadraticCurveTo(510, 342, W, 318);
    g.lineTo(W, H); g.lineTo(0, H); g.fill();
    /* stone hut, big, left of the sun */
    DT.ell(g, 158, 322, 118, 15, 'rgba(60,34,14,0.35)');
    DT.rr(g, 58, 196, 196, 122, 8, '#c9a878');
    DT.rr(g, 58, 196, 196, 122, 8, DT.grad(g, 196, 318,
      [[0, 'rgba(255,240,210,0.35)'], [1, 'rgba(110,72,36,0.30)']]));
    for (i = 0; i < 26; i++) /* stone courses */
      DT.rr(g, 66 + (i * 53) % 172, 206 + Math.floor(i / 4) * 17, 34, 11, 5,
        i % 2 ? 'rgba(140,104,66,0.5)' : 'rgba(232,204,160,0.55)');
    DT.tri(g, 40, 200, 156, 128, 272, 200, '#7a3d22');
    DT.tri(g, 58, 198, 156, 140, 254, 198, '#8c4a2a');
    for (i = 0; i < 7; i++)
      DT.ln(g, 66 + i * 30, 196 - Math.abs(3 - i) * 9, 80 + i * 30, 196 - Math.abs(3 - i) * 9,
        3, 'rgba(60,30,14,0.45)');
    DT.rr(g, 182, 140, 26, 44, 4, '#a8885c');       /* chimney */
    DT.rr(g, 178, 134, 34, 10, 3, '#8a6c46');
    DT.rr(g, 134, 248, 44, 70, 18, '#5a3a20');       /* arched door */
    DT.circ(g, 168, 284, 3.4, '#e8c84a');
    DT.rr(g, 78, 224, 36, 36, 4, '#5a3d22');         /* lit windows */
    DT.rr(g, 82, 228, 28, 28, 3, '#ffd977');
    DT.ln(g, 96, 228, 96, 256, 3, '#5a3d22'); DT.ln(g, 82, 242, 110, 242, 3, '#5a3d22');
    DT.rr(g, 202, 224, 36, 36, 4, '#5a3d22');
    DT.rr(g, 206, 228, 28, 28, 3, '#ffd977');
    DT.ln(g, 220, 228, 220, 256, 3, '#5a3d22'); DT.ln(g, 206, 242, 234, 242, 3, '#5a3d22');
    var winGlow2 = g.createRadialGradient(96, 242, 4, 96, 242, 52);
    winGlow2.addColorStop(0, 'rgba(255,205,110,0.5)'); winGlow2.addColorStop(1, 'rgba(255,205,110,0)');
    g.fillStyle = winGlow2; g.beginPath(); g.arc(96, 242, 52, 0, 6.2832); g.fill();
    /* vine rows converging to a vanishing point right of the hut */
    var vx = 372, vy = 322;
    for (i = 0; i < 7; i++) {
      var fx = -60 + i * 118;
      g.strokeStyle = 'rgba(70,44,22,0.8)'; g.lineWidth = 3.4;
      g.beginPath(); g.moveTo(fx, H); g.lineTo(vx + (i - 3) * 26, vy); g.stroke();
      g.strokeStyle = 'rgba(90,130,60,0.55)'; g.lineWidth = 7;
      g.beginPath(); g.moveTo(fx + 8, H - 26); g.lineTo(vx + (i - 3) * 26 + 4, vy - 8); g.stroke();
      for (j = 1; j <= 3; j++) {
        var px = fx + (vx + (i - 3) * 26 - fx) * j / 3.6;
        var py = H + (vy - H) * j / 3.6;
        DT.ln(g, px, py - 44 + j * 9, px, py + 14, 5 - j * 0.9, '#6e4726');
      }
    }
    for (i = 0; i < 4; i++) { /* cross wires, spacing tightening with depth */
      var wy = 330 + i * 62;
      g.strokeStyle = 'rgba(70,44,22,0.55)'; g.lineWidth = 2.4;
      g.beginPath(); g.moveTo(0, wy + 16); g.lineTo(W, wy - 10); g.stroke();
    }
    /* soil texture: furrow shading, grass tufts and pebbles between rows */
    for (i = 0; i < 46; i++) {
      var tx = (i * 83) % W, ty = 356 + (i * 61) % 192;
      DT.ln(g, tx, ty, tx - 4, ty - 11, 2.4, 'rgba(96,140,66,0.75)');
      DT.ln(g, tx + 3, ty, tx + 4, ty - 13, 2.4, 'rgba(110,156,74,0.75)');
      DT.ln(g, tx + 6, ty, tx + 11, ty - 9, 2.2, 'rgba(86,128,58,0.7)');
    }
    for (i = 0; i < 30; i++)
      DT.ell(g, (i * 113) % W, 368 + (i * 47) % 180, 5 + (i % 3) * 2.4, 2.8,
        'rgba(196,164,124,0.5)');
    /* curved plough furrows sweeping across the soil, lit crests */
    for (i = 0; i < 6; i++) {
      var fy = 372 + i * 34;
      g.strokeStyle = 'rgba(66,40,20,0.5)'; g.lineWidth = 5;
      g.beginPath(); g.moveTo(-10, fy + 18);
      g.quadraticCurveTo(W * 0.42, fy - 22, W + 10, fy + 8); g.stroke();
      g.strokeStyle = 'rgba(255,214,150,0.28)'; g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(-10, fy + 13);
      g.quadraticCurveTo(W * 0.42, fy - 27, W + 10, fy + 3); g.stroke();
    }
    g.fillStyle = DT.grad(g, 452, H, [[0, 'rgba(70,44,20,0)'], [1, 'rgba(52,32,14,0.5)']]);
    g.fillRect(0, 452, W, 108);
    DT.vignette(g, W, H, 0.22);
  }
  else if (id === 'rainforest') {
    g.fillStyle = DT.grad(g, 0, H, [[0, '#12573a'], [0.5, '#1a7350'], [1, '#0a3a28']]);
    g.fillRect(0, 0, W, H);
    for (i = 0; i < 9; i++) { /* canopy silhouettes, two depths */
      DT.ell(g, 20 + i * 72, 26 + (i % 3) * 22, 58, 34, i % 2 ? '#0e4d33' : '#176845');
      DT.ell(g, 52 + i * 72, 92 + (i % 2) * 30, 46, 27, i % 2 ? '#1f7d52' : '#155c3e');
    }
    for (i = 0; i < 7; i++) { /* light shafts */
      g.fillStyle = 'rgba(220,255,190,0.08)';
      g.beginPath(); g.moveTo(40 + i * 84, 0); g.lineTo(98 + i * 84, 0);
      g.lineTo(62 + i * 84, H); g.lineTo(i * 84, H); g.fill();
    }
    /* waterfall right, with a misty pool */
    DT.rr(g, 448, 118, 76, 344, 30, DT.grad(g, 118, 462,
      [[0, 'rgba(200,244,252,0.97)'], [1, 'rgba(110,200,230,0.88)']]));
    g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 3.4;
    for (i = 0; i < 5; i++) {
      g.beginPath(); g.moveTo(462 + i * 14, 140);
      g.quadraticCurveTo(456 + i * 14, 300, 464 + i * 14, 446); g.stroke();
    }
    DT.ell(g, 486, 480, 92, 25, 'rgba(140,220,240,0.82)');
    DT.ell(g, 486, 475, 62, 16, 'rgba(215,248,255,0.9)');
    DT.ell(g, 486, 458, 52, 13, 'rgba(250,255,255,0.5)');
    /* hero branch the toucan sits on */
    g.beginPath(); g.moveTo(-10, 352);
    g.quadraticCurveTo(180, 322, 360, 348);
    g.lineWidth = 17; g.strokeStyle = '#5a3a20'; g.lineCap = 'round'; g.stroke();
    g.beginPath(); g.moveTo(-10, 346);
    g.quadraticCurveTo(180, 317, 360, 343);
    g.lineWidth = 6; g.strokeStyle = '#7a4e2c'; g.stroke();
    DT.ln(g, 96, 340, 62, 300, 8, '#5a3a20');
    DT.ln(g, 300, 344, 338, 306, 7, '#5a3a20');
    /* rope bridge behind, lower */
    g.strokeStyle = '#8a5f36'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(0, 404); g.quadraticCurveTo(220, 462, 452, 414); g.stroke();
    g.beginPath(); g.moveTo(0, 440); g.quadraticCurveTo(220, 496, 452, 450); g.stroke();
    for (i = 0; i <= 10; i++) {
      var bx = i * 45, by = 404 + Math.sin(i / 10 * Math.PI) * 34 + i * 1;
      DT.ln(g, bx, by, bx, by + 36, 3, '#6e4726');
      DT.rr(g, bx - 17, by + 34, 36, 7, 3, '#a8743f');
    }
    g.fillStyle = DT.grad(g, 462, H, [[0, 'rgba(6,40,26,0)'], [1, 'rgba(4,30,20,0.85)']]);
    g.fillRect(0, 462, W, 98);
    DT.vignette(g, W, H, 0.3);
  } else if (id === 'oasis') {
    /* big crescent moon + halo, a milky-way band, three textured
       dune layers, palm shadows, and a pool reflecting the moon */
    g.fillStyle = DT.grad(g, 0, H, [[0, '#16224a'], [0.4, '#4a3a66'],
      [0.64, '#b06a58'], [1, '#e0aa6a']]);
    g.fillRect(0, 0, W, H);
    g.save(); /* milky way: a soft diagonal band of tiny stars */
    g.translate(250, 120); g.rotate(-0.42);
    var mw = g.createLinearGradient(0, -52, 0, 52);
    mw.addColorStop(0, 'rgba(220,230,255,0)');
    mw.addColorStop(0.5, 'rgba(220,230,255,0.20)');
    mw.addColorStop(1, 'rgba(220,230,255,0)');
    g.fillStyle = mw; g.fillRect(-360, -52, 720, 104);
    for (i = 0; i < 90; i++) {
      var sx = -350 + (i * 137) % 700;
      var sy = Math.sin(i * 12.9898) * 38;
      DT.circ(g, sx, sy, 0.9 + (i % 3) * 0.55,
        'rgba(255,250,235,' + (0.35 + (i % 4) * 0.15) + ')');
    }
    g.restore();
    for (i = 0; i < 46; i++) /* field stars */
      DT.circ(g, (i * 173) % W, (i * 97) % 240, 0.9 + (i % 3) * 0.6,
        'rgba(255,246,220,' + (0.4 + (i % 5) * 0.12) + ')');
    var moonX = 482, moonY = 96;
    var halo2 = g.createRadialGradient(moonX, moonY, 20, moonX, moonY, 150);
    halo2.addColorStop(0, 'rgba(255,240,200,0.5)');
    halo2.addColorStop(1, 'rgba(255,240,200,0)');
    g.fillStyle = halo2; g.beginPath(); g.arc(moonX, moonY, 150, 0, 6.2832); g.fill();
    /* a clean crescent cut from two arcs — no dark disc pasted
       over the sky, so the horns stay sharp against the stars */
    g.beginPath();
    g.arc(moonX, moonY, 52, Math.PI * 0.32, Math.PI * 1.68, false);
    g.arc(moonX - 26, moonY - 4, 44, Math.PI * 1.62, Math.PI * 0.38, true);
    g.closePath();
    var moonG = g.createRadialGradient(moonX + 18, moonY - 14, 6, moonX, moonY, 56);
    moonG.addColorStop(0, '#fff8e2'); moonG.addColorStop(1, '#eed9a8');
    g.fillStyle = moonG; g.fill();
    g.beginPath();
    g.arc(moonX, moonY, 52, Math.PI * 0.32, Math.PI * 1.68, false);
    g.lineWidth = 2.4; g.strokeStyle = 'rgba(255,244,205,0.85)'; g.stroke();
    DT.circ(g, moonX + 26, moonY + 22, 5.4, 'rgba(214,192,150,0.5)');
    DT.circ(g, moonX + 34, moonY - 18, 4, 'rgba(214,192,150,0.45)');
    var dune = function (y, col, amp, tex) {
      g.fillStyle = col; g.beginPath(); g.moveTo(0, y);
      g.quadraticCurveTo(150, y - amp, 320, y - amp * 0.3);
      g.quadraticCurveTo(470, y + amp * 0.5, W, y - amp * 0.4);
      g.lineTo(W, H); g.lineTo(0, H); g.fill();
      g.strokeStyle = tex; g.lineWidth = 2.2; /* wind ripples */
      for (var r2 = 0; r2 < 5; r2++) {
        g.beginPath();
        g.moveTo(18 + r2 * 26, y + 26 + r2 * 17);
        g.quadraticCurveTo(220, y + 6 + r2 * 17, 430, y + 30 + r2 * 16);
        g.stroke();
      }
    };
    dune(292, '#b87a4c', 56, 'rgba(110,66,32,0.45)');
    dune(372, '#d99e5e', 46, 'rgba(140,88,42,0.42)');
    dune(462, '#eebd82', 36, 'rgba(160,108,54,0.4)');
    /* moonlit crest lines along each dune ridge */
    g.strokeStyle = 'rgba(255,238,196,0.5)'; g.lineWidth = 2.6;
    [[292, 56], [372, 46], [462, 36]].forEach(function (d2) {
      g.beginPath(); g.moveTo(0, d2[0]);
      g.quadraticCurveTo(150, d2[0] - d2[1], 320, d2[0] - d2[1] * 0.3);
      g.quadraticCurveTo(470, d2[0] + d2[1] * 0.5, W, d2[0] - d2[1] * 0.4);
      g.stroke();
    });
    /* long palm shadows raking across the front dune */
    g.save(); g.globalAlpha = 0.17; g.fillStyle = '#5a3418';
    g.beginPath(); g.moveTo(96, 392); g.lineTo(300, 472); g.lineTo(324, 488);
    g.lineTo(118, 408); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(516, 414); g.lineTo(362, 494); g.lineTo(344, 508);
    g.lineTo(500, 430); g.closePath(); g.fill();
    g.restore();
    /* oasis pool with the moon's reflection column and ripples */
    DT.ell(g, 272, 362, 132, 34, '#256f8c');
    DT.ell(g, 272, 356, 114, 27, '#35a4c4');
    DT.ell(g, 272, 352, 92, 20, '#4cc0dc');
    for (i = 0; i < 7; i++) /* the moon's glitter path on the water */
      DT.ell(g, 398 - i * 8, 338 + i * 6.2, 24 - i * 2.2, 3.1,
        'rgba(255,246,212,' + (0.9 - i * 0.11) + ')');
    DT.ell(g, 404, 336, 15, 4.4, 'rgba(255,252,230,0.95)');
    g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 2.4;
    for (i = 0; i < 3; i++) {
      g.beginPath();
      g.ellipse(232 + i * 34, 356 + i * 7, 30 - i * 6, 7 - i, 0, 0.3, 2.7);
      g.stroke();
    }
    DT.ell(g, 212, 344, 46, 9, 'rgba(225,250,255,0.7)');
    /* patterned carpet in the foreground camp */
    DT.rr(g, 188, 516, 220, 38, 6, '#a83a4e');
    DT.rr(g, 198, 523, 200, 24, 4, '#c2552e');
    for (i = 0; i < 6; i++) {
      g.save(); g.translate(220 + i * 32, 535); g.rotate(0.785);
      DT.rr(g, -5, -5, 10, 10, 2, '#f2d492'); g.restore();
    }
    DT.vignette(g, W, H, 0.26);
  }
  else if (id === 'bookshop') {
    /* one tall, warm bookshop in the middle; smaller neighbours,
       snow street with lamplight pools and footprints */
    g.fillStyle = DT.grad(g, 0, H, [[0, '#1d2f52'], [0.5, '#314e7c'], [1, '#5a76a3']]);
    g.fillRect(0, 0, W, H);
    DT.circ(g, 64, 56, 24, '#f7ead2');
    DT.circ(g, 54, 48, 20, '#24365c');
    var side = [[8, '#5d4450'], [452, '#46586e']];
    for (i = 0; i < 2; i++) {
      g.fillStyle = side[i][1]; g.fillRect(side[i][0], 92, 136, 334);
      DT.tri(g, side[i][0] - 6, 96, side[i][0] + 68, 46, side[i][0] + 142, 96, '#263650');
      DT.ell(g, side[i][0] + 68, 62, 32, 7, '#fdf6ea');
      g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(side[i][0], 92, 136, 8);
    }
    /* the main shop: taller, warmer, striped awning, glowing sign band */
    g.fillStyle = DT.grad(g, 52, 426, [[0, '#8c4a3a'], [1, '#6d382a']]);
    g.fillRect(168, 52, 260, 374);
    for (i = 0; i < 15; i++) { /* brick courses */
      g.fillStyle = 'rgba(52,26,18,0.28)';
      g.fillRect(168, 70 + i * 24, 260, 2.2);
      for (j = 0; j < 6; j++)
        g.fillRect(186 + j * 44 + (i % 2) * 22, 52 + i * 24, 2.2, 20);
    }
    g.fillStyle = 'rgba(255,225,190,0.14)';
    g.fillRect(168, 52, 10, 374); g.fillRect(418, 52, 10, 374);
    DT.tri(g, 156, 56, 298, -6, 440, 56, '#31435c');
    DT.ell(g, 298, 24, 44, 8, '#fdf6ea');
    g.fillStyle = 'rgba(255,235,200,0.16)'; g.fillRect(168, 52, 260, 9);
    /* string of warm bulbs across the facade */
    g.strokeStyle = 'rgba(30,20,14,0.7)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(176, 176);
    g.quadraticCurveTo(298, 204, 420, 176); g.stroke();
    for (i = 0; i <= 10; i++) {
      var lx = 182 + i * 23.2, ly = 178 + Math.sin(i / 10 * Math.PI) * 13;
      DT.circ(g, lx, ly + 5, 4.2, i % 2 ? '#ffd977' : '#ffb52e');
      DT.circ(g, lx - 1.2, ly + 3.4, 1.4, '#fff6d8');
    }
    DT.rr(g, 188, 132, 220, 34, 8, '#3a2415');
    DT.rr(g, 194, 138, 208, 22, 6, '#ffd977');
    for (i = 0; i < 9; i++) DT.circ(g, 212 + i * 22, 149, 3.2, '#8c4a2a');
    for (i = 0; i < 12; i++) { /* striped awning over the shopfront */
      g.fillStyle = i % 2 ? '#f7ead2' : '#c23b4e';
      g.beginPath();
      g.moveTo(184 + i * 19, 302); g.lineTo(203 + i * 19, 302);
      g.lineTo(207 + i * 19, 326); g.lineTo(180 + i * 19, 326);
      g.fill();
    }
    g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(180, 300, 236, 4);
    var shopGlow = g.createRadialGradient(298, 330, 30, 298, 330, 250);
    shopGlow.addColorStop(0, 'rgba(255,205,110,0.30)');
    shopGlow.addColorStop(1, 'rgba(255,205,110,0)');
    g.fillStyle = shopGlow; g.beginPath(); g.arc(298, 330, 250, 0, 6.2832); g.fill();
    /* snow street */
    g.fillStyle = DT.grad(g, 426, H, [[0, '#eef3fa'], [1, '#bccfe6']]);
    g.fillRect(0, 426, W, 134);
    g.fillStyle = 'rgba(255,205,110,0.24)';
    g.beginPath(); g.ellipse(120, 486, 110, 30, 0, 0, 6.2832); g.fill();
    g.beginPath(); g.ellipse(298, 478, 190, 38, 0, 0, 6.2832); g.fill();
    g.beginPath(); g.ellipse(530, 492, 84, 24, 0, 0, 6.2832); g.fill();
    for (i = 0; i < 14; i++)
      DT.ell(g, 56 + i * 37, 502 + (i % 2) * 19, 6.6, 3.5, 'rgba(120,145,180,0.55)', 0.4);
    DT.vignette(g, W, H, 0.24);
  } else { /* station */
    /* sunset sky, canopy, and a big detailed locomotive: boiler,
       dome, cab, cowcatcher, spoked wheels on the rails, carriage
       behind, platform with benches in front */
    g.fillStyle = DT.grad(g, 0, H, [[0, '#5a4a7c'], [0.34, '#c96a5e'],
      [0.58, '#eda06e'], [1, '#96604a']]);
    for (i = 0; i < 5; i++) { /* dusk cloud bands, lit from below */
      var cy2 = 26 + i * 24;
      DT.ell(g, 90 + i * 118, cy2, 74, 10, 'rgba(70,52,92,0.55)');
      DT.ell(g, 90 + i * 118, cy2 + 7, 64, 6, 'rgba(255,190,130,0.5)');
    }
    g.fillRect(0, 0, W, H);
    var sg2 = g.createRadialGradient(86, 72, 6, 86, 72, 120);
    sg2.addColorStop(0, 'rgba(255,244,200,0.95)');
    sg2.addColorStop(1, 'rgba(255,210,140,0)');
    g.fillStyle = sg2; g.beginPath(); g.arc(86, 72, 120, 0, 6.2832); g.fill();
    DT.circ(g, 86, 72, 32, '#fff0be');
    for (i = 0; i < 4; i++) { /* distant rooftops */
      g.fillStyle = 'rgba(122,74,58,0.55)';
      g.fillRect(330 + i * 68, 120 - (i % 2) * 18, 60, 60);
      DT.tri(g, 326 + i * 68, 122 - (i % 2) * 18, 360 + i * 68, 92 - (i % 2) * 18,
        394 + i * 68, 122 - (i % 2) * 18, 'rgba(96,56,44,0.6)');
    }
    /* water tower, back right, smaller than the train now */
    DT.ln(g, 540, 196, 528, 138, 5, '#5a3d22'); DT.ln(g, 578, 196, 590, 138, 5, '#5a3d22');
    DT.rr(g, 520, 96, 78, 46, 8, '#8a5f36');
    DT.rr(g, 520, 96, 78, 10, 5, '#a8743f');
    DT.tri(g, 514, 98, 559, 66, 604, 98, '#5a3d22');
    /* canopy with scalloped valance; the station clock hangs from it */
    g.fillStyle = '#31435c'; g.fillRect(0, 128, W, 17);
    g.fillStyle = 'rgba(255,235,200,0.22)'; g.fillRect(0, 128, W, 4);
    for (i = 0; i < 12; i++) {
      g.fillStyle = i % 2 ? '#3d5474' : '#31435c';
      g.beginPath(); g.moveTo(i * 50, 145); g.lineTo(i * 50 + 50, 145);
      g.lineTo(i * 50 + 25, 166); g.fill();
    }
    DT.ln(g, 298, 128, 298, 52, 5, '#26303a');
    /* carriage, right */
    DT.ell(g, 446, 366, 150, 13, 'rgba(50,26,12,0.35)');
    DT.rr(g, 322, 222, 262, 96, 14, '#7a3b2e');
    DT.rr(g, 322, 222, 262, 24, 10, '#8c4a38');
    DT.rr(g, 322, 292, 262, 10, 4, '#5e2c20');
    DT.rr(g, 314, 208, 278, 18, 9, '#4a3421');
    /* locomotive hero, left and centre */
    DT.ell(g, 152, 370, 152, 14, 'rgba(50,26,12,0.4)');
    DT.rr(g, 30, 238, 196, 66, 30, '#2e4a3e');            /* boiler */
    DT.rr(g, 30, 238, 196, 20, 10, '#3d6352');
    DT.circ(g, 44, 271, 30, '#26303a');                    /* smokebox door */
    DT.circ(g, 44, 271, 21, '#31435c');
    DT.circ(g, 44, 271, 5.4, '#c9973f');
    for (i = 0; i < 4; i++)                               /* boiler bands */
      DT.rr(g, 84 + i * 38, 240, 6, 62, 3, '#c9973f');
    DT.ell(g, 128, 234, 21, 14, '#c9973f');                /* steam dome */
    DT.ell(g, 168, 236, 14, 10, '#8c6428');                /* sand dome */
    DT.rr(g, 58, 186, 30, 56, 7, '#26303a');               /* chimney */
    DT.rr(g, 48, 172, 50, 18, 7, '#1d242c');
    DT.circ(g, 30, 226, 13, '#ffd977');                    /* headlamp */
    g.beginPath(); g.arc(30, 226, 13, 0, 6.2832);
    g.lineWidth = 3.4; g.strokeStyle = '#26303a'; g.stroke();
    var beam = g.createLinearGradient(18, 226, -60, 250);
    beam.addColorStop(0, 'rgba(255,224,150,0.5)');
    beam.addColorStop(1, 'rgba(255,224,150,0)');
    g.fillStyle = beam;
    g.beginPath(); g.moveTo(20, 216); g.lineTo(-40, 196); g.lineTo(-40, 262);
    g.lineTo(20, 238); g.closePath(); g.fill();
    DT.rr(g, 218, 178, 76, 140, 9, '#26303a');             /* cab */
    DT.rr(g, 210, 164, 92, 18, 8, '#1d242c');
    DT.rr(g, 232, 194, 46, 48, 6, '#ffd977');
    DT.ln(g, 255, 194, 255, 242, 4, '#26303a');
    DT.rr(g, 218, 262, 76, 56, 6, '#31435c');
    DT.circ(g, 256, 288, 13, '#c9973f');                   /* cab emblem */
    DT.circ(g, 256, 288, 7, '#8c2e2e');
    DT.tri(g, 8, 352, 58, 306, 58, 352, '#8c2e2e');        /* cowcatcher */
    for (i = 0; i < 4; i++)
      DT.ln(g, 16 + i * 11, 350, 52, 314 + i * 9, 3.4, '#6d2222');
    DT.rr(g, 24, 300, 282, 14, 5, '#8c2e2e');              /* running board */
    DT.ln(g, 92, 334, 178, 334, 6, '#9aa7b4');             /* coupling rod */
    /* rails and sleepers */
    g.fillStyle = '#4a3421'; g.fillRect(0, 360, W, 12);
    g.fillStyle = '#c7d2dc'; g.fillRect(0, 363, W, 4);
    for (i = 0; i < 16; i++) { g.fillStyle = '#5a3d22'; g.fillRect(8 + i * 38, 368, 22, 8); }
    /* platform */
    g.fillStyle = DT.grad(g, 376, H, [[0, '#c09a72'], [1, '#86644a']]);
    g.fillRect(0, 376, W, 184);
    g.fillStyle = 'rgba(255,240,210,0.35)'; g.fillRect(0, 376, W, 5);
    for (i = 0; i < 8; i++) { g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, 402 + i * 21, W, 2); }
    for (i = 0; i < 7; i++) { g.fillStyle = 'rgba(0,0,0,0.10)'; g.fillRect(30 + i * 86, 376, 2.4, 184); }
    /* bench silhouettes on the platform */
    DT.rr(g, 96, 428, 104, 9, 4, '#5a3d22');
    DT.rr(g, 96, 408, 104, 8, 4, '#6e4726');
    DT.ln(g, 106, 437, 106, 458, 6, '#33200f'); DT.ln(g, 190, 437, 190, 458, 6, '#33200f');
    DT.rr(g, 396, 428, 104, 9, 4, '#5a3d22');
    DT.rr(g, 396, 408, 104, 8, 4, '#6e4726');
    DT.ln(g, 406, 437, 406, 458, 6, '#33200f'); DT.ln(g, 490, 437, 490, 458, 6, '#33200f');
    DT.vignette(g, W, H, 0.2);
    void t;
  }
};

/* v4 FOREGROUND LAYER — the third depth plane. Dark cropped
   silhouettes at the frame edges, identical on both panels, drawn
   AFTER the objects so every shot reads foreground / hero /
   background in two seconds instead of one flat plane. */
DT.paintForeground = function (g, id, t) {
  var W = DT.PANEL_W, H = DT.PANEL_H, i;
  g.save();
  if (id === 'atelier') {
    /* giant gear silhouettes cropped by both bottom corners */
    var gearSil = function (x, y, r, col) {
      g.save(); g.translate(x, y); g.rotate(t * 0.05);
      for (i = 0; i < 10; i++) {
        g.save(); g.rotate(i * Math.PI / 5);
        DT.rr(g, -r * 0.13, -r * 1.18, r * 0.26, r * 0.34, 4, col);
        g.restore();
      }
      DT.circ(g, 0, 0, r, col);
      DT.circ(g, 0, 0, r * 0.42, 'rgba(10,30,32,0.92)');
      g.restore();
    };
    gearSil(-26, H + 18, 86, 'rgba(16,34,36,0.88)');
    gearSil(W + 30, H + 26, 104, 'rgba(12,28,30,0.9)');
    /* hanging chains with a counterweight, top corners */
    for (i = 0; i < 9; i++) {
      DT.circ(g, 34, 8 + i * 17, 5.4, 'rgba(20,40,42,0.85)');
      DT.circ(g, W - 34, 8 + i * 17, 5.4, 'rgba(20,40,42,0.85)');
    }
    DT.ell(g, 34, 172, 13, 22, 'rgba(24,44,46,0.9)');
    DT.ell(g, W - 34, 172, 13, 22, 'rgba(24,44,46,0.9)');
  } else if (id === 'vineyard') {
    /* grape-leaf canopy cropped by the top corners + a barrel rim */
    var leafSil = function (x, y, r, col) {
      for (i = 0; i < 5; i++)
        DT.ell(g, x + Math.cos(i * 1.26) * r * 0.55, y + Math.sin(i * 1.26) * r * 0.4,
          r * 0.62, r * 0.34, col, i * 1.26);
      DT.circ(g, x, y, r * 0.4, col);
    };
    leafSil(-8, -14, 86, 'rgba(38,74,34,0.88)');
    leafSil(W + 10, -20, 98, 'rgba(32,66,30,0.9)');
    DT.ell(g, -34, H + 44, 118, 62, 'rgba(74,44,22,0.92)');
    DT.ell(g, W + 40, H + 52, 128, 66, 'rgba(66,38,20,0.94)');
    DT.ell(g, -34, H + 20, 96, 34, 'rgba(122,78,44,0.85)');
    DT.ell(g, W + 40, H + 28, 104, 36, 'rgba(112,70,40,0.85)');
  } else if (id === 'oasis') {
    /* palm fronds sweeping in from both top corners */
    var frond = function (x, y, dir) {
      for (i = 0; i < 6; i++) {
        g.save(); g.translate(x, y); g.rotate(dir * (0.25 + i * 0.24));
        DT.ell(g, dir * 86, 0, 92, 13 - i, 'rgba(18,58,44,0.88)');
        g.restore();
      }
    };
    frond(-16, -10, 1); frond(W + 16, -10, -1);
    /* near dune lip across the bottom, darkest plane */
    g.fillStyle = 'rgba(96,56,28,0.9)';
    g.beginPath(); g.moveTo(0, H);
    g.quadraticCurveTo(W * 0.3, H - 58, W * 0.62, H - 30);
    g.quadraticCurveTo(W * 0.85, H - 12, W, H - 34);
    g.lineTo(W, H); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,226,170,0.5)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(0, H - 6);
    g.quadraticCurveTo(W * 0.3, H - 58, W * 0.62, H - 30);
    g.quadraticCurveTo(W * 0.85, H - 12, W, H - 34); g.stroke();
  } else if (id === 'station') {
    /* canopy pillars cropped by both edges + hanging lamps */
    g.fillStyle = 'rgba(26,34,46,0.92)';
    g.fillRect(-6, 120, 30, H - 120); g.fillRect(W - 24, 120, 30, H - 120);
    g.fillStyle = 'rgba(255,220,160,0.16)';
    g.fillRect(20, 120, 4, H - 120); g.fillRect(W - 28, 120, 4, H - 120);
    for (i = 0; i < 2; i++) {
      var lx2 = i ? W - 62 : 62;
      DT.ln(g, lx2, 128, lx2, 176, 3.4, 'rgba(26,34,46,0.9)');
      var lg = g.createRadialGradient(lx2, 196, 4, lx2, 196, 64);
      lg.addColorStop(0, 'rgba(255,224,150,0.75)');
      lg.addColorStop(1, 'rgba(255,224,150,0)');
      g.fillStyle = lg; g.beginPath(); g.arc(lx2, 196, 64, 0, 6.2832); g.fill();
      DT.tri(g, lx2 - 20, 190, lx2 + 20, 190, lx2, 172, '#26303a');
      DT.circ(g, lx2, 198, 10, '#ffd977');
    }
    /* platform edge shadow at the very bottom */
    g.fillStyle = DT.grad(g, H - 46, H, [[0, 'rgba(40,22,10,0)'], [1, 'rgba(40,22,10,0.55)']]);
    g.fillRect(0, H - 46, W, 46);
  } else if (id === 'rainforest') {
    DT.ell(g, -30, -24, 130, 66, 'rgba(8,44,30,0.9)');
    DT.ell(g, W + 34, -28, 142, 72, 'rgba(8,44,30,0.92)');
    DT.ell(g, -44, H + 30, 124, 64, 'rgba(6,36,24,0.94)');
    DT.ell(g, W + 48, H + 36, 134, 68, 'rgba(6,36,24,0.94)');
  } else { /* bookshop */
    g.fillStyle = 'rgba(24,36,58,0.9)';
    g.fillRect(-6, 0, 26, H); g.fillRect(W - 20, 0, 26, H);
    DT.ell(g, -20, H + 26, 130, 58, 'rgba(220,232,248,0.95)');
    DT.ell(g, W + 24, H + 30, 140, 62, 'rgba(210,226,244,0.95)');
  }
  g.restore();
};

/* Variant overlay: each time-of-day variant repaints the plate
   with its own palette wash and drifting props — dawn dust motes,
   midday sparkles, dusk falling leaves, midnight fireflies and
   stars. Identical on both panels; only mutations differ. */
DT.drawVariantOverlay = function (g, variantIdx, t) {
  var W = DT.PANEL_W, H = DT.PANEL_H, i;
  var variant = DT.VARIANTS[variantIdx] || DT.VARIANTS[0];
  g.fillStyle = variant.tint;
  g.fillRect(0, 0, W, H);
  if (variant.prop === 'motes') {
    for (i = 0; i < 26; i++) {
      var mx = (i * 83) % W, my = (i * 61) % 380;
      DT.circ(g, mx + Math.sin(t * 0.8 + i * 2.1) * 4, my,
        1.4 + (i % 3) * 0.8, 'rgba(255,238,190,' + (0.3 + (i % 4) * 0.14) + ')');
    }
  } else if (variant.prop === 'sparkles') {
    for (i = 0; i < 20; i++) {
      var sx = (i * 97) % W, sy = 30 + (i * 73) % 330;
      var tw = 0.5 + Math.abs(Math.sin(t * 2.4 + i * 1.9)) * 0.5;
      DT.ln(g, sx - 5 * tw, sy, sx + 5 * tw, sy, 1.8, 'rgba(255,252,220,0.8)');
      DT.ln(g, sx, sy - 5 * tw, sx, sy + 5 * tw, 1.8, 'rgba(255,252,220,0.8)');
    }
  } else if (variant.prop === 'leaves') {
    for (i = 0; i < 22; i++) {
      var lx = (i * 79 + Math.sin(t * 0.9 + i) * 14 + W) % W;
      var ly = (i * 67 + t * 14) % 460;
      DT.ell(g, lx, ly, 6.4, 3.4,
        ['#e8873a', '#c2552e', '#e8b84a'][i % 3], t * 1.2 + i);
    }
  } else { /* fireflies + stars for midnight */
    for (i = 0; i < 40; i++)
      DT.circ(g, (i * 149) % W, (i * 83) % 250, 0.9 + (i % 3) * 0.6,
        'rgba(255,250,230,' + (0.4 + (i % 5) * 0.12) + ')');
    for (i = 0; i < 18; i++) {
      var fx = (i * 89) % W, fy = 300 + (i * 53) % 220;
      var glow = 0.35 + Math.abs(Math.sin(t * 1.8 + i * 2.4)) * 0.6;
      var fg = g.createRadialGradient(fx, fy, 1, fx, fy, 13);
      fg.addColorStop(0, 'rgba(255,240,160,' + glow + ')');
      fg.addColorStop(1, 'rgba(255,240,160,0)');
      g.fillStyle = fg;
      g.beginPath(); g.arc(fx, fy, 13, 0, 6.2832); g.fill();
      DT.circ(g, fx, fy, 2, 'rgba(255,248,190,' + glow + ')');
    }
  }
};
