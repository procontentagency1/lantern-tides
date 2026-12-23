/* FIRST PAGES: Wren's letter has blanks. The player writes in who he is, what the boat is called, and who has been waiting aboard. Three pages, all
   filled in already except the friend, and everything can be changed later: names in the logbook, clothes on the pegs in the bedroom.
   Kept: DAY.state.me = { name, boat, flag, first: 'cat' or 'pip', and his clothes (js/looks.js) }. A voyage from before has none, and reads as it always did */
'use strict';
const OPENING = (() => {
  const NAME = 'Robin',
    BOATS = ['Marigold', 'Little Heron', 'Slow Tuesday', 'Saltbread', 'Second Kettle', 'Paper Moon', 'Warm Socks'],
    FLAGS = { red: '', sun: '#e9b13c', sea: '#2f8a86', leaf: '#6c9a55', sky: '#4f86b5', plum: '#8a5580', linen: '#f1e2c2' }; // prettier-ignore
  const me = () => (DAY.state.me ??= {}),
    known = () => DAY.state.me || {};
  /* what somebody typed, fit for a page: no signs of the page's own language, no line breaks, whole letters only */
  const tidy = (s, n) =>
    Array.from(
      String(s || '')
        .replace(/[<>&"`\\\p{Cc}\p{Cf}]/gu, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
      .slice(0, n)
      .join('')
      .trim();
  const WORDS = {
    boy: 'Boy',
    girl: 'Girl',
    short: 'Short',
    bob: 'Bob',
    braid: 'Braid',
    bun: 'Bun',
    trousers: 'Trousers',
    skirt: 'Skirt',
  };
  const any = (L, not) => {
    const M = L.filter(k => k !== not);
    return M[(Math.random() * M.length) | 0];
  };

  /* ---------- what is painted from it ---------- */
  const names = document.createElement('canvas'),
    cloth = document.createElement('canvas');
  let named = null,
    dyed = null;
  names.piece = cloth.piece = true;
  /* the flag: red as it was painted, or that red turned into another colour. The star and the lines stay */
  function flag(k = known().flag) {
    const col = FLAGS[k];
    if (!col) return images.flag;
    if (dyed === k) return cloth;
    const im = images.flag,
      g = cloth.getContext('2d', { willReadFrequently: true });
    cloth.width = im.width;
    cloth.height = im.height;
    g.drawImage(im, 0, 0);
    let q;
    try {
      q = g.getImageData(0, 0, im.width, im.height);
    } catch {
      return im; // opened by double-click: the browser does not let us read the picture
    }
    const D = q.data,
      [r, b, l] = [1, 3, 5].map(i => parseInt(col.slice(i, i + 2), 16));
    for (let i = 0; i < D.length; i += 4) {
      const red = D[i] - Math.max(D[i + 1], D[i + 2]),
        gold = D[i + 1] - D[i + 2] > 50; // the star
      const m = gold ? 0 : clamp((red - 26) / 40, 0, 1);
      if (!m) continue;
      const v = D[i] / 196; // how light the cloth is here
      [r, b, l].forEach((c, n) => (D[i + n] += (Math.min(255, c * v + Math.max(0, v - 1) * 60) - D[i + n]) * m));
    }
    g.putImageData(q, 0, 0);
    dyed = k;
    cloth.v = (cloth.v || 0) + 1;
    return cloth;
  }
  /* the name on the bow, in the paint of the hull */
  const SPAN = 78,
    TALL = 26,
    FINE = 6;
  function lettered(s) {
    if (named === s) return names;
    named = s;
    names.width = SPAN * FINE;
    names.height = TALL * FINE;
    names.v = (names.v || 0) + 1;
    const g = names.getContext('2d'),
      font = z => `700 ${z * FINE}px Bitter, Georgia, serif`;
    g.font = font(17);
    const z = Math.min(17, (17 * (SPAN - 4) * FINE) / Math.max(1, g.measureText(s).width));
    g.font = font(z);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const x = names.width / 2,
      y = names.height / 2;
    g.fillStyle = 'rgba(255,247,222,.85)';
    g.fillText(s, x + 3, y + 4);
    g.fillStyle = '#2c4a56';
    g.fillText(s, x, y);
    /* brush and weather: the paint is a little thin along the grain */
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 26; i++) {
      g.globalAlpha = 0.1 + 0.12 * ((i * 7) % 5) * 0.25;
      g.fillRect(((i * 97) % 100) * 4.2 - 20, (i / 26) * names.height, 90 + ((i * 53) % 60), 1.6);
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'source-over';
    return names;
  }
  function drawName(c) {
    const s = known().boat;
    if (s) c.drawImage(lettered(s), 995 + extW(), 606, SPAN, TALL);
  }

  /* ---------- the pages ---------- */
  let q = null, // what is being chosen
    page = 0,
    friend = null, // on the third page: { who, k, name, i }
    done = null,
    figure = null,
    clock = 0;
  const swatch = (part, L, on) =>
    Object.entries(L)
      .map(
        ([k, c]) =>
          `<button data-a="set ${part} ${k}" aria-label="${part}: ${k}" aria-pressed="${k === on}" style="--c:${c}"></button>`,
      ) // prettier-ignore
      .join('');
  const row = (part, title, on) =>
    `<div class="hue"><b>${title}</b><div>${swatch(part, LOOKS.PARTS[part].of, on)}</div></div>`;
  const hats = on =>
    `<div class="hue"><b>Hat</b><div>${Object.keys(LOOKS.PARTS.hat.of)
      .map(
        k =>
          `<button class="hat" data-a="set hat ${k}" aria-label="hat: ${k}" aria-pressed="${k === on}"><canvas data-hat="${k}" width="88" height="88"></canvas></button>`,
      ) // prettier-ignore
      .join('')}</div></div>`;
  const field = (id, v, n, label) =>
    `<input id="${id}" maxlength="${n}" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" aria-label="${label}" value="${v}">`;
  const picks = (part, on) =>
    `<div class="hue"><b>${LOOKS.PARTS[part].n}</b><div>${Object.entries(LOOKS.PARTS[part].of)
      .map(([k]) => `<button class="word" data-a="set ${part} ${k}" aria-pressed="${k === on}">${WORDS[k]}</button>`)
      .join('')}</div></div>`;
  const looks = () =>
    `${picks('who', q.who)}${picks('cut', q.cut)}${row('skin', 'Skin', q.skin)}${row('hair', 'Hair colour', q.hair)}${row('shirt', 'Shirt', q.shirt)}${picks('wear', q.wear)}${row('legs', 'In which colour', q.legs)}${hats(q.hat)}`;
  const dots = () => `<span class="leafs" aria-label="page ${page + 1} of 3">${[0, 1, 2].map(i => `<i class="${i === page ? 'on' : ''}"></i>`).join('')}</span>`; // prettier-ignore
  const PAGES = [
    () => `<h2>A letter on the helm ${dots()}</h2>
      <div class="first"><canvas id="meNow" width="300" height="560"></canvas><div>
      <p class="blank">“Dear ${field('meName', q.name, 12, 'Your name')}, I left some of this letter open. You know better than I do who is coming.”</p>
      <div class="hues">${looks()}</div></div></div>`,
    () => `<h2>Your boat ${dots()}</h2>
      <div class="first"><div class="stern"><canvas id="flagNow" width="230" height="106"></canvas><div class="board" id="boardNow">${q.boat}</div></div><div>
      <p class="blank">“She was never mine. She only put up with me. From today she is called ${field('boatName', q.boat, 16, 'The name of your boat')}, and she wears whatever flag you like.”</p>
      <div class="hues"><div class="hue"><b>Flag</b><div>${swatch('flag', { ...FLAGS, red: '#c4513f' }, q.flag)}</div></div></div></div></div>`,
    () => `<h2>Somebody has been waiting ${dots()}</h2>
      <p>“Two friends belong to this boat. One of them kept house while I was away. The other went ashore, and you will meet along the coast. Which is which, you will see before I do.”</p>
      <div class="two">
        <button data-a="who cat" aria-pressed="${friend.who === 'cat'}">${CAT.face(friend.who === 'cat' ? friend.k : 'smoke', 76)}<b>The ship’s cat</b><small>Thinks the boat is hers.</small></button>
        <button data-a="who pip" aria-pressed="${friend.who === 'pip'}"><canvas data-pip width="152" height="152"></canvas><b>Pip, a crab</b><small>Carries a lantern. Knocks first.</small></button>
      </div>
      ${friend.who ? `<div class="named">${friend.who === 'cat' ? `<div class="coats">${Object.keys(CAT.COATS).map(k => `<button data-a="fur ${k}" aria-label="${k}" aria-pressed="${k === friend.k}">${CAT.face(k, 44)}</button>`).join('')}</div>` : ''}<label>Name ${field('friendName', friend.name, 12, 'The name of your friend')}</label></div>` : ''}`, // prettier-ignore
  ];
  const foot = [
    () => `${DAY.btn('dice', 'Surprise me')}${DAY.btn('next', 'Next', false, true)}`,
    () => `${DAY.btn('back', 'Back')}${DAY.btn('dice', 'Another name')}${DAY.btn('next', 'Next', false, true)}`,
    () => `${DAY.btn('back', 'Back')}${DAY.btn('next', 'Fold the letter', !friend.who, true)}`,
  ];
  /* what stands in the fields now, before the page is drawn again */
  function read() {
    const v = (id, n) => $(id) && tidy($(id).value, n);
    if ($('meName')) q.name = v('meName', 12);
    if ($('boatName')) q.boat = v('boatName', 16);
    if ($('friendName')) friend.name = v('friendName', 12);
  }
  function show() {
    DAY.open(
      `${PAGES[page]()}${page === 2 ? '<p class="hint later">Nothing here is for ever: names are changed in the logbook, clothes on the pegs in the bedroom.</p>' : ''}<div class="foot">${foot[page]()}</div>`,
      act,
    );
    const x = $('mClose');
    x.className = 'plank'; // no round X, and a touch beside the page does not close it: the letter has to be read
    x.hidden = true;
    paint();
  }
  /* new clothes and colours; boy or girl, and the garment of a boy, stay as they are */
  function shake() {
    for (const [n, p] of Object.entries(LOOKS.PARTS))
      if (n !== 'who' && !(q.who === 'boy' && /cut|wear/.test(n))) q[n] = any(Object.keys(p.of), q[n]);
  }
  function act(a) {
    read();
    const [w, k, v] = a.split(' ');
    if (w === 'set') {
      if (k === 'who' && q.who !== v) {
        /* a start, not a rule: every cut and either garment can be chosen by both */
        q.cut = v === 'girl' ? 'braid' : 'short';
        if (v === 'boy') q.wear = 'trousers';
        for (const [n, x] of [['cut', q.cut], ['wear', q.wear]]) for (const b of document.querySelectorAll(`#mBody [data-a^="set ${n} "]`)) b.setAttribute('aria-pressed', b.dataset.a.endsWith(' ' + x)); // prettier-ignore
      }
      q[k] = v;
      SOUND.play('soft', { vol: 0.4 });
      for (const b of document.querySelectorAll(`#mBody [data-a^="set ${k} "]`)) b.setAttribute('aria-pressed', b.dataset.a === a); // prettier-ignore
      return paint(k);
    }
    if (w === 'dice') {
      if (page) q.boat = any(BOATS, q.boat);
      else shake();
      SOUND.play('page');
      return show();
    }
    if (w === 'who') {
      if (friend.who !== k)
        friend = k === 'cat' ? { who: k, k: 'smoke', name: CAT.COATS.smoke[0] } : { who: k, name: 'Pip' };
      SOUND.play(k === 'cat' ? 'mew' : 'pip_click');
      show();
      return $('friendName').scrollIntoView({ block: 'center' });
    }
    if (w === 'fur') {
      if (!friend.name || CAT.COATS[friend.k].includes(friend.name)) friend.name = CAT.COATS[k][0];
      friend.k = k;
      SOUND.play('mew', { pitch: 0.9 + 0.08 * Object.keys(CAT.COATS).indexOf(k) });
      return show();
    }
    if (w === 'back') page--;
    if (w === 'next') {
      q.name ||= NAME;
      q.boat ||= BOATS[0];
      if (page === 2) return fold();
      page++;
    }
    SOUND.play('page');
    show();
  }
  function fold() {
    const s = DAY.state;
    s.me = { ...q, first: friend.who };
    if (friend.who === 'cat') Object.assign(s.cat, { k: friend.k, name: friend.name || CAT.COATS[friend.k][0] });
    else s.pip.name = friend.name || 'Pip';
    $('mClose').hidden = false;
    CAT.settle();
    PIP.settle();
    put();
    done();
  }
  /* a bedroom from before the pegs gets them where the wall is free, or they wait in storage */
  function hang() {
    const has = r => DECOR.list(r).some(o => o.i === 'pegs');
    if (DECOR.stock('pegs') || ship.rooms.some(r => DECOR.isRoom(r.t) && has(r))) return;
    const r = ship.rooms.find(r => r.t === 'bedroom');
    if (!r) return DECOR.add('pegs');
    const L = DECOR.list(r),
      Z = DECOR.zone(r),
      w = DECOR.w({ i: 'pegs' }),
      free = x =>
        L.every(o => {
          const t = DECOR.THINGS[o.i].t;
          return o.x > x + w + 3 || o.x + DECOR.w(o) < x - 3 || (t !== 'wall' && t !== 'ceil' && (t === 'top' ? o.y : 0) + DECOR.h(o) < 98); // prettier-ignore
        });
    for (let x = 184, i = 0; i < 40; x = Z.a + 12 + i++ * 9) if (x + w < Z.b - 4 && free(x)) return void L.push({ i: 'pegs', x, y: 106 }); // prettier-ignore
    DECOR.add('pegs');
  }
  /* he and the boat look as chosen */
  function put() {
    hang();
    LOOKS.wear();
    shipDirty = true;
    parts.delete('flag'); // the copy in the size of the screen: js/draw-ship.js
  }

  /* ---------- the pictures on the pages ---------- */
  function paint(part) {
    if (part && $('meNow') && figure) LOOKS.wear(figure, q);
    if ($('meNow') && !part) {
      figure ||= makeFigure(HERO_ART);
      LOOKS.wear(figure, q);
      const f = makeFigure(HERO_ART);
      for (const el of document.querySelectorAll('canvas[data-hat]')) {
        LOOKS.wear(f, { hat: el.dataset.hat });
        for (let i = 0; i < 40; i++) f.update(1 / 60, STAND, CALM, FRONT);
        const g = el.getContext('2d');
        g.setTransform(2.05, 0, 0, 2.05, 45, 236);
        f.draw(g);
      }
      clearInterval(clock);
      for (let i = 0; i < 40; i++) figure.update(1 / 60, STAND, CALM, FRONT);
      stand();
      clock = setInterval(stand, 60);
    }
    if ($('flagNow')) {
      const g = $('flagNow').getContext('2d');
      g.clearRect(0, 0, 230, 106);
      g.drawImage(flag(q.flag), 0, 0, 230, 106);
      $('boardNow').textContent = q.boat;
      $('boatName').oninput = e => ($('boardNow').textContent = tidy(e.target.value, 16) || BOATS[0]);
    }
    const p = document.querySelector('#mBody [data-pip]');
    if (p) PIP.portrait(p);
  }
  const STAND = { st: 'walk', on: 'land', x: 0, y: 0, vx: 0, vy: 0, dir: 1, ground: true, jumps: 0 },
    CALM = { v: 0, thr: 0 },
    FRONT = { calm: false, want: false, gaze: 0, hold: true };
  function stand() {
    const el = $('meNow');
    if (!el || $('modal').hidden) return clearInterval(clock);
    figure.update(0.06, STAND, CALM, FRONT);
    const g = el.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, el.width, el.height);
    g.setTransform(4.4, 0, 0, 4.4, 150, 540);
    figure.draw(g);
  }

  /* what the page starts from */
  const start = () => ({ name: NAME, boat: BOATS[0], flag: 'red', ...known(), ...LOOKS.now() });

  return {
    /* a new voyage: then() is called when the letter is folded */
    begin(then) {
      q = start();
      page = 0;
      friend = {};
      done = then;
      show();
    },
    /* the pegs in the bedroom */
    clothes() {
      q = start();
      const page_ = () => `<h2>What to wear today</h2><div class="first"><canvas id="meNow" width="300" height="560"></canvas><div class="hues">${looks()}</div></div><div class="foot">${DAY.btn('dice', 'Surprise me')}${DAY.btn('on', 'Put it on', false, true)}</div>`; // prettier-ignore
      const go = a => {
        const [w, k] = a.split(' ');
        if (w === 'set') return act(a);
        if (w === 'dice') {
          shake();
          DAY.open(page_(), go);
          return paint();
        }
        for (const n in LOOKS.PARTS) me()[n] = q[n];
        closeModal();
        put();
        SOUND.play('leaf');
        toast('It fits. Of course it fits, it was always yours.', 3);
        saveGame();
      };
      DAY.open(page_(), go);
      paint();
    },
    /* a page of the logbook: every name, and the flag. Voyages from before the first pages find it here */
    names() {
      q = start();
      const m = known(),
        cat = CAT.friend(),
        pip = PIP.friend();
      const again = () => {
        DAY.open(
          `<h2>Names</h2><div class="names"><label>You ${field('meName', m.name || '', 12, 'Your name')}</label><label>Your boat ${field('boatName', m.boat || '', 16, 'The name of your boat')}</label>${cat ? `<label>The cat ${field('catName', DAY.state.cat.name, 12, 'The name of the cat')}</label>` : ''}${pip ? `<label>The crab ${field('pipName', PIP.name(), 12, 'The name of the crab')}</label>` : ''}</div><div class="hues"><div class="hue"><b>Flag</b><div>${swatch('flag', { ...FLAGS, red: '#c4513f' }, q.flag)}</div></div></div><div class="foot">${DAY.btn('keep', 'Write it down', false, true)}</div>`, // prettier-ignore
          a => {
            if (a.startsWith('set flag')) return act(a);
            const v = (id, n) => ($(id) ? tidy($(id).value, n) : '');
            Object.assign(me(), { name: v('meName', 12), boat: v('boatName', 16), flag: q.flag });
            if (v('catName', 12)) DAY.state.cat.name = v('catName', 12);
            if (v('pipName', 12)) DAY.state.pip.name = v('pipName', 12);
            closeModal();
            put();
            SOUND.play('page');
            saveGame();
          },
        );
      };
      again();
    },
    put,
    flag,
    drawName,
    tidy,
    first: () => known().first || 'cat',
    name: () => known().name || '',
    boat: () => known().boat || '',
    BOATS,
    FLAGS,
  };
})();
