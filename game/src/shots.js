'use strict';
/* Screenshot autopilot: ?shot=atelier|vineyard|oasis|complete&seed=N
   Drives the real guess/hint pipeline with fixed steps, then freezes the
   clock so every capture is deterministic. */
DT.runShot = function (name, seed) {
  var w = DT.world;
  w.muted = true; w.t = 12.4;
  function findNext(panel) {
    for (var i = 0; i < w.diffs.length; i++)
      if (!w.found[i]) { DT.guess(panel, w.diffs[i].x, w.diffs[i].y); return; }
  }
  if (name === 'atelier') {
    DT.startLevel(2, seed, false);
    findNext(0); findNext(1); findNext(0);
    w.score = 1180; w.streak = 3; w.bestStreak = 3;
    w.timeLeft = 112; w.feedback = 'Found it! +140'; w.feedbackUntil = w.t + 9;
  } else if (name === 'vineyard') {
    DT.startLevel(0, seed, false);
    findNext(0); findNext(1);
    w.score = 360; w.streak = 2; w.bestStreak = 2; w.timeLeft = 128;
    w.cursor = { panel: 0, x: 318, y: 356, visible: true };
    w.feedback = 'Found it! +120'; w.feedbackUntil = w.t + 9;
  } else if (name === 'oasis') {
    DT.startLevel(3, seed, false);
    for (var i = 0; i < 6; i++) findNext(i % 2);
    w.hearts = 2; w.mistakes = 1; w.streak = 4; w.bestStreak = 5;
    w.score = 2140; w.timeLeft = 41;
    DT.useHint(); w.score = 2140;
    w.hintUntil = w.t + 9;
    w.feedback = 'Hint! -50'; w.feedbackUntil = w.t + 9;
  } else if (name === 'complete') {
    DT.startLevel(5, seed, false);
    w.score = 3260;
    for (var j = 0; j < 10; j++) findNext(j % 2);
    w.timeLeft = 58; w.mistakes = 0; w.hintsUsed = 0;
    w.lastStars = 3; w.lastBonus = 290; w.score = 4650; w.bestStreak = 10;
    /* finishLevel already set the real campaign-complete screen */
  } else {
    return false;
  }
  w.particles = [];
  w.frozen = true;
  window.__shotReady = true;
  return true;
};
