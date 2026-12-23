/* Who lives in the sky and the sea: gulls, fish, dolphins, a turtle, a small boat far away.
   They come one after the other, two at most, so an empty sea stays possible. Each answers a touch. */
'use strict';
const WILD = (() => {
  const BOX = [120, 70, 3], // one picture on img/wild.webp: width, height, pixels per unit
    PICS =
      'gull_up gull_mid gull_down gull_sit fish dolphin turtle sail leaf_a leaf_b pigeon pigeon_peck pigeon_up pigeon_down buoy buoy_lit'.split(
        ' ',
      );
  const pic = (c, n, x, y, size = 1, dir = 1, turn = 0) => {
    const [w, h, k] = BOX;
    c.save();
    c.translate(x, y);
    c.scale(dir * size, size);
    c.rotate(turn);
    c.drawImage(images.wild, PICS.indexOf(n) * w * k, 0, w * k, h * k, -w / 2, -h / 2, w, h);
    c.restore();
  };
  const L = []; // who is here now
  let next = 5,
    last = '',
    told = {};
  /* how far down the visible water goes: an upright phone shows much more of it */
  const deep = most => Math.max(790, Math.min(most, camera.y + viewH / 2 - 90));
  const rnd = (a, b) => a + (b - a) * Math.random(),
    edge = dir => camera.x - (dir * viewW) / 2 - dir * 80,
    say = (k, s) => {
      if (!told[k]) toast(s, 4);
      told[k] = 1;
    };
  function splash(x, y, n = 8, high = 80) {
    for (let i = 0; i < n; i++)
      addParticle({
        x: x + rnd(-9, 9),
        y,
        vx: rnd(-34, 34),
        vy: -rnd(0.4, 1) * high,
        g: 260,
        life: rnd(0.4, 0.75),
        r: 3,
        c: i % 2 ? '#e9fbff' : '#a6e6f7',
        loc: 0,
      });
  }
  /* sound from where it is: quieter far from the middle of the screen */
  const heard = (n, x, vol = 1, pitch = 1) => {
    const d = (x - camera.x) / (viewW / 2);
    if (Math.abs(d) < 1.4)
      SOUND.play(n, { vol: vol * (1 - 0.5 * Math.min(1, Math.abs(d))), pan: clamp(d, -0.8, 0.8), pitch });
  };

  /* somewhere on the boat where a gull can stand: high, with nothing above it, away from the hero */
  function perch() {
    const P = platforms().filter(q => q.b - q.a > 30),
      T = [];
    for (let i = 0; i < 30; i++) {
      const q = P[(Math.random() * P.length) | 0];
      if (!q) break;
      const x = rnd(q.a + 14, q.b - 14),
        y = q.y(x);
      if (
        y > DECK - FLOOR + 8 ||
        P.some(p => x > p.a && x < p.b && p.y(x) < y - 4) ||
        (player.on === 'ship' && Math.abs(player.x - x) < 90)
      )
        continue;
      T.push({ x, y });
    }
    return T.sort((a, b) => a.y - b.y)[0];
  }

  /* when: may it come now; come: what it begins with; step: its life, true when it is gone; draw; r: how near a finger must be; touch: its answer */
  const KINDS = {
    gulls: {
      often: 4,
      when: () => nightNow() < 0.35,
      come() {
        const dir = Math.random() < 0.5 ? 1 : -1,
          U = camera.y - viewH / 2,
          top = Math.max(U + 30, 40),
          low = Math.max(top + 50, Math.min(320, U + viewH * 0.42)),
          p = player.room || player.on === 'land' ? null : Math.random() < 0.6 && perch();
        return [0, 1, 2]
          .slice(0, p ? 1 : 1 + ((Math.random() * 3) | 0))
          .map(i => ({
            x: edge(dir) - dir * i * 58,
            y: rnd(top, low),
            dir,
            v: rnd(66, 84),
            size: rnd(0.5, 0.68),
            f: rnd(0, 6),
            st: p ? 'land' : 'fly',
            p,
            t: 0,
          }));
      },
      step(o, dt) {
        o.t += dt;
        if (o.st === 'sit') {
          if (Math.random() < dt * 0.25) o.dir *= -1;
          const near = player.on === 'ship' && Math.abs(player.x - o.p.x) < 46 && Math.abs(player.y - o.p.y) < 40;
          if (o.t > o.stay || near || arranging) KINDS.gulls.touch(o, near);
          return;
        }
        const air = ship.v * (player.on === 'ship' ? 0.92 : 0);
        if (o.st === 'land') {
          const dx = ship.x + o.p.x - o.x,
            dy = o.p.y - 13 - o.y,
            d = Math.hypot(dx, dy);
          o.dir = Math.sign(dx) || o.dir;
          if (d < 5) {
            Object.assign(o, { st: 'sit', t: 0, stay: rnd(16, 40), dir: Math.random() < 0.5 ? 1 : -1 });
            return;
          }
          const v = Math.min(o.v * 1.1, 26 + d * 1.1);
          o.x += (dx / d) * v * dt + air * dt;
          o.y += (dy / d) * v * dt;
          return o.t > 45;
        }
        o.x += o.dir * o.v * dt + air * dt;
        o.y += (o.st === 'flee' ? -46 : Math.sin(o.t * 0.7 + o.f) * 7) * dt;
        return (o.x - camera.x) * o.dir > viewW / 2 + 110 || o.y < camera.y - viewH / 2 - 60 || o.t > 90;
      },
      draw(c, o) {
        const y = o.st === 'sit' ? o.p.y - 33 * o.size + ship.bob : o.y;
        if (o.st === 'sit') return pic(c, 'gull_sit', ship.x + o.p.x, y, o.size, o.dir);
        /* a few beats, then a glide */
        const beat = o.st === 'fly' ? (Math.sin(o.t * 0.9 + o.f) > -0.1 ? 1 : 0) : 1,
          k = Math.sin(o.t * (o.st === 'flee' ? 17 : 10) + o.f);
        pic(
          c,
          beat ? (k > 0.35 ? 'gull_up' : k < -0.35 ? 'gull_down' : 'gull_mid') : 'gull_mid',
          o.x,
          y,
          o.size,
          o.dir,
          o.st === 'flee' ? -0.25 : 0,
        );
      },
      at: o => (o.st === 'sit' ? [ship.x + o.p.x, o.p.y - 16] : [o.x, o.y]),
      r: 24,
      touch(o, near) {
        if (o.st === 'flee') return;
        if (o.st === 'sit') {
          o.x = ship.x + o.p.x;
          o.y = o.p.y - 18;
        }
        Object.assign(o, { st: 'flee', t: 0, v: 120, dir: near ? Math.sign(o.p.x - player.x) || 1 : o.dir });
        heard('gull', o.x, 2.2, 1.05);
        for (let i = 0; i < 3; i++)
          addParticle({
            x: o.x,
            y: o.y,
            vx: rnd(-16, 16),
            vy: rnd(-10, 6),
            g: 14,
            life: 1.5,
            r: 3,
            c: '#fffdf2',
            loc: 0,
          });
      },
    },
    shoal: {
      often: 4,
      when: () => true,
      come() {
        const dir = Math.random() < 0.5 ? 1 : -1,
          x = camera.x + rnd(-0.45, 0.45) * viewW,
          y = rnd(748, deep(1080));
        return Array.from({ length: 6 }, (_, i) => ({
          x: x + rnd(-60, 60),
          y: y + rnd(-20, 20),
          dir,
          v: rnd(20, 27),
          size: rnd(0.8, 1.25),
          f: i * 1.3,
          t: 0,
          stay: 24,
          a: 0,
        }));
      },
      step(o, dt) {
        o.t += dt;
        const hull = Math.abs(ship.v) > 40 && o.x > ship.x + 300 && o.x < ship.x + 1190 + extW();
        if (hull && !o.fled) KINDS.shoal.flee(o);
        o.a = o.fled ? Math.max(0, o.a - dt * 1.1) : clamp(Math.min(o.t, o.stay - o.t) / 2, 0, 1);
        o.x += o.dir * o.v * dt * (0.7 + 0.5 * Math.sin(o.t * 1.4 + o.f));
        o.y += Math.sin(o.t + o.f) * 3 * dt;
        return o.t > o.stay || (o.fled && !o.a);
      },
      draw(c, o) {
        /* only a shadow below the surface; the tail swings */
        const w = Math.sin(o.t * (o.fled ? 16 : 5) + o.f);
        c.save();
        c.translate(o.x, o.y);
        c.scale(o.dir * o.size, o.size);
        c.globalAlpha = 0.36 * o.a;
        c.fillStyle = '#06284f';
        c.beginPath();
        c.ellipse(0, 0, 12, 3.6, 0, 0, 7);
        c.moveTo(-10, 0);
        c.lineTo(-18, -4 + w * 2.5);
        c.lineTo(-18, 4 + w * 2.5);
        c.fill();
        c.restore();
      },
      at: o => [o.x, o.y],
      r: 30,
      flee(o) {
        o.fled = 1;
        o.v = rnd(110, 170);
        if (Math.random() < 0.5) o.dir *= -1;
      },
      touch(o) {
        for (const q of L) if (q.k === 'shoal' && !q.fled) KINDS.shoal.flee(q);
        splash(o.x, o.y - 2, 5, 46);
        heard('splash', o.x, 0.5, 1.25);
      },
    },
    leap: {
      often: 3,
      when: () => true,
      come() {
        const dir = Math.random() < 0.5 ? 1 : -1;
        const x = camera.x + rnd(-0.35, 0.35) * viewW,
          y = rnd(735, deep(1000)),
          n = 1 + ((Math.random() * 4) | 0); // alone, or one after the other
        return Array.from({ length: n }, (_, i) => ({
          x: x - dir * i * 46 + rnd(-8, 8),
          y0: y + i * 7,
          dir,
          t: -0.01 - i * 0.34,
          left: 1 + ((Math.random() * 3) | 0),
          size: rnd(0.36, 0.52),
        }));
      },
      step(o, dt) {
        const was = o.t;
        o.t += dt;
        if ((was < 0 && o.t >= 0) || (was < 0.9 && o.t >= 0.9)) {
          splash(o.x + (was > 0 ? o.dir * 52 : 0), o.y0, 7, 62);
          heard('splash', o.x, 0.4, 1.3);
        }
        if (o.t > 1.7) {
          if (!--o.left) return true;
          o.x += o.dir * 74;
          o.t = -0.01;
        }
      },
      draw(c, o) {
        if (o.t < 0 || o.t > 0.9) return;
        const k = o.t / 0.9;
        c.save();
        c.beginPath();
        c.rect(o.x - 80, o.y0 - 120, 160, 120);
        c.clip();
        pic(c, 'fish', o.x + o.dir * 52 * k, o.y0 + 8 - 46 * 4 * k * (1 - k), o.size, o.dir, -0.9 + 1.8 * k);
        c.restore();
      },
      at: o => [o.x + o.dir * 26, o.y0 - 20],
      r: 40,
      touch(o) {
        o.left++;
        splash(o.x + o.dir * 26, o.y0, 6, 60);
        heard('splash', o.x, 0.5, 1.2);
      },
    },
    dolphins: {
      often: 7,
      when: () => Math.abs(ship.v) > 130 && TIDE.openness() > 0.4,
      come() {
        const dir = Math.sign(ship.v),
          bow = dir > 0 ? 1190 + extW() : 300;
        return [0, 1].map(i => ({
          q: bow - dir * (60 + i * 150),
          y0: KEEL + 50 + i * 26,
          dir,
          t: -i * 0.8 - 0.4,
          size: 0.86 + 0.12 * i,
          left: 6,
          high: 1,
        }));
      },
      step(o, dt) {
        const was = o.t;
        o.t += dt * 0.95;
        const x = KINDS.dolphins.at(o)[0];
        if ((was < 0 && o.t >= 0) || (was < 1 && o.t >= 1)) {
          splash(x, o.y0, 11, 90);
          heard('splash', x, 0.55, 0.9);
        }
        if (o.t > 2.1) {
          o.t = 0.0001;
          o.high = 1;
          splash(x, o.y0, 9, 80);
          if (!--o.left || Math.abs(ship.v) < 40) return true;
        }
      },
      draw(c, o) {
        if (o.t < 0) return;
        const [x, y] = KINDS.dolphins.at(o);
        if (o.t < 1) {
          c.save();
          c.beginPath();
          c.rect(x - 90, o.y0 - 260, 180, 260);
          c.clip();
          pic(c, 'dolphin', x, y, o.size, o.dir, -0.75 + 1.5 * o.t);
          c.restore();
        } else {
          /* under water between two leaps */
          c.globalAlpha = 0.3 * Math.sin(Math.PI * clamp((o.t - 1) / 1.1, 0, 1));
          c.fillStyle = '#06284f';
          c.beginPath();
          c.ellipse(x, o.y0 + 14, 40, 7, 0, 0, 7);
          c.fill();
          c.globalAlpha = 1;
        }
      },
      at(o) {
        const k = clamp(o.t, 0, 1);
        return [
          ship.x + o.q + o.dir * (o.t < 1 ? 80 * k : 80 - 80 * clamp((o.t - 1) / 1.1, 0, 1)),
          o.y0 + 26 - (62 + 40 * (o.high - 1)) * 4 * k * (1 - k) * 0.95,
        ];
      },
      r: 60,
      touch(o) {
        o.high = 2;
        o.left++;
        if (o.t > 1) o.t = 2.1;
        heard('dolphin', KINDS.dolphins.at(o)[0]);
        say('dolphins', 'They were racing boats long before this one was built.');
      },
    },
    turtle: {
      often: 3,
      when: () => Math.abs(ship.v) < 120 && nightNow() < 0.7,
      come() {
        const dir = Math.random() < 0.5 ? 1 : -1;
        return [{ x: camera.x - dir * rnd(0.1, 0.42) * viewW, y: rnd(752, deep(980)), dir, t: 0, stay: 26, up: 0 }];
      },
      step(o, dt) {
        o.t += dt;
        o.up = lerp(o.up, o.t < o.stay - 2 && !(o.dive > 0) ? 1 : 0, 1 - Math.exp(-dt * 2.4));
        if (o.dive > 0) o.dive -= dt;
        o.x += o.dir * 11 * dt;
        return o.t > o.stay + 1;
      },
      draw(c, o) {
        const y = o.y + (calm ? 0 : Math.sin(o.t * 1.4) * 1.6),
          s = 0.62;
        c.save();
        c.globalAlpha = 0.25 * o.up;
        c.fillStyle = '#06284f';
        c.beginPath();
        c.ellipse(o.x, y + 9, 34, 7, 0, 0, 7);
        c.fill();
        c.globalAlpha = 1;
        c.beginPath();
        c.rect(o.x - 60, y - 60, 120, 62);
        c.clip();
        pic(c, 'turtle', o.x, y - 6 + 34 * (1 - o.up), s, o.dir, Math.sin(o.t * 1.1) * 0.04);
        c.restore();
        c.globalAlpha = 0.7 * o.up;
        c.fillStyle = '#e9fbff';
        for (const [dx, w] of [
          [-6, 34],
          [-20 * o.dir, 14],
        ])
          c.fillRect(o.x + dx - w / 2, y + 1, w + 3 * Math.sin(o.t * 2), 1.6);
        c.globalAlpha = 1;
      },
      at: o => [o.x, o.y - 8],
      r: 36,
      touch(o) {
        if (o.dive > 0) return;
        o.dive = 2.6;
        o.stay = Math.max(o.stay, o.t + 9);
        splash(o.x, o.y, 5, 36);
        heard('splash', o.x, 0.35, 0.8);
        say('turtle', 'A turtle. She ducks, waits, and comes up again. No hurry at all.');
      },
    },
    /* leaves that the current carries past */
    leaves: {
      often: 4,
      when: () => true,
      come() {
        const dir = Math.random() < 0.5 ? 1 : -1,
          x = camera.x + rnd(-0.3, 0.3) * viewW;
        return Array.from({ length: 5 + ((Math.random() * 4) | 0) }, (_, i) => ({
          x: x + rnd(-190, 190),
          y: rnd(706, deep(1100)),
          v: dir * rnd(6, 11),
          n: Math.random() < 0.6 ? 'leaf_a' : 'leaf_b',
          size: rnd(0.15, 0.24),
          turn: rnd(-0.5, 0.5),
          spin: 0,
          f: i * 1.9,
          t: 0,
          stay: rnd(32, 46),
        }));
      },
      step(o, dt) {
        o.t += dt;
        o.spin = Math.max(0, o.spin - dt * 0.5);
        o.x += o.v * dt * (1 + 5 * o.spin);
        o.turn += dt * (0.05 + 5 * o.spin) * Math.sign(o.v);
        return o.t > o.stay;
      },
      draw(c, o) {
        const y = o.y + (calm ? 0 : Math.sin(o.t * 1.2 + o.f) * 1.6),
          a = clamp(Math.min(o.t, o.stay - o.t) / 2.5, 0, 1);
        c.globalAlpha = 0.22 * a;
        c.fillStyle = '#06284f';
        c.fillRect(o.x - 46 * o.size, y + 3, 92 * o.size, 2.4);
        c.save();
        c.globalAlpha = a;
        c.translate(o.x, y);
        c.scale(1, 0.55); // it lies flat
        c.rotate(o.turn);
        pic(c, o.n, 0, 0, o.size * 1.25);
        c.restore();
        c.globalAlpha = 1;
      },
      at: o => [o.x, o.y],
      r: 20,
      touch(o) {
        o.spin = 1;
        splash(o.x, o.y, 3, 26);
        heard('splash', o.x, 0.22, 1.6);
      },
    },
    /* small birds a long way off, in a loose line */
    flock: {
      far: true,
      often: 3,
      when: () => nightNow() < 0.5,
      come() {
        const dir = Math.random() < 0.5 ? 1 : -1,
          U = camera.y - viewH / 2,
          y = Math.min(265, U + viewH * rnd(0.14, 0.3)),
          n = 5 + ((Math.random() * 5) | 0);
        return Array.from({ length: n }, (_, i) => ({
          x: camera.x * 0.12 - dir * (viewW / 2 + 40 + Math.abs(i - 2) * 24 + rnd(0, 8)),
          y: y + (i - 2) * 11 + rnd(-3, 3),
          dir,
          v: 30,
          f: rnd(0, 6),
          t: 0,
          up: 0,
        }));
      },
      step(o, dt) {
        o.t += dt;
        o.up = Math.max(0, o.up - dt * 0.5);
        o.x += o.dir * o.v * (1 + o.up) * dt;
        o.y += (Math.sin(o.t * 0.6 + o.f) * 2 + o.spread * o.up || 0) * dt;
        return o.t > 90 || (KINDS.flock.at(o)[0] - camera.x) * o.dir > viewW / 2 + 60;
      },
      draw(c, o) {
        const [x, y] = KINDS.flock.at(o),
          k = Math.sin(o.t * (6 + 6 * o.up) + o.f) * 3.4;
        c.strokeStyle = '#33476e';
        c.lineWidth = 1.7;
        c.lineCap = 'round';
        c.globalAlpha = 0.8;
        c.beginPath();
        c.moveTo(x - 8, y - k - 1);
        c.quadraticCurveTo(x - 4, y - 3 - k * 0.4, x, y);
        c.quadraticCurveTo(x + 4, y - 3 - k * 0.4, x + 8, y - k - 1);
        c.stroke();
        c.globalAlpha = 1;
      },
      at: o => [o.x + camera.x * 0.88, o.y],
      r: 26,
      touch(o) {
        for (const q of L) if (q.g === o.g) Object.assign(q, { up: 1, spread: rnd(-34, 20) });
        heard('gull', camera.x, 0.5, 1.5);
      },
    },
    /* far away, so it moves with the hills; drawn before the harbours */
    sail: {
      far: true,
      often: 3,
      when: () => true,
      come() {
        const dir = Math.random() < 0.5 ? 1 : -1;
        return [
          {
            x: camera.x - camera.x * 0.72 - dir * (viewW / 2 + 50),
            y: SHORE - 13,
            dir,
            v: rnd(9, 13),
            t: 0,
            size: 0.5,
            wave: 0,
          },
        ];
      },
      step(o, dt) {
        o.t += dt;
        o.wave = Math.max(0, o.wave - dt);
        o.x += o.dir * o.v * dt;
        const x = o.x + camera.x * 0.72 - camera.x;
        return o.t > 120 || Math.abs(x) > viewW / 2 + 400;
      },
      draw(c, o) {
        const [x, y] = KINDS.sail.at(o);
        pic(
          c,
          'sail',
          x,
          y + (calm ? 0 : Math.sin(o.t * 1.1) * 0.8),
          o.size,
          o.dir,
          calm ? 0 : Math.sin(o.t * 0.8) * 0.03,
        );
      },
      at: o => [o.x + camera.x * 0.72, o.y],
      r: 34,
      touch(o) {
        o.wave = 2.4;
        heard('pip_lamp', o.x + camera.x * 0.72, 0.35, 0.75);
        say('sail', 'Far away, somebody lifts a lantern and waves back.');
      },
    },
  };

  /* something large, far down, that nobody can name yet: only js/story.js calls it */
  KINDS.whale = {
    often: 0,
    when: () => false,
    come: () => [{ q: ship.v > 0 ? -900 : 1900, dir: Math.sign(ship.v) || 1, t: 0 }],
    step(o, dt) {
      o.t += dt;
      o.q += o.dir * 190 * dt;
      return o.t > 15;
    },
    draw(c, o) {
      const [x, y] = KINDS.whale.at(o),
        tail = Math.sin(o.t * 1.5) * 15;
      c.save();
      c.translate(x, y);
      c.scale(o.dir, 1);
      c.fillStyle = '#06284f';
      for (const [k, a] of [
        [1.06, 0.12],
        [1, 0.2],
        [0.93, 0.12],
      ]) {
        c.globalAlpha = a * smooth(Math.min(1, o.t / 2, (15 - o.t) / 2)); // prettier-ignore
        c.beginPath();
        c.moveTo(300 * k, 6);
        c.bezierCurveTo(290 * k, -44 * k, 120, -62 * k, -20, -40 * k);
        c.quadraticCurveTo(-170, -14 * k, -262 * k, tail * 0.6 - 4);
        c.lineTo(-352 * k, tail - 34 * k);
        c.quadraticCurveTo(-330, tail, -352 * k, tail + 34 * k);
        c.lineTo(-262 * k, tail * 0.6 + 10);
        c.quadraticCurveTo(-120, 34 * k, 20, 46 * k);
        c.lineTo(-40, 96 * k);
        c.quadraticCurveTo(60, 86 * k, 104, 48 * k);
        c.quadraticCurveTo(270, 42 * k, 300 * k, 6);
        c.fill();
      }
      c.restore();
    },
    at: o => [ship.x + o.q, KEEL + 116],
    r: 300,
    touch(o) {
      heard('horn', ship.x + o.q, 0.25, 0.4);
      say('whale', 'It hears you. For a moment it swims slower.');
    },
  };
  const groups = () => new Set(L.map(o => o.g)).size;
  let group = 0;
  function call(k) {
    group++;
    for (const o of KINDS[k].come()) L.push({ k, g: group, ...o });
    last = k;
  }
  function update(dt) {
    for (let i = L.length; i--; ) if (KINDS[L[i].k].step(L[i], dt)) L.splice(i, 1);
    if (player.room || arranging || decorZone) return;
    if ((next -= dt) > 0) return;
    next = rnd(6, 14);
    if (groups() > 1) return;
    const can = Object.keys(KINDS).filter(k => k !== last && !L.some(o => o.k === k) && KINDS[k].when()),
      all = can.reduce((n, k) => n + KINDS[k].often, 0);
    let q = Math.random() * all;
    for (const k of can) if ((q -= KINDS[k].often) < 0) return call(k);
  }
  /* far: before the harbours; low: in the water; else in the air */
  const layer = o => (KINDS[o.k].far ? 'far' : o.k === 'gulls' ? 'air' : 'sea');
  /* a gull on the roof is out of sight while he is on land */
  const aboard = o => o.p && player.on === 'land';
  function draw(c, where) {
    for (const o of L) if (layer(o) === where && !aboard(o)) KINDS[o.k].draw(c, o);
  }
  /* the lantern of the far boat, for the light of the night: x, y, radius, strength */
  const lights = () =>
    L.filter(o => o.k === 'sail').map(o => {
      const [x, y] = KINDS.sail.at(o);
      return [
        x - o.dir * 13.5,
        y + 7,
        26 + (o.wave ? 26 * Math.abs(Math.sin(o.wave * 5)) : 0),
        (x > ship.x + 350 && x < ship.x + 1150 + extW()) || PORTS.some(q => x > TOWN.ends(q)[0] && x < TOWN.ends(q)[1])
          ? 0
          : 1,
      ];
    });
  function tap(x, y, slack = 0) {
    let best = null,
      d = 1;
    for (const o of L) {
      if (aboard(o)) continue;
      const [a, b] = KINDS[o.k].at(o),
        k = Math.hypot(x - a, y - b) / (KINDS[o.k].r + slack);
      if (k < d) {
        d = k;
        best = o;
      }
    }
    if (!best) return false;
    KINDS[best.k].touch(best);
    return true;
  }
  return { L, KINDS, pic, layer, splash, call, update, draw, lights, tap, groups, clear: () => (L.length = 0) };
})();
