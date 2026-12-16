'use strict';
/* Boot: size the canvas to the window (keeping 1280x720 logic), run the
   fixed-step loop, or freeze on a screenshot scene when ?shot= is given. */
(function () {
  var canvas = document.getElementById('game');
  var g = canvas.getContext('2d');
  function fit() {
    var scale = Math.min(window.innerWidth / DT.W, window.innerHeight / DT.H);
    canvas.style.width = Math.floor(DT.W * scale) + 'px';
    canvas.style.height = Math.floor(DT.H * scale) + 'px';
  }
  window.addEventListener('resize', fit);
  fit();
  DT.loadSave();
  DT.bindInput(canvas);
  var params = new URLSearchParams(window.location.search);
  var shot = params.get('shot');
  if (shot && DT.runShot(shot, parseInt(params.get('seed') || '1', 10))) {
    DT.draw(g);
    return;
  }
  var last = null;
  function frame(now) {
    if (last === null) last = now;
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    DT.tick(dt);
    DT.draw(g);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
