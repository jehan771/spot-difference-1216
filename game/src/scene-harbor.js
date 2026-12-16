// scene-harbor.js — Level 1: Lantern Harbor at dusk, drawn fresh every frame.
// `right` flips exactly the eight planted differences; everything else is identical.
import { rr, cir, ell, tri, poly, line, txt, grad, glow, starField, lantern, cat, gull, seeded } from './paint.js';

export function drawHarbor(c, right) {
  const W = 576, H = 436;
  // ---- sky, moon, stars ----
  c.fillStyle = grad(c, 0, 0, 0, 270, [[0, '#1b2456'], [0.55, '#4a2f7d'], [0.85, '#c65d7b'], [1, '#f2a65a']]);
  c.fillRect(0, 0, W, 272);
  starField(c, 1216, 70, W, 170);
  glow(c, 505, 54, 62, 'rgba(255,240,190,0.5)');
  cir(c, 505, 54, 27, '#fff3c4');
  cir(c, 496, 46, 5, '#e8d9a0'); cir(c, 514, 63, 4, '#e8d9a0'); cir(c, 508, 40, 3, '#e8d9a0');
  if (right) cir(c, 521, 46, 24, '#2a2a63');               // DIFF 1: crescent moon
  // clouds
  c.fillStyle = 'rgba(70,50,120,0.75)';
  for (const [x, y, s] of [[120, 52, 1], [300, 36, 0.8], [420, 86, 0.65], [60, 118, 0.55]]) {
    ell(c, x, y, 46 * s, 13 * s); ell(c, x - 30 * s, y + 5 * s, 30 * s, 10 * s); ell(c, x + 32 * s, y + 5 * s, 32 * s, 10 * s);
  }
  gull(c, 185, 70, 13); gull(c, 222, 88, 10); gull(c, 150, 96, 9); gull(c, 392, 60, 11);
  // distant hills + far shore lights
  poly(c, [[0, 252], [90, 205], [190, 238], [290, 198], [400, 240], [500, 212], [576, 244], [576, 272], [0, 272]], '#35245f');
  const rnd = seeded(77);
  for (let i = 0; i < 26; i++) cir(c, 10 + rnd() * 556, 238 + rnd() * 24, 1.6, '#ffd98a');

  // ---- sea ----
  c.fillStyle = grad(c, 0, 262, 0, 372, [[0, '#7a4a7d'], [0.25, '#2e4a8c'], [1, '#16305e']]);
  c.fillRect(0, 262, W, 112);
  const wave = seeded(99);
  for (let i = 0; i < 90; i++) {
    const x = wave() * W, y = 270 + wave() * 96, len = 8 + wave() * 26;
    c.globalAlpha = 0.25 + wave() * 0.5;
    line(c, x, y, x + len, y, wave() > 0.6 ? '#ffc98a' : '#9fd8ff', 2);
  }
  c.globalAlpha = 1;
  // moon glitter path
  for (let i = 0; i < 22; i++) {
    const y = 272 + i * 4.6, wob = Math.sin(i * 1.7) * 14;
    line(c, 488 + wob, y, 522 + wob, y, 'rgba(255,240,190,0.55)', 2.4);
  }

  // ---- lighthouse (left) ----
  poly(c, [[28, 300], [52, 258], [112, 258], [138, 300], [138, 318], [28, 318]], '#3a3358');
  ell(c, 58, 296, 22, 10, '#4a4470'); ell(c, 112, 302, 26, 11, '#4a4470');
  poly(c, [[62, 262], [68, 140], [96, 140], [102, 262]], '#f4ead8');
  c.save(); c.beginPath(); c.moveTo(62, 262); c.lineTo(68, 140); c.lineTo(96, 140); c.lineTo(102, 262); c.closePath(); c.clip();
  c.fillStyle = '#e14b5a';
  c.fillRect(58, 168, 48, 26); c.fillRect(58, 220, 48, 26);
  c.restore();
  rr(c, 76, 196, 12, 18, 5); c.fillStyle = '#2a2a4e'; c.fill();
  cir(c, 82, 203, 3.4, '#ffd98a');
  rr(c, 60, 128, 44, 12, 4); c.fillStyle = '#2a2a4e'; c.fill();          // gallery
  for (let i = 0; i < 6; i++) line(c, 64 + i * 7, 128, 64 + i * 7, 116, '#2a2a4e', 2.4);
  rr(c, 68, 92, 28, 26, 4); c.fillStyle = right ? '#5a6a8c' : '#ffe9a8'; c.fill();  // DIFF 2: lamp dark
  if (!right) {
    glow(c, 82, 104, 52, 'rgba(255,230,150,0.65)');
    poly(c, [[96, 96], [300, 58], [306, 92], [96, 116]], 'rgba(255,240,190,0.20)');
    poly(c, [[68, 96], [4, 74], [2, 104], [68, 114]], 'rgba(255,240,190,0.16)');
  }
  tri(c, 62, 92, 102, 92, 82, 68, '#c23b4e'); cir(c, 82, 66, 4, '#ffc94d');
  rr(c, 74, 238, 16, 24, 7); c.fillStyle = '#5a3410'; c.fill();

  // ---- harbor houses (right) ----
  const houses = [
    { x: 398, w: 62, h: 74, wall: '#8c4a63', roof: '#4a2a5e' },
    { x: 458, w: 56, h: 92, wall: '#a86a4a', roof: '#5e2a3a' },
    { x: 512, w: 58, h: 66, wall: '#4a6a8c', roof: '#2a3a5e' },
  ];
  for (const hs of houses) {
    const top = 272 - hs.h;
    c.fillStyle = hs.wall; c.fillRect(hs.x, top, hs.w, hs.h);
    tri(c, hs.x - 6, top, hs.x + hs.w + 6, top, hs.x + hs.w / 2, top - 30, hs.roof);
    c.fillStyle = 'rgba(255,255,255,0.10)'; c.fillRect(hs.x, top, 7, hs.h);
  }
  // windows (one is DIFF 6)
  const win = (x, y, lit) => {
    rr(c, x, y, 15, 19, 3); c.fillStyle = lit ? '#ffd98a' : '#23234a'; c.fill();
    c.strokeStyle = '#2a1a3a'; c.lineWidth = 2; c.stroke();
    line(c, x + 7.5, y, x + 7.5, y + 19, '#2a1a3a', 1.6); line(c, x, y + 9.5, x + 15, y + 9.5, '#2a1a3a', 1.6);
    if (lit) glow(c, x + 7, y + 9, 20, 'rgba(255,200,100,0.35)');
  };
  win(410, 216, true); win(434, 216, false); win(410, 244, false);
  win(468, 198, true); win(490, 198, true);
  win(468, 224, !right);                                    // DIFF 6: window goes dark
  win(490, 224, false); win(524, 228, true); win(546, 228, false); win(524, 252, false);
  rr(c, 476, 246, 18, 26, 8); c.fillStyle = '#3a2410'; c.fill(); cir(c, 490, 260, 2, '#ffc94d');
  // awning + shop sign
  for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#f4ead8' : '#e14b5a'; c.fillRect(402 + i * 12, 240, 12, 9); }

  // ---- lantern string across the bay ----
  c.strokeStyle = 'rgba(20,14,40,0.8)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(104, 118); c.quadraticCurveTo(292, 176, 470, 122); c.stroke();
  const stringCols = ['#ffb340', '#ff6b7a', '#3fe0b0', '#ffb340', '#62c7ff', '#ff6b7a', '#ffb340'];
  for (let i = 0; i < 7; i++) {
    const t = 0.08 + i * 0.14;
    const x = (1 - t) * (1 - t) * 104 + 2 * (1 - t) * t * 292 + t * t * 470;
    const y = (1 - t) * (1 - t) * 118 + 2 * (1 - t) * t * 176 + t * t * 122;
    line(c, x, y, x, y + 7, '#1a1230', 2);
    const isDiff = i === 3;
    lantern(c, x, y + 19, 11, isDiff && right ? '#b07aff' : stringCols[i]);  // DIFF 3: purple lantern
  }

  // ---- big sailboat (center) ----
  line(c, 308, 148, 308, 318, '#4a2f18', 5);
  line(c, 308, 152, 246, 312, 'rgba(240,230,210,0.7)', 1.6);
  line(c, 308, 152, 376, 312, 'rgba(240,230,210,0.7)', 1.6);
  poly(c, [[314, 162], [314, 296], [374, 296]], '#f7efdc');            // main sail
  poly(c, [[302, 176], [302, 296], [252, 296]], '#f2dfc0');            // fore sail
  if (!right) {                                                        // DIFF 5: sail stripe
    c.save(); c.beginPath(); c.moveTo(314, 162); c.lineTo(314, 296); c.lineTo(374, 296); c.closePath(); c.clip();
    c.fillStyle = '#e14b5a'; c.fillRect(310, 226, 70, 17); c.fillStyle = '#2e8c9e'; c.fillRect(310, 247, 70, 8);
    c.restore();
  }
  cir(c, 338, 272, 11, '#ffc94d'); txt(c, '★', 338, 273, 15, '#8a5200');
  poly(c, [[238, 312], [388, 312], [366, 342], [262, 342]], '#7a3b2e'); // hull
  c.fillStyle = '#9c5138'; c.fillRect(238, 312, 150, 8);
  for (let i = 0; i < 4; i++) cir(c, 272 + i * 28, 328, 5, '#ffd98a');
  // flag (DIFF 4)
  poly(c, [[308, 144], [308, 168], [348, 156]], right ? '#2ec4b6' : '#ff4757');
  cir(c, 320, 156, 4.5, '#fff7e6');
  lantern(c, 376, 300, 8, '#ffb340');
  ell(c, 312, 350, 86, 7, 'rgba(160,210,255,0.25)');

  // ---- little rowboat (left-center) ----
  poly(c, [[150, 322], [228, 322], [214, 342], [164, 342]], '#2e6a7d');
  c.fillStyle = '#3d8aa3'; c.fillRect(150, 322, 78, 6);
  line(c, 178, 322, 158, 300, '#8a5a2e', 4); line(c, 202, 322, 224, 302, '#8a5a2e', 4);
  rr(c, 182, 308, 18, 14, 3); c.fillStyle = '#c98a4a'; c.fill();
  ell(c, 189, 348, 48, 5, 'rgba(160,210,255,0.22)');

  // ---- dock foreground ----
  c.fillStyle = grad(c, 0, 360, 0, H, [[0, '#6a4526'], [1, '#45301c']]);
  c.fillRect(0, 362, W, H - 362);
  for (let x = 0; x < W; x += 48) line(c, x, 362, x - 8, H, 'rgba(30,18,8,0.55)', 3);
  line(c, 0, 388, W, 388, 'rgba(30,18,8,0.4)', 2.4); line(c, 0, 414, W, 414, 'rgba(30,18,8,0.4)', 2.4);
  c.fillStyle = '#54381e'; c.fillRect(0, 358, W, 7);
  for (const x of [36, 196, 356, 516]) { rr(c, x, 344, 13, 30, 4); c.fillStyle = '#4a2f18'; c.fill(); }
  // crates & barrels
  const crate = (x, y, s) => {
    c.fillStyle = '#a8763e'; c.fillRect(x, y, s, s);
    c.strokeStyle = '#6a4526'; c.lineWidth = 3; c.strokeRect(x + 2, y + 2, s - 4, s - 4);
    line(c, x, y, x + s, y + s, '#6a4526', 2.4); line(c, x + s, y, x, y + s, '#6a4526', 2.4);
  };
  crate(18, 384, 42); crate(26, 350, 34); crate(496, 390, 40);
  const barrel = (x, y) => {
    ell(c, x, y, 17, 24, '#8a5a30'); ell(c, x, y - 22, 15, 6, '#a8763e');
    c.strokeStyle = '#4a2f18'; c.lineWidth = 3;
    c.beginPath(); c.ellipse(x, y - 10, 17, 5, 0, 0, Math.PI); c.stroke();
    c.beginPath(); c.ellipse(x, y + 12, 17, 5, 0, 0, Math.PI); c.stroke();
  };
  barrel(86, 402); barrel(452, 404);
  // coiled rope + bucket + fish basket
  ell(c, 262, 408, 23, 10, '#b89a5e');
  c.strokeStyle = '#e2c488'; c.lineWidth = 3.4;
  for (const r of [15, 10, 5]) { c.beginPath(); c.ellipse(262, 408, r + 6, r * 0.55, 0, 0, Math.PI * 2); c.stroke(); }
  poly(c, [[300, 396], [326, 396], [322, 420], [304, 420]], '#62c7ff');
  ell(c, 313, 396, 13, 4, '#9fd8ff');
  c.strokeStyle = '#d9e6f2'; c.lineWidth = 2.6;
  c.beginPath(); c.arc(313, 396, 13, Math.PI, 0); c.stroke();
  tri(c, 306, 396, 300, 384, 312, 390, '#9fd8ff');
  // signpost (DIFF 7)
  line(c, 402, 424, 402, 330, '#4a2f18', 7);
  rr(c, 362, 332, 84, 34, 7); c.fillStyle = '#f4ead8'; c.fill();
  c.strokeStyle = '#8a5a2e'; c.lineWidth = 3; c.stroke();
  txt(c, right ? 'CRAB' : 'FISH', 404, 343, 17, '#7a3b2e');
  if (right) {
    ell(c, 404, 359, 11, 6.5, '#e14b5a');
    cir(c, 388, 350, 5.5, '#e14b5a'); cir(c, 420, 350, 5.5, '#e14b5a');
    line(c, 394, 356, 388, 352, '#e14b5a', 3); line(c, 414, 356, 420, 352, '#e14b5a', 3);
    line(c, 394, 362, 386, 366, '#c23b4e', 2.4); line(c, 414, 362, 422, 366, '#c23b4e', 2.4);
    cir(c, 400, 354, 1.9, '#241a10'); cir(c, 408, 354, 1.9, '#241a10');
  } else {
    ell(c, 402, 358, 12, 6, '#2e8c9e');
    tri(c, 412, 358, 422, 350, 422, 366, '#2e8c9e');
    cir(c, 396, 356, 1.8, '#241a10');
  }
  lantern(c, 402, 318, 10, '#ffb340');
  // cat on the dock (DIFF 8: fur colour)
  ell(c, 148, 414, 42, 7, 'rgba(0,0,0,0.3)');
  cat(c, 148, 394, 17, right ? '#9aa3b8' : '#f08c3a', '#e14b5a');
  // dock lanterns on posts
  for (const x of [196, 356, 516]) { line(c, x + 6, 346, x + 6, 322, '#2a1a10', 4); lantern(c, x + 6, 312, 9, '#ffb340'); }
  // vignette
  const v = c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 0.95);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(10,6,30,0.34)');
  c.fillStyle = v; c.fillRect(0, 0, W, H);
}
