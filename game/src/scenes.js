'use strict';
/* Six original dioramas. Each scene = painted backdrop layers + a list of
   40+ small objects. The same list renders both panels; mutations are
   applied to the right-hand copy only (see world.js). */
function O(kind, x, y, s, c, c2, v, mut) {
  return { kind: kind, x: x, y: y, s: s || 1, c: c, c2: c2, v: v || 0, mut: !!mut, rot: 0, alt: false };
}
DT.grad = function (g, y0, y1, stops) {
  var gr = g.createLinearGradient(0, y0, 0, y1);
  for (var i = 0; i < stops.length; i++) gr.addColorStop(stops[i][0], stops[i][1]);
  return gr;
};

DT.sceneObjects = function (id) {
  var list = [], i, j, rng;
  if (id === 'atelier') {
    /* HERO COVER: a whole wall of clocks, gears between them, workbench below. */
    var faces = ['#8c4a2a', '#3f6d8c', '#7a3b4f', '#4a7a4f', '#b07a2a', '#5a4a8c'];
    for (j = 0; j < 3; j++) for (i = 0; i < 5; i++)
      list.push(O(i % 2 ? 'clockSq' : 'clock', 66 + i * 116, 78 + j * 112, 1.28,
        faces[(i + j * 2) % 6], '#ffb52e', i * 1.3 + j * 2.1, true));
    var gearSpots = [[124, 134], [356, 134], [240, 246], [472, 246], [124, 358], [472, 358]];
    for (i = 0; i < gearSpots.length; i++)
      list.push(O('gear', gearSpots[i][0], gearSpots[i][1], 0.92,
        ['#c9973f', '#9aa7b4', '#b06a3a'][i % 3], '#5a3d22', i, i % 2 === 0));
    list.push(O('lamp', 150, 40, 1, '#2e6d6a', '#ffd977', 1, true));
    list.push(O('lamp', 298, 34, 1.12, '#8c3b2e', '#ffd977', 2, false));
    list.push(O('lamp', 446, 40, 1, '#2e6d6a', '#ffd977', 3, true));
    /* workbench row */
    var bench = [['books', 52, '#7a3b4f', '#e8c84a'], ['bottle', 118, '#3f7d6a', '#e8c84a'],
      ['cup', 168, '#c23b4e', '#f7ead2'], ['hourglass', 214, '#8c5a2a', '#e8c84a'],
      ['key', 262, '#c9973f', '#8c5a2a'], ['tool', 308, '#9aa7b4', '#5a3d22'],
      ['candle', 352, '#f2e3c8', '#ffb52e'], ['bell', 398, '#c9973f', '#8c5a2a'],
      ['jar', 446, '#3f6d8c', '#f2d492'], ['cat', 512, '#e8873a', '#f7ead2'],
      ['plant', 562, '#b0552e', '#57a85e']];
    for (i = 0; i < bench.length; i++)
      list.push(O(bench[i][0], bench[i][1], 492, 1.05, bench[i][2], bench[i][3], i, true));
    list.push(O('frame', 36, 300, 0.9, '#4a7a4f', '#bfe0e8', 1, true));
    list.push(O('frame', 560, 196, 0.9, '#7a3b4f', '#f2d492', 2, true));
    list.push(O('key', 36, 420, 0.9, '#c9973f', '#8c5a2a', 4, true));
    list.push(O('tool', 560, 420, 0.9, '#9aa7b4', '#5a3d22', 5, true));
    list.push(O('candle', 92, 420, 0.9, '#f2e3c8', '#ffb52e', 6, true));
    list.push(O('bottle', 504, 420, 0.9, '#7a3b6a', '#e8c84a', 7, true));
  } else if (id === 'vineyard') {
    rng = DT.mulberry32(101);
    for (j = 0; j < 3; j++) for (i = 0; i < 6; i++)
      list.push(O('grape', 52 + i * 98 + (j % 2) * 22, 300 + j * 84, 0.95 + j * 0.16,
        ['#6a3d8c', '#7a4a9c', '#8c3b6a'][(i + j) % 3], '#57a85e', i + j, true));
    for (i = 0; i < 10; i++)
      list.push(O('leaf', 36 + i * 58, 238 + (i % 3) * 26, 0.9, i % 2 ? '#4d8c3f' : '#67a84e', '#3e7d3a', i, i % 3 === 0));
    list.push(O('barrel', 70, 486, 1.1, '#8a5a34', '#5a3d22', 1, true));
    list.push(O('barrel', 524, 492, 1.0, '#7a4e2c', '#5a3d22', 2, true));
    list.push(O('basket', 168, 500, 1.1, '#b07a3a', '#e8c84a', 1, true));
    list.push(O('basket', 428, 506, 1.0, '#a06a30', '#c23b4e', 2, true));
    list.push(O('bird', 120, 96, 1, '#3f7d8c', '#f7ead2', 1, true));
    list.push(O('bird', 452, 74, 0.9, '#c2552e', '#f2d492', 2, true));
    list.push(O('butterfly', 250, 150, 1, '#e86a92', '#7a4a9c', 1, true));
    list.push(O('butterfly', 392, 196, 0.9, '#ffb52e', '#c2552e', 2, true));
    for (i = 0; i < 8; i++)
      list.push(O('flower', 44 + i * 72, 528 - (i % 2) * 14, 0.85,
        ['#e84f5e', '#ffb52e', '#e86a92', '#f7ead2'][i % 4], '#fff3c4', i, i % 2 === 0));
    list.push(O('jar', 298, 496, 1, '#b0552e', '#f2d492', 3, true));
    list.push(O('stone', 226, 524, 1, '#9a8a76', '#7a6c5a', 1, false));
    list.push(O('stone', 368, 528, 0.85, '#8a7a66', '#6c5c4a', 2, false));
    list.push(O('sign', 548, 300, 0.95, '#7a4e2c', '#f7ead2', 1, true));
    list.push(O('cat', 330, 120, 0.85, '#8a7a66', '#f7ead2', 2, true));
    void rng;
  } else if (id === 'rainforest') {
    rng = DT.mulberry32(202);
    for (i = 0; i < 14; i++)
      list.push(O('leaf', 30 + (i % 7) * 88, 52 + Math.floor(i / 7) * 74, 1.25,
        i % 2 ? '#1f6d43' : '#2f8c57', '#175733', i, i % 4 === 0));
    for (i = 0; i < 8; i++)
      list.push(O('flower', 52 + i * 70, 196 + (i % 3) * 40, 0.95,
        ['#e86a92', '#ffb52e', '#b06ae8', '#ff7a59'][i % 4], '#fff3c4', i, true));
    list.push(O('toucan', 110, 268, 1.1, '#ffb52e', '#e84f5e', 1, true));
    list.push(O('toucan', 486, 300, 0.95, '#ff8a3a', '#3f7d8c', 2, true));
    list.push(O('frog', 196, 472, 1.05, '#57b84e', '#e9f2c8', 1, true));
    list.push(O('frog', 420, 500, 0.9, '#3fae8c', '#e9f2c8', 2, true));
    for (i = 0; i < 6; i++)
      list.push(O('mushroom', 56 + i * 96, 508 - (i % 2) * 22, 0.95,
        ['#c23b4e', '#e8873a', '#7a4a9c'][i % 3], '#fdf3d8', i, true));
    list.push(O('butterfly', 300, 250, 1.05, '#19d3c5', '#3f6d8c', 3, true));
    list.push(O('butterfly', 150, 360, 0.9, '#b06ae8', '#e86a92', 4, true));
    list.push(O('nest', 330, 150, 1, '#8a5f36', '#bfe0e8', 1, true));
    list.push(O('snake', 250, 392, 1, '#57b84e', '#e8c84a', 1, true));
    list.push(O('snail', 520, 452, 0.95, '#e8873a', '#c2552e', 1, true));
    list.push(O('bird', 440, 120, 0.9, '#e84f5e', '#f7ead2', 5, true));
    for (i = 0; i < 8; i++)
      list.push(O('star', 48 + rng() * 500, 300 + rng() * 180, 0.42, '#ffe98a', '#ffb52e', i, false));
  } else if (id === 'oasis') {
    rng = DT.mulberry32(303);
    for (i = 0; i < 16; i++)
      list.push(O('star', 30 + rng() * 536, 26 + rng() * 130, 0.5 + rng() * 0.4, '#ffe98a', '#ffb52e', i, false));
    list.push(O('palm', 84, 300, 1.25, '#2f8c57', '#43a866', 1, false));
    list.push(O('palm', 492, 318, 1.1, '#2f8c57', '#43a866', 2, false));
    list.push(O('tent', 150, 392, 1.15, '#c2552e', '#f2d492', 1, true));
    list.push(O('tent', 452, 404, 0.95, '#3f6d8c', '#f7ead2', 2, true));
    list.push(O('camel', 300, 428, 1.1, '#c98d4b', '#c23b4e', 1, true));
    list.push(O('fire', 238, 492, 1, '#e86a2e', '#ffb52e', 1, true));
    list.push(O('jar', 96, 486, 1.05, '#b0552e', '#f2d492', 1, true));
    list.push(O('jar', 512, 496, 0.95, '#3f6d8c', '#f7ead2', 2, true));
    list.push(O('basket', 168, 508, 1, '#b07a3a', '#e8c84a', 3, true));
    list.push(O('lantern', 330, 330, 1, '#8c5a2a', '#ffd977', 1, true));
    list.push(O('lantern', 70, 180, 0.9, '#5a3d22', '#ffd977', 2, true));
    list.push(O('flag', 540, 210, 1, '#e84f5e', '#f7ead2', 1, true));
    for (i = 0; i < 7; i++)
      list.push(O('shrub', 46 + i * 84, 536 - (i % 2) * 16, 0.9, '#8a9c4e', '#6c7d3a', i, i % 2 === 0));
    for (i = 0; i < 5; i++)
      list.push(O('stone', 70 + i * 116, 452 + (i % 2) * 34, 0.85, '#c9a878', '#a8885c', i, false));
    list.push(O('cat', 392, 502, 0.85, '#4a3a2e', '#f7ead2', 3, true));
    list.push(O('flower', 268, 368, 0.85, '#e86a92', '#fff3c4', 2, true));
  } else if (id === 'bookshop') {
    for (i = 0; i < 4; i++) {
      list.push(O('window', 78 + i * 148, 210, 1.1, '#5a3d22', '#ffd977', i, true));
      list.push(O('window', 78 + i * 148, 352, 1.1, '#4a3421', '#ffd977', i + 4, true));
    }
    list.push(O('lampPost', 34, 452, 1, '#26303a', '#ffd977', 1, true));
    list.push(O('lampPost', 562, 452, 1, '#26303a', '#ffd977', 2, true));
    list.push(O('snowman', 128, 482, 1.05, '#26303a', '#e84f5e', 1, true));
    list.push(O('pine', 250, 470, 1.1, '#2f6d4f', '#e84f5e', 1, true));
    list.push(O('pine', 470, 478, 0.95, '#357a57', '#ffb52e', 2, true));
    list.push(O('sled', 356, 502, 1.05, '#c23b4e', '#b07a3a', 1, true));
    list.push(O('cat', 196, 520, 0.85, '#3a3f4a', '#f7ead2', 1, true));
    list.push(O('wreath', 298, 96, 1.05, '#2f7d4f', '#e84f5e', 1, true));
    list.push(O('wreath', 74, 96, 0.9, '#357a57', '#ffb52e', 2, true));
    list.push(O('wreath', 522, 96, 0.9, '#2f7d4f', '#19d3c5', 3, true));
    list.push(O('sign', 298, 150, 0.9, '#5a3d22', '#f7ead2', 2, true));
    for (i = 0; i < 6; i++)
      list.push(O('books', 60 + i * 96, 540, 0.8,
        ['#7a3b4f', '#3f6d8c', '#4a7a4f'][i % 3], '#e8c84a', i, i % 2 === 0));
    rng = DT.mulberry32(404);
    for (i = 0; i < 12; i++)
      list.push(O('star', 26 + rng() * 544, 22 + rng() * 90, 0.4, '#ffffff', '#bfe0e8', i, false));
    list.push(O('lantern', 150, 140, 0.9, '#5a3d22', '#ffd977', 4, true));
    list.push(O('lantern', 446, 140, 0.9, '#5a3d22', '#ffd977', 5, true));
    list.push(O('cup', 104, 462, 0.95, '#c23b4e', '#f7ead2', 2, true));
    list.push(O('bell', 492, 420, 0.95, '#c9973f', '#8c5a2a', 3, true));
    list.push(O('key', 404, 448, 0.9, '#c9973f', '#8c5a2a', 6, true));
    list.push(O('bird', 180, 60, 0.85, '#3f7d8c', '#f7ead2', 7, true));
  } else { /* station */
    list.push(O('clock', 298, 92, 1.5, '#26303a', '#ffb52e', 3, true));
    list.push(O('steam', 128, 150, 1.25, '#faf6ee', '#eee6da', 1, false));
    list.push(O('steam', 196, 118, 1, '#faf6ee', '#eee6da', 2, false));
    for (i = 0; i < 6; i++)
      list.push(O('window', 70 + i * 92, 262, 0.78, '#26303a', '#ffd977', i, true));
    list.push(O('signal', 548, 430, 1.05, '#1d242c', '#e84f5e', 1, true));
    list.push(O('lampPost', 44, 438, 1, '#26303a', '#ffd977', 1, true));
    list.push(O('suitcase', 120, 478, 1.1, '#8c4a2a', '#e8c84a', 1, true));
    list.push(O('suitcase', 196, 500, 0.95, '#3f6d8c', '#f7ead2', 2, true));
    list.push(O('suitcase', 452, 486, 1.05, '#7a3b4f', '#e8c84a', 3, true));
    list.push(O('crate', 292, 492, 1.05, '#b07a3a', '#e8c84a', 1, true));
    list.push(O('barrel', 372, 494, 1, '#7a4e2c', '#5a3d22', 2, true));
    list.push(O('pigeon', 150, 404, 1, '#8a97a3', '#bfe0e8', 1, true));
    list.push(O('pigeon', 420, 412, 0.9, '#a3aeb8', '#f7ead2', 2, true));
    list.push(O('pigeon', 298, 180, 0.85, '#8a97a3', '#bfe0e8', 3, true));
    list.push(O('wheel', 96, 330, 1.1, '#8c2e2e', '#c9973f', 1, true));
    list.push(O('wheel', 500, 330, 1.1, '#8c2e2e', '#c9973f', 2, true));
    list.push(O('sign', 298, 392, 0.95, '#26303a', '#f7ead2', 1, true));
    list.push(O('cat', 520, 516, 0.85, '#e8873a', '#f7ead2', 2, true));
    list.push(O('plant', 64, 512, 0.95, '#b0552e', '#57a85e', 1, true));
    list.push(O('flag', 540, 120, 1, '#3f6d8c', '#f7ead2', 2, true));
    list.push(O('lantern', 160, 92, 0.9, '#5a3d22', '#ffd977', 3, true));
    list.push(O('lantern', 436, 92, 0.9, '#5a3d22', '#ffd977', 4, true));
    for (i = 0; i < 6; i++)
      list.push(O('stone', 60 + i * 96, 542, 0.7, '#8a8f96', '#6c7076', i, false));
    list.push(O('books', 214, 430, 0.9, '#4a7a4f', '#e8c84a', 4, true));
    list.push(O('cup', 330, 448, 0.9, '#3f6d8c', '#f7ead2', 5, true));
    list.push(O('bell', 86, 448, 0.9, '#c9973f', '#8c5a2a', 6, true));
    list.push(O('basket', 500, 446, 0.9, '#b07a3a', '#e8c84a', 7, true));
    list.push(O('jar', 250, 516, 0.9, '#3f7d6a', '#f2d492', 8, true));
    list.push(O('bird', 380, 70, 0.85, '#c2552e', '#f2d492', 9, true));
    list.push(O('key', 150, 520, 0.85, '#c9973f', '#8c5a2a', 10, true));
    list.push(O('flower', 420, 524, 0.85, '#e86a92', '#fff3c4', 11, true));
  }
  return list;
};

