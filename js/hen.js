/* HEN: the coop on the raft, the Puffhen who lives in it, the egg she hides every morning, and the churn that makes custard of it.
   Pictures: art/kit/raft.py (coop, crank) and art/kit/creatures.py (the hen in parts, on img/hen.webp). Numbers: docs/PLAN.md, 2a+c2.
   Kept: DAY.state.hen = { st: 1 Tobi has the wood, 2 the coop stands; k: which hen, name; p: days petted; pet: the last of them;
   egg: number of the hiding place or null, n: how many eggs lie there; nest: eggs waiting in the coop; mix: { n, till } }. Nothing here can be lost, and nobody falls ill. */
'use strict';
const HEN = (() => {
  const PRICE = 100,
    NEED = { coins: 250, wood: 6 },
    FROM = 8, // the day Tobi offers the coop
    MOST = 5,
    HEART = 4, // so many petted days for one heart
    TWO = 0.35, // with a full heart: how often there are two
    ROOM = 3, // eggs in the churn
    HOURS = 3,
    BED = 20,
    COOP = RAFT.PLACES[1],
    DOOR = COOP - 47,
    CHURN = COOP + 65,
    LANES = [
      [COOP - 14, 74, 'coop'],
      [CHURN, 20, 'churn'],
    ];
  const KINDS = {
    dandelion: { n: 'Dandelion', names: ['Butter', 'Dumpling', 'Sunday'], is: 'She wants to be where you are. All the time.', pet: ['She climbs onto your foot, so that you stay.', 'She leans on you until you lean back.'] }, // prettier-ignore
    biscuit: { n: 'Biscuit', names: ['Pepper', 'Mischief', 'Ginger'], is: 'She has opinions about shoelaces.', pet: ['She undoes your shoelace while you are busy.', 'She looks innocent. Something is missing.'] }, // prettier-ignore
    fog: { n: 'Fog', names: ['Misty', 'Pebble', 'Whisper'], is: 'She is shy. Sit still, and she comes.', pet: ['She holds very still, and then a little closer.', 'She closes her eyes. That is a lot, for her.'] }, // prettier-ignore
  };
  /* where she hides it: x on the boat, and what she looks at when she gives it away */
  const HIDES = [
    [() => RAFT.LAMP[0] + 24, 'the lamp at the far end'],
    [() => RAFT.PLACES[2] - 30, 'the empty place on the raft'],
    [() => RAFT.PLACES[2] + 40, 'the empty place on the raft'],
    [() => COOP - 118, 'the ramp of her own house'],
    [() => CHURN + 34, 'the churn'],
    [() => RAFT.PLACES[0] - 112, 'the near end of the field'],
    [() => RAFT.PLACES[0] + 114, 'the far end of the field'],
    [() => DAY.CRATE + 42, 'the crate at the stern'],
    [() => DAY.CRATE + 92, 'the stern deck'],
    [() => helmX() - 76, 'the helm. Of all places'],
  ];
  const S = () => DAY.state.hen,
    stands = () => S()?.st === 2 && RAFT.whole(),
    lives = () => stands() && !!S().k,
    petted = () => S().pet === DAY.state.n,
    hearts = () => Math.min(MOST, Math.floor((S()?.p || 0) / HEART)),
    now = () => DAY.state.n * 24 + world.hour,
    eggs = n => (n > 1 ? `${n} eggs` : 'the egg'),
    out = () => player.on === 'ship' && !player.room;

  /* ---------- where she is ---------- */
  const me = { x: DOOR - 40, y: DECK, way: 1, pace: 0, step: 0, aim: null, rest: 1, peck: 0, puff: 0, love: 0, blink: 2, wait: 0, tell: 0, in: false, near: false }; // prettier-ignore
  const FOOT = DOOR - 30, // the lower end of the ramp
    TOP = 19; // and how high the upper one lies
  const height = x => DECK - TOP * clamp((x - FOOT) / 26, 0, 1);
  /* near a lamp she stays up two hours longer */
  const LIGHT = 2,
    bed = () => BED + (DECOR.bright(COOP, 190) ? LIGHT : 0),
    asleep = () => world.hour >= bed() || world.hour < 5.5;
  function settle() {
    Object.assign(me, { pace: 0, aim: null, rest: 1, peck: 0, puff: 0, love: 0, wait: 0, tell: 0, near: false });
    if (lives() && petted() && S().egg != null) me.tell = 1e9;
    me.in = asleep();
    me.x = me.in ? DOOR : COOP - 100;
    me.y = me.in ? DECK - TOP : DECK;
  }
  /* what she would like to do next; each kind has its own idea of a good place */
  function idea() {
    const a = RAFT.LEFT + 24,
      b = sternX - 26,
      close = out() && player.x < sternX + 20,
      r = Math.random();
    if (close && !petted() && S().k !== 'fog') return clamp(player.x + (me.x < player.x ? -30 : 30), a, b);
    if (S().k === 'dandelion' && close && r < 0.7) return clamp(player.x + (r < 0.35 ? -34 : 34), a, b);
    if (S().k === 'fog' && r < 0.6) return COOP - 100 + 60 * (r - 0.3);
    return clamp(me.x + (Math.random() - 0.5) * (S().k === 'biscuit' ? 420 : 220), a, b);
  }
  function walk(dt, to, pace) {
    const d = to - me.x;
    if (Math.abs(d) < 1.5) return ((me.pace = 0), true);
    me.way = Math.sign(d);
    me.pace = pace;
    me.x += me.way * Math.min(Math.abs(d), pace * dt);
    me.y = me.in ? height(me.x) : DECK;
    const was = me.step;
    me.step += dt * clamp(pace / 6, 7, 17);
    if (((was / Math.PI) | 0) !== ((me.step / Math.PI) | 0) && out() && Math.abs(player.x - me.x) < 260) SOUND.play('pip_step', { vol: 0.5, pitch: 0.8 }); // prettier-ignore
    return false;
  }
  function update(dt) {
    if (!lives()) return;
    for (const k of ['puff', 'love', 'wait', 'peck', 'tell']) me[k] = Math.max(0, me[k] - dt);
    me.blink = me.blink < 0 ? 1.5 + 4 * Math.random() : me.blink - dt;
    if (!RAFT.seen()) return void (me.near = false);
    if (me.puff > 0 || me.wait > 0) return void (me.pace = 0);
    /* to bed: round to the foot of the ramp, then up */
    if (asleep()) {
      if (me.in) walk(dt, DOOR, 34);
      else if (walk(dt, FOOT, 52)) me.in = true;
      return;
    }
    if (me.in) {
      if (walk(dt, FOOT, 40)) me.in = false;
      return;
    }
    /* two hearts: she comes running when he steps onto the raft */
    const close = out() && player.x < sternX;
    if (close && !me.near && hearts() >= 2) {
      me.aim = clamp(player.x - 30, RAFT.LEFT + 24, sternX - 26);
      me.run = true;
      SOUND.play('cluck', { pitch: 1.15 });
    }
    me.near = close;
    if (me.aim != null) {
      if (walk(dt, me.aim, me.run ? 150 : 44)) {
        me.aim = null;
        me.run = false;
        me.rest = 1 + 3 * Math.random();
        if (Math.random() < 0.6) me.peck = 0.9 + Math.random();
      }
      return;
    }
    me.pace = 0;
    if (!me.peck && (me.rest -= dt) < 0) me.aim = idea();
  }

  /* ---------- petting ---------- */
  function pet() {
    const q = S(),
      first = !petted();
    player.dir = Math.sign(me.x - player.x) || player.dir;
    me.way = -player.dir;
    me.puff = 1.7;
    me.love = 1.5;
    me.wait = 3.4;
    SOUND.play('coo');
    if (first) {
      const was = hearts();
      q.p = (q.p || 0) + 1;
      q.pet = DAY.state.n;
      if (hearts() > was) {
        SOUND.play('goal');
        toast(`${q.name}: ${hearts()} heart${hearts() > 1 ? 's' : ''}. ${{ 2: 'From now on she comes running.', [MOST]: 'Some mornings there will be two eggs.' }[hearts()] || 'She knows your step by now.'}`, 4.5); // prettier-ignore
      } else if (q.egg != null) toast(`${q.name} looks very hard at ${HIDES[q.egg][1]}.`, 4.5);
      else toast(KINDS[q.k].pet[q.p % 2], 3.5);
      if (q.egg != null) me.tell = 1e9; // until he has it, it shines
    } else toast(q.egg != null ? `${q.name} looks at ${HIDES[q.egg][1]} again.` : KINDS[q.k].pet[(me.n = (me.n || 0) + 1) % 2], 3); // prettier-ignore
    saveGame();
    updateHud();
  }
  const petting = () => ({ s: `Pet ${S().name}`, act: 'pet', aim: { x: me.x, y: me.y - 16 }, f: pet });

  /* ---------- the egg ---------- */
  const eggAt = () => (stands() && S().egg != null ? HIDES[S().egg][0]() : null);
  function found() {
    const x = eggAt(),
      n = S().n || 1;
    if (x == null || DAY.crammed('egg', n)) return;
    S().egg = null;
    me.tell = 0;
    FEEL.hit('pick', x, DECK - 6, { quiet: true });
    DAY.gain('egg', n, x, DECK - 24, 1);
    SOUND.play('soft');
    if (n > 1) toast('Two! She is very pleased with herself.', 3.5);
    else if (!DAY.state.seen.egg) toast('Still warm. The churn beside the coop makes custard of it.', 4.5);
    DAY.state.seen.egg = 1;
    saveGame();
    updateHud();
  }
  const finding = () => ({ s: S().n > 1 ? 'Two eggs!' : 'An egg!', act: 'pluck', f: found });
  function empty() {
    const n = S().nest || 0;
    if (!n || DAY.crammed('egg', n)) return;
    S().nest = 0;
    DAY.gain('egg', n, COOP - 8, DECK - 46, 1);
    SOUND.play('soft');
    shipDirty = true;
    saveGame();
  }

  /* ---------- the churn ---------- */
  const mix = () => S().mix,
    done = () => mix() && now() >= mix().till;
  function churn() {
    const m = mix();
    if (m && done()) {
      if (DAY.crammed('custard', m.n)) return;
      S().mix = null;
      DAY.gain('custard', m.n, CHURN, DECK - 50, 1);
      SOUND.play('dish');
    } else if (m) return toast(`It turns by itself. Custard at ${clock(m.till)}.`, 3);
    else {
      const n = Math.min(ROOM, DAY.has('egg'));
      if (!n) return toast(`Eggs go in, custard comes out, ${HOURS} hours later. Up to ${ROOM} at a time.`, 4);
      DAY.take('egg', n);
      S().mix = { n, till: now() + HOURS };
      SOUND.play('wood');
      FEEL.wobble('churn', 0.5);
      toast(`Round it goes. Custard at ${clock(S().mix.till)}.`, 3.5);
    }
    saveGame();
    updateHud();
  }
  const clock = t => {
    const m = Math.round((t % 24) * 6) * 10;
    return `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, '0')}`;
  };
  const churning = () => ({
    s: done() ? 'Take the custard' : mix() ? 'Churning' : DAY.has('egg') ? `Churn ${eggs(Math.min(ROOM, DAY.has('egg')))}` : 'The churn', // prettier-ignore
    act: done() || (!mix() && DAY.has('egg')) ? 'reach' : undefined,
    quiet: !!mix() && !done(),
    f: churn,
  });
  const house = () =>
    S().nest
      ? { s: `Take ${eggs(S().nest)} from the nest`, act: 'reach', f: empty }
      : { s: S().k ? `${S().name}’s house` : 'An empty coop', quiet: true, f: () => toast(!S().k ? `Straw, a round door, and nobody in it. Mira knows somebody, ${PEOPLE.where('mira')}.` : asleep() ? 'A ball of feathers, breathing.' : `${S().name} is out. ${petted() ? 'Tomorrow there will be an egg somewhere.' : 'She has not been petted today.'}`, 4) }; // prettier-ignore

  /* ---------- what one can do ---------- */
  const here = o => ({ x: player.x, y: player.y, ...o });
  /* an egg goes before everything else that is offered there */
  const eggNear = () => {
    const x = out() && player.ground ? eggAt() : null;
    return x != null && Math.abs(x - player.x) < 24 && Math.abs(player.y - DECK) < 3 ? here(finding()) : null;
  };
  function option() {
    if (!stands() || !out() || !player.ground || player.x > sternX) return null;
    if (lives() && !petted() && !me.in && Math.abs(me.x - player.x) < 34) return here(petting());
    if (Math.abs(player.x - CHURN) < 30) return here(churning());
    if (Math.abs(player.x - COOP + 26) < 56) return here(house());
    return null;
  }
  /* a touch: true if it was meant for her or hers */
  function tap(x, y, finger) {
    if (!stands() || player.room || player.on !== 'ship' || y > KEEL) return false;
    const to = (at, o) => {
        if (player.st === 'helm') player.st = 'walk';
        const side = player.x < at ? -1 : 1;
        travel({ x: clamp(at + side * 22, RAFT.LEFT + 14, bowX() - 6), s: 0, y: DECK, f: () => {
          player.dir = Math.sign(at - player.x) || 1;
          perform(o());
        } }); // prettier-ignore
        return true;
      },
      e = eggAt();
    if (e != null && Math.abs(x - e) < 11 + finger && y > DECK - 22 - finger && y < DECK + 8 + finger)
      return to(e, finding);
    if (lives() && Math.abs(x - me.x) < 15 + finger && y > me.y - 36 - finger && y < me.y + 4 + finger) {
      if (me.in) return to(COOP - 26, house);
      me.wait = 6;
      me.aim = null;
      return to(me.x, petting);
    }
    if (y > DECK + 10 || y < DECK - 130) return false;
    if (Math.abs(x - CHURN) < 28 && y > DECK - 72) return to(CHURN, churning);
    if (x > COOP - 104 && x < COOP + 32) return to(COOP - 26, house);
    return false;
  }

  /* ---------- Tobi builds, Mira sells ---------- */
  const job = () =>
    RAFT.whole() && !S() && DAY.state.n >= FROM
      ? { k: 'coop', name: 'A coop and a churn', need: NEED, go: 'Have it built', line: 'On the raft by tomorrow morning. A round door, dry straw, and a churn for custard.' } // prettier-ignore
      : null;
  function hire() {
    DAY.state.hen = { st: 1 };
    toast('“A house for one hen. Hm. She will want a window.” Ready in the morning!', 4.5);
    SOUND.play('goal');
  }
  const sells = () => stands() && !S().k;
  function shop() {
    FRIENDS.hello('mira');
    DAY.panel(
      'hens',
      () =>
        `<h2>Mira <b class="coin">${DAY.icon('coin', 20)}${DAY.state.coins}</b></h2><p class="quote">“First one’s always special. Two hundred and fifty, they cost. Pay me what you can: a hundred.”</p>${DAY.shelf(
          'hens',
          Object.keys(KINDS).map(k => ({ k, name: KINDS[k].n, art: face(k, 40) })),
          k => DAY.about(k, KINDS[k].is, DAY.btn('take ' + k, `She comes with me · ${PRICE}`, DAY.state.coins < PRICE, true), '', KINDS[k].n, face(k, 76)), // prettier-ignore
        )}`,
      (v, k) => {
        if (v !== 'take' || DAY.state.coins < PRICE || !sells()) return;
        DAY.take('coins', PRICE);
        Object.assign(S(), { k, name: KINDS[k].names[0], p: 0, pet: 0 });
        settle();
        SOUND.play('cluck');
        saveGame();
        christen();
        return true;
      },
    );
  }
  /* a name is there already: whoever does not want to type just says yes */
  function christen() {
    const L = KINDS[S().k].names;
    let i = 0;
    const keep = () => {
      const s = ($('henName')?.value || '')
        .replace(/[<>&"]/g, '')
        .trim()
        .slice(0, 12);
      if (s) S().name = s;
    };
    DAY.open(
      `<h2>What is her name?</h2><div class="hen">${face(S().k, 96)}<div><input id="henName" maxlength="12" autocomplete="off" spellcheck="false" aria-label="Her name" value="${S().name}"><div class="do">${DAY.btn('other', 'Another name')}${DAY.btn('yes', 'That is her name', false, true)}</div></div></div><p class="quote">“Pet her every morning. She will hide an egg to thank you. Do not let her see you laugh.”</p>`,
      v => {
        if (v === 'other') {
          $('henName').value = L[++i % L.length];
          return void SOUND.play('cluck', { pitch: 1 + 0.08 * (i % 3) });
        }
        keep();
        closeModal();
        saveGame();
        toast(`${S().name} waits for you on the raft.`, 4);
      },
    );
  }
  const face = (k, z) => `<canvas data-hen="${k}" width="${z * 2}" height="${z * 2}" style="width:${z}px;height:${z}px"></canvas>`; // prettier-ignore
  function portraits(m) {
    for (const q of m.querySelectorAll('canvas[data-hen]')) {
      const c = q.getContext('2d'),
        z = q.width / 60;
      c.setTransform(z, 0, 0, z, z * 2, z * 3);
      figure(c, q.dataset.hen, {});
    }
  }

  /* ---------- night and morning ---------- */
  function dawn() {
    const q = S();
    if (!q) return [];
    if (q.st === 1) {
      q.st = 2;
      DECOR.clearDeck(); // what stood in the way goes into store
      shipDirty = true;
      return [['star', 'Tobi is done: a coop on the raft, and a churn beside it']];
    }
    if (!q.k) return [];
    const L = [];
    if (q.egg != null) {
      q.nest = (q.nest || 0) + (q.n || 1);
      q.egg = null;
      L.push(['egg', `${q.name} rolled yesterday’s egg into the nest`]);
    }
    if (q.pet === DAY.state.n - 1) {
      let i = Math.floor(Math.random() * HIDES.length);
      if (i === q.last) i = (i + 1) % HIDES.length;
      Object.assign(q, { egg: i, last: i, n: hearts() === MOST && Math.random() < TWO ? 2 : 1 });
      L.push(['egg', `${q.name} has hidden an egg somewhere`]);
    }
    if (done()) L.push(['custard', 'The churn has stopped: custard']);
    me.tell = 0;
    return L;
  }
  /* what the evening says about tomorrow, and what is still open today */
  const waiting = () => {
    const q = S();
    if (!q) return [];
    if (q.st === 1) return [['star', 'Tobi finishes the coop']];
    return q.k && petted() ? [['egg', `${q.name} hides an egg. Where, she will not say`]] : [];
  };
  const missed = () => (lives() && !petted() ? `${S().name} has not been petted today.` : '');
  const star = () => {
    if (job()) return DAY.all(NEED) ? `A coop for the raft: see Tobi, ${PEOPLE.where('tobi')}` : null;
    if (sells()) return DAY.state.coins >= PRICE ? `The coop is empty. Ask Mira, ${PEOPLE.where('mira')}` : `A Puffhen from Mira · coins ${DAY.state.coins}/${PRICE}`; // prettier-ignore
    return lives() && !S().p ? `Pet ${S().name}, on the raft` : null;
  };
  /* her card on the harvest page */
  const card = () =>
    lives()
      ? `<div class="hen">${face(S().k, 64)}<div><h3>${S().name}</h3><span class="hearts" aria-label="${hearts()} of ${MOST} hearts">${Array.from({ length: MOST }, (_, i) => DAY.icon(i < hearts() ? 'heart' : 'hollow', 20)).join('')}</span><small>${petted() ? 'Petted today. Tomorrow there will be an egg.' : 'Not petted yet today.'}</small></div></div>`
      : '';

  /* ---------- how she looks ---------- */
  const BOX = 56,
    SIZE = 0.66,
    ROW = Object.keys(KINDS),
    PART = ['body', 'puff', 'head', 'wing', 'leg'];
  /* one part of the hen: moved by x, y, turned round the point px, py */
  const part = (c, k, n, x = 0, y = 0, turn = 0, px = 0, py = 0) => {
    c.save();
    c.translate(x + px, y + py);
    c.rotate(turn);
    c.drawImage(images.hen, PART.indexOf(n) * BOX * 3, ROW.indexOf(k) * BOX * 3, BOX * 3, BOX * 3, -px, -py, BOX, BOX);
    c.restore();
  };
  const eye = (c, x, y, mood) => {
    c.fillStyle = c.strokeStyle = '#2a1a22';
    c.lineCap = 'round';
    c.lineWidth = 1.2;
    c.beginPath();
    if (mood === 'glad') c.arc(x, y + 1.2, 2.3, Math.PI * 1.1, Math.PI * 1.9);
    else if (mood === 'shut') c.arc(x, y - 0.6, 2.2, Math.PI * 0.1, Math.PI * 0.9);
    else {
      c.arc(x, y, 1.95, 0, 7);
      c.fill();
      c.fillStyle = '#fffaf0';
      c.beginPath();
      c.arc(x + 0.7, y - 0.8, 0.7, 0, 7);
      return c.fill();
    }
    c.stroke();
  };
  /* in a box of 56 by 56, standing at 27, 52 and looking right */
  function figure(c, k, { step = 0, walk = 0, peck = 0, puff = 0, mood = 'up', breath = 0, sit = 0 }) {
    const s = Math.sin(step),
      bob = Math.abs(Math.cos(step)) * walk * 1.6 - breath,
      low = sit * 8;
    if (!sit) for (const [x, q] of [[3, 1], [-4, -1]]) part(c, k, 'leg', x, 19 - Math.max(0, s * q) * walk * 2.5, -s * q * walk * 0.55, 28, 20); // prettier-ignore
    if (puff > 0) {
      const z = 0.86 + 0.14 * Math.min(1, puff * 1.2) + breath * 0.02;
      c.save();
      c.translate(27, 48 + low);
      c.scale(z, z * (1 + breath * 0.01));
      c.translate(-28, -48);
      part(c, k, 'head', -1, -10.5);
      part(c, k, 'puff');
      c.fillStyle = '#7a3c1c';
      c.beginPath();
      c.ellipse(47, 27.6, 4.4, 2.7, 0.1, 0, 7);
      c.fill();
      c.fillStyle = '#f0913c';
      c.beginPath();
      c.ellipse(47, 27.4, 3.8, 2.1, 0.1, 0, 7);
      c.fill();
      c.globalAlpha = 0.5;
      c.fillStyle = '#f08a94';
      c.beginPath();
      c.ellipse(39.4, 29.6, 2.8, 1.7, 0, 0, 7);
      c.fill();
      c.globalAlpha = 1;
      eye(c, 38.6, 24, mood);
      return c.restore();
    }
    c.save();
    c.translate(27, 40);
    c.rotate(peck * 0.3 + walk * 0.05 * s);
    c.translate(-27, -40 - bob);
    part(c, k, 'body');
    /* the head goes a beat ahead of the steps, as with every hen */
    c.save();
    c.translate(7.5 + 26 + walk * 1.8 * Math.sin(step * 2), -9 + 42);
    c.rotate(peck * 1.15);
    c.translate(-26, -42);
    part(c, k, 'head');
    eye(c, 31.5, 27, mood);
    c.restore();
    part(c, k, 'wing', -4, 2, -walk * 0.1 * Math.abs(s) + breath * 0.03, 34, 22);
    c.restore();
  }
  function draw(c) {
    const k = S().k,
      sleep = me.in && !me.pace,
      breath = calm ? 0 : Math.sin(time * (sleep ? 1.3 : 2.6)) * (sleep ? 1 : 0.4);
    if (!me.in) {
      c.globalAlpha = 0.25;
      c.fillStyle = '#20130a';
      c.beginPath();
      c.ellipse(me.x, me.y + 0.6, 13, 2, 0, 0, 7);
      c.fill();
      c.globalAlpha = 1;
    }
    const hop = me.puff > 1.45 && !calm ? Math.sin(((1.7 - me.puff) / 0.25) * Math.PI) * 6 : 0;
    c.save();
    c.translate(me.x, me.y - hop);
    c.scale(me.way * SIZE, SIZE);
    c.translate(-27, -52);
    figure(c, k, {
      step: me.step,
      walk: me.pace ? 1 : 0,
      peck: me.peck > 0 && !me.pace ? 0.5 + 0.5 * Math.sin(me.peck * 13) : 0,
      puff: sleep ? 0.7 : Math.min(1, (1.7 - me.puff) * 6) * (me.puff > 0 ? Math.min(1, me.puff * 5) : 0),
      mood: sleep ? 'shut' : me.puff > 0 ? 'glad' : me.blink < 0.12 ? 'shut' : 'up',
      breath,
      sit: sleep ? 0.45 : 0,
    });
    c.restore();
    if (me.love > 0) {
      const t = 1.5 - me.love;
      c.globalAlpha = Math.min(1, me.love * 2);
      DAY.pic(c, 'heart', me.x + 3 * Math.sin(t * 5), me.y - 42 - t * 16, 17);
      c.globalAlpha = 1;
    }
  }
  const box = () => (lives() && RAFT.seen() ? [me.x - 34, me.y - 82, me.x + 34, me.y + 6] : null);
  const lively = () => !!(me.pace || me.puff || me.love || me.peck || me.blink < 0.2);
  /* the egg, half under straw */
  function drawEgg(c) {
    const x = eggAt(),
      two = S().n > 1;
    c.globalAlpha = 0.28;
    c.fillStyle = '#20130a';
    c.beginPath();
    c.ellipse(x, DECK + 0.4, 12, 1.8, 0, 0, 7);
    c.fill();
    c.globalAlpha = 1;
    if (two) DAY.pic(c, 'egg', x - 6, DECK - 7.5, 17);
    DAY.pic(c, 'egg', x + (two ? 4 : 0), DECK - 7.5, 18);
    c.lineCap = 'round';
    /* a nest pressed flat: straws lie across each other, and only a few ends stick out */
    for (let i = 0; i < 20; i++) {
      const q = Math.sin(i * 12.9),
        w = Math.sin(i * 7.3),
        a = x + q * 8,
        l = 4.5 + 2 * Math.abs(w);
      c.strokeStyle = ['#a87a34', '#d2a850', '#ecd084'][i % 3];
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(a - l, DECK - 1.4 - 2.4 * Math.abs(w) - (q < 0 ? 1.6 : 0));
      c.quadraticCurveTo(a, DECK + 1.2 - (i % 4) * 0.7, a + l, DECK - 1.4 - 2 * Math.abs(q) - (q > 0 ? 1.6 : 0));
      c.stroke();
    }
    if (me.tell > 0) DAY.glint(c, x + 8, DECK - 19, time);
  }
  const eggBox = () => {
    const x = eggAt();
    return x != null && out() ? [x - 22, DECK - 32, x + 22, DECK + 5] : null;
  };
  /* the crank turns while there is something in it; a pot of custard stands there when it is done */
  function drawCrank(c) {
    const [a, b, w, h] = BOAT_ART.at.raft_crank,
      K = BOAT_ART.k;
    c.save();
    c.translate(CHURN, DECK - 36);
    c.rotate(mix() && !done() ? time * 3.4 : 0.5);
    c.drawImage(images.raft_crank, 0, 0, (w - a) * K, (h - b) * K, a, b, w - a, h - b);
    c.restore();
    if (done()) {
      DAY.pic(c, 'custard', CHURN, DECK - 76 + (calm ? 0 : Math.sin(time * 3) * 2), 24);
      DAY.glint(c, CHURN + 12, DECK - 86, time);
    }
  }
  const churnBox = () => (stands() && RAFT.seen() ? [CHURN - 24, DECK - 98, CHURN + 26, DECK - 14] : null);
  return {
    LANES,
    KINDS,
    HIDES,
    PRICE,
    NEED,
    COOP,
    CHURN,
    me,
    S,
    stands,
    lives,
    hearts,
    eggAt,
    settle,
    update,
    eggNear,
    option,
    tap,
    job,
    hire,
    sells,
    shop,
    portraits,
    dawn,
    waiting,
    missed,
    star,
    card,
    draw,
    box,
    lively,
    drawEgg,
    eggBox,
    drawCrank,
    churnBox,
    asleep,
    turning: () => !!mix(),
    glows: () => me.tell > 0,
  };
})();
