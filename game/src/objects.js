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
    /* contact shadow on the wall, offset down-right from the case */
    DT.ell(g, 4, 7, 27, 27, 'rgba(18,8,3,0.34)');
    if (o.kind === 'clock') {
      DT.circ(g, 0, 0, 27, DT.shade(c, 0.5)); DT.circ(g, 0, 0, 24.4, c);
      g.beginPath(); g.arc(0, 0, 21.4, 0, 6.2832);
      g.lineWidth = 2.2; g.strokeStyle = '#d9a84e'; g.stroke();
      DT.ell(g, -11, -14, 9, 5, 'rgba(255,235,190,0.30)', -0.7);
    } else {
      DT.rr(g, -25, -27, 50, 54, 8, DT.shade(c, 0.5)); DT.rr(g, -22, -24, 44, 48, 6, c);
      g.beginPath(); g.roundRect(-19.4, -21.4, 38.8, 42.8, 5);
      g.lineWidth = 2; g.strokeStyle = '#d9a84e'; g.stroke();
      DT.rr(g, -22, -24, 44, 7, 4, 'rgba(255,235,190,0.20)');
    }
    var faceG = g.createRadialGradient(-6, -8, 3, 0, 0, 20);
    faceG.addColorStop(0, '#fffaf0'); faceG.addColorStop(1, '#f0dcb4');
    DT.circ(g, 0, 0, 18.5, faceG);
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6, big = i % 3 === 0;
      DT.ln(g, Math.sin(a) * (big ? 13.4 : 14.8), -Math.cos(a) * (big ? 13.4 : 14.8),
        Math.sin(a) * 16.6, -Math.cos(a) * 16.6, big ? 2.2 : 1.2, '#5a3d22');
    }
    /* alt = hands moved a little: fair, never a jump across the dial */
    var hh = ((v * 1.7 + (o.alt ? 0.45 : 0)) % 12) * Math.PI / 6;
    var mh = ((v * 4.3 + (o.alt ? 0.85 : 0)) % 12) * Math.PI / 6;
    DT.ln(g, -Math.sin(hh) * 3.4, Math.cos(hh) * 3.4, Math.sin(hh) * 10.4, -Math.cos(hh) * 10.4, 3.6, '#33241a');
    DT.ln(g, -Math.sin(mh) * 4, Math.cos(mh) * 4, Math.sin(mh) * 15.2, -Math.cos(mh) * 15.2, 2.3, '#33241a');
    DT.circ(g, Math.sin(hh) * 7.6, -Math.cos(hh) * 7.6, 2.1, '#33241a');
    DT.circ(g, 0, 0, 2.8, '#c9973f'); DT.circ(g, 0, 0, 1.3, '#5a3d22');
    if (o.kind === 'clock') {
      g.beginPath(); g.arc(0, -29.5, 4.2, 0, 6.2832);
      g.lineWidth = 2.4; g.strokeStyle = '#c9973f'; g.stroke();
    }
    break; }
  case 'heroClock': {
    /* THE cover hero: a giant dark-wood regulator clock, gold rings,
       ornate hands and a swinging pendulum in a glazed lower case.
       Painted at roughly 150px across at s=1 — two and a half times
       an ordinary wall clock, so the eye lands here first. */
    var halo = g.createRadialGradient(0, 0, 30, 0, 0, 118);
    halo.addColorStop(0, 'rgba(255,196,96,0.42)');
    halo.addColorStop(0.62, 'rgba(255,170,80,0.16)');
    halo.addColorStop(1, 'rgba(255,170,80,0)');
    g.fillStyle = halo; g.beginPath(); g.arc(0, 6, 118, 0, 6.2832); g.fill();
    DT.ell(g, 7, 12, 74, 78, 'rgba(16,7,2,0.42)'); /* wall contact shadow */
    /* pendulum case below the dial */
    DT.rr(g, -27, 44, 54, 74, 12, '#2e1a0e');
    DT.rr(g, -22, 49, 44, 64, 9, '#4a2c16');
    DT.rr(g, -17, 54, 34, 54, 7, '#6e4a26');
    var swing = Math.sin(t * 2.2) * 0.30;
    g.save(); g.translate(0, 52); g.rotate(swing);
    DT.ln(g, 0, 0, 0, 42, 3.4, '#d9a84e');
    DT.circ(g, 0, 48, 11.5, '#c9973f'); DT.circ(g, 0, 48, 8, '#e8bc62');
    DT.circ(g, -3, 44, 2.6, 'rgba(255,246,220,0.8)');
    g.restore();
    g.beginPath(); g.roundRect(-17, 54, 34, 54, 7);
    g.lineWidth = 2.4; g.strokeStyle = '#d9a84e'; g.stroke();
    DT.rr(g, -15, 56, 9, 50, 4, 'rgba(255,240,205,0.16)'); /* glass sheen */
    /* carved crest + finials */
    DT.tri(g, -34, -58, 0, -86, 34, -58, '#2e1a0e');
    DT.tri(g, -26, -60, 0, -79, 26, -60, '#4a2c16');
    DT.circ(g, 0, -88, 6.4, '#c9973f'); DT.circ(g, -38, -56, 5, '#c9973f');
    DT.circ(g, 38, -56, 5, '#c9973f');
    /* layered wooden case, gold rings, cream dial */
    DT.circ(g, 0, 0, 72, '#241307');
    DT.circ(g, 0, 0, 68, '#3a2110');
    DT.circ(g, 0, 0, 63, '#5a3620');
    g.beginPath(); g.arc(0, 0, 59.5, 0, 6.2832);
    g.lineWidth = 4.6; g.strokeStyle = '#d9a84e'; g.stroke();
    g.beginPath(); g.arc(0, 0, 54.5, 0, 6.2832);
    g.lineWidth = 2; g.strokeStyle = '#8c6428'; g.stroke();
    for (var hi2 = 0; hi2 < 24; hi2++) { /* carved bead ring */
      var ba = hi2 * Math.PI / 12;
      DT.circ(g, Math.sin(ba) * 65.4, -Math.cos(ba) * 65.4, 2.1,
        hi2 % 2 ? '#7a4e2c' : '#c9973f');
    }
    var hg = g.createRadialGradient(-16, -20, 8, 0, 0, 56);
    hg.addColorStop(0, '#fffdf4'); hg.addColorStop(0.72, '#fdf0d2');
    hg.addColorStop(1, '#ecd3a0');
    DT.circ(g, 0, 0, 53, hg);
    g.beginPath(); g.arc(0, 0, 47, 0, 6.2832);
    g.lineWidth = 1.6; g.strokeStyle = 'rgba(122,84,40,0.55)'; g.stroke();
    for (var ti = 0; ti < 60; ti++) { /* minute track */
      var ta = ti * Math.PI / 30, hour = ti % 5 === 0;
      DT.ln(g, Math.sin(ta) * (hour ? 40.5 : 44), -Math.cos(ta) * (hour ? 40.5 : 44),
        Math.sin(ta) * 46.4, -Math.cos(ta) * 46.4, hour ? 3 : 1.1, '#4a3018');
    }
    for (var ni2 = 0; ni2 < 12; ni2++) { /* roman-style numeral blocks */
      var na = ni2 * Math.PI / 6;
      g.save(); g.translate(Math.sin(na) * 34.5, -Math.cos(na) * 34.5); g.rotate(na);
      DT.rr(g, -1.7, -5.4, 3.4, 10.8, 1.4, '#33241a');
      if (ni2 % 3 === 0) { DT.rr(g, -5.6, -5.4, 3, 10.8, 1.4, '#33241a'); DT.rr(g, 2.6, -5.4, 3, 10.8, 1.4, '#33241a'); }
      g.restore();
    }
    /* small seconds sub-dial */
    DT.circ(g, 0, 22, 10.5, '#f7e8c8');
    g.beginPath(); g.arc(0, 22, 10.5, 0, 6.2832);
    g.lineWidth = 1.8; g.strokeStyle = '#8c6428'; g.stroke();
    var sa2 = (t * 0.9 + v) % 6.2832;
    DT.ln(g, 0, 22, Math.sin(sa2) * 8, 22 - Math.cos(sa2) * 8, 1.8, '#8c3b2e');
    /* ornate hands; alt nudges both a little (the cover's fairest diff) */
    var hh2 = ((v * 1.7 + (o.alt ? 0.4 : 0)) % 12) * Math.PI / 6;
    var mh2 = ((v * 4.3 + (o.alt ? 0.8 : 0)) % 12) * Math.PI / 6;
    DT.ln(g, -Math.sin(hh2) * 9, Math.cos(hh2) * 9, Math.sin(hh2) * 27, -Math.cos(hh2) * 27, 6.4, '#241610');
    DT.circ(g, Math.sin(hh2) * 19, -Math.cos(hh2) * 19, 4.6, '#241610');
    DT.circ(g, Math.sin(hh2) * 19, -Math.cos(hh2) * 19, 2, '#d9a84e');
    DT.ln(g, -Math.sin(mh2) * 11, Math.cos(mh2) * 11, Math.sin(mh2) * 41, -Math.cos(mh2) * 41, 4.2, '#241610');
    DT.tri(g, Math.sin(mh2) * 41, -Math.cos(mh2) * 41,
      Math.sin(mh2 + 0.16) * 31, -Math.cos(mh2 + 0.16) * 31,
      Math.sin(mh2 - 0.16) * 31, -Math.cos(mh2 - 0.16) * 31, '#241610');
    DT.circ(g, 0, 0, 6, '#c9973f'); DT.circ(g, 0, 0, 3, '#5a3d22');
    DT.ell(g, -24, -34, 20, 9, 'rgba(255,255,255,0.20)', -0.65); /* glass */
    break; }
  case 'sleepCat': {
    /* A big cat asleep curled on the workbench: second living subject.
       alt = one eye half open and the tail tip a different shade. */
    DT.shadow(g, 2, 26, 54);
    var breathe = Math.sin(t * 1.5 + v) * 1.3;
    /* curled body: haunch left, back rising, pale belly low */
    DT.ell(g, -14, 8 - breathe * 0.4, 42, 25 + breathe, c);
    DT.ell(g, -26, 2 - breathe * 0.4, 27, 20 + breathe, DT.shade(c, 1.07));
    DT.ell(g, -12, 19, 34, 12, DT.shade(c, 1.17));
    for (var si2 = 0; si2 < 4; si2++) { /* bold back stripes */
      g.beginPath();
      g.arc(-40 + si2 * 15, 6, 16 - si2 * 1.4, 3.7, 5.5);
      g.lineWidth = 5; g.strokeStyle = DT.shade(c, 0.68); g.stroke();
    }
    /* tail wrapped around the front, striped, pale tip */
    g.beginPath(); g.arc(-30, 16, 24, 2.7, 6.2);
    g.lineWidth = 10; g.strokeStyle = DT.shade(c, 0.84); g.stroke();
    g.beginPath(); g.arc(-30, 16, 24, 4.4, 4.9);
    g.lineWidth = 10; g.strokeStyle = DT.shade(c, 0.62); g.stroke();
    DT.circ(g, -7, 34, 5.6, o.alt ? '#f7ead2' : DT.shade(c, 0.66));
    /* head resting on paws, clearly its own round shape */
    DT.ell(g, 30, 24, 21, 7, DT.shade(c, 1.14));          /* front paws */
    DT.ln(g, 22, 20, 22, 27, 2, DT.shade(c, 0.68));
    DT.ln(g, 31, 20, 31, 28, 2, DT.shade(c, 0.68));
    DT.tri(g, 14, -4, 17, -22, 29, -8, c);                /* ears, tall */
    DT.tri(g, 38, -8, 48, -21, 51, -2, c);
    DT.tri(g, 18.4, -7, 19.6, -17, 25.6, -8.6, '#e8a0a8');
    DT.tri(g, 41.6, -8.4, 46.8, -16.6, 48, -4.6, '#e8a0a8');
    DT.circ(g, 33, 6, 21, DT.shade(c, 1.06));             /* head */
    DT.ell(g, 33, 14, 13, 8.4, DT.shade(c, 1.2));         /* muzzle */
    DT.ln(g, 24, -8, 26, -1, 3, DT.shade(c, 0.68));       /* forehead stripes */
    DT.ln(g, 33, -11, 33, -3, 3, DT.shade(c, 0.68));
    DT.ln(g, 42, -8, 40, -1, 3, DT.shade(c, 0.68));
    if (o.alt) { DT.circ(g, 25, 6, 2.8, '#2c1d12'); DT.ln(g, 37, 6, 44, 6, 2.2, '#2c1d12'); }
    else {
      g.beginPath(); g.arc(25, 4, 5, 0.3, Math.PI - 0.3);
      g.lineWidth = 2.6; g.strokeStyle = '#2c1d12'; g.stroke();
      g.beginPath(); g.arc(41, 4, 5, 0.3, Math.PI - 0.3);
      g.lineWidth = 2.6; g.strokeStyle = '#2c1d12'; g.stroke();
    }
    DT.tri(g, 30, 12, 36, 12, 33, 15.6, '#d94f6e');        /* nose */
    g.beginPath(); g.arc(29.6, 15.4, 3.6, 0.2, 2.4);
    g.lineWidth = 1.9; g.strokeStyle = '#8c4a34'; g.stroke();
    g.beginPath(); g.arc(36.4, 15.4, 3.6, 0.7, 2.9);
    g.lineWidth = 1.9; g.strokeStyle = '#8c4a34'; g.stroke();
    DT.ln(g, 18, 12, 6, 9, 1.6, 'rgba(247,234,210,0.85)');  /* whiskers */
    DT.ln(g, 18, 16, 7, 17, 1.6, 'rgba(247,234,210,0.85)');
    DT.ln(g, 48, 12, 59, 9, 1.6, 'rgba(247,234,210,0.85)');
    DT.ln(g, 48, 16, 58, 17, 1.6, 'rgba(247,234,210,0.85)');
    DT.ell(g, 17, 13, 4.6, 3, 'rgba(232,120,130,0.4)');   /* cheeks */
    DT.ell(g, 49, 13, 4.6, 3, 'rgba(232,120,130,0.4)');
    break; }
  case 'clockmaker': {
    /* THE second cover subject: the clockmaker herself, waist-up
       behind the shelf, one arm reaching to set the hero clock.
       Origin sits on her scarf — the fair mutation is the scarf
       changing to a cousin colour (o.c), never her face or hands.
       Flat layered illustration: grey bun, spectacles, a brass
       loupe flipped up on a headband, beard-grey moustache, teal
       vest, tan apron with tools in the pocket. */
    DT.ell(g, 10, 44, 76, 118, 'rgba(8,20,20,0.34)'); /* wall shadow */
    /* left arm down, holding a pocket watch */
    DT.ln(g, -46, 36, -74, 88, 27, '#24565c');
    DT.ln(g, -74, 88, -60, 124, 17, '#f0c297');
    DT.circ(g, -58, 128, 12, '#f0c297');
    DT.ln(g, -58, 118, -52, 138, 2.4, '#c9973f');
    DT.circ(g, -50, 148, 14, '#c9973f'); DT.circ(g, -50, 148, 10.6, '#fdf0d2');
    DT.ln(g, -50, 148, -50, 141, 2.2, '#33241a');
    DT.ln(g, -50, 148, -45, 151, 2.2, '#33241a');
    /* torso: cream shirt, teal vest, tan apron */
    g.beginPath();
    g.moveTo(-58, 22); g.quadraticCurveTo(0, 4, 58, 22);
    g.lineTo(68, 162); g.lineTo(-68, 162); g.closePath();
    g.fillStyle = '#24565c'; g.fill();
    g.beginPath();
    g.moveTo(-30, 16); g.quadraticCurveTo(0, 30, 30, 16);
    g.lineTo(38, 162); g.lineTo(-38, 162); g.closePath();
    g.fillStyle = '#f2e3c8'; g.fill();
    DT.rr(g, -40, 58, 80, 104, 8, '#c9a06a');          /* apron */
    DT.rr(g, -40, 58, 80, 12, 6, '#b58c52');
    DT.ln(g, -30, 58, -18, 24, 7, '#b58c52');          /* straps */
    DT.ln(g, 30, 58, 18, 24, 7, '#b58c52');
    g.save(); g.setLineDash([5, 5]);
    g.beginPath(); g.roundRect(-34, 66, 68, 90, 6);
    g.lineWidth = 2; g.strokeStyle = 'rgba(90,58,28,0.55)'; g.stroke();
    g.restore();
    DT.rr(g, -24, 116, 48, 34, 5, '#b58c52');          /* pocket */
    DT.ln(g, -12, 116, -16, 96, 5, '#8c3b2e');         /* screwdriver */
    DT.circ(g, 8, 104, 10, '#c9973f');                 /* pocket gear */
    DT.circ(g, 8, 104, 4, '#8c6428');
    DT.ln(g, 20, 116, 26, 98, 4.4, '#9aa7b4');         /* tweezers */
    for (var bt = 0; bt < 3; bt++) DT.circ(g, -48, 52 + bt * 30, 3.6, '#d9a84e');
    /* neck + scarf (the mutation site) */
    DT.rr(g, -13, -26, 26, 30, 8, '#e8b184');
    DT.ell(g, 0, 2, 34, 15, c);
    DT.ell(g, 0, -2, 34, 12, DT.shade(c, 1.12));
    DT.circ(g, -16, 10, 10, DT.shade(c, 0.88));        /* knot */
    g.beginPath(); g.moveTo(-22, 14); g.lineTo(-4, 14);
    g.lineTo(-8, 58); g.lineTo(-24, 52); g.closePath();
    g.fillStyle = c; g.fill();                          /* scarf tail */
    DT.ln(g, -21, 30, -7, 32, 4, DT.shade(c, 0.72));
    DT.ln(g, -20, 44, -8, 46, 4, DT.shade(c, 0.72));
    /* head: warm skin, grey bun and side hair */
    DT.circ(g, -37, -68, 9, '#f0c297'); DT.circ(g, 37, -68, 9, '#f0c297');
    DT.circ(g, 0, -70, 37, '#f0c297');
    DT.circ(g, -36, -100, 15, '#cfc8b8');              /* twin buns */
    DT.circ(g, 36, -100, 15, '#cfc8b8');
    DT.circ(g, -40, -104, 8, '#e2dccb');
    DT.circ(g, 32, -104, 8, '#e2dccb');
    g.beginPath(); g.arc(0, -74, 37.5, Math.PI * 1.02, Math.PI * 1.98);
    g.lineWidth = 15; g.strokeStyle = '#cfc8b8'; g.stroke(); /* hair cap */
    DT.ell(g, -34, -78, 9, 17, '#cfc8b8');
    DT.ell(g, 34, -78, 9, 17, '#cfc8b8');
    /* beard + moustache frame the jaw, mouth stays readable */
    g.beginPath();
    g.moveTo(-33, -62); g.quadraticCurveTo(-30, -28, 0, -20);
    g.quadraticCurveTo(30, -28, 33, -62);
    g.quadraticCurveTo(18, -44, 0, -44);
    g.quadraticCurveTo(-18, -44, -33, -62); g.closePath();
    g.fillStyle = '#d8d2c4'; g.fill();
    DT.ell(g, -11, -48, 13, 6, '#e6e0d0', 0.28);
    DT.ell(g, 11, -48, 13, 6, '#e6e0d0', -0.28);
    g.beginPath(); g.arc(0, -42, 8, 0.35, Math.PI - 0.35);
    g.lineWidth = 2.8; g.strokeStyle = '#9c5a3c'; g.lineCap = 'round'; g.stroke();
    /* nose, cheeks, eyes glancing right toward the hero clock */
    DT.ln(g, 3, -66, 0, -56, 3, '#d99a6a');
    DT.ell(g, -22, -56, 7.4, 4.6, 'rgba(232,120,110,0.42)');
    DT.ell(g, 24, -56, 7.4, 4.6, 'rgba(232,120,110,0.42)');
    DT.ell(g, -15, -72, 8.6, 6.4, '#fffaf0');
    DT.ell(g, 17, -72, 8.6, 6.4, '#fffaf0');
    DT.circ(g, -11, -72, 3.4, '#33241a'); DT.circ(g, 21, -72, 3.4, '#33241a');
    DT.circ(g, -9.8, -73.4, 1.2, '#ffffff'); DT.circ(g, 22.2, -73.4, 1.2, '#ffffff');
    DT.ln(g, -24, -84, -7, -86, 4.6, '#b8b0a0');       /* brows */
    DT.ln(g, 9, -86, 26, -84, 4.6, '#b8b0a0');
    /* spectacles */
    g.lineWidth = 3; g.strokeStyle = '#8c6428';
    g.beginPath(); g.arc(-15, -72, 13.4, 0, 6.2832); g.stroke();
    g.beginPath(); g.arc(17, -72, 13.4, 0, 6.2832); g.stroke();
    DT.ln(g, -2, -74, 4, -74, 3, '#8c6428');
    DT.ln(g, -28, -74, -36, -70, 2.6, '#8c6428');
    DT.ln(g, 30, -74, 36, -70, 2.6, '#8c6428');
    /* brass loupe flipped up on its headband — her signature tool */
    g.beginPath(); g.arc(0, -78, 38.5, Math.PI * 1.14, Math.PI * 1.86);
    g.lineWidth = 6; g.strokeStyle = '#5a3a20'; g.stroke();
    g.save(); g.translate(27, -106); g.rotate(0.35);
    DT.circ(g, 0, 0, 16, 'rgba(190,230,240,0.55)');
    g.beginPath(); g.arc(0, 0, 16, 0, 6.2832);
    g.lineWidth = 5; g.strokeStyle = '#c9973f'; g.stroke();
    DT.ell(g, -5, -6, 6, 3.4, 'rgba(255,255,255,0.75)', -0.6);
    DT.ln(g, -4, 15, -10, 26, 5, '#8c6428');           /* hinge arm */
    g.restore();
    /* right arm reaching out to set the hero clock, gear in hand */
    DT.ln(g, 46, 36, 96, 8, 27, '#24565c');
    DT.ln(g, 46, 36, 96, 8, 27, 'rgba(0,0,0,0)');
    DT.ell(g, 92, 10, 13, 11, '#f2e3c8');              /* cuff */
    DT.ln(g, 96, 8, 140, -14, 17, '#f0c297');          /* forearm */
    DT.circ(g, 148, -16, 12.6, '#f0c297');             /* hand */
    DT.ln(g, 152, -24, 162, -28, 5.4, '#f0c297');      /* fingers */
    DT.ln(g, 154, -14, 165, -15, 5.4, '#e8b184');
    g.save(); g.translate(168, -22); g.rotate(t * 0.4);
    for (var tg = 0; tg < 8; tg++) {
      g.save(); g.rotate(tg * Math.PI / 4);
      DT.rr(g, -3.4, -19, 6.8, 9, 2, '#d9a84e'); g.restore();
    }
    DT.circ(g, 0, 0, 13.4, '#d9a84e'); DT.circ(g, 0, 0, 6, '#8c6428');
    DT.circ(g, 0, 0, 2.8, '#fdf0d2');
    g.restore();
    break; }
  case 'vintner': case 'handler': case 'conductor': {
    /* v4 living heroes, one painter, three uniforms. Origin at the
       waist; alt = a small detail (hat flower / sash knot / flag
       stripe), never the face. Feet planted, contact shadow under. */
    DT.shadow(g, 2, 92, 44);
    var skin = '#e8a878', hair = o.kind === 'vintner' ? '#4a2c1a' : '#2c1d12';
    /* legs + boots, mid-stride */
    DT.ln(g, -9, 34, -20, 78, 17, o.kind === 'conductor' ? '#26303a' : '#5a4632');
    DT.ln(g, 10, 34, 24, 74, 17, o.kind === 'conductor' ? '#31435c' : '#6d543c');
    DT.ell(g, -24, 84, 13, 6, '#33200f'); DT.ell(g, 28, 80, 13, 6, '#33200f');
    /* torso uniform with a lit side and a shaded side */
    g.beginPath();
    g.moveTo(-27, -28); g.quadraticCurveTo(0, -38, 27, -28);
    g.lineTo(31, 42); g.lineTo(-31, 42); g.closePath();
    g.fillStyle = c; g.fill();
    g.beginPath();
    g.moveTo(2, -34); g.quadraticCurveTo(16, -34, 27, -28);
    g.lineTo(31, 42); g.lineTo(4, 42); g.closePath();
    g.fillStyle = 'rgba(255,240,205,0.18)'; g.fill();
    DT.rr(g, -31, 34, 62, 11, 4, DT.shade(c, 0.62));       /* belt/sash */
    DT.rr(g, -7, 35, 14, 9, 3, c2);
    if (o.kind === 'vintner') {
      DT.rr(g, -20, -6, 40, 42, 6, '#e8dcc0');             /* apron */
      DT.rr(g, -13, 16, 26, 15, 4, '#d8c8a4');
      for (var pb = 0; pb < 5; pb++)                       /* grapes in pocket */
        DT.circ(g, -8 + pb * 4.4, 15 - (pb % 2) * 3, 3.4, '#6a3d8c');
    } else if (o.kind === 'handler') {
      DT.ln(g, -24, -24, 24, 30, 10, '#c23b4e');           /* sash */
      DT.circ(g, o.alt ? -16 : 14, 24, 6, '#f2d492');      /* sash knot (alt) */
    } else {
      for (var cb = 0; cb < 3; cb++) DT.circ(g, 0, -16 + cb * 17, 3.2, '#d9a84e');
      DT.rr(g, 12, -22, 15, 10, 3, '#ffb52e');             /* badge */
    }
    /* arms: one bent to the hip/basket, one working */
    DT.ln(g, -25, -20, -46, 14, 16, DT.shade(c, 0.85));
    DT.ln(g, -46, 14, -34, 36, 12, skin);
    DT.circ(g, -33, 38, 8.4, skin);
    if (o.kind === 'vintner') {
      DT.ln(g, 25, -20, 48, 6, 16, c);
      DT.ln(g, 48, 6, 44, 30, 12, skin);
      DT.circ(g, 44, 32, 8.4, skin);
      /* harvest basket brimming with grapes, held low */
      DT.tri(g, 22, 40, 68, 40, 60, 74, '#a8743f');
      DT.tri(g, 22, 40, 68, 40, 60, 74, 'rgba(0,0,0,0)');
      DT.rr(g, 20, 34, 50, 10, 5, '#7a4e2c');
      for (var gb = 0; gb < 7; gb++)
        DT.circ(g, 28 + gb * 6, 32 - (gb % 2) * 5, 5.2, gb % 2 ? '#7a4a9c' : '#6a3d8c');
      DT.ell(g, 46, 24, 10, 5, '#57a85e', -0.5);
    } else if (o.kind === 'handler') {
      DT.ln(g, 25, -20, 52, -2, 16, c);
      DT.ln(g, 52, -2, 70, 12, 12, skin);
      DT.circ(g, 72, 13, 8.4, skin);
      /* lead rope running off toward the camel */
      g.beginPath(); g.moveTo(72, 13);
      g.quadraticCurveTo(104, 26, 132, 8);
      g.lineWidth = 4.4; g.strokeStyle = '#8a5f36'; g.stroke();
      DT.circ(g, 72, 13, 5, '#c9973f');
    } else {
      DT.ln(g, 25, -20, 50, -44, 16, c);                   /* flag arm raised */
      DT.ln(g, 50, -44, 58, -68, 12, skin);
      DT.circ(g, 59, -70, 8.4, skin);
      DT.ln(g, 59, -96, 59, -52, 4, '#5a3a20');            /* flag pole */
      g.beginPath(); g.moveTo(59, -96);
      g.quadraticCurveTo(84, -90, 100, -96);
      g.quadraticCurveTo(84, -82, 59, -78); g.closePath();
      g.fillStyle = '#2e7d4f'; g.fill();
      if (!o.alt) DT.rr(g, 66, -92, 22, 5, 2, '#f7ead2');  /* flag stripe (alt) */
    }
    /* head: warm skin, simple readable face looking at the work */
    DT.rr(g, -8, -48, 16, 16, 5, DT.shade(skin, 0.92));
    DT.circ(g, 0, -62, 23, skin);
    DT.ell(g, -13, -54, 5, 3.2, 'rgba(232,120,110,0.4)');
    DT.ell(g, 14, -54, 5, 3.2, 'rgba(232,120,110,0.4)');
    DT.ell(g, -8, -64, 5, 3.8, '#fffaf0'); DT.ell(g, 9, -64, 5, 3.8, '#fffaf0');
    DT.circ(g, -6, -64, 2.1, '#2c1d12'); DT.circ(g, 11, -64, 2.1, '#2c1d12');
    DT.ln(g, -13, -72, -3, -73, 3, hair); DT.ln(g, 4, -73, 14, -72, 3, hair);
    DT.ln(g, 2, -60, 0, -54, 2.2, DT.shade(skin, 0.78));
    g.beginPath(); g.arc(1, -50, 6, 0.35, Math.PI - 0.35);
    g.lineWidth = 2.4; g.strokeStyle = '#9c5a3c'; g.lineCap = 'round'; g.stroke();
    if (o.kind === 'vintner') {
      DT.circ(g, -20, -76, 9, hair);                       /* side bun */
      g.beginPath(); g.arc(0, -66, 23.5, Math.PI * 1.05, Math.PI * 1.95);
      g.lineWidth = 10; g.strokeStyle = hair; g.stroke();
      DT.ell(g, 0, -86, 34, 8, '#e8c84a');                 /* straw hat brim */
      DT.ell(g, 0, -92, 19, 11, '#f2d492');
      DT.rr(g, -19, -88, 38, 6, 3, '#c23b4e');
      if (!o.alt) DT.circ(g, 17, -90, 4.6, '#e86a92');     /* hat flower (alt) */
    } else if (o.kind === 'handler') {
      g.beginPath(); g.arc(0, -66, 23.5, Math.PI * 1.02, Math.PI * 1.98);
      g.lineWidth = 13; g.strokeStyle = '#f2e3c8'; g.stroke(); /* turban wrap */
      DT.ell(g, 0, -88, 17, 10, '#f7ead2');
      DT.circ(g, 0, -84, 4.4, '#c23b4e');
      DT.rr(g, -24, -72, 9, 30, 4, '#e8dcc0');             /* turban tail */
    } else {
      DT.rr(g, -24, -92, 48, 17, 7, '#1d242c');            /* conductor cap */
      DT.ell(g, 4, -76, 27, 6, '#1d242c');                 /* peak */
      DT.rr(g, -24, -80, 48, 5, 2, '#d9a84e');
      DT.circ(g, 0, -86, 4.6, '#ffb52e');
      DT.ell(g, -21, -66, 6, 12, hair); DT.ell(g, 21, -66, 6, 12, hair);
    }
    break; }
  case 'globe': {
    /* Shelf globe on a turned stand; alt = continents shifted. */
    DT.shadow(g, 0, 34, 24);
    DT.rr(g, -20, 28, 40, 7, 3, '#5a3a20');
    DT.ln(g, 0, 28, 0, 16, 6, '#8c6428');
    g.save(); g.rotate(0.41);
    DT.circ(g, 0, -8, 27, '#2e7d8c');
    DT.ell(g, -10, -18, 11, 7, '#57a85e', -0.4);
    DT.ell(g, 9, -4, 9, 12, '#67b45e', 0.3);
    DT.ell(g, -6, 6, 8, 6, '#e8c84a', 0.2);
    if (o.alt) DT.ell(g, 16, -20, 6, 4.4, '#57a85e', 0.4);
    else DT.ell(g, -19, -2, 6, 4.4, '#e8c84a', -0.3);
    g.beginPath(); g.arc(0, -8, 27, 0, 6.2832);
    g.lineWidth = 2.6; g.strokeStyle = '#c9973f'; g.stroke();
    g.beginPath(); g.ellipse(0, -8, 12, 27, 0, 0, 6.2832);
    g.lineWidth = 1.6; g.strokeStyle = 'rgba(201,151,63,0.7)'; g.stroke();
    DT.ell(g, -12, -22, 8, 4.6, 'rgba(255,255,255,0.4)', -0.6);
    g.restore();
    break; }
  case 'deskLamp': {
    /* Anglepoise-style bench lamp throwing a warm cone of light.
       alt = switched off: no cone, dull bulb. */
    if (!o.alt) {
      var cone = g.createLinearGradient(6, -34, -64, 34);
      cone.addColorStop(0, 'rgba(255,210,120,0.55)');
      cone.addColorStop(1, 'rgba(255,210,120,0.04)');
      g.fillStyle = cone;
      g.beginPath(); g.moveTo(2, -30); g.lineTo(-84, 42); g.lineTo(18, 46);
      g.closePath(); g.fill();
      DT.ell(g, -34, 44, 56, 11, 'rgba(255,220,150,0.36)');
    }
    DT.shadow(g, 4, 42, 26);
    DT.ell(g, 10, 40, 24, 7, DT.shade(c, 0.6));
    DT.rr(g, -12, 30, 44, 10, 5, c);
    DT.ln(g, 12, 32, 26, -6, 6.4, DT.shade(c, 0.78));
    DT.ln(g, 26, -6, 6, -30, 6.4, DT.shade(c, 0.88));
    DT.circ(g, 26, -6, 6, '#c9973f'); DT.circ(g, 12, 32, 5.4, '#c9973f');
    g.save(); g.translate(0, -34); g.rotate(0.62);
    DT.tri(g, -21, 12, 21, 12, 8, -16, c);
    DT.rr(g, -21, 10, 42, 6, 3, DT.shade(c, 0.66));
    DT.circ(g, 0, 16, 8, o.alt ? '#8a7a5c' : '#ffd977');
    if (!o.alt) DT.circ(g, -2.4, 13, 2.8, '#fff6d8');
    g.restore();
    break; }
  case 'cloud': {
    DT.ell(g, 0, 8, 44, 15, 'rgba(120,70,60,0.20)');
    DT.ell(g, -26, 2, 26, 15, c); DT.ell(g, 2, -7, 32, 20, c);
    DT.ell(g, 30, 2, 24, 14, c); DT.ell(g, -4, 7, 38, 13, c);
    DT.ell(g, -8, -13, 20, 10, 'rgba(255,250,238,0.75)');
    if (!o.alt) DT.ell(g, 42, -6, 15, 10, c);
    break; }
  case 'smoke': {
    for (var sm = 0; sm < (o.alt ? 3 : 4); sm++) {
      var sy = -sm * 17 - Math.sin(t * 1.3 + v + sm) * 2;
      DT.circ(g, Math.sin(sm * 1.4 + v) * 7 + sm * 4, sy, 8 + sm * 3.4,
        'rgba(250,244,234,' + (0.82 - sm * 0.16) + ')');
    }
    break; }
  case 'gear': {
    DT.ell(g, 3, 5, 27, 27, 'rgba(18,8,3,0.30)');
    g.rotate(t * 0.25 * (v % 2 ? -1 : 1) + v);
    var teeth = o.alt ? 7 : 8; /* alt = one tooth fewer: count them */
    for (var gi = 0; gi < teeth; gi++) {
      g.save(); g.rotate(gi * 6.2832 / teeth);
      DT.rr(g, -4.5, -30, 9, 13, 2, c);
      DT.rr(g, -4.5, -30, 4, 13, 2, 'rgba(255,240,205,0.30)');
      g.restore();
    }
    DT.circ(g, 0, 0, 22, c); DT.circ(g, 0, 0, 16.4, DT.shade(c, 0.8));
    g.beginPath(); g.arc(0, 0, 19.4, 0, 6.2832);
    g.lineWidth = 2; g.strokeStyle = 'rgba(255,240,205,0.4)'; g.stroke();
    DT.circ(g, 0, 0, 7, '#2c1d12'); DT.circ(g, 0, 0, 3.6, c2);
    for (var gj = 0; gj < 4; gj++) {
      var ga = gj * Math.PI / 2 + 0.4;
      DT.circ(g, Math.cos(ga) * 11.6, Math.sin(ga) * 11.6, 3.1, '#2c1d12');
    }
    break; }
  case 'lamp': { /* hanging workshop lamp with warm glow; alt = off */
    DT.ln(g, 0, -46, 0, -14, 2.4, '#2c1d12');
    if (!o.alt) {
      var glow = g.createRadialGradient(0, 6, 2, 0, 6, 52);
      glow.addColorStop(0, 'rgba(255,196,86,0.55)'); glow.addColorStop(1, 'rgba(255,196,86,0)');
      g.fillStyle = glow; g.beginPath(); g.arc(0, 6, 52, 0, 6.2832); g.fill();
    }
    DT.tri(g, -20, 2, 20, 2, 7, -16, c); DT.rr(g, -20, 0, 40, 5, 2, DT.shade(c, 0.7));
    DT.circ(g, 0, 9, 7.5, o.alt ? '#8a7a5c' : '#ffd977');
    DT.circ(g, -2, 6, 2.4, '#fff6d8');
    break; }
  case 'lantern': {
    if (!o.alt) {
      var lg = g.createRadialGradient(0, 0, 2, 0, 0, 40);
      lg.addColorStop(0, 'rgba(255,190,80,0.5)'); lg.addColorStop(1, 'rgba(255,190,80,0)');
      g.fillStyle = lg; g.beginPath(); g.arc(0, 0, 40, 0, 6.2832); g.fill();
    }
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
    /* alt = snuffed out: no glow, no flame, just a curl of smoke */
    if (!o.alt) {
      var cg = g.createRadialGradient(0, -18, 1, 0, -18, 30);
      cg.addColorStop(0, 'rgba(255,180,70,0.55)'); cg.addColorStop(1, 'rgba(255,180,70,0)');
      g.fillStyle = cg; g.beginPath(); g.arc(0, -18, 30, 0, 6.2832); g.fill();
    }
    DT.shadow(g, 0, 22, 12);
    DT.rr(g, -6, -8, 12, 28, 3, c);
    DT.rr(g, -6, -2, 3.4, 20, 1.6, 'rgba(255,255,255,0.35)');
    DT.ell(g, 0, -8, 6, 2.6, DT.shade(c, 1.12));
    DT.ln(g, 0, -8, 0, -12, 1.8, '#33241a');
    if (o.alt) {
      g.beginPath(); g.moveTo(0, -13);
      g.quadraticCurveTo(5, -19, 1, -25); g.quadraticCurveTo(-2, -30, 3, -34);
      g.lineWidth = 1.8; g.strokeStyle = 'rgba(220,210,195,0.75)'; g.stroke();
    } else {
      var fl = 1 + Math.sin(t * 9 + v * 3) * 0.14;
      DT.ell(g, 0, -16 * fl, 3.6, 7.5 * fl, '#ffb52e');
      DT.ell(g, 0, -13 * fl, 1.8, 4 * fl, '#fff3c4');
    }
    DT.ell(g, 0, 21, 11, 3.4, '#8c6428');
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
  case 'books': { /* leaning stack; alt = one book fewer in the pile */
    DT.shadow(g, 0, 20, 24);
    var cols = [c, c2, '#8c3f5a'];
    for (var bi = 0; bi < (o.alt ? 2 : 3); bi++) {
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
    var rows = o.alt ? [3, 4, 3, 1] : [3, 4, 3, 2, 1]; /* alt: shorter bunch */
    for (var ri = 0; ri < rows.length; ri++)
      for (var rj = 0; rj < rows[ri]; rj++) {
        /* berries vary in size and shade bunch to bunch (seeded by v) */
        var br = 4.9 + ((v * 3 + ri * 2 + rj) % 3) * 0.85;
        var bx = (rj - (rows[ri] - 1) / 2) * 10.6 + ((v + ri) % 2 ? 1.2 : -1.2);
        DT.circ(g, bx, -9 + ri * 9.6, br,
          (ri + rj + v) % 3 === 0 ? DT.shade(c, 1.28) :
          (ri + rj) % 4 === 0 ? DT.shade(c, 0.78) : c);
        DT.circ(g, bx - br * 0.34, -11 + ri * 9.6, br * 0.26,
          'rgba(255,255,255,0.4)');
      }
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
    if (o.alt) { DT.circ(g, -5, -8, 2.6, '#e8c84a'); DT.circ(g, 5, 6, 2.2, '#e8c84a'); }
    break; }
  case 'flower': {
    DT.ln(g, 0, 22, 0, -4, 3, '#3e7d3a');
    DT.ell(g, -7, 12, 8, 3.6, '#4d9c4a', -0.5);
    var petals = o.alt ? 5 : 6; /* alt: one petal missing */
    for (var fi = 0; fi < petals; fi++) {
      var fa = fi * 6.2832 / petals + v;
      DT.ell(g, Math.cos(fa) * 9, -11 + Math.sin(fa) * 9, 8, 5, c, fa);
    }
    DT.circ(g, 0, -11, 5.4, c2);
    break; }
  case 'barrel': {
    DT.shadow(g, 0, 25, 20);
    DT.rr(g, -17, -24, 34, 49, 9, c);
    DT.ell(g, 0, -24, 17, 5.4, DT.shade(c, 1.18));
    DT.rr(g, -17.6, -13, 35.2, 5, 2, '#4a3421');
    if (!o.alt) DT.rr(g, -17.6, 11, 35.2, 5, 2, '#4a3421'); /* alt: hoop gone */
    DT.ell(g, 0, -24, 12, 3.6, 'rgba(255,235,200,0.35)');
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
    DT.ell(g, -2, 0, 10, 5.6, o.alt ? c2 : DT.shade(c, 0.74), -0.45);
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
    DT.ln(g, -30, 8, 30, 8, 2.4, 'rgba(247,234,210,0.5)');
    DT.ln(g, -20, -8, 20, -8, 2.2, 'rgba(247,234,210,0.4)');
    /* doorway glows from a lamp inside; alt = lamp out, doorway dark */
    DT.tri(g, -13, 26, 0, -6, 13, 26, o.alt ? '#3a2415' : '#ffb52e');
    DT.tri(g, -8, 26, 0, 2, 8, 26, o.alt ? '#2c1a0e' : '#ffd977');
    DT.tri(g, -13, 26, 0, -6, -3, 26, c2);
    DT.ln(g, 0, -30, 0, -42, 2.6, '#5a3d22');
    DT.tri(g, 0, -42, 17, -37.4, 0, -32.6, o.alt ? '#19d3c5' : '#e84f5e');
    DT.rr(g, -34, 12, 68, 4.6, 2, c2);
    break; }
  case 'camel': {
    /* Hero proportions: deep body, one clear hump under the saddle,
       thick S-neck, long head with muzzle, legs with knees and feet. */
    DT.shadow(g, 2, 38, 46);
    var leg = function (x, bend, col) {
      /* two-segment leg with a knobbly knee joint and a flat foot */
      DT.ln(g, x, 10, x + bend, 24, 8.2, col);
      DT.circ(g, x + bend, 24, 4.6, DT.shade(col, 0.92));
      DT.ln(g, x + bend, 24, x + bend * 0.35, 36, 6.2, col);
      DT.ell(g, x + bend * 0.35 + 2.8, 37.6, 6.2, 2.9, DT.shade(col, 0.76));
      DT.ln(g, x + bend * 0.35 + 5.4, 36.4, x + bend * 0.35 + 5.4, 38.8,
        1.6, DT.shade(col, 0.6));
    };
    leg(-25, -3, DT.shade(c, 0.84)); leg(21, 3, DT.shade(c, 0.84));
    DT.ln(g, -35, -6, -42, 14, 4.6, DT.shade(c, 0.78));   /* tail */
    DT.ell(g, -42, 17, 3.6, 6, DT.shade(c, 0.62));
    DT.ell(g, 0, 1, 38, 19, c);                            /* body */
    DT.ell(g, -4, 8, 32, 12, DT.shade(c, 1.1));            /* belly light */
    DT.ell(g, -27, 0, 13, 15, DT.shade(c, 0.94));          /* haunch */
    DT.ell(g, 26, 0, 12, 14, DT.shade(c, 0.97));           /* shoulder */
    DT.ell(g, -7, -15, 16, 12, c);                         /* hump */
    DT.ell(g, -7, -19, 11, 7, DT.shade(c, 1.08));
    /* thick S-neck rising from the shoulder */
    g.beginPath(); g.moveTo(24, 4);
    g.quadraticCurveTo(42, -4, 43, -22);
    g.quadraticCurveTo(43.6, -32, 48, -38);
    g.lineWidth = 15; g.strokeStyle = c; g.lineCap = 'round'; g.stroke();
    g.beginPath(); g.moveTo(30, 2);
    g.quadraticCurveTo(45, -6, 47, -24);
    g.lineWidth = 5; g.strokeStyle = DT.shade(c, 1.12); g.stroke();
    /* long head: skull, muzzle, nostril, eye with lashes, ear */
    DT.ell(g, 53, -40, 13, 8, c, 0.42);
    DT.ell(g, 63, -34, 8.6, 5.6, DT.shade(c, 1.1), 0.42);
    DT.circ(g, 68, -36.4, 1.7, '#5a3a20');
    DT.ln(g, 62, -29.4, 68, -30.6, 1.9, '#5a3a20');
    DT.circ(g, 52, -43, 2.5, '#241a12');
    DT.circ(g, 52.8, -43.8, 0.9, '#fff6e3');
    DT.ln(g, 49.6, -45.6, 47.4, -47.6, 1.7, '#241a12');
    DT.tri(g, 42, -45, 44, -54, 49, -46, c);
    DT.tri(g, 44.6, -46, 45.6, -51, 47.6, -46.4, '#e8a0a8');
    leg(-14, 2.4, c); leg(31, -2.4, c);
    /* saddle blanket draped over the hump, patterned, tasselled */
    DT.rr(g, -22, -26, 31, 20, 5, c2);
    DT.rr(g, -22, -26, 31, 5, 2.4, DT.shade(c2, 0.7));
    DT.rr(g, -22, -12.4, 31, 5, 2.4, o.alt ? '#2e8c8c' : '#e84f5e');
    for (var di = 0; di < 3; di++) { /* woven diamonds */
      g.save(); g.translate(-14.4 + di * 10.2, -18.4); g.rotate(0.785);
      DT.rr(g, -3, -3, 6, 6, 1, '#f7ead2'); g.restore();
    }
    for (var tsi = 0; tsi < (o.alt ? 3 : 4); tsi++) /* tassels: count them */
      DT.ln(g, -18.4 + tsi * 8.6, -7.4, -18.4 + tsi * 8.6, -1.8, 2.6, '#e8c84a');
    DT.rr(g, -14, -32, 16, 7.4, 3.4, '#8c5a2a'); /* saddle seat */
    DT.circ(g, -6, -33.4, 3, '#c9973f');
    DT.ln(g, 56, -32, 34, -12, 2.4, '#8c3b2e');  /* bridle rein */
    DT.circ(g, 57, -32.6, 2.8, '#e8c84a');
    DT.ln(g, 46, -46, 60, -38, 2.6, '#8c3b2e');  /* headstall */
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
    DT.circ(g, 9, -14, 5.4, '#7a4a2a');
    if (!o.alt) DT.circ(g, 19, -13, 5, '#8a5a34'); /* alt: one coconut */
    break; }
  case 'fire': {
    DT.shadow(g, 0, 18, 22);
    DT.ln(g, -17, 16, 15, 8, 6.4, '#5a3a20'); DT.ln(g, 17, 16, -15, 8, 6.4, '#6e4726');
    var ff = (o.alt ? 0.72 : 1) * (1 + Math.sin(t * 8 + v * 4) * 0.12); /* alt: dying fire */
    DT.ell(g, 0, -4 * ff, 13, 21 * ff, '#e86a2e');
    DT.ell(g, 0, 2 * ff, 8.6, 14.6 * ff, '#ffb52e');
    DT.ell(g, 0, 7, 4.6, 8.4, '#fff3c4');
    DT.circ(g, -12, -16 - Math.sin(t * 3 + v) * 3, 2, '#ffcf6e');
    DT.circ(g, 11, -24 - Math.cos(t * 2.6 + v) * 3, 1.7, '#ffcf6e');
    break; }
  case 'star': {
    g.translate(0, bob * 0.4); g.rotate(v * 0.4);
    g.beginPath();
    var starR = 11 + (v % 4) * 2.6; /* stars vary, never one icon size */
    for (var si = 0; si < 10; si++) {
      var sa = -Math.PI / 2 + si * Math.PI / 5, sr = si % 2 ? starR * 0.43 : starR;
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
      DT.circ(g, Math.cos(ha) * 21, 16 + Math.sin(ha) * 26, 3.4,
        o.alt && hi % 2 ? '#e86a92' : c); /* alt: berries on the shrub */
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
    if (!o.alt) {
      var pg = g.createRadialGradient(0, -34, 2, 0, -34, 42);
      pg.addColorStop(0, 'rgba(255,205,100,0.55)'); pg.addColorStop(1, 'rgba(255,205,100,0)');
      g.fillStyle = pg; g.beginPath(); g.arc(0, -34, 42, 0, 6.2832); g.fill();
    }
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
