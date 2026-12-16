// paint.js — tiny canvas helpers shared by every hand-drawn scene.
export function rr(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);   // arcTo overshoots wildly past half-size
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
export function cir(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); }
}
export function line(c, x1, y1, x2, y2, stroke, w = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
export function txt(c, s, x, y, size, fill, align = 'center', weight = 900) {
  c.font = `${weight} ${size}px "Trebuchet MS","Segoe UI",sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = fill;
  c.fillText(s, x, y);
}
export function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [at, col] of stops) g.addColorStop(at, col);
  return g;
}
export function glow(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
// Deterministic scatter: same stars / speckles in both panels, every run.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function starField(c, seed, n, w, h, color = '#ffffff') {
  const rnd = seeded(seed);
  for (let i = 0; i < n; i++) {
    const x = rnd() * w, y = rnd() * h, r = 0.7 + rnd() * 1.7;
    c.globalAlpha = 0.35 + rnd() * 0.65;
    cir(c, x, y, r, color);
    if (r > 1.9) { line(c, x - 5, y, x + 5, y, color, 1); line(c, x, y - 5, x, y + 5, color, 1); }
  }
  c.globalAlpha = 1;
}
export function lantern(c, x, y, s, body, glowOn = true) {
  if (glowOn) glow(c, x, y, s * 3.1, 'rgba(255,180,60,0.34)');
  ell(c, x, y, s * 0.78, s, body);
  c.strokeStyle = 'rgba(90,40,0,0.55)'; c.lineWidth = 1.4;
  for (const k of [-0.45, 0, 0.45]) {
    c.beginPath(); c.ellipse(x, y, Math.abs(k) * s + 2, s, 0, 0, Math.PI * 2); c.stroke();
  }
  rr(c, x - s * 0.42, y - s - 3, s * 0.84, 5, 2); c.fillStyle = '#5a3410'; c.fill();
  rr(c, x - s * 0.42, y + s - 2, s * 0.84, 5, 2); c.fill();
  line(c, x, y + s + 3, x, y + s + 10, '#ffc94d', 2);
}
export function cat(c, x, y, s, fur, bow) {
  ell(c, x, y, s * 1.05, s * 0.72, fur);                       // body
  cir(c, x - s * 0.75, y - s * 0.62, s * 0.58, fur);          // head
  tri(c, x - s * 1.2, y - s * 1.05, x - s * 1.05, y - s * 1.55, x - s * 0.72, y - s * 1.12, fur);
  tri(c, x - s * 0.55, y - s * 1.12, x - s * 0.35, y - s * 1.55, x - s * 0.22, y - s * 1.0, fur);
  c.strokeStyle = fur; c.lineWidth = s * 0.34; c.lineCap = 'round';   // tail curl
  c.beginPath(); c.moveTo(x + s * 0.95, y); c.quadraticCurveTo(x + s * 1.7, y - s * 0.2, x + s * 1.55, y - s * 1.05); c.stroke();
  cir(c, x - s * 0.92, y - s * 0.68, s * 0.09, '#241a45');    // eyes
  cir(c, x - s * 0.58, y - s * 0.68, s * 0.09, '#241a45');
  tri(c, x - s * 0.8, y - s * 0.5, x - s * 0.68, y - s * 0.5, x - s * 0.74, y - s * 0.4, '#ff8fa3');
  if (bow) {                                                  // bow tie / collar bell
    tri(c, x - s * 0.72, y - s * 0.08, x - s * 1.12, y - s * 0.28, x - s * 1.12, y + s * 0.14, bow);
    tri(c, x - s * 0.72, y - s * 0.08, x - s * 0.32, y - s * 0.28, x - s * 0.32, y + s * 0.14, bow);
    cir(c, x - s * 0.72, y - s * 0.08, s * 0.14, bow);
  }
}
export function gull(c, x, y, s, stroke = '#eaf6ff') {
  c.strokeStyle = stroke; c.lineWidth = 2.4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x - s * 0.4, y - s * 0.7, x, y);
  c.quadraticCurveTo(x + s * 0.4, y - s * 0.7, x + s, y); c.stroke();
}
