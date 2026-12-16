'use strict';
/* Game state and rules: plates (diorama x variant), recorded
   mutations, scoring, timer, hearts, hints, streaks, particles,
   saved stars — plus the three signature systems: the loupe (a
   2.5x magnifier that follows the pointer), the blink comparator
   (hold to flash the right panel back to the left picture), and
   the verdict (accuse whoever changed the scene). */
DT.world = {
  screen: 'title', /* title|playing|paused|verdict|complete|gameover|campaign */
  level: 0, variant: 0, mode: 'classic', seed: 1,
  objects: [], diffs: [], found: [],
  score: 0, streak: 0, bestStreak: 0, hearts: DT.HEARTS, hints: DT.HINTS_PER_LEVEL,
  timeLeft: 0, timeTotal: 0, mistakes: 0, hintsUsed: 0,
  hintIdx: -1, hintUntil: 0, feedback: '', feedbackUntil: 0,
  marks: [], particles: [], shakeUntil: 0, t: 0,
  cursor: { panel: 0, x: 298, y: 280, visible: false },
  /* loupe state: pointer position in game coords + which panel */
  loupe: { x: 0, y: 0, panel: 0, visible: false, enabled: true, zoom: DT.LOUPE_ZOOM },
  /* blink comparator state: held = right panel flashes to picture A */
  blinkHeld: false,
  /* verdict state for the finished plate */
  verdict: { suspects: [], culprit: 0, clue: '', pick: -1, correct: false, bonus: 0 },
  stars: [0, 0, 0, 0, 0, 0], bestScore: 0, muted: false, frozen: false
};
DT.loadSave = function () {
  try {
    var raw = localStorage.getItem('doubletake-save');
    if (raw) {
      var s = JSON.parse(raw);
      if (s.stars) DT.world.stars = s.stars;
      if (s.bestScore) DT.world.bestScore = s.bestScore;
      if (s.muted) DT.world.muted = true;
    }
  } catch (e) { /* storage unavailable: play without saving */ }
};
DT.saveSave = function () {
  try {
    localStorage.setItem('doubletake-save', JSON.stringify({
      stars: DT.world.stars, bestScore: DT.world.bestScore, muted: DT.world.muted
    }));
  } catch (e) { /* ignore */ }
};
/* Fair mutations only. Each scene curates a pool of objects tagged with
   the one mutation that suits them (o.mutType): a scarf changes to a
   cousin colour, a candle goes out, a gear loses a tooth, a book
   leaves the pile. Nothing flips green-to-pink, nothing balloons in
   size, no hero silhouette vanishes — a difference should reward
   looking, not announce itself across the room. */
DT.familyColor = function (hex) {
  /* Rotate the hue ~34 degrees, keep saturation/lightness: the new
     colour is plainly a cousin of the old one. */
  var n = parseInt(hex.slice(1), 16);
  var r = ((n >> 16) & 255) / 255, gg = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  var mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), d = mx - mn;
  var h = 0, l = (mx + mn) / 2, s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (d !== 0) {
    if (mx === r) h = ((gg - b) / d) % 6;
    else if (mx === gg) h = (b - r) / d + 2;
    else h = (r - gg) / d + 4;
    h *= 60; if (h < 0) h += 360;
  }
  h = (h + 34) % 360;
  var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1));
  var m = l - c / 2, rgb;
  if (h < 60) rgb = [c, x, 0]; else if (h < 120) rgb = [x, c, 0];
  else if (h < 180) rgb = [0, c, x]; else if (h < 240) rgb = [0, x, c];
  else if (h < 300) rgb = [x, 0, c]; else rgb = [c, 0, x];
  function hex2(v) {
    var t = Math.round((v + m) * 255).toString(16);
    return t.length < 2 ? '0' + t : t;
  }
  return '#' + hex2(rgb[0]) + hex2(rgb[1]) + hex2(rgb[2]);
};
/* The daily plate: one diorama, variant and seed dealt from the
   calendar date, identical for every player that day. */
