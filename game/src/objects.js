'use strict';
/* Object primitives: one painter per kind of small detailed thing.
   A scene is a list of these; both panels run the same painter, so the
   only differences are the recorded mutations. o = {kind,x,y,s,c,c2,v,rot,alt}
   Coordinates are panel-local (596x560), s is a scale around 1. */
DT.circ = function (g, x, y, r, fill) {
  g.beginPath(); g.arc(x, y, r, 0, 6.2832);
  if (fill) { g.fillStyle = fill; g.fill(); }
};
DT.ell = function (g, x, y, rx, ry, fill, rot) {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot || 0, 0, 6.2832);
  if (fill) { g.fillStyle = fill; g.fill(); }
};
DT.rr = function (g, x, y, w, h, r, fill) {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r); g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
};
DT.tri = function (g, x1, y1, x2, y2, x3, y3, fill) {
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineTo(x3, y3); g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
};
DT.ln = function (g, x1, y1, x2, y2, w, col) {
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2);
  g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.stroke();
};
DT.shadow = function (g, x, y, rx) {
  DT.ell(g, x, y, rx, rx * 0.26, 'rgba(20,10,4,0.28)');
};
DT.shade = function (hex, f) { /* darken/lighten a #rrggbb colour */
  var n = parseInt(hex.slice(1), 16);
  var r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * f)));
  var gg = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * f)));
  var b = Math.min(255, Math.max(0, Math.round((n & 255) * f)));
  return 'rgb(' + r + ',' + gg + ',' + b + ')';
};

