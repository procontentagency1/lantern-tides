/* BIRD: the sea parrot, a courier, and Auntie Ondo, who brings her. She rides on his shoulder while he stands and flies beside him while he goes.
   She takes a present or an order from the board to somebody, or fetches seeds from Marisol, and is back an hour later. Pictures in parts: BIRD in art/kit/creatures.py.
   Kept: DAY.state.bird = { st: 1 a friend, name, home, scarf, pet, day, n: flights today, job: { kind, id, k, n, day, at }, heard: what somebody said last } */
'use strict';
const BIRD = (() => {
  const A_DAY = 2,
    HOUR = 1, // so long she is away, in hours of the game
    EVERY = 9, // Ondo comes every ninth day
    FROM = 9,
    TO = 18,
    CART = 1320,
    SHOULDER = 77,
    NAMES = ['Ginger', 'Commodore', 'Mango'],
    WREN = 'Mind the third step!', // what she has said for years
    BACK = {
      marisol: 's_radish',
      tobi: 'wood',
      edda: 'glass',
      ivy: 's_tulip',
      otto: 'nut',
      mira: 'feather',
      kiki: 'clam',
      bas: 'clam',
    }; // from whoever loved it
  const me = { on: 'ship', room: null, x: 0, y: 0, vx: 0, vy: 0, way: 1, pace: 0, step: 0, wait: 0, ask: 0, rest: 2, aim: null, hop: 0, still: 0, open: 0, away: 0, blink: 2, tilt: 0, love: 0, seen: false }; // prettier-ignore
  const S = () => (DAY.state.bird ??= { st: 0 }),
    friend = () => S().st === 1,
    name = () => S().name;
  const WALK = COMPANY.walker({
    me,
    S,
    name,
    friend,
    who: 'bird',
    face: () => '<canvas data-bird width="144" height="144" style="width:72px;height:72px"></canvas>',
    can: 'A courier. She takes a present or an order from the board to somebody, or fetches seeds. Two flights a day.',
    more: () => (S().home ? '' : DAY.btn('send bird', 'Send her', !!S().job, true)),
    unmet: () => 'Auntie Ondo’s cart stands before the Guild every ninth day.',
    gap: 24,
    bed: 21,
    call: (vol = 1) => SOUND.play('coo', { vol, pitch: 1.5 }),
    follow: beside,
    nest() {
      const r = ship.rooms.find(r => r.t === 'greenhouse') || ship.rooms.find(r => r.t === 'bedroom');
      return r ? { k: r.k, x: 200 } : null;
    },
    get stay() {
      return `${name()} finds a warm place and folds her wings.`;
    },
  });
  function settle() {
    Object.assign(me, { vx: 0, vy: 0, wait: 0, ask: 0, open: 0, away: S().job ? 1 : 0 });
    WALK.settle();
  }

  /* ---------- in the air ---------- */
  function beside(dt) {
    const room = player.room ? player.room.k : null;
    if (me.on !== player.on || me.room !== room || Math.hypot(me.x - player.x, me.y - player.y) > 900) Object.assign(me, { on: player.on, room, x: player.x - player.dir * 40, y: player.y - 110, vx: 0, vy: 0 }); // prettier-ignore
    const rests = player.ground && Math.abs(player.vx) < 12 && player.st === 'walk' && !HERO.acting && !HERO.doing;
    me.still = rests ? me.still + dt : 0;
    const down = me.still > 0.7,
      dir = player.dir,
      tx = down ? player.x - dir * 9 : player.x - dir * 36,
      ty = player.y - (down ? SHOULDER : 104 + (calm ? 0 : 5 * Math.sin(time * 2.3)));
    fly(tx, ty, dt, down ? 46 : 30);
    if (down && Math.hypot(tx - me.x, ty - me.y) < 3) {
      Object.assign(me, { x: tx, y: ty, vx: 0, vy: 0, way: dir, pace: 0 });
      me.open = Math.max(0, me.open - dt * 5);
      return;
    }
    me.open = Math.min(1, me.open + dt * 8);
    me.pace = 100;
    if (Math.abs(me.vx) > 14) me.way = Math.sign(me.vx);
  }
  /* pulled towards a place like something on a soft spring */
  function fly(x, y, dt, k) {
    const c = 2 * Math.sqrt(k);
    me.vx += (k * (x - me.x) - c * me.vx) * dt;
    me.vy += (k * (y - me.y) - c * me.vy) * dt;
    me.x += me.vx * dt;
    me.y += me.vy * dt;
  }

  /* ---------- errands ---------- */
  const left = () => (S().day === DAY.state.n ? A_DAY - S().n : A_DAY);
  function off(job) {
    const q = S();
    Object.assign(q, { n: A_DAY - left() + 1, day: DAY.state.n });
    q.job = { ...job, day: DAY.state.n, at: world.hour + HOUR };
    closeModal();
    Object.assign(me, { out: 1.8, open: 1, still: 0 });
    SOUND.play('coo', { pitch: 1.6 });
    toast(`${name()} is off. An hour, perhaps less.`, 3);
    saveGame();
  }
  const due = j => DAY.state.n > j.day || world.hour >= j.at;
  function deliver() {
    const j = S().job;
    if (j.kind === 'seeds') {
      if (DAY.crammed(j.k, j.n)) return void (j.at = world.hour + 0.3); // she keeps them in her beak until there is room
      DAY.gain(j.k, j.n, me.x, me.y, me.on === 'ship' ? 1 : 0);
      toast(`${name()} is back, with ${j.n} packet${j.n > 1 ? 's' : ''}. “Seeds before noon, gossip after!”`, 5);
    } else {
      S().heard = j.says;
      toast(`${name()}, in ${FRIENDS.name(j.id)}’s voice: “${j.says}”`, 6);
      if (j.gives && BAG.room(j.gives, 1)) DAY.gain(j.gives, 1, me.x, me.y, me.on === 'ship' ? 1 : 0);
    }
    delete S().job;
    me.love = 1.5;
    WALK_CALL();
    saveGame();
    updateHud();
  }
  const WALK_CALL = () => SOUND.play('coo', { pitch: 1.5 });

  const goods = () => Object.keys(DAY.state.inv).filter(k => !DAY.ITEMS[k].seed);
  const to = k => Object.keys(FRIENDS.WHO).filter(id => FRIENDS.mayGive(id, k));
  function page() {
    let at = '';
    const n = left(),
      main = () => {
        const notes = BOARD.ready();
        return `<h2>${name()}</h2><p class="quote">“${S().heard || WREN}”</p><p>${S().job ? 'She is on her way.' : n ? `She can fly ${n === 2 ? 'twice' : 'once'} more today.` : 'She has flown enough today. Tomorrow again.'}</p><div class="choices">${DAY.btn('at gift', 'Take a present to somebody', !n || !goods().length, true)}${notes.map((o, i) => DAY.btn('note ' + i, `Take ${o.n} ${DAY.ITEMS[o.k].n.toLowerCase()} to ${FRIENDS.name(o.id)}, as the board asks`, !n, true)).join('')}${DAY.btn('at seeds', 'Fetch seeds from Marisol', !n || DAY.state.coins < 15, true)}${DAY.btn('home', 'Stay at home')}</div>`; // prettier-ignore
      };
    DAY.panel(
      'bird',
      () => {
        if (at === 'gift')
          return `<h2>A present</h2>${DAY.shelf('bird', goods().map(k => ({ k, n: DAY.has(k) })), k => {
            const L = to(k);
            return DAY.about(k, L.length ? 'For whom? By your own hand it counts for more.' : 'Everybody has had a present lately.', L.map(id => DAY.btn(`to ${id}`, FRIENDS.name(id), false, true)).join(''));
          })}`; // prettier-ignore
        if (at === 'seeds')
          return `<h2>Seeds from Marisol</h2>${DAY.shelf('birdseed', DAY.packets().map(k => ({ k, n: DAY.has(k), dim: DAY.state.coins < DAY.ITEMS[k].buy })), k => {
            const c = DAY.ITEMS[k].buy;
            return DAY.about(k, DAY.sowing(k), [1, 3, 6].map(m => DAY.btn('buy ' + m, `${m} · ${m * c} coins`, DAY.state.coins < m * c, true)).join(''));
          })}`; // prettier-ignore
        return main();
      },
      (v, k) => {
        const it = DAY.chosen(at === 'seeds' ? 'birdseed' : 'bird');
        if (v === 'at') return void (at = k);
        if (v === 'home') {
          closeModal();
          WALK.call(false);
          return true;
        }
        if (v === 'note') {
          const o = BOARD.ready()[+k];
          if (!o || !left()) return;
          off({ kind: 'note', id: o.id, ...BOARD.sent(o) });
          return true;
        }
        if (v === 'to') {
          const q = to(it || goods()[0]).includes(k) && left() && FRIENDS.sent(k, it || goods()[0]);
          if (!q) return;
          off({ kind: 'gift', id: k, says: q.says, gives: q.love ? BACK[k] || 'clam' : '' });
          return true;
        }
        if (v === 'buy') {
          const s = DAY.packets().includes(it) ? it : DAY.packets()[0],
            sum = DAY.ITEMS[s].buy * +k;
          if (DAY.state.coins < sum || !left()) return;
          DAY.state.coins -= sum;
          SOUND.play('coin');
          off({ kind: 'seeds', k: s, n: +k });
          return true;
        }
      },
    );
  }

  /* ---------- touched ---------- */
  const awake = () => friend() && WALK.here() && !me.away && !me.out;
  const at = (wx, y, slack = 6) => {
    if (!awake()) return false;
    const x = me.x + (me.on === 'ship' ? ship.x : 0);
    return Math.abs(wx - x) < 11 + slack && y > me.y - 30 - slack && y < me.y + 2 + slack;
  };
  function pet() {
    me.love = 1.5;
    me.ask = 12;
    S().pet = DAY.state.n;
    WALK_CALL();
    toast(`“${S().heard || WREN}”`, 3);
  }
  const doing = () => ({ s: `Pet ${name()}`, act: 'pet', aim: { x: me.x, y: me.y - 14 }, f: pet });
  const call = () => (WALK.follows() ? page() : WALK.visit(() => perform(doing())));
  const close = d => awake() && !!S().home && Math.abs(player.x - me.x) < d && Math.abs(player.y - me.y) < 12;
  const option = () => (me.ask > 0 && close(60) ? WALK.option() : null);
  const nearby = () => (close(50) && S().pet !== DAY.state.n ? { ...doing(), x: player.x, y: player.y } : null);

  function update(dt) {
    for (const k of ['wait', 'ask', 'love']) me[k] = Math.max(0, me[k] - dt);
    me.hop = Math.max(0, me.hop - dt * 3.4);
    me.blink = me.blink < 0 ? 2 + 4 * Math.random() : me.blink - dt;
    if (Math.random() < dt * 0.4) me.tilt = me.tilt ? 0 : 0.35 * (Math.random() < 0.5 ? -1 : 1);
    if (!friend()) return;
    me.step += dt * (me.open > 0.1 ? 1 : 0);
    const j = S().job;
    if (me.out > 0) {
      /* up and away, and then she is gone */
      me.out -= dt;
      me.open = 1;
      me.vx += (me.way * 330 - me.vx) * dt * 2;
      me.vy += (-190 - me.vy) * dt * 2;
      me.x += me.vx * dt;
      me.y += me.vy * dt;
      if (me.out <= 0) Object.assign(me, { out: 0, away: 1 });
      return;
    }
    if (j && me.away) {
      if (!due(j) || arranging || !$('modal').hidden) return;
      Object.assign(me, { away: 0, on: player.on, room: player.room ? player.room.k : null, x: player.x - player.dir * (player.room ? 90 : viewW / 2 + 40), y: player.y - (player.room ? 120 : 260), vx: 0, vy: 0, way: player.dir }); // prettier-ignore
      if (S().home) me.home = 1; // she looks for him first, and then goes home
    }
    if (j) {
      beside(dt);
      if (Math.abs(me.x - player.x) < 60) deliver();
      if (!S().job && S().home) settle();
      return;
    }
    if (me.away) me.away = 0;
    WALK.update(dt);
    if (S().home) me.open = Math.max(0, me.open - dt * 5);
  }

  /* ---------- the picture: parts of 40 x 40 ---------- */
  const PART = ['perch', 'fly', 'head', 'tail', 'wing', 'far'],
    SIZE = 0.74;
  const part = (c, n, x, y, turn, px, py, sy = 1) => {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    c.scale(1, sy);
    c.drawImage(images.bird, PART.indexOf(n) * 120, 0, 120, 120, -px, -py, 40, 40);
    c.restore();
  };
  const dot = (c, x, y, a, b, colour) => {
    c.fillStyle = colour;
    c.beginPath();
    c.ellipse(x, y, a, b, 0, 0, 7);
    c.fill();
  };
  function head(c, x, y, turn, shut) {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    part(c, 'head', 0, 0, 0, 18, 26);
    if (shut) {
      c.strokeStyle = '#4a2a26';
      c.lineWidth = 1.3;
      c.beginPath();
      c.arc(5, -8.4, 2.4, 0.3, Math.PI - 0.3);
      c.stroke();
    } else {
      dot(c, 5.6, -7.3, 1.75, 2, '#20141c');
      dot(c, 6.2, -8.2, 0.65, 0.7, '#fffaf0');
    }
    c.restore();
  }
  const worn = (c, x, y, sway) => friend() && COMPANY.scarf(c, 'bird', x, y, 0.5, sway);
  /* she stands on 20, 37 */
  function perched(c, { breath = 0, tilt = 0, shut = false } = {}) {
    part(c, 'tail', 13.4, 28, 0.42 + 0.02 * breath, 20, 5, 0.8);
    part(c, 'perch', 20, 37, 0, 20, 37, 1 + 0.008 * breath);
    worn(c, 22.6, 12.4, 0.05 * breath);
    head(c, 21.6, 12.6 - breath * 0.3, tilt, shut);
  }
  function flying(c, beat) {
    part(c, 'far', 22.6, 16, 0.1 + 0.18 * beat, 24, 33, 0.94 * beat);
    part(c, 'tail', 10.4, 20.4, 1.44 - 0.06 * beat, 20, 5, 0.9);
    part(c, 'fly', 20, 19, 0, 20, 19);
    worn(c, 30, 16.6, 0.7 + 0.15 * beat);
    head(c, 30.4, 18.6, 0.08, false);
    part(c, 'wing', 19.6, 17.6, 0.1 + 0.18 * beat, 24, 33, beat);
  }
  function draw(c) {
    const breath = calm ? 0 : Math.sin(time * 2.1),
      hop = me.open > 0.5 ? 0 : (me.pace ? Math.abs(Math.sin(time * 9)) * 4 : 0) + Math.sin(Math.min(1, me.hop) * Math.PI) * 6 * (calm ? 0.3 : 1), // prettier-ignore
      asleep = !!S().home && world.hour >= 21;
    c.save();
    c.translate(me.x, me.y - hop);
    if (me.open > 0.5) c.rotate(clamp(me.vy / 420, -0.5, 0.4) * me.way);
    c.scale(me.way * SIZE, SIZE);
    c.translate(-20, -37);
    if (me.open > 0.5) {
      /* a few beats, then a glide; slow when she is carried, quick when she has to catch up */
      const quick = 13 + Math.min(9, Math.hypot(me.vx, me.vy) / 30),
        beat = calm ? 0.7 : Math.sin(me.step * quick);
      c.translate(0, 8 - beat * 1.6);
      flying(c, Math.abs(beat) < 0.12 ? 0.12 * (Math.sign(beat) || 1) : beat > 0 ? beat : beat * 0.8);
    } else perched(c, { breath, tilt: me.tilt, shut: asleep || me.love > 0 || me.blink < 0.12 });
    c.restore();
    if (me.love > 0) {
      const t = 1.5 - me.love;
      c.globalAlpha = Math.min(1, me.love * 2);
      DAY.pic(c, 'heart', me.x + 3 * Math.sin(t * 5), me.y - 36 - t * 16, 15);
      c.globalAlpha = 1;
    }
  }
  const box = place => {
    if (!friend() || me.away) return null;
    if (me.on !== (place === 'land' ? 'land' : 'ship')) return null;
    const room = place && place.k ? place.k : null;
    return me.room === room ? [me.x - 46, me.y - 76, me.x + 46, me.y + 40] : null;
  };
  const lively = () => friend() && (me.open > 0 || me.pace || me.hop || me.love > 0 || me.blink < 0.2 || me.out > 0);
  function portraits(m) {
    for (const q of m.querySelectorAll('canvas[data-bird]')) {
      const c = q.getContext('2d'),
        z = q.width / 46;
      c.setTransform(z, 0, 0, z, z * 2, z * 5);
      perched(c);
    }
  }

  /* ---------- Auntie Ondo: every ninth day her cart stands before the Guild ---------- */
  const visit = () => DAY.state.n % EVERY === 0,
    here = () => visit() && world.hour >= FROM && world.hour < TO;
  const ROW = { at: FROM, hold: '', do: [{ x: CART + 62, dir: -1, sec: 1e4 }] };
  const row = id => (id === 'ondo' && here() ? ROW : null);
  /* the first talk. true: she has said what she came for */
  function meet() {
    if (friend()) return false;
    const L = [
      'Hold still, child. No, not you. Her.',
      '<i>The bird on her shoulder leans forward, and looks at you with one eye, and then with the other.</i>',
      `“${WREN}”`,
      '<i>It is Grandpa’s voice. The third step of the ladder has been loose for as long as you can remember.</i>',
      'Years I have carried her. I found her on a mast after a storm, and every day she says that. I sell from every harbour here to the south, and nowhere is there a third step. So it is yours, is it?',
      'I do not sell her. One does not sell a sentence. She has found her step, that is all.',
    ];
    DAY.open(
      `<h2>Auntie Ondo</h2>${L.map(s => `<p>${s}</p>`).join('')}<div class="hen"><canvas data-bird width="144" height="144" style="width:72px;height:72px"></canvas><div><input id="birdName" maxlength="12" autocomplete="off" spellcheck="false" aria-label="Her name" value="${NAMES[0]}"></div><div class="do">${DAY.btn('other', 'Another name')}${DAY.btn('yes', 'Come along', false, true)}</div></div>`,
      v => {
        const box = $('birdName');
        if (v === 'other') return void (box.value = NAMES[(NAMES.indexOf(box.value) + 1) % NAMES.length]);
        join(box.value);
      },
    );
    return true;
  }
  function join(s = '') {
    Object.assign(S(), {
      st: 1,
      name:
        s
          .replace(/[<>&"]/g, '')
          .trim()
          .slice(0, 12) || NAMES[0],
      home: null,
    });
    closeModal();
    COMPANY.along(WALK);
    Object.assign(me, { on: player.on, room: player.room ? player.room.k : null, x: player.x + 60, y: player.y - 80, vx: 0, vy: 0, open: 1, love: 1.5 }); // prettier-ignore
    WALK_CALL();
    toast(`${name()}. Touch her to send her somewhere: with a present, with an order, or for seeds.`, 5);
    saveGame();
    updateHud();
  }
  const side = () => (here() && !friend() ? 'A stranger with a bird, before the Guild · until 18:00' : '');
  const soon = () => ((DAY.state.n + 1) % EVERY ? null : ['feather', 'A small sail with a bird painted on it, still far out']); // prettier-ignore
  return {
    me,
    S,
    WALK,
    CART,
    friend,
    settle,
    call,
    at,
    option,
    nearby,
    update,
    draw,
    box,
    lively,
    portraits,
    page,
    row,
    here,
    meet,
    join,
    side,
    soon,
    left,
  };
})();