DT.dailyPlate = function (date) {
  var d = date || new Date();
  var stamp = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  var rng = DT.mulberry32(stamp);
  return {
    level: Math.floor(rng() * DT.LEVELS.length),
    variant: Math.floor(rng() * DT.VARIANTS.length),
    seed: stamp % 100000
  };
};
DT.startLevel = function (levelIdx, seed, keepScore, opts) {
  opts = opts || {};
  var w = DT.world, meta = DT.LEVELS[levelIdx];
  w.level = levelIdx; w.seed = seed || 1;
  w.variant = opts.variant != null ? opts.variant : (w.variant || 0);
  if (opts.mode) w.mode = opts.mode;
  var mode = DT.modeById(w.mode);
  w.objects = DT.sceneObjects(meta.id);
  var rng = DT.mulberry32(9000 + levelIdx * 131 + w.seed * 17 + w.variant * 977);
  /* Curated pool first (tagged in scenes.js); fall back to any mutable
     object with a gentle detail change if a scene ever runs short. */
  var pool = DT.shuffle(rng, w.objects.filter(function (o) { return o.mutType; }));
  var spare = DT.shuffle(rng, w.objects.filter(function (o) {
    return o.mut && !o.mutType;
  }));
  var eligible = pool.concat(spare);
  w.diffs = [];
  for (var i = 0; i < eligible.length && w.diffs.length < meta.diffs; i++) {
    var o = eligible[i], ok = true;
    for (var j = 0; j < w.diffs.length; j++) {
      var d = w.diffs[j];
      if (Math.hypot(d.x - o.x, d.y - o.y) < 72) { ok = false; break; }
    }
    if (!ok) continue;
    w.diffs.push({
      obj: o, x: o.x, y: o.y, r: Math.max(DT.CLICK_R, (o.s || 1) * 24),
      type: o.mutType || 'detail',
      altColor: DT.familyColor(o.c || '#c8552e')
    });
  }
  w.found = w.diffs.map(function () { return false; });
  if (!keepScore) w.score = 0;
  w.streak = 0; w.bestStreak = 0; w.hearts = DT.HEARTS;
  w.hints = mode.hints; w.hintsUsed = 0; w.mistakes = 0;
  w.timeLeft = meta.time + mode.timeBonus;
  w.timeTotal = w.timeLeft;
  w.hintIdx = -1; w.marks = []; w.particles = [];
  w.blinkHeld = false;
  w.loupe.visible = false;
  w.loupe.enabled = mode.loupe;
  /* Deal the verdict: culprit + clue from the plate seed. */
  var suspects = DT.SUSPECTS[meta.id];
  var culprit = Math.abs(w.seed * 7 + levelIdx * 3 + w.variant * 5) % suspects.length;
  w.verdict = {
    suspects: suspects, culprit: culprit, clue: suspects[culprit].clue,
    pick: -1, correct: false, bonus: 0
  };
  w.feedback = 'Find ' + meta.diffs + ' slips — then name the culprit!';
  w.feedbackUntil = w.t + 3;
  w.cursor = { panel: 0, x: 298, y: 280, visible: false };
  w.screen = 'playing';
};
/* The right panel's copy of an object, with its mutation applied. */
DT.mutatedCopy = function (o) {
  var w = DT.world;
  for (var i = 0; i < w.diffs.length; i++) {
    var d = w.diffs[i];
    if (d.obj !== o) continue;
    if (d.type === 'hide') return null;
    var copy = {};
    for (var k in o) copy[k] = o[k];
    if (d.type === 'color') copy.c = d.altColor;
    else if (d.type === 'detail' || d.type === 'pattern') copy.alt = true;
    else if (d.type === 'shift') { copy.x += 11; copy.y -= 7; }
    else if (d.type === 'scale') { copy.s = (o.s || 1) * 1.1; copy.rot = (o.rot || 0) + 0.07; }
    return copy;
  }
  return o;
};
DT.remaining = function () {
  return DT.world.found.filter(function (f) { return !f; }).length;
};
DT.burst = function (panel, x, y) {
  var w = DT.world, rng = DT.mulberry32(Math.floor(x * 7 + y * 13 + w.t * 60));
  for (var i = 0; i < 22; i++) {
    var a = rng() * 6.2832, sp = 40 + rng() * 130;
    w.particles.push({
      panel: panel, x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60,
      life: 0.75, max: 0.75, col: ['#ffb52e', '#19d3c5', '#fff3c4', '#ff7a59'][i % 4]
    });
  }
};
/* One guess at panel-local (x,y) on panel 0/1. Clicking through the
   loupe lands here too: the lens is centred on the pointer, so the
   magnified point and the guessed point are the same. */
