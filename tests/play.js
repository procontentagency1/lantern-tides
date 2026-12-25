/* Somebody plays the game for weeks, in minutes: node tests/play.js [days] [styles...] [--runs 3] [--seed 1]
     node tests/play.js                 28 days, every style, four at a time
     node tests/play.js 14 saver spender friend --runs 3      newcomers, three games each: the middle one and the spread
     node tests/play.js 60 cook         one style for longer;  V=1 prints every day
   The player below knows only what the screen offers: he presses the real buttons, walks, waters, waits for the fish, sails, and sleeps, all in the
   game itself and on its own clock (tests/clock.js). Only his ways on foot are shortened: he stands there at once, and the time it takes goes by.
   Told at the end: coins day by day, what bought and what never seen, energy, and everything that went wrong. Numbers for docs/FARM.md, 7 and 8. */
'use strict';
const { chromium } = require('playwright'),
  http = require('http'),
  fs = require('fs'),
  path = require('path'),
  CLOCK = require('./clock.js').install;
const ROOT = path.join(__dirname, '..');

/* what each of them likes: how he spends a day. fish: how many hours; cook: makes dishes; grow: how much field; goes: how often to other shores; till: when he sleeps */
const STYLES = {
  grower: { path: 'grower', fish: 0, cook: 0, grow: 1, goes: 0.3, till: 21 },
  angler: { path: 'angler', fish: 1, cook: 0, grow: 0.4, goes: 0.5, till: 24.5 },
  cook: { path: 'cook', fish: 0.2, cook: 1, grow: 1, goes: 0.5, till: 22 },
  trader: { path: 'trader', fish: 0.3, cook: 0.3, grow: 0.8, goes: 0.8, till: 23 },
  easy: { path: '', fish: 0.1, cook: 0.2, grow: 0.5, goes: 0.15, till: 18, lazy: 1 }, // plays an hour here and there, and forgets things
  /* The five above play as if they knew everything: how rich one can get at best. The three below have played Stardew and open this game for the first
     time (docs/PLAN.md, A0): they bring its habits, learn only what the screen shows them, make mistakes, forget, and grow tired of the same day.
     How often they do is a guess, until it is set beside Ardy's own play. */
  saver: { human: 'saver', path: '', fish: 0.3, cook: 0.2, grow: 1, goes: 0.3, till: 21 },
  spender: { human: 'spender', path: '', fish: 0.2, cook: 0.3, grow: 0.7, goes: 0.4, till: 22 },
  friend: { human: 'friend', path: '', fish: 0.2, cook: 0.5, grow: 0.6, goes: 0.4, till: 21 },
};
/* how often a newcomer slips */
const SLIPS = { forget: 0.12, seeds: 0.1, late: 0.1, short: 0.15, bored: 3 };

