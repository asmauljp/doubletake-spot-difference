'use strict';
/* Deterministic seeded randomness (mulberry32) so scenes, mutations and
   screenshot autopilots are identical on every run and both panels match. */
DT.mulberry32 = function (seed) {
  var a = (seed >>> 0) || 1;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
DT.pick = function (rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; };
DT.shuffle = function (rng, arr) {
  var out = arr.slice();
  for (var i = out.length - 1; i > 0; i--) {
    var j = Math.floor(rng() * (i + 1));
    var t = out[i]; out[i] = out[j]; out[j] = t;
  }
  return out;
};
DT.range = function (rng, lo, hi) { return lo + rng() * (hi - lo); };
