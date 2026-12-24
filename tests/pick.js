/* Which tests does a change ask for? (node tests/run.js changed)
   While the whole suite runs, every test writes down which functions of the game it reached. That is tests/map.json: for each function its lines,
   as they were at one commit, and the tests that came through. A change since then lies in some functions, and their tests are run.
   In doubt it asks for more, never for less: what everybody comes through means everything. */
'use strict';
const fs = require('fs'),
  path = require('path'),
  { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'),
  MAP = path.join(__dirname, 'map.json'),
  LEAVES = path.join(__dirname, 'out', 'reach');
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1e9 });

/* ---------- writing it down, inside a test (tests/helpers.js) ---------- */
const reach = {
  L: [],
  R: {},
  async begin(page) {
    const c = await page.context().newCDPSession(page);
    await c.send('Profiler.enable');
    await c.send('Profiler.startPreciseCoverage', { callCount: false, detailed: false });
    this.L.push(c);
    /* a page that is opened again forgets where it was: what it reached is written down before */
    for (const n of ['reload', 'goto', 'waitForNavigation', 'close']) {
      const does = page[n].bind(page);
      page[n] = (...a) => {
        const first = this.look(c),
          then = does(...a); // asked for in this order, and answered in it
        return first.then(() => then);
      };
    }
  },
  async look(c) {
    const R = this.R,
      r = await c.send('Profiler.takePreciseCoverage').catch(() => ({ result: [] })); // a page that is gone
    for (const s of r.result) {
      const f = s.url.match(/\/(js\/[\w-]+\.js)$/)?.[1];
      if (!f) continue;
      const F = (R[f] ??= {});
      for (const {
        functionName,
        ranges: [q],
      } of s.functions) {
        const k = `${q.startOffset}-${q.endOffset}-${functionName}`;
        F[k] = F[k] || (q.count ? 1 : 0);
      }
    }
  },
  async write(who) {
    for (const c of this.L) await this.look(c);
    const R = this.R;
    fs.mkdirSync(LEAVES, { recursive: true });
    fs.writeFileSync(path.join(LEAVES, who + '.json'), JSON.stringify(R));
  },
};
/* one map out of what all tests wrote; only of files as they are in the last commit, so that lines can be compared later */
function gather() {
  if (git('status', '--porcelain', '--', 'js').trim())
    return 'The map stays as it was: js/ holds changes that are not committed.';
  const tests = [],
    F = {};
  for (const l of fs.readdirSync(LEAVES).sort()) {
    const t = l.split(' ')[0],
      R = JSON.parse(fs.readFileSync(path.join(LEAVES, l)));
    if (!tests.includes(t)) tests.push(t);
    const n = tests.indexOf(t);
    for (const f in R) for (const k in R[f]) if ((((F[f] ??= {})[k] ??= new Set()), R[f][k])) F[f][k].add(n);
  }
  const files = {};
  for (const f of Object.keys(F).sort()) {
    const s = fs.readFileSync(path.join(ROOT, f), 'utf8'),
      starts = [0];
    for (let i = 0; i < s.length; i++) if (s[i] === '\n') starts.push(i + 1);
    const line = at => {
      let a = 0,
        b = starts.length;
      while (b - a > 1) starts[(a + b) >> 1] <= at ? (a = (a + b) >> 1) : (b = (a + b) >> 1);
      return a + 1;
    };
    files[f] = Object.entries(F[f])
      .map(([k, S]) => {
        const [, a, b, name] = k.match(/^(\d+)-(\d+)-(.*)$/);
        return [line(+a), line(+b - 1), name, S.size === tests.length ? 'all' : [...S].sort((a, b) => a - b).join(' ')];
      })
      .sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  }
  const at = git('rev-parse', 'HEAD').trim();
  fs.writeFileSync(MAP, `{"at":"${at}",\n"tests":${JSON.stringify(tests)},\n"files":{\n${Object.entries(files).map(([f, L]) => `${JSON.stringify(f)}:[\n${L.map(q => JSON.stringify(q)).join(',\n')}]`).join(',\n')}}}\n`); // prettier-ignore
  return `The map of ${tests.length} tests is new (tests/map.json).`;
}

/* ---------- choosing ---------- */
const CORE = ['structure', 'day-1', 'touch', 'saves', 'coins'],
  PAGES = ['ui', 'screens', 'signs', 'first', 'bag', 'cat', 'beacon', 'sandbox', 'story', 'fish'],
  /* files that are only tables: no function tells who reads them */
  TABLES = {
    'js/items.js': ['day-2', 'day-3', 'garden', 'kitchen', 'oven', 'fish', 'bag', 'hen', 'shell', 'beacon', 'things'],
    'js/town-talk.js': ['life', 'town'],
    'js/town-life.js': ['life', 'town', 'park', 'indoors'],
    'js/looks.js': ['first', 'figure', 'oldcard'],
    'js/install.js': ['app'],
    'js/pictures.js': ['arrive', 'app', 'oldcard'],
    'js/settings.js': ['sky', 'app', 'errand', 'screens'],
  },
  WIDE = ['js/interface.js', 'js/touch.js', 'js/camera.js', 'style.css', 'index.html']; // the shape of the screen matters: all four devices
