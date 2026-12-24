/* FLOW: everything runs down. Water and goods fall, roll along gutters, float up under water, and ride a chain up. A bench for docs/BUILD.md, 3b; no pictures
   and no page in here, so that the game can take it over as it is. A place is a column and a row: rows 0 to 4 stand on the raft, row 5 is dry under its boards,
   rows 6 and 7 are the sea; from column 14 on it is the hold of the boat, dry to the floor */
'use strict';
const FLOW = (() => {
  const COLS = 20,
    ROWS = 8,
    HULL = 14,
    DECK_ROW = 5;
  const GOODS = { radish: 32, potato: 68, kelp: 5, clam: 20, soup: 92, chowder: 140, feast: 320 };
  const POTS = {
    soup: { of: ['radish', 'kelp'], s: 3 },
    chowder: { of: ['potato', 'clam'], s: 3 },
    feast: { of: ['soup', 'chowder'], s: 2 },
  };
  const CROP = { radish: 14, potato: 20 }; // seconds to grow, while the soil is wet
  const ROPES = { kelp: 5, clam: 7 }; // seconds from one to the next
  const SEA = ['pump', 'rope_kelp', 'rope_clam', 'lift']; // what may stand in the sea; all but the chain only there
  const zone = (c, r) =>
    c < 0 || c >= COLS || r < 0 || r >= ROWS
      ? null
      : c >= HULL
        ? r < DECK_ROW
          ? null
          : 'hold'
        : r < DECK_ROW
          ? 'air'
          : r === DECK_ROW
            ? 'belly'
            : 'sea';
  const may = (k, c, r) => {
    const z = zone(c, r);
    return !!z && (k === 'lift' || (z === 'sea') === SEA.includes(k));
  };

  function make() {
    const W = {
      grid: new Map(),
      bits: [],
      coins: 0,
      sail: false,
      got: {},
      by: { hand: 0, water: 0, ring: 0 },
      news: [],
      sold: [],
      t: 0,
    };
    const key = (c, r) => c + ',' + r,
      at = (c, r) => W.grid.get(key(c, r));
    const say = (e, x, y, k) => W.news.length < 80 && W.news.push({ e, x, y, k });
    const isGutter = p => p && (p.k === 'gutter' || p.k === 'sieve');
    const hatch = c => c >= HULL || !!at(c, DECK_ROW); // the boards open over whatever is right below them
    const onFloor = (c, r) => (c < HULL ? r === DECK_ROW - 1 && !hatch(c) : r === ROWS - 1);

    function put(k, c, r, more) {
      if (!may(k, c, r)) return null;
      const p = { k, c, r, t: 0, ...more };
      if (k === 'gutter' || k === 'sieve' || k === 'seesaw') p.d ??= 1;
      if (k === 'sieve') p.pick ??= 'radish';
      if (k.startsWith('bed_')) Object.assign(p, { bed: k.slice(4), g: 0, wet: 0 }, more);
      if (k === 'tank') p.fill ??= 0;
      if (k.startsWith('pot_')) p.has ??= {};
      W.grid.set(key(c, r), p);
      return p;
    }
    const take = (c, r) => W.grid.delete(key(c, r));
    function move(p, c, r) {
      if (!may(p.k, c, r) || at(c, r)) return false;
      take(p.c, p.r);
      p.c = c;
      p.r = r;
      W.grid.set(key(c, r), p);
      return true;
    }
    /* the first thing under a place that could catch something */
    function under(c, r) {
      for (let q = r + 1; q < ROWS; q++) {
        if (q === DECK_ROW && !hatch(c)) return null;
        const p = at(c, q);
        if (p && p.k !== 'chime') return p;
      }
      return null;
    }
    const thirsty = p => p?.bed && p.g < 1 && p.wet < 0.7;
    const takes = (p, k) => p?.k.startsWith('pot_') && POTS[p.k.slice(4)].of.includes(k) && (p.has[k] || 0) < 3;
    const add = (k, x, y, m, more) => {
      if (W.bits.length > 320) return null;
      const b = { k, x, y, m, v: 0, t: 0, a: Math.random() * 6, ...more };
      W.bits.push(b);
      return b;
    };
    const fall = (b, c, y) => Object.assign(b, { m: 'fall', tx: c + 0.5, y, v: 1 });
    const gone = b => (b.m = 'gone');

    function sell(b, p) {
      W.coins += GOODS[b.k];
      W.got[b.k] = (W.got[b.k] || 0) + 1;
      W.sold.push([W.t, GOODS[b.k]]);
      p.t = 1;
      say('coin', p.c + 0.5, p.r, b.k);
      gone(b);
    }
    /* out at the bottom; on a floor, to the side where something takes it */
    function out(b, c, r) {
      if (!onFloor(c, r)) return fall(b, c, r + 0.55);
      if (b.k !== 'water')
        for (const d of [1, -1]) {
          const n = at(c + d, r);
          if (
            n &&
            (n.k === 'crate' ||
              n.k === 'lift' ||
              takes(n, b.k) ||
              (n.k.startsWith('pot_') && !takes(at(c, r), b.k) && d > 0) ||
              (isGutter(n) && n.d === d))
          )
            return fall(b, c + d, r + 0.3);
        }
      fall(b, c, r + 0.55);
    }
    /* something reaches the middle of a place: true if its way changed */
    function arrive(b, c, r) {
      const p = at(c, r),
        water = b.k === 'water';
      if (!p) return false;
      if (isGutter(p)) {
        if (p.k === 'sieve' && !water && b.k === p.pick) return false;
        Object.assign(b, { m: 'roll', d: p.d, x: c + 0.5, y: r + 0.5 });
        return true;
      }
      if (p.k === 'seesaw') {
        p.d = -p.d;
        p.t = 1;
        Object.assign(b, { m: 'roll', d: p.d, x: c + 0.5, y: r + 0.5 });
        return true;
      }
      if (water) {
        if (p.bed && p.g < 1 && p.wet < 0.85) {
          p.wet = Math.min(1, p.wet + 0.35);
          if (!b.hand) W.by.water++;
          say('drink', c + 0.5, r);
          return (gone(b), true);
        }
        if (p.k === 'tank' && p.fill < 24) return (p.fill++, gone(b), true);
        return false;
      }
      if (p.k === 'crate') return (sell(b, p), true);
      if (p.k === 'lift') return ((b.m = 'lift'), true);
      if (p.k === 'chime') {
        p.t = 1;
        W.by.ring++;
        say('ring', c + 0.5, r + 0.5, c + (ROWS - r) * 2);
        return false;
      }
      if (p.k.startsWith('pot_')) {
        if (takes(p, b.k)) return ((p.has[b.k] = (p.has[b.k] || 0) + 1), say('in', c + 0.5, r), gone(b), true);
        return (out(b, c, r), true);
      }
      return false;
    }
    function moveBit(b, dt) {
      b.t += dt;
      if (b.m === 'fall') {
        b.v = Math.min(9, b.v + 16 * dt);
        b.x += (b.tx - b.x) * Math.min(1, dt * 14);
        const was = b.y,
          c = Math.floor(b.tx);
        b.y += b.v * dt;
        for (let r = Math.floor(was); r <= Math.floor(b.y); r++) {
          if (was < r + 0.5 && b.y >= r + 0.5 && arrive(b, c, r)) return;
          const floor = c < HULL ? (r === DECK_ROW - 1 && !hatch(c) ? r : -1) : r === ROWS - 1 ? r : -1;
          if (floor >= 0 && b.y >= floor + 0.8) {
            say(b.k === 'water' ? 'splash' : 'thud', b.x, floor + 0.95);
            return b.k === 'water' ? gone(b) : Object.assign(b, { m: 'rest', y: floor + 0.8, t: 0 });
          }
        }
        if (c < HULL && b.y > 6.05) {
          say('splash', b.x, 6.05);
          return b.k === 'water' ? gone(b) : Object.assign(b, { m: 'float' });
        }
      } else if (b.m === 'roll') {
        const c = Math.floor(b.x),
          r = Math.floor(b.y),
          p = at(c, r),
          mid = c + 0.5,
          was = b.x;
        if (!p || !(isGutter(p) || p.k === 'seesaw')) return fall(b, c, r + 0.55);
        if (p.k !== 'seesaw') b.d = p.d;
        b.x += b.d * 2.4 * dt;
        p.w = b.k === 'water' ? 0.5 : p.w; // it carries water just now
        if (b.k === 'water' && (was - mid) * (b.x - mid) <= 0 && thirsty(under(c, r))) return fall(b, c, r + 0.55);
        const n = Math.floor(b.x);
        if (n === c) return;
        const q = at(n, r);
        if (!zone(n, r) || (isGutter(q) && q.d !== b.d)) return ((b.x = mid + b.d * 0.4), fall(b, c, r + 0.55)); // a wall, or two gutters that meet: down between them
        if (isGutter(q)) return q.k === 'sieve' && b.k === q.pick ? fall(b, n, r + 0.55) : 0;
        fall(b, n, r + 0.3);
      } else if (b.m === 'pipe') {
        b.y -= 7 * dt;
        const p = at(Math.floor(b.x), b.to);
        if (!p) return fall(b, Math.floor(b.x), b.y);
        if (b.y <= b.to + 0.5 && ((b.y = b.to + 0.5), !arrive(b, p.c, p.r))) fall(b, p.c, p.r + 0.55);
      } else if (b.m === 'lift') {
        const c = Math.floor(b.x),
          r = Math.max(0, Math.floor(b.y));
        if (at(c, r)?.k !== 'lift' && at(c, r + 1)?.k !== 'lift') return fall(b, c, b.y);
        b.x += (c + 0.5 - b.x) * Math.min(1, dt * 10);
        b.y -= 1.9 * dt;
        let top = at(c, r)?.k === 'lift' ? r : r + 1;
        while (at(c, top - 1)?.k === 'lift') top--;
        if (b.y > top + 0.3) return;
        const good = d => {
          const n = at(c + d, top);
          return !zone(c + d, top)
            ? -9
            : !n
              ? 0
              : isGutter(n)
                ? n.d === d
                  ? 3
                  : -1
                : n.k === 'crate' || takes(n, b.k)
                  ? 2
                  : 0;
        };
        fall(b, c + (good(-1) > good(1) ? -1 : 1), top + 0.3);
      } else if (b.m === 'float') {
        b.v = 0;
        b.y += (6.12 - b.y) * Math.min(1, dt * 1.6);
        const c = Math.floor(b.x),
          p = at(c, 6);
        if (p?.k === 'lift' && b.y < 6.6 && Math.abs(b.x - c - 0.5) < 0.12) return ((b.m = 'lift'), (b.y = 6.4));
        b.x = Math.min(HULL - 0.5, b.x + 0.55 * dt); // the current carries it towards the boat
      }
    }
    function tick(p, dt) {
      if (p.k === 'chime' || p.k === 'crate' || p.k === 'seesaw') p.t = Math.max(0, p.t - dt * 1.6);
      if (p.w > 0) p.w -= dt;
      if (p.bed) {
        if (p.g < 1) {
          if (p.wet > 0) p.g = Math.min(1, p.g + dt / CROP[p.bed]);
          p.wet = Math.max(0, p.wet - dt / 14);
          if (p.g === 1) ((p.t = 0), say('ripe', p.c + 0.5, p.r));
        } else if ((p.t += dt) > 0.7 && catches(under(p.c, p.r))) {
          add(p.bed, p.c + 0.5, p.r + 0.55, 'fall', { tx: p.c + 0.5 });
          p.g = 0;
        }
      } else if (p.k === 'pump') {
        p.t += dt * (W.sail ? 3.6 : 1.8);
        if (p.t < 1) return;
        p.t -= 1;
        let to = -1;
        for (let r = p.r - 1; r >= 0; r--) {
          const q = at(p.c, r);
          if (q?.k === 'tank') {
            to = r;
            break;
          }
          if (isGutter(q) || q?.k === 'seesaw') to = r;
        }
        p.to = to;
        if (to >= 0) add('water', p.c + 0.5, p.r, 'pipe', { to });
      } else if (p.k === 'tank') {
        p.t += dt * 6;
        if (p.t < 1) return;
        p.t = 0;
        if (p.fill < 1) return;
        p.fill--;
        const ways = [1, -1].filter(d => isGutter(at(p.c + d, p.r)) && at(p.c + d, p.r).d === d);
        if (!ways.length) return add('water', p.c + 0.5, p.r + 0.55, 'fall', { tx: p.c + 0.5 });
        const d = ways[(p.n = (p.n || 0) + 1) % ways.length];
        add('water', p.c + 0.5 + d * 0.51, p.r + 0.5, 'roll', { d });
      } else if (p.k.startsWith('rope_')) {
        const k = p.k.slice(5);
        p.t += dt / ROPES[k];
        if (p.t < 1 || W.bits.filter(b => b.m === 'float').length > 14) return (p.t = Math.min(p.t, 1));
        p.t = 0;
        add(k, p.c + 0.5, p.r + 0.3, 'float');
      } else if (p.k.startsWith('pot_')) {
        const k = p.k.slice(4),
          R = POTS[k];
        if (p.t > 0) {
          if ((p.t -= dt) > 0) return;
          p.t = 0;
          say('done', p.c + 0.5, p.r, k);
          const b = add(k, p.c + 0.5, p.r + 0.5, 'fall', { tx: p.c + 0.5 });
          if (b) out(b, p.c, p.r);
        } else if (R.of.every(q => p.has[q])) {
          R.of.forEach(q => p.has[q]--);
          p.t = R.s;
        }
      }
    }
    const catches = p => p && (isGutter(p) || ['seesaw', 'crate', 'lift'].includes(p.k) || p.k.startsWith('pot_'));
    function step(dt) {
      W.t += dt;
      for (const p of [...W.grid.values()]) tick(p, dt);
      for (const b of W.bits) moveBit(b, dt);
      let lying = W.bits.filter(b => b.m === 'rest').length - 40;
      W.bits = W.bits.filter(b => b.m !== 'gone' && !(b.m === 'rest' && lying-- > 0));
      while (W.sold[0]?.[0] < W.t - 60) W.sold.shift();
    }
    /* by hand: water, pick, turn */
    function touch(c, r) {
      const p = at(c, r);
      if (!p) return null;
      if (p.bed) {
        if (p.g >= 1) {
          p.g = 0;
          W.by.hand++;
          W.coins += GOODS[p.bed];
          say('coin', c + 0.5, r, p.bed);
          return 'pick';
        }
        p.wet = 1;
        say('splash', c + 0.5, r + 0.3);
        return 'water';
      }
      if (p.k === 'gutter' || p.k === 'seesaw') return ((p.d = -p.d), 'turn');
      if (p.k === 'sieve') {
        const all = ['radish', 'potato', 'kelp', 'clam', 'soup', 'chowder'],
          i = all.indexOf(p.pick);
        if (i === all.length - 1) p.d = -p.d; // once through them all, it turns round
        p.pick = all[(i + 1) % all.length];
        return 'turn';
      }
      if (p.k === 'chime') return ((p.t = 1), say('ring', c + 0.5, r + 0.5, c + (ROWS - r) * 2), 'ring');
      return null;
    }
    const minute = () => W.sold.reduce((n, s) => n + s[1], 0);
    const save = () =>
      [...W.grid.values()].map(({ k, c, r, d, pick, g }) => ({
        k,
        c,
        r,
        ...(d && { d }),
        ...(pick && { pick }),
        ...(g && { g: +g.toFixed(2) }),
      }));
    const load = list => {
      W.grid.clear();
      W.bits = [];
      for (const { k, c, r, ...more } of list) put(k, c, r, more);
    };
    return Object.assign(W, { at, put, take, move, step, touch, minute, save, load, under, hatch });
  }
  /* a whole works, in the order in which one comes to build it: [step, kind, column, row, to column, way] */
  const EXAMPLE = [
    [1, 'bed_radish', 2, 1, 4],
    [2, 'pump', 1, 6],
    [2, 'tank', 1, 0],
    [2, 'gutter', 2, 0, 7],
    [3, 'bed_radish', 5, 1, 7],
    [3, 'gutter', 2, 2, 8, -1],
    [3, 'crate', 1, 4],
    [4, 'rope_kelp', 8, 7],
    [4, 'rope_kelp', 6, 7],
    [4, 'lift', 12, 6],
    [4, 'lift', 12, 5],
    [4, 'gutter', 13, 5, 14],
    [4, 'crate', 15, 7],
    [5, 'gutter', 1, 4, 12],
    [5, 'pot_soup', 15, 6],
    [6, 'bed_potato', 3, 3, 6],
    [6, 'rope_clam', 4, 7],
    [6, 'rope_clam', 10, 7],
    [6, 'pot_chowder', 15, 7],
    [6, 'crate', 16, 7],
    [7, 'pot_feast', 16, 7],
    [7, 'crate', 17, 7],
    [8, 'chime', 13, 3],
    [8, 'chime', 1, 3],
    [8, 'chime', 14, 6],
  ];
  /* what stands there after so many steps: later things take the place of earlier ones */
  function example(n) {
    const m = new Map();
    for (const [s, k, c, r, c2 = c, d] of EXAMPLE)
      if (s <= n) for (let x = c; x <= c2; x++) m.set(x + ',' + r, { k, c: x, r, ...(d && { d }) });
    return [...m.values()];
  }
  return { COLS, ROWS, HULL, DECK_ROW, GOODS, POTS, zone, may, make, example };
})();
if (typeof module !== 'undefined') module.exports = FLOW;
