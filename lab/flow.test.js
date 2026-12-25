/* The rules of the toy against the case tables of docs/PLAN.md, B2a (W), B2b (H), and B2c (C). Run: node lab/flow.test.js */
'use strict';
const F = require('./flow.js');
let bad = 0,
  all = 0;
const check = (name, ok, more = '') => {
  all++;
  if (!ok) (bad++, console.log('FAIL', name, more));
};
function raft(level, list, upTo = 19) {
  const w = F.make();
  w.free = true;
  w.open = true;
  w.raft = 'whole';
  w.level = level;
  for (let c = 4; c + 3 <= upTo; c += 4) w.place('boards', c, 1);
  for (const [k, s, ...cols] of list)
    for (const c of cols) {
      const r = w.place(k, c, s);
      if (r.no) throw new Error(`${k} ${c} ${s}: ${r.no}`);
    }
  return w;
}
const wet = w =>
  w.things
    .filter(t => F.KINDS[t.k].bed && t.wet)
    .map(t => t.s + ':' + t.c)
    .sort()
    .join(' ');
const beds = (s, ...cols) => ['radish', s, ...cols];
const keys = (s, ...cols) =>
  cols
    .map(c => s + ':' + c)
    .sort()
    .join(' ');

/* W: the beds are placed last and dry, then the water comes */
const W = [
  ['W1', 1, [1, 10, 11, 12], [1, 10, 11, 12, 13], keys(1, 10, 11, 12)],
  ['W2', 1, [0, 9, 10, 11], [0, 9, 10, 11], keys(0, 9, 10, 11)],
  ['W3', 1, [1, 11, 12], [1, 11, 12], ''],
  ['W4', 0, [1, 10, 11], [1, 10, 11], ''],
  ['W5', 1, [1, 7, 10, 11], [1, 7, 10, 11], keys(1, 7, 10, 11)],
  ['W9', 0, [0, 10, 11], [0, 10, 11], keys(0, 10, 11)],
  ['W10', 1, null, [1, 10], ''],
];
for (const [name, tank, gutters, [s, ...cols], want] of W) {
  const w = raft(2, [['tank', tank, 8], ...(gutters ? [['gutter', ...gutters]] : []), beds(s, ...cols)]);
  check(name, wet(w) === want, wet(w));
}
for (const [name, upTo, gutters, [s, ...cols], want] of [
  ['W6', 11, [['gutter', 1, 10, 11], ['gutter', 0, 12, 13]], [0, 12, 13], keys(0, 12, 13)],
  ['W7', 19, [['gutter', 1, 10, 11], ['gutter', 0, 12, 13]], [0, 12, 13], ''],
  ['W8', 11, [['gutter', 1, 10, 11]], [0, 12], keys(0, 12)],
]) {
  const w = raft(2, [['tank', 1, 8], ...gutters, beds(s, ...cols)], upTo);
  check(name, wet(w) === want, wet(w));
}

/* H: every case by the lever, and by one night without it */
const ripen = w => w.things.forEach(t => F.KINDS[t.k].nights && (t.age = F.KINDS[t.k].nights));
const span = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
function harvest(name, list, want) {
  for (const by of ['lever', 'night']) {
    const w = raft(2, [['tank', 1, 8], ...list]);
    ripen(w);
    by === 'lever' ? w.lever() : w.dawn();
    const crate = w.things.filter(t => t.k === 'crate').map(t => `${t.c}:${t.n}`);
    const piles = Object.entries(w.piles).map(([c, p]) => `${c}:${p.n}`);
    const got = `crate ${crate.join()} pile ${piles.join()}`;
    check(`${name} by ${by}`, got === want, got);
  }
}
harvest('H1', [['radish', 1, 11, 12], ['gutter', 0, ...span(9, 12)], ['crate', 0, 13]], 'crate 13:2 pile ');
harvest('H2', [['radish', 1, 11, 12], ['gutter', 0, ...span(9, 12)]], 'crate  pile 13:2');
harvest('H3', [['radish', 1, 15], ['gutter', 0, ...span(9, 12)]], 'crate  pile ');
harvest('H4', [['radish', 0, 11], ['gutter', 0, ...span(9, 12)]], 'crate  pile ');
harvest('H7', [['radish', 1, 11], ['gutter', 0, ...span(9, 27)]], 'crate  pile ');
{
  const w = raft(2, [['tank', 1, 8], ['radish', 1, 11], ['gutter', 0, ...span(9, 12)], ['crate', 0, 13]]);
  ripen(w);
  w.lever();
  check('H10 twice is once', w.lever() === 0 && w.things.find(t => t.k === 'crate').n === 1);
}

/* C: ropes and the chain, again by the lever and by a night */
function lift(name, list, want) {
  for (const by of ['lever', 'night']) {
    const w = raft(2, list);
    ripen(w);
    by === 'lever' ? w.lever() : w.dawn();
    const crate = w.things
      .filter(t => t.k === 'crate' && t.n)
      .map(t => `${t.c}:${t.n}`);
    const piles = Object.entries(w.piles).map(([c, p]) => `${c}:${p.n}`);
    const got = `crate ${crate.join()} pile ${piles.join()}`;
    check(`${name} by ${by}`, got === want, got);
  }
}
lift('C1', [['kelp', 0, 5]], 'crate  pile ');
lift('C2', [['kelp', 0, 5, 6], ['chain', 0, 7]], 'crate  pile 7:4');
lift('C3', [['kelp', 0, 5, 6], ['chain', 0, 7], ['gutter', 0, 8, 9], ['crate', 0, 10]], 'crate 10:4 pile ');
lift('C4', [['kelp', 0, 4, 6], ['chain', 0, 7], ['gutter', 0, 8, 9], ['crate', 0, 10]], 'crate 10:2 pile ');
lift('C5', [['clam', 0, 8], ['chain', 0, 7], ['gutter', 0, 6, 5], ['crate', 0, 4]], 'crate 4:1 pile ');
lift('C6', [['kelp', 0, 6], ['chain', 0, 7], ['gutter', 0, 6, 8], ['crate', 0, 5, 9]], 'crate 9:2 pile ');
lift('C7', [['kelp', 0, 6], ['chain', 0, 7], ['gutter', 0, 8, 9, 10], ['tank', 0, 11], ['crate', 0, 6]], 'crate  pile 7:2');
{
  const w = raft(2, [['kelp', 0, 5, 6], ['chain', 0, 7], ['gutter', 0, 8, 9], ['crate', 0, 10]]);
  ripen(w);
  for (let i = 0; i < 3; i++) w.dawn();
  check('C8', w.things.find(t => t.k === 'crate').n === 12 && w.things.filter(t => t.k === 'kelp').every(t => w.ripe(t)));
}

/* every ready raft stands, runs for eight days without anything left lying about, and asks no more of the wheel than it gives */
for (const { id, steps } of F.RAFTS) {
  const w = F.make();
  const no = F.example(w, id);
  check(id + ' stands', !no.length, no.join(' | '));
  check(id + ' says how it works', steps.length === 3 && steps.every(q => q.length < 150));
  const p = w.power();
  check(id + ' has power', p.need <= p.supply, JSON.stringify(p));
  let lost = 0;
  for (let d = 0; d < 8; d++) {
    w.lever();
    while (w.figs) w.fruit();
    for (let l = 1; l <= Math.min(4, w.house); l++) w.pet(l);
    while (w.finds.length) w.collect(0);
    for (const t of w.things) if (F.KINDS[t.k].bed) w.tend(t);
    for (let i = 0; i < 4; i++) w.customer();
    lost += Object.keys(w.piles).length;
    w.dawn();
  }
  check(id + ' leaves nothing on the boards', !lost, JSON.stringify(w.piles));
  if (['first', 'kitchens', 'river', 'signs', 'biggest'].includes(id)) check(id + ' cooks soup', w.stats.soup > 0, JSON.stringify(w.stats));
  if (['kitchens', 'mill', 'signs'].includes(id)) check(id + ' cooks chowder', w.stats.chowder > 0, JSON.stringify(w.stats));
  if (['orchard', 'signs', 'biggest'].includes(id)) check(id + ' ships', w.stats.shipped > 0, JSON.stringify(w.stats));
}
{
  const earns = when => F.RAFTS.filter(r => r.when === when && r.id !== 'home').map(r => F.income(r.id));
  check('the end of the game earns more than its middle', Math.min(...earns('Late')) > Math.max(...earns('Middle')), JSON.stringify([earns('Early'), earns('Middle'), earns('Late')]));
}
/* T: Tobi. Ordered today, built tonight, uncovered tomorrow; one job at a time; called off only before the night */
{
  const w = F.make();
  Object.assign(w, { raft: 'whole', day: 8, coins: 2000, mats: { w: 8, k: 3 } });
  check('T1 material is missing', w.ask('wheel').lack?.join() === 'k,1' && !w.order && w.coins === 2000);
  w.mats.k = 4;
  check('T2 ordered', w.ask('wheel').order && w.coins === 1700 && !w.mats.w && !w.mats.k && w.level === 0);
  check('T3 one job', /one job/.test(w.ask('wheel').no));
  check('T4 called off', w.cancel() && w.coins === 2000 && w.mats.w === 8 && w.mats.k === 4 && !w.order);
  w.ask('wheel');
  const kept = F.make();
  kept.load(w.save());
  check('T5 kept', kept.order.k === 'wheel');
  w.dawn();
  check('T6 under the tarp', w.order.done && w.level === 0 && !w.cancel() && /tarp/.test(w.ask('wheel').no));
  w.dawn();
  check('T7 the tarp waits', w.order.done && w.level === 0);
  w.unveil();
  check('T8 uncovered', w.level === 1 && !w.order && w.gift.tank === 1 && w.gift.gutter === 3);
  const coins = w.coins,
    t = w.place('tank', 5, 0).t;
  check('T9 the barrel came with it', w.coins === coins && !w.gift.tank);
  w.remove(t);
  check('T10 and goes back', w.coins === coins && w.gift.tank === 1);
  Object.assign(w, { day: 10, mats: { w: 6 } });
  check('T11 the coop wants a place', w.ask('house').no && w.ask('house', 24).no && w.ask('house', 8).order.c === 8);
  check('T12 the place is kept free', /Tobi/.test(w.place('crate', 10, 0).no) && !w.place('crate', 14, 0).no);
  w.dawn();
  check('T13 no coop under the tarp', !w.coop());
  w.unveil();
  check('T14 the coop stands', w.coop().c === 8 && w.house === 1 && !!w.remove(w.coop()).no);
}
/* every step of every building can be bought, in order, and ends */
{
  const w = F.make();
  Object.assign(w, { raft: 'whole', open: true, free: true });
  const at = { house: 0, stall: 8, hut: 12 };
  let n = 0;
  for (const k of ['wheel', 'house', 'stall', 'hut'])
    while (w.next(k)) {
      const q = w.ask(k, at[k]);
      if (q.no) throw new Error(k + ': ' + q.no);
      w.dawn();
      w.unveil();
      n++;
    }
  check('T15 all steps', n === 20 && w.level === 5 && w.house === 5 && w.shop === 5 && w.crates() === 4, n);
}
/* S: the stall. Three goods on a table, six under a roof; what is ordered pays more; the keeper sells at night */
{
  const w = raft(2, []);
  w.day = 30;
  const t = w.place('stall', 22, 0).t,
    put = (...l) => (t.inside = l.map(k => ({ k, v: 100 })));
  check('S1', w.shop === 1 && w.want === null);
  put('jam', 'soup');
  check('S2', w.customer() === 115);
  w.shop = 2;
  w.want = 'soup';
  put('jam', 'soup', 'soup');
  check('S3 the order goes first', w.customer() === 150 && w.want === null && w.customer() === 115);
  w.shop = 3;
  w.want = 'soup';
  put('soup', 'soup');
  check('S4 the taste of the harbour', w.customer() === 133 && w.customer() === 133);
  put('jam');
  w.dawn();
  check('S5', t.inside.length === 1);
  w.shop = 4;
  w.dawn();
  check('S6 the keeper', !t.inside.length);
  const old = w.save();
  delete old.shop;
  w.load(old);
  check('S7 an old save', w.shop === 2);
}

