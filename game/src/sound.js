'use strict';
/* WebAudio blips: rising chime per streak, soft thud, hint sparkle, fanfare.
   Created lazily on first user gesture; silent when muted or unavailable. */
DT.sound = (function () {
  var ctx = null;
  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    } catch (e) { return null; }
    return ctx;
  }
  function tone(freq, dur, type, vol, delay) {
    if (DT.world.muted) return;
    var ac = ensure(); if (!ac) return;
    var t0 = ac.currentTime + (delay || 0);
    var osc = ac.createOscillator(), gain = ac.createGain();
    osc.type = type || 'sine'; osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(vol || 0.16, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(gain); gain.connect(ac.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.02);
  }
  return {
    unlock: function () { ensure(); },
    found: function (streak) {
      var base = 523 * Math.pow(1.059, Math.min(streak, 10));
      tone(base, 0.16, 'sine', 0.18);
      tone(base * 1.5, 0.22, 'sine', 0.15, 0.07);
    },
    miss: function () { tone(150, 0.2, 'triangle', 0.2); tone(105, 0.26, 'triangle', 0.16, 0.05); },
    hint: function () { tone(1180, 0.14, 'sine', 0.12); tone(1560, 0.2, 'sine', 0.1, 0.09); },
    click: function () { tone(720, 0.06, 'sine', 0.08); },
    win: function () {
      var notes = [523, 659, 784, 1046];
      for (var i = 0; i < notes.length; i++) tone(notes[i], 0.34, 'sine', 0.16, i * 0.13);
    },
    over: function () { tone(392, 0.3, 'triangle', 0.16); tone(311, 0.42, 'triangle', 0.16, 0.18); }
  };
})();
