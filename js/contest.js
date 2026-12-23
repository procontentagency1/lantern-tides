/* The longest fish: a contest once a season, on the twelfth day, from ten to four at the quay of Lantern Harbor. No fee and no wager; whoever brings a fish gets something.
   The neighbours' fish follow from the day alone, so loading a save changes nothing. The table: art/kit/market.py.
   Kept: DAY.state.contest = { day, k: his longest fish of the day, cm, got: the prize was handed over, wins } */
'use strict';
const CONTEST = (() => {
  const SEASON = 28,
    ON = 12,
    FROM = 10,
    TO = 16,
    LATE = 21, // so long Percy waits with the prizes
    TABLE = 1430;
  const S = () => (DAY.state.contest ??= { day: 0, k: '', cm: 0, wins: 0 }),
    n = () => DAY.state.n,
    day = (d = n()) => d % SEASON === ON,
    open = () => day() && world.hour >= FROM && world.hour < TO,
    late = () => day() && world.hour >= TO && world.hour < LATE,
    here = () => open() || late(),
    mine = () => (S().day === n() ? S() : null);
  /* [who, shortest and longest of their best fish, what they say about it] */
  const RIVALS = [
    ['otto', 22, 30, 'I sang to it.'],
    ['tobi', 20, 28, 'Hm. It was there.'],
    ['rosa', 17, 25, 'It wanted a biscuit.'],
    ['kiki', 9, 15, 'It is the FASTEST.'],
  ];
  /* what everybody has on the table by now: a first fish in the morning, the best one some hours later */
  function table(h = world.hour) {
    const L = RIVALS.map(([id, a, b, says], i) => {
      let q = (n() * 48271 + i * 7919 + 13) % 2147483647;
      const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
      r();
      const cm = Math.round(a + (b - a) * r()),
        at = FROM + 1.5 + 3.5 * r();
      return { id, name: TOWNSFOLK[id].name, k: cm < 17 ? 'glassfin' : 'puffcod', cm: h >= at ? cm : h >= FROM + 0.4 + i * 0.2 ? Math.round(cm * 0.72) : 0, says }; // prettier-ignore
    });
    const m = mine();
    L.push({ id: 'me', name: OPENING.name() || 'You', k: m?.k, cm: m?.cm || 0, says: '' });
    return L.sort((p, q) => q.cm - p.cm || (p.id === 'me' ? -1 : 1)); // a tie goes to the guest
  }
  const place = () => (mine()?.cm ? table(TO).findIndex(q => q.id === 'me') + 1 : 0);

  /* every fish he takes out of the water here, in time */
  function caught(k, cm) {
    if (!open() || FISH.waters() !== 'harbor') return;
    if (S().day !== n()) Object.assign(S(), { day: n(), k: '', cm: 0, got: 0 });
    if (cm <= S().cm) return;
    const first = !S().cm;
    Object.assign(S(), { k, cm });
    const at = table().findIndex(q => q.id === 'me') + 1;
    toast(`${first ? 'Percy writes it down' : 'Longer'}: ${cm} cm. ${at === 1 ? 'The longest so far!' : `Place ${at} so far.`}`, 4.5); // prettier-ignore
    saveGame();
  }

  /* ---------- the prizes ---------- */
  const PRIZES = [
    { coins: 150, things: { s_berry: 2 }, ribbon: 1, says: 'First! I measured it three times. I would have liked to measure it a fourth.' },
    { coins: 80, things: { s_moonbean: 2 }, says: 'Second. By so little that I had to sharpen the pencil.' },
    { coins: 50, things: { glass: 3 }, says: 'Third! There is a stamp for third. I have never got to use it.' },
    { coins: 0, things: { pie: 1 }, says: 'Everybody who brings a fish gets a pie. That is rule one. Also rule two.' },
  ]; // prettier-ignore
  const due = () => !!S().cm && !S().got && (S().day < n() || world.hour >= TO);
  function prize() {
    const past = S().day < n(),
      at = past ? S().place || 4 : place(),
      p = PRIZES[Math.min(at, 4) - 1];
    for (const [k, v] of Object.entries(p.things))
      if (DAY.crammed(k, v)) return toast('Your bag is full. Percy waits.');
    S().got = 1;
    for (const [k, v] of Object.entries(p.things)) DAY.gain(k, v, player.x, DECK - 60, 0);
    DAY.state.coins += p.coins;
    if (p.ribbon) {
      S().wins = (S().wins || 0) + 1;
      if (S().cm > (S().best?.[1] || 0)) S().best = [S().k, S().cm];
      DECOR.add('rosette');
    }
    SOUND.play(p.ribbon ? 'goal' : 'coin');
    DAY.open(
      `<h2>${['First', 'Second', 'Third'][at - 1] || 'A pie for everybody'}</h2><p class="quote">“${p.says}”</p>${DAY.about(S().k, `${S().cm} cm`, '', '', DAY.ITEMS[S().k].n)}<p>${[p.coins && `${p.coins} coins`, ...Object.entries(p.things).map(([k, v]) => `${v} ${DAY.ITEMS[k].n}`), p.ribbon && 'a ribbon for your wall, in the store under Decorate'].filter(Boolean).join(' · ')}</p>`,
      null,
      'Thank you',
    ); // prettier-ignore
    updateHud();
    saveGame();
  }
  /* his place is kept, so Percy still knows it on another day */
  function update() {
    if (mine()?.cm && !S().got && S().place !== place()) S().place = place();
  }
  function board() {
    if (due()) return prize();
    const L = table();
    DAY.panel(
      'contest',
      () =>
        `<h2>The longest fish</h2><p>${open() ? 'Fish from this quay or from your boat beside it, until four. Only the longest counts.' : 'The table is closed. The ribbon is gone, the smell is not.'}</p><ol class="fishes">${L.map(q => `<li${q.id === 'me' ? ' class="me"' : ''}>${q.cm ? DAY.icon(q.k, 34) : '<i></i>'}<b>${q.name}</b><span style="--cm:${q.cm}"></span><em>${q.cm ? q.cm + ' cm' : 'nothing yet'}</em></li>`).join('')}</ol>`, // prettier-ignore
      () => {},
    );
  }

  /* ---------- who stands where ---------- */
  const STANDS = { percy: [TABLE + 52, -1], otto: [1240, 1], tobi: [1196, 1], rosa: [1352, 1], kiki: [1300, -1] },
    rows = {};
  const row = id => STANDS[id] && (open() || (id === 'percy' && late())) ? (rows[id] ??= { at: FROM, hold: id === 'percy' ? 'book' : '', do: [{ x: STANDS[id][0], dir: STANDS[id][1], sec: 1e4 }] }) : null; // prettier-ignore
  const option = x => here() && Math.abs(x - TABLE) < 34 ? { s: due() ? 'Hear the result' : 'Look at the fish table', f: board, far: Math.abs(x - TABLE) * 0.4 } : null; // prettier-ignore
  const target = (x, y) => (here() && Math.abs(x - TABLE) < 48 && y > 470 && y < DECK + 8 ? TABLE : undefined);
  const goal = () =>
    due()
      ? late() || !day() ? 'Percy has something for you, from the fishing contest' : ''
      : open() && FISH.rod()
        ? mine() ? `The longest fish: ${S().cm} cm, place ${table().findIndex(q => q.id === 'me') + 1} · until 16:00` : 'The longest fish! Fish at Lantern Harbor until 16:00'
        : ''; // prettier-ignore
  const ribbon = () => {
    const [k, cm] = S().best || [];
    toast(
      k ? `${DAY.ITEMS[k].n}, ${cm} cm. Percy measured it three times.` : 'First prize. The ink has run a little.',
      4,
    );
  };
  const soon = () =>
    day(n() + 1) ? ['puffcod', 'Tomorrow: who catches the longest fish? From ten, on the quay'] : null;
  return {
    TABLE,
    day,
    open,
    here,
    table,
    place,
    caught,
    due,
    prize,
    board,
    row,
    option,
    target,
    goal,
    ribbon,
    soon,
    update,
    S,
  };
})();
