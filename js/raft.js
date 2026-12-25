/* RAFT: Wren's old raft, towed behind the stern. First a wreck to clear, a little every day; then Tobi makes it whole, and it carries a field.
   It lies as high as the deck, so walking, the gangplank, and the way a tap finds are the same as on the boat: tail() is where the boat ends now, deckAt(x) how high the boards lie.
   Kept: DAY.state.raft = { st: 0 a wreck, 1 Tobi has the wood, 2 whole; day: when it came; off: numbers of the lumps that are gone; field: eight beds }.
   A voyage from before the raft has none until the next morning. */
'use strict';
const RAFT = (() => {
  const LEFT = -440, // in the numbers of the boat, as in art/kit/raft.py
    RIGHT = 336,
    SUNK = 16, // how deep the wreck lies with everything on it
    PLACES = [206, -40, -286], // the middle of its three places; the first carries the field
    SOIL = 24, // the soil lies so far above the boards
    STEP = 27,
    LAMP = [-408, 540],
    NEED = { log: 4, wood: 6 },
    CAN = 150;
  /* what lies on the wreck, in the order in which the tide loosens it: six a day */
  const LUMPS = 'weed plank weed shell plank weed net weed plank weed shell plank weed net plank weed shell weed plank weed net plank shell chest'.split(' '); // prettier-ignore
  const KIND = {
    weed: { say: 'Clear the weed', act: 'pluck', u: 14, hit: 'pick', gives: { kelp: 1 } },
    plank: { say: 'Lift the rotten boards', act: 'heave', u: 16, hit: 'chop', gives: { wood: 1 } },
    shell: { say: 'Free the clam', act: 'pluck', u: 18, hit: 'dig', gives: { clam: 1 } },
    net: { say: 'Pull up the net', act: 'heave', u: 14, hit: 'snag', gives: { scrap: 1 } },
    chest: { say: 'Open the chest', act: 'heave', u: 24, hit: 'pull', gives: { glass: 1, s_pea: 3 } },
  };
  const at = i => LEFT + 26 + (23 - ((i * 7) % 24)) * 31.4; // the first one lies next to the boat
  const S = () => DAY.state.raft,
    here = () => !!S(),
    whole = () => S()?.st === 2,
    left = () => (whole() ? [] : LUMPS.map((k, i) => i).filter(i => !S().off.includes(i))),
    loose = i => i < 6 * (DAY.state.n - S().day + 1);
  const tail = () => (here() ? LEFT : sternX);

  /* ---------- how high it lies ---------- */
  let sunk = null; // it comes up slowly when something is taken off
  const goal = () => (here() && !whole() ? 2 + (SUNK - 2) * (left().length / LUMPS.length) : 0);
  const low = () => (sunk ??= goal());
  const deckAt = x => (x > sternX || !here() ? DECK : DECK + low() * clamp((sternX - x) / 22, 0, 1));

  /* ---------- clearing ---------- */
  let shaken = { i: -1, t: 0 };
  function clear(i) {
    const k = LUMPS[i],
      K = KIND[k],
      x = at(i);
    if (S().off.includes(i)) return;
    DAY.spend(1);
    S().off.push(i);
    DAY.state.seen.wreck = 1;
    FEEL.hit(K.hit, x, deckAt(x) - 10);
    addDust(ship.x + x, deckAt(x), 3, 0.5);
    for (const [j, [q, n]] of Object.entries(K.gives).entries()) DAY.gain(q, n, x + j * 22, deckAt(x) - 26, 1);
    shipDirty = true;
    if (k === 'chest')
      DAY.open(
        `<h2>Under the moss, a chest</h2><p>Sea glass, a twist of paper with seeds in it, and inside the lid, in Grandpa’s hand: “This was going to be a garden. Then one neighbour after the other needed a plank. Finish it for me, will you? Peas like the sea wind.”</p><p class="sig">Grandpa Wren</p>`,
        null,
        'I will',
      );
    else if (!left().length) toast('Every board is bare. Now she only needs good wood, and Tobi.', 4.5);
    saveGame();
    updateHud();
  }
  /* what the tide has not loosened yet takes three pulls and three times the energy; a loose one takes one */
  const PULLS = 3,
    pulls = i => (loose(i) ? 1 : PULLS - (S().tugs?.[i] || 0)),
    way = i => (S().tugs ??= {}) && (S().tugs[i] = (S().tugs[i] || 0) + 1);
  function pull(i) {
    if (pulls(i) <= 1) {
      if (S().tugs) delete S().tugs[i];
      return clear(i);
    }
    way(i);
    DAY.spend(1);
    shaken = { i, t: 0.6 };
    FEEL.wobble('lump' + i, 0.6 + 0.4 * S().tugs[i]);
    FEEL.hit('snag', at(i), deckAt(at(i)) - 8);
    if (!DAY.state.seen.stuck) {
      DAY.state.seen.stuck = 1;
      toast('It sits fast: a few good pulls. Or wait: every night the tide loosens some for you.', 5);
    }
  }
  const lumpOption = i => {
    const K = KIND[LUMPS[i]],
      x = at(i);
    return {
      x: player.x,
      y: player.y,
      s: loose(i) ? K.say : 'Pull it free',
      act: loose(i) ? K.act : 'heave',
      pre: () => {
        player.dir = Math.sign(x - player.x) || 1;
        return !Object.entries(K.gives).some(([k, n]) => DAY.crammed(k, n)) && !DAY.tired(1);
      },
      aim: { x, y: deckAt(x) - K.u },
      f: () => begin(i, true),
    };
  };
  /* touching several lumps, one after the other, is a list: he does them all, in that order. Any other step ends it */
  let list = [],
    turn = 0; // the chain (js/day.js) this list belongs to
  const working = () => list.length > 0 && DAY.inChain(turn);
  function begin(i, done) {
    if (!working()) {
      list = [i];
      turn = DAY.breakChain();
    }
    if (done) pull(i);
    if (!left().includes(i)) list.shift();
    const next = list[0];
    if (next == null) return;
    const x = at(next),
      side = player.x < x ? -1 : 1,
      go = () => {
        const o = lumpOption(next);
        if (!DAY.inChain(turn)) return;
        if (!o.pre()) return void (list = []);
        HERO.act(o.act, () => (DAY.inChain(turn) ? begin(next, true) : pull(next)), () => ({ x: o.aim.x - player.x, u: player.y - o.aim.y })); // prettier-ignore
      };
    if (done && next === i) return void setTimeout(go, 60); // the next pull, from where he stands
    travel({ x: clamp(x + side * 24, LEFT + 14, bowX()), s: 0, y: DECK, f: go }, true);
  }
  function want(i) {
    FEEL.wobble('lump' + i, 0.35);
    SOUND.play('soft', { vol: 0.5 });
    if (!working()) return begin(i);
    if (!list.includes(i)) list.push(i);
  }

  /* ---------- the field: DAY.work does what it does in the greenhouse ---------- */
  const bedX = i => PLACES[0] + (i - 3.5) * STEP;
  const plot = () => ({
    beds: S().field,
    x: bedX,
    go: x => ({ x: clamp(x, LEFT + 20, sternX + 20), s: 0, y: DECK }),
    y: DECK - SOIL + 2,
    u: SOIL + 4,
    key: 'field',
    free: false,
  });
  const bedAt = x => clamp(Math.round((x - PLACES[0]) / STEP + 3.5), 0, 7);
  const onField = (x, more = 0) => whole() && Math.abs(x - PLACES[0]) < STEP * 4 + 6 + more;
  /* leading him along a ripe row with a finger or the keys, everything leaps into the bag as he passes */
  function gather() {
    if (!onField(player.x) || player.on !== 'ship' || player.room || !player.ground || Math.abs(player.vx) < 50) return;
    if (!hold && !held.left && !held.right) return;
    const i = bedAt(player.x);
    if (Math.abs(bedX(i) - player.x) < 10 && DAY.ripe(S().field[i])) DAY.reap(plot(), i, true);
  }

  /* ---------- what one can do here ---------- */
  const aboard = () => here() && player.on === 'ship' && !player.room && player.x < sternX - 6;
  const empty = () => PLACES.slice(HEN.stands() ? 2 : 1),
    free = x => empty().find(p => Math.abs(x - p) < 30);
  const spot = () =>
    toast(!DAY.state.hen ? 'Room for something. A house for something with feathers, perhaps. Tobi would know.' : 'A free place. Tobi scratches his chin whenever he sees it.', 4); // prettier-ignore
  function option() {
    if (!aboard() || !player.ground) return null;
    const near = left()
      .filter(i => Math.abs(at(i) - player.x) < 34)
      .sort((a, b) => loose(b) - loose(a) || Math.abs(at(a) - player.x) - Math.abs(at(b) - player.x))[0];
    if (near != null) return lumpOption(near);
    if (onField(player.x, 8)) return { x: player.x, y: player.y, ...DAY.doing(plot()) };
    if (whole() && free(player.x) != null && !DECOR.near('deck', player.x))
      return { x: player.x, y: player.y, quiet: true, s: 'A free place', f: spot };
    return null;
  }
  /* is there a lump of the wreck under the finger? The mailbox, its neighbour, gives way to it */
  const lumpAt = (x, finger) => here() && x < sternX - 6 && left().some(i => Math.abs(at(i) - x) < 22 + finger);
  /* a touch: true if it was meant for the raft */
  function tap(x, y, finger) {
    if (!here() || player.room || x > sternX - 6 || x < LEFT - 10) return false;
    const d = deckAt(x);
    if (y > KEEL || y < d - (whole() ? 112 : 74) - finger) return false;
    if (player.st === 'helm') player.st = 'walk';
    const i = left()
      .filter(i => Math.abs(at(i) - x) < 22 + finger && y > d - 40 - finger)
      .sort((a, b) => Math.abs(at(a) - x) - Math.abs(at(b) - x))[0];
    if (i != null) {
      want(i);
      return true;
    }
    const o = whole() && DECOR.find('deck', x, y, finger);
    if (o) {
      travel({
        x: clamp(DECOR.doing('deck', o).at, LEFT + 14, bowX() - 6),
        s: 0,
        y: DECK,
        f: () => perform(DECOR.doing('deck', o)),
      });
      return true;
    }
    if (onField(x)) {
      if (userZoom < 1) userZoom = 1; // from far away the picture comes nearer
      DAY.work(plot(), bedAt(x));
      return true;
    }
    const p = whole() && y > d - 46 ? free(x) : null;
    travel({ x: clamp(p ?? x, LEFT + 14, bowX()), s: 0, y: DECK, f: p != null ? spot : null });
    return true;
  }

  /* ---------- Tobi ---------- */
  const jobs = () => {
    const L = [];
    if (!here()) return L;
    if (S().st === 0 && DAY.state.kitchen === 3)
      L.push({ k: 'raft', name: 'Wren’s raft', need: NEED, go: 'Give him the wood', line: 'Whole by tomorrow morning, with a field of eight beds. He asks no coins for it: he owes your grandfather a raft.' }); // prettier-ignore
    if (whole() && DAY.state.n >= 6 && !DAY.state.can)
      L.push({ k: 'can', name: 'A wide watering can', need: { coins: CAN }, go: `Buy · ${CAN}`, line: 'Waters three beds in one go, for the energy of one.' }); // prettier-ignore
    if (HEN.job()) L.push(HEN.job());
    if (OVEN.job()) L.push(OVEN.job());
    return L;
  };
  function hire(k) {
    const q = jobs().find(q => q.k === k);
    if (!q || !DAY.all(q.need)) return;
    for (const [i, n] of Object.entries(q.need)) DAY.take(i, n);
    if (k === 'raft') {
      S().st = 1;
      toast('“Hm. Good wood. I start when it is dark, then nobody talks to me.” Ready in the morning!', 4.5);
      SOUND.play('goal');
    } else if (k === 'coop') HEN.hire();
    else if (k === 'oven') OVEN.hire();
    else {
      DAY.state.can = 2;
      toast('“Wide enough for three. Do not water your shoes.”', 4);
      SOUND.play('coin', { pitch: 0.75 });
    }
    shipDirty = true;
    saveGame();
  }
  /* what the morning says about it: [picture, words] */
  function dawn() {
    if (!here()) {
      DAY.state.raft = { st: 0, day: DAY.state.n, off: [] };
      sunk = null;
      return [['wood', 'Something is tied to the stern: Grandpa’s old raft, half under water']];
    }
    if (S().st !== 1) return [];
    for (const i of left()) for (const [k, n] of Object.entries(KIND[LUMPS[i]].gives)) DAY.give(k, n);
    DAY.give('s_pea', 3);
    Object.assign(S(), { st: 2, field: Array(8).fill(null) });
    return [
      ['star', 'Tobi is done: the raft is whole, and it carries a field'],
      ['s_pea', 'He saved three seeds from the peas that grew on it'],
    ];
  }
  /* what the star on the screen says about it, or null */
  /* the wreck is the work of the first week: always a piece to take away in passing */
  const side = () =>
    !S() || whole() || S().st
      ? ''
      : left().length
        ? `Clear Grandpa’s raft · ${LUMPS.length - left().length}/${LUMPS.length}`
        : 'Have Tobi mend the raft';
  function star() {
    if (!here() || DAY.state.kitchen < 3) return null;
    const n = k => Math.min(NEED[k], DAY.has(k));
    if (S().st === 1) return 'Tobi works on the raft tonight. Sleep when you like';
    if (S().st === 0)
      return DAY.all(NEED)
        ? `Wood for the raft: see Tobi, ${PEOPLE.where('tobi')}`
        : !DAY.state.axe && n('log') < NEED.log
          ? 'The raft needs good logs. Grandpa’s axe is on Gullrest'
          : `Grandpa’s raft · good logs ${n('log')}/${NEED.log} · driftwood ${n('wood')}/${NEED.wood}`;
    return DAY.state.seen.field ? HEN.star() : 'Plant the field on the raft';
  }

  /* ---------- how it looks ---------- */
  const pic = (c, n, x, y, cut = 0) => {
    const [a, b, w, h] = BOAT_ART.at[n],
      K = BOAT_ART.k;
    c.drawImage(images[n], 0, 0, (w - a) * K, (h - b - cut) * K, x + a, y + b, w - a, h - b - cut);
  };
  /* boards, and what stands still on them; the water hides what lies too deep */
  function draw(c) {
    const s = low();
    pic(c, whole() ? 'raft' : 'raft_wreck', 0, s, s);
    if (whole()) {
      for (const x of empty()) pic(c, 'raft_spot', x, DECK);
      if (HEN.stands()) {
        pic(c, 'raft_coop', PLACES[1], DECK);
        for (let i = 0; i < Math.min(3, HEN.S().nest || 0); i++)
          DAY.pic(c, 'egg', PLACES[1] - 14 + i * 7, DECK - 33, 11);
      }
      return pic(c, 'raft_field', PLACES[0], DECK);
    }
    for (const i of left()) {
      const x = at(i),
        y = deckAt(x) + (loose(i) ? 0 : 4); // what is stuck still sits between the boards
      FEEL.sway(c, 'lump' + i, x, y, () => pic(c, 'lump_' + LUMPS[i], x, y, loose(i) ? 0 : 4));
    }
  }
  const plants = c => {
    if (!whole()) return;
    DAY.drawBeds(c, bedX(0) - 1.25 * 15, DECK - SOIL - 4.5, 1.25, S().field, 'field', STEP / 1.25);
    S().field.forEach((b, i) => {
      if (b?.g === i) FEEL.sway(c, 'field' + (i + 1), bedX(i + 1), DECK - SOIL, () => pic(c, 'giant', bedX(i + 1), DECK - SOIL)); // prettier-ignore
    });
  };
  /* seen from far away, a sign over what is ripe; near by, a glint on what lies loose next to him */
  function marks(c) {
    if (whole()) {
      if (camera.z > 0.82) return;
      const z = 30 / camera.z,
        bob = calm ? 0 : Math.sin(time * 3) * 3,
        k = S().field.find(DAY.ripe);
      if (k) DAY.pic(c, k.c, PLACES[0], DECK - 84 + bob, z);
      return;
    }
    const L = left().filter(loose);
    if (!L.length || (!aboard() && DAY.state.seen.wreck)) return;
    const x = Math.min(player.x, sternX);
    const i = L.reduce((a, b) => (Math.abs(at(b) - x) < Math.abs(at(a) - x) ? b : a));
    if (working()) return list.forEach((i, n) => n && DAY.glint(c, at(i) + 12, deckAt(at(i)) - 30, time + n * 0.4)); // what he will do next
    DAY.glint(c, at(i) + 12, deckAt(at(i)) - 30, time);
  }
  const box = () => shipBox(LEFT - 10, HEN.stands() ? DECK - 150 : 498, RIGHT + 10, KEEL + 6); // the coop has a fish on its roof
  const key = () =>
    [
      shipTurn,
      S()?.st,
      S()?.off.length,
      Math.round(low()),
      DAY.state.n,
      fineness(),
      S()
        ?.field?.map(b => (b ? b.c + b.d + (b.g ?? '') : ''))
        .join(),
      HEN.stands() ? 'coop' + (HEN.S().nest || 0) : '',
    ].join();
  const TOP = DECK - 150,
    WIDE = RIGHT - LEFT + 16;
  let still = null,
    stillKey = '';
  const small = c => {
    c.translate(8 - LEFT, -TOP);
    draw(c);
    plants(c);
  };
  /* the same upside down in the water */
  function mirror(c, rows) {
    if (c.glass) return TIDE.drawMirror(c, kept('raft', WIDE, KEEL - TOP, small, key()), ship.x + LEFT - 8, rows);
    const k = key();
    if (stillKey !== k) {
      still ??= document.createElement('canvas');
      still.width = WIDE;
      still.height = KEEL - TOP;
      small(still.getContext('2d'));
      stillKey = k;
    }
    TIDE.drawMirror(c, still, 0, rows);
  }
  function update(dt) {
    if (!here()) return void (sunk = null);
    const g = goal();
    sunk = calm || Math.abs(low() - g) < 0.05 ? g : lerp(low(), g, 1 - Math.exp(-dt * 2.2));
    shaken.t -= dt;
    gather();
  }
  return {
    LEFT,
    RIGHT,
    WIDE,
    PLACES,
    LUMPS,
    LAMP,
    NEED,
    at,
    here,
    whole,
    /* where nothing may stand: [middle, half its width, what is there] */
    lanes: () => (whole() ? [[PLACES[0], STEP * 4 + 4, 'field'], [LAMP[0], 16, 'lamp'], ...(HEN.stands() ? HEN.LANES : [])] : []), // prettier-ignore
    /* it is in the picture: he is on the boat, and not in a room */
    seen: () => here() && player.on === 'ship' && !player.room,
    left,
    loose,
    tail,
    deckAt,
    option,
    tap,
    lumpAt,
    plot,
    bedX,
    jobs,
    hire,
    dawn,
    star,
    side,
    draw,
    plants,
    marks,
    mirror,
    box,
    key,
    update, // prettier-ignore
    /* another voyage, another moment */
    fresh: () => (sunk = null),
    get moving() {
      return Math.abs(low() - goal()) > 0.05 || FEEL.moving;
    },
  };
})();
const tail = RAFT.tail,
  deckAt = RAFT.deckAt,
  leastZoom = () => (RAFT.here() ? 0.42 : 0.6);