/* Painted backdrop layers behind the objects (identical on both panels). */
DT.paintBackdrop = function (g, id, t) {
  var W = DT.PANEL_W, H = DT.PANEL_H, i;
  if (id === 'atelier') {
    g.fillStyle = DT.grad(g, 0, H, [[0, '#4a2c1a'], [0.55, '#5d3a22'], [1, '#3a2214']]);
    g.fillRect(0, 0, W, H);
    for (i = 0; i < 9; i++) { /* wall planks */
      g.fillStyle = i % 2 ? 'rgba(255,205,140,0.05)' : 'rgba(0,0,0,0.10)';
      g.fillRect(i * 67, 0, 67, 440);
    }
    g.fillStyle = 'rgba(255,190,90,0.10)';
    g.beginPath(); g.ellipse(298, 190, 320, 210, 0, 0, 6.2832); g.fill();
    g.fillStyle = '#2c1a0e'; g.fillRect(0, 438, W, 10);          /* shelf */
    g.fillStyle = '#6e4726'; g.fillRect(0, 448, W, 112);         /* workbench */
    g.fillStyle = DT.grad(g, 448, H, [[0, 'rgba(255,220,160,0.16)'], [1, 'rgba(0,0,0,0.25)']]);
    g.fillRect(0, 448, W, 112);
    for (i = 0; i < 6; i++) { g.fillStyle = 'rgba(0,0,0,0.16)'; g.fillRect(0, 466 + i * 17, W, 2); }
    g.strokeStyle = 'rgba(255,205,140,0.35)'; g.lineWidth = 3;
    g.strokeRect(10, 10, W - 20, 420);
  } else if (id === 'vineyard') {
    g.fillStyle = DT.grad(g, 0, H, [[0, '#ffd9a0'], [0.38, '#ffb877'], [0.62, '#c97e4e'], [1, '#7a5a34']]);
    g.fillRect(0, 0, W, H);
    var sg = g.createRadialGradient(430, 108, 6, 430, 108, 130);
    sg.addColorStop(0, 'rgba(255,240,190,0.95)'); sg.addColorStop(0.25, 'rgba(255,205,110,0.75)');
    sg.addColorStop(1, 'rgba(255,180,90,0)');
    g.fillStyle = sg; g.beginPath(); g.arc(430, 108, 130, 0, 6.2832); g.fill();
    DT.circ(g, 430, 108, 40, '#fff0be');
    g.fillStyle = '#a86a44';
    g.beginPath(); g.moveTo(0, 300); g.quadraticCurveTo(180, 210, 380, 268);
    g.quadraticCurveTo(500, 300, W, 262); g.lineTo(W, H); g.lineTo(0, H); g.fill();
    /* stone hut */
    DT.rr(g, 236, 150, 124, 96, 6, '#c9a878');
    DT.tri(g, 224, 152, 298, 104, 372, 152, '#8c4a2a');
    DT.rr(g, 282, 196, 32, 50, 12, '#5a3a20');
    DT.rr(g, 250, 172, 24, 24, 3, '#ffd977'); DT.rr(g, 322, 172, 24, 24, 3, '#ffd977');
    for (i = 0; i < 5; i++) { /* vine rows in perspective */
      var y = 318 + i * 52;
      g.strokeStyle = 'rgba(70,44,22,0.75)'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(0, y); g.lineTo(W, y - 14); g.stroke();
      for (var px = 26; px < W; px += 74) DT.ln(g, px, y - 34, px, y + 16, 4.4, '#6e4726');
    }
    g.fillStyle = DT.grad(g, 440, H, [[0, 'rgba(90,60,30,0)'], [1, 'rgba(60,38,18,0.45)']]);
    g.fillRect(0, 440, W, 120);
  } else if (id === 'rainforest') {
    g.fillStyle = DT.grad(g, 0, H, [[0, '#0e4d33'], [0.5, '#176845'], [1, '#0a3a28']]);
    g.fillRect(0, 0, W, H);
    for (i = 0; i < 7; i++) { /* light shafts */
      g.fillStyle = 'rgba(220,255,190,0.07)';
      g.beginPath(); g.moveTo(40 + i * 84, 0); g.lineTo(96 + i * 84, 0);
      g.lineTo(60 + i * 84, H); g.lineTo(0 + i * 84, H); g.fill();
    }
    /* waterfall */
    g.fillStyle = DT.grad(g, 120, 470, [[0, 'rgba(190,240,250,0.95)'], [1, 'rgba(110,200,230,0.85)']]);
    DT.rr(g, 452, 130, 62, 330, 26, g.fillStyle);
    g.strokeStyle = 'rgba(255,255,255,0.65)'; g.lineWidth = 3;
    for (i = 0; i < 4; i++) {
      g.beginPath(); g.moveTo(464 + i * 14, 150);
      g.quadraticCurveTo(458 + i * 14, 300, 466 + i * 14, 448); g.stroke();
    }
    DT.ell(g, 483, 478, 86, 24, 'rgba(140,220,240,0.8)');
    DT.ell(g, 483, 474, 58, 15, 'rgba(210,245,255,0.85)');
    /* rope bridge */
    g.strokeStyle = '#8a5f36'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(0, 330); g.quadraticCurveTo(220, 392, 452, 344); g.stroke();
    g.beginPath(); g.moveTo(0, 368); g.quadraticCurveTo(220, 428, 452, 382); g.stroke();
    for (i = 0; i <= 10; i++) {
      var bx = i * 45, by = 330 + Math.sin(i / 10 * Math.PI) * 34 + i * 1.4;
      DT.ln(g, bx, by, bx, by + 38, 3, '#6e4726');
      DT.rr(g, bx - 17, by + 36, 36, 7, 3, '#a8743f');
    }
    g.fillStyle = DT.grad(g, 470, H, [[0, 'rgba(6,40,26,0)'], [1, 'rgba(4,30,20,0.8)']]);
    g.fillRect(0, 470, W, 90);
  } else if (id === 'oasis') {
    g.fillStyle = DT.grad(g, 0, H, [[0, '#1d2a52'], [0.42, '#5a4470'], [0.66, '#c97e5e'], [1, '#e0aa6a']]);
    g.fillRect(0, 0, W, H);
    DT.circ(g, 496, 84, 30, '#f7ead2'); DT.circ(g, 482, 74, 26, '#2a3460'); /* crescent */
    var dune = function (y, col, amp) {
      g.fillStyle = col; g.beginPath(); g.moveTo(0, y);
      g.quadraticCurveTo(150, y - amp, 320, y - amp * 0.3);
      g.quadraticCurveTo(470, y + amp * 0.5, W, y - amp * 0.4);
      g.lineTo(W, H); g.lineTo(0, H); g.fill();
    };
    dune(300, '#d99a5c', 54); dune(378, '#e8b878', 44); dune(462, '#f0c488', 36);
    /* oasis pool */
    DT.ell(g, 298, 356, 118, 30, '#2e8ca8');
    DT.ell(g, 298, 350, 100, 23, '#43b8d4');
    DT.ell(g, 262, 346, 44, 9, 'rgba(220,250,255,0.75)');
    g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 2.4;
    g.beginPath(); g.ellipse(330, 356, 34, 8, 0, 0.3, 2.6); g.stroke();
    /* patterned carpet */
    DT.rr(g, 196, 512, 204, 38, 6, '#a83a4e');
    DT.rr(g, 206, 519, 184, 24, 4, '#c2552e');
    for (i = 0; i < 6; i++) DT.circ(g, 226 + i * 30, 531, 5, '#f2d492');
  } else if (id === 'bookshop') {
    g.fillStyle = DT.grad(g, 0, H, [[0, '#22355c'], [0.5, '#35507e'], [1, '#5a76a3']]);
    g.fillRect(0, 0, W, H);
    var fronts = ['#7a4a52', '#4a5d7a', '#6d5a3a', '#54684f'];
    for (i = 0; i < 4; i++) {
      g.fillStyle = fronts[i]; g.fillRect(8 + i * 148, 66, 140, 360);
      DT.tri(g, 2 + i * 148, 70, 78 + i * 148, 22, 154 + i * 148, 70, '#31435c');
      DT.ell(g, 78 + i * 148, 40, 52, 10, '#fdf6ea');
      g.fillStyle = 'rgba(255,255,255,0.14)'; g.fillRect(8 + i * 148, 66, 140, 8);
      /* striped awning */
      for (var aw = 0; aw < 7; aw++) {
        g.fillStyle = aw % 2 ? '#f7ead2' : '#c23b4e';
        g.beginPath();
        g.moveTo(18 + i * 148 + aw * 17.4, 286); g.lineTo(35.4 + i * 148 + aw * 17.4, 286);
        g.lineTo(39 + i * 148 + aw * 17.4, 306); g.lineTo(14 + i * 148 + aw * 17.4, 306);
        g.fill();
      }
    }
    g.fillStyle = DT.grad(g, 426, H, [[0, '#e8eef7'], [1, '#c3d2e6']]);
    g.fillRect(0, 426, W, 134);
    g.fillStyle = 'rgba(255,205,110,0.20)';
    g.beginPath(); g.ellipse(298, 470, 300, 44, 0, 0, 6.2832); g.fill();
    for (i = 0; i < 14; i++) /* footprints */
      DT.ell(g, 60 + i * 36, 500 + (i % 2) * 18, 6.4, 3.4, 'rgba(120,145,180,0.55)', 0.4);
    void t;
  } else { /* station */
    g.fillStyle = DT.grad(g, 0, H, [[0, '#f2c184'], [0.45, '#e89a6a'], [1, '#8c5a44']]);
    g.fillRect(0, 0, W, H);
    DT.circ(g, 90, 76, 34, '#fff0be');
    /* station canopy */
    g.fillStyle = '#31435c'; g.fillRect(0, 132, W, 16);
    for (i = 0; i < 12; i++) {
      g.fillStyle = i % 2 ? '#3d5474' : '#31435c';
      g.beginPath(); g.moveTo(i * 50, 148); g.lineTo(i * 50 + 50, 148);
      g.lineTo(i * 50 + 25, 168); g.fill();
    }
    /* locomotive + carriage silhouettes */
    DT.rr(g, 36, 216, 210, 84, 16, '#2e4a3e');
    DT.rr(g, 36, 216, 210, 22, 10, '#3d6352');
    DT.rr(g, 196, 168, 58, 132, 8, '#26303a');
    DT.rr(g, 206, 182, 38, 40, 5, '#ffd977');
    DT.rr(g, 66, 182, 26, 38, 6, '#26303a');
    DT.rr(g, 58, 170, 42, 14, 6, '#1d242c');
    DT.circ(g, 246, 252, 17, '#c9973f');
    DT.rr(g, 262, 226, 298, 74, 12, '#7a3b2e');
    DT.rr(g, 262, 226, 298, 18, 8, '#8c4a38');
    g.fillStyle = '#4a3421'; g.fillRect(0, 346, W, 12);   /* rails bed */
    g.fillStyle = '#9aa7b4'; g.fillRect(0, 350, W, 4);
    for (i = 0; i < 16; i++) { g.fillStyle = '#5a3d22'; g.fillRect(8 + i * 38, 354, 22, 8); }
    g.fillStyle = DT.grad(g, 362, H, [[0, '#b08a66'], [1, '#7a5a40']]);
    g.fillRect(0, 362, W, 198);                            /* platform */
    for (i = 0; i < 8; i++) { g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, 388 + i * 22, W, 2); }
    /* water tower */
    DT.ln(g, 522, 200, 506, 132, 5, '#5a3d22'); DT.ln(g, 566, 200, 582, 132, 5, '#5a3d22');
    DT.rr(g, 500, 84, 88, 52, 8, '#8a5f36');
    DT.tri(g, 494, 86, 544, 52, 594, 86, '#5a3d22');
  }
};
