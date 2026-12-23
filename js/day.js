/* The day loop (stage 3): day and energy, coins, six beds, things adrift, the kitchen repair,
   cooking, and the first page of Wren's logbook. The other files draw the world and move people; they call DAY for everything here.
   All numbers live in the tables at the top. */
'use strict';
const DAY = (() => {
  /* ---------- tables ---------- */
  const ITEMS = {
    wood: { n: 'Driftwood', sell: 6, buy: 14 },
    kelp: { n: 'Kelp', sell: 5, eat: 4 },
    scrap: { n: 'Scrap metal', sell: 12, buy: 28 },
    glass: { n: 'Sea glass', sell: 30 },
    log: { n: 'Good log', sell: 16 },
    nut: { n: 'Beech nut', sell: 8 },
    feather: { n: 'Feather', sell: 26 },
    goldleaf: { n: 'Golden leaf', sell: 34 },
    posy: { n: 'Posy', sell: 22 },
    glassfin: { n: 'Glassfin', sell: 14, fish: 1 },
    ribbon: { n: 'Ribbon minnow', sell: 24, fish: 1 },
    puffcod: { n: 'Puffcod', sell: 28, fish: 1 },
    mossback: { n: 'Mossback', sell: 36, fish: 1 },
    wrasse: { n: 'Coral wrasse', sell: 46, fish: 1 },
    eel: { n: 'Lantern eel', sell: 62, fish: 1 },
    sunsnapper: { n: 'Sunsnapper', sell: 88, fish: 1 },
    ray: { n: 'Velvet ray', sell: 125, fish: 1 },
    bream: { n: 'Moonscale bream', sell: 140, fish: 1 },
    mushroom: { n: 'Mushroom', sell: 18, eat: 6 },
    clam: { n: 'Clam', sell: 20 },
    radish: { n: 'Bubble radish', sell: 32, eat: 8 },
    lettuce: { n: 'Kelp lettuce', sell: 55, eat: 10 },
    potato: { n: 'Tide potato', sell: 68 },
    pea: { n: 'Sea peas', sell: 22, eat: 5 },
    tulip: { n: 'Mist tulip', sell: 48 },
    moonbean: { n: 'Moonbeans', sell: 24, eat: 6 },
    cauliflower: { n: 'Coral cauliflower', sell: 260 },
    berry: { n: 'Pearlberries', sell: 55, eat: 9 },
    egg: { n: 'Puffhen egg', sell: 28, eat: 8 },
    custard: { n: 'Custard', sell: 80, eat: 26 },
    dew: { n: 'Moondew', sell: 45 },
    s_radish: { n: 'Bubble radish seeds', buy: 15, seed: 'radish' },
    s_lettuce: { n: 'Kelp lettuce seeds', buy: 30, seed: 'lettuce' },
    s_potato: { n: 'Tide potato seeds', buy: 40, seed: 'potato' },
    s_pea: { n: 'Sea pea seeds', buy: 36, seed: 'pea' },
    s_tulip: { n: 'Mist tulip bulbs', buy: 24, seed: 'tulip' },
    s_moonbean: { n: 'Moonbean seeds', buy: 50, seed: 'moonbean' },
    s_cauliflower: { n: 'Coral cauliflower seeds', buy: 70, seed: 'cauliflower' },
    s_berry: { n: 'Pearlberry seeds', seed: 'berry' }, // nobody sells them
    s_mystery: { n: 'Mystery seed', seed: '?' }, // comes on the wind: js/leap.js
    flour: { n: 'Flour', buy: 10 },
    loaf: { n: 'Harbor bread', sell: 20, eat: 16, dish: 1, bread: 1 },
    nutbun: { n: 'Nut buns', sell: 40, eat: 24, dish: 1, bread: 1 },
    tart: { n: 'Pearlberry tart', sell: 82, eat: 34, dish: 1, bread: 1 },
    gratin: { n: 'Fisher’s gratin', sell: 70, eat: 40, dish: 1, bread: 1 },
    broth: { n: 'Kelp broth', sell: 24, eat: 22, dish: 1 },
    soup: { n: 'Radish soup', sell: 92, eat: 34, dish: 1 },
    peasoup: { n: 'Sea pea soup', sell: 94, eat: 36, dish: 1 },
    stew: { n: 'Mushroom stew', sell: 96, eat: 40, dish: 1 },
    salad: { n: 'Harbor salad', sell: 120, eat: 38, dish: 1 },
    chowder: { n: 'Clam chowder', sell: 140, eat: 48, dish: 1 },
    grill: { n: 'Grilled glassfin', sell: 44, eat: 24, dish: 1 },
    pie: { n: 'Harbor fish pie', sell: 165, eat: 52, dish: 1 },
    omelette: { n: 'Forest omelette', sell: 72, eat: 42, dish: 1 },
    bake: { n: 'Cauliflower bake', sell: 370, eat: 60, dish: 1 },
  };
  const ICONS =
    'wood kelp scrap glass mushroom clam radish lettuce potato s_radish s_lettuce s_potato broth soup stew salad chowder coin star pip claw heart hollow axe log nut feather posy bottle map glassfin puffcod ribbon mossback eel wrasse sunsnapper ray bream grill pie rod pea tulip s_pea s_tulip peasoup moonbean cauliflower berry s_moonbean s_cauliflower s_berry egg custard dew omelette bake s_mystery goldleaf float flour loaf nutbun tart gratin'.split(
      ' ',
    );
  const CROPS = { radish: 4, lettuce: 5, potato: 6, pea: 6, tulip: 5, moonbean: 9, cauliflower: 11, berry: 7 }, // watered nights until ripe
    YIELD = { radish: 2, lettuce: 2, potato: 2, pea: 3, tulip: 2, moonbean: 3, cauliflower: 1, berry: 3 }, // what one bed gives
    AGAIN = { pea: { nights: 3, times: 6 }, moonbean: { nights: 3, times: 4 }, berry: { nights: 4, times: 4 } }; // these stay in the bed and give again, so many times in all
  /* what a garden does at night, besides growing (docs/FARM.md, 5) */
  const GIANT = { of: 'cauliflower', beds: 3, holds: 5, odds: 0.25 }, // three ripe ones side by side on the raft
    MOONLIT = 0.34, // after the night of the full moon: how many of the ripe ones shine
    RICH = 'moonbean', // where the last of these stood, the next plant is a night ahead
    COMMON = Object.keys(CROPS).filter(c => c !== 'berry'); // all of them in the harvest book: Wren's pearlberry seeds
  /* the market likes it fresh: so many of each fish a day at the full price, the rest at half (docs/FARM.md, 3) */
  const FRESH = 5,
    fullPrice = () => (host.beacon.whole('sea') ? 8 : FRESH);
  const DISHES = {
    broth: { kelp: 2 },
    soup: { radish: 2, kelp: 1 },
    peasoup: { pea: 3, kelp: 1 },
    stew: { mushroom: 2, radish: 1 },
    salad: { lettuce: 1, radish: 1 },
    chowder: { clam: 2, potato: 1 },
    grill: { glassfin: 1, kelp: 2 },
    pie: { puffcod: 2, lettuce: 1 },
    omelette: { egg: 1, mushroom: 1 },
    bake: { cauliflower: 1, egg: 1 },
  };
  const REPAIR = { coins: 40, wood: 4, scrap: 2 };
  const COST = { hook: 3, pick: 3, water: 1, sow: 1 };
  const ENERGY = 60,
    DAWN = 6,
    LATE = 26,
    HOUR = 36,
    FAVOURITE = 'stew',
    STALL = { x: 1840, from: 17, to: 22 };
  const NODES = [
    // things that grow back on the islands
    ...[-15180, -14960, -14620, -14520].map(x => [x, 'mushroom']),
    ...[15600, 15800, 16010, 16230].map(x => [x, 'clam']),
    [-7798, 'wood'],
    [-7340, 'mushroom'],
    [-7930, 'wood'],
    [7480, 'glass'],
    [7985, 'clam'],
    [8232, 'scrap'],
    [-7056, 'mushroom'], // new ones go last: a voyage remembers them by their number
  ].map(([x, k], id) => ({ id, x, k }));
  const CRATE = 380; // ship-local x of the shipping crate

  /* ---------- state: everything here is saved ---------- */
  const fresh = () => ({
    v: 1,
    n: 1,
    coins: 60,
    energy: ENERGY,
    inv: { s_radish: 3 },
    hold: '', // what he holds in his hand: js/bag.js
    beds: [bed('radish', 4), bed('radish', 3), bed('radish', 3), null, null, null],
    crate: {},
    kitchen: 0,
    got: [],
    picked: {},
    dishes: [],
    gift: false,
    page: false,
    seen: {},
    folk: {}, // whom he met, what they said lately, and how fond they are of him: js/friends.js
    pip: { st: 0 }, // 0 not found yet, 2 out and hungry, 3 a friend; home, gift, fed, pet, dry, finds: js/pip.js
    cat: { st: 0 }, // js/cat.js
    had: { radish: 1 }, // what he has ever had in his hands: the notice board asks for nothing else
    raft: { st: 0, day: 1, off: [] }, // Wren's raft behind the stern: js/raft.js. can: 2 once he has the wide watering can
    day: { got: {}, crop: 0, coins: 0 },
  });
  const bed = (c, d = 0) => ({ c, d, w: false }); // and p: how often it was picked already; g: the first of the three beds of a giant; m: it shines
  let state = fresh(),
    host = null,
    drift = [],
    tarp = 0,
    chain = 0;
  const everyBed = () => [...state.beds, ...(state.raft?.field || [])];
  const has = k => (k === 'coins' ? state.coins : state.inv[k] || 0);
  const give = (k, n = 1) => {
    state.inv[k] = has(k) + n;
    state.had[k] = 1;
  };
  const take = (k, n = 1) => {
    if (k === 'coins') return void (state.coins -= n);
    state.inv[k] -= n;
    if (state.inv[k] <= 0) delete state.inv[k];
  };
  /* what n of a thing bring together, at a price for one; and how many of this fish still go at the full price today */
  const fresh5 = k => Math.max(0, fullPrice() - (state.day.sold?.[k] || 0)),
    worthOf = (k, n, one = ITEMS[k].sell) => {
      if (!ITEMS[k].fish) return one * n;
      const full = Math.min(n, fresh5(k));
      return one * full + Math.round(one / 2) * (n - full);
    },
    freshness = k =>
      !ITEMS[k].fish
        ? ''
        : fresh5(k)
          ? ` · full price for ${fresh5(k)} more today, then half`
          : ' · enough of these today, so half price until tomorrow',
    crateWorth = () => Object.entries(state.crate).reduce((s, [k, n]) => s + worthOf(k, n), 0);
  /* a seed answers what one asks before buying it */
  const sowing = k => {
    if (ITEMS[k].seed === '?') return 'Nobody can say what it is, until it sprouts';
    const c = ITEMS[k].seed,
      again = AGAIN[c];
    return `Ripe on day ${state.n + CROPS[c]} if watered daily · ${YIELD[c]} in a bed${again ? `, and again every ${again.nights} days, ${again.times} times` : ''}${c === RICH ? ', and the bed is better afterwards' : ''}${c === GIANT.of ? ' · three side by side on the raft may do something odd' : ''} · sells for ${ITEMS[c].sell} each`;
  };
  const all = need => Object.entries(need).every(([k, n]) => has(k) >= n);
  const ripe = b => b && b.d >= CROPS[b.c];
  const hour = () => host.world.hour;
  const stallOpen = () => state.page && hour() >= STALL.from && hour() < STALL.to;
  function tired(n) {
    if (state.energy >= n) return false;
    host.toast('Too tired for that. Eat something from your bag, or go to bed.');
    return true;
  }
  /* no room for this: it stays where it is */
  function crammed(k, n = 1) {
    if (host.bag.room(k, n)) return false;
    host.bag.full();
    return true;
  }
  const spend = n => {
    state.energy = Math.max(0, state.energy - n);
  };
  function gain(k, n, x, y, loc, later) {
    give(k, n);
    state.day.got[k] = (state.day.got[k] || 0) + n;
    host.fly(k, n, x, y, loc, later);
  }

  /* ---------- the sea brings new things every night ---------- */
  function tide() {
    let q = state.n * 7919 + 13;
    const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
    r();
    r();
    const L = [],
      put = (x, k) => L.push({ id: L.length, x, y: 716 + r() * 52, k, st: 0, t: r() * 6 }),
      kind = () => {
        const v = r();
        return v < 0.42 ? 'wood' : v < 0.74 ? 'kelp' : v < 0.94 ? 'scrap' : 'glass';
      };
    put(520 + r() * 80, 'wood');
    put(860 + r() * 80, 'kelp');
    put(1330 + r() * 120, 'wood');
    put(60 + r() * 120, 'kelp'); // a few by the home quay
    for (const d of [-1, 1]) {
      put(d < 0 ? -1500 - r() * 500 : 2600 + r() * 500, 'scrap');
      put(d < 0 ? -2500 - r() * 500 : 3500 + r() * 500, 'wood');
    }
    for (let x = -15200; x < 16200; x += 620 + r() * 420) if (Math.abs(x - 700) > 3600) put(x, kind());
    drift = L.filter(o => !state.got.includes(o.id));
  }

  /* ---------- hooking: the line flies out, then the find comes home ---------- */
  const THROW = 0.26; // seconds from the wind-up to the moment the line leaves his hand
  const reach = () => (DECOR.has('ring') ? 560 : 480),
    heroX = () => host.player.x + (host.player.on === 'ship' ? host.ship.x : 0);
  const near = () => {
    let b = null;
    for (const o of drift) if (!o.st && Math.abs(o.x - heroX()) < (b ? Math.abs(b.x - heroX()) : reach())) b = o;
    return b;
  };
  const driftAt = (x, y, r) => {
    let b = null,
      m = r;
    for (const o of drift) {
      const d = Math.hypot(o.x - x, o.y - y);
      if (!o.st && d < m) {
        m = d;
        b = o;
      }
    }
    return b;
  };
  function hook(o) {
    const p = host.player;
    if (o.st || (o.k !== 'bottle' && crammed(o.k)) || tired(COST.hook)) return;
    if (Math.abs(o.x - heroX()) > reach())
      return host.toast(p.st === 'helm' ? 'Sail a little closer first.' : 'That is too far to hook from here.');
    if (p.st === 'helm') {
      p.back = true;
      p.st = 'walk';
      p.vx = 0;
      p.ground = true;
    }
    p.dir = o.x < heroX() ? -1 : 1;
    o.st = 1;
    o.t = -THROW;
    host.HERO.act('hook', () => {
      spend(COST.hook);
    });
  }
  /* where the rope leaves him: the hand that is further out */
  const hand = () => {
    const d = host.player.dir,
      h = (host.HERO.s.hands || [[d * 20, 58]]).reduce((a, b) => (b[0] * d > a[0] * d ? b : a));
    return { x: heroX() + h[0], y: host.player.y - h[1] };
  };

  /* ---------- the beds: one tap works the whole row ---------- */
  /* the trough stands wherever the player put it; its beds go along */
  const gap = i => (15 + i * 19) * DECOR.G,
    trough = r => DECOR.list(r).find(o => o.i === 'trough') || { x: 134 },
    /* a row of beds: where they are, how he gets there, how high the soil lies. The greenhouse is one, the field on the raft another (js/raft.js) */
    house = r => {
      const Z = DECOR.zone(r);
      return {
        beds: state.beds,
        x: i => Z.x0 + trough(r).x + gap(i),
        go: x => ({ room: r, s: r.s, x: Math.max(Z.x0 + 26, Math.min(Z.x0 + 414, x)) }),
        y: host.roomY(r) - 46,
        u: 48,
        key: 'bed',
        free: DECOR.saves(),
      };
    },
    rowOf = r => (r.beds ? r : house(r)),
    need = b => (!b ? 'sow' : ripe(b) ? 'pull' : b.w ? '' : 'water');
  const first = beds => ['pull', 'water', 'sow'].find(k => beds.some(b => need(b) === k)) || '';
  /* what a mystery seed becomes: anything of the season, and one time in eight what nobody sells */
  const riddle = () => (Math.random() < 0.12 ? 'berry' : COMMON[(Math.random() * COMMON.length) | 0]);
  const seeds = () => Object.keys(state.inv).filter(k => ITEMS[k].seed);
  /* what a ripe bed gives goes into the bag. quick: in passing, without a pose */
  const yields = b => (b.g != null ? GIANT.holds : YIELD[b.c]);
  function reap(F, i, quick) {
    const b = F.beds[i],
      n = yields(b),
      again = AGAIN[b.c],
      p = host.player,
      wx = F.x(i);
    if (quick && !host.bag.room(b.c, n)) return;
    host.hit('pull', wx, F.y + 2);
    if (!quick && host.HERO.doing === 'pick') gain(b.c, n, p.x + p.dir * 17, F.y - 18, 1, 0.6);
    else gain(b.c, n, wx, F.y - 20, 1);
    if (b.m) gain('dew', 1, wx + 16, F.y - 34, 1);
    const book = (state.harvest ??= {}),
      row = (book[b.c] ??= [0, 0]);
    row[0] += n;
    if (b.g != null) {
      row[1]++;
      host.toast(`Five heads in one. ${ITEMS[b.c].n}, the size of a boat.`, 4);
      for (let j = 0; j < GIANT.beds; j++) F.beds[b.g + j] = null;
      host.hit('chop', wx, F.y - 10);
    } else if (again && (b.p || 0) + 1 < again.times)
      Object.assign(b, { d: CROPS[b.c] - again.nights, w: false, p: (b.p || 0) + 1, m: undefined });
    else {
      F.beds[i] = null;
      if (b.c === RICH) (state.rich ??= []).push(F.key + i);
    }
    state.day.crop++;
    state.seen.harvest = 1;
    if (quick) host.save();
  }
  function work(r, i, seed) {
    const p = host.player,
      F = rowOf(r),
      B = F.beds,
      wet = F.free ? 0 : COST.water;
    let k = i == null ? first(B) : need(B[i]) || first(B);
    if (k === 'sow' && !seed) {
      const L = seeds();
      if (!L.length) {
        const w = B.some(b => need(b) === 'water');
        if (w) k = 'water';
        else return host.toast('No seeds left. Marisol sells them at the harbor.');
      } else if (L.length > 1) return seedPanel(F);
      else seed = L[0];
    }
    if (!k) return host.toast('Everything is watered. The plants grow overnight.');
    const L = B.map((b, i) => i).filter(i => need(B[i]) === k);
    if (Math.abs(F.x(L[0]) - p.x) > Math.abs(F.x(L.at(-1)) - p.x)) L.reverse();
    const id = ++chain,
      side = L.length > 1 ? Math.sign(L[1] - L[0]) : F.x(L[0]) < p.x ? -1 : 1;
    const go = () => {
      const i = L.shift();
      if (i == null || id !== chain) return;
      if (k === 'pull' && !ripe(B[i])) return go(); // it went with the giant
      if (k === 'sow' && !has(seed)) return;
      if (k !== 'pull' && tired(k === 'water' ? wet : COST[k])) return;
      if (k === 'pull' && crammed(B[i].c, yields(B[i]))) return;
      /* the wide can reaches the next two as well */
      const row = [i];
      while (k === 'water' && state.can && row.length < 3 && L[0] === row.at(-1) + side) row.push(L.shift());
      const x = row.reduce((s, i) => s + F.x(i), 0) / row.length;
      host.travel(
        {
          ...F.go(x - side * (k === 'water' ? 30 : 20)),
          f: () => {
            p.dir = side;
            if (k === 'pull') {
              host.sound('tug');
              host.wobble(F.key + i, 0.5); // it gives a little before it comes
              const c = B[i].c;
              host.HERO.s.show = shown(c);
            }
            host.HERO.act(
              k === 'water' ? 'pour' : k === 'pull' && !L.length ? 'pick' : 'pluck', // the last of the row is worth a look
              () => {
                if (k === 'water') {
                  for (const [j, i] of row.entries()) {
                    B[i].w = true;
                    host.hit('water', F.x(i), F.y, { key: F.key + i, quiet: j > 0 });
                  }
                  spend(wet);
                  state.seen.water = 1;
                }
                if (k === 'sow') {
                  take(seed);
                  const at = state.rich?.indexOf(F.key + i) ?? -1;
                  if (at >= 0) state.rich.splice(at, 1);
                  B[i] = ITEMS[seed].seed === '?' ? { ...bed(riddle()), q: 1 } : bed(ITEMS[seed].seed, at >= 0 ? 1 : 0);
                  spend(COST.sow);
                  if (F.key === 'field') state.seen.field = 1;
                  host.hit('sow', F.x(i), F.y + 4, { key: F.key + i });
                }
                if (k === 'pull') reap(F, i);
                host.save();
                go();
              },
              () => ({ x: x - p.x, u: F.u }),
            );
          },
        },
        true,
      );
    };
    go();
  }
  const breakChain = () => ++chain;

  /* what grows between two points of the coast: [kind, picked there before] */
  const finds = ([a, b]) => {
    const M = new Map();
    for (const o of NODES) if (o.x >= a && o.x <= b) M.set(o.k, M.get(o.k) || state.picked[o.id] != null);
    return [...M];
  };

  /* ---------- the panels ---------- */
  const shown = k => (g, z) => pic(g, k, 0, 0, z * 1.5);
  const icon = (k, z = 34) =>
    `<i class="ic" style="width:${z}px;height:${z}px;background-position:${-ICONS.indexOf(k) * z}px 0;background-size:${ICONS.length * z}px ${z}px"></i>`;
  const coins = n => `<b class="coin">${icon('coin', 20)}${n}</b>`;
  const btn = (a, s, off, go) =>
    `<button data-a="${a}" class="plank${go ? ' go' : ''}"${off ? ' disabled' : ''}>${s}</button>`;
  const parts = L =>
    Object.entries(L)
      .map(
        ([k, n]) =>
          `<span class="need${has(k) >= n ? ' ok' : ''}">${k === 'coins' ? icon('coin', 24) : icon(k, 24)}${Math.min(has(k), n)}/${n}</span>`,
      )
      .join('');
  const energyBar = () =>
    `<span class="cups"><i class="sg cup"></i><span class="bar${state.energy < ENERGY / 4 ? ' low' : ''}"><i style="width:${Math.min(100, (state.energy / ENERGY) * 100)}%"></i></span></span>`;
  const sellable = () => Object.keys(state.inv).filter(k => ITEMS[k].sell);
  const open = (html, f, close) => host.openPanel(html, f, close);

  /* One way to look at things, everywhere: small pictures to choose from (shelf), and one card about the chosen one with what you can do (about).
     panel() draws a page, remembers what was chosen on it, and draws it again after every act. act returns true when it has closed the page. */
  const chosen = {};
  function panel(name, draw, act) {
    const show = () =>
      open(draw(), a => {
        const [v, k] = a.split(' ');
        if (v === 'pick') chosen[name] = k;
        else if (v === 'tab') chosen[name + ' tab'] = k;
        else if (act(v, k)) return;
        else host.save();
        show();
      });
    show();
  }
  /* L: rows of { k, n: how many, dim: not possible now, dot: new, art: another picture }; card(k) is the card; least: empty places are drawn up to here */
  function shelf(name, L, card, least = 0) {
    const k = L.some(q => q.k === chosen[name]) ? chosen[name] : (L.find(q => !q.dim) || L[0])?.k;
    return `<div class="shelf"><div class="slots">${L.map(
      q =>
        `<button data-a="pick ${q.k}" class="slot${q.k === k ? ' on' : ''}${q.dim ? ' dim' : ''}${q.belt ? ' belt' : ''}${q.held ? ' held' : ''}" aria-label="${q.name || ITEMS[q.k].n}">${q.art || icon(q.k, 36)}${q.n > 1 ? `<small>${q.n}</small>` : ''}${q.dot ? '<em></em>' : ''}</button>`,
    ).join('')}${'<span class="slot"></span>'.repeat(Math.max(0, least - L.length))}</div>${k ? card(k) : ''}</div>`;
  }
  const about = (k, line, buttons = '', more = '', name, art) =>
    `<div class="about">${art || icon(k, 46)}<div><h3>${name || ITEMS[k].n}</h3><small>${line}</small></div>${more ? `<div class="needs">${more}</div>` : ''}${buttons ? `<div class="do">${buttons}</div>` : ''}</div>`;
  const tabs = (name, L) => {
    const on = tab(name, L);
    return `<div class="tabs">${L.map(([k, s]) => `<button data-a="tab ${k}"${k === on ? ' class="on"' : ''}>${s}</button>`).join('')}</div>`;
  };
  const tab = (name, L) => chosen[name + ' tab'] || L[0][0];
  const count = k => ({ k, n: has(k) });
  const facts = k => {
    const I = ITEMS[k];
    return [I.eat && `${I.eat} energy`, I.seed && sowing(k), I.sell && `sells for ${I.sell}`]
      .filter(Boolean)
      .join(' · ')
      .replace(/^./, c => c.toUpperCase());
  };

  /* sixteen squares: the first eight are the belt (js/bag.js) */
  function bag() {
    const B = host.bag;
    panel(
      'bag',
      () => {
        const h = B.held(),
          front = B.belt(),
          L = B.squares();
        return `<h2>Bag ${energyBar()}${coins(state.coins)}</h2>${shelf(
          'bag',
          L.map(q => ({ ...q, held: q.k === h, belt: front.includes(q.k) })),
          k =>
            about(
              k,
              facts(k),
              btn('hold ' + k, k === h ? 'Put back' : 'Hold', false, !ITEMS[k].eat || state.energy >= ENERGY) +
                (ITEMS[k].eat && state.energy < ENERGY ? btn('eat ' + k, 'Eat', false, true) : '') +
                (front[0] === k ? '' : btn('front ' + k, 'To the front')),
            ),
          B.SQUARES,
        )}${L.length >= B.SQUARES ? '<p>Every square is taken. What you leave lying waits for you.</p>' : ''}${
          state.axe ? `<p class="tool">${icon('axe', 30)}Wren’s axe. He takes it out by himself, at a tree.</p>` : ''
        }`;
      },
      (v, k) => {
        if (v === 'eat') swallow(k);
        if (v === 'front') B.first(k);
        if (v !== 'hold') return;
        const had = B.held() === k;
        B.hold(k);
        if (had) return;
        host.closeModal();
        return true;
      },
    );
  }
  function swallow(k) {
    take(k);
    state.energy = Math.min(ENERGY, state.energy + ITEMS[k].eat);
    host.sound('eat');
  }
  /* what the Eat sign offers when energy runs low: the cheapest food for what it gives, and never the last of what somebody waits for */
  function promised(k) {
    const left = has(k) - 1;
    if (k === 'kelp' && (state.pip.st === 2 || (state.pip.st === 3 && state.pip.fed !== state.n)) && left < 1)
      return true;
    if (state.page || state.kitchen !== 3) return false;
    if (k === FAVOURITE) return !state.gift && left < 1;
    if (state.dishes.length < 2) return !ITEMS[k].dish && left < 2;
    return !state.gift && !has(FAVOURITE) && k in DISHES[FAVOURITE] && left < DISHES[FAVOURITE][k];
  }
  const worth = k => ITEMS[k].sell / ITEMS[k].eat;
  function snack() {
    if (state.energy >= ENERGY / 4) return '';
    const L = Object.keys(state.inv).filter(k => ITEMS[k].eat && !promised(k));
    return L.sort((a, b) => worth(a) - worth(b))[0] || '';
  }
  function eatSnack() {
    const k = snack();
    if (!k) return;
    swallow(k);
    host.save();
    host.toast(`${ITEMS[k].n}. That helps: ${ITEMS[k].eat} energy.`);
  }
  function seedPanel(F) {
    panel(
      'seeds',
      () =>
        `<h2>What to plant?</h2>${shelf('seeds', seeds().map(count), k =>
          about(k, sowing(k), btn('sow ' + k, 'Plant', false, true)),
        )}`,
      (v, k) => {
        host.closeModal();
        work(
          F,
          F.beds.findIndex(b => !b),
          k,
        );
        return true;
      },
    );
  }
  const FULL = '<small>Your bag is full.</small>';
  /* a dish needs a square, or the one an ingredient leaves behind */
  const roomFor = k => host.bag.room(k) || Object.entries(DISHES[k]).some(([i, n]) => has(i) === n);
  const SEA = ['kelp', 'clam', 'glass']; // a friend of Marisol gets more for these
  /* alone: the seller is out, and the tin takes the coins. at: which side is open first */
  function market(who, { alone = false, at = '' } = {}) {
    const salma = who === 'salma',
      tobi = who === 'tobi',
      fond = !alone && host.fond(who, 3),
      price = k => Math.round(ITEMS[k].sell * (salma ? 1.25 : fond && SEA.includes(k) ? 1.1 : 1)),
      cost = k =>
        tobi && fond
          ? Math.round(ITEMS[k].buy * 0.8)
          : who === 'marisol' && ITEMS[k].seed && host.beacon.whole('garden')
            ? Math.round((ITEMS[k].buy * 6) / 7)
            : ITEMS[k].buy,
      goods = () => sellable().filter(k => !salma || ITEMS[k].dish),
      jobs = () => (tobi && !alone ? host.raft.jobs() : []),
      T = () =>
        tobi
          ? [...(jobs().length ? [['jobs', 'Work']] : []), ['buy', 'Wood and scrap'], ['home', 'Furniture']]
          : salma
            ? [
                ['sell', 'Sell dishes'],
                ['eat', 'Supper'],
              ]
            : goods().length
              ? [
                  ['sell', 'Sell'],
                  ['buy', 'Seeds'],
                  ['home', 'Furniture'],
                ]
              : [
                  ['buy', 'Seeds'],
                  ['sell', 'Sell'],
                  ['home', 'Furniture'],
                ];
    if (!alone) host.hello(who);
    if (who === 'marisol' && !alone && sellable().some(k => ITEMS[k].fish)) setTimeout(() => (state.seen.fresh = 1));
    delete chosen[who + ' tab']; // every visit opens on what is most useful now
    if (at) chosen[who + ' tab'] = at;
    const first = T(),
      /* the story first; else what she has to say today, one line for the whole visit */
      story = who === 'marisol' && state.kitchen === 3 && !state.gift,
      /* told once, before the first fish is sold */
      fishy = who === 'marisol' && !alone && !state.seen.fresh && sellable().some(k => ITEMS[k].fish),
      said = alone ? 'Out. Take what you need. Coins in the tin. T.' : !salma && !story && host.line(who);
    panel(
      who,
      () => {
        const on = tab(who, first),
          gift = story && has(FAVOURITE);
        const say = fishy
          ? 'Fish! Five of a kind a day at the full price, love. After that the whole quay smells of it, and I pay half.'
          : salma
            ? 'Nobody sails home hungry while my lamps are lit.'
            : story
              ? 'You fixed the kitchen! I love mushroom stew, just so you know. Mushrooms grow on Fernwick.'
              : said || (tobi ? 'Hm. Good wood today.' : 'Back again? Good. What have you got for me?');
        const body =
          on === 'sell'
            ? goods().length
              ? shelf(who, goods().map(count), k =>
                  about(
                    k,
                    `${price(k)} coins each${salma ? ', a quarter more than by day' : freshness(k)}`,
                    btn('sell ' + k, `Sell · ${worthOf(k, 1, price(k))}`, false, true) +
                      (has(k) > 1 ? btn('sellall ' + k, `All ${has(k)} · ${worthOf(k, has(k), price(k))}`) : ''),
                  ),
                )
              : `<p>${salma ? 'No cooked dishes in your bag.' : 'Nothing in your bag to sell.'}</p>`
            : on === 'eat'
              ? about(
                  'chowder',
                  '30 energy',
                  btn('supper', 'Eat · 35 coins', state.coins < 35 || state.energy >= ENERGY, true),
                  '',
                  'A bowl of whatever is hot',
                )
              : on === 'jobs'
                ? jobs()
                    .map(
                      q =>
                        `<div class="job"><b>${q.name}</b><small>${q.line}</small><div>${parts(q.need)}</div><div class="do">${btn('job ' + q.k, q.go, !all(q.need), true)}</div></div>`,
                    )
                    .join('')
                : on === 'home'
                  ? host.furniture(who, state)
                  : shelf(
                      who,
                      Object.keys(ITEMS)
                        .filter(k =>
                          tobi
                            ? k === 'wood' || k === 'scrap'
                            : ITEMS[k].buy && (ITEMS[k].seed || (k === 'flour' && host.oven.whole())),
                        )
                        .map(k => ({ ...count(k), dim: state.coins < cost(k) || !host.bag.room(k) })),
                      k =>
                        about(
                          k,
                          tobi ? `${has(k)} in your bag` : sowing(k),
                          host.bag.room(k)
                            ? btn('buy ' + k, `Buy · ${cost(k)}`, state.coins < cost(k), true) +
                                (state.coins >= cost(k) * 5 && host.bag.room(k, 5)
                                  ? btn('buyfive ' + k, `Five · ${cost(k) * 5}`)
                                  : '')
                            : FULL,
                        ),
                    );
        return `<h2>${salma ? 'Salma’s night stall' : tobi ? 'Tobi’s workshop' : 'Marisol’s'} ${tabs(who, first)}${coins(state.coins)}</h2>${
          gift
            ? `<div class="job line"><div class="now">${icon(FAVOURITE, 34)}Her favourite dish is in your bag.</div><div class="do">${btn('gift', 'Give her the stew', false, true)}</div></div>`
            : `<p class="quote">“${say}”</p>`
        }${body}`;
      },
      (v, k) => {
        if (v === 'gift') {
          host.feasted();
          feast();
          return true;
        }
        if (v === 'job') {
          host.raft.hire(k);
          host.closeModal();
          return true;
        }
        if (v === 'supper') {
          host.sound('dish');
          state.coins -= 35;
          state.energy = Math.min(ENERGY, state.energy + 30);
        }
        if (v === 'buy' || v === 'buyfive') {
          const n = v === 'buy' ? 1 : 5;
          state.coins -= cost(k) * n;
          host.sound('coin', { pitch: 0.75 });
          give(k, n);
        }
        if (v === 'home') {
          state.coins -= host.furniturePrice(who, k);
          host.sound('coin', { pitch: 0.75 });
          host.toHome(k);
        }
        if (v === 'sell' || v === 'sellall') {
          const n = v === 'sell' ? 1 : has(k),
            c = worthOf(k, n, price(k));
          if (ITEMS[k].fish) (state.day.sold ??= {})[k] = (state.day.sold[k] || 0) + n;
          take(k, n);
          state.coins += c;
          host.sound('coin');
          state.day.coins += c;
        }
      },
    );
  }
  const missing = () =>
    Object.entries(REPAIR)
      .filter(([k, n]) => k !== 'coins' && has(k) < n)
      .reduce((s, [k, n]) => s + (n - has(k)) * ITEMS[k].buy, 0);
  function tobi() {
    const hello = state.folk.tobi?.met ? '' : host.line('tobi') + ' ';
    host.hello('tobi');
    if (state.kitchen === 0) {
      const m = missing(),
        ok = all(REPAIR);
      return open(
        `<h2>Tobi, boat builder</h2><p class="quote">“${hello}That stove fed half this harbor once. Bring me the parts and I can have it going by morning.”</p><div class="job"><b>Repair the kitchen</b><small>Takes one night. After that you can cook.</small><div>${parts(REPAIR)}</div><div class="do">${btn('go', 'Start the work', !ok, true)}${m ? btn('fill', `Buy the rest · ${m}`, state.coins < m + REPAIR.coins) : ''}</div></div>`,
        a => {
          if (a === 'fill') {
            state.coins -= m;
            for (const k of ['wood', 'scrap']) if (has(k) < REPAIR[k]) give(k, REPAIR[k] - has(k));
            host.save();
            return tobi();
          }
          for (const [k, n] of Object.entries(REPAIR)) take(k, n);
          state.kitchen = 1;
          host.sound('goal');
          host.redraw();
          host.save();
          host.closeModal();
          host.toast(
            'Otto carries the parts aboard. Tobi stays on the quay and calls out every screw. Ready in the morning!',
            4.5,
          );
        },
      );
    }
    open(
      `<h2>Tobi, boat builder</h2><p class="quote">“${state.kitchen === 1 ? 'Otto puts it in, I tell him how. From here. No peeking under the tarp.' : state.kitchen === 2 ? 'All done. Go on, pull the tarp off yourself. That part is yours.' : 'She is starting to look like herself again. Your grandfather would tell me I used too many nails.'}”</p>`,
    );
  }
  function cook(r) {
    if (state.kitchen < 3)
      return open(
        `<h2>The broken stove</h2><p>Cold, cracked and full of cobwebs. Tobi, the boat builder at the harbor, can fix it.</p><div class="job"><b>He will need</b><div>${parts(REPAIR)}</div></div>`,
      );
    panel(
      'cook',
      () =>
        `<h2>Cook ${energyBar()}</h2>${shelf(
          'cook',
          Object.keys(DISHES)
            .sort((a, b) => all(DISHES[b]) - all(DISHES[a]))
            .map(k => ({ k, dim: !all(DISHES[k]), dot: !state.dishes.includes(k) })),
          k =>
            about(
              k,
              `${state.dishes.includes(k) ? '' : 'New · '}${ITEMS[k].eat} energy · sells for ${ITEMS[k].sell}`,
              roomFor(k) ? btn('cook ' + k, 'Cook', !all(DISHES[k]), true) : FULL,
              parts(DISHES[k]),
            ),
        )}`,
      (v, k) => {
        host.closeModal();
        host.player.dir = 1;
        host.sound('stir');
        host.HERO.act('stir', () => {
          if (!all(DISHES[k])) return;
          for (const [i, n] of Object.entries(DISHES[k])) take(i, n);
          /* a Cook fills one bowl more, twice a day */
          const more = host.beacon.on('cook') && (state.day.bowls || 0) < 2 && host.bag.room(k, 2) ? 1 : 0;
          if (more) state.day.bowls = (state.day.bowls || 0) + 1;
          gain(k, 1 + more, host.player.x, host.player.y - 120, 1);
          host.puff(host.player.x + 8, host.player.y - 86, 10);
          if (state.day.u && state.day.u.spice === 1) {
            state.day.u.spice = 2;
            state.energy = Math.min(ENERGY, state.energy + 8);
          }
          if (!state.dishes.includes(k)) {
            state.dishes.push(k);
            host.toast(`${ITEMS[k].n}! That is a new dish for the logbook.`);
          }
          host.save();
          if (state.gift) turnPage();
        });
        return true;
      },
    );
  }
  function crate() {
    const T = [
      ['bag', 'Your bag'],
      ['crate', 'In the crate'],
    ];
    delete chosen['crate tab'];
    panel(
      'crate',
      () => {
        const C = Object.keys(state.crate),
          sum = crateWorth(),
          inside = tab('crate', T) === 'crate',
          L = inside ? C.map(k => ({ k, n: state.crate[k] })) : sellable().map(count);
        return `<h2>Shipping crate ${tabs('crate', T)}${sum ? `<b class="coin">${icon('coin', 20)}+${sum}</b>` : ''}</h2><p class="quote">${sum ? `Penny sells this for ${sum} coins at dawn.` : 'Put things in here and Penny sells them for you at dawn.'}</p>${
          L.length
            ? shelf('crate', L, k =>
                about(
                  k,
                  `${ITEMS[k].sell} coins each${freshness(k)}`,
                  inside
                    ? host.bag.room(k, state.crate[k])
                      ? btn('back ' + k, 'Take back', false, true)
                      : FULL
                    : btn('put ' + k, 'Put in', false, true) + (has(k) > 1 ? btn('putall ' + k, `All ${has(k)}`) : ''),
                ),
              )
            : `<p>${inside ? 'Empty.' : 'Nothing in your bag to sell.'}</p>`
        }`;
      },
      (v, k) => {
        if (v === 'back') {
          give(k, state.crate[k]);
          delete state.crate[k];
        } else {
          const n = v === 'put' ? 1 : has(k);
          take(k, n);
          state.crate[k] = (state.crate[k] || 0) + n;
        }
      },
    );
  }

  /* ---------- Wren's logbook: the first page ---------- */
  const PAGE = () => [
    [`Cook two different dishes`, Math.min(2, state.dishes.length), 2],
    [`Bring Marisol her favourite dish`, state.gift ? 1 : 0, 1],
  ];
  /* a gift the logbook asks for: what happens instead of a word of thanks, or null */
  const favour = (who, k) =>
    who === 'marisol' && k === FAVOURITE && state.kitchen === 3 && !state.gift ? feast : null;
  function feast() {
    take(FAVOURITE);
    state.gift = true;
    host.save();
    if (PAGE().every(q => q[1] >= q[2])) return turnPage();
    open(
      '<h2>Marisol</h2><p>“Oh. This is exactly how it used to smell on the quay.” She eats standing up, and will not put the bowl down to serve anyone.</p>',
    );
  }
  function turnPage() {
    if (state.page || !PAGE().every(q => q[1] >= q[2])) return;
    state.page = true;
    host.save();
    open(
      `<h2>${icon('star')} The Galley · page complete</h2><p>“Salma stopped cooking the winter the lamps went out. I kept telling her someone would light a stove again. Keep a bowl warm for whoever comes late.”</p><p class="sig">Grandpa Wren’s logbook</p><div class="job"><b>Salma’s night stall is open again</b><small>At the east end of the harbor, every evening from 17:00. She pays a quarter more for dishes.</small></div>`,
      null,
      'Wonderful',
    );
  }
  function today() {
    const L = [],
      n = k => everyBed().filter(b => need(b) === k).length,
      pl = (c, s) => `${c} ${s}${c > 1 ? 's' : ''}`;
    if (state.kitchen === 2) L.push('Pull the tarp off the kitchen');
    if (n('pull')) L.push(`${pl(n('pull'), 'plant')} ready to harvest`);
    if (n('water')) L.push(`${pl(n('water'), 'plant')} to water`);
    if (n('sow') && seeds().length) L.push(`${pl(n('sow'), 'empty bed')} to plant`);
    if (host.board.fresh()) L.push('New notes on the board, on the square');
    if (stallOpen()) L.push('Salma’s stall is open');
    L.push('Something new is drifting by on the tide');
    return L.slice(0, 3);
  }
  /* what the beds have given, and the hen */
  function harvest() {
    const B = state.harvest || {},
      n = COMMON.filter(c => B[c]).length;
    return `${host.hen.card()}<p>${state.seen.pearl ? 'Every kind of the season is in the book.' : `${n} of ${COMMON.length} kinds of this season. When all are in, look between the last pages.`}</p><div class="fishes">${Object.keys(
      CROPS,
    )
      .map(c =>
        B[c]
          ? `<div>${icon(c, 44)}<b>${ITEMS[c].n}</b><small>harvested ${B[c][0]}${B[c][1] ? ` · ${B[c][1]} giant${B[c][1] > 1 ? 's' : ''}` : ''}</small></div>`
          : `<div class="dim">${icon(c, 44)}<b>?</b><small>${c === 'berry' ? 'No shop sells it' : `Ripens in ${CROPS[c]} nights`}</small></div>`,
      )
      .join('')}</div>`;
  }
  function journal(on) {
    const T = [
        ['log', 'Logbook'],
        ['asks', 'Questions'],
        ...(state.page ? [['beacon', 'Beacon']] : []),
        ['pets', 'Pets'],
        ...(state.harvest || state.hen?.k ? [['harvest', 'Harvest']] : []),
        ...(FISH.rod() ? [['fish', 'Fish']] : []),
        ...(host.errand.begun() ? [['finds', 'Finds']] : []),
        ...(host.sail.taken().length ? [['album', 'Album']] : []),
        ['people', 'People'],
      ],
      li = (s, done) => `<li class="${done ? 'ok' : ''}">${s}</li>`,
      done = host.beacon.pages();
    delete chosen['journal tab'];
    if (T.some(t => t[0] === on)) chosen['journal tab'] = on;
    const log = () =>
      `<div class="pages"><div><h3>Now</h3><p class="now">${icon('star', 26)}${goal()}</p><h3>Today</h3><ul>${today()
        .map(s => li(s))
        .join(
          '',
        )}</ul></div><div><h3>Page 1 · The Galley${state.pip.st === 3 ? `<i class="print" title="${host.pip.name()} was here">${icon('claw', 30)}</i>` : ''}</h3><ul>${li('Repair the kitchen', state.kitchen === 3)}${PAGE()
        .map(q => li(q[0] + (q[2] > 1 ? ` · ${q[1]}/${q[2]}` : ''), q[1] >= q[2]))
        .join(
          '',
        )}</ul><h3>This season</h3><p>The Breakwater beacon: ${done} of 3 pages. ${done ? 'The other pages hang in the Beacon Guild, and under Beacon in this book.' : 'Every finished page brings something at the harbor back to life.'}</p></div></div><div class="foot">${btn('names', state.me?.name ? 'Change a name' : 'Write in your name')}</div>`;
    panel(
      'journal',
      () => {
        const on = tab('journal', T);
        return `<h2>${{ log: state.me?.boat ? `Logbook of the ${state.me.boat}` : 'Logbook', asks: 'Questions', harvest: 'Harvest book', fish: 'Fish book', finds: 'Found by small friends', album: 'Album', people: 'People', pets: 'Pets', beacon: 'The Breakwater beacon' }[on]} ${tabs('journal', T)}</h2>${{ log, asks: host.story.page, finds: host.errand.page, album: host.sail.page, harvest, fish: FISH.page, people: host.people, pets: host.company.page, beacon: host.beacon.book }[on]()}`;
      },
      (a, k) =>
        a === 'names'
          ? host.opening.names()
          : void (['come', 'go', 'scarf', 'send'].includes(a) && host.company.ask(a, k)),
    );
  }
  /* the one star on the screen: always something that can be done now */
  function goal() {
    const kit = host.ship.rooms.some(r => r.t === 'kitchen');
    if (!kit) return 'Put the kitchen back with Arrange';
    if (!state.seen.harvest && state.beds.some(ripe)) return 'Harvest the ripe radish in the greenhouse';
    if (host.cat.goal()) return host.cat.goal();
    if (host.pip.goal()) return host.pip.goal();
    if (!state.seen.water) return 'Water the plants in the greenhouse';
    if (state.kitchen === 0)
      return all(REPAIR)
        ? `You have it all. See Tobi, ${host.where('tobi')}`
        : `Kitchen · driftwood ${Math.min(4, has('wood'))}/4 · scrap ${Math.min(2, has('scrap'))}/2 · coins ${Math.min(40, state.coins)}/40`;
    if (state.kitchen === 2) return 'Pull the tarp off the kitchen';
    /* learning to fish fills the day of waiting; later it never stands before the story */
    if (state.kitchen === 1 && host.fishing()) return host.fishing();
    if (state.kitchen === 1) return 'The kitchen is ready tomorrow. Sleep when you like';
    if (!state.page)
      return state.dishes.length < 2
        ? `Cook two different dishes · ${state.dishes.length}/2`
        : has(FAVOURITE)
          ? 'Bring Marisol the Mushroom stew'
          : `Mushroom stew for Marisol · mushrooms ${Math.min(2, has('mushroom'))}/2 · radish ${Math.min(1, has('radish'))}/1`;
    if (!state.seen.salma)
      return hour() >= STALL.from ? 'Visit Salma’s stall, far east on the quay' : 'Salma’s stall opens at 17:00';
    return (
      host.story.goal() ||
      host.fishing() ||
      host.beacon.goal() ||
      `Breakwater beacon · ${host.beacon.pages()} pages done`
    );
  }

  /* what is longer than a day: one thing for the week, one for the season. The screen shows them folded, under the star */
  function sides() {
    if (!state.seen.water || !state.seen.harvest) return [];
    const L = [],
      all9 = Object.keys(FRIENDS.WHO),
      met = all9.filter(id => FRIENDS.rec(id).met).length,
      wreck = host.raft.side(),
      kinds = COMMON.filter(c => state.harvest?.[c]).length;
    if (host.bird.side()) L.push(host.bird.side());
    if (host.contest.goal()) L.push(host.contest.goal());
    if (host.oven.goal()) L.push(host.oven.goal());
    if (wreck) L.push(wreck);
    else if (met < all9.length) L.push(`Get to know everybody in town · ${met}/${all9.length}`);
    else if (kinds < COMMON.length) L.push(`Harvest every kind of spring · ${kinds}/${COMMON.length}`);
    L.push(
      state.page
        ? `Light the Breakwater beacon · ${Math.min(3, host.beacon.pages())} of 3 pages`
        : 'Finish page 1 of Grandpa’s logbook',
    );
    return L;
  }

  /* ---------- evening and morning ---------- */
  function waiting() {
    // what tomorrow holds; the pull to play one more day
    const L = [],
      c = {},
      soon = {};
    if (state.kitchen === 1) L.push(['star', 'Tobi finishes the kitchen']);
    L.push(...host.oven.waiting());
    if (state.raft?.st === 1) L.push(['star', 'Tobi finishes the raft']);
    L.push(...host.hen.waiting());
    if (host.bird.soon()) L.push(host.bird.soon());
    if (host.contest.soon()) L.push(host.contest.soon());
    if (trios().length) L.push([GIANT.of, 'Three cauliflowers lean on each other. Leave them, and who knows']);
    if (state.n % 7 === 0 && everyBed().some(b => ripe(b) || (b?.w && b.d === CROPS[b.c] - 1)))
      L.push(['dew', 'Full moon tonight. What is ripe may shine in the morning']);
    for (const b of everyBed())
      if (b && !ripe(b)) {
        if (b.q) {
          if (b.w) L.push(['s_mystery', 'The mystery seed may sprout']);
          continue;
        }
        const left = CROPS[b.c] - b.d;
        if (b.w && left === 1) c[b.c] = (c[b.c] || 0) + 1;
        else soon[b.c] = Math.min(soon[b.c] || 99, left);
      }
    for (const k in c) L.push([k, `${c[k]} ${ITEMS[k].n.toLowerCase()} will be ripe`]);
    const sum = crateWorth();
    if (sum) L.push(['coin', `Penny sells your crate for ${sum} coins`]);
    if (NODES.some(o => o.k === 'mushroom' && state.picked[o.id] === state.n - 1))
      L.push(['mushroom', 'New mushrooms on Fernwick']);
    for (const k in soon)
      if (L.length < 4) L.push([k, `${ITEMS[k].n}: ${soon[k]} more watered night${soon[k] > 1 ? 's' : ''}`]);
    L.push(['wood', 'The tide brings new driftwood, kelp and scrap']);
    if (state.page && L.length < 4) L.push(['chowder', 'Salma’s stall opens at 17:00']);
    if (L.length < 3)
      L.push([
        DISHES.stew && state.kitchen === 3 ? 'stew' : 's_radish',
        state.kitchen === 3 ? 'A dish you have not cooked yet' : 'Marisol has spring seeds in stock',
      ]);
    return L.slice(0, 4);
  }
  /* where three ripe ones stand side by side on the raft: the first bed of each */
  function trios() {
    const B = state.raft?.field || [],
      L = [];
    for (let i = 0; i + GIANT.beds <= B.length; i++)
      if (B.slice(i, i + GIANT.beds).every(b => ripe(b) && b.c === GIANT.of && b.g == null)) {
        L.push(i);
        i += GIANT.beds - 1;
      }
    return L;
  }
  /* what the garden does besides growing: before the beds grow, so that a plant has been ripe for a day. Returns lines for the morning */
  function wonders() {
    const L = [];
    for (const i of trios())
      if (Math.random() < GIANT.odds) {
        for (let j = 0; j < GIANT.beds; j++) state.raft.field[i + j].g = i;
        L.push([GIANT.of, 'Something enormous sits on the raft']);
      }
    if (!state.seen.pearl && COMMON.every(c => state.harvest?.[c])) {
      state.seen.pearl = 1;
      give('s_berry', 3);
      L.push(['s_berry', 'Between the last pages of the harvest book: three seeds, in a twist of Grandpa’s paper']);
    }
    return L;
  }
  function moonlight() {
    const L = everyBed().filter(b => ripe(b) && b.g == null);
    if (!L.length) return [];
    for (const b of L) if (Math.random() < MOONLIT * (host.beacon.on('grower') ? 2 : 1)) b.m = 1;
    for (let i = host.beacon.on('grower') ? 2 : 1; L.filter(b => b.m).length < Math.min(i, L.length); )
      L[(Math.random() * L.length) | 0].m = 1; // there is always one, for a Grower two
    return [['dew', 'The moon was full, and something in the beds still shines']];
  }
  function evening() {
    const g = Object.entries(state.day.got),
      hen = host.hen.missed(),
      dry = everyBed().filter(b => need(b) === 'water').length;
    open(
      `<h2>End of day ${state.n}</h2><div class="pages"><div><h3>Today</h3><p class="got">${g.length ? g.map(([k, n]) => `<span class="need ok">${icon(k, 26)}${n}</span>`).join('') : 'A quiet day.'}${state.day.coins ? `<span class="need ok">${icon('coin', 26)}+${state.day.coins}</span>` : ''}</p></div><div><h3>Waiting for tomorrow</h3><ul class="wait">${waiting()
        .map(([k, s]) => `<li>${icon(k, 26)}${s}</li>`)
        .join(
          '',
        )}</ul>${dry ? `<p class="hint">${dry} plant${dry > 1 ? 's are' : ' is'} still dry. ${dry > 1 ? 'They' : 'It'} can wait.</p>` : ''}${hen ? `<p class="hint">${hen}</p>` : ''}</div></div><div class="foot">${btn('sleep', 'Sleep', false, true)}</div>`,
      () => {
        host.closeModal();
        host.sound('bed');
        host.fade(() => dawn(false));
      },
    );
  }
  function dawn(late) {
    const sold = Object.entries(state.crate),
      sum = crateWorth();
    state.coins += sum;
    state.crate = {};
    const odd = wonders();
    for (const b of everyBed())
      if (b && b.w) {
        b.d = Math.min(CROPS[b.c], b.d + 1);
        b.w = false;
        if (b.q) {
          delete b.q;
          odd.push([b.c, `The mystery seed has sprouted: ${ITEMS[b.c].n.toLowerCase()}`]);
        }
      }
    if (state.kitchen === 1) state.kitchen = 2;
    if (state.n % 7 === 0) odd.push(...moonlight());
    state.n++;
    host.nightfall();
    state.got = [];
    state.day = { got: {}, crop: 0, coins: 0 };
    const morning = DECOR.dawn();
    state.energy = (late ? Math.round(ENERGY * 0.75) : ENERGY) + morning.e;
    host.world.hour = DAWN;
    tide();
    const left = [...host.oven.dawn(), ...host.raft.dawn(), ...host.hen.dawn(), ...odd, ...host.pip.dawn()];
    const port = host.landfall(); // under way when he fell asleep: the boat went on
    host.redraw();
    host.bed();
    host.pip.settle();
    host.cat.settle();
    host.bird.settle();
    host.hen.settle();
    host.save();
    host.sound('morning');
    const L = [...left, ...morning.L];
    if (port) L.push(['wood', `The boat found ${port} while you slept`]);
    if (state.kitchen === 2) L.push(['star', 'The kitchen is ready. Pull off the tarp!']);
    if (sum)
      L.push([
        'coin',
        `Penny sold ${sold.map(([k, n]) => `${n} ${ITEMS[k].n.toLowerCase()}`).join(', ')}: +${sum} coins`,
      ]);
    const n = everyBed().filter(ripe).length;
    if (n) L.push([everyBed().find(ripe).c, `${n} plant${n > 1 ? 's' : ''} ready to harvest`]);
    L.push(['wood', 'New things drifted in overnight']);
    open(
      `<h2>Day ${state.n}</h2>${late ? '<p>You dozed off where you stood. Someone tucked a blanket round you.</p>' : ''}<ul class="wait">${L.map(([k, s]) => `<li>${icon(k, 26)}${s}</li>`).join('')}</ul>`,
      null,
      'Good morning',
    );
  }
  function letter() {
    const { name, boat } = state.me || {};
    state.seen.letter = 1;
    host.save();
    open(
      `<h2>A letter on the helm</h2><p>“${name ? `Dear ${name}, the ${boat}` : 'She'} is yours now. The stove is cold, the lamps along the coast are dim, and I never did finish my logbook. There is a radish or two in the greenhouse that ought to be ripe. Start there. The rest of the sea can wait until you have eaten.”</p><p class="sig">Grandpa Wren</p>`,
      null,
      'Step aboard',
    );
  }

  /* ---------- what the rest of the game calls ---------- */
  function tick(dt) {
    if (!host.still()) host.world.hour += dt / HOUR / host.dayLength();
    if (host.world.hour >= LATE && !host.fading()) {
      host.world.hour = LATE;
      host.fade(() => dawn(true));
    }
    if (tarp > 0) tarp = Math.max(0, tarp - dt / 0.9);
    for (let i = drift.length; i--; ) {
      const o = drift[i];
      if (!o.st || !host.stillness()) o.t += dt;
      if (!o.st || o.t < 0) continue;
      if (!o.cast) {
        o.cast = 1;
        host.sound('cast');
      }
      if (o.t > 0.34 && o.t < 0.46) {
        o.x0 = o.x;
        o.y0 = o.y;
        if (!o.hit) {
          o.hit = 1;
          host.hit('snag', o.x, o.y, { loc: 0 });
        }
      }
      if (o.t >= 0.46) {
        const h = hand(),
          k = Math.min(1, (o.t - 0.46) / 0.62),
          e = k * k * (3 - 2 * k);
        o.x = o.x0 + (h.x - o.x0) * e;
        o.y = o.y0 + (h.y - o.y0) * e - Math.sin(k * Math.PI) * 60;
        if (k > 0.06 && !o.wet) {
          o.wet = 1;
          host.sound('splash');
          host.sound('reel');
          host.splash(o.x0, o.y0);
        }
      }
      if (o.t > 1.08) {
        if (o.k === 'bottle') host.bottle();
        else {
          gain(o.k, 1, h0().x, h0().y, 0);
          state.got.push(o.id);
        }
        drift.splice(i, 1);
        if (host.player.back) {
          host.player.back = false;
          host.player.st = 'helm';
        }
      }
    }
  }
  const h0 = () => ({ x: heroX(), y: host.player.y - 118 });
  const wanted = k =>
    (k === 'kelp' && state.pip.st === 2 && !has(k)) ||
    (state.kitchen === 0 && REPAIR[k] > has(k)) ||
    (k === 'wood' && state.kitchen === 3 && state.raft?.st === 0 && has(k) < 6) ||
    (state.kitchen === 3 &&
      !state.page &&
      ((k === 'mushroom' && has(k) < 2) || (k === 'kelp' && state.dishes.length < 2 && has(k) < 2)));
  const glint = (g, x, y, t) => {
    const a = 0.5 + 0.5 * Math.sin(t * 4 + x);
    g.globalAlpha = a;
    g.fillStyle = '#fff6b0';
    const r = 3 + 5 * a;
    g.fillRect(x - 1, y - r, 2, r * 2);
    g.fillRect(x - r, y - 1, r * 2, 2);
    g.globalAlpha = 1;
  };
  const pic = (g, k, x, y, z) =>
    g.drawImage(host.images.items, ICONS.indexOf(k) * 96, 0, 96, 96, x - z / 2, y - z / 2, z, z);
  const nodeUp = o => state.n > (state.picked[o.id] ?? -9) + 1;
  function drawLand(g, L, R, T) {
    if (STALL.x > L - 120 && STALL.x < R + 120)
      g.drawImage(
        state.page ? host.images.stall_open : host.images.stall_shut,
        STALL.x - 86,
        host.DECK - 164,
        172,
        168,
      );
    for (const o of NODES)
      if (o.x > L - 40 && o.x < R + 40 && nodeUp(o)) {
        pic(g, o.k, o.x, host.DECK - 15, 38);
        if (wanted(o.k)) glint(g, o.x + 13, host.DECK - 32, T);
      }
  }
  function drawSea(g, L, R, T) {
    for (const o of drift) {
      if (o.x < L - 60 || o.x > R + 60) continue;
      const b = o.st && o.t > 0.46 ? 0 : host.calm ? 0 : Math.sin(T * 1.7 + o.id) * 3;
      if (o.st && o.t >= 0) {
        const h = hand(),
          k = Math.min(1, o.t / 0.34),
          a = o.t < 0.34 ? { x: h.x + (o.x - h.x) * k, y: h.y + (o.y - h.y) * k - Math.sin(k * Math.PI) * 90 } : o;
        g.strokeStyle = '#5a3720';
        g.lineWidth = 3.5;
        g.beginPath();
        g.moveTo(h.x, h.y);
        g.quadraticCurveTo((h.x + a.x) / 2, (h.y + a.y) / 2 + (o.t < 0.34 ? -30 : 26), a.x, a.y);
        g.stroke();
        g.strokeStyle = '#ecd9a8';
        g.lineWidth = 1.8;
        g.stroke();
      } else {
        g.globalAlpha = 0.55;
        host.glint(g, 'white', o.x, o.y + 13, 74, 6);
        host.glint(g, 'white', o.x + 4, o.y + 18, 48, 5);
        g.globalAlpha = 1;
        g.imageSmoothingQuality = 'medium';
      }
      pic(g, o.k, o.x, o.y + b, 44);
      if (!o.st) {
        g.globalAlpha = 0.5;
        g.fillStyle = '#0a86b8';
        g.fillRect(o.x - 22, o.y + 11, 44, 11);
        g.globalAlpha = 1;
        if (wanted(o.k)) glint(g, o.x + 15, o.y - 16 + b, T);
      }
    }
  }
  function drawBeds(c, x, y, G, beds = state.beds, key = 'bed', step = 19) {
    // x, y: top left of the trough
    c.save();
    c.translate(x, y);
    c.scale(G, G);
    beds.forEach((b, i) => {
      const q = 15 + i * step;
      c.fillStyle = b && b.w ? '#2c1c26' : '#8b6448';
      c.beginPath();
      c.ellipse(q, 3.6, 7.6, 1.7, 0, 0, 7);
      c.fill();
      if (!b || b.g != null) return; // a giant is drawn by js/raft.js
      const s = ripe(b) ? 3 : b.p || b.d >= CROPS[b.c] - 1 ? 2 : b.d > 0 ? 1 : 0;
      host.sway(c, key + i, q, 3, () =>
        c.drawImage(host.images.plants, s * 72, Object.keys(CROPS).indexOf(b.c) * 132, 72, 132, q - 12, -39.5, 24, 44),
      );
      if (b.m) {
        c.globalAlpha = 0.5;
        host.glint(c, 'white', q, -14, 27, 34); // soft, and the graphics card knows it
        c.globalAlpha = 1;
        for (const [dx, dy] of [[-6, -20], [7, -13], [-1, -28]]) glint(c, q + dx, dy, 2 + dx); // prettier-ignore
      }
    });
    c.restore();
  }
  function drawKitchen(c, x, y, a) {
    // the tarp, and its fall
    if (state.kitchen === 1 || state.kitchen === 2) {
      c.globalAlpha = a;
      c.drawImage(host.images.tarp, x, y - 158, 274, 158);
      c.globalAlpha = 1;
    } else if (tarp > 0) {
      const k = 1 - tarp,
        h = 158 * (1 - k * 0.8);
      c.globalAlpha = Math.min(1, tarp * 2.2);
      c.drawImage(host.images.tarp, 0, 60, 825, 414, x + 6 * k, y - h + 20 * k, 274, h - 20 * k);
      c.globalAlpha = 1;
    }
  }
  function unveil(r) {
    state.kitchen = 3;
    tarp = 1;
    host.redraw();
    host.save();
    host.hit('tarp', 0, 0);
    host.dustRow(host.roomX(r), host.roomY(r), 275);
    host.toast('The kitchen works again. Go in and cook something!', 4.5);
  }
  const door = r => {
    // what the kitchen door does before it is a door
    if (r.t !== 'kitchen') return null;
    if (state.kitchen === 1)
      return { s: 'Tobi is at work', f: () => host.toast('Tobi is still hammering. It will be ready in the morning.') };
    if (state.kitchen === 2) return { s: 'Pull off the tarp', act: 'haul', f: () => unveil(r) };
    return null;
  };
  function salma() {
    state.seen.salma = 1;
    host.hello('salma');
    const f = state.folk.salma,
      first = !f.met;
    f.met ||= state.n;
    if (!first && host.story.speaks({ id: 'salma', x: STALL.x })) return;
    market('salma');
  }
  const people = {
    marisol: at => market('marisol', { at }),
    tobi,
    salma,
    trade: (who, alone) => market(who, { alone }),
  };
  const landOption = x => {
    if (state.page && Math.abs(x - STALL.x) < 60)
      return {
        s: stallOpen() ? 'Salma’s night stall' : 'Opens at 17:00',
        f: () => (stallOpen() ? salma() : host.toast('Salma’s stall is open from 17:00 to 22:00.')),
      };
    if (!state.page && Math.abs(x - STALL.x) < 60)
      return { s: 'A boarded-up stall', f: () => host.toast('Boarded up for years. The sign says Salma’s.') };
    const o = NODES.find(o => nodeUp(o) && Math.abs(o.x - x) < 26);
    return (
      o && {
        s: `Gather the ${ITEMS[o.k].n.toLowerCase()}`,
        act: 'pluck',
        pre: () => !crammed(o.k) && !tired(COST.pick),
        f: () => {
          if (!nodeUp(o)) return;
          spend(COST.pick);
          state.picked[o.id] = state.n;
          host.hit(['clam', 'glass'].includes(o.k) ? 'dig' : 'pick', o.x, host.DECK - 6, { loc: 0 });
          gain(o.k, 1, o.x, host.DECK - 26, 0);
          host.save();
        },
      }
    );
  };
  const landTarget = (x, y) =>
    y > host.DECK - 170 && Math.abs(x - STALL.x) < 80
      ? STALL.x
      : NODES.find(o => nodeUp(o) && Math.abs(o.x - x) < 26 && y > host.DECK - 60)?.x;
  const doing = F => ({
    s: { pull: 'Harvest', water: 'Water the plants', sow: 'Plant seeds', '': 'All watered' }[first(F.beds)],
    f: () => work(F),
  });
  const use = {
    cook: r => ({ s: state.kitchen < 3 ? 'The broken stove' : 'Cook', f: () => cook(r) }),
    sleep: () => ({ s: 'Go to bed', f: evening }),
    bag: () => ({ s: 'Open your bag', f: bag }),
    grow: r => doing(rowOf(r)),
  };
  function load(d) {
    if (d && d.life && d.life.v === 1) {
      const b = fresh();
      if (!d.life.raft) delete b.raft; // a voyage from before the raft finds it tomorrow
      state = Object.assign(b, d.life);
      if (!d.life.had) for (const k of [...Object.keys(state.inv), ...state.dishes]) state.had[k] = 1; // a voyage from before the board
    } else if (d) {
      if (d.veg) give('radish', d.veg);
      if (d.soup) give('soup', d.soup);
      state.seen.letter = 0;
      return false;
    }
    return true;
  }
  return {
    init(x) {
      host = x;
    },
    load,
    begin() {
      tide();
      host.raft.fresh();
      host.pip.settle();
      host.cat.settle();
      host.bird.settle();
      host.hen.settle();
      host.story.fresh();
      host.opening.put();
      if (!state.seen.letter) state.me?.first ? letter() : host.opening.begin(letter);
    },
    pack: () => state,
    tick,
    drawLand,
    drawSea,
    drawBeds,
    drawKitchen,
    door,
    people,
    landOption,
    landTarget,
    use,
    work,
    reap,
    doing,
    ripe,
    hook,
    near,
    /* something adrift that the goal asks for, near enough to see */
    favour,
    /* something of its own that drifts by, not from the tide */
    adrift: (k, x) => drift.push({ id: 'x' + k, x, y: 738, k, st: 0, t: 0 }),
    crammed,
    tired,
    spend,
    wantedNear: far => drift.find(o => !o.st && wanted(o.k) && Math.abs(o.x - heroX()) < far),
    glint,
    snack,
    eatSnack,
    driftAt,
    bag,
    crate,
    journal,
    goal,
    sides,
    breakChain,
    inChain: id => id === chain,
    ITEMS,
    ICONS,
    pic,
    give,
    take,
    has,
    shown,
    gain,
    icon,
    panel,
    shelf,
    about,
    tabs,
    tab,
    finds,
    btn,
    parts,
    all,
    open,
    reset() {
      state = fresh();
      tide();
    },
    waiting,
    trios,
    GIANT,
    today,
    dawn,
    sowing,
    chosen: name => chosen[name],
    choose: (name, k) => (chosen[name] = k),
    packets: () => Object.keys(ITEMS).filter(k => ITEMS[k].seed && ITEMS[k].buy),
    get state() {
      return state;
    },
    get drift() {
      return drift;
    },
    /* the tarp is coming down */
    get falling() {
      return tarp > 0;
    },
    ENERGY,
    CROPS,
    YIELD,
    AGAIN,
    FRESH,
    worthOf,
    CRATE,
    STALL,
    stallOpen,
    NODES,
    get REACH() {
      return reach();
    },
  };
})();
