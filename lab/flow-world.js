/* What the game's own files need to know about the world, so that the toy can use them as they are: the hero (js/hero.js), Wren's cat (js/cat.js),
   the mailbox and the market chest (js/porch.js), and the sounds (js/sound.js). In the game all this lives in js/core.js, state.js, and day.js.
   Everything here is in the measure of the game: a thing on the boat uses the boat's own x, and the deck lies at DECK */
'use strict';
const $ = id => (id === 'modal' ? { hidden: true } : document.getElementById(id)),
  clamp = (v, a, b) => (v < a ? a : v > b ? b : v),
  lerp = (a, b, t) => a + (b - a) * t,
  smooth = k => ((k = clamp(k, 0, 1)), k * k * (3 - 2 * k)),
  calm = matchMedia('(prefers-reduced-motion: reduce)').matches,
  effects = 2,
  DECK = 591,
  images = {}, // filled by flow-page.js
  ship = { x: 0, v: 0, thr: 0, bob: 0, rooms: [] },
  world = { hour: 8 },
  /* where he is, for the boxes and the cat: js/porch.js opens the lid when he comes near */
  player = { on: 'ship', room: null, x: 0, y: DECK, dir: -1 };
let time = 0,
  shipDirty = false; // eslint-disable-line no-unused-vars
const DAY = {
    ICONS: TABLES.ICONS,
    state: { crate: {}, n: 1, cat: { st: 1, k: 'ginger', name: 'Marmalade', scarf: null } },
    pic(c, k, x, y, z) {
      c.drawImage(images.items, TABLES.ICONS.indexOf(k) * 96, 0, 96, 96, x - z / 2, y - z / 2, z, z);
    },
  },
  STORY = { mail: () => false },
  floorAt = () => 0,
  /* the cat asks how a small friend walks: here flow-play.js tells her (CAT.follow) */
  COMPANY = { walker: () => ({ update: dt => CAT.follow?.(dt), settle() {}, here: () => true }), scarf() {} };
function drawPart(c, n, x = 0, y = 0) {
  const [a, b, w, h] = BOAT_ART.at[n];
  if (images[n]?.naturalWidth) c.drawImage(images[n], x + a, y + b, w - a, h - b);
}
