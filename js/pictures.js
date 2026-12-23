/* Loading the pictures in img/: the boat and Lantern Harbor first, the other places after. */
'use strict';

const PICTURES =
  'cl1 cl2 cl3 cl4 cl5 far isle_a hero people town_pumparm town_doors indoor_marisol indoor_marisol_front indoor_netloft indoor_netloft_front inside_kitchen inside_kitchen2 inside_library inside_bedroom inside_greenhouse inside_workshop inside_storeroom decor items plants crate stall_shut stall_open tarp indoor_hut pip cat scarf windbell bird hen wild cl6 cl7 cl8 moon reeds1 reeds2 lily1 lily2 lily3'
    .split(' ')
    .concat(
      Object.keys(BOAT_ART.at),
      TOWN_ART.harbour.order.map(q => q[0]),
      TOWN_ART.gullrest.order.map(q => q[0]),
      TOWN_ART.shell.order.map(q => q[0]),
      TOWN_ART.mole.order.map(q => q[0]),
      Object.keys(TOWN_ART.harbour.parts).map(n => 'town_' + n),
      Object.keys(TOWN_ART.gullrest.parts).map(n => 'town_gull_' + n),
      Object.keys(TOWN_ART.shell.parts).map(n => 'town_shell_' + n),
      Object.keys(TOWN_ART.mole.parts).map(n => 'town_mole_' + n),
    );
/* What belongs to one place comes while he already plays, the nearest place first. Everything else is there before the first picture. */
const gull = n => n.startsWith('town_gull_') || n === 'indoor_hut',
  LATER = {
    gullrest: PICTURES.filter(n => gull(n) || TOWN_ART.gullrest.order.some(q => q[0] === n)),
    shell: PICTURES.filter(n => n.startsWith('town_shell_') || TOWN_ART.shell.order.some(q => q[0] === n)),
    isle_a: ['isle_a'],
    mole: PICTURES.filter(n => n.startsWith('town_mole_') || n === 'town_h_pell'),
    indoors: PICTURES.filter(n => n.startsWith('indoor_') && !gull(n)),
  };
/* a picture that two places share, or the harbour too, is needed at once */
{
  const homes = TOWN_ART.harbour.order.map(q => q[0]),
    all = Object.values(LATER).flat();
  for (const k in LATER) LATER[k] = LATER[k].filter(n => !homes.includes(n) && all.indexOf(n) === all.lastIndexOf(n));
}
const FIRST = PICTURES.filter(n => !Object.values(LATER).some(L => L.includes(n)));

const images = {};
let picturesLoaded = 0;
/* again: past what is kept on the device, for a copy that is broken there; site/sw.js then keeps the new one */
const fetchPicture = (n, again) =>
  new Promise((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = () => no(n);
    i.src = `img/${n}.webp${again ? '?again=' + Date.now() : ''}`;
  });
const fetchAgain = (n, tries, again) =>
  fetchPicture(n, again).catch(e => {
    if (!tries) throw e;
    return new Promise(f => setTimeout(f, 1500)).then(() => fetchAgain(n, tries - 1, true));
  });
/* a phone loses its line for a moment now and then: three more tries before the game gives up */
const loadPicture = n =>
  fetchAgain(n, 3).then(i => {
    images[n] = i;
    $('load').querySelector('i').style.width = (++picturesLoaded / FIRST.length) * 100 + '%';
  });

const ARRIVALS = (() => {
  const whole = new Set(), // places whose every picture is here
    SIGHT = 1500; // so far beyond the edge of the picture a place must be ready: over four seconds at full speed
  let failed = false,
    dark = false;
  const pause = ms => new Promise(f => setTimeout(f, ms));
  async function one(n) {
    for (let again = false; ; again = true) {
      try {
        const i = await fetchPicture(n, again);
        /* unpacked on another thread, then handed to the card between two frames, one at a time */
        if (GLASS) {
          const flat = await createImageBitmap(i).catch(() => undefined);
          await new Promise(requestAnimationFrame);
          GLASS.load(i, flat);
          flat?.close();
        } else await i.decode().catch(() => {});
        images[n] = i;
        failed = false;
        return;
      } catch (e) {
        failed = true; // the connection is gone for a moment
        await pause(2500);
      }
    }
  }
  const distance = k => {
    const q = PORTS.find(q => q.img === k);
    return q ? Math.max(q.quay[0] - camera.x, camera.x - q.quay[1], 0) : 900; // the houses of the harbour: after a place he lies at
  };
  async function start() {
    const left = Object.keys(LATER);
    while (left.length) {
      const k = left.splice(left.indexOf(lack() || left.slice().sort((a, b) => distance(a) - distance(b))[0]), 1)[0];
      /* two at a time: quick enough, and the game keeps its share of the line */
      const L = LATER[k].slice(),
        hand = async () => {
          while (L.length) await one(L.shift());
        };
      await Promise.all([hand(), hand()]);
      whole.add(k);
    }
  }
  /* the place he sees, or is about to see, that is not here yet */
  function lack() {
    const r = INDOORS.now();
    if (r) {
      const k = r.n === 'hut' ? 'gullrest' : 'indoors';
      return whole.has(k) ? '' : k;
    }
    const x = player.x + (player.on === 'ship' ? ship.x : 0),
      half = viewW / 2 + SIGHT,
      q = PORTS.find(q => LATER[q.img] && !whole.has(q.img) && x > q.quay[0] - half && x < q.quay[1] + half);
    return q ? q.img : '';
  }
  /* Nobody ever arrives at an empty picture: until the place is here the world stands still in the dark */
  function wait() {
    const k = lack();
    if (!k && !dark) return false;
    dark = !!k;
    const c = $('load');
    c.classList.toggle('off', !k);
    if (k) {
      c.classList.add('dark');
      c.querySelector('p').textContent = failed ? 'Waiting for the connection' : 'Almost there';
      c.querySelector('i').style.width = (LATER[k].filter(n => images[n]).length / LATER[k].length) * 100 + '%';
    }
    return dark;
  }
  return { bring: one, start, wait, lack, whole };
})();
