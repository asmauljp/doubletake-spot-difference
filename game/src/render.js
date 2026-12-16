'use strict';
/* Frame renderer: both picture panels through one code path, found
   markers on both, hint pulse, miss crosses, particles, crosshair. */
DT.drawMarker = function (g, x, y, t) {
  /* Slim ring with a dark outline: readable at 768px, but it frames the
     found object instead of swallowing it. */
  var pulse = 1 + Math.sin(t * 5) * 0.035;
  g.save(); g.translate(x, y); g.scale(pulse, pulse);
  g.beginPath(); g.arc(0, 0, 25, 0, 6.2832);
  g.lineWidth = 5.4; g.strokeStyle = 'rgba(20,12,6,0.88)'; g.stroke();
  g.beginPath(); g.arc(0, 0, 25, 0, 6.2832);
  g.lineWidth = 3; g.strokeStyle = '#ffb52e'; g.stroke();
  g.beginPath(); g.arc(0, 0, 20.6, 0, 6.2832);
  g.lineWidth = 1.7; g.strokeStyle = 'rgba(25,211,197,0.9)'; g.stroke();
  DT.circ(g, 18, -18, 9.6, '#19d3c5');
  g.lineWidth = 2.2; g.strokeStyle = '#123a36';
  g.beginPath(); g.arc(18, -18, 9.6, 0, 6.2832); g.stroke();
  g.beginPath(); g.moveTo(13.4, -18); g.lineTo(16.8, -14.6); g.lineTo(23.2, -22.2);
  g.lineWidth = 3.2; g.strokeStyle = '#123a36'; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
  g.restore();
};
DT.drawPanel = function (g, panel, ox) {
  var w = DT.world, meta = DT.LEVELS[w.level];
  var shake = w.t < w.shakeUntil ? Math.sin(w.t * 90) * 4 : 0;
  g.save();
  DT.rr(g, ox - 5, DT.PANEL_Y - 5, DT.PANEL_W + 10, DT.PANEL_H + 10, 18, '#170f09');
  g.beginPath(); g.roundRect(ox, DT.PANEL_Y, DT.PANEL_W, DT.PANEL_H, 13); g.clip();
  g.translate(ox + shake, DT.PANEL_Y);
  DT.paintBackdrop(g, meta.id, w.t);
  for (var i = 0; i < w.objects.length; i++) {
    var o = panel === 1 ? DT.mutatedCopy(w.objects[i]) : w.objects[i];
    if (o) DT.drawObject(g, o, w.t);
  }
  /* hint pulse on both panels */
  if (w.hintIdx >= 0 && w.t < w.hintUntil && !w.found[w.hintIdx]) {
    var hd = w.diffs[w.hintIdx];
    var hr = 30 + Math.sin(w.t * 14) * 7;
    g.beginPath(); g.arc(hd.x, hd.y, hr, 0, 6.2832);
    g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,0.9)'; g.stroke();
    g.beginPath(); g.arc(hd.x, hd.y, hr, 0, 6.2832);
    g.lineWidth = 3.4; g.strokeStyle = '#19d3c5'; g.stroke();
  }
  for (i = 0; i < w.diffs.length; i++)
    if (w.found[i]) DT.drawMarker(g, w.diffs[i].x, w.diffs[i].y, w.t);
  for (i = 0; i < w.marks.length; i++) {
    var m = w.marks[i];
    if (m.panel !== panel) continue;
    var fade = Math.max(0, (m.until - w.t) / 0.8);
    g.globalAlpha = fade;
    DT.ln(g, m.x - 14, m.y - 14, m.x + 14, m.y + 14, 7, '#e84f5e');
    DT.ln(g, m.x + 14, m.y - 14, m.x - 14, m.y + 14, 7, '#e84f5e');
    g.globalAlpha = 1;
  }
  for (i = 0; i < w.particles.length; i++) {
    var p = w.particles[i];
    if (p.panel !== panel) continue;
    g.globalAlpha = Math.max(0, p.life / p.max);
    DT.circ(g, p.x, p.y, 4.2, p.col);
    g.globalAlpha = 1;
  }
  if (w.cursor.visible && w.cursor.panel === panel && w.screen === 'playing') {
    var cx = w.cursor.x, cy = w.cursor.y;
    g.beginPath(); g.arc(cx, cy, 17, 0, 6.2832);
    g.lineWidth = 3.4; g.strokeStyle = '#ffffff'; g.stroke();
    g.beginPath(); g.arc(cx, cy, 17, 0, 6.2832);
    g.lineWidth = 1.8; g.strokeStyle = '#e84f5e'; g.stroke();
    DT.ln(g, cx - 25, cy, cx - 10, cy, 3, '#ffffff');
    DT.ln(g, cx + 10, cy, cx + 25, cy, 3, '#ffffff');
    DT.ln(g, cx, cy - 25, cx, cy - 10, 3, '#ffffff');
    DT.ln(g, cx, cy + 10, cx, cy + 25, 3, '#ffffff');
    DT.circ(g, cx, cy, 2.6, '#e84f5e');
  }
  g.restore();
  /* frame + A/B badge */
  g.beginPath(); g.roundRect(ox, DT.PANEL_Y, DT.PANEL_W, DT.PANEL_H, 13);
  g.lineWidth = 3; g.strokeStyle = 'rgba(255,246,227,0.5)'; g.stroke();
  DT.circ(g, ox + 30, DT.PANEL_Y + 30, 19, panel === 0 ? '#ffb52e' : '#19d3c5');
  g.lineWidth = 3; g.strokeStyle = '#241610';
  g.beginPath(); g.arc(ox + 30, DT.PANEL_Y + 30, 19, 0, 6.2832); g.stroke();
  DT.text(g, panel === 0 ? 'A' : 'B', ox + 30, DT.PANEL_Y + 31, 22, '#241610', 'center');
};
DT.draw = function (g) {
  var w = DT.world;
  DT.buttons = [];
  g.fillStyle = '#241610'; g.fillRect(0, 0, DT.W, DT.H);
  if (w.screen === 'title') { DT.drawTitle(g); return; }
  DT.drawPanel(g, 0, DT.PANEL_AX);
  DT.drawPanel(g, 1, DT.PANEL_BX);
  DT.drawCounter(g);
  DT.drawTopBar(g);
  DT.drawBottomBar(g);
  if (w.screen === 'paused') {
    DT.overlayCard(g, 'PAUSED',
      [DT.LEVELS[w.level].name, DT.remaining() + ' differences still hiding'],
      [['RESUME', 'resume'], ['LEVELS', 'title']]);
  } else if (w.screen === 'complete' || w.screen === 'campaign') {
    var card = DT.overlayCard(g,
      w.screen === 'campaign' ? 'CAMPAIGN COMPLETE!' : 'LEVEL COMPLETE!',
      ['', 'Score ' + DT.fmtScore(w.score) + '   (time bonus +' + (w.lastBonus || 0) + ')',
       'Best streak x' + w.bestStreak],
      w.screen === 'campaign'
        ? [['PLAY AGAIN', 'level:0'], ['LEVELS', 'title']]
        : [['NEXT LEVEL', 'next'], ['LEVELS', 'title']]);
    for (var i = 0; i < 3; i++)
      DT.starShape(g, DT.W / 2 - 52 + i * 52, card.y + 84, 22, i < (w.lastStars || 1));
  } else if (w.screen === 'gameover') {
    DT.overlayCard(g, 'OUT OF LUCK',
      [DT.remaining() + ' differences were still hiding',
       'Score ' + DT.fmtScore(w.score)],
      [['TRY AGAIN', 'retry'], ['LEVELS', 'title']]);
  }
};
