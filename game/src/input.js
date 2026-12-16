'use strict';
/* Mouse + keyboard input. Canvas coordinates are scaled from the page so
   the game stays playable at any window size. */
DT.act = function (action) {
  var w = DT.world;
  DT.sound.unlock();
  if (action === 'hint') DT.useHint();
  else if (action === 'pause') {
    if (w.screen === 'playing') w.screen = 'paused';
    else if (w.screen === 'paused') w.screen = 'playing';
  } else if (action === 'resume') w.screen = 'playing';
  else if (action === 'mute') { w.muted = !w.muted; DT.saveSave(); }
  else if (action === 'title') w.screen = 'title';
  else if (action === 'next') DT.startLevel(Math.min(w.level + 1, 5), w.seed + 1, true);
  else if (action === 'retry') DT.startLevel(w.level, w.seed + 1, false);
  else if (action.indexOf('level:') === 0)
    DT.startLevel(parseInt(action.slice(6), 10), 1 + Math.floor(w.t) % 997, false);
};
DT.bindInput = function (canvas) {
  function toGame(ev) {
    var r = canvas.getBoundingClientRect();
    return {
      x: (ev.clientX - r.left) * DT.W / r.width,
      y: (ev.clientY - r.top) * DT.H / r.height
    };
  }
  canvas.addEventListener('pointerdown', function (ev) {
    var p = toGame(ev), w = DT.world;
    DT.sound.unlock();
    for (var i = DT.buttons.length - 1; i >= 0; i--) {
      var b = DT.buttons[i];
      if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
        DT.sound.click(); DT.act(b.action); return;
      }
    }
    if (w.screen !== 'playing') return;
    var panels = [DT.PANEL_AX, DT.PANEL_BX];
    for (i = 0; i < 2; i++) {
      var lx = p.x - panels[i], ly = p.y - DT.PANEL_Y;
      if (lx >= 0 && lx <= DT.PANEL_W && ly >= 0 && ly <= DT.PANEL_H) {
        w.cursor = { panel: i, x: lx, y: ly, visible: false };
        DT.guess(i, lx, ly);
        return;
      }
    }
  });
  window.addEventListener('keydown', function (ev) {
    var w = DT.world, k = ev.key;
    DT.sound.unlock();
    if (k === 'Tab') { ev.preventDefault(); w.cursor.panel = 1 - w.cursor.panel; w.cursor.visible = true; }
    else if (k === 'h' || k === 'H') DT.useHint();
    else if (k === 'm' || k === 'M') DT.act('mute');
    else if (k === 'p' || k === 'P' || k === 'Escape') DT.act('pause');
    else if ((k === 'Enter' || k === ' ') && w.screen === 'playing' && w.cursor.visible) {
      ev.preventDefault(); DT.guess(w.cursor.panel, w.cursor.x, w.cursor.y);
    } else if (w.screen === 'playing') {
      var step = ev.shiftKey ? 42 : 16, moved = true;
      if (k === 'ArrowLeft' || k === 'a' || k === 'A') w.cursor.x -= step;
      else if (k === 'ArrowRight' || k === 'd' || k === 'D') w.cursor.x += step;
      else if (k === 'ArrowUp' || k === 'w' || k === 'W') w.cursor.y -= step;
      else if (k === 'ArrowDown' || k === 's' || k === 'S') w.cursor.y += step;
      else moved = false;
      if (moved) {
        ev.preventDefault(); w.cursor.visible = true;
        w.cursor.x = Math.max(8, Math.min(DT.PANEL_W - 8, w.cursor.x));
        w.cursor.y = Math.max(8, Math.min(DT.PANEL_H - 8, w.cursor.y));
      }
    }
  });
};
