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
    mushroom: { n: 'Mushroom', sell: 18, eat: 6 },
    clam: { n: 'Clam', sell: 20 },
    radish: { n: 'Bubble radish', sell: 32, eat: 8 },
    lettuce: { n: 'Kelp lettuce', sell: 55, eat: 10 },
    potato: { n: 'Tide potato', sell: 68 },
    s_radish: { n: 'Bubble radish seeds', buy: 15, seed: 'radish' },
    s_lettuce: { n: 'Kelp lettuce seeds', buy: 30, seed: 'lettuce' },
    s_potato: { n: 'Tide potato seeds', buy: 40, seed: 'potato' },
    broth: { n: 'Kelp broth', sell: 24, eat: 22, dish: 1 },
    soup: { n: 'Radish soup', sell: 92, eat: 34, dish: 1 },
    stew: { n: 'Mushroom stew', sell: 96, eat: 40, dish: 1 },
    salad: { n: 'Harbor salad', sell: 120, eat: 38, dish: 1 },
    chowder: { n: 'Clam chowder', sell: 140, eat: 48, dish: 1 },
  };
  const ICONS =
    'wood kelp scrap glass mushroom clam radish lettuce potato s_radish s_lettuce s_potato broth soup stew salad chowder coin star'.split(
      ' ',
    );
  const CROPS = { radish: 4, lettuce: 5, potato: 6 }; // watered nights until ripe
  const DISHES = {
    broth: { kelp: 2 },
    soup: { radish: 2, kelp: 1 },
    stew: { mushroom: 2, radish: 1 },
    salad: { lettuce: 1, radish: 1 },
    chowder: { clam: 2, potato: 1 },
  };
  const REPAIR = { coins: 40, wood: 4, scrap: 2 };
  const COST = { hook: 3, pick: 3, water: 1, sow: 1 };
  const ENERGY = 60,
    DAWN = 6,
    LATE = 26,
    HOUR = 36,
    FAVOURITE = 'stew',
    STALL = { x: 1840, from: 17 };
  const NODES = [
    // things that grow back on the islands
    ...[-15180, -14960, -14620, -14520].map(x => [x, 'mushroom']),
    ...[15600, 15800, 16010, 16230].map(x => [x, 'clam']),
    [-7600, 'wood'],
    [-7370, 'mushroom'],
    [-7150, 'wood'],
    [7480, 'glass'],
    [7660, 'clam'],
    [7830, 'scrap'],
  ].map(([x, k], id) => ({ id, x, k }));
  const CRATE = 380; // ship-local x of the shipping crate

  /* ---------- state: everything here is saved ---------- */
  const fresh = () => ({
    v: 1,
    n: 1,
    coins: 60,
    energy: ENERGY,
    inv: { s_radish: 3 },
    beds: [bed('radish', 4), bed('radish', 3), bed('radish', 3), null, null, null],
    crate: {},
    kitchen: 0,
    got: [],
    picked: {},
    dishes: [],
    gift: false,
    page: false,
    seen: {},
    day: { got: {}, crop: 0, coins: 0 },
  });
  const bed = (c, d = 0) => ({ c, d, w: false });
  let state = fresh(),
    host = null,
    drift = [],
    pops = [],
    tarp = 0,
    chain = 0;
  const has = k => (k === 'coins' ? state.coins : state.inv[k] || 0);
  const give = (k, n = 1) => {
    state.inv[k] = has(k) + n;
  };
  const take = (k, n = 1) => {
    if (k === 'coins') return void (state.coins -= n);
    state.inv[k] -= n;
    if (state.inv[k] <= 0) delete state.inv[k];
  };
  const all = need => Object.entries(need).every(([k, n]) => has(k) >= n);
  const ripe = b => b && b.d >= CROPS[b.c];
  const hour = () => host.world.hour;
  const stallOpen = () => state.page && hour() >= STALL.from;
  function tired(n) {
    if (state.energy >= n) return false;
    host.toast('Too tired for that. Eat something from your bag, or go to bed.');
    return true;
  }
  const spend = n => {
    state.energy = Math.max(0, state.energy - n);
  };
  function gain(k, n, x, y, loc) {
    give(k, n);
    state.day.got[k] = (state.day.got[k] || 0) + n;
    pops.push({ k, s: '+' + n, x, y, loc, t: 0 });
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
    if (o.st || tired(COST.hook)) return;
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
    o.t = 0;
    host.HERO.act('hook', () => {
      spend(COST.hook);
    });
  }
  const hand = () => ({ x: heroX() + host.player.dir * 20, y: host.player.y - 58 });

  /* ---------- the beds: one tap works the whole row ---------- */
  /* the trough stands wherever the player put it; its beds go along */
  const gap = i => (15 + i * 19) * DECOR.G,
    trough = r => DECOR.list(r).find(o => o.i === 'trough') || { x: 134 },
    wet = () => (DECOR.saves() ? 0 : COST.water),
    need = b => (!b ? 'sow' : ripe(b) ? 'pull' : b.w ? '' : 'water');
  const first = () => ['pull', 'water', 'sow'].find(k => state.beds.some(b => need(b) === k)) || '';
  const seeds = () => Object.keys(state.inv).filter(k => ITEMS[k].seed);
  function work(r, i, seed) {
    const p = host.player;
    let k = i == null ? first() : need(state.beds[i]) || first();
    if (k === 'sow' && !seed) {
      const L = seeds();
      if (!L.length) {
        const w = state.beds.some(b => need(b) === 'water');
        if (w) k = 'water';
        else return host.toast('No seeds left. Marisol sells them at the harbor.');
      } else if (L.length > 1) return seedPanel(r);
      else seed = L[0];
    }
    if (!k) return host.toast('Everything is watered. The plants grow overnight.');
    const L = state.beds.map((b, i) => i).filter(i => need(state.beds[i]) === k),
      Z = DECOR.zone(r),
      bedX = i => trough(r).x + gap(i),
      x0 = p.x - Z.x0;
    if (Math.abs(bedX(L[0]) - x0) > Math.abs(bedX(L.at(-1)) - x0)) L.reverse();
    const id = ++chain,
      side = L.length > 1 ? Math.sign(L[1] - L[0]) : bedX(L[0]) < x0 ? -1 : 1;
    const go = () => {
      const i = L.shift();
      if (i == null || id !== chain) return;
      if (k === 'sow' && !has(seed)) return;
      if (k !== 'pull' && tired(k === 'water' ? wet() : COST[k])) return;
      host.travel(
        {
          room: r,
          s: r.s,
          x: Z.x0 + Math.max(26, Math.min(414, bedX(i) - side * (k === 'water' ? 30 : 20))),
          f: () => {
            p.dir = side;
            host.HERO.act(
              k === 'water' ? 'pour' : 'pluck',
              () => {
                const wx = Z.x0 + bedX(i),
                  y = host.roomY(r) - 46;
                if (k === 'water') {
                  state.beds[i].w = true;
                  spend(wet());
                  state.seen.water = 1;
                  host.drops(wx, y - 8, 14);
                }
                if (k === 'sow') {
                  take(seed);
                  state.beds[i] = bed(ITEMS[seed].seed);
                  spend(COST.sow);
                  host.dust(wx, y + 4);
                }
                if (k === 'pull') {
                  gain(state.beds[i].c, 1, wx, y - 20, 1);
                  state.beds[i] = null;
                  state.day.crop++;
                  state.seen.harvest = 1;
                  host.dust(wx, y + 4);
                }
                host.save();
                go();
              },
              () => ({ x: Z.x0 + bedX(i) - p.x, u: 48 }),
            );
          },
        },
        true,
      );
    };
    go();
  }
  const breakChain = () => {
    chain++;
  };

  /* ---------- the panels ---------- */
  const icon = (k, z = 34) =>
    `<i class="ic" style="width:${z}px;height:${z}px;background-position:${-ICONS.indexOf(k) * z}px 0;background-size:${ICONS.length * z}px ${z}px"></i>`;
  const coins = n => `<b class="coin">${icon('coin', 20)}${n}</b>`;
  const row = (k, sub, btns) =>
    `<div class="row">${icon(k)}<div><b>${ITEMS[k].n}${has(k) ? ` <small>×${has(k)}</small>` : ''}</b><small>${sub}</small></div><span>${btns}</span></div>`;
  const btn = (a, s, off, go) =>
    `<button data-a="${a}"${off ? ' disabled' : ''}${go ? ' class="go"' : ''}>${s}</button>`;
  const parts = L =>
    Object.entries(L)
      .map(
        ([k, n]) =>
          `<span class="need${has(k) >= n ? ' ok' : ''}">${k === 'coins' ? icon('coin', 24) : icon(k, 24)}${Math.min(has(k), n)}/${n}</span>`,
      )
      .join('');
  const sellable = () => Object.keys(state.inv).filter(k => ITEMS[k].sell);
  const open = (html, f, close = 'Close') => host.openPanel(html, f, close);

  function bag() {
    const L = Object.keys(state.inv);
    open(
      `<h2>Bag</h2>${L.length ? L.map(k => row(k, ITEMS[k].eat ? `Restores ${ITEMS[k].eat} energy` : ITEMS[k].seed ? `Ripe after ${CROPS[ITEMS[k].seed]} watered nights` : `Sells for ${ITEMS[k].sell}`, ITEMS[k].eat ? btn('eat ' + k, 'Eat', state.energy >= ENERGY) : '')).join('') : '<p>Nothing in it yet.</p>'}`,
      a => {
        const k = a.split(' ')[1];
        take(k);
        state.energy = Math.min(ENERGY, state.energy + ITEMS[k].eat);
        host.save();
        bag();
      },
    );
  }
  function seedPanel(r) {
    open(
      `<h2>What to plant?</h2>${seeds()
        .map(k =>
          row(
            k,
            `Ripe after ${CROPS[ITEMS[k].seed]} watered nights · sells for ${ITEMS[ITEMS[k].seed].sell}`,
            btn('sow ' + k, 'Plant', false, true),
          ),
        )
        .join('')}`,
      a => {
        host.closeModal();
        work(
          r,
          state.beds.findIndex(b => !b),
          a.split(' ')[1],
        );
      },
    );
  }
  function market(who) {
    const up = who === 'salma' ? 1.25 : 1,
      L = sellable().filter(k => who !== 'salma' || ITEMS[k].dish),
      price = k => Math.round(ITEMS[k].sell * up);
    const say =
      who === 'salma'
        ? 'Sit, sit. Nobody sails home hungry while my lamps are lit.'
        : state.gift
          ? 'I still think about that stew. Bring me anything you grow.'
          : state.kitchen === 3
            ? 'You fixed the kitchen! Mushroom stew is my favourite, just so you know. They grow on Fernwick.'
            : 'Good to see lights on that boat again. What have you got for me?';
    const gift = who === 'marisol' && state.kitchen === 3 && !state.gift && has(FAVOURITE);
    open(
      `<h2>${who === 'salma' ? 'Salma’s night stall' : 'Marisol’s'} ${coins(state.coins)}</h2><p>“${say}”</p>${gift ? `<p>${btn('gift', 'Give her the Mushroom stew', false, true)}</p>` : ''}
      ${who === 'salma' ? `<h3>Supper</h3><div class="row">${icon('chowder')}<div><b>A bowl of whatever is hot</b><small>Restores 30 energy</small></div><span>${btn('supper', `Eat · 35`, state.coins < 35 || state.energy >= ENERGY)}</span></div>` : ''}
      <h3>Sell${who === 'salma' ? ' · dishes, a quarter more than by day' : ''}</h3>${L.length ? L.map(k => row(k, `${price(k)} each`, btn('sell ' + k, 'Sell') + (has(k) > 1 ? btn('sellall ' + k, 'All') : ''))).join('') : '<p>Nothing to sell right now.</p>'}
      ${
        who === 'marisol'
          ? `<h3>Seeds for spring</h3>${Object.keys(ITEMS)
              .filter(k => ITEMS[k].seed)
              .map(k =>
                row(
                  k,
                  `${CROPS[ITEMS[k].seed]} nights · sells for ${ITEMS[ITEMS[k].seed].sell}`,
                  btn('buy ' + k, `Buy · ${ITEMS[k].buy}`, state.coins < ITEMS[k].buy),
                ),
              )
              .join('')}`
          : ''
      }`,
      a => {
        const [v, k] = a.split(' ');
        if (v === 'gift') return feast();
        if (v === 'supper') {
          state.coins -= 35;
          state.energy = Math.min(ENERGY, state.energy + 30);
        }
        if (v === 'buy') {
          state.coins -= ITEMS[k].buy;
          give(k);
        }
        if (v === 'sell' || v === 'sellall') {
          const n = v === 'sell' ? 1 : has(k),
            c = price(k) * n;
          take(k, n);
          state.coins += c;
          state.day.coins += c;
        }
        host.save();
        market(who);
      },
    );
  }
  const missing = () =>
    Object.entries(REPAIR)
      .filter(([k, n]) => k !== 'coins' && has(k) < n)
      .reduce((s, [k, n]) => s + (n - has(k)) * ITEMS[k].buy, 0);
  function tobi() {
    if (state.kitchen === 0) {
      const m = missing(),
        ok = all(REPAIR);
      return open(
        `<h2>Tobi, boat builder</h2><p>“That stove fed half this harbor once. Bring me the parts and I can have it going by morning.”</p><div class="job"><b>Repair the kitchen</b><small>One night. After that you can cook.</small><div>${parts(REPAIR)}</div></div>
        <p>${btn('go', 'Start the work', !ok, true)} ${m ? btn('fill', `Buy what’s missing · ${m}`, state.coins < m + REPAIR.coins) : ''}</p>`,
        a => {
          if (a === 'fill') {
            state.coins -= m;
            for (const k of ['wood', 'scrap']) if (has(k) < REPAIR[k]) give(k, REPAIR[k] - has(k));
            host.save();
            return tobi();
          }
          for (const [k, n] of Object.entries(REPAIR)) take(k, n);
          state.kitchen = 1;
          host.redraw();
          host.save();
          host.closeModal();
          host.toast('Tobi carries his tools aboard. The kitchen will be ready in the morning.', 4.5);
        },
      );
    }
    open(
      `<h2>Tobi, boat builder</h2><p>“${state.kitchen === 1 ? 'Working through the night. No peeking under the tarp.' : state.kitchen === 2 ? 'All done. Go on, pull the tarp off yourself. That part is yours.' : 'She is starting to look like herself again. Your grandfather would tell me I used too many nails.'}”</p>`,
    );
  }
  function cook(r) {
    if (state.kitchen < 3)
      return open(
        `<h2>The broken stove</h2><p>Cold, cracked and full of cobwebs. Tobi, the boat builder at the harbor, can fix it.</p><div class="job"><b>He will need</b><div>${parts(REPAIR)}</div></div>`,
      );
    const know = Object.entries(DISHES).sort((a, b) => all(b[1]) - all(a[1]));
    open(
      `<h2>Cook</h2>${know.map(([k, need]) => `<div class="row">${icon(k)}<div><b>${ITEMS[k].n}${state.dishes.includes(k) ? '' : ' <small class="new">new</small>'}</b><small>${ITEMS[k].eat} energy · sells for ${ITEMS[k].sell}</small><div>${parts(need)}</div></div><span>${btn('cook ' + k, 'Cook', !all(need), true)}</span></div>`).join('')}`,
      a => {
        const k = a.split(' ')[1];
        host.closeModal();
        host.player.dir = 1;
        host.HERO.act('stir', () => {
          if (!all(DISHES[k])) return;
          for (const [i, n] of Object.entries(DISHES[k])) take(i, n);
          gain(k, 1, host.player.x, host.player.y - 120, 1);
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
      },
    );
  }
  function crate() {
    const L = sellable(),
      C = Object.keys(state.crate),
      sum = C.reduce((s, k) => s + ITEMS[k].sell * state.crate[k], 0);
    open(
      `<h2>Shipping crate</h2><p>${C.length ? `Penny collects this at dawn: ${C.map(k => `${state.crate[k]} ${ITEMS[k].n.toLowerCase()}`).join(', ')}. That makes ${sum} coins. ${btn('back', 'Take it back')}` : 'Put things in here and Penny sells them for you at dawn.'}</p>${L.map(k => row(k, `${ITEMS[k].sell} each`, btn('put ' + k, 'Put in') + (has(k) > 1 ? btn('putall ' + k, 'All') : ''))).join('')}`,
      a => {
        const [v, k] = a.split(' ');
        if (v === 'back') {
          for (const i of C) give(i, state.crate[i]);
          state.crate = {};
        } else {
          const n = v === 'put' ? 1 : has(k);
          take(k, n);
          state.crate[k] = (state.crate[k] || 0) + n;
        }
        host.save();
        crate();
      },
    );
  }

  /* ---------- Wren's logbook: the first page ---------- */
  const PAGE = () => [
    [`Cook two different dishes`, Math.min(2, state.dishes.length), 2],
    [`Bring Marisol her favourite dish`, state.gift ? 1 : 0, 1],
  ];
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
      n = k => state.beds.filter(b => need(b) === k).length,
      pl = (c, s) => `${c} ${s}${c > 1 ? 's' : ''}`;
    if (state.kitchen === 2) L.push('Pull the tarp off the kitchen');
    if (n('pull')) L.push(`${pl(n('pull'), 'plant')} ready to harvest`);
    if (n('water')) L.push(`${pl(n('water'), 'plant')} to water`);
    if (n('sow') && seeds().length) L.push(`${pl(n('sow'), 'empty bed')} to plant`);
    if (stallOpen()) L.push('Salma’s stall is open');
    L.push('Something new is drifting by on the tide');
    return L.slice(0, 3);
  }
  function journal() {
    const li = (s, done) => `<li class="${done ? 'ok' : ''}">${s}</li>`;
    open(
      `<h2>Journal</h2><h3>Today</h3><ul>${today()
        .map(s => li(s))
        .join(
          '',
        )}</ul><h3>${icon('star', 22)} This week · The Galley</h3><ul>${li(`Repair the kitchen${state.kitchen ? '' : ` <span>${parts(REPAIR)}</span>`}`, state.kitchen === 3)}${PAGE()
        .map(q => li(`${q[0]} · ${q[1]}/${q[2]}`, q[1] >= q[2]))
        .join(
          '',
        )}</ul><h3>This season · The Breakwater beacon</h3><p>${state.page ? '1' : '0'} of 3 pages of Grandpa Wren’s logbook. ${state.page ? 'The next pages are still being written.' : 'Every finished page brings something at the harbor back to life.'}</p>`,
    );
  }
  /* the one star on the screen: always something that can be done now */
  function goal() {
    const kit = host.ship.rooms.some(r => r.t === 'kitchen');
    if (!kit) return 'Put the kitchen back with Arrange';
    if (!state.seen.harvest && state.beds.some(ripe)) return 'Harvest the ripe radish in the greenhouse';
    if (!state.seen.water) return 'Water the plants in the greenhouse';
    if (state.kitchen === 0)
      return all(REPAIR)
        ? 'You have it all. See Tobi, east of the boat'
        : `Kitchen · driftwood ${Math.min(4, has('wood'))}/4 · scrap ${Math.min(2, has('scrap'))}/2 · coins ${Math.min(40, state.coins)}/40`;
    if (state.kitchen === 1) return 'The kitchen is ready tomorrow. Sleep when you like';
    if (state.kitchen === 2) return 'Pull the tarp off the kitchen';
    if (!state.page)
      return state.dishes.length < 2
        ? `The Galley · new dishes ${state.dishes.length}/2`
        : has(FAVOURITE)
          ? 'Bring Marisol the Mushroom stew'
          : `Mushroom stew for Marisol · mushrooms ${Math.min(2, has('mushroom'))}/2 · radish ${Math.min(1, has('radish'))}/1`;
    if (!state.seen.salma)
      return hour() >= STALL.from ? 'Visit Salma’s stall, far east on the quay' : 'Salma’s stall opens at 17:00';
    return 'Breakwater beacon · page 1 of 3 done';
  }

  /* ---------- evening and morning ---------- */
  function waiting() {
    // what tomorrow holds; the pull to play one more day
    const L = [],
      c = {},
      soon = {};
    if (state.kitchen === 1) L.push(['star', 'Tobi finishes the kitchen']);
    for (const b of state.beds)
      if (b && !ripe(b)) {
        const left = CROPS[b.c] - b.d;
        if (b.w && left === 1) c[b.c] = (c[b.c] || 0) + 1;
        else soon[b.c] = Math.min(soon[b.c] || 99, left);
      }
    for (const k in c) L.push([k, `${c[k]} ${ITEMS[k].n.toLowerCase()} will be ripe`]);
    const sum = Object.entries(state.crate).reduce((s, [k, n]) => s + ITEMS[k].sell * n, 0);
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
  function evening() {
    const g = Object.entries(state.day.got),
      dry = state.beds.filter(b => need(b) === 'water').length;
    open(
      `<h2>End of day ${state.n}</h2><h3>Today</h3><p class="got">${g.length ? g.map(([k, n]) => `<span class="need ok">${icon(k, 26)}${n}</span>`).join('') : 'A quiet day.'}${state.day.coins ? `<span class="need ok">${icon('coin', 26)}+${state.day.coins}</span>` : ''}</p><h3>Waiting for tomorrow</h3><ul class="wait">${waiting()
        .map(([k, s]) => `<li>${icon(k, 26)}${s}</li>`)
        .join(
          '',
        )}</ul>${dry ? `<p class="hint">${dry} plant${dry > 1 ? 's are' : ' is'} still dry. ${dry > 1 ? 'They wait' : 'It waits'} a day, nothing is lost.</p>` : ''}<p>${btn('sleep', 'Sleep', false, true)}</p>`,
      () => {
        host.closeModal();
        host.fade(() => dawn(false));
      },
      'Not yet',
    );
  }
  function dawn(late) {
    const sold = Object.entries(state.crate),
      sum = sold.reduce((s, [k, n]) => s + ITEMS[k].sell * n, 0);
    state.coins += sum;
    state.crate = {};
    for (const b of state.beds)
      if (b && b.w) {
        b.d = Math.min(CROPS[b.c], b.d + 1);
        b.w = false;
      }
    if (state.kitchen === 1) state.kitchen = 2;
    state.n++;
    state.got = [];
    state.day = { got: {}, crop: 0, coins: 0 };
    const morning = DECOR.dawn();
    state.energy = (late ? Math.round(ENERGY * 0.75) : ENERGY) + morning.e;
    host.world.hour = DAWN;
    tide();
    host.redraw();
    host.bed();
    host.save();
    const L = [...morning.L];
    if (state.kitchen === 2) L.push(['star', 'The kitchen is ready. Pull off the tarp!']);
    if (sum)
      L.push([
        'coin',
        `Penny sold ${sold.map(([k, n]) => `${n} ${ITEMS[k].n.toLowerCase()}`).join(', ')}: +${sum} coins`,
      ]);
    const n = state.beds.filter(ripe).length;
    if (n) L.push([state.beds.find(ripe).c, `${n} plant${n > 1 ? 's' : ''} ready to harvest`]);
    L.push(['wood', 'New things drifted in overnight']);
    open(
      `<h2>Day ${state.n}</h2>${late ? '<p>You dozed off where you stood. Someone tucked a blanket round you.</p>' : ''}<ul class="wait">${L.map(([k, s]) => `<li>${icon(k, 26)}${s}</li>`).join('')}</ul>`,
      null,
      'Good morning',
    );
  }
  function letter() {
    state.seen.letter = 1;
    host.save();
    open(
      '<h2>A letter on the helm</h2><p>“She is yours now. The stove is cold, the lamps along the coast are dim, and I never did finish my logbook. There is a radish or two in the greenhouse that ought to be ripe. Start there. The rest of the sea can wait until you have eaten.”</p><p class="sig">Grandpa Wren</p>',
      null,
      'Step aboard',
    );
  }

  /* ---------- what the rest of the game calls ---------- */
  function tick(dt) {
    host.world.hour += dt / HOUR;
    if (host.world.hour >= LATE && !host.fading()) {
      host.world.hour = LATE;
      host.fade(() => dawn(true));
    }
    for (let i = pops.length; i--; ) if ((pops[i].t += dt) > 1.5) pops.splice(i, 1);
    if (tarp > 0) tarp = Math.max(0, tarp - dt / 0.9);
    for (let i = drift.length; i--; ) {
      const o = drift[i];
      o.t += dt;
      if (!o.st) continue;
      if (o.t > 0.34 && o.t < 0.46) {
        o.x0 = o.x;
        o.y0 = o.y;
      }
      if (o.t >= 0.46) {
        const h = hand(),
          k = Math.min(1, (o.t - 0.46) / 0.62),
          e = k * k * (3 - 2 * k);
        o.x = o.x0 + (h.x - o.x0) * e;
        o.y = o.y0 + (h.y - o.y0) * e - Math.sin(k * Math.PI) * 60;
        if (k > 0.06 && !o.wet) {
          o.wet = 1;
          host.splash(o.x0, o.y0);
        }
      }
      if (o.t > 1.08) {
        gain(o.k, 1, h0().x, h0().y, 0);
        state.got.push(o.id);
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
    (state.kitchen === 0 && REPAIR[k] > has(k)) ||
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
      if (o.st) {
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
        g.fillStyle = '#e9fbff';
        g.fillRect(o.x - 24, o.y + 12, 48, 2);
        g.fillRect(o.x - 16, o.y + 17, 32, 2);
        g.globalAlpha = 1;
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
  function drawTop(g, bx, by) {
    for (const o of pops) {
      const k = o.t / 1.5,
        e = 1 - (1 - k) ** 3,
        x = o.x + (o.loc ? bx : 0),
        y = o.y + (o.loc ? by : 0) - 34 * e;
      g.globalAlpha = Math.min(1, (1 - k) * 3);
      pic(g, o.k, x - 12, y, 34);
      g.font = '700 17px Bitter, Georgia, serif';
      g.textBaseline = 'middle';
      g.textAlign = 'left';
      g.lineWidth = 4;
      g.strokeStyle = '#3a2415';
      g.strokeText(o.s, x + 5, y);
      g.fillStyle = '#fff6cf';
      g.fillText(o.s, x + 5, y);
      g.globalAlpha = 1;
    }
  }
  function drawBeds(c, x, y, G) {
    // x, y: top left of the trough
    c.save();
    c.translate(x, y);
    c.scale(G, G);
    state.beds.forEach((b, i) => {
      const q = 15 + i * 19;
      c.fillStyle = b && b.w ? '#2c1c26' : '#8b6448';
      c.beginPath();
      c.ellipse(q, 3.6, 7.6, 1.7, 0, 0, 7);
      c.fill();
      if (!b) return;
      const s = ripe(b) ? 3 : b.d >= CROPS[b.c] - 1 ? 2 : b.d > 0 ? 1 : 0;
      c.drawImage(host.images.plants, s * 72, Object.keys(CROPS).indexOf(b.c) * 132, 72, 132, q - 12, -39.5, 24, 44);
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
    host.dustRow(host.roomX(r), host.roomY(r), 275);
    host.toast('The kitchen works again. Go in and cook something!', 4.5);
  }
  const door = r => {
    // what the kitchen door does before it is a door
    if (r.t !== 'kitchen') return null;
    if (state.kitchen === 1)
      return { s: 'Tobi is at work', f: () => host.toast('Tobi is still hammering. It will be ready in the morning.') };
    if (state.kitchen === 2) return { s: 'Pull off the tarp', act: 'hook', f: () => unveil(r) };
    return null;
  };
  const people = { marisol: () => market('marisol'), tobi };
  const landOption = x => {
    if (state.page && Math.abs(x - STALL.x) < 60)
      return {
        s: stallOpen() ? 'Salma’s night stall' : 'Opens at 17:00',
        f: () => {
          if (!stallOpen()) return host.toast('Salma sets up her stall at 17:00.');
          state.seen.salma = 1;
          market('salma');
        },
      };
    if (!state.page && Math.abs(x - STALL.x) < 60)
      return { s: 'A boarded-up stall', f: () => host.toast('Boarded up for years. The sign says Salma’s.') };
    const o = NODES.find(o => nodeUp(o) && Math.abs(o.x - x) < 26);
    return (
      o && {
        s: `Gather the ${ITEMS[o.k].n.toLowerCase()}`,
        act: 'pluck',
        pre: () => !tired(COST.pick),
        f: () => {
          if (!nodeUp(o)) return;
          spend(COST.pick);
          state.picked[o.id] = state.n;
          gain(o.k, 1, o.x, host.DECK - 70, 0);
          host.save();
        },
      }
    );
  };
  const landTarget = (x, y) =>
    y > host.DECK - 170 && Math.abs(x - STALL.x) < 80
      ? STALL.x
      : NODES.find(o => nodeUp(o) && Math.abs(o.x - x) < 26 && y > host.DECK - 60)?.x;
  const use = {
    cook: r => ({ s: state.kitchen < 3 ? 'The broken stove' : 'Cook', f: () => cook(r) }),
    sleep: () => ({ s: 'Go to bed', f: evening }),
    bag: () => ({ s: 'Open your bag', f: bag }),
    grow: r => ({
      s: { pull: 'Harvest', water: 'Water the plants', sow: 'Plant seeds', '': 'All watered' }[first()],
      f: () => work(r),
    }),
  };
  function load(d) {
    if (d && d.life && d.life.v === 1) {
      const b = fresh();
      state = Object.assign(b, d.life);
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
      if (!state.seen.letter) letter();
    },
    pack: () => state,
    tick,
    drawLand,
    drawSea,
    drawTop,
    drawBeds,
    drawKitchen,
    door,
    people,
    landOption,
    landTarget,
    use,
    work,
    hook,
    near,
    driftAt,
    bag,
    crate,
    journal,
    goal,
    breakChain,
    ITEMS,
    pic,
    give,
    take,
    has,
    gain,
    row,
    btn,
    parts,
    all,
    open,
    reset() {
      state = fresh();
      tide();
    },
    waiting,
    today,
    get state() {
      return state;
    },
    get drift() {
      return drift;
    },
    ENERGY,
    CRATE,
    STALL,
    stallOpen,
    NODES,
    get REACH() {
      return reach();
    },
  };
})();
