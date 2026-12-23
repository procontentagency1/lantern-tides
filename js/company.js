/* COMPANY: small friends who live with him. One of them comes along at a time; the others are at home, stroll about, and look up when he enters.
   js/pip.js and js/cat.js make a walker each: COMPANY.walker({ me, S, name, friend, gap, bed, call, nest, stay, who, face, can, unmet }).
   who, face, can, unmet: his key, his portrait, what he is good at, and where to look before he is found, for the page in the logbook.
   me: where he is this moment (on, room, x, y, way, pace, wait, rest, aim, hop); S().home: null while he comes along, or { k: name of a room or 'deck', x, y } */
'use strict';
const COMPANY = (() => {
  const ALL = [],
    roomOf = k => ship.rooms.find(r => r.k === k);

  function walker(q) {
    const { me, S } = q,
      GAP = q.gap; // how far behind he walks
    let trail = [];
    const follows = () => q.friend() && !S().home,
      here = () => me.on === player.on && me.room === (player.room ? player.room.k : null);

    const beside = () => {
      const f = player.room && DECOR.frame(player.room);
      trail = [];
      drop();
      Object.assign(me, { on: player.on, room: player.room ? player.room.k : null, y: player.y });
      me.x = player.x - player.dir * GAP;
      if (f) me.x = clamp(me.x, f.x + 20, f.x + f.w - 20);
      else if (me.on === 'ship') me.x = clamp(me.x, tail() + 14, bowX() - 14);
      if (Math.abs(me.x - player.x) < 24) me.x = player.x + player.dir * GAP;
    };
    /* over the gangplank they go together */
    const come = () => follows() && beside();
    /* put him where he belongs: at the start, after a night, after rooms were moved */
    function settle() {
      const p = S();
      trail = [];
      me.seen = false;
      if (!q.friend()) return;
      if (p.home && p.home.k !== 'deck' && !roomOf(p.home.k))
        p.home = q.nest() || { k: 'deck', x: sternX + 80, y: DECK }; // his room went into storage
      if (!p.home) return beside();
      const r = roomOf(p.home.k);
      Object.assign(me, r ? { on: 'ship', room: r.k, x: DECOR.zone(r).x0 + p.home.x, y: roomY(r) } : { on: 'ship', room: null, x: clamp(p.home.x, sternX + 14, bowX() - 14), y: p.home.y }); // prettier-ignore
      if (!r && !hasFloor(Math.max(0, floorAt(me.y)), me.x)) me.y = DECK;
    }
    /* he goes home by himself: nobody is left behind on a quay */
    function goHome() {
      S().home = q.nest() || { k: 'deck', x: sternX + 80, y: DECK };
      drop();
      Object.assign(me, { pace: 0, aim: null });
      settle();
    }
    /* nobody stands on a small friend: he moves to the free side */
    function stepAside(dt) {
      const d = me.x - player.x;
      me.pace = 0;
      if (Math.abs(d) > 30 || player.vx || !player.ground || Math.abs(me.y - player.y) > 3) return;
      const f = player.room && DECOR.frame(player.room),
        free = x =>
          f ? x > f.x + 20 && x < f.x + f.w - 20 : me.on === 'land' || hasFloor(Math.max(0, floorAt(me.y)), x);
      let side = Math.sign(d) || -player.dir;
      if (!free(player.x + side * 40)) side = -side;
      me.way = side;
      me.pace = 60;
      me.x += side * 60 * dt;
      trail = [];
    }
    /* he walks exactly where the hero walked: over ladders, through doors, along the quay. Over the gangplank: come() */
    function follow(dt) {
      const now = { on: player.on, room: player.room ? player.room.k : null, x: player.x, y: player.y },
        last = trail.at(-1);
      if (!last || last.on !== now.on || last.room !== now.room || Math.hypot(last.x - now.x, last.y - now.y) > 5) {
        if (last && last.on === now.on && Math.hypot(last.x - now.x, last.y - now.y) > 120) return beside(); // carried off: a new day, a jump in the sandbox
        trail.push(now);
      }
      /* he comes all the way when a door or a ladder is between them */
      const gap =
          me.on !== now.on || me.room !== now.room ? 0 : player.ground && Math.abs(me.y - player.y) > 3 ? 0 : GAP,
        far = trail.length * 5 - gap;
      if (far > 1400) return beside();
      if (me.wait > 0) return (me.pace = 0);
      if (far <= 0) return stepAside(dt);
      me.pace = clamp(far * 2.6, 40, 420);
      for (let go = me.pace * dt; go > 0 && trail.length * 5 > gap; ) {
        const t = trail[0];
        if (t.on !== me.on || t.room !== me.room) {
          Object.assign(me, t);
          trail.shift();
          continue;
        }
        const dx = t.x - me.x,
          dy = t.y - me.y,
          d = Math.hypot(dx, dy);
        if (Math.abs(dx) > 0.5) me.way = Math.sign(dx);
        if (d <= go) {
          me.x = t.x;
          me.y = t.y;
          trail.shift();
          go -= d || 0.01;
        } else {
          me.x += (dx / d) * go;
          me.y += (dy / d) * go;
          go = 0;
        }
      }
    }
    /* at home he strolls, comes to look when someone enters, and sleeps in his own place */
    function stroll(dt) {
      if (me.room && !roomOf(me.room)) settle(); // his room went into storage while he was in it
      const Z = me.room && DECOR.zone(roomOf(me.room)),
        a = Z ? Z.x0 + Z.a + 18 : sternX + 14,
        b = Z ? Z.x0 + Z.b - 18 : bowX() - 14;
      if (!here()) return void (me.seen = false);
      if (!me.seen) {
        me.seen = true;
        if (me.room && world.hour < q.bed) {
          me.aim = clamp(player.x + (me.x < player.x ? -40 : 40), a, b);
          me.hop = 1;
          q.call(0.7);
        }
      }
      if (me.wait > 0) return (me.pace = 0);
      if ((me.rest -= dt) < 0) {
        me.rest = 3 + 6 * Math.random();
        if (world.hour >= q.bed) {
          const n = q.nest();
          me.aim = n && n.k === me.room ? Z.x0 + n.x : null;
        } else {
          const x = clamp(me.x + (Math.random() - 0.5) * 170, a, b);
          if (me.room || hasFloor(floorAt(me.y), x)) me.aim = x;
        }
      }
      const d = me.aim == null ? 0 : me.aim - me.x;
      me.pace = Math.abs(d) < 2 ? 0 : 46;
      if (!me.pace) return void (me.aim = null);
      me.way = Math.sign(d);
      me.x += me.way * Math.min(Math.abs(d), me.pace * dt);
    }
    /* an errand: a list of { x, y, pace, hide: 1 gone from sight, wait, start, jump }, one after the other. Whatever interrupts it, done() is called, once */
    let steps = null;
    function job(L, done) {
      steps = L.map(o => ({ ...o }));
      Object.assign(me, { job: true, wait: 0, ask: 0, aim: null, done });
    }
    function drop() {
      if (!me.job) return;
      const f = me.done;
      steps = null;
      Object.assign(me, { job: false, hid: 0, done: null, pace: 0 });
      f?.();
    }
    function work(dt) {
      const o = steps[0];
      if (!o) {
        /* back to him, wherever he is by now; out of reach: beside him at once */
        const d = me.x - player.x;
        me.y = player.on === me.on && !player.ground ? me.y : player.y;
        if (here() && Math.abs(d) > GAP + 8) {
          me.pace = clamp(Math.abs(d) * 1.4, 120, 300);
          me.way = -Math.sign(d);
          me.x += me.way * me.pace * dt;
          return;
        }
        trail = [];
        return drop();
      }
      if (o.end) {
        const f = me.done;
        me.done = null;
        steps.shift();
        return f?.();
      }
      const y = o.y ?? me.y;
      if (o.jump) Object.assign(me, { x: o.x, y });
      const dx = o.x - me.x,
        dy = y - me.y,
        d = Math.hypot(dx, dy);
      if (d > 1) {
        me.pace = o.pace || 170;
        if (Math.abs(dx) > 0.5) me.way = Math.sign(dx);
        const go = Math.min(1, (me.pace * dt) / d);
        me.x += dx * go;
        me.y += dy * go;
        return;
      }
      me.pace = 0;
      if (o.start) (o.start(), (o.start = null));
      me.hid = clamp((me.hid || 0) + (((o.hide ?? me.hid ?? 0) > 0.5 ? 1 : -1) * dt) / 0.35, 0, 1);
      if ((o.wait = (o.wait || 0) - dt) <= 0) steps.shift();
    }
    const update = dt => q.friend() && (me.job ? work(dt) : S().home ? stroll(dt) : (q.follow || follow)(dt));

    const tell = other => {
      toast(`${q.name()} comes along.${other ? ` ${other} goes home.` : ''}${DAY.state.seen.pets ? '' : ' The logbook has a page for small friends.'}`, 4); // prettier-ignore
      DAY.state.seen.pets = 1;
    };
    /* from the page in the logbook, wherever he is: at his side at once, or home */
    function call(on) {
      let other = '';
      if (on) {
        drop();
        S().home = null;
        other = along(self);
        beside();
        tell(other);
      } else {
        goHome();
        toast(`${q.name()} goes home.`, 2.5);
      }
      q.call();
      saveGame();
    }
    const card = () => {
      if (!q.friend()) return `<div class="hen unmet"><i>?</i><div><h3>Somebody small</h3><small>${q.unmet()}</small></div></div>`; // prettier-ignore
      const home = S().home,
        r = home && roomOf(home.k);
      return `<div class="hen">${q.face()}<div><h3>${q.name()}</h3><p>${home ? `At home, ${r ? `in the ${ROOMS[r.t].name.toLowerCase()}` : 'on deck'}` : '<b>Walks with you</b>'}</p><small>${q.can}</small></div><div class="do">${DAY.btn(`${home ? 'come' : 'go'} ${q.who}`, home ? 'Come with me' : 'Go home', false, !!home)}${q.more?.() || ''}</div></div><div class="hues scarves"><div class="hue"><b>Scarf</b><div>${Object.entries(LOOKS.CLOTH).map(([k, v]) => `<button data-a="scarf ${q.who}-${k}" aria-label="scarf: ${k}" aria-pressed="${S().scarf === k}" style="--c:${v}"></button>`).join('')}<button class="word" data-a="scarf ${q.who}-" aria-pressed="${!S().scarf}">None</button></div></div></div>`; // prettier-ignore
    };
    /* right after a greeting: whether he comes along */
    function option() {
      if (me.on !== 'ship' || !(player.room || floorAt(me.y) >= 0)) return null;
      return {
        x: player.x,
        y: player.y,
        s: `${q.name()}: ${S().home ? 'come with me' : 'stay here'}`,
        f() {
          me.ask = 0;
          if (S().home) {
            S().home = null;
            trail = [];
            const other = along(self);
            tell(other);
          } else {
            S().home = me.room ? { k: me.room, x: Math.round(me.x - DECOR.zone(roomOf(me.room)).x0) } : { k: 'deck', x: Math.round(me.x), y: me.y }; // prettier-ignore
            toast(q.stay, 2);
          }
          q.call();
          me.hop = 1;
          saveGame();
        },
      };
    }
    /* he walks up to the friend, on whichever side there is room, and then f */
    function visit(f) {
      me.wait = 6;
      const side = player.x < me.x ? -1 : 1,
        r = player.room && DECOR.frame(player.room);
      let x = me.x + side * 27;
      if (r && (x < r.x + 26 || x > r.x + r.w - 26)) x = me.x - side * 27;
      travel({
        ...(me.on === 'land' ? { land: x } : player.room ? { room: player.room, x, s: player.room.s } : { x, s: Math.max(0, floorAt(me.y)), y: DECK }), // prettier-ignore
        f,
      });
    }
    const self = {
      settle,
      come,
      update,
      option,
      visit,
      follows,
      here,
      goHome,
      job,
      name: q.name,
      who: q.who,
      call,
      card,
      scarf: () => S().scarf,
      dress: k => {
        S().scarf = k;
        q.call(0.7);
      },
    };
    ALL.push(self);
    return self;
  }
  /* one at a time: whoever else came along goes home. Returns the name of him who did */
  function along(who) {
    let name = '';
    for (const w of ALL)
      if (w !== who && w.follows()) {
        w.goHome();
        name = w.name();
      }
    return name;
  }
  /* ---------- a scarf ----------
     On img/scarf.webp: a row for each cloth, and in it the wrap for the cat, the wrap for Pip, and an end that hangs from the knot at 20, 8 */
  const SCARF = 40,
    WRAP = { cat: 0, pip: 1, end: 2 }; // the bird wears what the cat wears, smaller
  function scarf(c, who, x, y, k = 1, sway = 0) {
    const w = ALL.find(w => w.who === who).scarf(),
      row = Object.keys(LOOKS.CLOTH).indexOf(w);
    if (row < 0) return;
    const one = (n, px, py) => c.drawImage(images.scarf, WRAP[n] * SCARF * 3, row * SCARF * 3, SCARF * 3, SCARF * 3, -px, -py, SCARF, SCARF); // prettier-ignore
    c.save();
    c.translate(x, y);
    c.scale(k, k);
    c.save();
    c.translate(...(who === 'pip' ? [9, 1.5] : [-6, 5]));
    c.rotate(sway);
    one('end', 20, 8);
    c.restore();
    one(who === 'pip' ? who : 'cat', 20, 20);
    c.restore();
  }
  const WORN = {
    cat: 'She looks at it, and then at you. It may stay.',
    pip: 'He turns round twice, to see the back of it.',
    bird: '“Very smart!” she says, in somebody’s voice.',
  };
  function wear(who, k) {
    const w = ALL.find(w => w.who === who);
    w.dress(k);
    if (k) toast(LOOKS.now().shirt === k ? 'The two of you match.' : WORN[who], 3);
    saveGame();
  }
  /* the page in the logbook */
  const page = () =>
    `<p>One small friend walks with you, the others keep house. Touch a friend to pet them and to ask, or choose here.</p>${ALL.map(w => w.card()).join('')}${HEN.card()}`;
  const ask = (v, who) => (v === 'send' ? BIRD.page() : v === 'scarf' ? wear(...who.split('-')) : ALL.find(w => w.who === who)?.call(v === 'come')); // prettier-ignore
  return {
    walker,
    along,
    page,
    ask,
    wear,
    scarf,
    come: () => ALL.forEach(w => w.come()),
    free: () => !ALL.some(w => w.follows()),
  };
})();
