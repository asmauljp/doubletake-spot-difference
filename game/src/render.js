'use strict';
/* Frame renderer: both picture panels through one code path, found
   markers on both, hint pulse, miss crosses, particles, crosshair —
   plus the loupe (a real 2.5x zoom of the panel under the pointer,
   rendered from the same scene into an offscreen canvas), the blink
   comparator (right panel flashing back to picture A while held),
   and the verdict card that ends every plate. */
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
/* One panel's picture in panel-local coords. panel 0 = original,
   panel 1 = mutated copy. The blink comparator and the loupe both
   reuse this exact path, so what they show is the real scene. */
DT.drawPanelContent = function (g, panel) {
  var w = DT.world, meta = DT.LEVELS[w.level], i;
  DT.paintBackdrop(g, meta.id, w.t);
  for (i = 0; i < w.objects.length; i++) {
    var o = panel === 1 ? DT.mutatedCopy(w.objects[i]) : w.objects[i];
    if (o) DT.drawObject(g, o, w.t);
  }
  DT.paintForeground(g, meta.id, w.t);
  DT.drawVariantOverlay(g, w.variant, w.t);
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
};
DT.drawPanel = function (g, panel, ox) {
  var w = DT.world;
  var shake = w.t < w.shakeUntil ? Math.sin(w.t * 90) * 4 : 0;
  /* blink comparator: while held, panel B flashes to picture A */
  var blinkOriginal = panel === 1 && DT.blinkShowingOriginal();
  g.save();
  DT.rr(g, ox - 5, DT.PANEL_Y - 5, DT.PANEL_W + 10, DT.PANEL_H + 10, 18, '#170f09');
  g.beginPath(); g.roundRect(ox, DT.PANEL_Y, DT.PANEL_W, DT.PANEL_H, 13); g.clip();
  g.translate(ox + shake, DT.PANEL_Y);
  DT.drawPanelContent(g, blinkOriginal ? 0 : panel);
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
  /* frame + A/B badge; the frame flashes teal while blinking */
  g.beginPath(); g.roundRect(ox, DT.PANEL_Y, DT.PANEL_W, DT.PANEL_H, 13);
  g.lineWidth = blinkOriginal ? 5 : 3;
  g.strokeStyle = blinkOriginal ? '#19d3c5' : 'rgba(255,246,227,0.5)';
  g.stroke();
  DT.circ(g, ox + 30, DT.PANEL_Y + 30, 19, panel === 0 ? '#ffb52e' : '#19d3c5');
  g.lineWidth = 3; g.strokeStyle = '#241610';
  g.beginPath(); g.arc(ox + 30, DT.PANEL_Y + 30, 19, 0, 6.2832); g.stroke();
  DT.text(g, panel === 0 ? 'A' : 'B', ox + 30, DT.PANEL_Y + 31, 22, '#241610', 'center');
  if (panel === 1 && w.blinkHeld && w.screen === 'playing') {
    /* blink mode label, readable in a screenshot */
    DT.rr(g, ox + DT.PANEL_W - 218, DT.PANEL_Y + 14, 204, 34, 17, 'rgba(10,40,38,0.92)');
    g.beginPath(); g.roundRect(ox + DT.PANEL_W - 218, DT.PANEL_Y + 14, 204, 34, 17);
    g.lineWidth = 2.4; g.strokeStyle = '#19d3c5'; g.stroke();
    DT.text(g, 'BLINK COMPARATOR', ox + DT.PANEL_W - 116, DT.PANEL_Y + 32,
      16, '#a8f2ea', 'center');
  }
};
/* The clockmaker's loupe: render the panel under the pointer into
   an offscreen canvas, then show a 2.5x crop of it inside a brass
   lens with a handle. Clicking through the lens still guesses at
   the pointer point, which is the lens centre. */
