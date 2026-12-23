/* The first pages: the letter with blanks, both ways to begin, names that behave, clothes on every side, and voyages from before. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'first',
  async (t, open) => {
    const { ok, eval: E, click, panel, state, shot, wait, until } = t,
      toast = () => t.page.textContent('#toast'),
      press = a => click(`#mBody [data-a="${a}"]`);

    /* page one: himself */
    ok(/Dear.*left some of this letter open/s.test(await panel()), 'the letter has blanks');
    ok(!(await t.page.isVisible('#mClose')), 'and has to be read');
    await t.page.keyboard.press('Escape');
    await E(() => $('modal').click());
    ok(await E(() => !$('modal').hidden), 'nothing closes it by accident');
    ok((await t.page.inputValue('#meName')) === 'Robin', 'a name stands there already');
    const field = await t.page.locator('#meName').boundingBox(),
      high = await E(() => innerHeight);
    ok(field.y + field.height < high * 0.55, 'the keyboard of a phone leaves the name in sight');
    await shot('you');
    await t.page.fill('#meName', '  <b>Ar"dy</b>  and a great many more words');
    await press('set who girl');
    ok(await E(() => document.querySelector('[data-a="set cut braid"]').getAttribute('aria-pressed') === 'true'), 'a girl begins with a braid'); // prettier-ignore
    await press('set wear skirt');
    await press('set hair copper');
    await press('set hat none');
    await wait(200);
    await shot('girl');
    await press('dice');
    ok(
      (await t.page.inputValue('#meName')) === 'bArdy/',
      'the dice leave the name alone, and it is tidy: ' + (await t.page.inputValue('#meName')),
    );
    await press('set who girl');
    await press('set shirt sage');
    await press('next');

    /* page two: the boat */
    await t.page.fill('#boatName', '     ');
    await press('set flag sea');
    await shot('boat');
    await press('next');
    ok(/Somebody has been waiting/.test(await panel()), 'page three');
    ok(await E(() => document.querySelector('#mBody [data-a=next]').disabled), 'only the friend has to be chosen');
    await press('back');
    ok((await t.page.inputValue('#boatName')) === 'Marigold', 'no name: the boat has one anyway');
    await t.page.fill('#boatName', '船🐟 Ünïcödé Boat of Mine');
    await press('next');

    /* page three: the friend */
    await press('who cat');
    await press('fur ink');
    ok((await t.page.inputValue('#friendName')) === 'Pickle', 'a fur, and a name with it');
    await shot('friend');
    await press('who pip');
    await t.page.fill('#friendName', 'Lampu');
    await shot('crab');
    await press('next');
    ok(/Dear bArdy\/, the 船🐟 Ünïcödé Boa/.test(await panel()), 'the letter knows both names: ' + (await panel()));
    await click('#mClose');
    const s = await state();
    ok(s.me.first === 'pip' && s.me.who === 'girl' && s.pip.name === 'Lampu' && s.pip.st === 1, 'all of it is kept');
    ok(await E(() => CAT.me.room === 'none' && !CAT.goal()), 'the cat is not in the greenhouse');
    await wait(1200);
    await shot('deck');

    /* day one with the crab */
    const pot = () => E(() => PIP.usePot().s);
    await t.enter('greenhouse');
    await E(() => PIP.usePot().f());
    ok(/radishes first/.test(await toast()), 'the harvest comes first');
    await E(() => (DAY.state.seen.harvest = 1));
    ok(/moves under the old pot/.test(await E(() => DAY.goal())), 'then the star speaks of him');
    ok((await pot()) === 'Lift the old pot', 'the pot can be lifted');
    await E(() => PIP.usePot().f());
    ok(await E(() => DAY.state.pip.st === 2 && DAY.has('kelp') && PIP.me.room === player.room.k), 'he sits there, and there is kelp'); // prettier-ignore
    await wait(300);
    await shot('under');
    ok(/Give Lampu the kelp/.test(await E(() => DAY.goal())), 'he has the name from the letter');
    await E(() => Object.assign(player, { x: PIP.me.x - 34 }));
    await E(() => PIP.nearby().f());
    ok(await until(() => PIP.friend(), null, 9000), 'he eats, and is a friend');
    ok(!/Pip\b/.test(await toast()) && (await E(() => /Lampu/.test(PIP.named('Pip waves')))), 'and is never called anything else'); // prettier-ignore

    /* day three: he brings the map; day six: the cat at the pool */
    await E(() => {
      closeModal();
      Object.assign(DAY.state, { n: 3, kitchen: 3 });
      Object.assign(DAY.state.story.did, { shadow: 1, penny: 2 });
      world.hour = 8;
    });
    ok(
      await until(() => /Lampu has been tidying/.test($('mBody').textContent), null, 9000),
      'half a map, from the crab',
    );
    await E(() => {
      closeModal();
      DAY.state.n = 6;
      world.hour = 9;
      sandGo('shell');
      player.x = SHELLS.POOL + 58;
      STORY.tell('whole');
    });
    ok(/sits a cat/.test(await panel()), 'the cat is at the pool');
    await click('#mClose');
    await wait(500);
    await shot('poolcat');
    ok(await E(() => CAT.me.on === 'land' && /cat is watching/.test(DAY.goal())), 'the star says so');
    await E(() => {
      player.x = CAT.me.x - 30;
      CAT.nearby().f();
    });
    await click('#modal [data-a="coat calico"]');
    await click('#modal [data-a="yes"]');
    ok(await E(() => CAT.friend() && CAT.S().k === 'calico' && CAT.WALK.follows() && !PIP.WALK.follows()), 'both are friends, one comes along'); // prettier-ignore

    /* names in the mouths of the town: at most once in five, and never too long */
    const said = await E(() => {
      const q = PEOPLE.who('tobi'),
        L = [];
      DAY.state.me.name = 'Ardy';
      for (let i = 0; i < 20; i++) {
        FRIENDS.say(q, 'You walk like Wren.');
        L.push(speech.s);
      }
      FRIENDS.say(q, 'x'.repeat(88));
      return L.filter(s => /^Ardy! /.test(s)).length;
    });
    ok(said === 4, `his name, four times in twenty: ${said}`);

    /* the pegs, and the names in the logbook */
    await E(() => (sandGo('bedroom1'), closeModal()));
    ok(await E(() => DECOR.list(player.room).some(o => o.i === 'pegs')), 'pegs hang in the bedroom');
    await wait(500);
    await shot('pegs');
    await E(() => OPENING.clothes());
    await press('set legs wine');
    await wait(200);
    await shot('clothes');
    await press('on');
    ok((await state()).me.legs === 'wine', 'other trousers');
    await E(() => OPENING.names());
    await t.page.fill('#boatName', 'Dua Kopi');
    await shot('names');
    await press('keep');
    ok((await state()).me.boat === 'Dua Kopi' && (await state()).me.legs === 'wine', 'another name on the bow');
    await E(() => DAY.journal());
    ok(/Logbook of the Dua Kopi/.test(await panel()), 'and on the logbook');
    await click('#mClose');

    /* a voyage from before the first pages */
    const old = await open(t.device, { ...REPAIRED, decor: { v: 1, rooms: {} } });
    ok(await old.eval(() => $('modal').hidden && !DAY.state.me && LOOKS.now().hat === 'straw'), 'an old voyage is not asked again'); // prettier-ignore
    ok(await old.eval(() => CAT.friend() && ship.rooms.filter(r => DECOR.isRoom(r.t) && DECOR.list(r).some(o => o.i === 'pegs')).length === 1), 'and finds pegs in the bedroom'); // prettier-ignore
    ok(await old.eval(() => (DAY.journal(), /^\s*Logbook\s/.test($('mBody').textContent) && !!document.querySelector('[data-a=names]'))), 'its names can be written in the logbook'); // prettier-ignore
  },
  { letter: false },
);
