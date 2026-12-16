// levels.js — the three hunts: where each difference hides, and what it is.
import { drawHarbor } from './scene-harbor.js';
import { drawCafe } from './scene-cafe.js';
import { drawGarden } from './scene-garden.js';

// Panel geometry shared by the renderer and the click tester.
export const PANEL = { w: 576, h: 436, y: 16, leftX: 10, rightX: 598 };

export const LEVELS = [
  {
    id: 'harbor', icon: '⚓', name: 'Lantern Harbor', time: 120, hints: 3,
    tagline: '8 differences · dusk on the bay',
    draw: drawHarbor,
    diffs: [
      { x: 505, y: 54, r: 34, label: 'The moon turned crescent' },
      { x: 82, y: 104, r: 30, label: 'The lighthouse lamp went dark' },
      { x: 292, y: 166, r: 27, label: 'One lantern turned purple' },
      { x: 323, y: 156, r: 26, label: 'The boat flag changed colour' },
      { x: 340, y: 235, r: 32, label: 'The sail lost its stripes' },
      { x: 475, y: 233, r: 27, label: 'A harbour window went dark' },
      { x: 404, y: 349, r: 34, label: 'The sign now sells crab' },
      { x: 148, y: 386, r: 34, label: 'The dock cat changed its coat' },
    ],
  },
  {
    id: 'cafe', icon: '☕', name: 'The Velvet Spoon', time: 110, hints: 3,
    tagline: '9 differences · a cozy café',
    draw: drawCafe,
    diffs: [
      { x: 82, y: 166, r: 32, label: 'A cat appeared in the window' },
      { x: 297, y: 123, r: 28, label: 'The cake got pricier' },
      { x: 288, y: 48, r: 30, label: 'The middle lamp changed shade' },
      { x: 362, y: 92, r: 36, label: 'The clock tells a new time' },
      { x: 473, y: 124, r: 28, label: 'One book turned pink' },
      { x: 238, y: 228, r: 28, label: 'The cherry vanished' },
      { x: 382, y: 280, r: 27, label: 'A cup changed colour' },
      { x: 92, y: 370, r: 30, label: 'The café cat swapped its bow' },
      { x: 530, y: 306, r: 28, label: 'A flower turned blue' },
    ],
  },
  {
    id: 'garden', icon: '🌙', name: 'Moonmoth Garden', time: 100, hints: 2,
    tagline: '10 differences · night garden',
    draw: drawGarden,
    diffs: [
      { x: 118, y: 132, r: 32, label: 'The owl closed its eyes' },
      { x: 288, y: 172, r: 29, label: 'The arch lantern turned blue' },
      { x: 499, y: 164, r: 27, label: 'An apple is missing' },
      { x: 288, y: 238, r: 28, label: 'The fountain orb turned violet' },
      { x: 168, y: 327, r: 36, label: 'The bench cushion changed colour' },
      { x: 66, y: 372, r: 32, label: 'The toadstool lost its spots' },
      { x: 338, y: 397, r: 28, label: 'A tulip turned white' },
      { x: 392, y: 328, r: 34, label: 'The pond sign points the other way' },
      { x: 442, y: 380, r: 34, label: 'The duck paddled away' },
      { x: 508, y: 400, r: 27, label: 'The frog hopped off' },
    ],
  },
];