DT.guess = function (panel, x, y) {
  var w = DT.world;
  if (w.screen !== 'playing') return 'done';
  for (var i = 0; i < w.diffs.length; i++) {
    if (w.found[i]) continue;
    var d = w.diffs[i];
    if (Math.hypot(d.x - x, d.y - y) <= d.r) {
      w.found[i] = true; w.streak++;
      w.bestStreak = Math.max(w.bestStreak, w.streak);
      var gain = 100 + (w.streak - 1) * 20;
      w.score += gain;
      w.feedback = 'Found it! +' + gain;
      w.feedbackUntil = w.t + 1.6;
      DT.burst(0, d.x, d.y); DT.burst(1, d.x, d.y);
      DT.sound.found(w.streak);
      if (DT.remaining() === 0) DT.finishLevel();
      return 'hit';
    }
  }
  w.mistakes++; w.streak = 0; w.hearts--;
  w.timeLeft = Math.max(0, w.timeLeft - 5);
  w.marks.push({ panel: panel, x: x, y: y, until: w.t + 0.8 });
  w.shakeUntil = w.t + 0.32;
  w.feedback = 'Not there  -5s';
  w.feedbackUntil = w.t + 1.6;
  DT.sound.miss();
  if (w.hearts <= 0 || w.timeLeft <= 0) { w.screen = 'gameover'; DT.sound.over(); }
  return 'miss';
};
DT.useHint = function () {
  var w = DT.world;
  if (w.screen !== 'playing' || w.hints <= 0) return false;
  var open = [];
  for (var i = 0; i < w.diffs.length; i++) if (!w.found[i]) open.push(i);
  if (!open.length) return false;
  w.hintIdx = open[Math.floor((w.t * 7 + w.hintsUsed * 3) % open.length)];
  w.hintUntil = w.t + 1.2;
  w.hints--; w.hintsUsed++;
  w.score = Math.max(0, w.score - 50);
  w.feedback = 'Hint! -50';
  w.feedbackUntil = w.t + 1.6;
  DT.sound.hint();
  return true;
};
/* Blink comparator: while held, the right panel flashes between the
   mutated picture and the original, so changed details jump. The
   phase flips ~3x a second; release and picture B returns. */
DT.blinkShowingOriginal = function () {
  var w = DT.world;
  if (!w.blinkHeld || !DT.modeById(w.mode).blink) return false;
  return Math.floor(w.t * 2.8) % 2 === 0;
};
DT.setBlink = function (held) {
  var w = DT.world;
  w.blinkHeld = !!held && DT.modeById(w.mode).blink && w.screen === 'playing';
  return w.blinkHeld;
};
/* Loupe: track the pointer over either panel; the renderer draws a
   real 2.5x zoom of that panel's scene inside the lens. */
DT.moveLoupe = function (gx, gy) {
  var w = DT.world, panels = [DT.PANEL_AX, DT.PANEL_BX];
  w.loupe.x = gx; w.loupe.y = gy;
  w.loupe.visible = false;
  if (!w.loupe.enabled || w.screen !== 'playing') return false;
  for (var i = 0; i < 2; i++) {
    var lx = gx - panels[i], ly = gy - DT.PANEL_Y;
    if (lx >= 0 && lx <= DT.PANEL_W && ly >= 0 && ly <= DT.PANEL_H) {
      w.loupe.panel = i; w.loupe.visible = true;
      return true;
    }
  }
  return false;
};
DT.levelStars = function () {
  var w = DT.world;
  var frac = w.timeTotal ? w.timeLeft / w.timeTotal : 0;
  if (w.mistakes === 0 && w.hintsUsed === 0 && frac > 0.25) return 3;
  if (w.mistakes <= 1 && frac > 0.1) return 2;
  return 1;
};
DT.finishLevel = function () {
  var w = DT.world;
  var bonus = Math.round(w.timeLeft) * 5;
  w.score += bonus;
  w.lastBonus = bonus;
  w.lastStars = DT.levelStars();
  if (w.lastStars > w.stars[w.level]) w.stars[w.level] = w.lastStars;
  if (w.score > w.bestScore) w.bestScore = w.score;
  DT.saveSave();
  w.blinkHeld = false;
  /* Every plate ends in a verdict before the result card. */
  w.screen = 'verdict';
  DT.sound.win();
};
/* Accuse a suspect. Correct: +300 and the result card celebrates;
   wrong: no bonus, and the card names who really did it. */
DT.pickVerdict = function (idx) {
  var w = DT.world, v = w.verdict;
  if (w.screen !== 'verdict' || idx < 0 || idx >= v.suspects.length) return false;
  v.pick = idx;
  v.correct = idx === v.culprit;
  v.bonus = v.correct ? 300 : 0;
  w.score += v.bonus;
  if (w.score > w.bestScore) w.bestScore = w.score;
  DT.saveSave();
  w.screen = (w.level >= DT.LEVELS.length - 1 && w.mode !== 'daily')
    ? 'campaign' : 'complete';
  if (v.correct) DT.sound.found(5); else DT.sound.miss();
  return v.correct;
};
DT.tick = function (dt) {
  var w = DT.world;
  if (w.frozen) return;
  w.t += dt;
  if (w.screen === 'playing') {
    w.timeLeft -= dt;
    if (w.timeLeft <= 0) {
      w.timeLeft = 0; w.screen = 'gameover'; DT.sound.over();
    }
  }
  for (var i = w.particles.length - 1; i >= 0; i--) {
    var p = w.particles[i];
    p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt;
    if (p.life <= 0) w.particles.splice(i, 1);
  }
  w.marks = w.marks.filter(function (m) { return m.until > w.t; });
};
