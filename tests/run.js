/* node tests/run.js            everything, four at a time (about twenty-five minutes)
   node tests/run.js day touch  only files whose name contains a word
   node tests/run.js quick raft  a small change: the core on two devices, and what has "raft" in its name
   V=1 node tests/run.js day    also print every passed check */
'use strict';
const { spawn } = require('child_process'),
  fs = require('fs'),
  path = require('path');
const DEVICES = {
    structure: ['any'],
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
  quick = process.argv[2] === 'quick', // a small change: the core on two devices, and what the words name
  CORE = ['structure.', 'day-1.', 'touch.', 'saves.'],
  words = process.argv.slice(quick ? 3 : 2);
const jobs = fs
  .readdirSync(__dirname)
  .filter(
    f =>
      f.endsWith('.test.js') &&
      ((!words.length && !quick) || words.some(w => f.includes(w)) || (quick && CORE.some(w => f.startsWith(w)))),
  )
  .flatMap(f =>
    (quick && !DEVICES[f.split('.')[0].replace(/-\d.*/, '')]
      ? ['phone', 'pc']
      : DEVICES[f.split('.')[0].replace(/-\d.*/, '')] || ALL
    ).map(d => [f, d]),
  );
let failed = 0,
  running = 0;
const start = Date.now();
const next = () => {
  if (!jobs.length) {
    if (!running) {
      console.log(
        failed ? `\n${failed} test runs failed` : '\nAll passed',
        `in ${Math.round((Date.now() - start) / 1000)} s`,
      );
      process.exit(failed ? 1 : 0);
    }
    return;
  }
  const [f, d] = jobs.shift();
  let out = '';
  running++;
  const p = spawn('node', [path.join(__dirname, f), d], { timeout: 180000 });
  p.stdout.on('data', b => (out += b));
  p.stderr.on('data', b => (out += b));
  p.on('close', code => {
    running--;
    if (code) failed++;
    process.stdout.write(out || `FAIL ${f} ${d}: no answer in time\n`);
    next();
  });
};
for (let i = 0; i < 4; i++) next();
