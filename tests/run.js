/* node tests/run.js            everything, four at a time (about ten minutes); then tests/map.json is written anew
   node tests/run.js day touch  only files whose name contains a word
   node tests/run.js quick raft  a small change: the core on two devices, and what has "raft" in its name
   node tests/run.js changed    what your change since the last whole run asks for; `changed list` only says which and why
   V=1 node tests/run.js day    also print every passed check */
'use strict';
const { spawn } = require('child_process'),
  fs = require('fs'),
  path = require('path');
const DEVICES = {
    structure: ['any'],
    bench: ['any'],
    app: ['phone'],
    arrive: ['phone'],
    garden: ['phone', 'pc'],
    sound: ['phone'],
    sky: ['phone', 'pc'],
    stage: ['phone', 'pc'],
    glass: ['phone'],
    brush: ['phone'],
    ship: ['phone', 'pc'],
    saves: ['any'],
    things: ['pc'],
    screens: ['any'],
    figure: ['any'],
    aim: ['any'],
    voyage: ['phone', 'pc'],
    keyboard: ['pc'],
    touch: ['phone', 'portrait'],
  },
  ALL = ['phone', 'small', 'portrait', 'pc'],
  changed = process.argv[2] === 'changed', // what a change since the last whole run asks for: tests/pick.js
  quick = process.argv[2] === 'quick', // a small change: the core on two devices, and what the words name
  CORE = ['structure.', 'day-1.', 'touch.', 'saves.'],
  words = process.argv.slice(quick || changed ? 3 : 2);
const { choose, gather, LEAVES } = require('./pick.js');
let asked = changed && choose();
if (asked) {
  for (const n of asked.notes || []) console.log('Note:', n);
  if (asked.everything) console.log('Everything:', asked.everything);
  else for (const t of asked.tests) console.log(`  ${t}: ${[...new Set(asked.why.get(t))].slice(0, 3).join('; ')}`);
  if (words[0] === 'list') process.exit(0);
}
if (asked?.everything) asked = null;
const whole = !words.length && !quick && !asked;
if (whole) {
  fs.rmSync(LEAVES, { recursive: true, force: true });
  process.env.MAP = '1'; // each test writes down what it reached
}
const base = f => f.split('.')[0].replace(/-\d.*/, ''),
  few = quick || (asked && !asked.wide); // two devices are enough where the shape of the screen says nothing
const jobs = fs
  .readdirSync(__dirname)
  .filter(f => f.endsWith('.test.js'))
  .filter(f =>
    asked
      ? asked.tests.includes(f.slice(0, -8))
      : whole || words.some(w => f.includes(w)) || (quick && CORE.some(w => f.startsWith(w))),
  )
  .flatMap(f => (DEVICES[base(f)] || (few ? ['phone', 'pc'] : ALL)).map(d => [f, d]));
const slow = []; // how long each took
const again = []; // what failed while the machine was full: once more, alone
let failed = 0,
  unsteady = 0,
  running = 0,
  alone = false;
const start = Date.now();
const next = () => {
  if (!jobs.length) {
    if (!running && again.length && !alone) {
      alone = true;
      jobs.push(...again);
      console.log(`\nOnce more, alone: ${again.map(q => q.join(' ')).join(', ')}`);
    } else if (!running) {
      console.log(
        failed ? `\n${failed} test runs failed` : '\nAll passed',
        `in ${Math.round((Date.now() - start) / 1000)} s`,
        unsteady ? `(${unsteady} only at the second try: look at them when there is time)` : '',
      );
      if (whole && !failed) console.log(gather());
      slow.sort((a, b) => b[0] - a[0]);
      if (slow.length > 12)
        console.log('Longest:', slow.slice(0, 8).map(q => `${q[1]} ${Math.round(q[0] / 1000)} s`).join(', ')); // prettier-ignore
      if (process.env.TIMES) fs.writeFileSync(process.env.TIMES, slow.map(q => q.join(' ')).join('\n'));
      process.exit(failed ? 1 : 0);
    } else return;
  }
  const [f, d] = jobs.shift();
  let out = '';
  const began = Date.now();
  running++;
  const p = spawn('node', [path.join(__dirname, f), d], { timeout: 180000 });
  p.stdout.on('data', b => (out += b));
  p.stderr.on('data', b => (out += b));
  p.on('close', code => {
    running--;
    slow.push([Date.now() - began, `${f.replace('.test.js', '')} ${d}`]);
    if (code && !alone) again.push([f, d]);
    else if (code) failed++;
    else if (alone) unsteady++;
    process.stdout.write(out || `FAIL ${f} ${d}: no answer in time\n`);
    next();
  });
};
for (let i = 0; i < 4; i++) next();
