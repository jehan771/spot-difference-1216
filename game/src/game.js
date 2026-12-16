// game.js — Twin Lanterns: state, input, scoring, markers and the render loop.
import { LEVELS, PANEL } from './levels.js';
import { rr, cir, txt, glow } from './paint.js';
import {
  unlockAudio, setSound, playFind, playMiss, playHint,
  playTick, playWin, playLose, playClick,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const canvas = $('stage'), ctx = canvas.getContext('2d');

const state = {
  mode: 'menu',            // menu | playing | paused | won | lost
  levelIndex: 0,
  found: new Set(), foundAt: new Map(),
  mistakes: 0, hintsLeft: 3, hintIndex: -1, hintUntil: 0,
  score: 0, streak: 1, timeLeft: 120, lastTickSecond: -1,
  wrongMarks: [], particles: [], shakeUntil: 0, shakePanel: 0,
  hover: null, startedAt: 0, sound: true,
};
let panelImages = [null, null];   // pre-rendered left / right pictures
let lastFrame = performance.now();

const level = () => LEVELS[state.levelIndex];
const remaining = () => level().diffs.length - state.found.size;

function store(key, value) {
  try { if (value === undefined) return localStorage.getItem(key); localStorage.setItem(key, value); }
  catch { return null; }
}
let bestScore = Number(store('twin-lanterns-best') || 0);
let starsWon = JSON.parse(store('twin-lanterns-stars') || '[0,0,0]');

// ---------- level setup ----------
function prerenderPanels() {
  panelImages = [false, true].map((right) => {
    const off = document.createElement('canvas');
    off.width = PANEL.w; off.height = PANEL.h;
    level().draw(off.getContext('2d'), right);
    return off;
  });
}
function startLevel(index) {
  state.levelIndex = index;
  state.found = new Set(); state.foundAt = new Map();
  state.mistakes = 0; state.hintsLeft = level().hints;
  state.hintIndex = -1; state.score = 0; state.streak = 1;
  state.timeLeft = level().time; state.lastTickSecond = -1;
  state.wrongMarks = []; state.particles = [];
  state.mode = 'playing'; state.startedAt = performance.now();
  prerenderPanels();
  $('overlay').classList.add('hidden');
  say(`Level ${index + 1} — ${level().name}. ${level().diffs.length} differences are hiding. Click either picture!`);
  syncHud();
}
function showMenu(title, text, eyebrow, primaryLabel, primaryAction) {
  state.mode = title === 'Paused' ? 'paused' : state.mode;
  $('overlay-eyebrow').textContent = eyebrow;
  $('overlay-title').textContent = title;
  $('overlay-text').innerHTML = text;
  const btn = $('primary-btn');
  btn.textContent = primaryLabel;
  btn.onclick = () => { unlockAudio(); playClick(); primaryAction(); };
  buildLevelCards();
  $('overlay').classList.remove('hidden');
}
function buildLevelCards() {
  const wrap = $('level-cards');
  wrap.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'level-card' + (i === state.levelIndex ? ' selected' : '');
    const stars = '★'.repeat(starsWon[i]) + '☆'.repeat(3 - starsWon[i]);
    card.innerHTML = `<span class="icon">${lv.icon}</span><b>${i + 1}. ${lv.name}</b>` +
      `<small>${lv.tagline}</small><small>${Math.floor(lv.time / 60)}:${String(lv.time % 60).padStart(2, '0')} · ${lv.hints} hints</small>` +
      `<span class="stars">${stars}</span>`;
    card.onclick = () => { unlockAudio(); playClick(); startLevel(i); };
    wrap.appendChild(card);
  });
}

