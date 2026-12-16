# Twin Lanterns — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) [![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jehan771/spot-difference-1216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) [![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jehan771/spot-difference-1216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A cozy spot-the-difference hunt in three hand-drawn places. Two pictures sit
side by side — almost twins. Click every difference, in either picture,
before the lanterns burn down.

## The three hunts

1. **Lantern Harbor** — 8 differences at dusk: a crescent moon, a dark
   lighthouse, a purple lantern, a cat that changed its coat…
2. **The Velvet Spoon** — 9 differences in a warm café: a pricier cake,
   a vanished cherry, a cat in the window…
3. **Moonmoth Garden** — 10 differences by night: a sleepy owl, a missing
   apple, a duck that paddled away…

## How it plays

- **Click either picture.** Found differences get a numbered, pulsing ring
  on *both* twins, a particle burst, a chime that rises with your streak,
  and a caption naming what changed.
- **Counter front and centre:** found / total, how many are LEFT, progress
  pips, a draining time bar that turns red, score, streak multiplier, hearts.
- **Pressure:** 100–120 seconds per level, three mistakes end the hunt,
  wrong clicks cost 25 points and shake the picture.
- **Hints** (H) ring one hiding difference in both pictures for 50 points.
- **Keyboard:** `H` hint · `P`/`Esc` pause · `R` restart · `M` sound ·
  `1–3` jump to a level · `Enter` confirm.
- **Win screen** with stars, time bonus and next level; **lose screen**
  reveals the missed differences in dashed red rings.
- All art is procedural canvas painting (seeded, so both twins match
  exactly except the planted differences); all sound is synthesized
  WebAudio. No assets, no network — open `game/index.html` and play.

## Layout

- `game/index.html` + `game/style.css` — page and HUD
- `game/src/game.js` — state, input, scoring, markers, render loop
- `game/src/levels.js` — the three hunts and where each difference hides
- `game/src/scene-harbor.js` / `scene-cafe.js` / `scene-garden.js` — the
  three hand-drawn scenes; each flips exactly its planted differences
- `game/src/paint.js` — shared canvas helpers · `game/src/audio.js` — synth sfx
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`

## Run

```sh
# play: serve game/ with any static server, or open game/index.html
python3 -m http.server -d game 8080

# hand in (Node 22.18+):
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed. Original art, names and sounds.
