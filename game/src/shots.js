'use strict';
/* Screenshot autopilot: ?shot=atelier|vineyard|oasis|complete&seed=N
   Drives the real guess/hint/verdict pipeline with fixed steps,
   stages the loupe on the cover and the blink comparator on the
   vineyard, then freezes the clock so captures are deterministic. */
DT.runShot = function (name, seed) {
  var w = DT.world;
  w.muted = true; w.t = 12.75;
  function findNext(panel) {
    for (var i = 0; i < w.diffs.length; i++)
      if (!w.found[i]) { DT.guess(panel, w.diffs[i].x, w.diffs[i].y); return; }
  }
  if (name === 'atelier') {
    /* cover: clockmaker + hero clock, 3 found / 4 left, and the
       2.5x loupe staged over a SUPPORTING shelf object on panel B
       so both hero dials stay whole and the twins read identical */
    DT.startLevel(2, seed, false, { mode: 'classic', variant: 0 });
    findNext(0); findNext(1); findNext(0);
    w.score = 1180; w.streak = 3; w.bestStreak = 3;
    w.timeLeft = 112; w.feedback = 'Found it! +140'; w.feedbackUntil = w.t + 9;
    w.loupe.enabled = true;
    DT.moveLoupe(DT.PANEL_BX + 300, DT.PANEL_Y + 358);
  } else if (name === 'vineyard') {
    /* blink mode at dusk: comparator held, label showing, panel B
       caught on its mutated frame between flashes */
    DT.startLevel(0, seed, false, { mode: 'blink', variant: 2 });
    findNext(0); findNext(1);
    w.score = 360; w.streak = 2; w.bestStreak = 2; w.timeLeft = 148;
    w.cursor.visible = false;
    DT.setBlink(true);
    w.feedback = 'Blink-compare: hold B'; w.feedbackUntil = w.t + 9;
  } else if (name === 'oasis') {
    /* midnight variant, 5 found / 2 left, hint ring on a real
       visible object (never an empty patch of dune) */
    DT.startLevel(3, seed, false, { mode: 'classic', variant: 3 });
    for (var i = 0; i < 5; i++) findNext(i % 2);
    w.hearts = 2; w.mistakes = 1; w.streak = 4; w.bestStreak = 5;
    w.score = 2140; w.timeLeft = 41;
    DT.useHint(); w.score = 2140;
    var visibleKinds = ['tent', 'camel', 'lantern', 'jar', 'fire', 'flag', 'flower'];
    for (i = 0; i < w.diffs.length; i++) {
      if (!w.found[i] && visibleKinds.indexOf(w.diffs[i].obj.kind) >= 0) {
        w.hintIdx = i; break;
      }
    }
    w.hintUntil = w.t + 9;
    w.feedback = 'Hint! -50'; w.feedbackUntil = w.t + 9;
  } else if (name === 'complete') {
    /* dusk station, all 7 slips found and the verdict delivered:
       suspect accused correctly, bonus on the card */
    DT.startLevel(5, seed, false, { mode: 'classic', variant: 2 });
    w.score = 3260;
    for (var j = 0; j < 7; j++) findNext(j % 2);
    w.timeLeft = 58; w.mistakes = 0; w.hintsUsed = 0;
    DT.pickVerdict(w.verdict.culprit);
    w.lastStars = 3; w.lastBonus = 290; w.score = 4650; w.bestStreak = 7;
    w.feedback = 'Verdict delivered!'; w.feedbackUntil = w.t + 9;
  } else {
    return false;
  }
  w.particles = [];
  w.frozen = true;
  window.__shotReady = true;
  return true;
};