// ---------- HUD ----------
function say(msg) { $('message').textContent = msg; }
let toastTimer = 0;
function toast(msg) {
  const el = $('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1600);
}
function syncHud() {
  const lv = level();
  $('level-name').textContent = `Level ${state.levelIndex + 1} · ${lv.name}`;
  $('counter').textContent = `${state.found.size} / ${lv.diffs.length}`;
  $('remaining').textContent = remaining() === 1 ? '1 LEFT!' : `${remaining()} LEFT`;
  $('score').textContent = state.score;
  $('streak').textContent = `streak ×${state.streak}`;
  $('hearts').textContent = '♥'.repeat(3 - state.mistakes) + '♡'.repeat(state.mistakes);
  $('mistakes').textContent = state.mistakes === 0 ? 'no mistakes' : `${state.mistakes} mistake${state.mistakes > 1 ? 's' : ''}`;
  $('hint-btn').innerHTML = `💡 Hint (${state.hintsLeft}) <kbd>H</kbd>`;
  $('hint-btn').disabled = state.mode !== 'playing' || state.hintsLeft <= 0;
  $('best').textContent = `Best score ${bestScore}`;
  const pips = $('pips');
  pips.innerHTML = '';
  lv.diffs.forEach((d, i) => {
    const pip = document.createElement('span');
    pip.className = 'pip' + (state.found.has(i) ? ' found' : '');
    pip.textContent = '✓';
    pip.title = state.found.has(i) ? d.label : 'Still hiding…';
    pips.appendChild(pip);
  });
}
function syncTimer() {
  const t = Math.max(0, Math.ceil(state.timeLeft));
  $('timer').textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  $('timer').className = state.timeLeft <= 20 && state.mode === 'playing' ? 'low' : '';
  const fill = $('time-fill');
  fill.style.width = `${(state.timeLeft / level().time) * 100}%`;
  fill.className = state.timeLeft <= 20 ? 'low' : '';
  fill.id = 'time-fill';
}

// ---------- gameplay ----------
function burst(x, y) {
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + Math.random() * 0.3;
    const sp = 1.2 + Math.random() * 3.2;
    state.particles.push({
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.1,
      life: 1, hue: [45, 160, 200, 340][i % 4],
    });
  }
}
function findDifference(i, panelX) {
  const d = level().diffs[i];
  state.found.add(i);
  state.foundAt.set(i, performance.now());
  const gained = 100 * state.streak;
  state.score += gained;
  playFind(state.streak);
  burst(panelX + d.x, PANEL.y + d.y);
  toast(`✓ Found! +${gained} — ${remaining()} left`);
  say(`✓ ${d.label}. ${remaining() === 0 ? '' : `${remaining()} still hiding.`}`);
  state.streak = Math.min(5, state.streak + 1);
  if (state.hintIndex === i) state.hintIndex = -1;
  syncHud();
  if (remaining() === 0) winLevel();
}
function missClick(x, y, panel) {
  state.mistakes++;
  state.streak = 1;
  state.score = Math.max(0, state.score - 25);
  state.wrongMarks.push({ x, y, panel, at: performance.now() });
  state.shakeUntil = performance.now() + 320;
  state.shakePanel = panel;
  playMiss();
  toast(state.mistakes >= 3 ? '✗ Third mistake!' : `✗ Not there — ${3 - state.mistakes} heart${3 - state.mistakes > 1 ? 's' : ''} left`);
  say('✗ Those two spots match. Look for a colour, a shape, or something missing.');
  syncHud();
  if (state.mistakes >= 3) loseLevel('Three mistakes — the lanterns gutter out.');
}
function panelPoint(event) {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (canvas.width / rect.width);
  const y = (event.clientY - rect.top) * (canvas.height / rect.height);
  for (const [panel, px] of [[0, PANEL.leftX], [1, PANEL.rightX]]) {
    if (x >= px && x <= px + PANEL.w && y >= PANEL.y && y <= PANEL.y + PANEL.h) {
      return { panel, px, x: x - px, y: y - PANEL.y, absX: x, absY: y };
    }
  }
  return null;
}
canvas.addEventListener('click', (event) => {
  unlockAudio();
  if (state.mode !== 'playing') return;
  const p = panelPoint(event);
  if (!p) return;
  let best = -1, bestDist = Infinity;
  level().diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(p.x - d.x, p.y - d.y);
    if (dist < d.r + 12 && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) findDifference(best, p.px);
  else missClick(p.x, p.y, p.panel);
});
canvas.addEventListener('mousemove', (event) => { state.hover = panelPoint(event); });
canvas.addEventListener('mouseleave', () => { state.hover = null; });