const comment = l => /^\s*(\/\/|\/\*|\*|$)/.test(l) || /^\s{2,}[^;{}=()]*\*\/\s*$/.test(l);
/* hunks of a file: [first old line, how many, lines taken out, lines put in] */
function hunks(at, f) {
  const H = [];
  for (const l of git('diff', '-U0', '--no-color', at, '--', f).split('\n')) {
    const m = l.match(/^@@ -(\d+)(?:,(\d+))? \+/);
    if (m) H.push({ at: +m[1], n: m[2] == null ? 1 : +m[2], out: [], in: [] });
    else if (H.length && l[0] === '-') H.at(-1).out.push(l.slice(1));
    else if (H.length && l[0] === '+') H.at(-1).in.push(l.slice(1));
  }
  return H.filter(h => ![...h.out, ...h.in].every(comment));
}
function choose() {
  const map = JSON.parse(fs.readFileSync(MAP)),
    all = fs.readdirSync(__dirname).filter(f => f.endsWith('.test.js')).map(f => f.slice(0, -8)), // prettier-ignore
    why = new Map(),
    notes = [];
  let everything = '',
    wide = false;
  const want = (L, reason) => {
    for (const t of L) if (all.includes(t)) why.set(t, [...(why.get(t) || []), reason]);
  };
  const named = f => all.filter(t => t.replace(/-\d$/, '') === path.basename(f).replace(/\..*/, ''));
  try {
    git('cat-file', '-e', map.at);
  } catch {
    return { everything: 'the map was made at a commit that is not here' };
  }
  const changed = [...git('diff', '--name-only', map.at).split('\n'), ...git('ls-files', '--others', '--exclude-standard').split('\n')].filter(Boolean); // prettier-ignore
  for (const f of new Set(changed)) {
    if (WIDE.includes(f)) wide = true;
    if (/^tests\/.*\.test\.js$/.test(f)) want([path.basename(f).slice(0, -8)], 'it changed itself');
    else if (/^tests\/(helpers|clock)\.js$/.test(f)) everything = f + ' carries every test';
    else if (f === 'style.css') want(PAGES, f);
    else if (f === 'index.html' || f.startsWith('site/')) want(['app', 'arrive'], f);
    else if (f.startsWith('img/')) want(['brush', 'things', 'arrive', 'oldcard', 'glass'], f);
    else if (f.startsWith('js/') && f.endsWith('-art.js')) want(['brush', 'things', 'figure'], f);
    else if (f.startsWith('js/')) {
      const L = map.files[f],
        half = map.tests.length / 2;
      if (!L) {
        want(named(f), f + ' is new');
        if (TABLES[f]) want(TABLES[f], f);
        else if (!named(f).length) notes.push(`${f} is new and has no test of its own`);
        continue;
      }
      const of = q => (q[3] === 'all' ? map.tests : q[3] ? q[3].split(' ').map(n => map.tests[n]) : []),
        long = Math.max(...L.map(q => q[1]));
      const H = hunks(map.at, f);
      if (H.length) want([...named(f), ...(TABLES[f] || [])], f);
      for (const h of H) {
        const a = h.at,
          b = h.n ? h.at + h.n - 1 : h.at + 1; // what is only put in lies between two lines
        /* the smallest function around each line */
        const S = new Set();
        for (let l = a; l <= b; l++) {
          if (h.n && comment(h.out[l - a] || '')) continue;
          const q = L.filter(q => q[0] <= l && q[1] >= l && (h.n || (q[0] <= a && q[1] >= b))).at(-1);
          if (q) S.add(q);
        }
        for (const q of S) {
          if (q[1] - q[0] > long * 0.6) {
            // the body of the file: a table, a number
            const rare = [...new Set(L.filter(q => q[3] !== 'all' && of(q).length < half).flatMap(of))];
            if (TABLES[f]) want(TABLES[f], 'a row of ' + f);
            else if (rare.length) want(rare, 'a row of ' + f);
            else everything = `${f}, line ${a}: read by everybody`;
          } else {
            const T = of(q);
            if (!T.length) notes.push(`no test comes through ${f}:${q[0]} ${q[2] || 'a function without a name'}`);
            want(T, `${f} ${q[2] || 'line ' + q[0]}`);
          }
        }
      }
    }
  }
  const T = [...why.keys()];
  if (!everything && T.length > all.length * 0.6)
    everything = `${T.length} of ${all.length} tests come through what changed`;
  want(CORE, 'the core');
  return { everything, tests: [...why.keys()], why, notes, wide, changed };
}
module.exports = { reach, gather, choose, LEAVES };
