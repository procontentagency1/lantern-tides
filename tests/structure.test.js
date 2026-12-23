/* No browser: the files belong together. */
'use strict';
const fs = require('fs'),
  path = require('path'),
  { execFileSync } = require('child_process'),
  ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8'),
  errors = [];
const no = (bad, s) => bad && errors.push(s);
const listed = [...read('index.html').matchAll(/<script src="(js\/[^"]+)"/g)].map(m => m[1]),
  files = fs.readdirSync(path.join(ROOT, 'js')).map(f => 'js/' + f),
  code = files.map(read).join('\n');
for (const f of files) {
  no(!listed.includes(f), `${f} is not listed in index.html`);
  no(!/^\/\*/.test(read(f)), `${f} does not start by saying what it is for`);
  try {
    execFileSync('node', ['--check', path.join(ROOT, f)], { stdio: 'pipe' });
  } catch {
    errors.push(`${f} has a syntax error`);
  }
}
const names = {};
for (const f of files)
  for (const m of read(f).matchAll(/^(?:const|let|function) (\w+)/gm)) {
    no(names[m[1]], `${m[1]} is defined in ${names[m[1]]} and ${f}`);
    names[m[1]] = f;
  } // all files share one scope
const pictures = read('js/pictures.js')
    .match(/'([a-z0-9_ ]{200,})'/)[1]
    .split(' ')
    .concat(
      [...read('js/boat-art.js').matchAll(/"?(\w+)"?: ?\[/g)].map(m => m[1]),
      [...new Set(read('js/town-art.js').match(/town_\w+/g))],
      Object.keys(JSON.parse(read('js/town-art.js').match(/harbour: (\{.*\}), gullrest:/)[1]).parts).map(
        n => 'town_' + n,
      ),
      Object.keys(JSON.parse(read('js/town-art.js').match(/gullrest: (\{.*\}), shell:/)[1]).parts).map(
        n => 'town_gull_' + n,
      ),
      Object.keys(JSON.parse(read('js/town-art.js').match(/shell: (\{.*\}), mole:/)[1]).parts).map(
        n => 'town_shell_' + n,
      ),
      Object.keys(JSON.parse(read('js/town-art.js').match(/mole: (\{.*\}) \};/)[1]).parts).map(n => 'town_mole_' + n),
    ),
  deep = Object.keys(JSON.parse(read('js/deep-art.js').match(/= (\{.*\});/)[1])).map(n => 'deep_' + n), // the trial of js/deep.js
  drawn = fs
    .readdirSync(path.join(ROOT, 'img'))
    .filter(f => f.endsWith('.webp'))
    .map(f => f.slice(0, -5));
for (const p of pictures) no(!drawn.includes(p), `img/${p}.webp is missing`);
const size =
  fs.readdirSync(path.join(ROOT, 'img')).reduce((n, f) => n + fs.statSync(path.join(ROOT, 'img', f)).size, 0) / 1e6;
no(
  size > 9,
  `img/ is ${size.toFixed(1)} MB; a reminder at 9: is it all needed? Never cut quality for it (docs/PLAN.md)`,
);
const style = read('style.css') + read('js/interface.js');
for (const p of drawn)
  no(!pictures.includes(p) && !deep.includes(p) && !style.includes(`img/${p}.webp`), `img/${p}.webp is never loaded`);
no(
  /\b(dapur|perpus|kamar|bengkel|gudang|tangga)\b/.test(code.replace(read('js/save.js'), '')),
  'an Indonesian room name is back in the code',
);
/* the documents: every file, link, and name they mention must still exist */
const docs = [
  'README.md',
  'AGENTS.md',
  'HANDOFF.md',
  'CLAUDE.md',
  ...fs
    .readdirSync(path.join(ROOT, 'docs'))
    .filter(f => f.endsWith('.md'))
    .map(f => 'docs/' + f),
];
const all = [
  ...files,
  'index.html',
  'package.json',
  ...fs
    .readdirSync(path.join(ROOT, 'tests'))
    .filter(f => f.endsWith('.js'))
    .map(f => 'tests/' + f),
  ...['kit', 'cutouts'].flatMap(d =>
    fs
      .readdirSync(path.join(ROOT, 'art', d))
      .filter(f => /\.(py|js)$/.test(f))
      .map(f => `art/${d}/${f}`),
  ),
];
const words = new Set(
    all
      .map(read)
      .join('\n')
      .match(/[A-Za-z_]\w*/g),
  ),
  exists = f => fs.existsSync(path.join(ROOT, f));
for (const d of docs) {
  const text = read(d).replace(/```[\s\S]*?```/g, '');
  for (const m of text.replace(/`[^`\n]*`/g, '').matchAll(/\]\((?!https?:)([^)#]+)[^)]*\)/g))
    no(!exists(path.join(path.dirname(d), m[1])), `${d} links to ${m[1]}, which is gone`);
  for (const m of text.matchAll(/`([^`\n]+)`/g)) {
    const s = m[1];
    if (/^[\w./-]+\.(js|py|md|css|html|yml|json|webp)$/.test(s))
      no(
        ![s, 'docs/' + s, 'js/' + s, 'art/kit/' + s, 'art/cutouts/' + s, 'img/' + s].some(exists),
        `${d} mentions the file ${s}, which is gone`,
      );
    else if (/^[A-Za-z_]\w*(\.[A-Za-z_]\w*)*(\(.*\))?$/.test(s) && d !== 'docs/DESIGN.md')
      for (const w of s.replace(/\(.*/, '').split('.'))
        no(!words.has(w), `${d} mentions ${s}, which is not in the code`);
  }
}
errors.forEach(e => console.log('  FAIL', e));
console.log(
  `${errors.length ? 'FAIL' : 'ok  '} structure: ${files.length} scripts, ${drawn.length} pictures, ${size.toFixed(1)} MB, ${docs.length} documents`,
);
process.exit(errors.length ? 1 : 0);