function useHint() {
  if (state.mode !== 'playing' || state.hintsLeft <= 0) return;
  const unfound = level().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!unfound.length) return;
  state.hintsLeft--;
  state.score = Math.max(0, state.score - 50);
  // Deterministic pick: the unfound difference nearest the middle of the hunt.
  state.hintIndex = unfound[(state.found.size * 3 + state.mistakes) % unfound.length];
  state.hintUntil = performance.now() + 2400;
  playHint();
  toast('💡 A lantern glows near one difference…');
  say('💡 Follow the pulsing ring — it circles one hiding difference in both pictures.');
  syncHud();
}
function winLevel() {
  state.mode = 'won';
  const timeBonus = Math.ceil(state.timeLeft) * 10;
  state.score += timeBonus;
  const stars = state.mistakes === 0 && state.hintsLeft === level().hints ? 3
    : state.mistakes <= 1 ? 2 : 1;
  starsWon[state.levelIndex] = Math.max(starsWon[state.levelIndex], stars);
  store('twin-lanterns-stars', JSON.stringify(starsWon));
  if (state.score > bestScore) { bestScore = state.score; store('twin-lanterns-best', String(bestScore)); }
  playWin();
  syncHud();
  const last = state.levelIndex === LEVELS.length - 1;
  const used = Math.round((performance.now() - state.startedAt) / 1000);
  showMenu(
    last ? '🏆 Every Lantern Lit!' : '🎉 Level Complete!',
    `${'★'.repeat(stars)}${'☆'.repeat(3 - stars)} &nbsp; All ${level().diffs.length} differences found in ${used}s ` +
    `with ${state.mistakes} mistake${state.mistakes === 1 ? '' : 's'}.<br>` +
    `Time bonus <b>+${timeBonus}</b> · Final score <b>${state.score}</b>` +
    (last ? '<br>You cleared all three hunts — replay any level for a perfect score!' : ''),
    `${level().name.toUpperCase()} CLEARED`,
    last ? '↻ Play Level 1 Again' : `▶ Next: ${LEVELS[state.levelIndex + 1].name}`,
    () => startLevel(last ? 0 : state.levelIndex + 1),
  );
}
function loseLevel(reason) {
  if (state.mode !== 'playing') return;
  state.mode = 'lost';
  playLose();
  syncHud();
  showMenu(
    '🌑 The Lanterns Went Out',
    `${reason}<br>You found <b>${state.found.size} of ${level().diffs.length}</b> — ` +
    `the dashed rings behind this card show where the rest were hiding. Score <b>${state.score}</b>.`,
    `${level().name.toUpperCase()} · ${remaining()} STILL HIDING`,
    `↻ Try ${level().name} Again`,
    () => startLevel(state.levelIndex),
  );
}
function togglePause() {
  if (state.mode === 'playing') {
    state.mode = 'paused';
    showMenu('Paused', 'The pictures wait for you. The timer is stopped.',
      `${level().name.toUpperCase()} · ${remaining()} LEFT`, '▶ Keep Hunting',
      () => { state.mode = 'playing'; $('overlay').classList.add('hidden'); syncHud(); });
  } else if (state.mode === 'paused') {
    state.mode = 'playing';
    $('overlay').classList.add('hidden');
  }
  syncHud();
}