DT.drawObject = function (g, o, t) {
  var s = o.s || 1, c = o.c || '#c8552e', c2 = o.c2 || '#f2d492', v = o.v || 0;
  g.save(); g.translate(o.x, o.y); g.rotate(o.rot || 0); g.scale(s, s);
  var bob = Math.sin(t * 2 + (o.x + o.y) * 0.05) * 1.6; /* shared ambient motion */
  switch (o.kind) {
  case 'clock': case 'clockSq': {
    DT.shadow(g, 2, 30, 26);
    if (o.kind === 'clock') { DT.circ(g, 0, 0, 27, DT.shade(c, 0.62)); DT.circ(g, 0, 0, 23, c); }
    else { DT.rr(g, -25, -27, 50, 54, 7, DT.shade(c, 0.62)); DT.rr(g, -21, -23, 42, 46, 5, c); }
    DT.circ(g, 0, 0, 18.5, '#fdf3d8');
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      DT.circ(g, Math.sin(a) * 15, -Math.cos(a) * 15, i % 3 === 0 ? 1.9 : 1.1, '#5a3d22');
    }
    var hh = ((v * 1.7 + (o.alt ? 2.6 : 0)) % 12) * Math.PI / 6;
    var mh = ((v * 4.3 + (o.alt ? 5.1 : 0)) % 12) * Math.PI / 6;
    DT.ln(g, 0, 0, Math.sin(hh) * 10, -Math.cos(hh) * 10, 3.4, '#33241a');
    DT.ln(g, 0, 0, Math.sin(mh) * 15, -Math.cos(mh) * 15, 2.2, '#33241a');
    DT.circ(g, 0, 0, 2.6, c2);
    if (o.kind === 'clock') DT.circ(g, 0, -29, 4, c2); /* hanging loop */
    break; }
  case 'gear': {
    g.rotate(t * 0.25 * (v % 2 ? -1 : 1) + v);
    for (var gi = 0; gi < 8; gi++) {
      g.save(); g.rotate(gi * Math.PI / 4);
      DT.rr(g, -4.5, -30, 9, 13, 2, c); g.restore();
    }
    DT.circ(g, 0, 0, 22, c); DT.circ(g, 0, 0, 15, DT.shade(c, 0.78));
    DT.circ(g, 0, 0, 7, '#2c1d12'); DT.circ(g, 0, 0, 3.4, c2);
    for (var gj = 0; gj < 4; gj++) {
      var ga = gj * Math.PI / 2 + 0.4;
      DT.circ(g, Math.cos(ga) * 11, Math.sin(ga) * 11, 3, '#2c1d12');
    }
    break; }
  case 'lamp': { /* hanging workshop lamp with warm glow */
    DT.ln(g, 0, -46, 0, -14, 2.4, '#2c1d12');
    var glow = g.createRadialGradient(0, 6, 2, 0, 6, 52);
    glow.addColorStop(0, 'rgba(255,196,86,0.55)'); glow.addColorStop(1, 'rgba(255,196,86,0)');
    g.fillStyle = glow; g.beginPath(); g.arc(0, 6, 52, 0, 6.2832); g.fill();
    DT.tri(g, -20, 2, 20, 2, 7, -16, c); DT.rr(g, -20, 0, 40, 5, 2, DT.shade(c, 0.7));
    DT.circ(g, 0, 9, 7.5, o.alt ? '#8a7a5c' : '#ffd977');
    DT.circ(g, -2, 6, 2.4, '#fff6d8');
    break; }
  case 'lantern': {
    var lg = g.createRadialGradient(0, 0, 2, 0, 0, 40);
    lg.addColorStop(0, 'rgba(255,190,80,0.5)'); lg.addColorStop(1, 'rgba(255,190,80,0)');
    g.fillStyle = lg; g.beginPath(); g.arc(0, 0, 40, 0, 6.2832); g.fill();
    DT.rr(g, -11, -17, 22, 34, 6, DT.shade(c, 0.6));
    DT.rr(g, -8, -13, 16, 26, 4, o.alt ? '#7d6c50' : '#ffcf6e');
    DT.ln(g, 0, -13, 0, 13, 2, DT.shade(c, 0.6));
    DT.circ(g, 0, -21, 4.5, 'rgba(0,0,0,0)');
    g.beginPath(); g.arc(0, -21, 4.5, 0, 6.2832); g.lineWidth = 2.2; g.strokeStyle = c; g.stroke();
    break; }
  case 'key': {
    g.rotate(0.7 + v * 0.3);
    g.beginPath(); g.arc(-13, 0, 8, 0, 6.2832); g.lineWidth = 4.6; g.strokeStyle = c; g.stroke();
    DT.ln(g, -6, 0, 20, 0, 4.6, c);
    DT.ln(g, 13, 0, 13, 8, 4, c); DT.ln(g, 20, 0, 20, 10, 4, c);
    break; }
  case 'tool': { /* wrench */
    g.rotate(-0.6 + v * 0.25);
    DT.rr(g, -4, -6, 8, 34, 3.5, c);
    g.beginPath(); g.arc(0, -13, 10, 0.7, 5.6); g.lineWidth = 7; g.strokeStyle = c; g.stroke();
    DT.circ(g, 0, 22, 2.6, '#2c1d12');
    break; }
  case 'hourglass': {
    DT.rr(g, -13, -24, 26, 5, 2, c); DT.rr(g, -13, 19, 26, 5, 2, c);
    DT.tri(g, -10, -19, 10, -19, 0, 0, 'rgba(220,235,240,0.75)');
    DT.tri(g, -10, 19, 10, 19, 0, 0, 'rgba(220,235,240,0.75)');
    DT.tri(g, -6, -19, 6, -19, 0, -4, c2);
    DT.tri(g, -7, 19, 7, 19, 0, 9, c2);
    break; }
  case 'bell': {
    DT.shadow(g, 0, 18, 15);
    g.beginPath(); g.moveTo(-13, 12); g.quadraticCurveTo(-12, -12, 0, -15);
    g.quadraticCurveTo(12, -12, 13, 12); g.closePath(); g.fillStyle = c; g.fill();
    DT.rr(g, -15, 11, 30, 5, 2.4, DT.shade(c, 0.72));
    DT.circ(g, 0, 19, 3.6, DT.shade(c, 0.55)); DT.circ(g, 0, -17, 3.4, c2);
    DT.ell(g, -5, -4, 3.4, 8, 'rgba(255,255,255,0.35)', 0.3);
    break; }
  case 'candle': {
    var cg = g.createRadialGradient(0, -18, 1, 0, -18, 30);
    cg.addColorStop(0, 'rgba(255,180,70,0.55)'); cg.addColorStop(1, 'rgba(255,180,70,0)');
    g.fillStyle = cg; g.beginPath(); g.arc(0, -18, 30, 0, 6.2832); g.fill();
    DT.rr(g, -6, -8, 12, 28, 3, c);
    DT.ell(g, 0, -8, 6, 2.6, DT.shade(c, 1.12));
    var fl = 1 + Math.sin(t * 9 + v * 3) * 0.14;
    DT.ell(g, 0, -16 * fl, 3.6, 7.5 * fl, o.alt ? '#9a8a70' : '#ffb52e');
    DT.ell(g, 0, -13 * fl, 1.8, 4 * fl, '#fff3c4');
    DT.ell(g, 0, 21, 11, 3.4, DT.shade(c, 0.7));
    break; }
  case 'bottle': {
    DT.shadow(g, 0, 24, 11);
    DT.rr(g, -8, -6, 16, 30, 5, c);
    DT.rr(g, -3.4, -22, 6.8, 18, 3, c);
    DT.rr(g, -4.4, -26, 8.8, 6, 2, c2);
    DT.rr(g, -6, 2, 12, 13, 2, '#f7ead2');
    DT.circ(g, 0, 8.5, 3.4, o.alt ? '#7a4a2a' : c);
    DT.rr(g, -6.4, -4, 3, 24, 1.5, 'rgba(255,255,255,0.4)');
    break; }
  case 'cup': {
    DT.shadow(g, 0, 14, 14);
    DT.rr(g, -12, -10, 24, 22, 4, c);
    g.beginPath(); g.arc(15, 0, 7, -1.2, 1.2); g.lineWidth = 4; g.strokeStyle = c; g.stroke();
    DT.ell(g, 0, -10, 12, 3.6, '#5a3520');
    if (o.alt) { DT.circ(g, -4, 2, 3, c2); DT.circ(g, 5, 2, 3, c2); }
    else DT.rr(g, -12, -2, 24, 4.6, 2, c2);
    break; }
  case 'book': {
    DT.shadow(g, 0, 17, 16);
    DT.rr(g, -13, -18, 26, 36, 3, DT.shade(c, 0.7));
    DT.rr(g, -10, -18, 23, 36, 3, c);
    DT.rr(g, -6, -13, 15, 4.6, 2, c2);
    DT.circ(g, 1.5, 2, 5.4, c2); DT.circ(g, 1.5, 2, 2.6, c);
    DT.rr(g, -6, 11, 15, 3.4, 1.6, c2);
    break; }
  case 'books': { /* leaning stack of three */
    DT.shadow(g, 0, 20, 24);
    var cols = [c, c2, o.alt ? '#3f7d8c' : '#8c3f5a'];
    for (var bi = 0; bi < 3; bi++) {
      g.save(); g.translate(0, 13 - bi * 11); g.rotate((bi - 1) * 0.05);
      DT.rr(g, -22 + bi * 2, -6, 44 - bi * 4, 11, 2.6, cols[bi]);
      DT.rr(g, -19 + bi * 2, -3.4, 38 - bi * 4, 2.4, 1.2, 'rgba(247,234,210,0.85)');
      g.restore();
    }
    break; }
  case 'cat': { /* sitting cat, tail curled */
    DT.shadow(g, 0, 20, 20);
    DT.ell(g, 0, 6, 15, 15, c);
    DT.circ(g, 0, -13, 11, c);
    DT.tri(g, -10, -19, -4, -27, -2, -18, c);
    DT.tri(g, 10, -19, 4, -27, 2, -18, c);
    DT.tri(g, -8, -20, -4.6, -24.6, -3, -19, '#e8a0a8');
    DT.tri(g, 8, -20, 4.6, -24.6, 3, -19, '#e8a0a8');
    if (o.alt) { DT.ln(g, -6, -13, -2, -13, 1.8, '#2c1d12'); DT.ln(g, 2, -13, 6, -13, 1.8, '#2c1d12'); }
    else { DT.circ(g, -4.4, -13, 1.9, '#2c1d12'); DT.circ(g, 4.4, -13, 1.9, '#2c1d12'); }
    DT.tri(g, -1.8, -9.4, 1.8, -9.4, 0, -7.4, '#d97b8c');
    g.beginPath(); g.arc(14, 14, 9, 3.4, 6.4); g.lineWidth = 5; g.strokeStyle = DT.shade(c, 0.82); g.stroke();
    DT.ell(g, 0, 10, 8, 10, DT.shade(c, 1.14));
    break; }
  case 'frame': { /* little picture on a wall */
    DT.rr(g, -19, -23, 38, 46, 3, DT.shade(c, 0.62));
    DT.rr(g, -15, -19, 30, 38, 2, c2);
    DT.circ(g, o.alt ? 6 : -6, -9, 5, '#ffb52e');
    DT.tri(g, -15, 19, -2, -2, 8, 19, DT.shade(c, 0.9));
    DT.tri(g, -4, 19, 7, 2, 15, 19, DT.shade(c, 0.72));
    break; }
  case 'plant': {
    DT.shadow(g, 0, 22, 14);
    DT.tri(g, -11, 4, 11, 4, 8, 22, c); DT.rr(g, -12.4, 0, 24.8, 6, 2.4, DT.shade(c, 0.75));
    for (var pi = 0; pi < 6; pi++) {
      var pa = -2.6 + pi * 0.52 + Math.sin(t * 1.6 + pi) * 0.04;
      DT.ell(g, Math.cos(pa) * 13, Math.sin(pa) * 13 - 2, 11, 4.4, pi % 2 ? '#3e8c4f' : '#57a85e', pa);
    }
    if (o.alt) DT.circ(g, 0, -14, 4.6, '#e86a92');
    break; }
  case 'grape': {
    DT.ln(g, 0, -24, 2, -14, 3, '#5a3d22');
    DT.ell(g, 9, -19, 10, 5, '#4d8c3f', -0.5);
    var rows = [3, 4, 3, 2, 1];
    for (var ri = 0; ri < rows.length; ri++)
      for (var rj = 0; rj < rows[ri]; rj++)
        DT.circ(g, (rj - (rows[ri] - 1) / 2) * 10.4, -9 + ri * 9.4, 5.6,
          (ri + rj) % 3 === 0 ? DT.shade(c, 1.25) : c);
    DT.circ(g, -6, -12, 1.8, 'rgba(255,255,255,0.55)');
    break; }
  case 'leaf': {
    g.rotate(bob * 0.03);
    g.beginPath(); g.moveTo(0, -20);
    g.quadraticCurveTo(15, -6, 8, 12); g.quadraticCurveTo(4, 20, 0, 22);
    g.quadraticCurveTo(-4, 20, -8, 12); g.quadraticCurveTo(-15, -6, 0, -20);
    g.fillStyle = c; g.fill();
    DT.ln(g, 0, -18, 0, 20, 2, DT.shade(c, 0.66));
    DT.ln(g, 0, -6, 8, -11, 1.4, DT.shade(c, 0.66));
    DT.ln(g, 0, 4, -8, -1, 1.4, DT.shade(c, 0.66));
    break; }
  case 'flower': {
    DT.ln(g, 0, 22, 0, -4, 3, '#3e7d3a');
    DT.ell(g, -7, 12, 8, 3.6, '#4d9c4a', -0.5);
    for (var fi = 0; fi < 6; fi++) {
      var fa = fi * Math.PI / 3 + v;
      DT.ell(g, Math.cos(fa) * 9, -11 + Math.sin(fa) * 9, 8, 5, c, fa);
    }
    DT.circ(g, 0, -11, 5.4, c2);
    break; }
  case 'barrel': {
    DT.shadow(g, 0, 25, 20);
    DT.rr(g, -17, -24, 34, 49, 9, c);
    DT.ell(g, 0, -24, 17, 5.4, DT.shade(c, 1.18));
    DT.rr(g, -17.6, -13, 35.2, 5, 2, '#4a3421');
    DT.rr(g, -17.6, 11, 35.2, 5, 2, '#4a3421');
    DT.ln(g, -8, -21, -8, 22, 1.8, DT.shade(c, 0.78));
    DT.ln(g, 8, -21, 8, 22, 1.8, DT.shade(c, 0.78));
    break; }
  case 'basket': {
    DT.shadow(g, 0, 19, 21);
    DT.tri(g, -20, -4, 20, -4, 15, 19, c); DT.tri(g, -20, -4, -15, 19, 15, 19, c);
    DT.rr(g, -21, -8, 42, 6, 3, DT.shade(c, 0.74));
    for (var wi = -2; wi <= 2; wi++) DT.ln(g, wi * 8, -3, wi * 6.4, 18, 2, DT.shade(c, 0.74));
    DT.circ(g, -9, -11, 6.4, c2); DT.circ(g, 2, -13, 6.8, o.alt ? '#7a4a9c' : '#c23b4e');
    DT.circ(g, 12, -10, 6, '#e8873a');
    break; }
  case 'bird': {
    g.translate(0, bob);
    DT.ell(g, 0, 2, 15, 10.5, c, -0.25);
    DT.circ(g, 12, -7, 7.6, c);
    DT.tri(g, 18, -8, 27, -5.4, 18, -3.4, '#e8873a');
    DT.circ(g, 14, -8.6, 1.8, '#241a12');
    DT.ell(g, -2, 0, 10, 5.6, DT.shade(c, 0.74), -0.45);
    DT.tri(g, -13, 4, -25, 10, -12, 11, DT.shade(c, 0.8));
    DT.ell(g, 4, 6, 8, 5.6, c2, -0.2);
    break; }
  case 'butterfly': {
    g.translate(0, bob * 1.6);
    var flap = 0.55 + Math.abs(Math.sin(t * 7 + v * 2)) * 0.45;
    DT.ell(g, -11 * flap, -6, 11, 7.4, c, -0.6);
    DT.ell(g, 11 * flap, -6, 11, 7.4, c, 0.6);
    DT.ell(g, -9 * flap, 6, 8.6, 6, c2, 0.5);
    DT.ell(g, 9 * flap, 6, 8.6, 6, c2, -0.5);
    DT.ell(g, 0, 0, 2.8, 11, '#33241a');
    DT.circ(g, 0, -12, 3.2, '#33241a');
    DT.ln(g, 0, -14, -6, -20, 1.4, '#33241a'); DT.ln(g, 0, -14, 6, -20, 1.4, '#33241a');
    break; }
  case 'mushroom': {
    DT.shadow(g, 0, 17, 16);
    DT.rr(g, -5.4, -2, 10.8, 19, 4, '#f2e3c8');
    g.beginPath(); g.arc(0, -2, 19, Math.PI, 0); g.closePath(); g.fillStyle = c; g.fill();
    DT.circ(g, -8, -11, 3.4, '#fdf3d8'); DT.circ(g, 5, -15, 2.8, '#fdf3d8');
    if (!o.alt) DT.circ(g, 11, -7, 2.4, '#fdf3d8');
    DT.circ(g, -1, -6, 2, '#fdf3d8');
    break; }
  case 'toucan': {
    DT.ell(g, 0, 4, 13, 17, '#26303a', 0.2);
    DT.ell(g, 3, 8, 8, 12, '#fdf3d8', 0.2);
    DT.circ(g, 6, -15, 9.4, '#26303a');
    g.beginPath(); g.moveTo(13, -19); g.quadraticCurveTo(34, -16, 33, -7);
    g.quadraticCurveTo(22, -4, 13, -8); g.closePath(); g.fillStyle = c; g.fill();
    DT.tri(g, 29, -13, 33, -7, 26, -6, c2);
    DT.circ(g, 8.4, -16.6, 2.6, '#7fd4e8'); DT.circ(g, 8.4, -16.6, 1.3, '#14100c');
    DT.tri(g, -8, 16, -18, 34, -4, 20, '#26303a');
    DT.ln(g, -2, 20, -2, 27, 2.6, '#8a97a3'); DT.ln(g, 6, 20, 6, 27, 2.6, '#8a97a3');
    break; }
  case 'frog': {
    DT.shadow(g, 0, 15, 19);
    DT.ell(g, 0, 4, 17, 12.4, c);
    DT.ell(g, 0, 9, 10.4, 7.4, '#e9f2c8');
    DT.circ(g, -8.4, -7, 5.4, c); DT.circ(g, 8.4, -7, 5.4, c);
    DT.circ(g, -8.4, -7.6, 3.2, '#fdf3d8'); DT.circ(g, 8.4, -7.6, 3.2, '#fdf3d8');
    DT.circ(g, -8.4, -7.6, 1.7, '#14100c'); DT.circ(g, 8.4, -7.6, 1.7, '#14100c');
    g.beginPath(); g.arc(0, 0, 9, 0.35, Math.PI - 0.35);
    g.lineWidth = 2; g.strokeStyle = DT.shade(c, 0.6); g.stroke();
    DT.ell(g, -17, 12, 8, 4.6, DT.shade(c, 0.85), 0.4);
    DT.ell(g, 17, 12, 8, 4.6, DT.shade(c, 0.85), -0.4);
    if (o.alt) DT.circ(g, 0, -4, 3, '#e86a92');
    break; }
  case 'nest': {
    DT.ell(g, 0, 6, 21, 11, c);
    DT.ell(g, 0, 1, 18, 8.4, DT.shade(c, 0.72));
    DT.ell(g, -7, -2, 6, 7.4, c2, -0.3); DT.ell(g, 4, -3, 6, 7.4, '#bfe0e8', 0.25);
    if (!o.alt) DT.ell(g, 12, 0, 5.4, 6.6, c2, 0.5);
    for (var ni = 0; ni < 5; ni++) DT.ln(g, -18 + ni * 8, 12, -13 + ni * 8, 4, 2.2, DT.shade(c, 0.6));
    break; }
  case 'snake': {
    g.beginPath(); g.moveTo(-24, 12);
    g.bezierCurveTo(-12, -4, 2, 16, 12, 2);
    g.lineWidth = 8.4; g.strokeStyle = c; g.lineCap = 'round'; g.stroke();
    g.beginPath(); g.moveTo(-24, 12);
    g.bezierCurveTo(-12, -4, 2, 16, 12, 2);
    g.lineWidth = 3; g.strokeStyle = c2; g.setLineDash([5, 7]); g.stroke(); g.setLineDash([]);
    DT.ell(g, 17, 0, 8.6, 6.4, c, -0.3);
    DT.circ(g, 19.4, -2.4, 1.7, '#14100c');
    DT.ln(g, 25, 1, 31, -1.4, 1.6, '#d94f5e'); DT.ln(g, 25, 1, 31, 3.4, 1.6, '#d94f5e');
    break; }
  case 'snail': {
    DT.ell(g, 2, 12, 20, 6.4, '#c9b18c');
    DT.circ(g, -6, -2, 14.6, c); DT.circ(g, -6, -2, 9.6, DT.shade(c, 1.22));
    DT.circ(g, -6, -2, 5.2, c); DT.circ(g, -6, -2, 2.2, DT.shade(c, 0.7));
    DT.ln(g, 17, 8, 21, -8, 2.8, '#c9b18c'); DT.ln(g, 12, 8, 13, -9, 2.8, '#c9b18c');
    DT.circ(g, 21.6, -9.4, 2.8, '#33241a'); DT.circ(g, 13.4, -10.6, 2.8, '#33241a');
    break; }
  case 'jar': {
    DT.shadow(g, 0, 23, 14);
    DT.ell(g, 0, 6, 15, 17, c);
    DT.rr(g, -8, -16, 16, 9, 3, DT.shade(c, 0.78));
    DT.rr(g, -9.4, -20, 18.8, 5.4, 2.4, c2);
    if (o.alt) { DT.circ(g, -6, 6, 3, c2); DT.circ(g, 6, 6, 3, c2); DT.circ(g, 0, 13, 3, c2); }
    else { DT.rr(g, -13.6, 2, 27.2, 4.6, 2, c2); DT.rr(g, -12.4, 11, 24.8, 4, 2, c2); }
    DT.ell(g, -6.4, 0, 3.2, 9, 'rgba(255,255,255,0.35)', 0.24);
    break; }
  case 'tent': {
    DT.shadow(g, 0, 26, 40);
    DT.tri(g, -42, 26, 0, -30, 42, 26, c);
    DT.tri(g, 0, -30, 42, 26, 12, 26, DT.shade(c, 0.8));
    DT.tri(g, -13, 26, 0, -6, 13, 26, '#3a2415');
    DT.tri(g, -13, 26, 0, -6, -3, 26, c2);
    DT.ln(g, 0, -30, 0, -42, 2.6, '#5a3d22');
    DT.tri(g, 0, -42, 17, -37.4, 0, -32.6, o.alt ? '#19d3c5' : '#e84f5e');
    DT.rr(g, -34, 12, 68, 4.6, 2, c2);
    break; }
  case 'camel': {
    DT.shadow(g, 0, 34, 40);
    DT.ln(g, -24, 12, -26, 34, 6.4, DT.shade(c, 0.86));
    DT.ln(g, 20, 12, 23, 34, 6.4, DT.shade(c, 0.86));
    DT.ln(g, -14, 13, -13, 34, 6, c); DT.ln(g, 30, 12, 31, 34, 6, c);
    DT.ell(g, 0, 2, 36, 17, c);
    DT.ell(g, -6, -13, 15, 11, c);
    g.beginPath(); g.moveTo(28, -4); g.quadraticCurveTo(44, -16, 46, -30);
    g.lineWidth = 11; g.strokeStyle = c; g.lineCap = 'round'; g.stroke();
    DT.ell(g, 50, -32, 11, 6.6, c, 0.35);
    DT.circ(g, 52, -34.6, 1.8, '#241a12');
    DT.tri(g, 43, -37, 46, -44, 49, -36, c);
    DT.rr(g, -20, -24, 28, 17, 4, c2); /* saddle blanket */
    DT.rr(g, -20, -13, 28, 4.4, 2, o.alt ? '#19d3c5' : '#e84f5e');
    DT.circ(g, -13, -16, 2.6, '#f7ead2'); DT.circ(g, 1, -16, 2.6, '#f7ead2');
    DT.ln(g, -35, -4, -41, 16, 4, DT.shade(c, 0.8));
    break; }
  case 'palm': {
    DT.shadow(g, 6, 44, 26);
    g.beginPath(); g.moveTo(0, 44); g.quadraticCurveTo(4, 8, 14, -18);
    g.lineWidth = 9; g.strokeStyle = '#8a5f36'; g.lineCap = 'round'; g.stroke();
    for (var qi = 0; qi < 6; qi++) {
      var qa = -2.9 + qi * 0.62;
      g.beginPath(); g.moveTo(14, -20);
      g.quadraticCurveTo(14 + Math.cos(qa) * 30, -20 + Math.sin(qa) * 22 - 8,
        14 + Math.cos(qa) * 46, -20 + Math.sin(qa) * 34 + 12);
      g.lineWidth = 5.4; g.strokeStyle = qi % 2 ? '#2f8c57' : '#43a866'; g.stroke();
    }
    DT.circ(g, 9, -14, 5.4, '#7a4a2a'); DT.circ(g, 19, -13, 5, '#8a5a34');
    break; }
  case 'fire': {
    DT.shadow(g, 0, 18, 22);
    DT.ln(g, -17, 16, 15, 8, 6.4, '#5a3a20'); DT.ln(g, 17, 16, -15, 8, 6.4, '#6e4726');
    var ff = 1 + Math.sin(t * 8 + v * 4) * 0.12;
    DT.ell(g, 0, -4 * ff, 13, 21 * ff, '#e86a2e');
    DT.ell(g, 0, 2 * ff, 8.6, 14.6 * ff, '#ffb52e');
    DT.ell(g, 0, 7, 4.6, 8.4, '#fff3c4');
    DT.circ(g, -12, -16 - Math.sin(t * 3 + v) * 3, 2, '#ffcf6e');
    DT.circ(g, 11, -24 - Math.cos(t * 2.6 + v) * 3, 1.7, '#ffcf6e');
    break; }
  case 'star': {
    g.translate(0, bob * 0.4); g.rotate(v * 0.4);
    g.beginPath();
    for (var si = 0; si < 10; si++) {
      var sa = -Math.PI / 2 + si * Math.PI / 5, sr = si % 2 ? 6.4 : 15;
      var sx = Math.cos(sa) * sr, sy = Math.sin(sa) * sr;
      if (si === 0) g.moveTo(sx, sy); else g.lineTo(sx, sy);
    }
    g.closePath(); g.fillStyle = c; g.fill();
    DT.circ(g, 0, 0, 3.2, c2);
    break; }
  case 'shrub': {
    DT.shadow(g, 0, 16, 20);
    for (var hi = 0; hi < 7; hi++) {
      var ha = -2.7 + hi * 0.46;
      DT.ln(g, 0, 16, Math.cos(ha) * 21, 16 + Math.sin(ha) * 26, 3, DT.shade(c, 0.75));
      DT.circ(g, Math.cos(ha) * 21, 16 + Math.sin(ha) * 26, 3.4, c);
    }
    break; }
  case 'window': { /* lit shop window full of books */
    DT.rr(g, -24, -30, 48, 60, 4, DT.shade(c, 0.6));
    DT.rr(g, -20, -26, 40, 52, 3, o.alt ? '#31435c' : '#ffd977');
    var bcols = ['#c23b4e', '#3f7d8c', '#e8873a', '#57a85e', '#7a4a9c', '#e8c84a'];
    for (var wr = 0; wr < 2; wr++) {
      DT.rr(g, -20, -4 + wr * 24, 40, 3.4, 1.6, '#5a3d22');
      for (var wb = 0; wb < 6; wb++)
        DT.rr(g, -18 + wb * 6.4, -20 + wr * 24 + (wb % 3), 4.8, 15 - (wb % 3), 1,
          bcols[(wb + wr * 2 + v) % 6]);
    }
    DT.ln(g, 0, -26, 0, 26, 3.4, DT.shade(c, 0.6));
    DT.rr(g, -24, -34, 48, 7, 3, '#fdf6ea'); /* snow cap */
    break; }
  case 'lampPost': {
    DT.shadow(g, 0, 42, 13);
    DT.ln(g, 0, 42, 0, -26, 5.4, '#26303a');
    DT.rr(g, -8, 36, 16, 7, 2.4, '#26303a');
    var pg = g.createRadialGradient(0, -34, 2, 0, -34, 42);
    pg.addColorStop(0, 'rgba(255,205,100,0.55)'); pg.addColorStop(1, 'rgba(255,205,100,0)');
    g.fillStyle = pg; g.beginPath(); g.arc(0, -34, 42, 0, 6.2832); g.fill();
    DT.tri(g, -13, -40, 13, -40, 0, -52, '#26303a');
    DT.rr(g, -9.4, -40, 18.8, 17, 3, o.alt ? '#5c6a76' : '#ffd977');
    DT.ln(g, 0, -40, 0, -23, 2.4, '#26303a');
    DT.ell(g, 0, -51, 11, 3.6, '#fdf6ea');
    break; }
  case 'snowman': {
    DT.shadow(g, 0, 30, 24);
    DT.circ(g, 0, 14, 19, '#fdf6ea'); DT.circ(g, 0, -13, 13.4, '#fdf6ea');
    DT.circ(g, -4.6, -16, 1.9, '#241a12'); DT.circ(g, 4.6, -16, 1.9, '#241a12');
    DT.tri(g, 0, -13, 15, -10.6, 0, -9.6, '#e86a2e');
    DT.rr(g, -13, -31, 26, 5, 2.4, c); DT.rr(g, -8.4, -45, 16.8, 15, 3, c);
    DT.rr(g, -8.4, -34, 16.8, 4.4, 2, c2);
    DT.rr(g, -11, -3, 22, 6.4, 3, o.alt ? '#19d3c5' : '#e84f5e');
    DT.circ(g, 0, 9, 2.2, '#241a12'); DT.circ(g, 0, 17, 2.2, '#241a12');
    DT.ln(g, -16, 8, -31, -6, 3.6, '#5a3d22'); DT.ln(g, 16, 8, 30, -3, 3.6, '#5a3d22');
    break; }
  case 'pine': {
    DT.shadow(g, 0, 40, 24);
    DT.rr(g, -4.4, 26, 8.8, 15, 2, '#5a3d22');
    DT.tri(g, -26, 30, 0, -6, 26, 30, c);
    DT.tri(g, -21, 12, 0, -24, 21, 12, DT.shade(c, 1.12));
    DT.tri(g, -15, -6, 0, -40, 15, -6, DT.shade(c, 1.24));
    DT.ell(g, -12, 16, 10, 3.6, '#fdf6ea'); DT.ell(g, 9, -2, 8.4, 3.2, '#fdf6ea');
    DT.circ(g, -9, 20, 3, '#e84f5e'); DT.circ(g, 10, 8, 3, '#ffb52e');
    if (!o.alt) DT.circ(g, -3, -12, 3, '#19d3c5');
    DT.circ(g, 4, 26, 3, '#e86a92');
    break; }
  case 'sled': {
    DT.shadow(g, 0, 20, 30);
    DT.ln(g, -30, 18, 28, 18, 4.4, '#8a97a3');
    g.beginPath(); g.arc(32, 12, 7, 0.4, 2.6); g.lineWidth = 4.4; g.strokeStyle = '#8a97a3'; g.stroke();
    DT.ln(g, -20, 18, -20, 8, 4, '#5a3d22'); DT.ln(g, 16, 18, 16, 8, 4, '#5a3d22');
    DT.rr(g, -30, 0, 62, 9, 4, c);
    DT.rr(g, -24, -13, 30, 14, 3, c2); /* parcel */
    DT.ln(g, -9, -13, -9, 1, 3, o.alt ? '#19d3c5' : '#e84f5e');
    DT.ln(g, -24, -6, 6, -6, 3, o.alt ? '#19d3c5' : '#e84f5e');
    break; }
  case 'wreath': {
    g.beginPath(); g.arc(0, 0, 16, 0, 6.2832); g.lineWidth = 10; g.strokeStyle = c; g.stroke();
    for (var ki = 0; ki < 8; ki++) {
      var ka = ki * Math.PI / 4 + v;
      DT.circ(g, Math.cos(ka) * 16, Math.sin(ka) * 16, 3, ki % 2 ? '#e84f5e' : '#ffb52e');
    }
    DT.tri(g, 0, 18, -9, 27, -2, 21, '#e84f5e');
    DT.tri(g, 0, 18, 9, 27, 2, 21, '#e84f5e');
    break; }
  case 'suitcase': {
    DT.shadow(g, 0, 21, 25);
    DT.rr(g, -24, -15, 48, 36, 6, c);
    DT.rr(g, -24, -4, 48, 6, 2, DT.shade(c, 0.74));
    DT.rr(g, -15, -15, 5.4, 36, 2, c2); DT.rr(g, 9.6, -15, 5.4, 36, 2, c2);
    g.beginPath(); g.arc(0, -15, 9, Math.PI, 0); g.lineWidth = 4.4; g.strokeStyle = DT.shade(c, 0.6); g.stroke();
    DT.circ(g, 17, 10, 4.4, o.alt ? '#19d3c5' : '#f7ead2');
    DT.rr(g, -20, 8, 11, 8, 2, '#f7ead2');
    break; }
  case 'crate': {
    DT.shadow(g, 0, 22, 24);
    DT.rr(g, -23, -21, 46, 43, 3, c);
    DT.rr(g, -23, -21, 46, 7, 3, DT.shade(c, 0.78));
    DT.ln(g, -23, -21, 23, 22, 4.4, DT.shade(c, 0.78));
    DT.ln(g, 23, -21, -23, 22, 4.4, DT.shade(c, 0.78));
    DT.circ(g, 0, 0, 6.4, c2); DT.circ(g, 0, 0, 2.8, DT.shade(c, 0.7));
    break; }
  case 'signal': {
    DT.shadow(g, 0, 42, 12);
    DT.ln(g, 0, 42, 0, -20, 5.4, '#26303a');
    DT.rr(g, -10, -46, 20, 34, 5, '#1d242c');
    DT.circ(g, 0, -37, 6, o.alt ? '#3a4a42' : '#e84f5e');
    DT.circ(g, 0, -21, 6, o.alt ? '#2ee08a' : '#3a4a42');
    DT.rr(g, -8, 36, 16, 7, 2.4, '#26303a');
    break; }
  case 'pigeon': {
    g.translate(0, bob * 0.5);
    DT.ell(g, 0, 4, 16, 11, c, -0.18);
    DT.circ(g, 13, -7, 7, DT.shade(c, 0.8));
    DT.tri(g, 19, -8, 26, -5.6, 19, -3.8, '#e8873a');
    DT.circ(g, 15, -8.4, 1.7, '#e84f5e');
    DT.ell(g, -2, 1, 10.6, 6, DT.shade(c, 0.72), -0.4);
    DT.rr(g, -8, -2, 13, 3.4, 1.6, '#26303a');
    DT.tri(g, -14, 6, -27, 13, -13, 13, DT.shade(c, 0.78));
    DT.ln(g, -2, 14, -2, 20, 2.2, '#e86a92'); DT.ln(g, 5, 14, 5, 20, 2.2, '#e86a92');
    break; }
  case 'sign': {
    DT.shadow(g, 0, 34, 12);
    DT.ln(g, 0, 34, 0, -8, 5.4, '#5a3d22');
    DT.rr(g, -27, -34, 54, 30, 5, c);
    DT.rr(g, -23, -30, 46, 22, 3, c2);
    DT.circ(g, o.alt ? 10 : -10, -19, 6, '#ffb52e');
    DT.tri(g, -20, -9, -6, -21, 4, -9, DT.shade(c, 0.85));
    DT.tri(g, -2, -9, 9, -19, 20, -9, DT.shade(c, 0.68));
    break; }
  case 'steam': {
    g.translate(0, -Math.sin(t * 1.4 + v * 2) * 2.4);
    DT.circ(g, -12, 6, 11, 'rgba(250,246,238,0.9)');
    DT.circ(g, 2, -3, 14.6, 'rgba(250,246,238,0.95)');
    DT.circ(g, 15, 6, 10.4, 'rgba(250,246,238,0.9)');
    DT.circ(g, -3, 9, 10, 'rgba(238,230,218,0.95)');
    break; }
  case 'wheel': {
    g.beginPath(); g.arc(0, 0, 21, 0, 6.2832); g.lineWidth = 6; g.strokeStyle = c; g.stroke();
    for (var qi2 = 0; qi2 < 6; qi2++) {
      var wa = qi2 * Math.PI / 3 + v;
      DT.ln(g, 0, 0, Math.cos(wa) * 19, Math.sin(wa) * 19, 3.6, c);
    }
    DT.circ(g, 0, 0, 5.4, c2);
    break; }
  case 'flag': {
    DT.ln(g, -14, 26, -14, -28, 3.6, '#5a3d22');
    g.beginPath(); g.moveTo(-14, -28);
    g.quadraticCurveTo(4, -24 + Math.sin(t * 4 + v) * 2, 22, -27);
    g.quadraticCurveTo(4, -17, -14, -13); g.closePath(); g.fillStyle = c; g.fill();
    DT.circ(g, 2, -20.4, 4.4, c2);
    break; }
  case 'stone': {
    DT.shadow(g, 0, 12, 18);
    DT.ell(g, 0, 2, 19, 12.4, c);
    DT.ell(g, -5, -3, 10, 6, DT.shade(c, 1.2), -0.3);
    DT.circ(g, 7, 4, 2.4, DT.shade(c, 0.72));
    break; }
  default:
    DT.circ(g, 0, 0, 14, c); DT.circ(g, 0, 0, 7, c2);
  }
  g.restore();
};
