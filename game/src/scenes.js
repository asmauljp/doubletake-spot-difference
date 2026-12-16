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
    /* COVER: one giant regulator clock centre-stage, twelve smaller
       clocks in three sizes orbiting it — no wallpaper grid. A shelf
       of parts below, then a real workbench with a sleeping cat. */
    var clocks = [
      ['clockSq', 84, 96, 0.98, '#2e6d7a', 1.2, 'detail'],
      ['clock', 188, 70, 0.76, '#7a3b4f', 3.1, 'color'],
      ['clockSq', 408, 70, 0.88, '#3f6d8c', 5.4, 'detail'],
      ['clock', 514, 96, 1.02, '#8c4a2a', 2.2, 'color'],
      ['clock', 64, 216, 1.14, '#6d3a5e', 4.0, 'detail'],
      ['clockSq', 152, 198, 0.72, '#4a7a4f', 0.7, 'color'],
      ['clockSq', 446, 198, 0.72, '#b07a2a', 6.1, 'detail'],
      ['clock', 532, 216, 0.92, '#2e7d74', 1.8, 'color'],
      ['clock', 92, 318, 0.86, '#b07a2a', 2.9, 'detail'],
      ['clockSq', 198, 314, 0.94, '#3f6d8c', 4.6, 'color'],
      ['clock', 400, 318, 0.8, '#4a7a4f', 0.4, 'detail'],
      ['clockSq', 506, 314, 1.08, '#7a3b4f', 5.9, 'color']
    ];
    for (i = 0; i < clocks.length; i++) {
      var ck = clocks[i];
      list.push(M(O(ck[0], ck[1], ck[2], ck[3], ck[4], '#ffb52e', ck[5], true), ck[6]));
    }
    list.push(M(O('gear', 150, 276, 0.84, '#c9973f', '#5a3d22', 1, true), 'detail'));
    list.push(M(O('gear', 450, 276, 0.72, '#9aa7b4', '#5a3d22', 2, true), 'detail'));
    list.push(O('gear', 34, 140, 0.52, '#b06a3a', '#5a3d22', 3, false));
    list.push(O('gear', 564, 140, 0.52, '#c9973f', '#5a3d22', 4, false));
    /* wall trinkets filling the gaps between clocks */
    list.push(M(O('key', 118, 148, 0.86, '#c9973f', '#8c5a2a', 21, true), 'hide'));
    list.push(M(O('frame', 482, 146, 0.8, '#7a3b4f', '#f2d492', 22, true), 'detail'));
    list.push(O('gear', 238, 118, 0.46, '#9aa7b4', '#5a3d22', 23, false));
    list.push(O('gear', 360, 118, 0.46, '#b06a3a', '#5a3d22', 24, false));
    list.push(M(O('bell', 84, 272, 0.84, '#c9973f', '#8c5a2a', 25, true), 'hide'));
    list.push(M(O('tool', 516, 272, 0.84, '#9aa7b4', '#5a3d22', 26, true), 'hide'));
    list.push(M(O('lamp', 152, 38, 0.92, '#2e6d6a', '#ffd977', 1, true), 'detail'));
    list.push(M(O('lamp', 446, 38, 0.92, '#8c3b2e', '#ffd977', 2, true), 'detail'));
    /* the hero, drawn over the wall layer */
    list.push(M(O('heroClock', 298, 178, 1.02, '#5a3620', '#d9a84e', 2.6, true), 'detail'));
    /* shelf of parts (shelf plank painted at y=400 in the backdrop) */
    list.push(M(O('books', 54, 376, 0.92, '#7a3b4f', '#3f6d8c', 1, true), 'detail'));
    list.push(M(O('bottle', 118, 372, 0.95, '#3f7d6a', '#e8c84a', 2, true), 'color'));
    list.push(M(O('candle', 166, 374, 0.98, '#f2e3c8', '#ffb52e', 3, true), 'detail'));
    list.push(M(O('jar', 222, 374, 0.9, '#3f6d8c', '#f2d492', 4, true), 'detail'));
    list.push(O('hourglass', 270, 372, 0.92, '#8c5a2a', '#e8c84a', 5, false));
    list.push(M(O('key', 318, 380, 0.92, '#c9973f', '#8c5a2a', 6, true), 'hide'));
    list.push(M(O('bell', 364, 376, 0.95, '#c9973f', '#8c5a2a', 7, true), 'hide'));
    list.push(M(O('tool', 410, 376, 0.92, '#9aa7b4', '#5a3d22', 8, true), 'hide'));
    list.push(M(O('cup', 458, 378, 0.95, '#c23b4e', '#f7ead2', 9, true), 'detail'));
    list.push(M(O('plant', 532, 370, 0.98, '#b0552e', '#57a85e', 10, true), 'detail'));
    /* workbench foreground: big sleeping cat, leaning gear, desk lamp */
    list.push(M(O('books', 58, 486, 1.08, '#3f6d8c', '#e8c84a', 11, true), 'detail'));
    list.push(M(O('sleepCat', 172, 474, 1.28, '#e8873a', '#f7ead2', 1, true), 'detail'));
    list.push(M(O('candle', 268, 482, 1.05, '#f2e3c8', '#ffb52e', 12, true), 'detail'));
    list.push(M(O('cup', 306, 496, 1.02, '#2e7d74', '#f7ead2', 13, true), 'color'));
    list.push(O('hourglass', 344, 486, 1.0, '#8c5a2a', '#e8c84a', 14, false));
    list.push(M(O('gear', 404, 480, 1.16, '#c9973f', '#5a3d22', 5, true), 'detail'));
    list.push(M(O('key', 458, 504, 0.98, '#c9973f', '#8c5a2a', 15, true), 'hide'));
    list.push(M(O('jar', 470, 474, 0.92, '#7a3b6a', '#f2d492', 16, true), 'color'));
    list.push(M(O('deskLamp', 522, 452, 1.18, '#2e6d6a', '#ffd977', 1, true), 'detail'));
    list.push(M(O('frame', 36, 430, 0.82, '#4a7a4f', '#bfe0e8', 1, true), 'detail'));
    list.push(M(O('bottle', 562, 500, 0.92, '#3f7d6a', '#e8c84a', 17, true), 'color'));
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
    for (i = 0; i < 16; i++)
      list.push(O('star', 28 + rng() * 540, 22 + rng() * 140, 0.46 + rng() * 0.4,
        '#ffe98a', '#ffb52e', i, false));
    list.push(M(O('camel', 506, 292, 0.78, '#b07a44', '#3f6d8c', 4, true), 'detail'));
    list.push(M(O('palm', 82, 306, 1.5, '#2f8c57', '#43a866', 1, true), 'detail'));
    list.push(M(O('palm', 520, 330, 1.28, '#2f8c57', '#43a866', 2, true), 'detail'));
    list.push(M(O('tent', 140, 398, 1.68, '#c2552e', '#f2d492', 1, true), 'detail'));
    list.push(M(O('tent', 476, 376, 1.02, '#3f6d8c', '#f7ead2', 2, true), 'color'));
    list.push(M(O('camel', 348, 414, 1.95, '#c98d4b', '#c23b4e', 1, true), 'detail'));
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
    /* plank wall with trim rails, round window light, two shelves,
       and a workbench with a real top surface and drawer front */
    g.fillStyle = DT.grad(g, 0, H, [[0, '#54341e'], [0.55, '#684226'], [1, '#40260f']]);
    g.fillRect(0, 0, W, H);
    for (i = 0; i < 9; i++) {
      g.fillStyle = i % 2 ? 'rgba(255,205,140,0.055)' : 'rgba(0,0,0,0.11)';
      g.fillRect(i * 67, 0, 67, 448);
      g.fillStyle = 'rgba(24,12,4,0.55)'; g.fillRect(i * 67, 0, 2.4, 448);
      g.fillStyle = 'rgba(255,220,170,0.10)'; g.fillRect(i * 67 + 2.4, 0, 1.6, 448);
      for (j = 0; j < 4; j++) /* plank knots */
        DT.ell(g, i * 67 + 18 + ((i * 29 + j * 41) % 34), 60 + j * 104 + (i % 3) * 17,
          3.4, 5, 'rgba(30,16,6,0.35)');
    }
    /* round window, top right, throwing a soft diagonal of daylight */
    var winGlow = g.createRadialGradient(528, 66, 8, 528, 66, 150);
    winGlow.addColorStop(0, 'rgba(255,232,180,0.5)');
    winGlow.addColorStop(1, 'rgba(255,232,180,0)');
    g.fillStyle = winGlow; g.beginPath(); g.arc(528, 66, 150, 0, 6.2832); g.fill();
    g.save();
    g.beginPath(); g.moveTo(492, 30); g.lineTo(566, 96); g.lineTo(330, 448);
    g.lineTo(120, 448); g.closePath();
    var shaft = g.createLinearGradient(540, 40, 220, 448);
    shaft.addColorStop(0, 'rgba(255,228,170,0.20)');
    shaft.addColorStop(1, 'rgba(255,228,170,0.015)');
    g.fillStyle = shaft; g.fill();
    g.restore();
    DT.circ(g, 552, 48, 31, '#2e1a0e');
    DT.circ(g, 552, 48, 26.4, DT.grad(g, 22, 74, [[0, '#fff6dc'], [1, '#e8b46e']]));
    DT.ln(g, 526, 48, 578, 48, 3.6, '#2e1a0e');
    DT.ln(g, 552, 22, 552, 74, 3.6, '#2e1a0e');
    g.beginPath(); g.arc(552, 48, 28.8, 0, 6.2832);
    g.lineWidth = 2.6; g.strokeStyle = '#c9973f'; g.stroke();
    /* warm halo where the hero clock hangs */
    var heroGlow = g.createRadialGradient(298, 178, 40, 298, 178, 235);
    heroGlow.addColorStop(0, 'rgba(255,196,96,0.30)');
    heroGlow.addColorStop(1, 'rgba(255,196,96,0)');
    g.fillStyle = heroGlow; g.beginPath(); g.arc(298, 178, 235, 0, 6.2832); g.fill();
    /* trim rails + wainscot line */
    g.fillStyle = '#33200f'; g.fillRect(0, 0, W, 12);
    g.fillStyle = 'rgba(255,205,140,0.28)'; g.fillRect(0, 12, W, 2.4);
    g.fillStyle = '#3a2412'; g.fillRect(0, 404, W, 44);
    g.fillStyle = 'rgba(255,205,140,0.20)'; g.fillRect(0, 404, W, 2.4);
    for (i = 0; i < 6; i++) {
      g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 2.4;
      g.strokeRect(14 + i * 98, 412, 84, 28);
    }
    /* shelf the parts sit on, with brackets and a contact shadow */
    g.fillStyle = 'rgba(0,0,0,0.38)'; g.fillRect(0, 408, W, 12);
    g.fillStyle = '#7a4e2c'; g.fillRect(0, 396, W, 10);
    g.fillStyle = '#96683a'; g.fillRect(0, 396, W, 3.4);
    for (i = 0; i < 5; i++) DT.tri(g, 44 + i * 128, 406, 44 + i * 128, 428, 66 + i * 128, 406, '#33200f');
    /* workbench: perspective top, then drawer front */
    g.beginPath(); g.moveTo(0, 448); g.lineTo(W, 448); g.lineTo(W, 502); g.lineTo(0, 502);
    g.closePath();
    g.fillStyle = DT.grad(g, 448, 502, [[0, '#a8743f'], [0.4, '#96683a'], [1, '#7a4e2c']]);
    g.fill();
    for (i = 0; i < 5; i++) {
      g.strokeStyle = 'rgba(58,34,14,0.5)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, 460 + i * 10); g.lineTo(W, 460 + i * 10); g.stroke();
    }
    g.fillStyle = 'rgba(255,228,180,0.20)'; g.fillRect(0, 448, W, 4);
    g.fillStyle = '#5a3620'; g.fillRect(0, 502, W, 58);
    g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(0, 502, W, 5);
    for (i = 0; i < 4; i++) {
      DT.rr(g, 18 + i * 148, 514, 128, 36, 6, '#4a2c16');
      g.beginPath(); g.roundRect(18 + i * 148, 514, 128, 36, 6);
      g.lineWidth = 2; g.strokeStyle = 'rgba(255,205,140,0.25)'; g.stroke();
      DT.ell(g, 82 + i * 148, 532, 13, 4.4, '#c9973f');
    }
    DT.vignette(g, W, H, 0.34);
  } else if (id === 'vineyard') {
    /* dawn sky, big low sun with rays, layered clouds and hills,
       a stone hut twice the old size, converging vine rows */
    g.fillStyle = DT.grad(g, 0, H, [[0, '#ffe7bd'], [0.34, '#ffc98a'],
      [0.58, '#e89a5e'], [1, '#8c6238']]);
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
    DT.circ(g, sunX, sunY, 56, '#fff3c8');
    DT.circ(g, sunX, sunY, 49, '#ffedb8');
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
    DT.circ(g, moonX, moonY, 52, '#f9efd8');
    DT.circ(g, moonX - 14, moonY - 10, 8, 'rgba(214,192,150,0.6)');
    DT.circ(g, moonX + 16, moonY + 18, 6, 'rgba(214,192,150,0.55)');
    DT.circ(g, moonX - 22, moonY - 16, 44, '#232c56'); /* bite -> crescent */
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
    dune(292, '#c98a54', 56, 'rgba(140,90,44,0.35)');
    dune(372, '#e0aa68', 46, 'rgba(160,106,52,0.32)');
    dune(462, '#f0c488', 36, 'rgba(178,124,62,0.30)');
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
    for (i = 0; i < 6; i++)
      DT.ell(g, 392 - i * 7, 340 + i * 6.4, 20 - i * 1.8, 2.8,
        'rgba(255,244,205,' + (0.75 - i * 0.1) + ')');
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
    g.fillStyle = DT.grad(g, 0, H, [[0, '#f7cf96'], [0.42, '#eda06e'], [1, '#96604a']]);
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
