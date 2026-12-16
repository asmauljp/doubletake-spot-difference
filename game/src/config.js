'use strict';
/* DOUBLETAKE — shared layout constants and level table.
   One job: every number the other modules agree on lives here. */
window.DT = window.DT || {};
DT.W = 1280;
DT.H = 720;
DT.TOP_BAR = 72;
DT.BOTTOM_BAR = 56;
/* Two picture panels with a hero counter column between them. */
DT.PANEL_W = 596;
DT.PANEL_H = 560;
DT.PANEL_Y = 84;
DT.PANEL_AX = 16;
DT.PANEL_BX = 668;
DT.COUNTER_X = 640; /* centre of the middle column */
DT.CLICK_R = 30;    /* generous, fair click radius around a difference */
DT.HINTS_PER_LEVEL = 3;
DT.HEARTS = 3;
DT.LEVELS = [
  { id: 'vineyard',  name: 'Vineyard Dawn',        diffs: 5,  time: 150 },
  { id: 'rainforest',name: 'Rainforest Canopy',    diffs: 6,  time: 150 },
  { id: 'atelier',   name: 'Clockmaker Atelier',   diffs: 7,  time: 140 },
  { id: 'oasis',     name: 'Desert Oasis Caravan', diffs: 8,  time: 140 },
  { id: 'bookshop',  name: 'Snowy Bookshop Street',diffs: 9,  time: 130 },
  { id: 'station',   name: 'Vintage Train Station',diffs: 10, time: 130 }
];
DT.FONT = '"Trebuchet MS","Segoe UI",Verdana,sans-serif';
DT.INK = '#241a12';
DT.PAPER = '#f7ead2';
DT.GOLD = '#ffb52e';
DT.TEAL = '#19d3c5';
DT.fmtTime = function (sec) {
  sec = Math.max(0, Math.ceil(sec));
  var m = Math.floor(sec / 60), s = sec % 60;
  return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
};
DT.fmtScore = function (n) {
  return String(Math.max(0, Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
