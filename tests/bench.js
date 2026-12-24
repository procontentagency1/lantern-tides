/* The bench for movements, not a test: every movement of the hero from start to end, seen from the right, the left, and behind,
   and a body checker that says what is wrong and at which second.
     node tests/bench.js                  every movement: a report, and the sheets tests/out/bench-*.png
     node tests/bench.js walk water       only these (names of HERO.ACTS, or walk jog stop turn jump leap climb helm idle)
     node tests/bench.js walk --old ../before   the version in that folder in a row under each
   What the checker looks for: shoulders that grow narrow, an elbow or a knee bent the wrong way, a standing foot that slides,
   and a joint that jumps from one picture to the next. It knows no more than that: whether a movement is beautiful is judged by eye. */
'use strict';
const { chromium } = require('playwright'),
  fs = require('fs'),
  path = require('path'),
  http = require('http');
const ROOT = path.join(__dirname, '..'),
  OUT = path.join(__dirname, 'out');

/* what may be seen before it is a fault; found by running the bench on the movements the game has */
const LIMITS = {
  shoulder: 0.86, // of the width while standing
  elbow: 3.2, // how far in front of the arm it may stand, when it is not out to the side
  knee: 2.5, // how far behind the leg
  slide: 2.2, // pixels of the world a standing foot may move from one picture to the next
  jump: 9, // how far a joint may go from one picture to the next, in the body's own measure
};

