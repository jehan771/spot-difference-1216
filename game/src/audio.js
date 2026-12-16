// audio.js — every sound is synthesized with WebAudio; no files, no network.
let ctx = null;
export let soundOn = true;

export function setSound(on) { soundOn = on; }
export function unlockAudio() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
}
function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  if (!ctx || !soundOn) return;
  const t = ctx.currentTime + at;
  const osc = ctx.createOscillator(), g = ctx.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}
export function playFind(streak) {
  const base = 660 + Math.min(streak, 6) * 60;
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
  tone(base * 2, 0.14, 0.36, 'triangle', 0.1);
}
export function playMiss() {
  tone(196, 0, 0.24, 'square', 0.07);
  tone(147, 0.09, 0.3, 'square', 0.07);
}
export function playHint() {
  tone(1046, 0, 0.18, 'triangle', 0.12);
  tone(1568, 0.1, 0.26, 'triangle', 0.1);
}
export function playTick() { tone(880, 0, 0.07, 'square', 0.045); }
export function playWin() {
  [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.12, 0.42, 'triangle', 0.15));
}
export function playLose() {
  [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.17, 0.4, 'sine', 0.14));
}
export function playClick() { tone(740, 0, 0.08, 'triangle', 0.08); }
