'use strict';
/* HUD chrome and screens: top bar, hero counter column, bottom bar,
   title level cards and result overlays. Buttons register hit-rects
   into DT.buttons each frame for input.js. */
DT.buttons = [];
DT.button = function (g, x, y, w, h, label, action, opts) {
  opts = opts || {};
  DT.buttons.push({ x: x, y: y, w: w, h: h, action: action });
  DT.rr(g, x, y + 3, w, h, 12, 'rgba(0,0,0,0.35)');
  DT.rr(g, x, y, w, h, 12, opts.fill || '#8c4a2a');
  DT.rr(g, x, y, w, h * 0.48, 12, 'rgba(255,255,255,0.16)');
  g.fillStyle = opts.ink || '#fff6e3';
  g.font = 'bold ' + (opts.size || 19) + 'px ' + DT.FONT;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(label, x + w / 2, y + h / 2 + 1);
};
DT.text = function (g, str, x, y, size, col, align, weight) {
  g.fillStyle = col; g.textAlign = align || 'left'; g.textBaseline = 'middle';
  g.font = (weight || 'bold') + ' ' + size + 'px ' + DT.FONT;
  g.fillText(str, x, y);
};
DT.heart = function (g, x, y, s, filled) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath();
  g.moveTo(0, 9);
  g.bezierCurveTo(-15, -3, -9, -15, 0, -7);
  g.bezierCurveTo(9, -15, 15, -3, 0, 9);
  g.fillStyle = filled ? '#e84f5e' : 'rgba(255,246,227,0.22)';
  g.fill();
  if (filled) DT.ell(g, -4.6, -6.4, 3, 2, 'rgba(255,255,255,0.55)', -0.5);
  g.restore();
};
DT.starShape = function (g, x, y, r, filled) {
  g.save(); g.translate(x, y); g.beginPath();
  for (var i = 0; i < 10; i++) {
    var a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.46 : r;
    var px = Math.cos(a) * rad, py = Math.sin(a) * rad;
    if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
  }
  g.closePath();
  g.fillStyle = filled ? '#ffb52e' : 'rgba(255,246,227,0.20)';
  g.fill();
  if (filled) { g.lineWidth = 2; g.strokeStyle = '#b06a10'; g.stroke(); }
  g.restore();
};