DT.loupeCanvas = null;
DT.drawLoupe = function (g) {
  var w = DT.world, loupe = w.loupe;
  if (!loupe.visible || !loupe.enabled || w.screen !== 'playing') return;
  var panels = [DT.PANEL_AX, DT.PANEL_BX];
  var lx = loupe.x - panels[loupe.panel], ly = loupe.y - DT.PANEL_Y;
  if (!DT.loupeCanvas) {
    DT.loupeCanvas = document.createElement('canvas');
    DT.loupeCanvas.width = DT.PANEL_W;
    DT.loupeCanvas.height = DT.PANEL_H;
  }
  var off = DT.loupeCanvas.getContext('2d');
  off.clearRect(0, 0, DT.PANEL_W, DT.PANEL_H);
  DT.drawPanelContent(off, loupe.panel);
  var R = 70, zoom = loupe.zoom; /* v4: smaller lens, hero stays whole */
  var src = (R * 2) / zoom; /* panel pixels shown across the lens */
  g.save();
  /* drop shadow + handle first, under the lens */
  DT.ell(g, loupe.x + 8, loupe.y + R + 26, R * 0.72, 13, 'rgba(0,0,0,0.35)');
  g.save();
  g.translate(loupe.x, loupe.y); g.rotate(0.72);
  DT.rr(g, -13, R - 8, 26, 86, 12, '#5a3a20');
  DT.rr(g, -13, R - 8, 10, 86, 5, '#7a4e2c');
  DT.rr(g, -15, R - 16, 30, 18, 6, '#c9973f');
  g.restore();
  /* magnified scene, clipped to the lens */
  g.beginPath(); g.arc(loupe.x, loupe.y, R, 0, 6.2832); g.clip();
  g.drawImage(DT.loupeCanvas,
    lx - src / 2, ly - src / 2, src, src,
    loupe.x - R, loupe.y - R, R * 2, R * 2);
  /* glass sheen */
  DT.ell(g, loupe.x - R * 0.38, loupe.y - R * 0.46, R * 0.42, R * 0.2,
    'rgba(255,255,255,0.20)', -0.6);
  g.restore();
  /* brass rim, double ring */
  g.beginPath(); g.arc(loupe.x, loupe.y, R, 0, 6.2832);
  g.lineWidth = 11; g.strokeStyle = '#8c6428'; g.stroke();
  g.beginPath(); g.arc(loupe.x, loupe.y, R, 0, 6.2832);
  g.lineWidth = 6; g.strokeStyle = '#d9a84e'; g.stroke();
  g.beginPath(); g.arc(loupe.x, loupe.y, R - 7, 0, 6.2832);
  g.lineWidth = 2; g.strokeStyle = 'rgba(60,38,14,0.8)'; g.stroke();
  /* centre reticle: where a click through the loupe will land */
  DT.ln(g, loupe.x - 11, loupe.y, loupe.x + 11, loupe.y, 2.2, 'rgba(36,22,16,0.55)');
  DT.ln(g, loupe.x, loupe.y - 11, loupe.x, loupe.y + 11, 2.2, 'rgba(36,22,16,0.55)');
  DT.circ(g, loupe.x, loupe.y, 2.6, '#c23b4e');
  /* label pill */
  var label = 'LOUPE ' + zoom.toFixed(1) + '×';
  DT.rr(g, loupe.x - 62, loupe.y - R - 40, 124, 30, 15, 'rgba(36,22,16,0.92)');
  g.beginPath(); g.roundRect(loupe.x - 62, loupe.y - R - 40, 124, 30, 15);
  g.lineWidth = 2.2; g.strokeStyle = '#d9a84e'; g.stroke();
  DT.text(g, label, loupe.x, loupe.y - R - 24, 17, '#ffd977', 'center');
};
/* Verdict card: the clue, three suspects to accuse. Compact —
   under 20% of the frame, both finished panels stay readable. */
DT.drawVerdict = function (g) {
  var w = DT.world, v = w.verdict;
  g.fillStyle = 'rgba(18,10,5,0.30)'; g.fillRect(0, 0, DT.W, DT.H);
  var cw = 520, ch = 300, x = (DT.W - cw) / 2, y = (DT.H - ch) / 2 + 4;
  DT.rr(g, x, y + 8, cw, ch, 22, 'rgba(0,0,0,0.4)');
  DT.rr(g, x, y, cw, ch, 22, 'rgba(44,28,16,0.97)');
  g.lineWidth = 3; g.strokeStyle = '#ffb52e';
  g.beginPath(); g.roundRect(x, y, cw, ch, 22); g.stroke();
  DT.text(g, 'ALL 7 SLIPS FOUND!', DT.W / 2, y + 40, 30, '#ffd977', 'center');
  DT.text(g, 'Who changed the scene?  Read the clue, name the culprit.',
    DT.W / 2, y + 74, 17, '#f2d492', 'center', 'normal');
  DT.rr(g, x + 36, y + 94, cw - 72, 44, 12, 'rgba(255,246,227,0.10)');
  DT.text(g, '“' + v.clue + '”', DT.W / 2, y + 117, 19, '#fff6e3', 'center', 'italic');
  for (var i = 0; i < v.suspects.length; i++) {
    DT.button(g, x + 36 + i * 156, y + 162, 144, 62,
      v.suspects[i].name.replace('The ', ''), 'verdict:' + i,
      { fill: ['#c2552e', '#2e7d74', '#5a3d6e'][i], size: 18 });
    DT.text(g, 'accuse', x + 108 + i * 156, y + 244, 14, '#c9a878', 'center', 'normal');
  }
  DT.text(g, 'A correct verdict earns +300', DT.W / 2, y + 272, 16,
    '#c9a878', 'center', 'normal');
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
  DT.drawLoupe(g);
  if (w.screen === 'paused') {
    DT.overlayCard(g, 'PAUSED',
      [DT.LEVELS[w.level].name, DT.remaining() + ' slips still hiding'],
      [['RESUME', 'resume'], ['LEVELS', 'title']]);
  } else if (w.screen === 'verdict') {
    DT.drawVerdict(g);
  } else if (w.screen === 'complete' || w.screen === 'campaign') {
    var v = w.verdict;
    var verdictLine = v.correct
      ? 'VERDICT: ' + v.suspects[v.culprit].name + ' did it!  +' + v.bonus
      : 'VERDICT: wrong — it was ' + v.suspects[v.culprit].name.toLowerCase() + '.';
    var card = DT.overlayCard(g,
      w.screen === 'campaign' ? 'CAMPAIGN COMPLETE!' : 'PLATE COMPLETE!',
      ['', verdictLine,
       'Score ' + DT.fmtScore(w.score) + '   (time bonus +' + (w.lastBonus || 0) + ')',
       DT.plateSummary()],
      w.screen === 'campaign'
        ? [['PLAY AGAIN', 'level:0'], ['LEVELS', 'title']]
        : [['NEXT PLATE', 'next'], ['LEVELS', 'title']]);
    for (var i = 0; i < 3; i++)
      DT.starShape(g, DT.W / 2 - 52 + i * 52, card.y + 66, 19, i < (w.lastStars || 1));
  } else if (w.screen === 'gameover') {
    DT.overlayCard(g, 'OUT OF LUCK',
      [DT.remaining() + ' slips were still hiding',
       'Score ' + DT.fmtScore(w.score)],
      [['TRY AGAIN', 'retry'], ['LEVELS', 'title']]);
  }
};