/* ---------- in the page ---------- */
function install() {
  /* global HERO_ART, makeFigure, images */
  let seed = 7;
  Math.random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const FPS = 60,
    still = { x: 0, v: 0, thr: 0 };
  const GROUND = () => ({ st: 'walk', x: 0, y: 0, vx: 0, vy: 0, dir: 1, ground: true, on: 'ship', jumps: 0 });
  /* a movement: how long, and what happens to the body outside the figure at second t */
  const MOVES = {
    idle: { d: 3 },
    walk: { d: 2, f: (t, p, e) => ((p.vx = 126 * p.dir * Math.min(1, t * 4)), (e.want = 1)) },
    jog: { d: 2, f: (t, p, e) => ((p.vx = 193 * p.dir * Math.min(1, t * 3)), (e.want = 1), (e.jog = 1)) },
    stop: {
      d: 1.8,
      f: (t, p, e) => ((e.want = t < 0.8 ? 1 : 0), (e.jog = 1), (p.vx = (t < 0.8 ? 193 : Math.max(0, 193 - (t - 0.8) * 520)) * p.dir)), // prettier-ignore
    },
    turn: {
      d: 2,
      f: (t, p, e) => {
        e.want = 1;
        const to = t < 1 ? p.first : -p.first;
        p.dir = to;
        p.vx += Math.max(-520 / FPS, Math.min(520 / FPS, to * 126 - p.vx));
      },
    },
    jump: { d: 1.4, f: (t, p) => hop(t, p, 0) },
    leap: { d: 1.6, f: (t, p, e) => ((e.want = 1), (p.vx = 150 * p.dir), hop(t, p, 1)) },
    climb: { d: 2, f: (t, p) => ((p.st = 'climb'), (p.ground = false), (p.y = -t * 70)), back: true },
    helm: { d: 2, f: (t, p) => (p.st = 'helm') },
  };
  function hop(t, p) {
    if (t < 0.3) return;
    const a = t - 0.3,
      vy = -430 + 1300 * a,
      y = -430 * a + 650 * a * a;
    if (y <= 0) Object.assign(p, { ground: false, vy, y, jumps: 1 });
    else Object.assign(p, { ground: true, vy: 0, y: 0, jumps: 0 });
  }
  /* one figure for every movement: dressing a new one each time takes longer than the movement itself */
  let F = null;
  const rested = { ...GROUND() };
  /* plays one movement and calls see(frame, second, F, p) after every picture */
  function play(name, dir, see) {
    seed = 7;
    if (!F) {
      F = makeFigure(HERO_ART);
      F.setArt(images.hero);
    }
    F.cancel();
    Object.assign(F.s, { t: 0, still: 0, nextFidget: 1e9, nextBlink: 1e9, nextLook: 1e9, fidget: null, spin: 0 });
    const p = { ...GROUND(), dir, first: dir },
      env = { calm: false, want: 0, land() {}, step() {}, skid() {}, ladder: 0 },
      M = MOVES[name],
      A = F.ACTS[name],
      d = M ? M.d : Math.min(A.d + 0.5, 4), // fishing and sitting last as long as one likes: four seconds tell it
      scrap = document.createElement('canvas').getContext('2d'),
      tick = () => F.update(1 / FPS, p, still, env);
    for (let i = 0; i < 90; i++) tick(); // he comes to rest first
    F.draw(scrap);
    const width = F.s.rig ? dist(F.s.rig.arms[0][0], F.s.rig.arms[1][0]) : 0; // a version before the bench only draws
    if (A) F.act(name, () => {});
    for (let n = 0; n <= Math.round(d * FPS); n++) {
      M?.f?.(n / FPS, p, env);
      tick();
      p.x += p.vx / FPS;
      F.draw(scrap);
      see(n, n / FPS, F, p, width);
    }
    return d;
  }
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  /* how far the middle joint stands off the line between the other two */
  function off(a, j, b) {
    const d = b.map((v, i) => v - a[i]),
      n = d.reduce((s, v) => s + v * v, 0) || 1,
      k = d.reduce((s, v, i) => s + v * (j[i] - a[i]), 0) / n;
    return j.map((v, i) => v - a[i] - d[i] * k);
  }
  /* broken on purpose, to see whether the checker sees it: tests/bench.test.js */
  function spoil(rig, p, how, n) {
    const r = JSON.parse(JSON.stringify(rig));
    if (how === 'shoulder') r.arms[0][0][1] += 3;
    if (how === 'elbow') r.arms[1][1] = [r.arms[1][0][0] + 7, r.arms[1][0][1], (r.arms[1][0][2] + r.arms[1][2][2]) / 2];
    if (how === 'knee') r.legs[0][1][0] = (r.legs[0][0][0] + r.legs[0][2][0]) / 2 - 8;
    if (how === 'slide') r.toes[0].x += n * 4;
    if (how === 'jump' && n === 30) r.arms[0][2][2] += 20;
    return r;
  }
  window.bench = {
    names: () => [...Object.keys(MOVES), ...Object.keys(makeFigure(HERO_ART).ACTS)],
    check(name, dir, L, broken) {
      const found = {},
        note = (what, t, how) => {
          const q = (found[what] ??= { from: t, to: t, frames: 0, worst: 0 });
          q.to = t;
          q.frames++;
          q.worst = Math.max(q.worst, +how.toFixed(1));
        };
      let last = null,
        before = null;
      play(name, dir, (n, t, F, p, width) => {
        const r = broken ? spoil(F.s.rig, p, broken, n) : F.s.rig,
          side = i => (i ? 'right' : 'left'),
          w = dist(r.arms[0][0], r.arms[1][0]) / width,
          ground = p.ground && p.st === 'walk' && F.kind !== 'wStop'; // braking is a skid on purpose
        if (w < L.shoulder) note('shoulders grow narrow', t, 1 - w);
        for (const i of [0, 1]) {
          const [s, e, h] = r.arms[i],
            v = off(s, e, h),
            out = v[1] * (i ? 1 : -1);
          /* a hand lifted to the face brings the elbow forward, as it should */
          if (v[0] > L.elbow && out < v[0] && h[2] < e[2]) note(`${side(i)} elbow bends the wrong way`, t, v[0]);
          const [hip, k, foot] = r.legs[i],
            u = off(hip, k, foot);
          if (-u[0] > L.knee) note(`${side(i)} knee bends the wrong way`, t, -u[0]);
          /* standing: on the ground in this picture and the two before; the touch down and the push off are not counted */
          if (last && before && ground && last.ground && before.ground) {
            const a = last.r.toes[i],
              b = r.toes[i];
            if (before.r.toes[i].u < 0.25 && a.u < 0.25 && b.u < 0.25) {
              const moved = Math.abs(p.x + b.x - (last.x + a.x));
              if (moved > L.slide) note(`${side(i)} foot slides while it stands`, t, moved);
            }
          }
          if (last)
            for (const [kind, q, was, names] of [
              ['arm', r.arms[i], last.r.arms[i], ['shoulder', 'elbow', 'hand']],
              ['leg', r.legs[i], last.r.legs[i], ['hip', 'knee', 'foot']],
            ])
              for (let j = 0; j < 3; j++) {
                const m = dist(q[j], was[j]);
                if (m > L.jump) note(`${side(i)} ${names[j]} jumps`, t, m);
              }
        }
        before = last;
        last = { r, x: p.x, ground };
      });
      return found;
    },
    /* rows of pictures: the movement from the right, from the left, and from behind */
    sheet(names, label) {
      const W = 120,
        H = 170,
        N = 10,
        K = 1.5,
        out = document.createElement('canvas'),
        x = out.getContext('2d');
      out.width = W * N + 110;
      out.height = H * 3 * names.length;
      x.fillStyle = '#31505c';
      x.fillRect(0, 0, out.width, out.height);
      x.font = '13px sans-serif';
      names.forEach((name, row) => {
        [
          ['right', 1],
          ['left', -1],
          ['behind', 1],
        ].forEach(([view, dir], v) => {
          const y = H * (row * 3 + v),
            d = play(name, dir, () => {}),
            frames = Math.round(d * FPS),
            at = new Set(Array.from({ length: N }, (_, i) => Math.round((i * frames) / (N - 1))));
          x.fillStyle = v ? '#31505c' : '#2b4752';
          x.fillRect(0, y, out.width, H);
          x.fillStyle = '#fff';
          x.fillText(`${name} ${view}`, 6, y + 16);
          if (label) x.fillText(label, 6, y + 32);
          let i = 0;
          play(name, dir, (n, t, F) => {
            if (!at.has(n)) return;
            const cx = 110 + W * i + W / 2,
              cy = y + H - 22,
              { yaw, head } = F.s;
            if (view === 'behind') F.s.yaw = F.s.head = 180;
            x.save();
            x.beginPath();
            x.rect(cx - W / 2, y, W, H);
            x.clip();
            x.translate(cx, cy);
            x.scale(K, K);
            F.draw(x);
            x.restore();
            Object.assign(F.s, { yaw, head });
            x.fillStyle = '#cfe0e6';
            x.fillText(t.toFixed(2) + ' s', cx - 18, y + H - 6);
            i++;
          });
        });
      });
      return out.toDataURL('image/png');
    },
  };
}

