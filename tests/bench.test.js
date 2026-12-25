/* The body checker of the bench (tests/bench.js): a fault put in on purpose is found, and a sound walk is left in peace. */
'use strict';
const { test } = require('./helpers');
const { install, LIMITS } = require('./bench.js');
test('bench', async t => {
  const { ok } = t;
  await t.page.evaluate(install);
  const check = (name, broken) => t.page.evaluate(a => window.bench.check(...a), [name, 1, LIMITS, broken]);
  const walk = await check('walk');
  ok(!Object.keys(walk).length, 'nothing is wrong with the walk: ' + Object.keys(walk));
  for (const [how, what] of [
    ['shoulder', /shoulders grow narrow|shoulder jumps/],
    ['elbow', /elbow bends the wrong way/],
    ['knee', /knee bends the wrong way/],
    ['slide', /foot slides/],
    ['jump', /hand jumps/],
  ]) {
    const found = await check(how === 'slide' ? 'walk' : 'idle', how);
    const k = Object.keys(found).find(k => what.test(k));
    ok(k, `a ${how} fault put in on purpose is found: ${Object.keys(found)}`);
  }
}, { device: 'phone' });
