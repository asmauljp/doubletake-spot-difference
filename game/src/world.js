'use strict';
/* Game state and rules: levels, recorded mutations, scoring, timer,
   hearts, hints, streaks, particles and saved stars. */
DT.world = {
  screen: 'title', /* title | playing | paused | complete | gameover | campaign */
  level: 0, seed: 1, objects: [], diffs: [], found: [],
  score: 0, streak: 0, bestStreak: 0, hearts: DT.HEARTS, hints: DT.HINTS_PER_LEVEL,
  timeLeft: 0, timeTotal: 0, mistakes: 0, hintsUsed: 0,
  hintIdx: -1, hintUntil: 0, feedback: '', feedbackUntil: 0,
  marks: [], particles: [], shakeUntil: 0, t: 0,
  cursor: { panel: 0, x: 298, y: 280, visible: false },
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
var MUT_TYPES = ['color', 'hide', 'detail', 'shift', 'scale', 'pattern'];
var ALT_COLORS = ['#19d3c5', '#e84f5e', '#ffb52e', '#57b84e', '#b06ae8', '#3f9de8', '#ff7a59'];
DT.startLevel = function (levelIdx, seed, keepScore) {
  var w = DT.world, meta = DT.LEVELS[levelIdx];
  w.level = levelIdx; w.seed = seed || 1;
  w.objects = DT.sceneObjects(meta.id);
  var rng = DT.mulberry32(9000 + levelIdx * 131 + w.seed * 17);
  var eligible = DT.shuffle(rng, w.objects.filter(function (o) { return o.mut; }));
  w.diffs = [];
  for (var i = 0; i < eligible.length && w.diffs.length < meta.diffs; i++) {
    var o = eligible[i], ok = true;
    for (var j = 0; j < w.diffs.length; j++) {
      var d = w.diffs[j];
      if (Math.hypot(d.x - o.x, d.y - o.y) < 78) { ok = false; break; }
    }
    if (!ok) continue;
    var type = MUT_TYPES[w.diffs.length % MUT_TYPES.length];
    /* Only small things may vanish; big silhouettes stay put (fair, not obvious). */
    var hideable = ['leaf', 'flower', 'key', 'tool', 'cup', 'bell', 'mushroom',
      'butterfly', 'bird', 'pigeon', 'star', 'stone', 'wreath', 'lantern'];
    if (type === 'hide' && hideable.indexOf(o.kind) < 0) type = 'detail';
    w.diffs.push({
      obj: o, x: o.x, y: o.y, r: DT.CLICK_R, type: type,
      altColor: DT.pick(rng, ALT_COLORS)
    });
  }
  w.found = w.diffs.map(function () { return false; });
  if (!keepScore) w.score = 0;
  w.streak = 0; w.bestStreak = 0; w.hearts = DT.HEARTS;
  w.hints = DT.HINTS_PER_LEVEL; w.hintsUsed = 0; w.mistakes = 0;
  w.timeLeft = meta.time; w.timeTotal = meta.time;
  w.hintIdx = -1; w.marks = []; w.particles = [];
  w.feedback = 'Find ' + meta.diffs + ' differences!';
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
    else if (d.type === 'shift') { copy.x += 17; copy.y -= 11; }
    else if (d.type === 'scale') { copy.s = (o.s || 1) * 1.24; copy.rot = (o.rot || 0) + 0.3; }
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
/* One guess at panel-local (x,y) on panel 0/1. Returns 'hit'|'miss'|'done'. */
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
  w.screen = w.level >= DT.LEVELS.length - 1 ? 'campaign' : 'complete';
  DT.sound.win();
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
