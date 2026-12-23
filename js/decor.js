/* Things in the rooms and on the deck: where they stand, how they are placed, and what each one does.
   The rule of this file: nothing is only decoration. Every row in THINGS has something to do when you touch it.
   A thing is { i, x, y, ... }: x = left edge inside its room (or ship-local x on the deck), y = height of its foot above the floor line. */
'use strict';
const DECOR = (() => {
  const { k: K, G, at: ART } = DECOR_ART;
  const FRONT = -4; // small things stand nearer to us, in front of the furniture
  /* t: floor, front, rug, wall, ceil, top (stands on a surface or the floor). do: what a touch does. top: things can stand on it */
  const T = (n, t, act, o) => ({ n, t, do: act, ...o });
  const THINGS = {
    stove: T('Stove', 'floor', 'cook', { keep: 1 }),
    oven: T('Bread oven', 'floor', 'bake', { keep: 1 }), // the kitchen, level 2: js/oven.js
    hood: T('Stove hood', 'wall', 'light', { glow: [38, 34, 60] }),
    pans: T('Copper pans', 'wall', 'cook'),
    counter: T('Counter', 'floor', 'put', { top: 1 }),
    winK: T('Kitchen window', 'wall', 'window'),
    winB: T('Curtained window', 'wall', 'window'),
    window: T('Window', 'wall', 'window'),
    jars: T('Spice shelf', 'wall', 'spice'),
    jarshelf: T('Jar shelf', 'wall', 'spice'),
    rack: T('Pantry rack', 'floor', 'spice'),
    crock: T('Spoon crock', 'top', 'spice'),
    bread: T('Fresh bread', 'top', 'snack', { eat: 6 }),
    fruit: T('Fruit bowl', 'top', 'snack', { eat: 8 }),
    kettle: T('Kettle', 'top', 'snack', { eat: 5, say: 'Have a cup of tea' }),
    herbs: T('Drying herbs', 'wall', 'spice'),
    table: T('Table', 'floor', 'put', { top: 1, meal: 1 }),
    chair: T('Chair', 'floor', 'sit', { seat: 24 }),
    stool: T('Stool', 'floor', 'sit', { seat: 24 }),
    armchair: T('Armchair', 'floor', 'sit', { seat: 22 }),
    bench: T('Bench', 'floor', 'sit', { seat: 19 }),
    deckchair: T('Deck chair', 'floor', 'sit', { seat: 19 }),
    bookcase: T('Bookcase', 'floor', 'read', { top: 1 }),
    books: T('Pile of books', 'top', 'read'),
    openbook: T('Wren’s logbook', 'top', 'journal'),
    map: T('Sea map', 'wall', 'map', { keep: 1 }),
    pegs: T('Clothes pegs', 'wall', 'dress', { keep: 1 }),
    lostshelf: T('Shelf for lost things', 'wall', 'lost'),
    photoframe: T('Frame for a photograph', 'wall', 'photo'),
    rosette: T('Ribbon of the longest fish', 'wall', 'ribbon'),
    cutlamp: T('Lamp with cut-out pictures', 'top', 'light', { off: 1, glow: [17, 21, 104] }),
    globe: T('Globe', 'top', 'map'),
    desk: T('Desk', 'floor', 'journal', { top: 1 }),
    bed: T('Bed', 'floor', 'sleep', { keep: 1 }),
    nightstand: T('Nightstand', 'floor', 'drawer', { top: 1 }),
    painting: T('Painting', 'wall', 'memory'),
    clock: T('Clock', 'wall', 'wait'),
    rugR: T('Round rug', 'rug', 'rug'),
    rugT: T('Teal rug', 'rug', 'rug'),
    hanglamp: T('Hanging lamp', 'ceil', 'light', { off: 1, glow: [11.5, 31, 120] }),
    floorlamp: T('Floor lamp', 'floor', 'light', { off: 1, glow: [18, 18, 110] }),
    tablelamp: T('Table lamp', 'top', 'light', { off: 1, glow: [14, 11, 74] }),
    candle: T('Candle', 'top', 'light', { off: 1, glow: [6.5, 4, 62] }),
    lantern: T('Lantern post', 'floor', 'light', { off: 1, glow: [15, 15, 92] }),
    lampstring: T('String of lamps', 'string', 'light', { off: 1 }), // from one lantern post to the next
    workbench: T('Workbench', 'floor', 'craft', { top: 1, keep: 1 }),
    toolboard: T('Tool board', 'wall', 'craft'),
    toolbox: T('Toolbox', 'top', 'craft'),
    blueprint: T('Blueprint', 'top', 'arrange'),
    bigcrate: T('Storage crate', 'floor', 'chest', { top: 1 }),
    smallcrate: T('Small crate', 'top', 'chest', { top: 1 }),
    basket: T('Basket', 'top', 'chest'),
    telescope: T('Telescope', 'floor', 'window'),
    barrel: T('Rain barrel', 'floor', 'barrel', { top: 1 }),
    ring: T('Life ring', 'wall', 'ring'),
    trough: T('Planting trough', 'floor', 'grow', { keep: 1 }),
    plank: T('Wall shelf', 'wall', 'put', { top: 1, board: 9 }),
    longbench: T('Long bench', 'floor', 'sit', { seat: 20 }),
    hookshelf: T('Shelf with hooks', 'wall', 'put', { top: 1, board: 40 / 1.15 }),
    birdhouse: T('Birdhouse', 'floor', 'birds'),
    can: T('Watering can', 'top', 'canful'),
    bigplant: T('Potted bush', 'floor', 'plant'),
    smallplant: T('Potted plant', 'top', 'plant'),
    tree: T('Potted tree', 'floor', 'plant'),
    vase: T('Vase of flowers', 'top', 'plant'),
    flowerbox: T('Flower box', 'top', 'plant'),
    pippot: T('Old pot', 'front', 'pot', { off: 1, keep: 1 }),
  };
  Object.assign(THINGS, FURNITURE.rows(THINGS)); // the same furniture in other styles
  const ROOM = {
      kitchen: [440, 380],
      library: [440, 60],
      bedroom: [440, 380],
      greenhouse: [440, 60],
      workshop: [440, 380],
      storeroom: [300, 250],
    },
    RH = 210,
    SINK = 6,
    FOOT = 10,
    TALL = 184; // width and door of each room from inside
  const START = {
    kitchen:
      'stove 12,hood 16 114,pans 103 116,counter 99,winK 143 80,bread 108 60,fruit 170 60,chair 203,table 244,crock 280 60,vase 308 60,kettle 141 60,herbs 268 130,jars 238 96,hanglamp 221 150',
    library:
      'bookcase 100,bookcase 171,hanglamp 246 150,map 260 92,desk 262,globe 270 60,openbook 304 60,rugT 296,armchair 352,clock 368 100',
    bedroom:
      'winB 14 44,bigplant 40,nightstand 149,tablelamp 152 60,books 184 60,rugR 184,bed 208,painting 256 98,hanglamp 312 150,pegs 184 106',
    greenhouse:
      'can 98,trough 134,hanglamp 194 150,plank 290 92,smallplant 292 120,smallplant 334 120,bigplant 286,tree 362,pippot 266',
    workshop:
      'toolboard 24 62,workbench 18,blueprint 36 60,toolbox 112 60,candle 95 60 off,window 166 84,bigcrate 160,smallcrate 164 60,rack 214,stool 266,hanglamp 246 150',
    storeroom:
      'jarshelf 12 104,bigcrate 12,smallcrate 16 60,barrel 62,ring 118 84,rack 108,basket 162,hanglamp 192 150',
    deck: '',
  };
  const CRAFT = {
    plank: { wood: 1 },
    stool: { wood: 2 },
    smallcrate: { wood: 2 },
    chair: { wood: 3, kelp: 1 },
    bench: { wood: 4 },
    deckchair: { wood: 3, kelp: 2 },
    table: { wood: 4 },
    flowerbox: { wood: 2, s_radish: 1 },
    barrel: { wood: 3, scrap: 1 },
    tablelamp: { wood: 1, glass: 1 },
    candle: { glass: 1, kelp: 1 },
    vase: { glass: 2, wood: 1 },
    basket: { kelp: 4 },
    telescope: { wood: 3, scrap: 2, glass: 2 },
    lantern: { wood: 2, scrap: 1, glass: 1 },
    lampstring: { kelp: 3, glass: 2 },
    clock: { wood: 1, scrap: 2 },
    rugT: { kelp: 5 },
    bookcase: { wood: 6 },
    longbench: { log: 3 },
    hookshelf: { log: 2, scrap: 1 },
    birdhouse: { log: 2, wood: 1 },
    ...FURNITURE.crafts(),
  };
  const GIFTS = ['toolbox', 'deckchair', 'lantern', 'flowerbox', 'stool', 'smallplant', 'hanglamp', 'telescope'];
  const BOOKS = [
    'Tides for Beginners: “What the sea takes from one quay it leaves by another. Look again every morning.”',
    'The Patient Gardener: “A radish wants four wet nights, a lettuce five, a potato six. Sea peas want six as well, and then they thank you every third day. None of them minds waiting a day.”',
    'Harbor Kitchens: “Two mushrooms and one radish. That is all a good stew asks for.”',
    'Boats and Balance: “Three floors and no more. The fourth one is for gulls.”',
    'Shell Islet, a Short Guide: “Clams along the sand, and nobody to argue over them.”',
    'A Sailor’s Table: “Leave a cooked dish on the table at night. Breakfast is half the voyage.”',
    'Rainwater: “A barrel by the plants saves the arms.”',
    'Notes on Furniture: “A chair nobody sits in is only firewood with ambition.”',
  ];
  const MEMORY = [
    '“The far hills, from the bow. I painted the snow twice, because Salma laughed at the first one.”',
    '“I was never sure about the clouds. The hills I got right.”',
  ];

  let host = null,
    zones = {},
    stash = []; // things in store, whole: { i, ... } without a place. What a thing remembers stays with it
  const D = o => THINGS[o.i],
    w = o => ART[o.i][4],
    h = o => ART[o.i][5],
    mid = o => o.x + w(o) / 2,
    lit = o => D(o).do === 'light' && !o.off;
  const isRoom = t => !!ROOM[t],
    /* the kitchen grows away from its door, so what hangs there stays where it hangs */
    more = t => (t === 'kitchen' && host.grown() ? host.oven.WIDER : 0),
    roomW = t => ROOM[t][0] + more(t),
    doorAt = t => ROOM[t][1] + more(t),
    left = r => host.roomX(r) + host.ROOMS[r.t].door - doorAt(r.t);
  /* a zone is a place that holds things: one room, or the deck, and with the deck the raft, once it is whole */
  const zone = r =>
    r === 'deck'
      ? { k: 'deck', deck: true, x0: 0, y0: host.DECK - 1, a: host.tail() + 6, b: host.bowX() - 8 }
      : { k: r.k, r, x0: left(r), y0: host.roomY(r) - FOOT, a: 8, b: roomW(r.t) - 8, door: doorAt(r.t) };
  const list = r => {
    const k = r === 'deck' ? 'deck' : r.k;
    if (!zones[k]) {
      zones[k] = [];
      const Z = zone(r);
      for (const s of (START[r === 'deck' ? 'deck' : r.t] || '').split(',').filter(Boolean)) {
        const [i, x, y, off] = s.split(' '),
          o = { i, x: +x, y: +y || 0 };
        o.y = rest(Z, o);
        if (off) o.off = 1;
        zones[k].push(o);
      }
    }
    return zones[k];
  };
  const everywhere = () => [...host.ship.rooms.filter(r => isRoom(r.t)), 'deck'];
  const has = (i, at) => (at ? [at] : everywhere()).some(r => list(r).some(o => o.i === i));
  const bed = r => list(r).find(o => D(o).do === 'sleep');
  const KIN = { rugR: 'rug', rugT: 'rug' }, // one kind of thing, in whichever style
    kin = i => THINGS[i].kin || KIN[i] || i;
  /* a room cannot do without some things: a bed, a stove. Any one of that kind will do */
  const needed = (r, o) => !!THINGS[kin(o.i)]?.keep && !list(r).some(q => q !== o && kin(q.i) === kin(o.i));

  /* ---------- placing ---------- */
  const over = (a, b, c, d) => Math.min(b, d) - Math.max(a, c);
  const surfaces = (Z, skip) => (zones[Z.k] || []).filter(o => D(o).top && !skip.includes(o));
  /* ---------- a string of lamps hangs between two lantern posts that stand next to each other ---------- */
  const SPAN = 340, // as far as a string reaches
    HOOK = 79; // so high above the boards it is tied
  const spans = Z => {
    const P = (Z.deck ? zones[Z.k] || [] : []).filter(o => kin(o.i) === 'lantern').sort((a, b) => a.x - b.x);
    return P.slice(1)
      .map((q, i) => ({ a: mid(P[i]), b: mid(q), posts: [P[i], q] }))
      .filter(s => s.b - s.a <= SPAN && s.b - s.a > 40);
  };
  const spanAt = (Z, x) => spans(Z).find(s => x > s.a && x < s.b);
  const sag = s => 5 + (s.b - s.a) * 0.04,
    hang = (s, x) => HOOK - 4 * sag(s) * ((x - s.a) / (s.b - s.a)) * ((s.b - x) / (s.b - s.a)); // height of the string at x
  /* its lamps: [x, height] */
  const lampsOf = s => {
    const n = Math.max(2, Math.round((s.b - s.a) / 27));
    return Array.from({ length: n }, (_, i) => s.a + ((i + 0.5) / n) * (s.b - s.a)).map(x => [x, hang(s, x)]);
  };
  /* after posts were moved: every string finds the nearest free pair of posts, or goes into store */
  function restring() {
    const Z = zone('deck'),
      taken = new Set();
    for (const o of list('deck').filter(o => D(o).t === 'string')) {
      const s = spans(Z)
        .filter(s => !taken.has(s.a))
        .sort((p, q) => Math.abs((p.a + p.b) / 2 - mid(o)) - Math.abs((q.a + q.b) / 2 - mid(o)))[0];
      if (!s || Math.abs((s.a + s.b) / 2 - mid(o)) > SPAN) store(Z, o);
      else {
        taken.add(s.a);
        o.x = (s.a + s.b) / 2 - w(o) / 2;
        o.y = rest(Z, o);
      }
    }
  }
  function rest(Z, o, skip = [o]) {
    // the height a thing comes to rest at
    const t = D(o).t;
    if (t === 'floor') return 0;
    if (t === 'rug') return -11;
    if (t === 'string') {
      const s = spanAt(Z, mid(o));
      return s ? hang(s, mid(o)) - h(o) / 2 : 60;
    }
    if (t === 'front') return FRONT;
    if (t === 'ceil') return TALL - h(o);
    if (t === 'wall') return Math.max(18, Math.min(TALL - 2 - h(o), o.y));
    let y = 0;
    for (const s of surfaces(Z, skip)) {
      const top = s.y + h(s) - (D(s).board || 1);
      if (mid(o) > s.x && mid(o) < s.x + w(s) && top <= o.y + 14 && top > y) y = top;
    }
    return y;
  }
  function blocked(Z, o, skip = [o]) {
    const t = D(o).t,
      a = o.x,
      b = o.x + w(o);
    if (t === 'string') {
      const s = spanAt(Z, mid(o));
      if (!s) return 'It hangs between two lantern posts on deck, not too far apart.';
      return zones[Z.k].some(q => q !== o && D(q).t === 'string' && spanAt(Z, mid(q))?.a === s.a) ? 'A string hangs there already.' : ''; // prettier-ignore
    }
    if (a < Z.a - 1 || b > Z.b + 1) return 'That is outside the walls.';
    if (Z.deck) {
      if (t === 'wall' || t === 'ceil') return 'That needs a wall. Try it in a room.';
      if (t !== 'rug')
        for (const [x, r, s] of host.lanes()) if (over(a, b, x - r, x + r) > 0) return `Keep the ${s} clear.`;
    } else if (t !== 'rug' && t !== 'ceil' && over(a, b, Z.door - 33, Z.door + 33) > 0 && o.y < 122)
      return 'Keep the door clear.';
    for (const q of zones[Z.k]) {
      if (skip.includes(q)) continue;
      const u = D(q).t;
      if (u === 'string') continue;
      const x = over(a, b, q.x, q.x + w(q)),
        y = over(o.y, o.y + h(o), q.y, q.y + h(q)),
        high = s => s === 'wall' || s === 'ceil';
      if (
        high(t) && high(u)
          ? x > 2 && y > 2
          : t === 'rug' && u === 'rug'
            ? x > 6
            : !high(t) &&
              !high(u) &&
              t !== 'rug' &&
              u !== 'rug' &&
              (t === 'front') === (u === 'front') &&
              x > 3 &&
              Math.abs(o.y - q.y) < 2
      )
        return 'That spot is taken.';
    }
    return '';
  }
  const riders = (Z, s) => {
    if (!D(s).top) return [];
    const top = s.y + h(s) - (D(s).board || 1),
      L = zones[Z.k].filter(
        o => o !== s && D(o).t === 'top' && Math.abs(o.y - top) < 2 && mid(o) > s.x && mid(o) < s.x + w(s),
      );
    return L.concat(...L.map(o => riders(Z, o)));
  };
  const keepGoods = o => {
    if (o.h) {
      host.give(o.h);
      delete o.h;
    }
    if (o.b) {
      for (const k in o.b) host.give(k, o.b[k]);
      delete o.b;
    }
  };
  const stock = i => stash.filter(o => o.i === i).length;
  const put = o => {
    const { x, y, f, n, ...rest } = o; // its place and which way it faced do not matter in store
    stash.push(rest);
  };
  /* the oldest one of a kind comes out first */
  const take = i => {
    const n = stash.findIndex(o => o.i === i);
    return n < 0 ? null : stash.splice(n, 1)[0];
  };
  function store(Z, o) {
    const L = zones[Z.k];
    for (const q of [o, ...riders(Z, o)]) {
      keepGoods(q);
      L.splice(L.indexOf(q), 1);
      put(q);
    }
  }
  /* another style for the thing o: the new one stands where the old one stood and takes over what was in it */
  function swap(Z, o, i) {
    const n = take(i),
      { x, y, f, h: held, b, ...old } = o,
      L = zones[Z.k];
    if (!n) return null;
    keepGoods(n);
    Object.assign(n, { x: Math.max(Z.a, Math.min(Z.b - w(n), Math.round(mid(o) - w(n) / 2))), y }, f && { f }, held && { h: held }, b && { b }); // prettier-ignore
    L.splice(L.indexOf(o), 1, n);
    put(old);
    return n;
  }
  function clearDeck() {
    const Z = zone('deck');
    let n = 0;
    for (const o of [...list('deck')])
      if (zones.deck.includes(o) && blocked(Z, o)) {
        store(Z, o);
        n++;
      }
    restring();
    return n;
  }

  /* ---------- drawing ---------- */
  const spr = (c, n, x, y, flip) => {
    const q = ART[n],
      W = q[2] / K,
      H = q[3] / K;
    if (!flip) return c.drawImage(host.images.decor, q[0], q[1], q[2], q[3], x + q[6], y + q[7], W, H);
    c.save();
    c.translate(x + q[4] - q[6], y + q[7]);
    c.scale(-1, 1);
    c.drawImage(host.images.decor, q[0], q[1], q[2], q[3], 0, 0, W, H);
    c.restore();
  };
  /* after dark, the view through a window */
  const dark = (c, n, x, y, flip) => {
    const a = c.globalAlpha,
      k = host.night();
    if (!ART[n] || k < 0.02) return;
    c.globalAlpha = a * k;
    spr(c, n, x, y, flip);
    c.globalAlpha = a;
  };
  const RANK = { rug: 0, string: 0.5, wall: 1, ceil: 2, floor: 3, top: 4, front: 5 };
  const order = L => [...L].sort((a, b) => RANK[D(a).t] - RANK[D(b).t] || a.y - b.y);
  function drawString(c, Z, o) {
    const s = spanAt(Z, mid(o));
    if (!s) return spr(c, 'lampstring', Z.x0 + o.x, Z.y0 - o.y - h(o)); // still on his finger
    c.strokeStyle = '#4a3428';
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(Z.x0 + s.a, Z.y0 - HOOK);
    for (let i = 1; i <= 16; i++) {
      const x = s.a + ((s.b - s.a) * i) / 16;
      c.lineTo(Z.x0 + x, Z.y0 - hang(s, x));
    }
    c.stroke();
    for (const [i, [x, y]] of lampsOf(s).entries())
      spr(c, `lampion${(i % 3) + 1}${o.off ? '_off' : ''}`, Z.x0 + x - 6.5, Z.y0 - y - 1.5);
  }
  function one(c, Z, o) {
    if (D(o).t === 'string') return drawString(c, Z, o);
    const x = Z.x0 + o.x,
      y = Z.y0 - o.y - h(o);
    spr(c, o.off && D(o).off ? o.i + '_off' : o.i, x, y, o.f);
    dark(c, o.i + '_night', x, y, o.f);
    if (o.i === 'photoframe') {
      const q = host.sail.inFrame(o);
      if (q) c.drawImage(q, x + 5, y + 5, 54, 36);
    }
    if (o.i === 'trough') host.beds(c, x, y, G);
    if (o.i === 'clock') {
      const t = host.world.hour,
        m = (a, l, v) => {
          c.lineWidth = v;
          c.beginPath();
          c.moveTo(x + 19.5, y + 19.5);
          c.lineTo(x + 19.5 + Math.sin(a) * l, y + 19.5 - Math.cos(a) * l);
          c.stroke();
        };
      c.strokeStyle = '#43261a';
      c.lineCap = 'round';
      m((t / 12) * 6.2832, 6.5, 2);
      m((t % 1) * 6.2832, 10, 1.3);
    }
    if (o.i === 'oven') host.oven.draw(c, x, y);
    if (o.h) host.pic(c, o.h, x + w(o) / 2, y - 11 + (o.i === 'plank' ? 2 : 0), 28);
  }
  const draw = (c, r) => {
    const Z = zone(r);
    for (const o of order(list(r))) host.sway(c, o, Z.x0 + mid(o), Z.y0 - o.y, () => one(c, Z, o));
  };
  /* the room opens out from its own wall when you step in: k runs from 0 (closed) to 1 */
  function inside(c, r, k) {
    const Z = zone(r),
      W = roomW(r.t),
      m = host.ROOMS[r.t],
      e = 1 - (1 - k) ** 3,
      y1 = host.roomY(r) + SINK,
      y0 = y1 - RH,
      a = host.roomX(r),
      mixv = (p, q) => p + (q - p) * e;
    const cx = mixv(a, Z.x0),
      cw = mixv(m.w * host.CELL, W),
      cy = mixv(host.roomY(r) - host.FLOOR, y0),
      ch = y1 - cy;
    c.save();
    c.globalAlpha = Math.min(1, k * 2.2);
    c.fillStyle = '#3a2015';
    /* only its rim is seen, once nothing shines through */
    if (k < 1) c.fillRect(cx - 4, cy - 4, cw + 8, ch + 8);
    else {
      c.fillRect(cx - 4, cy - 4, cw + 8, 5);
      c.fillRect(cx - 4, cy + ch - 1, cw + 8, 5);
      c.fillRect(cx - 4, cy, 5, ch);
      c.fillRect(cx + cw - 1, cy, 5, ch);
    }
    c.beginPath();
    c.rect(cx, cy, cw, ch);
    c.clip();
    const wide = more(r.t) ? '2' : '';
    c.drawImage(host.images['inside_' + r.t + wide], Z.x0, y0, W, RH);
    dark(c, `room_${r.t}${wide}_night`, Z.x0, y0);
    draw(c, r);
    if (r.t === 'kitchen' && host.broken()) {
      const s = list(r).find(o => o.i === 'stove');
      if (s) {
        c.fillStyle = '#17151b';
        c.fillRect(Z.x0 + s.x + 12.5 * G, Z.y0 - h(s) + 41.5 * G, 33 * G, 21 * G);
      }
      spr(c, 'cobweb', Z.x0 + 8, y0 + 9);
      spr(c, 'wreck', Z.x0 + 196, y1 - 56);
      c.globalCompositeOperation = 'saturation';
      c.globalAlpha = 0.62;
      c.fillStyle = '#808080';
      c.fillRect(cx, cy, cw, ch);
      c.globalCompositeOperation = 'multiply';
      c.globalAlpha = 0.8;
      c.fillStyle = '#8d90b4';
      c.fillRect(cx, cy, cw, ch);
    }
    c.restore();
  }
  const frame = r => ({ x: left(r), y: host.roomY(r) + SINK - RH, w: roomW(r.t), h: RH });
  const lights = r => {
    const Z = zone(r);
    return list(r)
      .filter(o => lit(o) && (D(o).glow || D(o).t === 'string'))
      .flatMap(o => {
        const g = D(o).glow,
          s = !g && spanAt(Z, mid(o));
        if (g) return [[Z.x0 + o.x + g[0], Z.y0 - o.y - h(o) + g[1], g[2]]];
        return s ? lampsOf(s).map(([x, y]) => [Z.x0 + x, Z.y0 - y + 8, 40]) : [];
      });
  };

  /* what is under this point? small things on top win over what they stand on */
  function find(r, x, y, slack = 5) {
    const Z = zone(r),
      L = order(list(r)).reverse(),
      lx = x - Z.x0,
      ly = Z.y0 - y;
    const on = (o, m) => {
      const s = D(o).t === 'string' && spanAt(Z, mid(o));
      return s ? lx > s.a + 12 && lx < s.b - 12 && ly < hang(s, lx) + 6 + m && ly > hang(s, lx) - 17 - m : null;
    };
    const hit = m =>
      L.find(
        o =>
          on(o, m) ??
          (lx > o.x - m && lx < o.x + w(o) + m && ly > o.y - m && ly < o.y + h(o) + m + (o.i === 'trough' ? 42 : 0)),
      );
    return hit(0) || hit(slack);
  }

  /* ---------- what each thing does. x = where to stand ---------- */
  const today = () => (host.state().day.u ||= {}),
    uid = (r, o) => (r === 'deck' ? 'deck' : r.k) + Math.round(o.x) + o.i;
  const line = (L, r, o) => {
    const n = host.state().n + list(r).indexOf(o) + (o.n = (o.n || 0) + 1);
    return L[n % L.length];
  };
  function water(r, o) {
    const S = host.state();
    if (o.w === S.n) return host.toast('Already watered today.');
    o.w = S.n;
    o.g = (o.g || 0) + 1;
    const Z = zone(r);
    host.hit('water', Z.x0 + mid(o), Z.y0 - o.y - h(o) * (SOIL[o.i] || 0.45), { key: o }); // where the water lands
    if (o.g >= 3) {
      o.g = 0;
      const k = ['s_radish', 's_lettuce', 's_potato', 's_tulip'][(S.n + Math.round(o.x)) % 4];
      host.gain(k, 1, Z.x0 + mid(o), Z.y0 - o.y - h(o) - 14, 1);
      host.toast('It has gone to seed. You save the seeds.');
    } else
      host.toast(
        o.g === 1
          ? 'It perks right up. Two more days of water and it goes to seed.'
          : 'New leaves. One more day of water.',
      );
    host.save();
  }
  const DO = {
    cook: r => host.USE.cook(r),
    map: () => host.USE.map(),
    sleep: () => ({ ...host.USE.sleep(), act: 'yawn' }),
    grow: r => host.USE.grow(r),
    arrange: () => host.USE.build(),
    journal: () => ({ s: 'Open the logbook', act: 'look', f: host.journal }),
    light: (r, o) => ({
      s: o.off ? 'Light the lamp' : 'Put out the lamp',
      act: 'reach',
      f: () => {
        const turn = q => (o.off ? (q.off = 1) : delete q.off);
        o.off ? delete o.off : (o.off = 1);
        /* a post takes the strings along that are tied to it */
        if (r === 'deck' && kin(o.i) === 'lantern')
          for (const q of list(r)) if (D(q).t === 'string' && spanAt(zone(r), mid(q))?.posts.includes(o)) turn(q);
        host.sound(o.off ? 'lamp_off' : 'lamp_on');
        if (r === 'deck') host.redraw();
        host.save();
      },
    }),
    sit: (r, o) => ({
      s: 'Sit down',
      x: mid(o),
      f: () => {
        const Z = zone(r);
        host.sound('chair');
        host.sit(Z.x0 + mid(o), Z.y0, D(o).seat * G, o.f ? -1 : 1);
      },
    }),
    read: (r, o) => ({
      s: 'Read something',
      act: 'look',
      f: () => host.open(`<h2>${D(o).n}</h2><p>${line(BOOKS, r, o)}</p>`),
    }),
    memory: (r, o) => ({
      s: 'Look at the painting',
      act: 'look',
      f: () => host.open(`<h2>A painting by Wren</h2><p>${line(MEMORY, r, o)}</p>`),
    }),
    window: (r, o) => ({ s: 'Look outside', act: 'look', f: () => host.toast(host.lookout(), 4.5) }),
    wait: () => ({ s: 'Wait an hour', act: 'look', f: host.wait }),
    spice: () => ({
      s: today().spice ? 'Seasoned for today' : 'Take a pinch of spice',
      act: 'reach',
      f: () => {
        const u = today();
        if (u.spice) return host.toast('One pinch a day is plenty.');
        u.spice = 1;
        host.sound('shell');
        host.save();
        host.toast('In your pocket. The next dish you cook gives 8 energy while you taste it.', 4);
      },
    }),
    snack: (r, o) => ({
      s: D(o).say || 'Have a bite',
      act: 'reach',
      f: () => {
        const u = today(),
          k = uid(r, o);
        if (u[k]) return host.toast('Leave some for tomorrow.');
        if (!host.feed(D(o).eat)) return host.toast('Not hungry right now.');
        u[k] = 1;
        host.sound('soft');
        host.save();
        host.toast(`+${D(o).eat} energy.`);
      },
    }),
    ribbon: () => ({ s: 'Look at the ribbon', act: 'reach', f: host.ribbon }),
    bake: () => host.oven.doing(),
    lost: () => ({ s: 'Look at the lost things', act: 'reach', f: host.finds }),
    photo: (r, o) => ({ s: 'Another picture', act: 'reach', f: () => host.sail.turn(o) }),
    dress: () => ({ s: 'Change clothes', act: 'reach', f: host.dress }),
    drawer: (r, o) => ({
      s: 'Open the drawer',
      act: 'reach',
      f: () => {
        const S = host.state();
        if (!S.seen.drawer) {
          host.sound('drawer');
          S.seen.drawer = 1;
          host.give('coins', 15);
          host.save();
          return host.open(
            '<h2>In the drawer</h2><p>A button, a stub of candle, and fifteen coins wrapped in paper.</p><p>“For the day you forget to go to market. It happens to every captain.”</p><p class="sig">Grandpa Wren</p>',
          );
        }
        DO.chest(r, o).f();
      },
    }),
    put: (r, o) => ({
      s: o.h ? 'Take it back' : 'Put something on it',
      act: 'reach',
      f: () => {
        if (o.h) {
          host.give(o.h);
          delete o.h;
          if (r === 'deck') host.redraw();
          return host.save();
        }
        host.panel(
          'put',
          () => {
            const L = host.goods().map(k => ({ k, n: host.has(k), dim: D(o).meal && !host.dish(k) }));
            return `<h2>${D(o).n}</h2><p>${D(o).meal ? 'A dish left here overnight is tomorrow’s breakfast: extra energy in the morning.' : 'Show off a good find, or keep it close at hand.'}</p>${L.length ? host.shelf('put', L, k => host.about(k, D(o).meal ? (host.dish(k) ? 'A fine breakfast' : 'Not a dish, but it looks nice') : 'It stays where you can see it', host.btn('put ' + k, 'Put here', false, true))) : '<p>Your bag has nothing to put here yet.</p>'}`;
          },
          (v, k) => {
            host.take(k);
            o.h = k;
            if (r === 'deck') host.redraw();
            host.save();
            host.close();
            return true;
          },
        );
      },
    }),
    chest: (r, o) => ({
      s: 'Open ' + ({ basket: 'the basket' }[o.i] || 'the crate'),
      act: 'reach',
      f: () => {
        const B = (o.b ||= {});
        host.sound('drawer');
        host.panel(
          'chest',
          () => {
            const inside = Object.keys(B).map(k => ({ k, n: B[k] })),
              mine = host.goods(true).map(k => ({ k, n: host.has(k) }));
            const part = (L, v, s, none) =>
              `${L.length ? host.shelf('chest', L, k => host.about(k, s === 'Take' ? `${B[k]} in here` : `${host.has(k)} in your bag`, s === 'Take' && !host.room(k, B[k]) ? '<small>Your bag is full.</small>' : host.btn(`${v} ${k}`, s, false, true))) : `<p>${none}</p>`}`;
            return `<h2>${D(o).n} ${host.tabs('chest', TABS)}</h2>${
              host.tab('chest', TABS) === 'in'
                ? part(inside, 'out', 'Take', 'Empty. Put something in from your bag.')
                : part(mine, 'in', 'Put in', 'Your bag is empty.')
            }`;
          },
          (v, k) => {
            if (v === 'in') {
              const n = host.has(k);
              host.take(k, n);
              B[k] = (B[k] || 0) + n;
            } else {
              host.give(k, B[k]);
              delete B[k];
            }
          },
        );
      },
    }),
    plant: (r, o) => ({
      s: o.w === host.state().n ? 'Watered today' : 'Water it',
      act: o.w === host.state().n ? null : 'pour',
      f: () => water(r, o),
    }),
    canful: r => ({
      s: 'Water every pot here',
      act: 'reach',
      f: () => {
        // from pot to pot, the nearest first
        const dry = () => list(r).filter(o => D(o).do === 'plant' && o.w !== host.state().n),
          next = () => {
            const x = host.player.x - zone(r).x0,
              o = dry().sort((a, b) => Math.abs(mid(a) - x) - Math.abs(mid(b) - x))[0];
            if (o) host.perform({ ...doing(r, o), f: () => (water(r, o), next()) });
          };
        if (!dry().length) return host.toast('Nothing in here needs water.');
        next();
      },
    }),
    craft: () => ({ s: 'Make something', act: 'look', f: craft }),
    rug: r => ({
      s: '',
      f: () =>
        host.toast(
          r !== 'deck' && r.t === 'bedroom'
            ? 'Warm feet in the morning: you wake with 3 more energy.'
            : 'A rug in the bedroom gives you 3 more energy each morning.',
          4,
        ),
    }),
    barrel: () => ({
      s: 'Rain barrel',
      act: 'look',
      f: () =>
        host.toast(
          saves()
            ? 'Full to the brim. Watering the trough costs no energy.'
            : 'Put it on the deck or in the greenhouse, and watering the trough costs no energy.',
          4.5,
        ),
    }),
    pot: () => host.usePot(),
    /* o.n: the day somebody looked in. A bird has been here every other morning, if it stands under the open sky */
    birds: (r, o) => ({
      s: 'Look into the birdhouse',
      act: 'look',
      f: () => {
        const n = host.state().n;
        if (r !== 'deck') return host.toast('Birds do not knock. It wants the open sky: put it on deck.', 4);
        if (o.n === n) return host.toast('Nobody home. A bit of down, still warm.', 4);
        const k = n % 2 ? 'nut' : n % 4 ? 'feather' : 's_lettuce';
        if (!host.room(k, 1)) return host.toast('Something lies inside, but your bag is full.');
        o.n = n;
        host.give(k);
        host.sound('soft');
        host.save();
        host.toast(k === 'nut' ? 'Somebody has paid the rent: a nut.' : k === 'feather' ? 'A feather, laid down as neatly as a letter.' : 'Seeds. They were his breakfast, and he shares.', 4); // prettier-ignore
      },
    }),
    ring: () => ({
      s: 'Life ring',
      act: 'look',
      f: () => host.toast('A good long line on it. While it hangs aboard you can hook things from farther away.', 4.5),
    }),
  };
  const saves = () => has('barrel', 'deck') || host.ship.rooms.some(r => r.t === 'greenhouse' && has('barrel', r));
  const MAKE = [
    ['plain', 'Plain'],
    ['driftwood', 'Driftwood'],
  ];
  /* what one knows how to make: some things want the good logs from behind the bridge of Gullrest */
  const makes = () => Object.keys(CRAFT).filter(k => !CRAFT[k].log || host.state().isle?.bridge);
  function craft() {
    host.panel(
      'craft',
      () =>
        `<h2>Make something ${host.tabs('craft', MAKE)}</h2>${host.shelf(
          'craft',
          makes()
            .filter(k => !!THINGS[k].kin === (host.tab('craft', MAKE) === 'driftwood'))
            .map(k => ({ k, n: stock(k), name: THINGS[k].n, art: thumb(k, 40), dim: !host.all(CRAFT[k]) })),
          k =>
            host.about(
              k,
              HINT[THINGS[k].t] || HINT[THINGS[k].do] || 'For a room or the deck',
              host.btn('make ' + k, 'Make', !host.all(CRAFT[k]), true),
              host.parts(CRAFT[k]),
              THINGS[k].n,
              thumb(k, 50),
            ),
        )}`,
      (v, i) => {
        for (const [k, n] of Object.entries(CRAFT[i])) host.take(k, n);
        put({ i });
        host.toast(`${THINGS[i].n} made. Place it with Decorate, in the menu.`);
      },
    );
  }
  const TABS = [
    ['in', 'In here'],
    ['bag', 'Your bag'],
  ];
  const HINT = {
    string: 'Hangs between two lantern posts, on deck or on the raft',
    birds: 'On deck: birds come by in the morning, and some leave something',
    sit: 'Rest here to get energy back',
    put: 'Holds things; a dish on a table is breakfast',
    chest: 'Keeps things from your bag',
    plant: 'Water it three days for free seeds',
    barrel: 'Near the plants: watering is free',
    light: 'Light for the night',
    wait: 'Lets an hour go by',
    rug: 'By the bed: 3 more energy each morning',
    read: 'Tips from Wren’s books',
    sleep: 'In place of your bed: pick the old one in Decorate, then this',
    drawer: 'Two drawers for things from your bag',
    photo: 'Shows a picture from your album; touch it for the next',
    lost: 'Everything Wren ever lost, and who found it',
    bake: 'Bakes by itself for an hour. Out in time, there is one more',
    ribbon: 'First prize. It remembers which fish it was',
    dress: 'Your clothes hang here: shirt, trousers, hat',
    journal: 'Read and write in the logbook here',
  };
  const thumb = (i, z) => {
    const q = ART[i],
      s = Math.min(z / q[2], z / q[3]);
    return `<i class="th" style="width:${z}px;height:${z}px"><i style="width:${q[2]}px;height:${q[3]}px;background-position:${-q[0]}px ${-q[1]}px;transform:translate(-50%,-50%) scale(${s})"></i></i>`;
  };
  /* how far beside a thing he stands to work on it, and how high the earth is in a pot */
  const ASIDE = { pour: 30, reach: 18 },
    SOIL = { tree: 0.33, bigplant: 0.38 };
  function doing(r, o) {
    const q = DO[D(o).do](r, o),
      Z = zone(r),
      m = q.x ?? mid(o),
      gap = q.act === 'pour' && o.y > 80 ? 42 : ASIDE[q.act] || 0, // a high shelf is watered from further off
      away = host.player.x - Z.x0 < m ? -gap : gap,
      fits = x => x > Z.a + 18 && x < Z.b - 18;
    return {
      ...q,
      at: Z.x0 + (fits(m + away) ? m + away : m - away),
      aside: !!gap,
      aim: { x: Z.x0 + m, y: Z.y0 - o.y - h(o) * (q.act === 'pour' ? SOIL[o.i] || 0.45 : 0.5) },
    };
  }
  /* the thing nearest to where the hero stands */
  function near(r, px, reach = 20) {
    const Z = zone(r);
    let b = null,
      m = 1e9;
    for (const o of list(r)) {
      const t = D(o).t;
      if (t === 'rug' || t === 'ceil' || t === 'string') continue;
      const d =
        Math.max(0, Math.abs(px - Z.x0 - mid(o)) - Math.max(0, w(o) / 2 - 16)) +
        (D(o).do === 'sleep' || D(o).do === 'cook' || D(o).do === 'grow' ? -4 : 0) +
        (t === 'wall' || t === 'front' ? 5 : 0);
      if (d < reach && d < m) {
        m = d;
        b = o;
      }
    }
    return b;
  }

  /* a room becomes n longer on its left: everything in it keeps its distance to the door, and the new thing stands in the new part */
  function grow(r, n, o) {
    const L = list(r);
    for (const q of L) q.x += n;
    if (n > 0) L.push(o);
    else
      L.splice(
        L.findIndex(q => q.i === o.i),
        1,
      ); // and back again: another save, or the sandbox
  }
  function dawn() {
    // breakfast from the table, warm feet from the rug
    let e = 0;
    const L = [];
    for (const r of everywhere())
      for (const o of list(r)) {
        if (D(o).meal && o.h && host.dish(o.h)) {
          const n = Math.round(host.dish(o.h) / 3);
          e += n;
          L.push([o.h, `Breakfast was waiting on the table: +${n} energy`]);
          delete o.h;
        }
      }
    if (host.ship.rooms.some(r => r.t === 'bedroom' && list(r).some(o => D(o).t === 'rug'))) e += 3;
    return { e, L };
  }
  const load = d => {
    zones = {};
    stash = GIFTS.map(i => ({ i }));
    if (d && d.z) {
      for (const k in d.z) zones[k] = d.z[k].filter(o => THINGS[o.i] && Number.isFinite(o.x) && Number.isFinite(o.y));
      // before release 1 the store only counted: { stool: 2 }
      const L = Array.isArray(d.s)
        ? d.s
        : Object.entries(d.s || {}).flatMap(([i, n]) => Array.from({ length: Math.min(99, n) || 0 }, () => ({ i })));
      stash = L.filter(o => o && THINGS[o.i]);
    }
  };
  return {
    makes,
    THINGS,
    CRAFT,
    FRONT,
    G,
    init(x) {
      host = x;
    },
    load,
    pack: () => ({ z: zones, s: stash }),
    list,
    zone,
    rest,
    blocked,
    riders,
    store,
    stock,
    grow,
    /* a piece by itself, standing on y: the flowers on the quay */
    pic(c, n, x, y, k = 1) {
      const q = ART[n];
      c.save();
      c.translate(x, y);
      c.scale(k, k);
      spr(c, n, -q[4] / 2, -q[5]);
      c.restore();
    },
    take,
    clearDeck,
    restring,
    /* does a lamp on deck burn within so many steps of x? */
    bright: (x, d) => lights('deck').some(q => Math.abs(q[0] - x) < d),
    draw,
    one,
    inside,
    frame,
    lights,
    find,
    doing,
    near,
    has,
    saves,
    dawn,
    bed,
    needed,
    kin,
    swap,
    hint: i => HINT[THINGS[i].t] || HINT[THINGS[i].do] || 'For a room or the deck',
    add: i => put({ i }),
    thumb,
    w,
    h,
    isRoom,
    craft,
    get stash() {
      return stash;
    },
  };
})();
