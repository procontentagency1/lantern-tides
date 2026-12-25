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
  for (const d of F.DISHES)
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
  check('P3 a potato has two partners', w.waits(t).lacks.join() === 'clam,oil');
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
console.log(`${all - bad} of ${all} checks passed`);
process.exit(bad ? 1 : 0);