DT.drawTopBar = function (g) {
  var w = DT.world, meta = DT.LEVELS[w.level];
  g.fillStyle = DT.grad(g, 0, DT.TOP_BAR, [[0, '#3a2415'], [1, '#241610']]);
  g.fillRect(0, 0, DT.W, DT.TOP_BAR);
  g.fillStyle = '#ffb52e'; g.fillRect(0, DT.TOP_BAR - 3, DT.W, 3);
  /* logo: two overlapping rings */
  g.beginPath(); g.arc(38, 36, 15, 0, 6.2832); g.lineWidth = 5; g.strokeStyle = '#ffb52e'; g.stroke();
  g.beginPath(); g.arc(58, 36, 15, 0, 6.2832); g.lineWidth = 5; g.strokeStyle = '#19d3c5'; g.stroke();
  DT.text(g, 'DOUBLETAKE', 84, 37, 27, '#fff6e3');
  DT.text(g, 'LEVEL ' + (w.level + 1) + ' · ' + meta.name.toUpperCase(), 322, 37, 19, '#f2d492');
  DT.text(g, 'SCORE', 742, 22, 13, '#c9a878', 'center');
  DT.text(g, DT.fmtScore(w.score), 742, 48, 27, '#fff6e3', 'center');
  /* timer, pulses red under 20s */
  var low = w.timeLeft < 20 && w.screen === 'playing';
  var pulse = low ? 1 + Math.sin(w.t * 8) * 0.07 : 1;
  DT.rr(g, 812, 10, 118, 52, 13, low ? '#7a1f28' : '#170f09');
  g.save(); g.translate(871, 37); g.scale(pulse, pulse);
  DT.text(g, DT.fmtTime(w.timeLeft), 0, 0, 34, low ? '#ff8a94' : '#ffd977', 'center');
  g.restore();
  DT.button(g, 946, 12, 132, 48, 'HINT  x' + w.hints, 'hint',
    { fill: w.hints > 0 ? '#2e7d74' : '#5a4a3a', size: 20 });
  DT.button(g, 1090, 12, 76, 48, w.screen === 'paused' ? '>' : '||', 'pause', { fill: '#5a3d6e', size: 20 });
  DT.button(g, 1178, 12, 76, 48, w.muted ? 'MUTE' : 'SOUND', 'mute', { fill: '#5a3d6e', size: 15 });
};
DT.drawCounter = function (g) {
  /* The hero column between panels: huge remaining count + progress dots. */
  var w = DT.world, left = DT.remaining(), total = w.diffs.length;
  var x = DT.COUNTER_X;
  DT.rr(g, x - 27, DT.PANEL_Y + 84, 54, 404, 27, 'rgba(23,15,9,0.88)');
  g.beginPath(); g.arc(x, DT.PANEL_Y + 168, 41, 0, 6.2832);
  g.fillStyle = '#ffb52e'; g.fill();
  g.lineWidth = 5; g.strokeStyle = '#fff6e3'; g.stroke();
  g.beginPath(); g.arc(x, DT.PANEL_Y + 168, 33, 0, 6.2832);
  g.fillStyle = '#241610'; g.fill();
  DT.text(g, String(left), x, DT.PANEL_Y + 170, 46, '#ffd977', 'center');
  var word = 'LEFT';
  for (var i = 0; i < word.length; i++)
    DT.text(g, word[i], x, DT.PANEL_Y + 234 + i * 26, 21, '#fff6e3', 'center');
  for (i = 0; i < total; i++) {
    var dy = DT.PANEL_Y + 416 + i * 21 - (total - 1) * 10.5;
    DT.circ(g, x, dy, 7.4, w.found[i] ? '#19d3c5' : 'rgba(255,246,227,0.25)');
    if (w.found[i]) {
      g.beginPath(); g.moveTo(x - 3.6, dy); g.lineTo(x - 1, dy + 3.2); g.lineTo(x + 4, dy - 3.4);
      g.lineWidth = 2.4; g.strokeStyle = '#123a36'; g.lineCap = 'round'; g.stroke();
    }
  }
};
DT.drawBottomBar = function (g) {
  var w = DT.world, y = DT.H - DT.BOTTOM_BAR;
  g.fillStyle = DT.grad(g, y, DT.H, [[0, '#2c1c10'], [1, '#1c1109']]);
  g.fillRect(0, y, DT.W, DT.BOTTOM_BAR);
  g.fillStyle = '#ffb52e'; g.fillRect(0, y, DT.W, 3);
  DT.text(g, 'STREAK', 28, y + 29, 16, '#c9a878');
  DT.text(g, 'x' + w.streak, 118, y + 29, 28, w.streak >= 3 ? '#ffb52e' : '#fff6e3');
  for (var i = 0; i < DT.HEARTS; i++) DT.heart(g, 206 + i * 38, y + 29, 1.25, i < w.hearts);
  var fb = w.t < w.feedbackUntil ? w.feedback : '';
  DT.text(g, fb, 640, y + 29, 23, '#ffd977', 'center');
  DT.text(g, 'Click a difference · Arrows + Enter · H hint · P pause · M mute',
    1252, y + 29, 16, '#c9a878', 'right', 'normal');
};
DT.overlayCard = function (g, title, lines, buttons) {
  /* Compact card, light dim: the finished scene stays bright and
     readable behind the result (well under 35% of the frame). */
  g.fillStyle = 'rgba(18,10,5,0.26)'; g.fillRect(0, 0, DT.W, DT.H);
  var cw = 404, ch = 272, x = (DT.W - cw) / 2, y = (DT.H - ch) / 2 + 6;
  DT.rr(g, x, y + 8, cw, ch, 22, 'rgba(0,0,0,0.4)');
  DT.rr(g, x, y, cw, ch, 22, 'rgba(44,28,16,0.96)');
  g.lineWidth = 3; g.strokeStyle = '#ffb52e';
  g.beginPath(); g.roundRect(x, y, cw, ch, 22); g.stroke();
  DT.text(g, title, DT.W / 2, y + 44, 33, '#ffd977', 'center');
  for (var i = 0; i < lines.length; i++)
    DT.text(g, lines[i], DT.W / 2, y + 92 + i * 30, 20, '#fff6e3', 'center', 'normal');
  var bw = 172, gap = 16, totalW = buttons.length * bw + (buttons.length - 1) * gap;
  for (i = 0; i < buttons.length; i++)
    DT.button(g, (DT.W - totalW) / 2 + i * (bw + gap), y + ch - 68, bw, 50,
      buttons[i][0], buttons[i][1], { fill: i === 0 ? '#c2552e' : '#5a3d6e', size: 20 });
  return { x: x, y: y, w: cw, h: ch };
};
DT.drawTitle = function (g) {
  var w = DT.world;
  g.fillStyle = DT.grad(g, 0, DT.H, [[0, '#3a2415'], [0.6, '#241610'], [1, '#170f09']]);
  g.fillRect(0, 0, DT.W, DT.H);
  g.beginPath(); g.arc(548, 84, 34, 0, 6.2832); g.lineWidth = 10; g.strokeStyle = '#ffb52e'; g.stroke();
  g.beginPath(); g.arc(596, 84, 34, 0, 6.2832); g.lineWidth = 10; g.strokeStyle = '#19d3c5'; g.stroke();
  DT.text(g, 'DOUBLETAKE', 640, 162, 64, '#fff6e3', 'center');
  DT.text(g, 'Two pictures. A handful of sneaky differences. Spot them all before time runs out!',
    640, 206, 20, '#f2d492', 'center', 'normal');
  for (var i = 0; i < 6; i++) {
    var cx = 56 + (i % 3) * 404, cy = 240 + Math.floor(i / 3) * 196;
    DT.buttons.push({ x: cx, y: cy, w: 376, h: 176, action: 'level:' + i });
    DT.rr(g, cx, cy + 5, 376, 176, 16, 'rgba(0,0,0,0.4)');
    g.save();
    g.beginPath(); g.roundRect(cx, cy, 376, 176, 16); g.clip();
    g.translate(cx + 8, cy - 8); g.scale(360 / DT.PANEL_W, 148 / DT.PANEL_H);
    DT.paintBackdrop(g, DT.LEVELS[i].id, w.t);
    var objs = DT.sceneObjects(DT.LEVELS[i].id);
    for (var j = 0; j < objs.length; j += 2) DT.drawObject(g, objs[j], w.t);
    g.restore();
    g.fillStyle = 'rgba(23,15,9,0.88)'; g.fillRect(cx, cy + 124, 376, 52);
    DT.text(g, (i + 1) + '. ' + DT.LEVELS[i].name, cx + 16, cy + 143, 20, '#fff6e3');
    DT.text(g, DT.LEVELS[i].diffs + ' differences · ' + DT.fmtTime(DT.LEVELS[i].time),
      cx + 16, cy + 165, 15, '#c9a878', 'left', 'normal');
    for (j = 0; j < 3; j++) DT.starShape(g, cx + 296 + j * 30, cy + 150, 12, j < w.stars[i]);
  }
  DT.text(g, 'Best score ' + DT.fmtScore(w.bestScore) + '   ·   Click a scene to play',
    640, 686, 18, '#c9a878', 'center', 'normal');
};