/* money: buying and removing gives everything back; with coins that never run out nothing is paid or paid back */
{
  const w = F.make();
  w.raft = 'whole';
  const t = w.place('radish', 3, 0).t;
  check('buy', w.coins === 420);
  w.remove(t);
  check('refund', w.coins === 500);
  w.free = true;
  w.open = true;
  w.remove(w.place('tree', 3, 0).t);
  check('free', w.coins === 500);
  w.free = w.open = false;
  check('locked', !!w.place('gutter', 1, 0).no && !!w.place('chain', 1, 0).no && !!w.place('loom', 1, 0).no);
}
/* from the start: the wreck, Tobi, eight beds where the game has them */
{
  const w = F.make();
  check('nothing on a wreck', !!w.place('radish', 3, 0).no);
  for (let i = 0; i < 200 && w.lumps().length; i++) w.clear(w.lumps()[0].c);
  check('cleared', !w.lumps().length);
  w.raft = 'tobi';
  w.dawn();
  check('whole', w.raft === 'whole' && w.things.length === 8 && w.things.every(t => t.s === 0 && t.c >= 20));
}
/* the animals: an egg only after petting; found, it goes to the churn; not found, to the nest or down a gutter (B4a) */
{
  const make = () => {
    const w = F.make();
    Object.assign(w, { raft: 'whole', open: true, free: true });
    w.place('coop', 8, 0);
    return w;
  };
  let w = make();
  w.dawn();
  check('no egg unpetted', w.egg === null);
  w.pet(1);
  w.dawn();
  check('egg hidden', w.egg !== null);
  w.place('churn', 16, 0);
  check('to churn', !!w.findEgg().into);
  w.dawn();
  check('custard', w.things.find(t => t.k === 'churn').last === 'custard');
  w.pet(1);
  w.dawn();
  w.dawn();
  check('N1 nest', w.finds.length === 1 && w.egg === null);
  w = make();
  w.level = 2;
  w.place('gutter', 14, 0);
  w.place('crate', 15, 0);
  w.pet(1);
  w.dawn();
  w.dawn();
  check('N2 gutter to crate', w.things.find(t => t.k === 'crate').n === 1);
  w = make();
  w.place('jar', 3, 0);
  w.house = 4;
  [1, 2, 3, 4].forEach(l => w.pet(l));
  w.dawn();
  check('four animals', w.finds.length === 3 && w.egg !== null);
}
/* the post crates (BUILD.md, 3c): in full, plus 90, 135, 180, 230 by how many origins meet; a crate that is not full waits */
{
  const load = (parts, goods) => {
    const w = F.make();
    Object.assign(w, { raft: 'whole', open: true, level: 5, coins: 100000 });
    F.PARTS.slice(0, parts).forEach(p => (w.parts[p.k] = true));
    const t = w.place('post', 3, 0).t;
    t.inside = goods.map(k => ({ k, v: 10 }));
    const before = w.coins;
    w.dawn();
    return [w.coins - before, t.inside.length, w.limit()];
  };
  check('one origin', load(1, ['radish', 'radish', 'fig', 'fig'])[0] === 130);
  check('sea not yet open', load(1, ['radish', 'radish', 'kelp', 'kelp'])[0] === 130);
  check('two origins', load(2, ['radish', 'egg', 'fig', 'fig'])[0] === 175);
  check('four origins', load(4, ['radish', 'egg', 'kelp', 'soup'])[0] === 270);
  check('not full waits', load(1, ['radish'])[0] === 0 && load(1, ['radish'])[1] === 1);
  check('limits', [1, 2, 3, 4].map(n => load(n, [])[2] / 4).join() === '4,6,8,10');
}
/* Undo must hit the right thing, also after a load has replaced every object */
{
  const w = F.make();
  Object.assign(w, { raft: 'whole', open: true });
  const radish = w.place('radish', 20, 0).t,
    crate = w.place('crate', 10, 0).t;
  w.load(w.save());
  w.remove(crate);
  check('removes by number', !w.things.some(t => t.k === 'crate') && w.things.length === 1);
  check('not twice', !!w.remove(crate).no && w.things.length === 1);
  w.load(w.save());
  w.move(radish, 5, 0);
  check('moves by number', w.things[0].c === 5);
}
/* the hook: one at a time */
{
  const w = F.make();
  F.example(w, 'biggest');
  const n = w.waiting();
  w.drip();
  check('hook is on', w.hooked() && n > 10);
  check('one by one', w.waiting() === n - 1, `${n} -> ${w.waiting()}`);
  while (w.drip());
  check('all in the end', w.waiting() === 0);
}
/* a day invites and never locks: what locks is money, material, and what came before */
{
  const w = F.make();
  Object.assign(w, { raft: 'whole', coins: 1e6, mats: { w: 99, k: 99, l: 99, c: 99, g: 99, t: 99, i: 99, v: 99, m: 99 } });
  const build = (k, c) => (w.ask(k, c).no || (w.dawn(), w.unveil(), (w.day = 1), ''));
  check('D1 the wheel on the first day', !build('wheel') && w.level === 1);
  check('D2 the second after one harvest', /harvest/.test(w.ask('wheel').no));
  w.place('tank', 10, 0);
  w.place('gutter', 12, 0);
  w.place('radish', 12, 0);
  w.dawn();
  check('D3 a harvest the wheel has watered', w.stats.grown === 1);
  w.day = 1;
  check('D4 then every level, one after the other', [2, 3, 4, 5].every(() => !build('wheel')) && w.level === 5);
  check('D5 the loom waits for the rabbit', /rabbit/.test(w.place('loom', 20, 0).no) && !build('house', 0) && /rabbit/.test(w.place('loom', 20, 0).no));
  check('D6 up to the rabbit', [2, 3, 4].every(() => !build('house')) && !w.place('loom', 20, 0).no);
  check('D7 no kind names a day', Object.keys(F.KINDS).every(k => !/day/.test(w.lock(k))));
}
/* the hold: a gutter that reaches the boat runs in; the first that wants it takes it, the shelf the rest */
{
  const w = raft(2, [['tank', 1, 8], ['radish', 1, 10, 11], ['potato', 1, 12], ['gutter', 0, ...span(9, 27)], ['kelp', 0, 9], ['chain', 0, 10]]);
  ripen(w);
  w.lever();
  check('V1 all on the shelf', w.pantry.n === 5 && w.pantry.mix.radish.n === 2, JSON.stringify(w.pantry));
  const v = F.make();
  v.load(w.save());
  check('V2 kept', v.pantry.n === 5);
  w.bag = {};
  w.unshelve();
  check('V3 into the bag', w.bag.kelp.n === 2 && !w.pantry.n);
  check('V4 what fits there', !w.place('pot', 29, 0).no && !w.place('jar', 31, 0).no && [['crate', 30], ['radish', 30], ['churn', 30], ['pot', 28], ['pot', 32], ['pot', 29]].every(([k, c]) => w.place(k, c, 0).no));
  ripen(w);
  w.things.forEach(t => delete t.bare);
  w.things.find(t => t.k === 'pot').has.potato = 3; // full of them: the next one goes on
  w.lever();
  check('V5 soup on the shelf, the potato in the jar', w.pantry.mix.soup.n === 2 && w.pantry.n === 2 && w.things.find(t => t.k === 'jar').inside.length === 1, JSON.stringify(w.pantry));
  w.dawn();
  check('V6 the jar works for the shelf', w.pantry.mix.jam.n === 1 && !w.things.find(t => t.k === 'jar').n);
  check('V7 it can be moved in and out', !w.move(w.things.find(t => t.k === 'jar'), 20, 0).no && !w.move(w.things.find(t => t.k === 'jar'), 30, 0).no);
}
/* where a thing comes from, and where it goes */
{
  const w = F.make();
  F.example(w, 'first');
  const one = (k, s) => w.things.find(t => t.k === k && (s === undefined || t.s === s)),
    kinds = L => [...new Set(L.map(i => (i === 'shelf' ? i : w.things.find(t => t.id === i).k)))].sort().join();
  let q = w.links(one('pot'));
  check('K1 the pot', kinds(q.from) === 'kelp,radish' && kinds(q.to) === 'shelf', JSON.stringify(q));
  check('K2 a bed upstairs', kinds(w.links(one('radish', 1)).to) === 'pot');
  check('K3 the chain', kinds(w.links(one('chain')).from) === 'kelp');
  check('K4 the barrel', w.links(one('tank')).water.length === 12);
  check('K5 a bed below', kinds(w.links(one('potato', 0)).from) === 'tank');
  F.example(w, 'farmyard');
  q = w.links(one('churn'));
  check('K6 the churn', kinds(q.from) === 'coop' && kinds(q.to) === 'stall', JSON.stringify(q));
}
/* the first lesson, watering and sleeping, is learned once */
{
  const w = F.make();
  w.makeWhole();
  w.dawn();
  check('a night without watering teaches nothing', !w.stats.slept);
  w.tend(w.things.find(t => F.KINDS[t.k].bed));
  w.dawn();
  check('watered and slept', !!w.stats.slept);
}
/* played by hand: bag, chest, strength, and sowing */
{
  const w = F.make();
  w.makeWhole();
  w.bag = {};
  const [a, b] = w.things,
    coins = w.coins;
  a.age = 9;
  check('B1 the harvest goes into the bag', w.tend(a).n === 1 && w.bag.radish.n === 1 && w.coins === coins);
  check('B2 the bed is bare', a.bare && !w.ripe(a));
  a.wet = true;
  w.dawn();
  check('B3 nothing grows in a bare bed', a.age === 0);
  check('B4 sown again by hand', w.tend(a).sown && !a.bare && w.energy === F.ENERGY - 1);
  check('B5 then watered', w.tend(a).wet && w.energy === F.ENERGY - 2);
  w.energy = 0;
  check('B6 too tired to water', w.tend(b).tired && !b.wet);
  check('B7 a radish gives strength', w.eat('radish') === F.EAT.radish && !w.bag.radish && w.eat('radish') === 0);
  w.bag = { soup: { n: 2, v: 184 } };
  w.energy = F.ENERGY;
  check('B8 nobody eats when full', w.eat('soup') === 0 && w.bag.soup.n === 2);
  check('B9 into the chest and back', w.stow('soup') === 2 && !w.bag.soup && w.unstow('soup') === 2 && w.stow('soup') === 2 && w.coins === coins);
  const kept = w.save();
  w.dawn();
  check('B10 the chest pays in the morning', w.coins === coins + 184 && w.paid === 184 && !w.worth(w.chest));
  check('B11 rested after a night', w.energy === F.ENERGY);
  w.dawn(true);
  check('B12 less so after dozing off', w.energy === F.ENERGY * 0.75 && w.paid === 0);
  const v = F.make();
  v.load(JSON.parse(JSON.stringify(kept)));
  check('B13 bag, chest, and bare beds are kept', v.chest.soup.n === 2 && v.bag && v.energy === F.ENERGY);
}
/* a mixed crate comes out kind by kind; the lever leaves bare beds behind */
{
  const w = F.make();
  w.bag = {};
  F.example(w, 'biggest');
  w.lever();
  while (w.drip());
  const fell = w.things.filter(t => F.KINDS[t.k].bed && t.s === 1 && t.bare).length;
  check('B14 what fell has to be sown again', fell > 0);
  const piles = Object.keys(w.piles),
    boxes = w.things.filter(t => t.k === 'crate' && t.n);
  const n = boxes.reduce((a, t) => a + t.n, 0) + piles.reduce((a, q) => a + w.piles[q].n, 0),
    v = boxes.reduce((a, t) => a + t.v, 0) + piles.reduce((a, q) => a + w.piles[q].v, 0);
  boxes.forEach(w.sell);
  piles.forEach(w.take);
  const L = Object.values(w.bag);
  check('B15 every kind is counted', n > 0 && L.reduce((a, q) => a + q.n, 0) === n && w.worth(w.bag) === v);
}
/* the lessons: not solved at the start, solved by the pieces they give */
{
  const DO = {
    water: [['gutter', 16, 0], ['gutter', 17, 0], ['gutter', 18, 0]],
    floors: [['tank', 14, 1], ...[16, 17, 18].flatMap(q => [['gutter', q, 1], ['gutter', q, 0]]), ['gutter', 14, 0], ['gutter', 15, 0]],
    fall: [['crate', 20, 0]],
    soup: [['pot', 20, 0], ['kelp', 14, 0], ['chain', 15, 0]],
    flour: [['mill', 19, 0], ['crate', 21, 0]],
    home: [['gutter', 25, 0], ['gutter', 26, 0], ['gutter', 27, 0], ['pot', 30, 0]],
    both: [['pot', 11, 0], ['crate', 10, 0], ['pot', 21, 0], ['crate', 22, 0], ['chain', 14, 0], ['chain', 17, 0]],
  }; // prettier-ignore
  for (const l of F.LESSONS) {
    const w = F.make(),
      no = F.lesson(w, l.id);
    check(`L ${l.id}: it stands`, !no.length, no);
    check(`L ${l.id}: not solved yet`, !l.won(F.rehearse(w)));
    check(`L ${l.id}: something is shown to be missing`, w.gaps().length > 0);
    const bad = DO[l.id].map(q => w.place(...q).no).filter(Boolean);
    check(`L ${l.id}: its pieces are enough`, !bad.length, bad);
    check(`L ${l.id}: solved`, l.won(F.rehearse(w)), JSON.stringify(F.rehearse(w)));
    if (l.id !== 'floors') check(`L ${l.id}: nothing missing any more`, !w.gaps().length, JSON.stringify(w.gaps()));
  }
  const w = F.make();
  F.example(w, 'kitchens');
  const was = JSON.stringify(w.save());
  F.rehearse(w);
  check('L a rehearsal changes nothing', JSON.stringify(w.save()) === was);
  w.bag = { radish: { n: 5, v: 75 } };
  const jar = w.things.find(t => t.k === 'jar');
  check('L three radishes by hand into the jar', w.give(jar) === 3 && w.bag.radish.n === 2 && jar.inside.length === 3);
}
/* one pot: what falls in decides the dish (docs/PLAN.md, M1) */
{
  const fresh = () => {
      const w = F.make();
      w.makeWhole();
      w.free = true;
      w.bag = {};
      const { t } = w.place('pot', 10, 0);
      return { w, t };
    },
    into = (w, t, ...ks) => ks.forEach(k => ((w.bag = { [k]: { n: 1, v: F.VALUE[k] } }), w.give(t))),
    left = t => Object.entries(t.has).filter(q => q[1]).map(q => q.join('')).sort().join(); // prettier-ignore
  for (const d of F.DISHES.map(d => ({ ...d, of: d.of.map(k => (k === 'fish' ? 'bream' : k)) })))
    for (const pair of [d.of, [...d.of].reverse()]) {
      const { w, t } = fresh();
      into(w, t, ...pair);
      check(`P1 ${pair.join(' and ')}`, t.n === 1 && t.mix[d.k].n === 1 && t.v === d.v && !left(t) && w.dishes[d.k]);
      const adds = d.v - d.of.reduce((a, k) => a + F.VALUE[k], 0);
      check(`P1 ${d.k} adds about as much as the others`, adds >= 55 && adds <= 60, adds);
    }
  const { w, t } = fresh();
  into(w, t, 'radish', 'potato', 'flour');
  check('P2 three without a partner wait', !t.n && left(t) === 'flour1,potato1,radish1');
  check('P2 the sign: the last that came', w.waits(t).has === 'flour' && w.waits(t).lacks.join() === 'egg');
  into(w, t, 'kelp');
  check('P3 soup, and the others stay', t.mix.soup.n === 1 && left(t) === 'flour1,potato1');
  into(w, t, 'potato');
  check('P3 a potato has three partners', w.waits(t).lacks.join() === 'clam,fish,oil');
  {
    const w = raft(2, [['tank', 1, 8], ['radish', 1, 10, 11, 12, 13], ['gutter', 0, ...span(9, 14)], ['pot', 0, 15], ['crate', 0, 16]]);
    ripen(w);
    w.lever();
    check('P4 the fourth goes on', w.things.find(t => t.k === 'pot').has.radish === 3 && w.things.find(t => t.k === 'crate').n === 1, JSON.stringify(w.things.filter(t => t.k === 'pot' || t.k === 'crate')));
  }
  {
    const { w, t } = fresh();
    into(w, t, 'potato');
    w.bag = { clam: { n: 1, v: 20 }, oil: { n: 1, v: 60 } };
    w.give(t);
    check('P5 the dearer dish first', t.mix.golden.n === 1 && !t.mix.chowder && left(t) === 'clam1');
  }
  /* what was kept while there were two pots */
  const old = { ...F.make().save(), raft: 'whole', level: 2, coins: 77, stats: { soup: 4 }, gift: { soup: 1, chowder: 2, chain: 1 }, bag: { soup: { n: 2, v: 180 } }, shop: 2, pantry: { n: 1, v: 150, last: 'chowder', mix: { chowder: { n: 1, v: 150 } } }, things: [
    { id: 1, k: 'soup', c: 10, s: 0, paid: 200, n: 1, v: 90, has: { radish: 1 }, inside: [], last: 'soup', mix: { soup: { n: 1, v: 90 } } },
    { id: 2, k: 'chowder', c: 30, s: 0, paid: 300, n: 0, v: 0, has: { clam: 1 }, inside: [] },
    { id: 3, k: 'stall', c: 12, s: 0, paid: 0, n: 0, v: 0, has: {}, inside: [{ k: 'soup', v: 90 }] },
  ] }; // prettier-ignore
  delete old.dishes;
  delete old.guest;
  const v = F.make();
  v.load(old);
  const [a, b] = v.things;
  check('P6 two pots where they stood', v.things.length === 3 && a.k === 'pot' && b.k === 'pot' && a.c === 10 && b.c === 30 && a.paid === 200 && b.paid === 300 && left(a) === 'radish1' && left(b) === 'clam1' && v.waits(b).has === 'clam');
  check('P7 the gifts are pots, the dishes stay dishes', v.gift.pot === 3 && !('soup' in v.gift) && v.gift.chain === 1 && v.bag.soup.n === 2 && v.pantry.mix.chowder.n === 1 && v.things[2].inside[0].k === 'soup' && a.mix.soup.n === 1);
  check('P7 what he has cooked is in his book', v.dishes.soup && !v.dishes.chowder);
  v.load(v.save());
  check('P7 and a second time', v.things.length === 3 && v.gift.pot === 3);
  const [c1, c2] = v.things,
    sum = w => Object.values(w.bag).reduce((a, q) => a + q.n, 0) + w.things.reduce((a, t) => a + (t.n || 0) + (t.inside?.length || 0) + Object.values(t.has || {}).reduce((x, y) => x + y, 0), 0),
    was = sum(v);
  check('P8 take it out', v.takeOut(c1) === 1 && v.bag.radish.n === 1 && v.bag.radish.v === 30 && !left(c1) && !v.waits(c1) && sum(v) === was);
  v.remove(c2);
  check('P8 a pot taken away loses nothing', v.bag.clam.n === 1 && v.coins === 377 && sum(v) === was);
  /* what one pull brought while there were two pots: soup, chowder, on the bare deck */
  const WAS = { first: [3, 0, 0], kitchens: [3, 3, 0], sea: [0, 0, 0], mill: [0, 3, 0], river: [3, 0, 0], signs: [3, 2, 0], biggest: [3, 0, 0] };
  for (const [id, [soup, chowder, lost]] of Object.entries(WAS)) {
    const w = F.make();
    F.example(w, id);
    const q = F.rehearse(w);
    check(`P9 ${id} cooks as much as before`, (q.got.soup || 0) >= soup && (q.got.chowder || 0) >= chowder && q.lost <= lost, JSON.stringify(q.got));
    w.lever();
    check(`P9 ${id} adds nothing to his book`, !Object.keys(w.dishes).length);
  }
}
/* ---------- M2: arrangements ---------- */
{
  const spots = w => w.things.map(t => [t.k, t.c, t.s].join()).sort().join(' '),
    goods = w => {
      const L = {},
        add = (k, n) => n && (L[k] = (L[k] || 0) + n);
      for (const q of [w.bag, w.chest, w.pantry.mix]) for (const [k, p] of Object.entries(q || {})) add(k, p.n);
      for (const p of Object.values(w.piles)) for (const [k, q] of Object.entries(p.mix)) add(k, q.n);
      for (const t of [...w.things, ...w.shed]) {
        add('piece ' + t.k, 1);
        if (t.age) add('age', t.age);
        for (const g of t.inside || []) add(g.k, 1);
        for (const [k, n] of Object.entries(t.has || {})) add(k, n);
        for (const [k, q] of Object.entries(t.mix || {})) add(k, q.n);
      }
      return JSON.stringify(Object.entries(L).sort());
    },
    /* no two things in one place, and nothing upstairs without boards */
    sound = w =>
      w.things.every(t => {
        const wide = F.KINDS[t.k].w || 1,
          l = F.KINDS[t.k].layer;
        for (let c = t.c; c < t.c + wide; c++) {
          if (w.things.some(o => o !== t && F.KINDS[o.k].layer === l && (l === 'under' || l === 'boards' || o.s === t.s) && c >= o.c && c < o.c + (F.KINDS[o.k].w || 1))) return false;
          if (t.s === 1 && l !== 'boards' && !w.boards(c)) return false;
        }
        return true;
      }),
    start = () => {
      const w = raft(3, [['tank', 1, 8], ['gutter', 1, 10, 11, 12], beds(1, 10, 11, 12), ['gutter', 0, 9, 10, 11, 12], ['potato', 0, 10, 11, 12], ['pot', 0, 13], ['jar', 0, 14], ['crate', 0, 15], ['kelp', 0, 10]]); // prettier-ignore
      w.free = false;
      w.coins = 777;
      w.bag = {};
      w.house = 1;
      w.things.filter(t => F.KINDS[t.k].nights).forEach((t, i) => (t.age = i % 3));
      const by = k => w.things.find(t => t.k === k);
      by('pot').has = { radish: 1 };
      by('pot').came = ['radish'];
      by('jar').inside = [{ k: 'potato', v: 45 }];
      Object.assign(by('crate'), { n: 2, v: 60, last: 'radish', mix: { radish: { n: 2, v: 60 } } });
      return w;
    },
    at = (w, k, c, s = 0) => w.things.find(t => t.k === k && t.c === c && t.s === s),
    shuffle = w => {
      const M = [['crate', 15, 0, 22, 0], ['jar', 14, 0, 20, 0], ['pot', 13, 0, 18, 0], ['radish', 12, 1, 4, 0], ['kelp', 10, 0, 16, 0]]; // prettier-ignore
      return M.map(([k, c, s, to, f]) => w.move(at(w, k, c, s), to, f).no).filter(Boolean);
    };

  let w = start();
  w.keepLayout(0);
  const A = spots(w),
    G = goods(w);
  check('S1 the five moves went', !shuffle(w).length);
  w.keepLayout(1);
  const B = spots(w);
  check('S1 A', !w.useLayout(0).no && spots(w) === A && A !== B);
  check('S1 B', !w.useLayout(1).no && spots(w) === B);
  check('S2 nothing gained or lost', goods(w) === G && w.coins === 777, goods(w));
  check('S2 the pot moved with what is in it', at(w, 'pot', 18).has.radish === 1 && at(w, 'jar', 20).inside.length === 1);

  w = start();
  w.keepLayout(0);
  for (const [c, age] of [[4, 2], [5, 1], [6, 0]]) w.place('radish', c, 0).t.age = age; // prettier-ignore
  const g3 = goods(w),
    c3 = w.coins,
    u3 = w.useLayout(0);
  check('S3 three beds in the shed, with their age', u3.stored === 3 && w.shed.map(t => t.age).sort().join() === '0,1,2' && goods(w) === g3);
  w.dawn();
  check('S3 there they do not grow', w.shed.map(t => t.age).sort().join() === '0,1,2');
  const c3b = w.coins,
    first = w.shed[0].age,
    out = w.place('radish', 4, 0);
  check('S3 set again for nothing', out.shed && out.t.age === first && w.coins === c3b && w.shed.length === 2 && c3 === 777 - 3 * F.KINDS.radish.price);
  check('S3 and back, for Undo', w.shelve(out.t) && w.shed.length === 3 && w.shed[0].age === first && w.coins === c3b);

  w = start();
  w.keepLayout(0);
  w.remove(at(w, 'gutter', 12, 1));
  w.remove(at(w, 'gutter', 9, 0));
  const c4 = w.coins,
    u4 = w.useLayout(0);
  check('S4 two places stay empty', u4.missing.gutter === 2 && Object.keys(u4.missing).length === 1 && u4.places.length === 2 && w.coins === c4, JSON.stringify(u4));

  w = start();
  for (const c of [2, 3, 4, 5]) w.place('radish', c, 0);
  w.keepLayout(0);
  for (const c of [2, 3, 4, 5]) w.remove(at(w, 'radish', c));
  w.free = true;
  const coop = w.place('coop', 1, 0);
  w.free = false;
  w.animals = { 1: true };
  for (const c of [24, 25, 26, 27]) w.place('radish', c, 0);
  const u5 = w.useLayout(0);
  check('S5 the coop stays, and what would stand in it waits in the shed', !coop.no && at(w, 'coop', 1) && w.animals[1] && sound(w) && w.shed.length === 4 && !w.shed.some(t => t.k === 'coop') && !u5.missing.radish, JSON.stringify([coop.no, u5]));

  w = start();
  w.keepLayout(0);
  shuffle(w);
  w.place('radish', 5, 0);
  w.piles = { 15: { n: 2, v: 80, k: 'potato', last: 'potato', mix: { potato: { n: 2, v: 80 } } } };
  w.egg = 14;
  w.water();
  const s6 = JSON.stringify(w.save()),
    g6 = goods(w),
    u6 = w.useLayout(0);
  check('S6 what lay where the crate stands now is in the bag', w.bag.potato?.n === 2 && !w.piles[15] && goods(w) === g6 && w.egg === 14);
  u6.undo();
  check('S6 one Undo, and all is as it was', JSON.stringify(w.save()) === s6);

  w = start();
  w.keepLayout(0);
  for (const t of w.things.filter(t => t.s === 1 && t.k !== 'boards')) w.remove(t);
  for (const t of w.things.filter(t => t.k === 'boards')) w.remove(t);
  w.keepLayout(1);
  w.place('boards', 20, 1);
  w.place('radish', 21, 1);
  w.keepLayout(2);
  check('S7 nothing upstairs without boards', [0, 1, 2, 0, 2, 1].every(i => (w.useLayout(i), sound(w))));

  w = start();
  w.keepLayout(0);
  w.nameLayout(0, ' <b>Summer</b> and all of its beds');
  w.place('radish', 5, 0);
  w.useLayout(0);
  const v = F.make();
  v.load(w.save());
  check('S8 kept', v.layouts[0].n === w.layouts[0].n && v.layouts[0].n.length <= 18 && !/[<>]/.test(v.layouts[0].n) && v.shed.length === 1 && v.layouts[1] === null, v.layouts[0].n);
  const old = w.save();
  delete old.layouts;
  delete old.shed;
  v.load(old);
  check('S9 a save from before', v.layouts.length === 3 && !v.layouts.some(Boolean) && !v.shed.length && v.useLayout(0).no);

  w = start();
  w.keepLayout(0);
  shuffle(w);
  w.keepLayout(1);
  for (const t of w.things.filter(t => t.s === 1 && t.k !== 'boards')) w.remove(t);
  w.remove(at(w, 'boards', 12, 1));
  w.keepLayout(2);
  const g10 = goods(w),
    c10 = w.coins;
  let seed = 7,
    fine = true;
  for (let i = 0; i < 200; i++) {
    seed = (seed * 48271) % 2147483647;
    const u = w.useLayout(seed % 3);
    fine &&= !u.no && sound(w) && goods(w) === g10 && w.coins === c10;
    if (seed % 5 === 0) (u.undo(), (fine &&= sound(w) && goods(w) === g10));
  }
  check('S10 two hundred changes', fine);
  w.order = { k: 'wheel', to: 4 };
  check('S11 not while Tobi works', /Tobi/.test(w.useLayout(0).no));
  w.order = null;
  w.guest = true;
  check('S11 not on a ready raft', !!w.useLayout(0).no);
}
/* ---------- M3: the best pull ---------- */
{
  const mk = () => {
      const w = raft(2, [['tank', 1, 8], ['gutter', 1, 10, 11, 12, 13], beds(1, 10, 11, 12, 13), ['gutter', 0, 9, 10, 11, 12, 13], ['pot', 0, 14], ['crate', 0, 15]]); // prettier-ignore
      w.free = false;
      w.bag = {};
      return w;
    },
    ripen = (w, n = 9) => w.things.filter(t => F.KINDS[t.k].nights).forEach((t, i) => (t.age = i < n ? 9 : 0)),
    all_ = w => {
      let n = 0,
        v = 0;
      for (const t of w.things) {
        for (const q of Object.values(t.mix || {})) ((n += q.n), (v += q.v));
        for (const [k, q] of Object.entries(t.has || {})) ((n += q), (v += q * F.VALUE[k]));
        for (const g of t.inside || []) (n++, (v += g.v));
      }
      for (const p of [...Object.values(w.piles), w.pantry]) ((n += p.n), (v += p.v));
      return [n, v].join();
    };
  let w = mk();
  const pot = w.things.find(t => t.k === 'pot');
  ripen(w);
  w.lever();
  check('R1 what the line says is what landed', [w.pulled.n, w.pulled.v].join() === all_(w), JSON.stringify(w.pulled) + all_(w));
  check('R1 the first pull', w.pulled.kind === 'first' && w.best.v === w.pulled.v && w.best.day === w.day);
  w = mk();
  const p2 = w.things.find(t => t.k === 'pot');
  p2.has = { kelp: 2 };
  p2.came = ['kelp'];
  ripen(w);
  w.lever();
  check('R1 a soup counts as soup, what waited does not', w.pulled.n === 4 && w.pulled.v === 2 * F.VALUE.soup + 2 * F.VALUE.radish, JSON.stringify(w.pulled));
  w = mk();
  ripen(w);
  w.lever();
  const best = JSON.stringify(w.best),
    v1 = w.best.v;
  w.day += 3;
  ripen(w, 2);
  w.lever();
  check('R2 a smaller one leaves it', JSON.stringify(w.best) === best && w.pulled.kind === '' && w.pulled.v < v1);
  ripen(w);
  w.lever();
  check('R4 the same is no new best', w.pulled.v === v1 && JSON.stringify(w.best) === best && w.pulled.kind === '', JSON.stringify([w.pulled, best]));
  w.best = { v: v1 - 1, day: 2 };
  ripen(w);
  w.lever();
  check('R3 a better one', w.pulled.kind === 'best' && w.best.v === v1 && w.best.day === w.day);
  check('R8 nothing falls, nothing is said', w.lever() === 0 && w.pulled === null);
  const x = F.make();
  x.load(w.save());
  check('R6 kept, and not counted twice', x.best.v === v1 && x.lever() === 0 && x.best.v === v1 && all_(x) === all_(w));
  w.keepLayout(0);
  w.useLayout(0);
  check('R7 it belongs to the raft', w.best.v === v1);
  for (const [name, set] of [['a ready raft', q => (q.guest = true)], ['endless coins', q => (q.free = true)], ['a puzzle', q => (q.stage = 'soup')]]) {
    const q = mk();
    set(q);
    ripen(q);
    q.lever();
    check(`R5 no record on ${name}`, q.best === null && q.pulled.kind === '' && q.pulled.n === 4);
  }
  const back = w.save();
  F.rehearse(w);
  check('R5 trying changes nothing', JSON.stringify(w.save()) === JSON.stringify(back));
  const y = mk();
  ripen(y);
  y.dawn();
  check('R10 what falls at night by itself is no pull', y.best === null && !y.stats.pulls && y.pulled == null, JSON.stringify([y.best, y.stats.pulls]));
  ripen(y);
  y.lever();
  check('R10 the first pull is still his own', y.pulled.kind === 'first', JSON.stringify(y.pulled));
  const o = w.save();
  delete o.best;
  x.load(o);
  check('R9 a save from before', x.best === null);
  delete o.stats.pulls;
  x.load(o);
  ripen(x);
  x.lever();
  check('R9 its first record is no first pull', x.best && x.pulled.kind === '', JSON.stringify(x.pulled));
}
/* ---------- N1: the net, and the small hand net before it ---------- */
{
  const mine = (level = 2) => {
      const w = F.make();
      Object.assign(w, { raft: 'whole', level, day: 20, coins: 5000, bag: {}, mats: { w: 20, l: 5, c: 5 } });
      return w;
    },
    /* a raft where the net stands, its level, and a line above it that ends in a crate */
    fishing = (lvl = 3, line = true) => {
      const w = mine();
      w.free = w.open = true;
      w.place('net', 10, 0);
      if (line) for (const q of [['tank', 8, 0], ...[10, 11, 12, 13].map(c => ['gutter', c, 0]), ['crate', 14, 0]]) check('N1 set ' + q, !w.place(...q).no);
      w.free = w.open = false;
      w.craftOf('net').lvl = lvl;
      return w;
    },
    net = w => w.things.find(t => t.k === 'net'),
    lies = w => net(w).inside.map(g => g.k).join(),
    crate = w => Object.entries(w.things.find(t => t.k === 'crate').mix || {}).map(([k, q]) => k + q.n).sort().join(); // prettier-ignore
  let w = fishing();
  w.pass(4);
  check('N1a the fourth swims by', lies(w) === 'bream,bream,eel', lies(w));
  w.lever();
  check('N1a one pull, three fish', crate(w) === 'bream2,eel1' && !net(w).inside.length && w.pulled.n === 3 && w.pulled.v === 140, crate(w));
  w = fishing();
  w.pass(2);
  w.lever();
  w.pass(4);
  w.lever();
  check('N1b two pulls, four fish', crate(w) === 'bream2,eel2', crate(w));
  w = fishing();
  w.sail = true;
  w.pass(4);
  check('N1c under way', lies(w) === 'ribbon,ribbon,ribbon', lies(w));
  w = fishing(3, false);
  w.pass(3);
  check('N1d without a gutter they stay', w.lever() === 0 && lies(w) === 'bream,bream,eel');
  check('N1d and are lifted by hand', w.liftNet(net(w)).length === 3 && w.bag.bream.n === 2 && w.bag.eel.n === 1 && !lies(w));
  w = fishing();
  w.free = w.open = true;
  check('N1e a second one', !w.place('net', 4, 0).no);
  w.free = false;
  const coins = w.coins,
    all3 = JSON.stringify(w.things);
  check('N1e not a third', /carries two/.test(w.place('net', 15, 0).no) && w.coins === coins && JSON.stringify(w.things) === all3);
  /* one rests in the shed, with its fish */
  net(w).inside = [{ k: 'eel', v: 60 }];
  const id = net(w).id;
  check('N1f into the shed', w.remove(net(w)).t && w.shed[0].id === id && w.shed[0].inside.length === 1 && w.coins === coins);
  check('N1f and back by Undo', w.restore(w.shed[0]) && !w.shed.length && w.things.filter(t => t.id === id).length === 1 && net(w).inside.length + w.things.find(t => t.id === id).inside.length >= 1);
  /* what waits longer than a night stays too, and the night lifts nothing */
  w = fishing();
  w.dawn();
  check('N1g the night fills, and does not lift', lies(w) === 'bream,bream,eel' && !crate(w) && w.tide === 0);
  /* places */
  w = fishing();
  w.free = w.open = true;
  check('N1h no rope where the net hangs', !!w.place('kelp', 11, 0).no && !!w.place('chain', 12, 0).no && !w.place('kelp', 13, 0).no);
  check('N1h not under the wheel', !!w.place('net', 20, 0).no && !w.place('net', 19, 0).no);
  /* by hand first */
  w = mine();
  check('N1i nothing to have yet', !!w.lock('net') && !!w.ask('net', 10).no && !w.fits(11, -1).includes('net'));
  w.day = 100;
  check('N1i nor on day 100', !!w.ask('net', 10).no);
  check('N1i two a day', w.scoop(false) === 'bream' && w.scoop(true) === 'eel' && w.scoop(false) === null && w.bag.bream.n === 1 && w.bag.eel.n === 1);
  w.dawn();
  w.scoop(false);
  check('N1i not after two days', !w.craftOf('net').open && !!w.ask('net', 10).no);
  w.dawn();
  w.scoop(false);
  const x = F.make();
  x.load(w.save());
  check('N1j open after three, and it stays', x.craftOf('net').open && x.coins === w.coins && x.craftOf('net').lvl === 0);
  w = x;
  w.level = 1;
  const c0 = w.coins;
  check('N1j Tobi builds it', w.ask('net', 10).order && w.coins === c0 - 300 && w.mats.w === 16);
  check('N1j the place is kept free', /Tobi/.test(w.place('kelp', 11, 0).no || 'Tobi') && !w.fits(11, -1).includes('kelp'));
  w.dawn();
  w.unveil();
  check('N1j it hangs', net(w)?.c === 10 && w.craftOf('net').lvl === 1);
  w.pass(4);
  check('N1k level 1 holds one', lies(w) === 'bream');
  check('N1k no second one yet', !!w.place('net', 4, 0).no);
  check('N1l two days are not enough', w.ask('net').no === 'Use it on 3 more days.');
  for (let i = 0; i < 2; i++) (w.pass(1), w.liftNet(net(w)), w.liftNet(net(w)), w.dawn());
  check('N1l one more', w.ask('net').no === 'Use it on 1 more day.', w.ask('net').no);
  w.pass(1);
  w.liftNet(net(w));
  w.dawn();
  check('N1l level 2', w.ask('net').order && w.mats.l === 4);
  const kept = lies(w);
  w.dawn();
  w.unveil();
  check('N1m what is in it stays', w.craftOf('net').lvl === 2 && lies(w).startsWith(kept) && kept);
  w.level = 2;
  w.free = true;
  for (const q of [['tank', 8, 0], ...[10, 11, 12, 13].map(c => ['gutter', c, 0])]) w.place(...q);
  w.free = false;
  check('N1n only level 3 answers the lever', w.lever() === 0 && lies(w));
  check('N1o a second one, for 900', !w.place('net', 4, 0).no && w.things.filter(t => t.k === 'net').length === 2);
  w.level = 1;
  for (let i = 0; i < 3; i++) (w.pass(4), w.liftNet(net(w)), w.dawn());
  check('N1p level 3 asks for the wheel', /wheel at level 2/.test(w.ask('net').no));
  w.level = 2;
  check('N1p level 3', w.ask('net').order);
  w.dawn();
  w.unveil();
  check('N1p both rise', w.things.filter(t => t.k === 'net').every(t => w.room(t) === 3) && w.craftOf('net').lvl === 3);
  /* the pot: any fish will do, three at most */
  w = mine();
  w.free = true;
  const { t: pot } = w.place('pot', 10, 0);
  w.bag = { bream: { n: 2, v: 80 }, eel: { n: 2, v: 120 } };
  check('N1q three fish wait', w.give(pot) === 3 && w.waits(pot).lacks.join() === 'potato');
  w.bag = { potato: { n: 1, v: 70 } };
  w.give(pot);
  check('N1q fish stew, of the cheapest', pot.mix.stew.n === 1 && pot.mix.stew.v === 170 && pot.has.bream === 1 && pot.has.eel === 1);
  /* arrangements take the net along */
  w = fishing();
  w.pass(4);
  w.keepLayout(0);
  w.remove(net(w));
  check('N1r a layout brings it back whole', !w.useLayout(0).no && lies(w) === 'bream,bream,eel' && !w.shed.length);
  /* the second pull of the day: a full net at noon, any fish after dark, and never behind the hook's back */
  w = fishing();
  w.pass(1);
  check('N1t one fish at noon waits', w.lifts(false) === 0 && w.lifts(true) === 1);
  w.pass(3);
  check('N1t a full net wants the lever', w.lifts(false) === 1);
  w.lever();
  check('N1t once lifted, it is time for bed', w.lifts(true) === 0);
  w.pass(4);
  check('N1t in the evening again', w.lifts(false) === 0 && w.lifts(true) === 1 && w.lever() === 1 && w.lifts(true) === 0);
  w = fishing(3, false);
  w.pass(4);
  check('N1t without a gutter the lever does nothing', w.lifts(true) === 0);
  w = fishing(2);
  w.pass(4);
  check('N1t level 2 is lifted by hand', w.lifts(true) === 0);
  w = fishing();
  w.parts.shaft = w.hook = true;
  w.pass(4);
  check('N1u the hook leaves the net', w.hooked() && w.drip() === 0 && w.lifts(true) === 1);
  check('N1u the lever still lifts it', w.lever() === 3 && w.lifts(true) === 0);
  /* a save from before */
  const old = mine().save();
  for (const k of ['craft', 'tide', 'scoops']) delete old[k];
  const y = F.make();
  y.load(old);
  check('N1s an old save', y.craftOf('net').lvl === 0 && y.scoop(false) === 'bream');
}
/* ---------- N3: feeding by hand, compost, and the trough ---------- */
{
  const animals = (house = 2, lvl = 3) => {
      const w = F.make();
      Object.assign(w, { raft: 'whole', level: 2, day: 20, coins: 5000, bag: {}, mats: { w: 20, l: 5, c: 5 } });
      w.free = w.open = true;
      check('N3 coop', !w.place('coop', 0, 0).no);
      w.house = house;
      if (lvl) check('N3 trough', !w.place('trough', 10, 0).no);
      w.free = w.open = false;
      if (lvl) w.craftOf('trough').lvl = lvl;
      return w;
    },
    trough = w => w.things.find(t => t.k === 'trough'),
    set = (w, L) => {
      w.free = w.open = true;
      for (const q of L) check('N3 set ' + q, !w.place(...q).no, w.why(...q));
      w.free = w.open = false;
    },
    fill = (w, n, k = 'wheat') => ((w.bag[k] = { n, v: n * F.VALUE[k] }), w.give(trough(w)));
  let w = animals();
  check('N3a three go in, a fourth does not', fill(w, 4) === 3 && w.bag.wheat.n === 1);
  w.pet(1);
  w.pet(2);
  w.dawn();
  check('N3a three sacks in the morning', trough(w).sacks === 3 && !trough(w).inside.length);
  check('N3a into the bag', w.takeSacks(trough(w)) === 3 && w.bag.compost.n === 3 && w.bag.compost.v === 60 && !trough(w).sacks);
  w = animals();
  fill(w, 3);
  w.pet(1);
  w.dawn();
  check('N3b one animal eats two', trough(w).sacks === 2 && trough(w).inside.length === 1);
  w = animals();
  fill(w, 3);
  w.dawn();
  check('N3b nobody petted, nobody eats', !trough(w).sacks && trough(w).inside.length === 3);
  /* the sacks go on by themselves, where water runs away from the trough */
  w = animals();
  set(w, [['tank', 14, 0], ['gutter', 13, 0], ['gutter', 12, 0]]);
  fill(w, 3);
  w.pet(1);
  w.pet(2);
  w.dawn();
  check('N3c water that runs towards the trough takes nothing away', trough(w).sacks === 3);
  /* a barrel upstairs, its line over the trough, falling into the gutter behind it */
  const beyond = end => {
    const w = animals();
    set(w, [['boards', 8, 1], ['tank', 8, 1], ['gutter', 10, 1], ['gutter', 11, 1], ...[12, 13, 14].map(c => ['gutter', c, 0]), ['radish', 12, 0], ['radish', 13, 0]]);
    if (end) set(w, [['crate', 15, 0]]);
    fill(w, 3);
    w.pet(1);
    w.pet(2);
    w.dawn();
    return w;
  };
  w = beyond(true);
  const bed = (w, c, s = 0) => w.at('floor', c, s);
  check('N3c the first two beds', bed(w, 12).rich && bed(w, 13).rich && !trough(w).sacks);
  check('N3c the third goes to the end', bed(w, 15).mix.compost.n === 1);
  w = beyond(false);
  check('N3c with nothing at the end it waits', trough(w).sacks === 1 && !Object.keys(w.piles).length);
  w.craftOf('trough').lvl = 2;
  trough(w).sacks = 1;
  bed(w, 12).rich = false;
  w.dawn();
  check('N3c not before level 3', trough(w).sacks === 1 && !bed(w, 12).rich);
  /* a double harvest, once */
  w = beyond(true);
  Object.assign(bed(w, 12), { age: 1 });
  w.bag = {};
  check('N3d two by hand', w.tend(bed(w, 12)).n === 2 && w.bag.radish.n === 2 && !bed(w, 12).rich);
  w = animals(0, 0);
  w.things = [];
  set(w, [['boards', 10, 1], ['tank', 10, 1], ['gutter', 12, 1], ['radish', 12, 1], ['gutter', 11, 0], ['gutter', 12, 0], ['crate', 13, 0]]);
  Object.assign(bed(w, 12, 1), { age: 1, rich: true });
  check('N3d two by the lever', w.lever() === 2 && bed(w, 13).n === 2 && !bed(w, 12, 1).rich);
  Object.assign(bed(w, 12, 1), { age: 1, bare: false });
  check('N3d and one the next time', w.lever() === 1);
  /* by hand into any bed */
  w.bag = { compost: { n: 2, v: 40 } };
  Object.assign(bed(w, 12, 1), { bare: false, wet: true, age: 0 });
  check('N3d by hand, also upstairs', w.tend(bed(w, 12, 1)).spread && bed(w, 12, 1).rich && w.bag.compost.n === 1);
  check('N3d one sack a bed', !w.spread(bed(w, 12, 1)) && w.bag.compost.n === 1);
  w.remove(bed(w, 12, 1));
  check('N3d a bed that goes gives it back', w.bag.compost.n === 2);
  /* by hand first */
  w = animals(1, 0);
  check('N3e not offered', !w.craftOf('trough').open && !!w.first('trough', w.next('trough')));
  w.day = 100;
  check('N3e not on day 100 either', !!w.first('trough', w.next('trough')) && !!w.why('trough', 12, 0));
  w.bag = { radish: { n: 9, v: 270 }, wheat: { n: 1, v: 14 } };
  check('N3f only who was petted', !w.feed(1).ate && w.bag.wheat.n === 1);
  w.pet(1);
  check('N3f the cheapest first', w.feed(1).ate === 'wheat' && !w.bag.wheat);
  check('N3f once a day', !w.feed(1).ate && w.bag.radish.n === 9);
  w.dawn();
  check('N3f one sack in the morning', w.finds.filter(f => f.k === 'compost').length === 1);
  w.collect(w.finds.findIndex(f => f.k === 'compost'));
  check('N3f into the bag', w.bag.compost.n === 1);
  w.pet(1);
  w.feed(1);
  check('N3f two days: not yet', !w.craftOf('trough').open);
  w.dawn();
  w.pet(1);
  const coins = w.coins;
  w.feed(1);
  check('N3f three days', w.craftOf('trough').open && w.coins === coins && !w.first('trough', w.next('trough')));
  const again = F.make();
  again.load(w.save());
  check('N3f and it stays open', again.craftOf('trough').open && !again.first('trough', again.next('trough')) && again.meals[1] === 1);
  /* two on one day: the second in the morning */
  w = animals(1, 0);
  for (let d = 0; d < 3; d++) {
    if (d) w.dawn();
    w.bag = { radish: { n: 3, v: 90 } };
    w.pet(1);
    w.scoop(false);
    w.feed(1);
  }
  check('N3f one idea at a time', w.craftOf('net').open && !w.craftOf('trough').open);
  w.dawn();
  check('N3f the other one tomorrow', w.craftOf('trough').open);
  /* fed by hand, then the trough */
  w = animals(1);
  w.pet(1);
  w.bag = { radish: { n: 1, v: 30 } };
  w.feed(1);
  fill(w, 3);
  w.dawn();
  check('N3g one more that night', trough(w).inside.length === 2 && trough(w).sacks === 1);
  /* what they give stays the same */
  const gifts = feed => {
    const w = animals(4);
    if (feed) fill(w, 3);
    for (let l = 1; l < 5; l++) w.pet(l);
    w.dawn();
    return w.finds.map(f => f.k).join() + w.egg;
  };
  check('N3h the same gifts', gifts(false) === gifts(true), gifts(true));
  /* levels */
  for (const lvl of [1, 2]) {
    w = animals(1, lvl);
    set(w, [['tank', 5 + 9, 0], ['gutter', 13, 0], ['gutter', 12, 0], ['crate', 9, 0]]);
    const F0 = w.solve(),
      r = w.roll('wheat', 14, 13, F0);
    check('Nd level ' + lvl + ' lets it pass', r.take?.k === 'crate' && r.to === 9, JSON.stringify(r.to));
    check('Nd out of the bag', fill(w, 5) === (lvl === 1 ? 1 : 3));
  }
  w.craftOf('trough').lvl = 3;
  check('Ne what is in it stays', trough(w).inside.length === 3 && w.roll('wheat', 14, 13, w.solve()).take?.k === 'crate');
  trough(w).inside.pop();
  check('Ne level 3 catches', w.roll('wheat', 14, 13, w.solve()).take === trough(w) && w.roll('flour', 40, 13, w.solve()).take?.k === 'crate');
  w = animals(1, 1);
  w.craftOf('trough').used = [18, 19];
  check('Nf one more day', w.first('trough', w.next('trough')) === 'Use it on 1 more day.' && !!w.ask('trough').no);
  /* the third machine */
  w = animals(1);
  set(w, [['net', 4, 0]]);
  w.craftOf('net').lvl = 3;
  w.pass(1);
  const was = JSON.stringify(w.save()),
    net = w.things.find(t => t.k === 'net');
  check('N1e a third has no room', w.why('net', 14, 0) !== '' && JSON.stringify(w.save()) === was);
  check('N1e one rests, with what is in it', !w.rest(net, () => w.place('trough', 14, 0)).no && w.shed[0] === net && net.inside.length === 1 && w.standing().length === 2 && w.coins === 4100);
  const stands = () => w.things.map(t => t.id).sort().join(),
    before = stands() + w.coins;
  check('N1e nothing happens when it does not fit', !!w.rest(trough(w), () => w.place('net', 26, 0)).no && stands() + w.coins === before);
  /* a machine that made room for what Tobi builds comes back when he is called off */
  {
    const w = F.make();
    w.makeWhole();
    w.open = true;
    w.level = 2;
    w.free = true;
    w.place('net', 2, 0);
    w.place('net', 8, 0);
    w.open = w.free = false;
    Object.assign(w, { coins: 1000, mats: { w: 9 } });
    w.craftOf('trough').open = true;
    w.craftOf('trough').lvl = 0;
    const old = w.things.find(t => t.k === 'net');
    old.inside = [{ k: 'eel', v: 60 }];
    const go = () => w.ask('trough', w.things.length && [...Array(26).keys()].find(c => !w.why('trough', c, 0, old)));
    check('N1e Tobi builds the third while one rests', !!go().no && !w.rest(old, go).no && w.standing().length === 1 && w.coins === 700);
    w.order.rests = old.id;
    check('N1e called off: it is back with its fish', w.cancel() && w.standing().length === 2 && !w.shed.length && old.inside.length === 1 && w.coins === 1000);
  }
  /* the ready rafts */
  for (const id of ['grower', 'grower-angler']) {
    const w = F.make();
    check('N3 raft ' + id, !F.example(w, id).length);
    w.lever();
    for (let l = 1; l < 5; l++) w.pet(l);
    w.dawn();
    check('N3 the circle closes ' + id, w.things.filter(t => t.rich).length >= 3 && !Object.keys(w.piles).length);
  }
  /* on the rafts of the ways to live the water reaches everything, except what a step gives to the can */
  const CAN = { 'grower-angler': '23,24,25' };
  for (const { id, steps } of F.RAFTS.filter(r => r.when === 'Ways')) {
    const w = F.make();
    F.example(w, id);
    const fed = w.solve().fed,
      idle = w.things.filter(t => F.KINDS[t.k].layer === 'lane' && fed.get(t.s + ',' + t.c)?.by !== 'water');
    check('every gutter carries water ' + id, !idle.length, idle.map(t => t.c + '.' + t.s).join());
    w.dawn();
    const dry = w.things.filter(t => F.KINDS[t.k].bed && !t.wet).map(t => t.c).sort((a, b) => a - b).join();
    check('every bed is wet at dawn ' + id, dry === (CAN[id] || ''), dry);
    check('the can is named ' + id, !CAN[id] || steps.join().includes('watering can'));
  }
  const pure = ['grower', 'angler', 'cook', 'trader'].map(id => F.income(id)),
    mixed = ['grower-angler', 'cook-angler', 'cook-grower', 'trader-grower', 'trader-angler', 'trader-cook'].map(id => F.income(id));
  check('Na the pure ones', Math.max(...pure) / Math.min(...pure) <= 1.2, pure.join());
  check('Na the best mixture', Math.max(...mixed) <= Math.max(...pure) * 1.1, mixed.join());
}
/* ---------- N4: a guest by hand, then the long table ---------- */
{
  const V = F.VALUE;
  const inn = (lvl = 3) => {
    const w = F.make();
    w.makeWhole();
    w.things = [];
    w.piles = {};
    Object.assign(w, { free: true, open: true, level: 3, bag: {} });
    w.place('table', 10, 0);
    w.craftOf('table').lvl = lvl;
    w.open = w.free = false;
    w.coins = 0;
    return w;
  };
  const table = w => w.things.find(t => t.k === 'table'),
    put = (w, ...L) => (L.forEach(k => (w.bag[k] = { n: (w.bag[k]?.n || 0) + 1, v: (w.bag[k]?.v || 0) + V[k] })), w.give(table(w))),
    guests = w => w.events.filter(e => e.e === 'dine').flatMap(e => e.ate);
  let w = inn();
  check('N4a three on the table', put(w, 'soup', 'stew', 'chowder') === 3 && !Object.keys(w.bag).length);
  w.pass(2);
  check('N4a nobody before the lamps', !guests(w).length && table(w).inside.length === 3);
  w.light();
  check('N4a three guests at half as much again', guests(w).length === 3 && w.coins === V.soup * 1.5 + V.stew * 1.5 + V.chowder * 1.5 && !table(w).inside.length, w.coins);
  w = inn();
  put(w, 'soup', 'soup', 'soup');
  w.light();
  check('N4b once and a half, twice a tenth', guests(w).map(g => g.v).join() === [135, 99, 99].join(), guests(w).map(g => g.v).join());
  put(w, 'stew');
  w.pass(4);
  check('N4b no more guests than chairs', guests(w).length === 3 && table(w).inside.length === 1);
  w.dawn();
  check('N4b what was left stays for tomorrow', table(w).inside.length === 1);
  w.light();
  check('N4b and then it counts as the first again', guests(w).at(-1).v === 255);
  /* only dishes */
  w = inn();
  w.free = w.open = true;
  for (const [k, c, s] of [['boards', 13, 1], ['tank', 15, 1], ['gutter', 14, 0], ['gutter', 13, 0], ['gutter', 15, 0], ['crate', 9, 0]]) w.place(k, c, s);
  w.free = w.open = false;
  let r = w.roll('radish', 30, 14, w.solve());
  check('N4c a raw radish goes past', r.take?.k === 'crate' && r.to === 9, JSON.stringify(r.to));
  check('N4c nor out of the bag', put(w, 'radish', 'jam') === 0 && put(w, 'custard') === 1);
  /* different ones first, and two tables share one evening */
  w = inn();
  put(w, 'stew', 'stew', 'stew', 'soup', 'chowder');
  check('N4 as many different ones as there are', table(w).inside.map(g => g.k).sort().join() === 'chowder,soup,stew' && w.bag.stew.n === 2);
  w = inn();
  w.free = w.open = true;
  w.place('table', 2, 0);
  w.free = w.open = false;
  for (const t of w.things) t.inside.push({ k: 'soup', v: V.soup });
  w.light();
  check('N4 two tables, one evening', guests(w).map(g => g.v).join() === '135,99');
  /* the pot beside it */
  const beside = lvl => {
    const w = inn(lvl);
    w.free = w.open = true;
    w.place('pot', 9, 0);
    w.free = w.open = false;
    w.bag = { radish: { n: 3, v: 90 }, kelp: { n: 3, v: 15 } };
    w.give(w.at('floor', 9, 0));
    return w;
  };
  w = beside(3);
  check('N4 one of each from the pot', table(w).inside.length === 1 && w.at('floor', 9, 0).n === 2);
  w.light();
  check('N4 the others fill the empty chairs', guests(w).length === 3 && !w.at('floor', 9, 0).n && !w.at('floor', 9, 0).v);
  for (const l of [1, 2]) {
    w = beside(l);
    w.light();
    check('Nd level ' + l + ': the pot keeps its own', !guests(w).length && w.at('floor', 9, 0).n === 3 && put(w, 'soup', 'stew', 'stew') === (l === 1 ? 1 : 3));
  }
  /* by hand first */
  w = F.make();
  w.makeWhole();
  Object.assign(w, { bag: {}, day: 100 });
  w.light();
  check('Nc not offered', !w.craftOf('table').open && !!w.first('table', w.next('table')) && !w.caller() && !w.serve());
  for (let d = 0; d < 3; d++) {
    w.dawn();
    w.bag = { soup: { n: 2, v: 180 }, stew: { n: 1, v: 170 } };
    check('Nc not by day', !w.serve());
    w.light();
    const coins = w.coins,
      got = w.serve();
    check('Nc the dearest dish, half as much again', got.k === 'stew' && w.coins - coins === 255 && !w.bag.stew);
    check('Nc one an evening', !w.serve() && w.bag.soup.n === 2);
    check('Nc open after three evenings ' + d, w.craftOf('table').open === (d === 2));
  }
  const again = F.make();
  again.load(w.save());
  check('Nc and it stays open', again.craftOf('table').open && !again.first('table', again.next('table')) && again.hosted && again.menu.stew === 1);
  /* it grows by being used */
  w = inn(1);
  for (let d = 0; d < 3; d++) {
    check('Nf not yet ' + d, !!w.first('table', w.next('table')));
    put(w, 'soup');
    w.dawn();
  }
  check('Nf after three days', !w.first('table', w.next('table')));
  /* the ready rafts */
  for (const id of ['cook', 'cook-angler', 'cook-grower']) {
    const w = F.make();
    check('N4 raft ' + id, !F.example(w, id).length);
    let best = 0;
    for (let d = 0; d < 3; d++) {
      w.lever();
      w.pet(1);
      w.light();
      best = Math.max(best, Object.keys(w.menu).length);
      w.dawn();
    }
    check('N4 its evenings are varied ' + id, best >= (id === 'cook-grower' ? 2 : 3) && !Object.keys(w.piles).length, best + JSON.stringify(w.piles));
  }
}
/* ---------- N5: small orders by hand, then the cargo boom ---------- */
{
  const V = F.VALUE,
    order = (want, pay = 100, mat = 'g') => ({ to: 'Fernwick', want, pay, mat });
  /* two booms under one line that runs to the right, and a crate where it ends */
  const quay = (lvl = 3, booms = [12, 16]) => {
    const w = F.make();
    w.makeWhole();
    w.things = [];
    w.piles = {};
    Object.assign(w, { free: true, open: true, level: 4, bag: {} });
    w.craftOf('boom').lvl = lvl;
    for (const [k, c, s] of [['boards', 6, 1], ['tank', 6, 1], ...Array.from({ length: 11 }, (_, i) => ['gutter', 7 + i, 0]), ...booms.map(c => ['boom', c, 0]), ['crate', 18, 0]]) {
      const r = w.place(k, c, s);
      if (r.no) throw new Error(k + c + ': ' + r.no);
    }
    w.open = w.free = false;
    w.coins = 0;
    w.mats = {};
    return w;
  };
  const booms = w => w.things.filter(t => t.k === 'boom'),
    put = (w, k, n) => (w.bag[k] = { n: (w.bag[k]?.n || 0) + n, v: (w.bag[k]?.v || 0) + V[k] * n }),
    goods = w => Object.values(w.bag).reduce((a, q) => a + q.n, 0) + w.things.reduce((a, t) => a + (t.inside?.length || 0) + (t.n || 0), 0);
  let w = quay();
  let [a, b] = booms(w);
  a.order = order({ potato: 6 });
  let F0 = w.solve(),
    r = w.roll('radish', 30, 8, F0);
  check('N5a a radish rolls on', r.take?.k === 'crate', JSON.stringify(r.to));
  r = w.roll('potato', 70, 8, F0);
  check('N5a a potato is taken in the middle of the line', r.take === a, JSON.stringify(r.to));
  for (let i = 0; i < 6; i++) a.inside.push({ k: 'potato', v: 70 });
  check('N5a when it has them all, the next one rolls on', w.roll('potato', 70, 8, F0).take?.k === 'crate' && w.full(a));
  for (const l of [1, 2]) {
    const w = quay(l);
    booms(w)[0].order = order({ potato: l === 1 ? 2 : 6 });
    check('Nd boom level ' + l + ' takes nothing by itself', w.roll('potato', 70, 8, w.solve()).take?.k === 'crate');
    put(w, 'potato', 7);
    check('Nd but out of the bag', w.give(booms(w)[0]) === (l === 1 ? 2 : 6) && w.full(booms(w)[0]));
  }
  /* another order: what was loaded comes back */
  w = quay();
  [a] = booms(w);
  put(w, 'potato', 4);
  a.offers = [order({ potato: 6 }), order({ radish: 6 }), order({ eel: 6 })];
  check('N5b picked', w.pickOrder(a, 0) && w.give(a) === 4 && !w.bag.potato);
  check('N5b swapped, and four are in the bag', w.pickOrder(a, 1) && w.bag.potato.n === 4 && w.bag.potato.v === 280 && !a.inside.length && a.order.want.radish === 6 && !w.coins);
  check('N5b and there and back again', w.pickOrder(a, 0) && w.give(a) === 4);
  /* one voyage for both, paid once, and the page may close on the way */
  w = quay();
  [a, b] = booms(w);
  a.order = order({ potato: 6 }, 670, 'g');
  b.order = order({ radish: 6 }, 290, 'c');
  put(w, 'potato', 6);
  check('N5c nothing to sail for yet', !!w.depart().no && !w.trip);
  w.give(a);
  put(w, 'radish', 6);
  w.give(b);
  check('N5c off she goes with both', w.depart().trip.load.length === 2 && w.sail && !a.inside.length && !b.order && !w.coins);
  check('N5c not twice at once', !!w.depart().no);
  w.voyage(0.6);
  check('N5c not there yet', !w.coins && !!w.trip);
  const later = F.make();
  later.load(JSON.parse(JSON.stringify(w.save())));
  for (const [name, w2] of [['N5c', w], ['N5d after closing the page', later]]) {
    w2.voyage(0.5);
    w2.voyage(5);
    w2.dawn();
    check(name + ' paid once', w2.coins === 960 && w2.mats.g === 1 && w2.mats.c === 1 && !w2.trip && !w2.sail, w2.coins + JSON.stringify(w2.mats));
    check(name + ' three new ones on each', booms(w2).every(t => t.offers.length === 3 && !t.order));
  }
  w = quay();
  [a] = booms(w);
  a.order = order({ kelp: 1 }, 10);
  w.sail = true;
  put(w, 'kelp', 1);
  w.give(a);
  w.depart();
  w.dawn();
  check('N5c a night brings her home, and she goes on as before', w.coins === 10 && w.sail);
  /* she never takes away what has not been loaded: a boom that waits keeps its order */
  w = quay();
  [a, b] = booms(w);
  a.order = order({ potato: 1 });
  b.order = order({ potato: 6 });
  put(w, 'potato', 3);
  (w.give(a), w.give(b), w.depart(), w.voyage(1));
  check('N5 the other one waits', b.inside.length === 2 && b.order.want.potato === 6);
  /* offers: two that can be filled, a fair price, the same after a load */
  for (const id of ['trader', 'trader-angler', 'trader-grower', 'trader-cook']) {
    const w = F.make();
    check('N5 raft ' + id, !F.example(w, id).length);
    let kinds = new Set();
    for (let d = 0; d < 12; d++) {
      w.dropOrder(booms(w)[0]);
      const L = w.offers(booms(w)[0]);
      check('N5 offers of ' + id, L.length === 3 && L.filter(w.doable).length >= 2 && L.every(o => w.size(o) === 6 && Object.keys(o.want).length < 3 && ['g', 'c', 't'].includes(o.mat)), JSON.stringify(L));
      check('N5 three different ones ' + id, new Set(L.map(o => JSON.stringify(o.want))).size === 3, JSON.stringify(L));
      check('N5 three fifths more ' + id, L.every(o => 'jam' in o.want || 'custard' in o.want || Math.abs(o.pay - Object.entries(o.want).reduce((s, [k, n]) => s + V[k] * n, 0) * 1.6) <= 2.5), JSON.stringify(L));
      for (const o of L) for (const k in o.want) kinds.add(k);
      w.dawn();
    }
    check('N5 they change ' + id, kinds.size >= 5, [...kinds].join());
    /* and one is full within two days by the lever alone */
    const w2 = F.make();
    F.example(w2, id);
    const seen = [];
    for (let d = 0; d < 6; d++) (w2.lever(), w2.pass(2), w2.lever(), seen.push(booms(w2).reduce((n, t) => n + t.inside.length, 0)), w2.dawn());
    check('N5 it fills ' + id, Math.max(...seen) >= 6, seen.join());
  }
  /* a pot beside a boom hands over what was ordered */
  w = quay(3, [12]);
  w.free = true;
  w.place('pot', 11, 0);
  booms(w)[0].order = order({ soup: 2 });
  put(w, 'radish', 3);
  put(w, 'kelp', 3);
  w.give(w.at('floor', 11, 0));
  check('N5 the pot serves the order first', booms(w)[0].inside.length === 2 && w.at('floor', 11, 0).n === 1);
  /* by hand first */
  w = F.make();
  w.makeWhole();
  Object.assign(w, { bag: {}, day: 100, coins: 0 });
  check('Nc no one asks before he has a harvest', !w.smallOrder());
  w.stats.picked = 1;
  w.free = w.open = true;
  if (!w.count('radish')) w.place('radish', 5, 0);
  w.free = w.open = false;
  for (let d = 0; d < 3; d++) {
    w.dawn();
    const o = w.small;
    check('Nc two things are asked for ' + d, !!o && w.size(o) === 2 && w.doable(o) && !o.mat);
    check('Nc not with an empty bag', !!w.depart(true).no && !w.carries(o));
    for (const [k, n] of Object.entries(o.want)) put(w, k, n + 1);
    const coins = w.coins;
    check('Nc under way with it', !!w.depart(true).trip && !w.small && !w.smallOrder());
    check('Nc one kind stays', Object.keys(o.want).every(k => w.bag[k].n === 1));
    w.voyage(1);
    check('Nc paid', w.coins - coins === o.pay && !w.smallOrder());
    w.bag = {};
    check('Nc offered after three voyages ' + d, w.craftOf('boom').open === (d === 2));
  }
  /* it grows by being used */
  w = quay(1, [12]);
  for (let d = 0; d < 3; d++) {
    check('Nf the boom, not yet ' + d, !!w.first('boom', w.next('boom')));
    [a] = booms(w);
    a.order = order({ radish: 2 });
    put(w, 'radish', 2);
    (w.give(a), w.depart(), w.voyage(1), w.dawn());
  }
  check('Nf the boom, after three days', !w.first('boom', w.next('boom')));
  /* Nb: all four machines full, and the arrangement changes there and back */
  for (const [k1, k2] of [['boom', 'net'], ['boom', 'table'], ['boom', 'trough']]) {
    const w = quay(3, [12]);
    w.free = w.open = true;
    const no = w.place(k2, k2 === 'net' ? 8 : 20, 0).no;
    if (no) throw new Error(k2 + no);
    booms(w)[0].order = order({ potato: 6 });
    put(w, 'potato', 5);
    w.give(booms(w)[0]);
    const t2 = w.things.find(t => t.k === k2);
    t2.inside = [{ k: k2 === 'net' ? 'eel' : k2 === 'table' ? 'stew' : 'wheat', v: 1 }];
    const n = goods(w);
    w.keepLayout(0);
    w.shelve(booms(w)[0]);
    w.shelve(t2);
    w.keepLayout(1);
    w.useLayout(0);
    check('Nb nothing lost ' + k2, goods(w) === n && booms(w)[0]?.inside.length === 5 && booms(w)[0].order.want.potato === 6, goods(w) + ' of ' + n);
    w.useLayout(1);
    w.useLayout(0);
    check('Nb nor the second time ' + k2, goods(w) === n && booms(w).length === 1);
  }
  /* saves from before */
  const old = F.make().save();
  for (const k of ['trip', 'small', 'brought', 'asked']) delete old[k];
  const w3 = F.make();
  w3.load(old);
  w3.dawn();
  check('N5 an older save opens', w3.trip === null && w3.asked >= 0);
}
console.log(`${all - bad} of ${all} checks passed`);
process.exit(bad ? 1 : 0);
