/* The pages of the Breakwater beacon, and a path of one's own (docs/DESIGN.md, "Jalur sendiri"). Four pages, three are enough; five places on a page, four are enough.
   What is given stays given, a little at a time, and there is no last day. Every page brings one part of the harbor back.
   The Galley is the first page and lives in js/day.js. Kept: DAY.state.beacon = { set: which of two lists each page has, got: { page: [how many, ...] }, done: { page: day }, path, since: the season it was chosen } */
'use strict';
const BEACON = (() => {
  const SEASON = 28,
    ENOUGH = 4,
    PAGES_NEEDED = 3,
    PATH_FROM = 14, // the card comes this day at the latest
    PATH_PLACES = 3; // or as soon as this many places are filled, on the pages after the first
  /* for each page two lists; a new game draws one of them */
  const PAGES = {
    garden: {
      n: 'The Garden',
      icon: 'radish',
      lists: [
        [['radish', 6], ['lettuce', 3], ['pea', 6], ['tulip', 3], ['cauliflower', 1]],
        [['potato', 4], ['moonbean', 6], ['egg', 3], ['pea', 5], ['radish', 5]],
      ],
      wren: '“Every windowsill on the quay had something growing in it. Ask for one leaf and you went home with a basket.”',
      gives: 'Flowers stand along the quay again. Marisol’s seeds cost a seventh less, for good.',
    },
    sea: {
      n: 'The Sea',
      icon: 'puffcod',
      lists: [
        [['glassfin', 3], ['puffcod', 2], ['ribbon', 2], ['clam', 4], ['sunsnapper', 1]],
        [['mossback', 2], ['wrasse', 1], ['eel', 1], ['glass', 3], ['kelp', 10]],
      ],
      wren: '“We went out nine boats at a time, and the last one back paid for the tea. I paid for a great deal of tea.”',
      gives: 'Boats lie before the quay again. Marisol takes eight fresh fish of a kind for the full price, not five.',
    },
    harbor: {
      n: 'The Harbor',
      icon: 'wood',
      lists: [
        [['wood', 12], ['scrap', 5], ['posy', 2], ['feather', 2], ['stew', 1]],
        [['log', 6], ['glass', 2], ['nut', 4], ['mushroom', 5], ['soup', 2]],
      ],
      wren: '“A harbor is wood, iron, and people who lend each other both.”',
      gives: 'Paper lamps hang over the quay every evening. Three notes a day come to the board, not two.',
    },
  }; // prettier-ignore
  const PATHS = {
    grower: { n: 'Grower', icon: 'cauliflower', say: 'You wait well. Twice a week the moon makes your beds shine, and each one gives two drops of moondew.' },
    angler: { n: 'Angler', icon: 'bream', say: 'You know the hour and the place. The great fish come twice as often, and they are longer.' },
    cook: { n: 'Cook', icon: 'chowder', say: 'You make much of little. The first dish of every day fills one more bowl.' },
    trader: { n: 'Trader', icon: 'coin', say: 'You know who lacks what. Every day an order from the Breakwater hangs on the board. It pays more than double, and one has to sail there.' },
  }; // prettier-ignore
  const S = () => (DAY.state.beacon ??= { got: {}, done: {} }),
    /* drawn once for each game, then it stays */
    list = p => PAGES[p].lists[((S().set ??= (Math.random() * 8) | 0) >> Object.keys(PAGES).indexOf(p)) & 1],
    got = p => (S().got[p] ??= [0, 0, 0, 0, 0]),
    full = p => list(p).filter(([, n], i) => got(p)[i] >= n).length,
    whole = p => (p === 'galley' ? !!DAY.state.page : S().done[p] != null),
    pages = () => ['galley', ...Object.keys(PAGES)].filter(whole).length,
    lit = () => pages() >= PAGES_NEEDED,
    open = () => !!DAY.state.page;
  const season = () => Math.floor((DAY.state.n - 1) / SEASON),
    path = () => S().path || '',
    on = k => path() === k,
    filled = () => Object.keys(PAGES).reduce((n, p) => n + full(p), 0),
    earned = () => DAY.state.n >= PATH_FROM || filled() >= PATH_PLACES,
    mayChoose = () => open() && (path() ? S().since !== season() : earned());

  function put(p, i) {
    const [k, n] = list(p)[i],
      m = Math.min(DAY.has(k), n - got(p)[i]);
    if (m < 1 || whole(p)) return;
    DAY.take(k, m);
    got(p)[i] += m;
    SOUND.play(got(p)[i] >= n ? 'goal' : 'soft');
    BAG.drawBelt();
    if (full(p) >= ENOUGH) finish(p);
  }
  function finish(p) {
    S().done[p] = DAY.state.n;
    shipDirty = true;
    saveGame();
  }
  const things = (p, act) =>
    `<div class="beacon">${list(p)
      .map(([k, n], i) => {
        const g = got(p)[i],
          ok = g >= n;
        return `<div class="hole${ok ? ' ok' : ''}">${DAY.icon(k, 40)}<b>${DAY.ITEMS[k].n}</b><small>${ok ? 'Given' : `${g} of ${n}`}</small>${act && !ok && !whole(p) ? DAY.btn(`put ${p}-${i}`, `Give · ${DAY.has(k)}`, !DAY.has(k), true) : ''}</div>`; // prettier-ignore
      })
      .join('')}</div>`;
  const page = (p, act) =>
    p === 'galley'
      ? `<p class="quote">“Keep a bowl warm for whoever comes late.”</p><p>${whole(p) ? 'Complete. Salma cooks again.' : 'It is in the logbook: the first page.'}</p>`
      : `<p class="quote">${PAGES[p].wren}</p>${things(p, act)}<p>${whole(p) ? 'Complete. ' + PAGES[p].gives : `Four of the five are enough. Then: ${PAGES[p].gives}`}</p>`; // prettier-ignore
  const heads = () => [['galley', 'The Galley'], ...Object.entries(PAGES).map(([p, q]) => [p, q.n])].map(([p, n]) => [p, (whole(p) ? '★ ' : '') + n]); // prettier-ignore
  /* at the Guild one gives; the logbook only shows */
  function guild() {
    if (!open())
      return PEOPLE.sign(1505, '“Beacon Guild. Friends of the light, come in.” Percy opens the hall when there is a light to write down.'); // prettier-ignore
    let was = pages();
    DAY.panel(
      'guild',
      () => {
        const T = [...heads(), ...(mayChoose() || path() ? [['path', 'Your path']] : [])],
          first = Object.keys(PAGES).find(p => !whole(p)) || 'galley';
        if (!DAY.chosen('guild tab')) DAY.choose('guild tab', first);
        const at = DAY.tab('guild', T);
        const card = path() || mayChoose() ? '' : `<p>Three places filled, and the Guild writes you a card. <b>${filled()}/${PATH_PLACES}</b></p>`; // prettier-ignore
        return `<h2>Beacon Guild · ${lit() ? 'every light has its page' : `${pages()} of ${PAGES_NEEDED} pages`}${card && ` · your card ${filled()}/${PATH_PLACES}`}</h2>${DAY.tabs('guild', T)}${at === 'path' ? paths() : page(at, true) + card}`; // prettier-ignore
      },
      (v, k) => {
        if (v === 'put') put(...k.split('-').map((q, i) => (i ? +q : q)));
        if (v === 'path' && mayChoose()) {
          Object.assign(S(), { path: k, since: season() });
          SOUND.play('goal');
          toast(`${PATHS[k].n}. Percy stamps it twice, to be sure.`, 4);
        }
        if (pages() > was) {
          was = pages();
          const p = k.split('-')[0];
          DAY.open(
            `<h2>${DAY.icon('star')} ${PAGES[p].n} · page complete</h2><p class="quote">${PAGES[p].wren}</p><p>${PAGES[p].gives}</p>${lit() ? '<p>Three pages. That is enough for a light. Percy has sharpened a new pencil, and Pell has gone up to look at the lamp. <b>What happens next is still being built.</b></p>' : ''}`,
            null,
            'Wonderful',
          ); // prettier-ignore
          SOUND.play('goal');
          updateHud();
          return true;
        }
      },
    );
  }
  function paths() {
    const free = mayChoose();
    return `<p>${free ? 'What do you like best about a day? The Guild writes it on your card, until the next season.' : `On your card: ${PATHS[path()].n}. One may change it in the next season.`}</p><div class="paths">${Object.entries(
      PATHS,
    )
      .map(([k, q]) =>
        DAY.about(
          k,
          q.say,
          DAY.btn('path ' + k, path() === k ? 'Yours' : 'Choose', !free || path() === k, true),
          '',
          q.n,
          DAY.icon(q.icon, 46),
        ),
      ) // prettier-ignore
      .join('')}</div>`;
  }
  const book = () => `<div class="beacons">${heads().map(([p, n]) => `<h3>${n}</h3>${p === 'galley' ? '' : things(p)}`).join('')}</div>`; // prettier-ignore
  /* what the first line of the list says once nothing else is waiting */
  function goal() {
    if (!open()) return '';
    if (mayChoose() && !path()) return 'Choose your path, at the Beacon Guild';
    if (lit()) return '';
    const L = Object.keys(PAGES).filter(p => !whole(p)),
      p = L.sort((a, b) => full(b) - full(a))[0];
    return `${PAGES[p].n} · ${full(p)} of ${ENOUGH} · at the Beacon Guild`;
  }

  /* ---------- the harbor comes back ---------- */
  const TUBS = [-470, -210, 60, 402, 560, 1012, 1236, 1570, 1772, 2000],
    BOATS = [
      [-330, 0.62, 1],
      [1690, 0.66, 1],
      [2330, 0.52, -1],
    ];
  function draw(c, L, R) {
    if (L > 2500 || R < -600 || !whole('garden')) return;
    for (const [i, x] of TUBS.entries()) {
      const k = ['flowerbox', 'vase', 'flowerbox', 'bigplant'][i % 4];
      DECOR.pic(c, k, x, DECK - 1, k === 'bigplant' ? 0.62 : 0.8);
    }
  }
  /* boats at anchor before the quay, once the sea's page is full */
  const anchored = () => whole('sea') && TOWN.near();
  function drawBoats(c, i) {
    const [x, k, d] = BOATS[i];
    WILD.pic(c, 'sail', x, SHORE + 26 + (calm ? 0 : Math.sin(time * 0.9 + x) * 2), k, d);
  }
  return { anchored, drawBoats, PAGES, PATHS, BOATS, S, list, got, full, whole, pages, lit, open, path, on, mayChoose, put, guild, book, goal, draw }; // prettier-ignore
})();
