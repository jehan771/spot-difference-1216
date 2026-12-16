// scene-garden.js — Level 3: Moonmoth Garden by night, ten differences.
import { rr, cir, ell, tri, poly, line, txt, grad, glow, starField, lantern, seeded } from './paint.js';

export function drawGarden(c, right) {
  const W = 576, H = 436;
  // ---- night sky ----
  c.fillStyle = grad(c, 0, 0, 0, 300, [[0, '#101c44'], [0.6, '#24356e'], [1, '#3a4a7d']]);
  c.fillRect(0, 0, W, 300);
  starField(c, 2026, 90, W, 210);
  glow(c, 64, 52, 52, 'rgba(255,240,190,0.45)');
  cir(c, 64, 52, 23, '#fff3c4'); cir(c, 56, 45, 4, '#e8d9a0'); cir(c, 72, 60, 3.4, '#e8d9a0');
  // hedge + fence
  c.fillStyle = '#1d4630'; c.fillRect(0, 238, W, 66);
  const hedge = seeded(55);
  for (let i = 0; i < 70; i++) cir(c, hedge() * W, 240 + hedge() * 56, 9 + hedge() * 13, i % 2 ? '#26573c' : '#1d4630');
  for (let x = 8; x < W; x += 34) {
    poly(c, [[x, 262], [x + 7, 246], [x + 14, 262], [x + 14, 304], [x, 304]], 'rgba(214,226,240,0.85)');
  }
  c.fillStyle = 'rgba(190,205,228,0.9)'; c.fillRect(0, 272, W, 6); c.fillRect(0, 292, W, 6);
  // lawn + path
  c.fillStyle = grad(c, 0, 300, 0, H, [[0, '#2e6a42'], [1, '#1d4a2e']]);
  c.fillRect(0, 300, W, H - 300);
  const grass = seeded(88);
  for (let i = 0; i < 160; i++) {
    const x = grass() * W, y = 306 + grass() * 126;
    line(c, x, y, x + (grass() - 0.5) * 6, y - 6 - grass() * 6, grass() > 0.5 ? '#3d8a54' : '#26573c', 1.8);
  }
  poly(c, [[258, 436], [318, 436], [302, 330], [274, 330]], '#c9b18a');
  for (let i = 0; i < 5; i++) ell(c, 288 + (i % 2 ? 8 : -8), 348 + i * 19, 21 - i, 7, '#b89a6e');

  // ---- trees ----
  const tree = (x, base, s, apples) => {
    poly(c, [[x - 13 * s, base], [x - 6 * s, base - 108 * s], [x + 6 * s, base - 108 * s], [x + 15 * s, base]], '#4a2f1c');
    line(c, x, base - 92 * s, x - 44 * s, base - 128 * s, '#4a2f1c', 9 * s);
    line(c, x, base - 98 * s, x + 46 * s, base - 136 * s, '#4a2f1c', 9 * s);
    const blobs = [[0, -158, 62], [-52, -128, 44], [54, -132, 46], [-26, -182, 42], [30, -184, 44], [0, -128, 48]];
    for (const [dx, dy, r] of blobs) cir(c, x + dx * s, base + dy * s, r * s, '#1f5236');
    for (const [dx, dy, r] of blobs) cir(c, x + (dx - 8) * s, base + (dy - 9) * s, r * 0.72 * s, '#2a6a46');
    if (apples) {
      const spots = [[-38, -150], [22, -168], [48, -120], [-8, -196], [62, -152], [-58, -118]];
      spots.forEach(([dx, dy], i) => {
        if (right && i === 1) return;                                     // DIFF: one apple gone
        cir(c, x + dx * s, base + dy * s, 6.4 * s, '#e83a4a');
        cir(c, x + dx * s - 2, base + dy * s - 2, 2, '#ffb3c2');
        ell(c, x + dx * s + 5, base + dy * s - 6, 5, 2.6, '#4da35c', -0.6);
      });
    }
  };
  tree(104, 318, 1.0, false);
  tree(478, 322, 0.94, true);

  // ---- owl on the left branch (DIFF: eyes shut) ----
  ell(c, 118, 150, 19, 24, '#8a5a34');
  ell(c, 118, 158, 13, 16, '#e8cfa0');
  cir(c, 118, 128, 16, '#9c6a3e');
  tri(c, 104, 118, 106, 104, 114, 114, '#8a5a34'); tri(c, 122, 114, 130, 104, 132, 118, '#8a5a34');
  cir(c, 111, 128, 7.5, '#f7ead0'); cir(c, 125, 128, 7.5, '#f7ead0');
  if (right) {
    line(c, 105, 128, 117, 128, '#33241a', 3); line(c, 119, 128, 131, 128, '#33241a', 3);
  } else {
    cir(c, 111, 128, 3.6, '#241a10'); cir(c, 125, 128, 3.6, '#241a10');
    cir(c, 112.4, 126.6, 1.3, '#fff'); cir(c, 126.4, 126.6, 1.3, '#fff');
  }
  tri(c, 114, 134, 122, 134, 118, 140, '#e8a13a');
  ell(c, 100, 150, 7, 15, '#7a4a28', 0.4); ell(c, 136, 150, 7, 15, '#7a4a28', -0.4);
  line(c, 110, 174, 110, 180, '#e8a13a', 3); line(c, 126, 174, 126, 180, '#e8a13a', 3);

  // ---- rose arch with lanterns (center lantern is a DIFF) ----
  c.strokeStyle = '#3a5a34'; c.lineWidth = 9;
  c.beginPath(); c.moveTo(212, 330); c.quadraticCurveTo(216, 150, 288, 138);
  c.quadraticCurveTo(360, 150, 364, 330); c.stroke();
  c.strokeStyle = '#2a4630'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(228, 330); c.quadraticCurveTo(232, 168, 288, 158);
  c.quadraticCurveTo(344, 168, 348, 330); c.stroke();
  const roses = seeded(17);
  for (let i = 0; i < 46; i++) {
    const t = roses();
    const x = 212 + t * 152 + (roses() - 0.5) * 26;
    const y = 330 - Math.sin(t * Math.PI) * 186 - roses() * 14;
    ell(c, x, y, 8, 5, '#2a6a46', roses() * 3);
    if (i % 2 === 0) { cir(c, x, y, 5.6, i % 4 ? '#ff6b8a' : '#e83a5e'); cir(c, x, y, 2.4, '#ffd98a'); }
  }
  lantern(c, 232, 196, 10, '#ffb340');
  lantern(c, 288, 172, 12, right ? '#62c7ff' : '#ff8ac2');
  lantern(c, 344, 196, 10, '#ffb340');
  line(c, 288, 140, 288, 158, '#1a1230', 2.4);

  // ---- fountain (orb colour is a DIFF) ----
  ell(c, 288, 336, 74, 17, '#5e7a9e'); ell(c, 288, 331, 74, 16, '#8fb8d9');
  ell(c, 288, 331, 62, 12, '#62b8e8');
  for (let i = 0; i < 12; i++) line(c, 240 + i * 9, 328 + (i % 3) * 3, 252 + i * 9, 328 + (i % 3) * 3, 'rgba(255,255,255,0.65)', 2);
  poly(c, [[278, 330], [298, 330], [293, 282], [283, 282]], '#7a94b5');
  ell(c, 288, 282, 34, 9, '#8fb8d9'); ell(c, 288, 279, 28, 7, '#62b8e8');
  line(c, 288, 279, 288, 248, '#7a94b5', 8);
  glow(c, 288, 238, 34, 'rgba(255,220,150,0.5)');
  cir(c, 288, 238, 13, right ? '#b07aff' : '#ffc94d');
  cir(c, 283, 233, 4, 'rgba(255,255,255,0.85)');
  c.strokeStyle = 'rgba(170,225,255,0.85)'; c.lineWidth = 3; c.lineCap = 'round';
  for (const dir of [-1, 1]) {
    c.beginPath(); c.moveTo(288, 246);
    c.quadraticCurveTo(288 + dir * 34, 256, 288 + dir * 40, 292); c.stroke();
    c.beginPath(); c.moveTo(288 + dir * 26, 284);
    c.quadraticCurveTo(288 + dir * 58, 296, 288 + dir * 62, 328); c.stroke();
  }
  for (const [x, y] of [[248, 300], [328, 300], [262, 322], [314, 322]]) cir(c, x, y, 2.6, '#dff4ff');

  // ---- bench with cushion (DIFF) ----
  for (let i = 0; i < 3; i++) { rr(c, 112, 300 + i * 11, 112, 8, 4); c.fillStyle = '#6a4526'; c.fill(); }
  rr(c, 108, 334, 120, 10, 4); c.fillStyle = '#7a5130'; c.fill();
  rr(c, 128, 320, 80, 15, 7); c.fillStyle = right ? '#2ec4b6' : '#e14b5a'; c.fill();
  for (let i = 0; i < 4; i++) cir(c, 142 + i * 18, 327, 2.6, 'rgba(255,255,255,0.7)');
  line(c, 118, 344, 114, 368, '#33241a', 6); line(c, 218, 344, 222, 368, '#33241a', 6);
  ell(c, 168, 372, 62, 7, 'rgba(0,0,0,0.28)');

  // ---- mushrooms (spots are a DIFF) ----
  const mushroom = (x, y, s, spots) => {
    poly(c, [[x - 6 * s, y], [x + 6 * s, y], [x + 4 * s, y - 18 * s], [x - 4 * s, y - 18 * s]], '#f2e4c8');
    c.beginPath(); c.arc(x, y - 16 * s, 17 * s, Math.PI, 0); c.closePath();
    c.fillStyle = '#d83a4a'; c.fill();
    if (spots) for (const [dx, dy, r] of [[-8, -24, 3.4], [2, -29, 4], [10, -21, 2.8]])
      cir(c, x + dx * s, y + dy * s, r * s, '#fff5e6');
  };
  mushroom(66, 402, 1.25, !right);
  mushroom(100, 410, 0.8, true);
  mushroom(38, 414, 0.65, true);

  // ---- flower beds (one tulip is a DIFF) ----
  const tulip = (x, y, col) => {
    line(c, x, y, x, y - 22, '#2e7a42', 3);
    ell(c, x - 7, y - 8, 8, 3.4, '#3d8a54', -0.7); ell(c, x + 7, y - 6, 8, 3.4, '#2e7a42', 0.7);
    poly(c, [[x - 7, y - 34], [x - 2, y - 26], [x, y - 36], [x + 3, y - 26], [x + 7, y - 34], [x + 6, y - 20], [x - 6, y - 20]], col);
  };
  const bed = [[238, '#ff6b8a'], [262, '#ffc94d'], [314, '#ff8ac2'], [338, null], [362, '#b07aff']];
  for (const [x, col] of bed) tulip(x, 424, col ?? (right ? '#ffffff' : '#ff4757'));
  for (const [x, col] of [[150, '#ffc94d'], [178, '#ff8ac2'], [206, '#ffffff']]) tulip(x, 428, col);
  const dots = seeded(64);
  for (let i = 0; i < 36; i++) cir(c, 20 + dots() * 536, 386 + dots() * 44, 2.4, ['#ffd98a', '#ff8ac2', '#ffffff'][i % 3]);

  // ---- pond with duck & frog (both DIFFs) ----
  ell(c, 472, 398, 96, 34, '#1d4a6e'); ell(c, 472, 394, 92, 31, '#2a6a9e');
  ell(c, 446, 386, 52, 14, 'rgba(140,210,255,0.35)');
  for (let i = 0; i < 8; i++) line(c, 404 + i * 16, 402 + (i % 3) * 7, 420 + i * 16, 402 + (i % 3) * 7, 'rgba(200,235,255,0.55)', 2.2);
  ell(c, 512, 410, 24, 9, '#2e7a42'); ell(c, 420, 416, 19, 7, '#357a42');
  cir(c, 512, 404, 6, '#ff8ac2'); cir(c, 512, 404, 2.6, '#ffc94d');
  if (!right) {                                                            // duck
    ell(c, 442, 384, 19, 11, '#f7f2e2'); cir(c, 426, 374, 9, '#f7f2e2');
    poly(c, [[418, 374], [406, 378], [418, 381]], '#e8a13a');
    cir(c, 424, 372, 1.9, '#241a10');
    ell(c, 448, 382, 11, 6, '#e2d8c2', -0.3);
    tri(c, 459, 378, 470, 370, 461, 386, '#f7f2e2');
  }
  if (!right) {                                                            // frog on the lily
    ell(c, 508, 402, 10, 7, '#4da35c');
    cir(c, 502, 395, 4, '#4da35c'); cir(c, 514, 395, 4, '#4da35c');
    cir(c, 502, 395, 1.9, '#241a10'); cir(c, 514, 395, 1.9, '#241a10');
  }
  // reeds
  for (const x of [386, 396, 548, 558]) {
    line(c, x, 414, x + (x < 450 ? -4 : 4), 372, '#2e7a42', 3.4);
    ell(c, x + (x < 450 ? -4 : 4), 368, 4, 11, '#8a5a34');
  }
  // signpost (arrow is a DIFF)
  line(c, 392, 372, 392, 312, '#4a2f1c', 7);
  const dir = right ? -1 : 1;
  poly(c, [[392 - 30 * dir, 318], [392 + 26 * dir, 318], [392 + 40 * dir, 328], [392 + 26 * dir, 338], [392 - 30 * dir, 338]], '#f4ead8');
  txt(c, 'POND', 392 - 2 * dir, 328, 12, '#4a2f1c');

  // ---- fireflies ----
  const flies = seeded(1234);
  for (let i = 0; i < 26; i++) {
    const x = 16 + flies() * 544, y = 120 + flies() * 280;
    glow(c, x, y, 11, 'rgba(255,240,150,0.5)');
    cir(c, x, y, 2, '#fff6b8');
  }
  const v = c.createRadialGradient(W / 2, H / 2, H * 0.48, W / 2, H / 2, H * 0.98);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(6,10,34,0.36)');
  c.fillStyle = v; c.fillRect(0, 0, W, H);
}
