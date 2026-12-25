const { test } = require('./helpers');
test('dbg', async t => {
  const { eval: E, wait, settle, shot } = t;
  await E(() => playScene('fish'));
  await settle(); await wait(1500);
  console.log(await E(() => JSON.stringify([player.x, player.on, ship.x, nearbyAction()?.s, actionChip, DAY.state.pip, DAY.state.cat, DAY.state.seen.fish])));
  await shot('scene');
  console.log(await E(() => { const out = []; for (let x = 480; x < 900; x += 40) { Object.assign(player, { x }); out.push([x, nearbyAction()?.s]); } return JSON.stringify(out); }));
}, { query: '?sandbox' });
