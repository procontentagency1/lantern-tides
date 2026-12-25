/* Shared by every test: a small server, the devices, and a player's hands (tap, walk, enter a room). */
'use strict';
const { chromium, devices } = require('playwright');
const http = require('http'),
  fs = require('fs'),
  path = require('path');
const CLOCK = require('./clock.js').install;
const reach = require('./pick.js').reach;
const ROOT = path.join(__dirname, '..'),
  OUT = path.join(__dirname, 'out');
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.png': 'image/png',
};
const DEVICES = {
  phone: { ...devices['Pixel 7 landscape'] },
  small: { viewport: { width: 640, height: 300 }, hasTouch: true, isMobile: true },
  portrait: { ...devices['iPhone 14'] },
  pc: { viewport: { width: 1280, height: 720 } },
};
/* a voyage past the opening: letter read, kitchen repaired */
const REPAIRED = {
  rooms: [
    { t: 'kitchen', c: 0, s: 0 },
    { t: 'ladder', c: 5, s: 0 },
    { t: 'library', c: 6, s: 0 },
    { t: 'bedroom', c: 0, s: 1 },
    { t: 'nook', c: 5, s: 1 },
    { t: 'greenhouse', c: 6, s: 1 },
  ],
  ext: 0,
  x: 0,
  hour: 11,
  /* the chapters of the first days are told already, so no letter stands in the way of a test */
  life: { v: 1, kitchen: 3, seen: { letter: 1, harvest: 1, water: 1 }, cat: { st: 1, k: 'smoke', name: 'Drizzle', pet: 1, home: { k: 'bedroom1', x: 60 } }, story: { did: { shadow: 1, penny: 1, map: 1, song: 1 }, told: {} } }, // prettier-ignore
};
const serve = () =>
  new Promise(done => {
    const s = http.createServer((q, r) =>
      fs.readFile(path.join(ROOT, q.url.split('?')[0].replace(/\/$/, '/index.html')), (e, b) => {
        r.writeHead(e ? 404 : 200, { 'content-type': TYPES[path.extname(q.url.split('?')[0])] || 'text/html' });
        r.end(b || '');
      }),
    );
    s.listen(0, () => done(s));
  });
