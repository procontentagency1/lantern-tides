/* Words make way for the sign of an action, and the sign answers while they are read */
const { test, REPAIRED } = require('./helpers');
test(
  'signs',
  async t => {
    const { eval: E, ok, wait } = t;
    const frame = () => E(() => new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f))));
    const LONG =
      'A small crab looks up, thinks it over, and goes on being a crab. The water is very clear this morning.';
    const crossed = () =>
      E(() => {
        const a = signs?.label?.box,
          b = signs?.words?.box;
        if (!a || !b) return 'nothing to compare';
        const over = a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1],
          l = camera.x - viewW / 2,
          u = camera.y - viewH / 2,
          out = b[0] < l || b[2] > l + viewW || b[1] < u || b[3] > u + viewH;
        const hud = cornersNow().some(o => o[0] < b[2] && o[2] > b[0] && o[1] < b[3] && o[3] > b[1]);
        return over ? 'one over the other' : out ? 'words off the screen' : hud ? 'words under a corner' : '';
      });

    /* the place where Ardy found it */
    await E(() => playScene('pool'));
    await wait(700);
    for (const [i, dx, y] of [
      [4, 0, 440],
      [4, -60, 440],
      [4, 70, 452],
      [1, 0, 440],
      [5, 0, 408],
      [4, 0, 470],
    ]) {
      // prettier-ignore
      await E(([i, dx, y, s]) => {
        player.x = SHELLS.spots()[i].x;
        player.vx = 0;
        speech = { x: player.x + dx, y, s, t: 30 };
      }, [i, dx, y, LONG]); // prettier-ignore
      await wait(500);
      await frame();
      const bad = await crossed();
      ok(!bad, `Shell Islet, thing ${i}, words ${dx} aside at ${y}: ${bad || 'apart'}`);
      if (i === 4 && !dx && y === 440) await t.shot('words');
    }
    /* words of a person have a tail */
    await E(s => (speech = { x: player.x + 20, y: 440, s, t: 30, who: 1 }), LONG);
    await frame();
    ok(!(await crossed()), 'the tail of a bubble keeps off the sign too');

    /* the sign answers while words are shown, and the new words take the place of the old */
    const at = await E(() => {
      DAY.landOption = () => null; // nothing to gather in front of the tree
      player.x = SHELLS.spots()[1].x;
      speech = { x: player.x, y: 440, s: 'Old words.', t: 30 };
      return new Promise(f => setTimeout(() => f(actionChip && [(actionChip[0] + actionChip[2]) / 2, (actionChip[1] + actionChip[3]) / 2]), 600)); // prettier-ignore
    });
    ok(!!at, 'the sign stands there while words are shown');
    if (at) {
      await E(([x, y]) => tapAt(x, y), at);
      ok(await E(() => !!HERO.acting), 'touching it works at once');
      let now = 'Old';
      for (let i = 0; i < 40 && /Old/.test(now); i++) (await wait(150), (now = await E(() => speech?.s || '')));
      ok(now && !/Old/.test(now), 'and the new words take the place of the old: ' + now);
    }

    /* words with no sign near them stay where they were */
    ok(
      await E(() => {
        const a = wordsAt({ x: camera.x, y: camera.y, s: 'Hm.' }, null),
          far = wordsAt({ x: camera.x, y: camera.y, s: 'Hm.' }, { box: [camera.x - 20, camera.y + 90, camera.x + 20, camera.y + 120] }); // prettier-ignore
        return a.y === camera.y && far.y === camera.y;
      }),
      'they move only when they must',
    );
  },
  { save: REPAIRED },
);