// ---------- rendering ----------
function drawMarker(x, y, r, index, now) {
  const age = now - (state.foundAt.get(index) || 0);
  const pop = age < 380 ? 1 + Math.sin((age / 380) * Math.PI) * 0.45 : 1;
  const pulse = 1 + Math.sin(now / 420 + index) * 0.045;
  const rad = r * pop * pulse;
  glow(ctx, x, y, rad * 1.7, 'rgba(63,224,176,0.30)');
  ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2);
  ctx.strokeStyle = '#0b3d2c'; ctx.lineWidth = 7; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2);
  ctx.strokeStyle = '#3fe0b0'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 1.6;
  ctx.setLineDash([7, 6]); ctx.lineDashOffset = -now / 40; ctx.stroke(); ctx.setLineDash([]);
  const bx = x + rad * 0.72, by = y - rad * 0.72;
  cir(ctx, bx, by, 13, '#3fe0b0');
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2); ctx.stroke();
  txt(ctx, String(index + 1), bx, by + 1, 14, '#06382a');
}
function drawPanel(panel, px, now) {
  const shake = now < state.shakeUntil && state.shakePanel === panel
    ? Math.sin(now / 18) * 5 : 0;
  ctx.save();
  rr(ctx, px, PANEL.y, PANEL.w, PANEL.h, 14); ctx.clip();
  ctx.drawImage(panelImages[panel], px + shake, PANEL.y);
  ctx.restore();
  rr(ctx, px, PANEL.y, PANEL.w, PANEL.h, 14);
  ctx.strokeStyle = panel === 0 ? '#62c7ff' : '#ffc94d'; ctx.lineWidth = 3; ctx.stroke();
  // panel label
  const label = panel === 0 ? '◀ ORIGINAL' : 'TWIN ▶';
  rr(ctx, px + 12, PANEL.y + 10, 118, 28, 99);
  ctx.fillStyle = 'rgba(18,12,44,0.82)'; ctx.fill();
  ctx.strokeStyle = panel === 0 ? '#62c7ff' : '#ffc94d'; ctx.lineWidth = 1.8; ctx.stroke();
  txt(ctx, label, px + 71, PANEL.y + 25, 14, panel === 0 ? '#bfe6ff' : '#ffe9ad');
  // found markers on BOTH pictures
  level().diffs.forEach((d, i) => {
    if (state.found.has(i)) drawMarker(px + shake + d.x, PANEL.y + d.y, d.r, i, now);
    else if (state.mode === 'lost') {
      ctx.beginPath(); ctx.arc(px + d.x, PANEL.y + d.y, d.r, 0, Math.PI * 2);
      ctx.strokeStyle = '#ff6b7a'; ctx.lineWidth = 3.4;
      ctx.setLineDash([8, 6]); ctx.stroke(); ctx.setLineDash([]);
    }
  });
  // hint ring
  if (state.hintIndex >= 0 && now < state.hintUntil && state.mode === 'playing') {
    const d = level().diffs[state.hintIndex];
    const phase = (now % 800) / 800;
    for (const extra of [0, 0.5]) {
      const ph = (phase + extra) % 1;
      ctx.beginPath();
      ctx.arc(px + d.x, PANEL.y + d.y, d.r + 8 + ph * 34, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,201,77,${0.95 - ph * 0.8})`;
      ctx.lineWidth = 4.5 - ph * 2.5; ctx.stroke();
    }
    txt(ctx, '💡', px + d.x, PANEL.y + d.y - d.r - 22, 24, '#ffc94d');
  }
  // wrong-click X marks
  state.wrongMarks = state.wrongMarks.filter((m) => now - m.at < 900);
  for (const m of state.wrongMarks) {
    if (m.panel !== panel) continue;
    const fade = 1 - (now - m.at) / 900;
    ctx.strokeStyle = `rgba(255,64,84,${fade})`; ctx.lineWidth = 6; ctx.lineCap = 'round';
    const x = px + m.x, y = PANEL.y + m.y, s = 15;
    ctx.beginPath();
    ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s);
    ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s);
    ctx.stroke();
  }
}
function render(now) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#241a4c'); bg.addColorStop(1, '#17102f');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawPanel(0, PANEL.leftX, now);
  drawPanel(1, PANEL.rightX, now);
  // centre divider with magnifier
  cir(ctx, canvas.width / 2, canvas.height / 2, 27, '#31225e');
  ctx.strokeStyle = '#ffc94d'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(canvas.width / 2, canvas.height / 2, 27, 0, Math.PI * 2); ctx.stroke();
  txt(ctx, '🔍', canvas.width / 2, canvas.height / 2 + 2, 26, '#ffe9ad');
  // hover reticle, mirrored on the twin picture
  if (state.hover && state.mode === 'playing') {
    for (const px of [PANEL.leftX, PANEL.rightX]) {
      ctx.beginPath();
      ctx.arc(px + state.hover.x, PANEL.y + state.hover.y, 17, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,233,173,0.9)'; ctx.lineWidth = 2.4; ctx.stroke();
      cir(ctx, px + state.hover.x, PANEL.y + state.hover.y, 2.4, '#ffe9ad');
    }
  }
  // particles
  state.particles = state.particles.filter((p) => p.life > 0);
  for (const p of state.particles) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.07; p.life -= 0.022;
    ctx.globalAlpha = Math.max(0, p.life);
    cir(ctx, p.x, p.y, 3.4 * p.life + 1, `hsl(${p.hue} 95% 68%)`);
  }
  ctx.globalAlpha = 1;
}
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.mode === 'playing') {
    state.timeLeft -= dt;
    const sec = Math.ceil(state.timeLeft);
    if (sec <= 10 && sec >= 1 && sec !== state.lastTickSecond) {
      state.lastTickSecond = sec; playTick();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      loseLevel('Time ran out — the last lantern burned down.');
    }
    syncTimer();
  }
  render(now);
  requestAnimationFrame(frame);
}

// ---------- controls ----------
$('hint-btn').onclick = () => { unlockAudio(); useHint(); };
$('pause-btn').onclick = () => { unlockAudio(); playClick(); togglePause(); };
$('restart-btn').onclick = () => { unlockAudio(); playClick(); startLevel(state.levelIndex); };
$('sound-btn').onclick = () => {
  state.sound = !state.sound;
  setSound(state.sound);
  $('sound-btn').textContent = state.sound ? '♪ Sound on' : '♪ Sound off';
  if (state.sound) { unlockAudio(); playClick(); }
};
window.addEventListener('keydown', (event) => {
  const k = event.key.toLowerCase();
  unlockAudio();
  if (k === 'h') useHint();
  else if (k === 'r' && state.mode !== 'menu') startLevel(state.levelIndex);
  else if (k === 'p' || k === 'escape') togglePause();
  else if (k === 'm') $('sound-btn').click();
  else if (['1', '2', '3'].includes(k)) startLevel(Number(k) - 1);
  else if (k === 'enter' && state.mode !== 'playing') $('primary-btn').click();
});

// ---------- boot: menu over the harbor twins ----------
prerenderPanels();
state.timeLeft = level().time;
syncHud(); syncTimer();
showMenu(
  'Twin Lanterns',
  'Two pictures, almost twins. Click every difference you can find — in <b>either</b> picture — ' +
  'before the lanterns burn down. Three mistakes end the hunt; hints cost 50 points.',
  'A COZY HUNT IN THREE PLACES',
  '▶ Start Level 1 — Lantern Harbor',
  () => startLevel(0),
);
requestAnimationFrame(frame);
