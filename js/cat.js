/* CAT: the ship's cat of Grandpa Wren. She has been waiting in the greenhouse since he left. The player chooses her fur and her name.
   Pictures in parts: art/kit/creatures.py, on img/cat.webp, one row for each fur. How she walks beside the hero: js/company.js.
   Kept: DAY.state.cat = { st: 0 two eyes behind the plants, 1 a friend; k: her fur, name; home; pet: the last day; fed: the last day she had a fish; finds, dry } */
'use strict';
const CAT = (() => {
  const COATS = {
      ginger: ['Marmalade', 'Captain', 'Pumpkin'],
      smoke: ['Drizzle', 'Anchor', 'Sardine'],
      calico: ['Patches', 'Marble', 'Tansy'],
      ink: ['Pickle', 'Midnight', 'Button'],
    },
    IRIS = { ginger: '#7fb45c', smoke: '#e2b04a', calico: '#7fb45c', ink: '#e8c352', shade: '#f2d873' },
    PETTED = ['She pushes her whole head into your hand.', 'A small engine starts somewhere inside her.', 'She allows it. She even closes her eyes.'], // prettier-ignore
    FINDS = 'feather feather nut mushroom clam glass'.split(' '),
    LUCK = 0.4, // how often there is something the morning after a fish; the first time always, and after three without
    BED = 21;
  const me = { on: 'ship', room: null, x: 0, y: DECK, way: 1, pace: 0, step: 0, hop: 0, wait: 0, ask: 0, rest: 2, aim: null, blink: 2, still: 0, lick: 0, love: 0, eat: 0, seen: false }; // prettier-ignore
  const S = () => DAY.state.cat,
    friend = () => S().st === 1,
    green = () => ship.rooms.find(r => r.t === 'greenhouse'),
    sleeping = () => friend() && !me.pace && !me.wait && !me.love && (world.hour >= BED ? me.still > 1.5 : me.still > 26 && !!S().home); // prettier-ignore

  const WALK = COMPANY.walker({
    me,
    S,
    name: () => S().name,
    friend,
    gap: 52,
    bed: BED,
    call: (vol = 1) => SOUND.play('mew', { vol }),
    /* at the foot of the bed, or where she was found */
    nest() {
      const r = ship.rooms.find(r => r.t === 'bedroom'),
        b = r && DECOR.bed(r);
      return b ? { k: r.k, x: Math.round(clamp(b.x - 18, 40, DECOR.zone(r).b - 30)) } : green() ? { k: green().k, x: 250 } : null; // prettier-ignore
    },
    get stay() {
      return `${S().name} turns round twice and sits down.`;
    },
  });

  /* the crab kept house: then she is on Shell Islet, on the edge of the pool, once the player has looked into it */
  const away = () => OPENING.first() === 'pip' && !friend();
  function settle() {
    Object.assign(me, { pace: 0, wait: 0, ask: 0, aim: null, still: 0, lick: 0, love: 0, eat: 0, hop: 0 });
    const r = green();
    if (S().st === 0) Object.assign(me, { on: 'ship', room: r ? r.k : 'none', x: r ? DECOR.zone(r).x0 + 338 : 0, y: r ? roomY(r) : DECK, way: -1 }); // prettier-ignore
    if (away()) {
      S().st = STORY.did('whole') ? 2 : 0;
      Object.assign(me, S().st ? { on: 'land', room: null, x: SHELLS.POOL + 100, y: DECK, way: -1 } : { room: 'none' });
    }
    WALK.settle();
  }

  /* ---------- the first meeting ---------- */
  function sardines() {
    me.eat = 1.8;
    me.wait = 3;
    SOUND.play('dish', { vol: 0.5 });
    toast('One tin of sardines on the shelf, in Grandpa’s hand: “For her. She was here before either of us.”', 5);
  }
  function choose() {
    const q = S(),
      L = Object.keys(COATS),
      pool = away(),
      known = !!q.k; // she and her name stand in the letter already: js/first.js
    Object.assign(q, { st: 1, k: q.k || L[0], name: q.name || COATS[L[0]][0], home: null, pet: DAY.state.n });
    if (!COMPANY.along(WALK)) me.still = 0;
    if (known) return mine_();
    let i = 0;
    const own = () => {
      const s = ($('catName')?.value || '')
        .replace(/[<>&"]/g, '')
        .trim()
        .slice(0, 12);
      return s;
    };
    const mine = () => L.some(k => COATS[k].includes(own())) || !own(); // nothing typed yet
    DAY.open(
      `<h2>${pool ? 'She turns round' : 'She comes into the light'}</h2><p>${pool ? 'Grandpa’s cat. She has looked after the whole coast by herself, and now she looks at you. It seems you will do.' : 'Grandpa’s cat. She has kept the greenhouse all this time, and she has not made up her mind about you.'}</p><div class="coats">${L.map(k => `<button data-a="coat ${k}" data-coat="${k}" aria-label="${k}" aria-pressed="${k === q.k}">${face(k, 72)}</button>`).join('')}</div><div class="hen"><div><input id="catName" maxlength="12" autocomplete="off" spellcheck="false" aria-label="Her name" value="${q.name}"></div><div class="do">${DAY.btn('other', 'Another name')}${DAY.btn('yes', 'That is her', false, true)}</div></div>`,
      v => {
        const [w, k] = v.split(' ');
        if (w === 'coat') {
          const typed = !mine() && own();
          q.k = k;
          i = 0;
          $('catName').value = typed || COATS[k][0];
          q.name = $('catName').value;
          for (const b of document.querySelectorAll('.coats button')) b.setAttribute('aria-pressed', b.dataset.coat === k); // prettier-ignore
          SOUND.play('mew', { pitch: 0.9 + 0.08 * L.indexOf(k) });
          return;
        }
        if (w === 'other') {
          $('catName').value = q.name = COATS[q.k][++i % 3];
          return;
        }
        if (own()) q.name = own();
        closeModal();
        mine_();
      },
    );
    saveGame();
  }
  function mine_() {
    Object.assign(me, { love: 1.5, hop: 1, wait: 2 });
    SOUND.play('purr');
    toast(`${S().name}. She goes where you go. Touch her to pet her, or to ask her to stay.`, 5);
    saveGame();
    updateHud();
  }
  const face = (k, z) => `<canvas data-cat="${k}" width="${z * 2}" height="${z * 2}" style="width:${z}px;height:${z}px"></canvas>`; // prettier-ignore
  function portraits(m) {
    for (const q of m.querySelectorAll('canvas[data-cat]')) {
      const c = q.getContext('2d'),
        z = q.width / 58;
      c.setTransform(z, 0, 0, z, z, z * 4);
      sitting(c, q.dataset.cat, {});
    }
  }

  /* ---------- with her ---------- */
  function pet() {
    const q = S(),
      n = DAY.state.n,
      first = q.pet !== n;
    player.dir = Math.sign(me.x - player.x) || player.dir;
    me.way = -player.dir;
    Object.assign(me, { love: 1.5, wait: 3, ask: 6, still: 0, lick: 0 });
    SOUND.play('purr');
    q.pet = n;
    if (first && q.fed === n - 1 && (!q.finds || (q.dry || 0) >= 3 || Math.random() < LUCK)) {
      const k = FINDS[(Math.random() * FINDS.length) | 0];
      if (!DAY.crammed(k)) {
        q.finds = (q.finds || 0) + 1;
        q.dry = 0;
        DAY.gain(k, 1, me.x, me.y - 24, me.on === 'ship' ? 1 : 0);
        toast(`${q.name} drops something at your feet, and looks the other way.`, 4);
      }
    } else {
      if (first && q.fed === n - 1) q.dry = (q.dry || 0) + 1;
      toast(PETTED[(me.n = (me.n || 0) + 1) % PETTED.length], 2.6);
    }
    saveGame();
  }
  function fish(k) {
    DAY.take(k);
    S().fed = DAY.state.n;
    Object.assign(me, { eat: 1.8, wait: 3.4, still: 0 });
    player.dir = Math.sign(me.x - player.x) || player.dir;
    SOUND.play('mew', { pitch: 1.15 });
    toast('She eats it from the tail to the nose, and thanks nobody.', 3.5);
    saveGame();
  }
  const aim = () => ({ x: me.x, y: me.y - 20 });
  function doing() {
    if (S().st === 2) return { s: 'Sit down beside the cat', act: 'pet', aim: aim(), f: choose };
    if (!friend())
      return DAY.state.seen.harvest
        ? { s: 'Open Grandpa’s sardines', act: 'reach', aim: aim(), f: sardines }
        : { s: 'Two eyes', act: 'look', f: () => toast('They look at the ripe radishes, then at you. You first.', 4) };
    const k = BAG.held();
    if (k && DAY.ITEMS[k].fish && S().fed !== DAY.state.n)
      return { s: `Give ${S().name} the ${DAY.ITEMS[k].n.toLowerCase()}`, act: 'offer', aim: aim(), f: () => fish(k) };
    return { s: `Pet ${S().name}`, act: 'pet', aim: aim(), f: pet };
  }
  const call = () => WALK.visit(() => perform(doing()));
  const awake = () => WALK.here() && !me.job && !(me.eat > 0 && !friend());
  const at = (wx, y, slack = 6) => {
    if (!awake()) return false;
    const x = me.x + (me.on === 'ship' ? ship.x : 0);
    return Math.abs(wx - x) < 18 + slack && y > me.y - 42 - slack && y < me.y + 5 + slack;
  };
  const close = d => awake() && Math.abs(player.x - me.x) < d && Math.abs(player.y - me.y) < 12;
  const option = () => (friend() && me.ask > 0 && close(60) ? (WALK.option() ?? ERRAND.wish('cat')) : null);
  /* the last thing the action key offers, like Pip */
  const nearby = () => {
    const k = friend() && BAG.held();
    return close(56) && (!friend() || S().pet !== DAY.state.n || (k && DAY.ITEMS[k].fish && S().fed !== DAY.state.n))
      ? { ...doing(), x: player.x, y: player.y }
      : null;
  };
  const goal = () =>
    S().st === 2
      ? 'Shell Islet: a cat is watching the pool'
      : !friend() && !away() && green() && DAY.state.seen.harvest
        ? 'Two eyes are watching you in the greenhouse'
        : '';

  function update(dt) {
    for (const k of ['wait', 'ask', 'love', 'lick']) me[k] = Math.max(0, me[k] - dt);
    me.hop = Math.max(0, me.hop - dt * 3.4);
    me.blink = me.blink < 0 ? 2 + 4 * Math.random() : me.blink - dt;
    if (me.eat > 0 && (me.eat -= dt) <= 0) {
      me.eat = 0;
      if (!friend()) return choose();
      me.love = 1.5;
      SOUND.play('purr');
    }
    WALK.update(dt);
    if (me.pace) {
      me.still = me.lick = 0;
      me.step += dt * clamp(me.pace / 9, 6, 17);
    } else {
      const was = me.still;
      me.still += dt;
      if (friend() && ((was / 9) | 0) !== ((me.still / 9) | 0) && Math.random() < 0.7) me.lick = 2.6;
    }
  }

  /* ---------- the picture ---------- */
  const BOX = 56,
    SIZE = 0.8,
    ROW = ['ginger', 'smoke', 'calico', 'ink', 'shade'],
    PART = ['body', 'sit', 'curl', 'head', 'leg', 'tail'];
  /* one part: the point px, py of its box comes to x, y and it is turned there */
  const part = (c, k, n, x, y, turn, px, py, z = 1) => {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    c.scale(z, z);
    c.drawImage(images.cat, PART.indexOf(n) * BOX * 3, ROW.indexOf(k) * BOX * 3, BOX * 3, BOX * 3, -px, -py, BOX, BOX);
    c.restore();
  };
  const dot = (c, x, y, a, b, colour) => {
    c.fillStyle = colour;
    c.beginPath();
    c.ellipse(x, y, a, b, 0, 0, 7);
    c.fill();
  };
  const HEAD = 0.84;
  function head(c, k, x, y, turn, mood) {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    c.scale(HEAD, HEAD);
    part(c, k, 'head', 0, 0, 0, 28, 34);
    for (const e of [-6, 6]) {
      if (mood === 'shut' || mood === 'glad') {
        c.strokeStyle = k === 'ink' ? '#f0dcc0' : '#2a1a22';
        c.lineWidth = 1.2;
        c.lineCap = 'round';
        c.beginPath();
        if (mood === 'glad') c.arc(e, -6, 2.6, Math.PI * 1.1, Math.PI * 1.9);
        else c.arc(e, -8.6, 2.5, Math.PI * 0.12, Math.PI * 0.88);
        c.stroke();
        continue;
      }
      if (k === 'shade') {
        dot(c, e, -7.4, 3.1, 3.3, IRIS[k]); // all one sees of her
        dot(c, e, -7.4, 1, 2.6, '#20141c');
        continue;
      }
      dot(c, e, -7.4, 2.7, 3, '#2a1a22');
      dot(c, e, -7.4, 2.2, 2.5, IRIS[k]);
      dot(c, e + 0.3, -7.4, 1.35, 2.2, '#20141c');
      dot(c, e + 0.9, -8.6, 0.7, 0.75, '#fffaf0');
    }
    c.restore();
  }
  /* in a box of 56, standing on y = 53.5 and looking right */
  function sitting(c, k, { mood = 'up', breath = 0, lick = 0, low = 0 }) {
    part(c, k, 'sit', 27, 53.5, 0, 27, 53.5, 1 + breath * 0.004);
    head(c, k, 34 + lick * 2, 25 + lick * 7 + low * 20 - breath * 0.4, lick * 0.5 + low * 0.35, lick ? 'shut' : mood);
  }
  function walking(c, k, step, fast, lift, mood) {
    const s = Math.sin(step),
      bob = Math.abs(Math.cos(step)) * (1 + fast),
      swing = 0.34 + 0.3 * fast,
      leg = (x, a, far) => part(c, k, 'leg', x, 37.6 - bob * 0.5, Math.sin(step + a) * swing + lift, 28, 17.5, far ? 0.96 : 1); // prettier-ignore
    part(c, k, 'tail', 13, 31 - bob, 0.12 * Math.sin(step * 0.5) - 0.1, 40, 44, 0.92);
    leg(19, 0.4, true);
    leg(43, 3.5, true);
    part(c, k, 'body', 28, 33 - bob, 0.03 * s, 28, 33);
    leg(15.5, 3.5);
    leg(39.5, 0.4);
    head(c, k, 46.5, 28.5 - bob * 1.1, 0.04 * s, mood);
  }
  const asleepNow = () => sleeping();
  function draw(c, where) {
    const k = friend() ? S().k : 'shade',
      sleep = asleepNow(),
      breath = calm ? 0 : Math.sin(time * (sleep ? 1.3 : 2.2)),
      hop = Math.sin(Math.min(1, me.hop) * Math.PI) * 6 * (calm ? 0.3 : 1),
      mood = me.love > 0 ? 'glad' : me.blink < 0.12 ? 'shut' : 'up',
      ask = where === 'land' ? player.on === 'land' : player.on === 'ship',
      climbs = me.pace && ask && (me.job ? me.y < DECK - 1 : me.on === 'ship' && !me.room && floorAt(me.y) < 0),
      seen = 1 - (me.hid || 0); // into a gap: smaller, darker, gone
    if (seen < 0.02) return;
    c.globalAlpha = 0.26 * seen * (climbs ? 0 : 1);
    dot(c, me.x, me.y + 0.6, 17, 2.3, '#20130a');
    c.globalAlpha = seen;
    c.save();
    c.translate(me.x, me.y - hop);
    if (seen < 1) c.scale(0.7 + 0.3 * seen, 0.7 + 0.3 * seen);
    if (climbs) c.rotate(-0.9 * me.way);
    c.scale(me.way * SIZE, SIZE * (sleep ? 1 + breath * 0.012 : 1));
    c.translate(-28, -53.5);
    if (sleep) part(c, k, 'curl', 28, 53.5, 0, 28, 53.5);
    else if (me.pace) walking(c, k, me.step, clamp((me.pace - 60) / 200, 0, 1), climbs ? -0.3 : 0, mood);
    else {
      const l = me.lick > 0 ? Math.min(1, me.lick * 3, (2.6 - me.lick) * 3) * (0.8 + 0.2 * Math.sin(time * 9)) : 0;
      sitting(c, k, { mood, breath, lick: l, low: me.eat > 0 ? 0.75 + 0.12 * Math.sin(time * 13) : 0 });
    }
    c.restore();
    if (me.carry) DAY.pic(c, me.carry, me.x + me.way * 19, me.y - 19 - hop, 17);
    c.globalAlpha = 1;
    if (me.love > 0 && friend()) {
      const t = 1.5 - me.love;
      c.globalAlpha = Math.min(1, me.love * 2);
      DAY.pic(c, 'heart', me.x + 3 * Math.sin(t * 5), me.y - 52 - t * 16, 17);
      c.globalAlpha = 1;
    }
  }
  function box(where) {
    const on = where === 'land' ? 'land' : 'ship';
    return me.on === on && me.room === (where.k || null) ? [me.x - 44, me.y - 94, me.x + 44, me.y + 8] : null;
  }
  const lively = () => !!(me.pace || me.hop || me.love || me.lick || me.eat || me.job || me.blink < 0.2);
  return { COATS, face, me, S, WALK, friend, settle, update, option, nearby, at, call, goal, portraits, draw, box, lively, sleeping }; // prettier-ignore
})();