/* A graphics card, imitated by the processor: right in every dot, but slow. gl: true asks for it; GL=1 in front of the command for every test */
const CARD = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
/* those that look at the painting itself get every picture; the others every fourth, and a screenshot is always painted anew */
const PAINTERS = ['stage', 'glass', 'brush', 'oldcard', 'figure', 'ship', 'sky', 'arrive', 'app', 'bench'];
/* test(name, async t => ...): opens the game on the device named on the command line and reports every failed check */
async function test(
  name,
  run,
  {
    save,
    letter = true,
    device: only,
    query = '',
    gl = !!process.env.GL,
    steady = false, // true: the clock on the wall, for a test that looks at time itself
    every = PAINTERS.includes(name) || gl ? 1 : 20,
  } = {},
) {
  const device = only || process.argv[2] || 'phone',
    server = await serve(),
    browser = await chromium.launch({ args: gl ? CARD : [] });
  let failed = 0,
    passed = 0,
    shots = 0;
  const ok = (good, what) => {
    good ? passed++ : failed++;
    if (!good || process.env.V) console.log(good ? '  ok  ' : '  FAIL', what);
    return good;
  };
  const pages = [];
  const open = async (dev, saved) => {
    const o = { ...DEVICES[dev] };
    delete o.defaultBrowserType;
    o.deviceScaleFactor = +process.env.SHARP || 1; // SHARP=2 for pictures a person will look at
    const context = await browser.newContext(o);
    if (saved)
      await context.addInitScript(s => {
        if (!localStorage.getItem('rumah-perahu-1')) localStorage.setItem('rumah-perahu-1', s);
      }, JSON.stringify(saved));
    await context.addInitScript(n => (window.paintEvery = n), every);
    const fast = !process.env.REAL && !PAINTERS.includes(name) && !gl && !steady;
    if (fast) await context.addInitScript(CLOCK);
    const page = await context.newPage();
    if (process.env.MAP && !/small|portrait/.test(dev)) await reach.begin(page);
    if ((page.fast = fast)) {
      pages.push(page);
      /* on a busy computer a finger can take longer to arrive than nine seconds of a hurrying world */
      const feel = (o, name, k) => {
        const does = o[name].bind(o);
        o[name] = async (...a) => {
          const n = await page.evaluate(([k, t]) => ((CLOCK.touch = t), CLOCK.heard[k]), [k, name === 'tap' || name === 'click']); // prettier-ignore
          await does(...a);
          await page.evaluate(([k, n]) => window.CLOCK?.felt(k, n), [k, n]).catch(() => {}); // or the page is on its way to another
        };
      };
      const move = page.mouse.move.bind(page.mouse);
      page.mouse.move = async (...a) => (await move(...a), page.evaluate(() => CLOCK.arrived()));
      const talk = context.newCDPSession.bind(context); // fingers moved by hand
      context.newCDPSession = async p => {
        const c = await talk(p),
          send = c.send.bind(c);
        c.send = async (what, q) => {
          const r = await send(what, q);
          if (/^Input/.test(what)) await p.evaluate(() => CLOCK.arrived());
          return r;
        };
        return c;
      };
      feel(page.touchscreen, 'tap', 'pointerup');
      feel(page.mouse, 'down', 'pointerdown');
      for (const n of ['up', 'click']) feel(page.mouse, n, 'pointerup');
      feel(page.keyboard, 'down', 'keydown');
      for (const n of ['up', 'press']) feel(page.keyboard, n, 'keyup');
      /* time passes for every game that is open, as it does on the wall */
      page.waitForTimeout = ms => Promise.all(pages.filter(p => !p.isClosed()).map(p => p.evaluate(ms => CLOCK.run(ms), ms).catch(e => { if (!p.isClosed()) throw e; }))); // prettier-ignore
    }
    const told = new Set(); // an error in every frame is still one error
    page.on(
      'pageerror',
      e =>
        told.has(e.message) ||
        (told.add(e.message), ok(false, 'page error: ' + e.stack.split('\n').slice(0, 3).join(' '))),
    );
    page.on('response', r => r.status() === 404 && ok(false, 'missing file: ' + r.url()));
    await page.route(/fonts\./, r => r.abort());
    await page.goto(`http://localhost:${server.address().port}/${gl ? (query ? query + '&gl=on' : '?gl=on') : query}`);
    await page.waitForFunction(() => window.game && document.getElementById('load').classList.contains('off'));
    /* the far places too: tests jump there at once. tests/arrive.test.js looks at the waiting itself */
    await page.waitForFunction(() => ARRIVALS.whole.size === Object.keys(LATER).length);
    /* a new voyage: the blanks of the letter are filled in as they stand, with the cat. tests/first.test.js does it by hand */
    if (letter && (await page.$('#mBody .first'))) {
      await page.click('#mBody [data-a=next]');
      await page.click('#mBody [data-a=next]');
      await page.click('#mBody [data-a="who cat"]');
      await page.click('#mBody [data-a=next]');
    }
    await page.waitForTimeout(600);
    return hands(page, dev, ok, async s => {
      if (every > 1) {
        await page.evaluate(() => (window.paintEvery = 1));
        await page.waitForTimeout(120);
      }
      await page.screenshot({ path: path.join(OUT, `${name}-${dev}-${String(shots++).padStart(2, '0')}-${s}.png`) });
      if (every > 1) await page.evaluate(n => (window.paintEvery = n), every);
    });
  };
  fs.mkdirSync(OUT, { recursive: true });
  try {
    await run(await open(device, save), open);
  } catch (e) {
    ok(false, 'stopped: ' + e.message.split('\n').slice(0, 3).join(' '));
  }
  console.log(`${failed ? 'FAIL' : 'ok  '} ${name} ${device}: ${passed} passed${failed ? `, ${failed} failed` : ''}`);
  if (reach.L.length && !failed) await reach.write(`${name} ${device}`);
  await browser.close();
  server.close();
  process.exit(failed ? 1 : 0);
}
function hands(page, device, ok, shot) {
  const touch = !!DEVICES[device].hasTouch,
    view = page.viewportSize(),
    eval_ = (f, a) => page.evaluate(f, a),
    wait = t => page.waitForTimeout(t);
  /* world point to screen point; onLand: x is a world x, otherwise ship-local */
  const toScreen = (x, y, onLand) =>
    eval_(
      ([x, y, l]) => {
        const s = (innerHeight / 898) * game.camera.z;
        return [
          innerWidth / 2 + (x + (l ? 0 : game.ship.x) - game.camera.x) * s,
          innerHeight / 2 + (y - game.camera.y) * s,
        ];
      },
      [x, y, onLand],
    );
  /* the camera has stopped: three looks in a row see the same picture */
  const settle = async () => {
    if (page.fast)
      return eval_(() => {
        let last = 0,
          still = 0;
        return CLOCK.steps(80, 50, () => {
          const c = game.camera.x - game.ship.x + game.camera.y * 3 + game.camera.z * 999;
          still = Math.abs(c - last) < 0.4 ? still + 1 : 0;
          last = c;
          return still < 3;
        });
      });
    for (let i = 0, last = 0, still = 0; i < 50 && still < 3; i++) {
      await wait(80);
      const c = await eval_(() => game.camera.x - game.ship.x + game.camera.y * 3 + game.camera.z * 999);
      still = Math.abs(c - last) < 0.4 ? still + 1 : 0;
      last = c;
    }
  };
  const idle = async (n = 90) => {
    if (page.fast) {
      await eval_(n => CLOCK.steps(110, n, () => !!game.trip || game.player.back || (HERO.acting && HERO.doing !== 'sit')), n); // prettier-ignore
      return wait(150);
    }
    for (let i = 0; i < n; i++) {
      await wait(110);
      if (!(await eval_(() => !!game.trip || game.player.back || (HERO.acting && HERO.doing !== 'sit')))) break;
    }
    await wait(150);
  };
  /* over the gangplank, as a player does it: a finger on the plank, or on the sign with the boat */
  const ashore = async () => {
    const q = await eval_(() => {
      const p = ASHORE.plank();
      return p && [p.x + p.side * 40, 586];
    });
    if (!q) return ok(false, 'there is a gangplank');
    await tap(...q);
    for (let i = 0; i < 90 && !(await eval_(() => game.player.on === 'land' && !fade)); i++) await wait(110);
    await idle();
    await settle();
  };
  const aboard = async () => {
    await page.locator('#bShip')[touch ? 'tap' : 'click']();
    for (let i = 0; i < 90 && !(await eval_(() => game.player.on === 'ship' && !fade)); i++) await wait(110);
    await idle();
    await settle();
  };
  const press = q => (touch ? page.touchscreen.tap(...q) : page.mouse.click(...q));
  /* a point off a narrow screen is reached in steps: tap the edge, walk, look again */
  const tap = async (x, y, onLand) => {
    for (let i = 0; i < 6; i++) {
      await settle();
      const q = await toScreen(x, y, onLand),
        off = q[0] < 2 || q[0] > view.width - 2;
      q[0] = Math.min(Math.max(q[0], 3), view.width - 3);
      if (off)
        q[1] = await eval_(
          () =>
            innerHeight / 2 +
            (((game.player.y + (game.player.room ? 8 : -4) - game.camera.y) * innerHeight) / 898) * game.camera.z,
        );
      const hit = await eval_(q => document.elementFromPoint(...q)?.id, q);
      if (!off) ok(hit === 'game', `nothing covers the tap at ${x}, ${y}` + (hit === 'game' ? '' : ` (${hit})`));
      await press(q);
      if (!off) return;
      await idle();
    }
  };
  const click = async s => {
    /* what stands still, can be seen, and is covered by nothing, is touched in its middle. What still unfolds is waited for */
    const q =
      page.fast &&
      (await eval_(async s => {
        const find = () => document.querySelector(s);
        try {
          find();
        } catch {
          return null; // words of Playwright: it finds the button itself
        }
        const unfolds = e => document.getAnimations().some(q => q.playState === 'running' && q.effect?.target?.contains(e) && q.effect.getComputedTiming().iterations < 99); // prettier-ignore
        let why = '';
        for (let i = 0; i < 60; i++) {
          const e = find(),
            at = () => (({ x, y, width, height }) => [x, y, width, height])(e.getBoundingClientRect());
          if (!e) why = 'is not there';
          else if (e.disabled) why = 'cannot be pressed';
          else {
            /* under the foot of a page, or its head: scrolled on until it lies in the middle */
            const block = why.startsWith('is covered') ? 'center' : 'nearest';
            e.scrollIntoView({ block, inline: 'nearest' });
            const a = at();
            await CLOCK.arrived();
            const b = e.isConnected ? at() : [0, 0, 0, 0],
              p = [b[0] + b[2] / 2, b[1] + b[3] / 2],
              top = document.elementFromPoint(...p);
            if (!b[2] || !b[3]) why = 'is not shown';
            else if (!a.every((v, i) => Math.abs(v - b[i]) < 0.5) || unfolds(e)) why = 'does not stand still';
            else if (!e.contains(top)) why = `is covered by ${top?.id || top?.className || 'nothing we know'}`;
            else return p;
          }
          await CLOCK.run(70);
        }
        return why;
      }, s));
    if (typeof q === 'string') throw Error(`${s} ${q}`);
    if (q) return press(q);
    const l = page.locator(s).first();
    await l.scrollIntoViewIfNeeded();
    const n = page.fast && (await eval_(() => CLOCK.heard.pointerup));
    touch ? await l.tap({ timeout: 4000 }) : await l.click({ timeout: 4000 });
    if (page.fast) await eval_(n => window.CLOCK?.felt('pointerup', n), n).catch(() => {});
  };
  /* something in the menu; something on a page: choose its picture, then press what the card offers ('sell radish') */
  const menu = async s => {
      await click('#bMenu');
      await click(s);
    },
    act = async a => {
      await click(`[data-a="pick ${a.split(' ')[1]}"]`);
      await click(`button[data-a="${a}"]`);
    };
  const panel = () =>
      eval_(() => !document.getElementById('modal').hidden && document.getElementById('mBody').innerText),
    state = () => eval_(() => JSON.parse(JSON.stringify(game.DAY.state)));
  const room = t =>
    eval_(t => {
      const r = game.ship.rooms.find(r => r.t === t);
      return { x: 430 + r.c * 55, y: 591 - r.s * 158, w: game.ROOMS[t].w * 55, door: game.ROOMS[t].door };
    }, t);
  /* middle of a thing in a room ('deck' for the deck), ship-local */
  const thing = (where, i) =>
    eval_(
      ([where, i]) => {
        const D = game.DECOR,
          r = where === 'deck' ? where : game.ship.rooms.find(r => r.t === where),
          o = D.list(r).find(o => o.i === i),
          Z = D.zone(r);
        return o && { x: Z.x0 + o.x + D.w(o) / 2, y: Z.y0 - o.y - D.h(o) / 2, left: o.x, foot: o.y };
      },
      [where, i],
    );
  const use = async (where, i, dy = 0) => {
    const q = await thing(where, i);
    await tap(q.x, q.y + dy);
    await idle();
  };
  const inside = t => eval_(t => game.player.room?.t === t, t),
    put = q => eval_(q => Object.assign(game.player, { room: null, st: 'walk', y: 591 }, q), q);
  const enter = async t => {
    const r = await room(t);
    if (await inside(t)) return;
    await put({});
    for (let i = 0; i < 2 && !(await inside(t)); i++) {
      await tap(r.x + r.door, r.y - 50);
      await idle();
      await until(() => !game.trip && !HERO.acting, 0, 20000); // on a busy computer the door takes longer, and a second tap would lead him out again
    }
    ok(await inside(t), 'enter the ' + t);
  };
  /* into a house in town, by its door: he goes on to the counter by himself, and whoever sells there comes too */
  const goIn = async house => {
    /* somebody may walk by just then, and a tap greets them: a player touches the door again */
    for (let i = 0, inn = false; i < 3 && !inn; i++) {
      const x = await eval_(h => {
        Object.assign(game.player, { x: TOWN.doors[h].x + 60, vx: 0, st: 'walk' });
        for (const q of PEOPLE.lives)
          if (PEOPLE.outside(q) && Math.abs(q.x - TOWN.doors[h].x) < 90) PEOPLE.keep(q, h, 99);
        return TOWN.doors[h].x;
      }, house);
      await tap(x, 540, true);
      inn = await until(h => game.INDOORS.now()?.n === h && !fade, house, 8000);
    }
    await idle();
    await wait(2200);
    await settle();
  };
  const drag = async (from, dx, dy) => {
    const s = await eval_(() => (innerHeight / 898) * game.camera.z),
      [x, y] = await toScreen(from.x, from.y);
    await page.mouse.move(x, y);
    await page.mouse.down();
    for (let i = 1; i <= 6; i++) await page.mouse.move(x + (dx * s * i) / 6, y + (dy * s * i) / 6);
    await page.mouse.up();
    await wait(80);
  };
  const until = (f, a, timeout = 6000) =>
    page.fast
      ? page.evaluate(`CLOCK.until(${f}, ${JSON.stringify(a)}, ${timeout})`)
      : page.waitForFunction(f, a, { timeout }).then(
          () => true,
          () => false,
        );
  return {
    ashore,
    aboard,
    page,
    device,
    touch,
    view,
    ok,
    shot,
    eval: eval_,
    wait,
    toScreen,
    settle,
    idle,
    press,
    tap,
    click,
    menu,
    act,
    panel,
    state,
    room,
    thing,
    use,
    inside,
    put,
    enter,
    goIn,
    drag,
    until,
  };
}
module.exports = { OUT, CARD, test, REPAIRED, DEVICES, ROOT };
