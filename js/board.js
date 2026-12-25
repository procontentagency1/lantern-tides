/* BOARD: the notice board on the square. Two notes a day, each stays three days. A note asks only for what he has had in his hands before, is brought to whoever
   wrote it, and pays half as much again as Marisol, and with hearts. One that is not done comes down again, and nobody says a word about it.
   Kept: DAY.state.board = { day: when the last two were pinned up, notes: [{ id, k, n, to: last day, t: which text }], done: how many so far } */
'use strict';
const BOARD = (() => {
  const STAY = 3,
    A_DAY = 2,
    POINTS = 150,
    MORE = 1.5,
    FAR = 2.2; // to be sailed to the Breakwater: only for a Trader (js/beacon.js)
  /* who writes: [what, how many, the note], and what is said when it comes */
  const NOTES = {
    marisol: [
      ['radish', 3, 'Radishes for the window. Red side out. — Marisol'],
      ['clam', 2, 'Two clams. The good pan is asking for them. — Marisol'],
      ['kelp', 4, 'Kelp, to wrap the lemons in. They travel better in company. — Marisol'],
      ['posy', 1, 'Something in flower for the counter. The old one has become tea. — Marisol'],
    ],
    tobi: [
      ['wood', 4, 'Driftwood. Four. Dry, if there is such a thing. — T.'],
      ['scrap', 2, 'Scrap metal. For a hinge. For a door. For somebody who slams it. — T.'],
      ['log', 2, 'Two logs. Straight ones. I will know. — T.'],
      ['glass', 1, 'Sea glass. The green kind. No reason. — T.'],
    ],
    edda: [
      ['broth', 1, 'One broth. Hot. I shall return the bowl, unlike some people their books. — E.'],
      ['lettuce', 1, 'A lettuce with manners: no sand in it. — E.'],
      ['mushroom', 2, 'Two mushrooms. I count them when they arrive. — E.'],
    ],
    otto: [
      ['potato', 1, 'One big potato! To see if I can still juggle four! — Otto'],
      ['soup', 1, 'Soup! Any time! I am the tall one! — Otto'],
      ['wood', 3, 'Three pieces of driftwood, the crate has lost its bottom! — Otto'],
    ],
    ivy: [
      ['glass', 1, 'A piece of sea glass for the water jar. The daisies like to look at it. — Ivy'],
      ['kelp', 3, 'Kelp for the roses. They are from the coast as well. — Ivy'],
      ['nut', 1, 'A beech nut. I want to be here when it is a tree. — Ivy'],
    ],
    percy: [
      ['feather', 1, 'Wanted: one feather, for writing. The old one has begun to stutter. — Percy, Beacon Guild'],
      ['radish', 2, 'Two radishes (2). For lunch. A receipt will be given. — Percy, Beacon Guild'],
      ['wood', 2, 'Two pieces of wood for a shelf, for the forms about the shelf. — Percy, Beacon Guild'],
    ],
    rosa: [
      ['lettuce', 1, 'Lettuce for thin sandwiches. Very thin ones. — Rosa'],
      ['clam', 2, 'Clam shells for the sugar. You may leave the clams in, I like clams. — Rosa'],
      ['mushroom', 2, 'Mushrooms, two. There will be a pie. — Rosa'],
    ],
    bas: [
      ['clam', 1, 'One shell with nobody in it. It is for somebody. — Bas'],
      ['kelp', 2, 'Kelp for the Admiral. She wants a beard. — Bas'],
    ],
    kiki: [
      ['feather', 1, 'A FEATHER. For speed. Quick!! — Kiki'],
      ['scrap', 1, 'Something of metal that rattles. It is secret. — Kiki'],
    ],
    mira: [
      ['clam', 2, 'Two clams, please. Not for me. He watches the door for them. — Mira'],
      ['lettuce', 1, 'A lettuce, the outer leaves will do. Somebody small has moved in. — Mira'],
      ['kelp', 3, 'Soft kelp for a nest box, if you pass by. No hurry. — Mira'],
    ],
    salma: [
      ['radish', 2, 'Radishes, two. The pot is waiting and so am I. — Salma'],
      ['mushroom', 3, 'Three mushrooms before the evening. Any evening. — Salma'],
      ['potato', 2, 'Tide potatoes for nine chairs. Two will do, I cut them small. — Salma'],
    ],
  };
  const THANKS = {
    pell: 'You sailed all this way with it. Good. Sit. No? Then take this.',
    marisol: 'You read the board! I told them somebody would. Here, and an orange.',
    tobi: 'Hm. Right size. Right day. Here.',
    edda: 'On time. I had almost given up on the young.',
    otto: 'For me? All of it? You carried that? Alone?',
    ivy: 'Oh, exactly this one. How did you know? ...Yes, I wrote it down.',
    percy: 'Splendid. Sign here. And here. No? Then just take the coins.',
    rosa: 'Just what was missing. Sit down a minute when you can.',
    bas: 'It is empty! It is perfect. Somebody will be so glad.',
    kiki: 'You were slow. But I was faster, so it is all right. Thank you!',
    mira: 'He heard you before I did. Thank you. ...He says so too.',
    salma: 'Good. Then it is soup after all.',
  };

  const S = () => (DAY.state.board ??= { day: 0, notes: [], done: 0 }),
    open = () => STORY.did('penny'),
    had = k => DAY.state.had?.[k],
    text = o =>
      o.far
        ? `Wanted at the lighthouse: ${o.n} times ${DAY.ITEMS[o.k].n.toLowerCase()}. Bring it by boat. — Pell, the Breakwater`
        : NOTES[o.id][o.t],
    pay = o => Math.round(DAY.ITEMS[o.k].sell * o.n * (o.far ? FAR : MORE));
  const ready = id => id !== 'salma' || DAY.state.page;
  /* new notes for today; the same board whenever one looks */
  function pin() {
    const B = S(),
      n = DAY.state.n;
    if (!open() || B.day === n) return;
    B.day = n;
    B.notes = B.notes.filter(o => o.to >= n);
    let q = n * 48271 + 11;
    const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
    r();
    for (let i = 0; i < A_DAY + BEACON.whole('harbor'); i++) {
      const L = Object.entries(NOTES).flatMap(([id, T]) =>
        ready(id) && !B.notes.some(o => o.id === id)
          ? T.map(([k, m], t) => ({ id, k, n: m, t })).filter(
              o => had(o.k) && !B.notes.some(p => p.k === o.k) && B.last !== o.id + o.k,
            )
          : [],
      );
      if (!L.length) break;
      const o = L[Math.floor(r() * L.length)];
      B.notes.push({ ...o, to: n + STAY - 1 });
      B.last = o.id + o.k;
    }
  }
  /* an order from the Breakwater, one a day */
  const ORDERS = [['kelp', 8], ['wood', 6], ['scrap', 3], ['radish', 4], ['mushroom', 5], ['lettuce', 2], ['soup', 2], ['clam', 4], ['potato', 2]]; // prettier-ignore
  function abroad() {
    const B = S(),
      n = DAY.state.n;
    if (!open() || !BEACON.on('trader') || B.far === n || B.notes.some(o => o.far)) return;
    B.far = n;
    const L = ORDERS.filter(([k]) => had(k));
    if (!L.length) return;
    const [k, m] = L[(n * 7) % L.length];
    B.notes.push({ id: 'pell', k, n: m, t: 0, far: 1, to: n + STAY - 1 });
  }
  const notes = () => (pin(), abroad(), S().notes);
  const has = o => DAY.has(o.k) >= o.n;

  /* standing before whoever wrote it, with everything it asks for */
  function offer(q) {
    if (!open()) return null;
    const o = notes().find(o => o.id === q.id && has(o));
    if (!o) return null;
    const name = DAY.ITEMS[o.k].n.toLowerCase();
    return {
      s: `Hand over the ${name}${o.n > 1 ? ` · ${o.n}` : ''}`,
      act: 'offer',
      f() {
        if (!has(o) || !S().notes.includes(o)) return;
        DAY.take(o.k, o.n);
        S().notes = S().notes.filter(p => p !== o);
        S().done++;
        const c = pay(o);
        DAY.state.coins += c;
        DAY.state.day.coins += c;
        SOUND.play('coin');
        FRIENDS.hello(q.id);
        if (FRIENDS.WHO[q.id]) {
          FRIENDS.add(q.id, POINTS);
          FRIENDS.rise('heart', q.x, 426, 3);
        }
        toast(`From the board: +${c} coins.`);
        FRIENDS.say(q, THANKS[q.id]);
        BAG.drawBelt();
        saveGame();
        updateHud();
      },
    };
  }
  /* the same, by courier (js/bird.js): paid at once, and the thanks come back with her */
  function sent(o) {
    DAY.take(o.k, o.n);
    S().notes = S().notes.filter(p => p !== o);
    S().done++;
    DAY.state.coins += pay(o);
    DAY.state.day.coins += pay(o);
    if (FRIENDS.WHO[o.id]) FRIENDS.add(o.id, Math.round(POINTS * 0.6));
    BAG.drawBelt();
    return { says: THANKS[o.id] };
  }
  const left = o => {
    const d = o.to - DAY.state.n;
    return d ? `${d + 1} days left` : 'last day';
  };
  function show() {
    SOUND.play('page');
    if (!open()) return PEOPLE.sign(652, '“Lost: one mitten, the left one.” Nothing else today.');
    S().read = DAY.state.n;
    const L = notes();
    DAY.panel(
      'board',
      () =>
        `<h2>Notice board</h2><div class="notes">${L.map(
          o =>
            `<div class="note"><p>${text(o)[2]}</p><div>${DAY.parts({ [o.k]: o.n })}<b class="coin">${DAY.icon('coin', 20)}+${pay(o)}</b></div><small>${left(o)} · ${FRIENDS.name(o.id)}, ${PEOPLE.where(o.id)}</small></div>`,
        ).join(
          '',
        )}${L.length < 3 ? '<div class="note old"><p>Lost: one mitten, the left one.</p></div>' : ''}</div><p class="quote">${L.length ? 'Bring it to whoever wrote it. What nobody brings comes down again, and nobody minds.' : 'Nothing today. New notes in the morning.'}</p>`,
      () => {},
    );
    updateHud();
  }
  function goal() {
    if (!open()) return null;
    const o = notes().find(has);
    if (o) return `${FRIENDS.name(o.id)}’s ${DAY.ITEMS[o.k].n.toLowerCase()} is in your bag. Now ${PEOPLE.where(o.id)}`;
    return S().read !== DAY.state.n && notes().length ? 'New notes on the board, on the square' : null;
  }
  const fresh = () => open() && notes().length > 0 && S().read !== DAY.state.n;
  return {
    NOTES,
    THANKS,
    notes,
    offer,
    show,
    goal,
    fresh,
    pay,
    left,
    has,
    open,
    sent,
    ready: () => (open() ? notes().filter(o => has(o) && !o.far) : []), // by air; what goes abroad he brings himself,
  };
})();
