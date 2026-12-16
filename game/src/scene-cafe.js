// scene-cafe.js — Level 2: The Velvet Spoon café, warm interior, nine differences.
import { rr, cir, ell, tri, poly, line, txt, grad, glow, starField, cat, seeded } from './paint.js';

export function drawCafe(c, right) {
  const W = 576, H = 436;
  // ---- wall & floor ----
  c.fillStyle = grad(c, 0, 0, 0, 330, [[0, '#f2d8ae'], [1, '#e8bd8a']]);
  c.fillRect(0, 0, W, 332);
  c.fillStyle = '#2e6a63'; c.fillRect(0, 252, W, 80);                    // wainscot
  c.fillStyle = '#f7ead0'; c.fillRect(0, 246, W, 8);
  for (let x = 18; x < W; x += 58) { rr(c, x, 266, 42, 52, 5); c.strokeStyle = 'rgba(255,240,210,0.35)'; c.lineWidth = 2.4; c.stroke(); }
  for (let row = 0; row < 3; row++) for (let col = 0; col < 12; col++) {
    c.fillStyle = (row + col) % 2 ? '#8c4a4a' : '#f0dcbc';
    const y = 332 + row * 35, inset = row * 10;
    poly(c, [[col * 52 - inset, y], [(col + 1) * 52 - inset, y], [(col + 1) * 52 - inset - 10, y + 35], [col * 52 - inset - 10, y + 35]], c.fillStyle);
  }
  ell(c, 288, 404, 190, 26, 'rgba(120,40,60,0.55)');                    // rug
  ell(c, 288, 404, 160, 19, 'rgba(255,220,170,0.35)');

  // ---- arched window with night street (left) ----
  rr(c, 34, 48, 132, 196, 58); c.fillStyle = '#5a3a22'; c.fill();
  c.save(); rr(c, 44, 58, 112, 176, 50); c.clip();
  c.fillStyle = grad(c, 0, 58, 0, 234, [[0, '#1d2a5e'], [1, '#5e3a7d']]); c.fillRect(44, 58, 112, 176);
  starField(c, 424, 34, 170, 150);
  cir(c, 128, 92, 15, '#fff3c4'); cir(c, 122, 88, 3, '#e8d9a0');
  poly(c, [[44, 234], [44, 190], [84, 168], [116, 192], [156, 176], [156, 234]], '#241a45');
  for (const [x, y] of [[62, 202], [96, 210], [132, 198], [76, 220], [122, 218]]) {
    c.fillStyle = '#ffd98a'; c.fillRect(x, y, 7, 9);
  }
  if (right) {                                                            // DIFF: cat silhouette appears
    ell(c, 82, 176, 17, 10, '#120c28'); cir(c, 68, 166, 9, '#120c28');
    tri(c, 61, 160, 63, 150, 68, 159, '#120c28'); tri(c, 71, 159, 76, 150, 78, 160, '#120c28');
    c.strokeStyle = '#120c28'; c.lineWidth = 5; c.beginPath();
    c.moveTo(97, 176); c.quadraticCurveTo(112, 168, 108, 152); c.stroke();
  }
  c.restore();
  line(c, 100, 58, 100, 234, '#5a3a22', 6); line(c, 44, 146, 156, 146, '#5a3a22', 6);
  c.fillStyle = '#7a4a2a'; c.fillRect(28, 240, 144, 10);
  for (const x of [58, 92, 128]) {                                        // sill herbs
    poly(c, [[x - 9, 240], [x + 9, 240], [x + 6, 224], [x - 6, 224]], '#c25e3a');
    ell(c, x, 216, 12, 9, '#3d8a4a'); ell(c, x - 8, 221, 8, 6, '#4da35c'); ell(c, x + 8, 221, 8, 6, '#357a42');
  }

  // ---- chalk menu board ----
  rr(c, 188, 52, 138, 128, 8); c.fillStyle = '#5a3a22'; c.fill();
  rr(c, 196, 60, 122, 112, 5); c.fillStyle = '#24382f'; c.fill();
  txt(c, 'MENU', 257, 78, 19, '#ffe9ad');
  line(c, 216, 90, 298, 90, '#ffe9ad', 2);
  const items = [['Soup', '6'], ['Cake', right ? '9' : '7'], ['Tea', '4'], ['Pie', '5']];  // DIFF: cake price
  items.forEach(([name, price], i) => {
    txt(c, name, 212, 104 + i * 16, 14, '#eaf6ee', 'left', 700);
    txt(c, '· · ·', 262, 104 + i * 16, 12, '#9fc4ae');
    txt(c, price, 302, 104 + i * 16, 14, i === 1 ? '#ffd98a' : '#eaf6ee', 'right', 700);
  });
  txt(c, '★ soup of the day ★', 257, 167, 10.5, '#ffc9d6', 'center', 700);

  // ---- clock (DIFF: hands) ----
  glow(c, 362, 92, 44, 'rgba(255,220,150,0.35)');
  cir(c, 362, 92, 34, '#f7ead0'); c.strokeStyle = '#5a3a22'; c.lineWidth = 6;
  c.beginPath(); c.arc(362, 92, 34, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    line(c, 362 + Math.sin(a) * 26, 92 - Math.cos(a) * 26, 362 + Math.sin(a) * 30, 92 - Math.cos(a) * 30, '#5a3a22', 2.4);
  }
  line(c, 362, 92, 362 + (right ? 18 : -14), 92 + (right ? 10 : -12), '#33241a', 5);
  line(c, 362, 92, 362 + 6, 92 - 24, '#33241a', 3.4);
  cir(c, 362, 92, 4, '#c23b4e');

  // ---- shelf with books & jars (right) ----
  c.fillStyle = '#7a4a2a'; c.fillRect(414, 150, 140, 9); c.fillRect(414, 216, 140, 9);
  const bookCols = ['#c23b4e', '#2e8c9e', '#e8a13a', '#5e4a9e', '#3d8a4a', '#c25e3a', '#2e6a8c'];
  bookCols.forEach((col, i) => {
    const h = 40 + (i % 3) * 7;
    c.fillStyle = i === 3 && right ? '#ff8ac2' : col;                    // DIFF: one book turns pink
    rr(c, 422 + i * 17, 150 - h, 14, h, 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.75)'; c.fillRect(424 + i * 17, 150 - h + 7, 10, 3);
  });
  for (const [x, col] of [[452, '#ffd98a'], [486, '#ffb3c2'], [520, '#b8e6c9']]) {
    rr(c, x - 13, 178, 26, 38, 6); c.fillStyle = 'rgba(240,248,255,0.55)'; c.fill();
    c.fillStyle = col; c.fillRect(x - 10, 192, 20, 21);
    rr(c, x - 14, 170, 28, 9, 3); c.fillStyle = '#8a5a2e'; c.fill();
    cir(c, x, 167, 4, '#5a3a22');
  }
  // framed picture
  rr(c, 428, 52, 62, 46, 4); c.fillStyle = '#5a3a22'; c.fill();
  rr(c, 434, 58, 50, 34, 3); c.fillStyle = '#bfe6f2'; c.fill();
  cir(c, 472, 70, 8, '#ffc94d'); poly(c, [[434, 92], [452, 74], [466, 92]], '#3d8a4a');
  poly(c, [[456, 92], [472, 78], [484, 92]], '#2e6a3a');

  // ---- pendant lamps (middle is a DIFF) ----
  [128, 288, 448].forEach((x, i) => {
    line(c, x, 0, x, 34, '#33241a', 3);
    const shade = i === 1 ? (right ? '#2ec4b6' : '#e14b5a') : '#e8a13a';
    glow(c, x, 62, 46, 'rgba(255,210,120,0.4)');
    poly(c, [[x - 26, 58], [x + 26, 58], [x + 12, 32], [x - 12, 32]], shade);
    cir(c, x, 60, 7, '#fff3c4');
  });
  // bunting
  c.strokeStyle = 'rgba(90,58,34,0.7)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(170, 26); c.quadraticCurveTo(288, 52, 406, 26); c.stroke();
  const bunt = ['#e14b5a', '#ffc94d', '#3fe0b0', '#62c7ff', '#ff8ac2'];
  for (let i = 0; i < 9; i++) {
    const t = 0.06 + i * 0.11;
    const x = (1 - t) * (1 - t) * 170 + 2 * (1 - t) * t * 288 + t * t * 406;
    const y = (1 - t) * (1 - t) * 26 + 2 * (1 - t) * t * 52 + t * t * 26;
    tri(c, x - 9, y, x + 9, y, x, y + 17, bunt[i % 5]);
  }

  // ---- counter ----
  rr(c, 158, 300, 286, 84, 8); c.fillStyle = '#6a3f24'; c.fill();
  for (let x = 176; x < 430; x += 42) { rr(c, x, 322, 32, 48, 5); c.strokeStyle = 'rgba(255,220,170,0.3)'; c.lineWidth = 2.4; c.stroke(); }
  rr(c, 148, 286, 306, 18, 7); c.fillStyle = '#f0dcbc'; c.fill();
  c.strokeStyle = '#b08a5a'; c.lineWidth = 2; c.stroke();
  // cake stand with cherry (DIFF)
  line(c, 238, 286, 238, 262, '#9aa3b8', 5); ell(c, 238, 288, 26, 5, '#9aa3b8');
  ell(c, 238, 262, 44, 8, '#e8eef7');
  rr(c, 204, 238, 68, 24, 6); c.fillStyle = '#f7c9d9'; c.fill();
  rr(c, 204, 238, 68, 10, 5); c.fillStyle = '#fff5f8'; c.fill();
  for (let i = 0; i < 6; i++) cir(c, 212 + i * 11, 250, 4.5, '#fff5f8');
  if (!right) { cir(c, 238, 230, 8, '#d81f3e'); cir(c, 235, 227, 2.6, '#ffb3c2'); line(c, 238, 223, 246, 214, '#3d8a4a', 2.4); }
  c.strokeStyle = 'rgba(190,220,240,0.8)'; c.lineWidth = 3;
  c.beginPath(); c.arc(238, 248, 46, Math.PI, 0); c.stroke();            // glass dome hint
  // teapot + cups (one cup is a DIFF)
  ell(c, 322, 272, 24, 17, '#2e8c9e'); cir(c, 322, 256, 6, '#1d5a66');
  poly(c, [[300, 268], [284, 258], [298, 280]], '#2e8c9e');
  c.strokeStyle = '#1d5a66'; c.lineWidth = 5; c.beginPath(); c.arc(348, 270, 11, -1.1, 1.1); c.stroke();
  const cup = (x, col, y = 272) => {
    poly(c, [[x - 13, y], [x + 13, y], [x + 9, y + 16], [x - 9, y + 16]], col);
    ell(c, x, y, 13, 3.6, '#6a3f24');
    c.strokeStyle = col; c.lineWidth = 3.4; c.beginPath(); c.arc(x + 15, y + 8, 6, -1.2, 1.2); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(x - 4, y - 8); c.quadraticCurveTo(x - 8, y - 16, x - 4, y - 24); c.stroke();
    c.beginPath(); c.moveTo(x + 5, y - 8); c.quadraticCurveTo(x + 1, y - 16, x + 5, y - 24); c.stroke();
  };
  cup(382, right ? '#ff8ac2' : '#2ec4b6');
  cup(176, '#e8a13a');
  // till
  rr(c, 402, 252, 40, 34, 5); c.fillStyle = '#3a4a5e'; c.fill();
  rr(c, 408, 236, 28, 18, 4); c.fillStyle = '#b8e6c9'; c.fill();
  txt(c, '12', 422, 246, 12, '#1d4a32');
  for (let r = 0; r < 2; r++) for (let colI = 0; colI < 3; colI++) cir(c, 412 + colI * 10, 264 + r * 10, 3, '#f0dcbc');

  // ---- side tables, chairs, café cat ----
  const table = (x, y) => {
    ell(c, x, y, 46, 13, '#f7ead0'); c.strokeStyle = '#b08a5a'; c.lineWidth = 2.4;
    c.beginPath(); c.ellipse(x, y, 46, 13, 0, 0, Math.PI * 2); c.stroke();
    line(c, x, y + 8, x, y + 52, '#5a3a22', 6); ell(c, x, y + 56, 24, 6, '#5a3a22');
  };
  table(86, 336); table(496, 336);
  cup(68, '#c23b4e', 314);
  // croissant plate on right table
  ell(c, 496, 332, 24, 7, '#e8eef7');
  ell(c, 488, 328, 13, 7, '#d98a3a', -0.4); ell(c, 504, 328, 13, 7, '#e8a13a', 0.4); ell(c, 496, 326, 11, 7, '#c9762a');
  const chair = (x, y, flip) => {
    rr(c, x - 20, y, 40, 10, 4); c.fillStyle = '#8a5a2e'; c.fill();
    rr(c, x + (flip ? 12 : -20), y - 44, 8, 46, 4); c.fill();
    line(c, x - 15, y + 10, x - 17, y + 40, '#6a3f24', 5); line(c, x + 15, y + 10, x + 17, y + 40, '#6a3f24', 5);
  };
  chair(30, 366, false); chair(142, 366, true); chair(440, 366, false); chair(548, 366, true);
  ell(c, 96, 392, 40, 6, 'rgba(0,0,0,0.22)');
  cat(c, 100, 370, 17, '#7a7a96', right ? '#2ec4b6' : '#ffc94d');         // DIFF: bow colour

  // ---- tall plant (right corner, flower is a DIFF) ----
  poly(c, [[508, 436], [552, 436], [544, 392], [516, 392]], '#c25e3a');
  c.fillStyle = '#a84a2e'; c.fillRect(512, 392, 36, 9);
  const leaf = seeded(31);
  for (let i = 0; i < 14; i++) {
    const a = -Math.PI / 2 + (leaf() - 0.5) * 1.9, len = 52 + leaf() * 58;
    const x2 = 530 + Math.cos(a) * len, y2 = 394 + Math.sin(a) * len;
    line(c, 530, 394, x2, y2, '#2e6a3a', 3);
    ell(c, x2, y2, 13, 6, i % 2 ? '#3d8a4a' : '#4da35c', a);
  }
  for (const [x, y] of [[502, 330], [530, 306], [556, 334]]) {
    for (let p = 0; p < 5; p++) {
      const a = p * Math.PI * 2 / 5;
      cir(c, x + Math.cos(a) * 7, y + Math.sin(a) * 7, 6, right && x === 530 ? '#62c7ff' : '#ff8ac2');
    }
    cir(c, x, y, 4.6, '#ffc94d');
  }
  const v = c.createRadialGradient(W / 2, H / 2, H * 0.5, W / 2, H / 2, H * 0.98);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(60,30,10,0.26)');
  c.fillStyle = v; c.fillRect(0, 0, W, H);
}