/* ---------- in the page ---------- */
async function live({ days, style, seed, slips }) {
  style = { ...style };
  /* the same number, the same game: every throw of the dice from here on, the game's own too */
  let dice = seed >>> 0;
  Math.random = () => {
    let t = (dice = (dice + 0x6d2b79f5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const human = style.human,
    lucky = p => Math.random() < p,
    S = () => DAY.state,
    log = { days: [], bought: [], wrong: [], seen: {}, first: {}, titles: {}, income: {}, items: {}, forgot: 0, mistakes: 0, short: 0, bored: [], learned: {} }, // prettier-ignore
    /* what a newcomer believes and has yet to find out */
    knows = k => !human || log.learned[k] != null,
    learn = k => (log.learned[k] ??= S().n),
    has = k => DAY.has(k),
    DISHES = TABLES.DISHES,
    WALK = 260, // pixels in a second, at a run
    wrong = s => log.wrong.push(`day ${S().n}, ${world.hour.toFixed(1)}: ${s}`);
  window.addEventListener('error', e => wrong('error: ' + e.message));
  const title = () => $('mBody').querySelector('h2')?.textContent.trim().slice(0, 40) || '';
  const shut = () => {
    if ($('modal').hidden) return;
    const t = title().replace(/\d+/g, 'n');
    log.titles[t] = (log.titles[t] || 0) + 1;
    closeModal();
  };
  /* time goes by; letters that come meanwhile are read and put away, talks go on by a tap */
  async function pass(sec, until) {
    const end = performance.now() + sec * 1000;
    while (performance.now() < end - 1) {
      await CLOCK.run(end - performance.now(), () => !$('modal').hidden || STORY.talking || until?.(), false);
      if (until?.()) return true;
      if (!$('modal').hidden) shut();
      if (STORY.talking) {
        const q = document.querySelector('#talk [data-i]'); // an answer has to be chosen: the first one
        STORY.tap({ target: q });
      }
    }
    return false;
  }
  const press = a => {
    const b = $('mBody').querySelector(`[data-a="${a}"]`);
    if ($('modal').hidden || !b || b.disabled) return false;
    b.click();
    return true;
  };
  let tonight = style.till; // a newcomer now and then stays out, or has only a little time
  const awake = () => world.hour < tonight && !fadeAction;
  const calm = () => pass(20, () => !HERO.acting && !trip && !fadeAction);
  /* to a place: the quay, a room, or the deck */
  async function to(x, { on = 'ship', room = null } = {}) {
    const far = player.on === on && player.room === room ? Math.abs(x - player.x) : 500;
    stopTrip();
    HERO.cancel?.();
    Object.assign(player, {
      on,
      room,
      x,
      vx: 0,
      vy: 0,
      st: 'walk',
      y: room ? roomY(room) : DECK,
      ground: true,
      back: false,
    });
    await pass(Math.max(0.05, far / WALK));
  }
  /* what is offered here, if it is what he came for */
  async function here(what) {
    const o = nearbyAction();
    if (!o || (what && !what.test(o.s))) return false;
    perform(o);
    await pass(0.1);
    await calm();
    return true;
  }
  const room = t => ship.rooms.find(r => r.t === t);
  const buy = (n, k) => (log.bought.push([S().n, n, k]), S().coins);
  const count = f => {
    const was = S().coins;
    f();
    return S().coins - was;
  };
  const earn = (k, n) => n > 0 && (log.income[k] = (log.income[k] || 0) + n);

  /* ---------- eating ---------- */
  const NEEDS = 6; // below this he does not begin anything
  function eat() {
    while (S().energy < 18) {
      const L = Object.keys(S().inv).filter(k => DAY.ITEMS[k].eat && !keep(k)).sort((a, b) => DAY.ITEMS[a].sell / DAY.ITEMS[a].eat - DAY.ITEMS[b].sell / DAY.ITEMS[b].eat); // prettier-ignore
      if (!L.length) break;
      DAY.bag();
      press('pick ' + L[0]);
      if (!press('eat ' + L[0])) break;
      closeModal();
    }
    if (!$('modal').hidden) closeModal();
    return S().energy >= NEEDS;
  }
  /* how many he keeps, because somebody or something waits for them */
  function reserve(k) {
    let n = 0;
    const want = (m = 0) => (n += m);
    if (S().kitchen === 0) want({ wood: 4, scrap: 2 }[k]);
    if (!S().page) want({ mushroom: 2, kelp: 2, radish: 3, stew: 1 }[k]);
    if (S().raft?.st === 0) want(RAFT.NEED[k]);
    if (S().raft?.st === 2 && !S().hen) want(HEN.NEED[k]);
    if (BOARD.open()) for (const o of BOARD.notes()) if (o.k === k) want(o.n);
    if (S().page) {
      if (S().oven?.st === 0) want(OVEN.NEED[k]);
      for (const p in BEACON.PAGES) if (!BEACON.whole(p)) for (const [i, [q, m]] of BEACON.list(p).entries()) if (q === k) want(m - BEACON.got(p)[i]); // prettier-ignore
    }
    if (k === 'log' && !S().isle?.bridge) want(6);
    if (style.cook > 0.5 && S().kitchen === 3 && Object.values(DISHES).some(D => D[k])) want(4);
    return n;
  }
  const keep = k => has(k) <= reserve(k);

  /* ---------- the garden ---------- */
  const gain = c => (DAY.ITEMS[c].sell * DAY.YIELD[c] * (DAY.AGAIN[c] ? 1 + Math.min(DAY.AGAIN[c].times - 1, (28 - DAY.CROPS[c]) / DAY.AGAIN[c].nights) : 1) - (DAY.ITEMS['s_' + c].buy || 0)) / (DAY.CROPS[c] + (DAY.AGAIN[c] ? 10 : 0)); // prettier-ignore
  async function garden() {
    const F = [];
    const forgot = human && lucky(slips.forget); // he harvests what he sees, and walks past the dry beds
    if (forgot) log.forgot++;
    for (const r of ship.rooms.filter(r => r.t === 'greenhouse')) F.push([r, S().beds]);
    if (S().raft?.field) F.push([RAFT.plot(), S().raft.field]);
    for (const [r, B] of F) {
      if (!B.some(b => b && !b.w) && !(B.some(b => !b) && Object.keys(S().inv).some(k => DAY.ITEMS[k].seed))) continue;
      await (r.beds ? to(RAFT.LEFT + 60) : to(roomX(r) + 160, { room: r }));
      for (let i = 0; i < 40; i++) {
        const ripe = B.some(DAY.ripe),
          dry = !forgot && B.some(b => b && !DAY.ripe(b) && !b.w),
          seed = B.some(b => !b) && Object.keys(S().inv).find(k => DAY.ITEMS[k].seed);
        if (!ripe && !(dry || seed)) break;
        if (!ripe && !eat()) break;
        const was = JSON.stringify(B);
        if (ripe || dry) DAY.work(r);
        else
          DAY.work(
            r,
            B.findIndex(b => !b),
            seed,
          );
        await pass(0.3);
        await pass(40, () => !HERO.acting && !trip);
        shut();
        if (JSON.stringify(B) === was) {
          if (ripe && B.filter(DAY.ripe).every(b => !BAG.room(b.c, DAY.YIELD[b.c]))) break; // no room in the bag
          if (S().energy >= NEEDS && i > 2) {
            wrong(
              `the garden stands still: ${ripe ? 'harvest' : dry ? 'water' : 'sow'} ${JSON.stringify([was, player.on, player.room?.t, player.x | 0, player.y | 0, player.st, trip, HERO.doing, $('modal').hidden, S().energy])}`,
            );
            break;
          }
        }
      }
    }
  }

  /* ---------- the town ---------- */
  const door = async (who, f) => {
    if (world.hour < 8 || world.hour > 17) return false;
    await to(TOWN.doors[who]?.x ?? 0, { on: 'land' });
    await pass(3); // through the door and back
    shut();
    f();
    shut();
    return true;
  };
  function sell(who) {
    DAY.people[who === 'salma' ? 'salma' : 'trade'](who, false);
    if ($('modal').hidden) return; // a talk came first
    for (let i = 0; i < 40; i++) {
      press('tab sell');
      const k = [...$('mBody').querySelectorAll('[data-a^="pick "]')].map(b => b.dataset.a.slice(5)).find(k => !keep(k) && !(style.cook > 0.5 && who !== 'salma' && DAY.ITEMS[k].dish && S().page) && !(knows('fresh') && i < 20 && (S().day.sold?.[k] || 0) >= (DAY.ITEMS[k].fish ? DAY.FRESH : k in TABLES.CROPS ? TABLES.PLENTY : 1e9))); // prettier-ignore
      if (!k) break;
      if (human && DAY.ITEMS[k].fish && (S().day.sold?.[k] || 0) >= DAY.FRESH) learn('fresh'); // the price has just halved before his eyes
      press('pick ' + k);
      const kind = DAY.ITEMS[k].fish ? 'fish' : DAY.ITEMS[k].dish ? 'dishes' : DAY.CROPS[k] ? 'crops' : ['egg', 'custard', 'dew'].includes(k) ? 'hen' : 'found'; // prettier-ignore
      const n = count(() => {
        if (!reserve(k) && press('sellall ' + k)) return;
        while (!keep(k) && press('sell ' + k)) press('pick ' + k);
      });
      if (n <= 0) {
        wrong(`${k} cannot be sold: ${$('mBody').textContent.slice(0, 200)}`);
        break;
      }
      earn(kind, n);
      log.items[k] = (log.items[k] || 0) + n;
    }
  }
  const beds = () => S().beds.length + (S().raft?.field?.length || 0);
  function seeds() {
    const have = Object.keys(S().inv).filter(k => DAY.ITEMS[k].seed).reduce((n, k) => n + has(k), 0),
      free = [...S().beds, ...(S().raft?.field || [])].filter(b => !b || (DAY.ripe(b) && !DAY.AGAIN[b.c]) || DAY.CROPS[b.c] - b.d <= 1).length,
      want = Math.round(Math.min(free, beds() * style.grow)) - have; // prettier-ignore
    press('tab buy');
    for (let i = 0; i < want; i++) {
      const L = DAY.packets().filter(k => DAY.ITEMS[k].buy <= S().coins - (S().kitchen === 0 ? 40 : 0)).sort((a, b) => gain(DAY.ITEMS[b].seed) - gain(DAY.ITEMS[a].seed)); // prettier-ignore
      /* what the harvest book and the beacon still lack goes first, then what pays */
      let k = L.find(k => !S().harvest?.[DAY.ITEMS[k].seed] && !has(k) && ![...S().beds, ...(S().raft?.field || [])].some(b => b?.c === DAY.ITEMS[k].seed)) || L[(i / 3) % Math.min(3, L.length) | 0]; // prettier-ignore
      if (human && !knows('many crops')) k = L[0]; // "plant the best one", as in the game he knows
      if (human && k && lucky(slips.seeds)) (log.mistakes++, (k = L[(Math.random() * L.length) | 0]));
      if (!k) break;
      press('pick ' + k);
      if (!press('buy ' + k)) break;
    }
    if (OVEN.whole() && style.cook > 0.5) for (let i = 0; i < 6 && has('flour') < 6; i++) press('pick flour') && press('buy flour'); // prettier-ignore
  }
  async function town() {
    if (!VOYAGE.here(PORTS[2])) return;
    /* the board first: it pays best */
    if (BOARD.open())
      for (const o of [...BOARD.notes()]) {
        const q = PEOPLE.lives.find(q => q.id === o.id);
        if (o.far || !BOARD.has(o) || !q) continue;
        await to(q.x, { on: 'land' });
        const was = S().coins;
        BOARD.offer(q)?.f();
        earn('board', S().coins - was);
        await pass(1.5);
      }
    await door('marisol', () => {
      if (S().kitchen === 3 && !S().gift && has('stew')) {
        DAY.people.trade('marisol', false);
        if (!press('gift')) wrong('Marisol does not take the stew');
        log.first.gift ??= S().n;
        shut();
      }
      sell('marisol');
      seeds();
    });
    await door('tobi', () => {
      if (S().kitchen === 0) {
        DAY.people.tobi();
        if (press('go') || (S().coins >= 110 && press('fill') && press('go'))) buy('kitchen', 40);
        return;
      }
      for (const q of RAFT.jobs()) {
        DAY.people.trade('tobi', false);
        if (press('job ' + q.k)) buy(q.name, q.need.coins || 0);
        shut();
      }
      /* what a work lacks in wood and metal, when there are coins enough */
      const q = RAFT.jobs().find(q => S().coins > (q.need.coins || 0) + 80);
      if (!q) return;
      DAY.people.trade('tobi', false);
      press('tab buy');
      for (const k of ['wood', 'scrap']) for (let i = 0; i < 12 && has(k) < (q.need[k] || 0) && S().coins > (q.need.coins || 0) + 30; i++) press('pick ' + k) && press('buy ' + k); // prettier-ignore
      shut();
      DAY.people.trade('tobi', false);
      if (press('job ' + q.k)) buy(q.name, q.need.coins || 0);
    });
    if (HEN.sells() && S().coins >= HEN.PRICE + 20) {
      HEN.shop();
      if (press('take fog') || press('take biscuit') || press('take dandelion')) buy('hen', HEN.PRICE);
      shut();
    }
    if (S().page) {
      await to(1505, { on: 'land' });
      if (human) learn('many crops'); // the beacon's page asks for more than one kind
      BEACON.guild();
      for (const p in BEACON.PAGES) {
        press('tab ' + p);
        for (let i = 0; i < 5; i++) press(`put ${p}-${i}`);
        if (/page complete/.test(title())) {
          log.first[p] ??= S().n;
          shut();
          BEACON.guild();
        }
      }
      if (style.path && BEACON.mayChoose() && !BEACON.path()) {
        press('tab path');
        if (!press('path ' + style.path)) wrong('the path cannot be chosen');
        else log.first.path ??= S().n;
      }
      shut();
    }
    if (!style.lazy) {
      await to(PARK.X.bed - 36, { on: 'land' });
      await here(/^Water/);
      await to(PARK.X.bed + 34, { on: 'land' });
      if (has('posy') < 3) await here(/posy/);
    }
    if (CONTEST.due?.()) {
      await to(CONTEST.TABLE, { on: 'land' });
      earn(
        'contest',
        count(() => CONTEST.prize()),
      );
      shut();
    }
  }
  /* what a newcomer does that an optimiser never would */
  async function habits() {
    if (human === 'spender' && S().n % 2 === 0)
      await door('marisol', () => {
        DAY.people.trade('marisol', false);
        press('tab home');
        const b = [...$('mBody').querySelectorAll('[data-a^="pick "]')];
        if (!b.length) return;
        b[(Math.random() * b.length) | 0].click();
        const buyIt = [...$('mBody').querySelectorAll('[data-a^="home "]')].find(q => !q.disabled);
        if (!buyIt) return;
        const was = S().coins;
        buyIt.click();
        if (S().coins < was) buy('furniture', was - S().coins);
      });
    if (human === 'friend') {
      /* whoever would be glad of something in the bag; the same face as yesterday first */
      const spare = Object.keys(S().inv).filter(k => !keep(k)),
        there = PEOPLE.lives.filter(q => FRIENDS.WHO[q.id] && q.st !== 'in' && world.hour > 8).sort((a, b) => (b.id === log.fav) - (a.id === log.fav)), // prettier-ignore
        fit = (q, how) => spare.find(k => how.includes(FRIENDS.level(q.id, k))),
        glad = q => fit(q, ['love', 'like']),
        q = there.find(glad) || there.find(q => q.id === log.fav) || there[0];
      if (!q) return;
      log.fav ??= q.id;
      await to(q.x - 20, { on: 'land' });
      FRIENDS.hello(q.id);
      S().folk[q.id].met ||= S().n;
      const k = glad(q) || fit(q, ['ok']); // nothing he likes today: something small is still a visit
      if (!k) return;
      BAG.hold(k);
      const o = FRIENDS.offer(q);
      if (o) (o.f(), await pass(1), shut(), (log.gifts = (log.gifts || 0) + 1));
      if (BAG.held()) BAG.hold(k);
    }
  }

  /* every seventh evening: seeds at half price */
  async function fair() {
    if (!MARKET.on()) return;
    await to(1660, { on: 'land' });
    const o = nearbyAction();
    if (!/half price/.test(o?.s)) return wrong(`the flower cart offers: ${o?.s}`);
    perform(o);
    for (const k of ['s_moonbean', 's_pea', 's_cauliflower', 's_potato'])
      for (let i = 0; i < 2; i++) press('half ' + k);
    shut();
  }
  async function supper() {
    if (!DAY.stallOpen() || !VOYAGE.here(PORTS[2]) || !Object.keys(S().inv).some(k => DAY.ITEMS[k].dish)) return;
    await to(DAY.STALL.x, { on: 'land' });
    DAY.people.salma();
    S().seen.salma = 1;
    sell('salma');
    shut();
  }

  /* ---------- the sea ---------- */
  async function sail(i) {
    if (VOYAGE.here(PORTS[i])) return true;
    await to(700);
    VOYAGE.go(PORTS[i]);
    if (await pass(150, () => !VOYAGE.to && Math.abs(ship.v) < 1)) return true;
    wrong(`the boat does not reach ${PORTS[i].name}`);
    return false;
  }
  /* out to where no quay is near, and stop there */
  async function toSea(i) {
    await to(700);
    const way = i === 3 ? -1 : 1;
    ship.x += way * 1400; // a quarter of an hour under way
    ship.v = ship.thr = 0;
    await pass(9);
  }
  async function hook() {
    for (let i = 0; i < 8 && eat(); i++) {
      const x = ship.x + 700,
        o = DAY.drift
          .filter(o => !o.st && Math.abs(o.x - x) < 520)
          .sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
      if (!o) return;
      await to(Math.max(480, Math.min(1060, o.x - ship.x)));
      const n = DAY.drift.length;
      DAY.hook(o);
      await pass(4, () => DAY.drift.length < n);
      if (DAY.drift.length >= n) return;
    }
  }
  async function gather(a, b) {
    for (const o of DAY.NODES)
      if (o.x > a && o.x < b && S().n > (S().picked[o.id] ?? -9) + 1 && eat()) {
        await to(o.x, { on: 'land' });
        await here(/^Gather/);
      }
  }
  async function wood() {
    if (!S().axe)
      for (let i = 0; i < 6 && !S().axe; i++) (await to(ISLE_X.axe, { on: 'land' }), await here(/axe|again/));
    for (const t of ISLE.TREES || []) {
      if (!S().axe || !eat() || has('log') > 14) break;
      for (const x of [t.x - 47, t.x + 47]) {
        await to(x, { on: 'land' });
        if (await here(/^Fell/)) {
          await pass(9);
          break;
        }
      }
    }
    if (!S().isle?.bridge && has('log') >= 6) {
      await to(ISLE_X.edge, { on: 'land' });
      if (await here(/^Mend/)) log.first.bridge ??= S().n;
    }
  }
  const ISLE_X = (() => {
    const A = TOWN_ART.gullrest;
    return { axe: A.u0 + 668 + 37, edge: A.u0 + A.creek[0] - 28 };
  })();
  /* from the deck, as a patient player does it */
  async function fish(hours) {
    if (!FISH.rod()) {
      if (S().n < 2) return;
      await to(DAY.CRATE);
      if (!(await here(/old rod/))) return wrong('the old rod cannot be taken');
    }
    const end = Math.min(world.hour + hours, tonight);
    let idle = 0;
    await to(560);
    while (world.hour < end && eat() && idle < 6 && BAG.room('glassfin')) {
      await pass(9, () => FISH.shadows.some(o => o.a > 0.5 && !o.st));
      const L = FISH.shadows.filter(o => o.a > 0.5 && !o.st).sort((a, b) => DAY.ITEMS[b.k].sell - DAY.ITEMS[a.k].sell),
        n = Object.values(FISH.S().book).reduce((n, q) => n + q[0], 0);
      if (!L.length || !FISH.can()) {
        idle++;
        await calm();
        continue;
      }
      FISH.cast(L[0]);
      const began = performance.now();
      while (FISH.st && performance.now() - began < 60000) {
        await pass(0.1);
        if (FISH.st === 'bite') FISH.press(true);
        else if (FISH.st === 'pull') FISH.press(!FISH.f.fights);
      }
      FISH.press(false);
      if (FISH.st) wrong('a fish on the line for more than a minute');
      await calm();
      if (Object.values(FISH.S().book).reduce((n, q) => n + q[0], 0) === n) idle++;
      else idle = 0;
    }
  }

  /* ---------- at home ---------- */
  async function kitchen() {
    const r = room('kitchen');
    if (!r) return;
    if (S().kitchen === 2) {
      await to(roomX(r) + ROOMS.kitchen.door);
      await here(/tarp/);
      if (S().kitchen !== 3) wrong('the tarp stays on');
      else log.first.kitchen ??= S().n;
    }
    if (S().kitchen !== 3) return;
    await to(roomX(r) + 120, { room: r });
    if (S().oven?.st === 2) await here(/cloth/) || (OVEN.doing().f(), await calm()); // prettier-ignore
    const bowls = () => Object.keys(S().inv).filter(k => DAY.ITEMS[k].dish).length;
    for (let i = 0; i < 14 && awake(); i++) {
      const can = k => Object.entries(DISHES[k]).every(([q, n]) => has(q) >= n && !(S().page && BOARD.notes().some(o => o.k === q && has(q) - n < o.n))), // prettier-ignore
        more = k =>
          DAY.ITEMS[k].sell * 1.25 - Object.entries(DISHES[k]).reduce((s, [q, n]) => s + n * DAY.ITEMS[q].sell, 0);
      const L = Object.keys(DISHES).filter(k => can(k) && BAG.room(k)),
        k =
          L.find(k => !S().dishes.includes(k)) ||
          (style.cook > 0.2 && L.sort((a, b) => more(b) - more(a)).find(k => more(k) > 0));
      if (!k || (S().dishes.includes(k) && !(style.cook > 0.5) && i > 2) || bowls() > 5) break;
      const n = has(k);
      DAY.use.cook(r).f();
      press('pick ' + k);
      if (!press('cook ' + k)) {
        wrong(`${k} cannot be cooked`);
        break;
      }
      await pass(0.2);
      await calm();
      if (has(k) <= n && k !== 'stew') wrong(`${k} did not arrive in the bag`);
      shut();
    }
    if (OVEN.whole()) {
      if (['right', 'late'].includes(OVEN.how())) OVEN.out();
      if (!S().oven.k && (OVEN.S().day === S().n ? OVEN.S().n : 0) < OVEN.LOADS && style.cook > 0.2) {
        const k = Object.keys(OVEN.BAKES)
          .reverse()
          .find(k => DAY.all(OVEN.BAKES[k]));
        if (k) {
          OVEN.bake();
          press('pick ' + k);
          press('bake ' + k);
        }
      }
      shut();
    }
  }
  async function raft() {
    if (!S().raft) return;
    if (S().raft.st === 0)
      for (const i of [...RAFT.left()]) {
        if (!RAFT.loose(i) || !eat()) continue;
        await to(RAFT.at(i) + 20);
        await here();
        await pass(0.4);
        await calm();
      }
    if (HEN.stands()) {
      if (HEN.eggAt() != null) {
        await to(HEN.eggAt());
        await here(/egg/i);
      }
      if (HEN.lives() && !HEN.me.in) {
        await to(HEN.me.x + 10);
        await here(/^Pet/);
      }
      if (S().hen.nest) {
        await to(HEN.COOP - 26);
        await here(/nest/);
      }
      if (has('egg') || S().hen.mix) {
        await to(HEN.CHURN);
        const o = HEN.option();
        if (o && /Take the custard|^Churn/.test(o.s) && !(has('egg') && !S().hen.mix && keep('egg'))) (perform(o), await pass(0.2), await calm()); // prettier-ignore
      }
    }
  }
  async function pets() {
    if (S().pip.st === 0) return;
    if (S().cat.st) CAT.option?.();
  }
  async function night() {
    shut();
    await sail(2); // home, so that the morning begins in town
    await fair();
    await supper();
    if (STORY.mail()) {
      await to(DAY.MAIL);
      if (!(await here(/mailbox/))) wrong('the letter cannot be opened');
      shut();
    }
    await raft();
    if (BAG.squares().length > 11 || world.hour > 17) {
      await to(DAY.CRATE);
      DAY.crate();
      const before = has('coins');
      for (let i = 0; i < 16; i++) {
        const k = [...$('mBody').querySelectorAll('[data-a^="pick "]')].map(b => b.dataset.a.slice(5)).find(k => has(k) && !keep(k) && !(S().page && DAY.ITEMS[k].dish) && !((S().crate[k] || 0) + (S().day.sold?.[k] || 0) >= (DAY.ITEMS[k].fish ? DAY.FRESH : k in TABLES.CROPS ? TABLES.PLENTY : 1e9))); // prettier-ignore
        if (!k) break;
        press('pick ' + k);
        if (reserve(k) || !press('putall ' + k)) while (!keep(k) && press('put ' + k)) press('pick ' + k);
      }
      void before;
      shut();
    }
    for (const k in S().inv) log.seen[k] = 1;
    for (const k in S().had) log.seen[k] = 1;
    const n = S().n,
      left = S().energy,
      hour = world.hour,
      sum = Object.entries(S().crate).reduce((s, [k, m]) => s + DAY.worthOf(k, m), 0);
    earn('crate', sum);
    for (const [k, m] of Object.entries(S().crate)) log.items[k] = (log.items[k] || 0) + DAY.worthOf(k, m);
    /* the voyage opened again is the same voyage */
    saveGame();
    const a = JSON.stringify(JSON.parse(localStorage.getItem(SAVE_KEY)).life);
    DAY.load(JSON.parse(localStorage.getItem(SAVE_KEY)));
    if (JSON.stringify(DAY.pack()) !== a) wrong('what was saved is not what comes back');
    const coins = S().coins;
    DAY.use.sleep().f();
    if (!press('sleep')) return wrong('the bed does not let him sleep');
    if (!(await (async () => { for (let i = 0; i < 100; i++) { await CLOCK.run(100, null, false); if (S().n > n) return true; } })())) return wrong('the night does not end'); // prettier-ignore
    if (S().coins !== coins + sum) wrong(`the crate was worth ${sum}, and ${S().coins - coins} came`);
    log.days.push({ n, coins: S().coins, left, hour: +hour.toFixed(1), beds: beds(), bag: BAG.squares().length });
    if (!Number.isFinite(S().coins) || S().coins < 0) wrong(`${S().coins} coins`);
    if (Object.values(S().inv).some(q => !(q > 0) || q % 1))
      wrong('something odd in the bag: ' + JSON.stringify(S().inv));
    if (S().energy > DAY.ENERGY + 20 || S().energy < 0) wrong(`${S().energy} energy`);
    await pass(1);
    shut();
  }

  /* ---------- his days ---------- */
  for (const a of ['next', 'next', 'who cat', 'next']) {
    await CLOCK.run(500, null, false);
    $('mBody').querySelector(`[data-a="${a}"]`).click(); // the first pages
  }
  hasMoved = true;
  window.paintEvery = 1e9;
  shut();
  let dull = 0; // days in a row with nothing new
  const things = () => Object.keys(S().had).length + Object.keys(FISH.S().book).length + S().dishes.length + Object.keys(log.first).length;
  while (S().n <= days) {
    let skip = style.lazy && lucky(0.25); // an evening on which he only looks in
    tonight = style.till;
    if (human) {
      if (lucky(slips.late)) tonight = 25.5;
      if (lucky(slips.short)) (log.short++, (tonight = 13), (skip = lucky(0.5)));
    }
    const had = things();
    /* the other shores come into his head one after another, not all on the first morning */
    if (human) for (const [i, d] of [[0, 1], [1, 2], [3, 4], [4, 6]]) if (S().n >= d) learn('shore ' + i); // prettier-ignore
    await kitchen();
    await garden();
    await raft();
    await pets();
    await hook();
    if (!skip) {
      if (world.hour < 8.2) await pass((8.2 - world.hour) * 36);
      await town();
      if (human) await habits();
      await garden(); // what he has just bought
      const shores = [0, 1, 3, 4].filter(i => knows('shore ' + i)).sort(() => Math.random() - 0.5);
      for (let i = 0; i < 2; i++) {
        /* there is still day left, and strength: to another shore */
        const away = !S().page || lucky(style.goes) || (S().energy > 25 && !style.lazy);
        if (!awake() || !away || world.hour > 15 || !eat()) break;
        const need = !S().page ? [0, 1][(S().n + i) % 2] : shores[i];
        if (need == null || !knows('shore ' + need)) break;
        if (S().kitchen === 0 && S().n < 2) await hook();
        else if (await sail(need)) {
          await hook();
          if (need === 0) await gather(...PORTS[0].quay);
          if (need === 3) await gather(...PORTS[3].quay);
          if (need === 1) (await gather(...PORTS[1].quay), await wood());
          if (need === 4) {
            await gather(...PORTS[4].quay);
            for (const o of BOARD.open() ? BOARD.notes().filter(o => o.far && BOARD.has(o)) : []) {
              const q = PEOPLE.lives.find(q => q.id === 'pell');
              const was = S().coins;
              BOARD.offer(q)?.f();
              void o;
              earn('orders', S().coins - was);
            }
            const spare = style.fish > 0.5 ? 0 : 150;
            for (const [k, c] of [
              ['float', 120],
              ['rod', 420],
            ])
              if (S().coins >= c + spare) {
                MOLE.shop();
                if (press('buy ' + k)) buy(k, c);
                shut();
              }
          }
          if (style.fish && style.fish < 0.6) await fish(style.fish * 5);
        }
      }
      /* the great ones come in the evening, each to its own water */
      if (style.fish > 0.5 && FISH.rod()) {
        if (world.hour < 16) await pass((16 - world.hour) * 36);
        const i = [2, 3, 4, 2, 1][S().n % 5];
        if (S().page && (await sail(i)) && S().n % 2) await toSea(i);
      }
      if (awake() && style.fish && S().n > 1) await fish(style.fish * 8);
      await kitchen();
    }
    if (world.hour < 17 && S().page && !style.lazy) await pass((17.1 - world.hour) * 36);
    if (human) {
      /* grown tired of the same day, he goes and does something else */
      dull = things() > had ? 0 : dull + 1;
      if (dull >= slips.bored) {
        log.bored.push(S().n);
        dull = 0;
        Object.assign(style, lucky(0.5) ? { fish: 0.9, goes: 0.3 } : { fish: 0.1, goes: 0.9 });
      }
    }
    const n = S().n;
    await night();
    if (S().n === n) {
      wrong('he cannot go to bed: the days stand still');
      break;
    }
  }
  /* what could still be bought, and what nobody ever held */
  const known = Object.keys(DAY.ITEMS).filter(k => !['s_mystery'].includes(k));
  return {
    ...log,
    never: known.filter(k => !log.seen[k] && !S().had[k]),
    /* every piece of furniture the shops ever show, once: what his coins could still go to */
    shelf: (() => {
      const L = {};
      for (const who of ['marisol', 'tobi']) for (let d = 1; d <= 84; d++) for (const [k, c] of FURNITURE.today(who, d)) L[k] = c; // prettier-ignore
      return [Object.keys(L).length, Object.values(L).reduce((a, b) => a + b, 0)];
    })(),
    pages: BEACON.pages(),
    page: S().page,
    axe: !!S().axe,
    coins: S().coins,
    dishes: S().dishes,
    book: FISH.S().book,
    beacon: Object.fromEntries(
      Object.keys(BEACON.PAGES).map(p => [p, BEACON.list(p).map(([k, n], i) => `${k} ${BEACON.got(p)[i]}/${n}`)]),
    ),
  };
}

/* ---------- outside ---------- */
async function play(browser, url, name, days, seed = 1) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, serviceWorkers: 'block' }),
    page = await context.newPage(),
    bad = [];
  page.setDefaultTimeout(0);
  page.on('pageerror', e => bad.push('page error: ' + e.stack.split('\n').slice(0, 3).join(' ')));
  await page.addInitScript(CLOCK, { start: 1000, still: true }); // the clock starts at the same number for every game
  await page.route(/fonts\./, r => r.abort());
  await page.goto(url);
  await page.waitForFunction(() => window.game && document.getElementById('load').classList.contains('off'), null, { polling: 100 }); // prettier-ignore
  await page.waitForFunction(() => ARRIVALS.whole.size === Object.keys(LATER).length, null, { polling: 100 });
  await page.evaluate(() => (CLOCK.asleep = true)); // from here only the player's own waiting moves the world
  const began = Date.now(),
    r = await page.evaluate(live, { days, style: STYLES[name], seed, slips: SLIPS });
  await context.close();
  return { name, seed, sec: Math.round((Date.now() - began) / 1000), bad: [...new Set(bad)], ...r };
}
function serve() {
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png' }; // prettier-ignore
  return new Promise(done => {
    const s = http.createServer((q, r) =>
      fs.readFile(path.join(ROOT, q.url.split('?')[0].replace(/\/$/, '/index.html')), (e, b) => {
        r.writeHead(e ? 404 : 200, { 'content-type': TYPES[path.extname(q.url.split('?')[0])] || 'text/html' });
        r.end(b || '');
      }),
    );
    s.listen(0, () => done(s));
  });
}
function report(r, days) {
  const at = d => r.days.find(q => q.n === d)?.coins ?? '-',
    spent = r.bought.reduce((s, [, , c]) => s + c, 0),
    all = Object.values(r.income).reduce((a, b) => a + b, 0);
  console.log(`\n${r.name}${r.seed > 1 || STYLES[r.name].human ? ' #' + r.seed : ''}: ${r.days.length} days in ${r.sec} s`);
  console.log('  coins', [1, 3, 5, 7, 10, 14, 21, 28, 42, 60].filter(d => d <= days).map(d => `day ${d}: ${at(d)}`).join('  ')); // prettier-ignore
  console.log(`  earned ${all}, ${Math.round(all / r.days.length)} a day:`, Object.entries(r.income).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${Math.round((n / all) * 100)}%`).join(', ')); // prettier-ignore
  console.log('  most from:', Object.entries(r.items).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, n]) => `${k} ${n}`).join(', ')); // prettier-ignore
  console.log(`  bought for ${spent}:`, r.bought.map(([d, n]) => `${n} (day ${d})`).join(', ') || 'nothing');
  console.log(`  still for sale: ${r.shelf[0]} pieces of furniture for ${r.shelf[1]}`);
  console.log('  reached:', Object.entries(r.first).map(([k, d]) => `${k} day ${d}`).join(', '), `| ${r.pages} pages`); // prettier-ignore
  const mid = f => (r.days.reduce((s, q) => s + f(q), 0) / r.days.length).toFixed(1);
  if (STYLES[r.name].human) {
    console.log(`  forgot to water ${r.forgot} days, bought the wrong seeds ${r.mistakes} times, ${r.short} short days; bored on day ${r.bored.join(', ') || 'never'}; gifts ${r.gifts || 0}${r.fav ? ', mostly to ' + r.fav : ''}`); // prettier-ignore
    console.log(`  found out: ${Object.entries(r.learned).map(([k, d]) => `${k} day ${d}`).join(', ') || 'nothing'}; never: ${['fresh', 'many crops'].filter(k => r.learned[k] == null).join(', ') || '-'}`); // prettier-ignore
  }
  console.log(`  to bed at ${mid(q => q.hour)} with ${mid(q => q.left)} energy, ${mid(q => q.bag)} squares full`);
  console.log(`  dishes ${r.dishes.length}, kinds of fish ${Object.keys(r.book).length}; never held: ${r.never.join(' ') || 'nothing'}`); // prettier-ignore
  if (process.env.V) {
    for (const q of r.days) console.log('   ', JSON.stringify(q));
    console.log('   ', JSON.stringify(r.beacon), JSON.stringify(r.titles));
  }
  const W = {};
  for (const s of [...r.bad, ...r.wrong]) {
    const k = s.replace(/^day \d+, [\d.]+: /, '');
    (W[k] ??= []).push(s.match(/^day (\d+)/)?.[1] || '?');
  }
  for (const [s, d] of Object.entries(W)) console.log(`  WRONG ${s} (day ${d.slice(0, 5).join(', ')}${d.length > 5 ? `, ${d.length} times` : ''})`); // prettier-ignore
  return Object.keys(W).length;
}
/* several games of one kind: the middle one, and how far apart they lie */
function spread(all, days) {
  const names = [...new Set(all.map(r => r.name))];
  console.log('\nThe middle game of each kind, and the lowest and highest:');
  for (const n of names) {
    const L = all.filter(r => r.name === n),
      mid = f => {
        const v = L.map(f).sort((a, b) => a - b);
        return `${v[(v.length - 1) >> 1]} (${v[0]}–${v.at(-1)})`;
      };
    console.log(`  ${n}, ${L.length} games: coins on day ${days} ${mid(r => r.coins)}, bored ${mid(r => r.bored.length)} times, forgot ${mid(r => r.forgot)} days`); // prettier-ignore
  }
}
if (require.main === module)
  (async () => {
    const words = process.argv.slice(2),
      oi = words.indexOf('--runs'),
      runs = oi < 0 ? 1 : +words.splice(oi, 2)[1],
      si = words.indexOf('--seed'),
      seed = si < 0 ? 1 : +words.splice(si, 2)[1],
      days = +words.find(w => /^\d+$/.test(w)) || 28,
      who = words.filter(w => STYLES[w]),
      L = (who.length ? who : Object.keys(STYLES)).flatMap(n => Array.from({ length: runs }, (_, i) => [n, seed + i])),
      all = [];
    const server = await serve(),
      browser = await chromium.launch(),
      url = `http://localhost:${server.address().port}/`;
    let wrong = 0;
    const one = async () => {
      for (let n; (n = L.shift()); ) {
        const r = await play(browser, url, n[0], days, n[1]);
        all.push(r);
        wrong += report(r, days);
      }
    };
    await Promise.all(Array.from({ length: Math.min(4, L.length) }, one));
    if (runs > 1) spread(all, days);
    await browser.close();
    server.close();
    process.exit(wrong ? 1 : 0);
  })();
module.exports = { STYLES, play };
