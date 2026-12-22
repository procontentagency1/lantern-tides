/* The stack of sheets (js/stage.js): nothing is cut off at the edge of its sheet, what stands still is not painted again, and the picture stays light. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'stage',
  async t => {
    const { ok, eval: E, wait, page } = t;
    await E(() => {
      const big = document.createElement('canvas'),
        c = big.getContext('2d', { willReadFrequently: true });
      /* paint a sheet on something larger than itself: how many units does it reach out of its box, inside the view? */
      window.reach = q => {
        const V = { L: camera.x - viewW / 2, U: camera.y - viewH / 2, w: viewW, h: viewH, t: time, scale, bx: ship.x };
        V.R = V.L + viewW;
        V.B = V.U + viewH;
        const w = q.where(V);
        if (!w) return 0;
        /* look a hand's breadth around the box, inside the view */
        const x0 = Math.floor(Math.max(V.L, w.x0 - 120)),
          y0 = Math.floor(Math.max(V.U, w.y0 - 120)),
          W = Math.ceil(Math.min(V.R, w.x1 + 120) - x0),
          H = Math.ceil(Math.min(V.B, w.y1 + 120) - y0),
          s = 2; // half a pixel of softness on every side
        if (W < 1 || H < 1) return 0;
        big.width = W;
        big.height = H;
        c.setTransform(1, 0, 0, 1, -x0, -y0);
        q.key?.(V);
        c.save();
        q.paint(c, V.L - 40, V.U - 40, V.R + 40, V.B + 40);
        c.restore();
        const D = c.getImageData(0, 0, W, H).data;
        let far = 0;
        for (let y = 0, i = 3; y < H; y++)
          for (let x = 0; x < W; x++, i += 4)
            if (D[i] > 12)
              far = Math.max(far, w.x0 - s - x - x0, x + x0 - w.x1 - s, w.y0 - s - y - y0, y + y0 - w.y1 - s);
        return far;
      };
      window.cut = names =>
        STAGE.sheets
          .filter(q => !q.free && (!names || names.test(q.name)))
          .map(q => [q.name, reach(q)])
          .filter(([, n]) => n > 0)
          .map(([n, d]) => `${n} by ${d.toFixed(0)}`);
      window.lost = {};
      const push = particles.push.bind(particles);
      particles.push = o => {
        if (!isFinite(o.x + o.y + o.vx + o.vy))
          lost[
            new Error().stack
              .split('\n')
              .slice(2, 6)
              .join(' < ')
              .replace(/http\S+\/js\//g, '')
          ] = 1;
        return push(o);
      };
      const live = requestAnimationFrame;
      window.halt = on => (window.requestAnimationFrame = on ? () => 0 : live);
    });

    /* whole scenes */
    for (const [name, h, x, sail] of [
      ['the harbour at noon', 13, 0, 0],
      ['the harbour at night', 22, 0, 0],
      ['morning mist at sea', 5.8, 4200, 0],
      ['sailing by night', 22, 1500, 250],
      ['sailing by day', 15, 1500, -250],
    ]) {
      await page.evaluate(
        ([h, x, v]) => {
          WILD.clear();
          Object.assign(ship, { x, v, thr: v / 330 });
          player.st = v ? 'helm' : 'walk';
          player.x = v ? helmX() - 20 : 700;
          world.hour = h;
          moveCamera(0, true);
        },
        [h, x, sail],
      );
      await wait(700);
      const L = await E(() => cut(/^(?!sky|sea|hills|boatmirror|mist)/));
      ok(!L.length, `${name}: every sheet holds all of its picture ${L}`);
    }

    /* every movement of the hero, on deck and in the air */
    const moves = await E(() => {
      Object.assign(ship, { x: 0, v: 0, thr: 0 });
      player.st = 'walk';
      player.x = 700;
      landOn(DECK);
      moveCamera(0, true);
      halt(true);
      const bad = {},
        hero = STAGE.by['hero-deck'];
      let t = 1e7;
      for (const k of Object.keys(HERO.ACTS))
        for (const dir of [1, -1]) {
          HERO.cancel();
          player.dir = dir;
          HERO.act(k, () => {});
          for (let i = 0; i < 50; i++) {
            for (let n = 0; n < 4; n++) {
              updateHero(1 / 60);
              time += 1 / 60;
            }
            const d = reach(hero);
            if (d > 0) bad[k] = Math.max(bad[k] || 0, Math.round(d));
          }
        }
      HERO.cancel();
      return bad;
    });
    ok(!Object.keys(moves).length, 'no movement reaches out of his sheet ' + JSON.stringify(moves));

    /* every creature, for a while */
    const wild = await E(() => {
      const bad = {};
      Object.assign(ship, { x: 4200 });
      player.x = 700;
      for (const k of Object.keys(WILD.KINDS)) {
        WILD.clear();
        world.hour = 12;
        camera.z = 0.6;
        moveCamera(0, true);
        WILD.call(k);
        for (let i = 0; i < 60; i++) {
          for (let n = 0; n < 12; n++) {
            time += 1 / 60;
            WILD.update(1 / 60);
          }
          if (i === 30) for (const o of [...WILD.L]) WILD.KINDS[o.k].touch(o);
          for (const n of ['fish', 'gulls', 'flock']) {
            const d = reach(STAGE.by[n]);
            if (d > 0) bad[k] = Math.max(bad[k] || 0, Math.round(d));
          }
        }
      }
      WILD.clear();
      halt(false);
      requestAnimationFrame(frame);
      return bad;
    });
    ok(!Object.keys(wild).length, 'no creature reaches out of its sheet ' + JSON.stringify(wild));

    const lost = await E(() => Object.keys(lost));
    ok(!lost.length, 'every drop has a place ' + lost.join(' | '));

    /* what stands still is painted once */
    const count = async (sail, secs) => {
      await page.evaluate(v => {
        Object.assign(ship, { x: v ? 4200 : 0, v, thr: v / 330 });
        player.st = v ? 'helm' : 'walk';
        player.x = v ? helmX() - 20 : 640;
        if (!v) landOn(DECK);
        world.hour = 13;
        moveCamera(0, true);
      }, sail);
      await wait(800);
      return page.evaluate(
        ([secs, v]) =>
          new Promise(done => {
            const n = {};
            let px = 0,
              frames = 0;
            const undo = STAGE.sheets
              .filter(q => q.paint)
              .map(q => {
                const f = q.paint;
                q.paint = function (c, ...a) {
                  n[q.name] = (n[q.name] || 0) + 1;
                  px += c.canvas.width * c.canvas.height;
                  return f.call(q, c, ...a);
                };
                return () => (q.paint = f);
              });
            /* step by step, so that a busy computer counts the same */
            halt(true);
            let t = performance.now();
            for (; frames < secs * 60; frames++) {
              const back = Math.floor(frames / 42) % 2;
              held.left = !v && !!back;
              held.right = !v && !back;
              frame((t += 1000 / 60));
            }
            held.left = held.right = false;
            undo.forEach(f => f());
            halt(false);
            requestAnimationFrame(frame);
            done({ n, screens: px / frames / (screenW * screenH) });
          }),
        [secs, sail],
      );
    };
    const walk = await count(0, 2.8),
      sail = await count(250, 2.8);
    ok(!walk.n.boat && !sail.n.boat, 'walking and sailing never paint the boat again');
    ok(!sail.n.hills0 && (sail.n.hills1 || 0) <= 2, 'the hills only slide by: ' + JSON.stringify(sail.n));
    ok(walk.n['hero-deck'] > 70, 'the hero is painted as he moves');
    ok(walk.screens < 1, `walking paints ${walk.screens.toFixed(2)} screens a frame, less than one`);
    ok(sail.screens < 1, `sailing paints ${sail.screens.toFixed(2)} screens a frame, less than one`);

    /* the view is always full: no strip without a picture at an edge, however fast it goes */
    const holes = await E(async () => {
      const bad = [],
        rest = n => new Promise(done => setTimeout(done, n)),
        look = name => {
          const k = STAGE.picture(),
            c = document.createElement('canvas'),
            g = c.getContext('2d');
          c.width = 160;
          c.height = 160;
          g.imageSmoothingEnabled = false;
          g.drawImage(k, 0, 0, 160, 160);
          const D = g.getImageData(0, 0, 160, 160).data;
          let n = 0;
          for (let i = 3; i < D.length; i += 4) if (D[i] < 250) n++;
          if (n) bad.push(name + ' ' + n);
        };
      for (const v of [330, -330]) {
        Object.assign(ship, { x: 2600, v, thr: v / 330 });
        player.st = 'helm';
        player.x = helmX() - 20;
        for (let i = 0; i < 12; i++) {
          await rest(110);
          look('sailing ' + v);
        }
      }
      Object.assign(ship, { x: 0, v: 0, thr: 0 });
      player.st = 'walk';
      const r = ship.rooms.find(r => r.t === 'library');
      for (const inside of [r, null]) {
        player.room = inside;
        player.x = roomX(r) + 100;
        player.y = roomY(r);
        for (let i = 0; i < 8; i++) {
          await rest(70);
          look(inside ? 'going in' : 'coming out');
        }
      }
      return bad;
    });
    ok(!holes.length, 'the view has no holes ' + holes);

    /* Where the sea begins no row of pixels stands out, at whatever zoom. Read from the screen itself: what the browser makes of the edges of the sheets
       cannot be seen in STAGE.picture() */
    const lines = [];
    await E(() => {
      window.waves = [TIDE.drawWaves, TIDE.drawGlitter];
      TIDE.drawWaves = TIDE.drawGlitter = () => {}; // a ripple may lie anywhere, a seam only there
    });
    for (const zoom of [1, 0.93, 0.86, 0.79, 1.13]) {
      const y = await E(async zoom => {
        document.querySelectorAll('body > *:not(#stage)').forEach(e => (e.style.visibility = 'hidden'));
        Object.assign(ship, { x: 4200, v: 0, thr: 0 });
        player.room = null;
        player.x = 640;
        landOn(DECK);
        world.hour = 13;
        userZoom = zoom;
        moveCamera(0, true);
        await new Promise(done => setTimeout(done, 300));
        return ((SHORE - camera.y + viewH / 2) * scale * innerHeight) / screenH;
      }, zoom);
      const shot = await t.page.screenshot({ clip: { x: 0, y: Math.floor(y) - 4, width: 60, height: 9 } });
      const odd = await E(
        async url => {
          const i = new Image();
          i.src = url;
          await i.decode();
          const c = document.createElement('canvas'),
            g = c.getContext('2d');
          c.width = i.width;
          c.height = i.height;
          g.drawImage(i, 0, 0);
          const rows = [];
          for (let r = 0; r < i.height; r++) {
            const D = g.getImageData(0, r, i.width, 1).data;
            let m = 0;
            for (let q = 0; q < D.length; q += 4) m += D[q] + D[q + 1] + D[q + 2];
            rows.push(Math.round(m / i.width));
          }
          return rows.filter((m, r) => {
            const a = rows[r - 1] ?? m,
              b = rows[r + 1] ?? m;
            return m < Math.min(a, b) - 9 || m > Math.max(a, b) + 9;
          });
        },
        'data:image/png;base64,' + shot.toString('base64'),
      );
      if (odd.length) lines.push(`x${zoom}: ${odd}`);
    }
    await E(() => ([TIDE.drawWaves, TIDE.drawGlitter] = waves));
    ok(!lines.length, 'no line where the sea begins ' + lines.join('; '));
    await E(() => {
      userZoom = 1;
      document.querySelectorAll('body > *').forEach(e => (e.style.visibility = ''));
    });

    /* a phone may throw pictures away while the game is hidden */
    await E(() => {
      window.boatBefore = STAGE.by.boat.was;
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await wait(300);
    ok(await E(() => STAGE.by.boat.was && STAGE.by.boat.was !== boatBefore), 'coming back paints everything again');
  },
  { save: REPAIRED },
);