/* ---------- outside ---------- */
/* the game over a little server: a page opened as a file may not read its own pictures back */
const serve = root =>
  new Promise(done => {
    const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png' }; // prettier-ignore
    const s = http.createServer((q, r) =>
      fs.readFile(path.join(root, q.url.split('?')[0].replace(/\/$/, '/index.html')), (e, b) => {
        r.writeHead(e ? 404 : 200, { 'content-type': TYPES[path.extname(q.url.split('?')[0])] || 'text/html' });
        r.end(b || '');
      }),
    );
    s.listen(0, () => done(s.unref()));
  });
async function open(browser, root) {
  const server = await serve(root),
    page = await browser.newPage({ serviceWorkers: 'block' });
  page.on('pageerror', e => console.log('ERROR', e.message));
  await page.route(/fonts\./, r => r.abort());
  await page.goto(`http://localhost:${server.address().port}/`);
  await page.waitForFunction(() => window.game && document.getElementById('load').classList.contains('off'));
  /* the game itself stands still meanwhile: only the bench draws */
  await page.evaluate(() => (window.requestAnimationFrame = () => 0));
  await page.evaluate(install);
  return page;
}
const check = (page, name, dir, broken) => page.evaluate(a => window.bench.check(...a), [name, dir, LIMITS, broken]);
const told = f =>
  Object.entries(f).map(
    ([k, q]) => `${k} at ${q.from.toFixed(2)}–${q.to.toFixed(2)} s (${q.frames} pictures, worst ${q.worst})`,
  );
module.exports = { open, check, told, install, LIMITS };

if (require.main === module)
  (async () => {
    const words = process.argv.slice(2),
      oi = words.indexOf('--old'),
      old = oi < 0 ? null : path.resolve(words.splice(oi, 2)[1]),
      browser = await chromium.launch(),
      page = await open(browser, ROOT),
      all = await page.evaluate(() => window.bench.names()),
      names = words.length ? words.filter(w => all.includes(w)) : all;
    for (const w of words) if (!all.includes(w)) console.log('No such movement:', w);
    let faults = 0;
    for (const n of names) {
      const lines = [];
      for (const [side, dir] of [['facing right', 1], ['facing left', -1]]) // prettier-ignore
        for (const s of told(await check(page, n, dir))) lines.push(`  ${side}: ${s}`);
      console.log(n + (lines.length ? '' : ': nothing found'));
      for (const s of lines) console.log(s);
      faults += lines.length;
    }
    fs.mkdirSync(OUT, { recursive: true });
    const before = old ? await open(browser, old) : null,
      PER = 6;
    for (let i = 0, k = 1; i < names.length; i += PER, k++) {
      const some = names.slice(i, i + PER),
        save = (url, file) => fs.writeFileSync(path.join(OUT, file), Buffer.from(url.split(',')[1], 'base64'));
      save(await page.evaluate(a => window.bench.sheet(a, ''), some), `bench-${k}.png`);
      if (before) save(await before.evaluate(a => window.bench.sheet(a, 'before'), some), `bench-${k}-before.png`);
    }
    console.log(`\n${names.length} movements, ${faults} findings. Sheets: tests/out/bench-*.png`);
    await browser.close();
  })();
