/* Sailing for its own sake: the wind, the swell, the whistle, the album, the seat at the bow, a soft landing. */
'use strict';
const { test } = require('./helpers');
test('sail', async t => {
  const { ok, eval: E, until, wait, shot } = t;
  await E(() => {
    playScene('wind');
    closeModal();
    hasMoved = true;
  });
  await t.settle();
  ok(await E(() => !$('deed').hidden && !$('helm').hidden), 'at the helm there is one more sign');
  ok(
    await E(() => {
      const a = $('deed').getBoundingClientRect();
      return ['helm', 'voyage', 'hud', 'bMenu'].every(i => {
        const b = $(i).getBoundingClientRect();
        return a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top;
      });
    }),
    'it covers no other sign',
  );

  /* the wind, with a real finger or key each time */
  const touch = async () => {
    if (!t.touch) return t.page.keyboard.press('Space');
    const b = await E(() => {
      const r = $('deed').getBoundingClientRect();
      return [r.x + r.width / 2, r.y + r.height / 2];
    });
    await t.page.touchscreen.tap(...b);
  };
  ok(await until(() => SAIL.kind() === 'sail', 0, 8000), 'the sign shows a sail when wind is near');
  ok(await until(() => SAIL.hot(), 0, 8000), 'and shines when it can be caught');
  await touch();
  ok(await until(() => SAIL.chain === 1, 0, 1500), 'a touch catches it');
  ok(await until(() => ship.v > 400, 0, 4000), 'and she runs faster than her engine');
  await wait(300);
  await shot('wind');

  /* the rest of the row, by the clock of the world */
  const row = await E(() => {
    const C = [SAIL.chain];
    let top = 0;
    for (let i = 0; i < 60 * 14 && SAIL.gusts.length; i++) {
      if (SAIL.hot() && SAIL.kind() === 'sail') SAIL.press();
      update(1 / 60);
      time += 1 / 60;
      top = Math.max(top, ship.v);
    }
    return { chain: SAIL.chain, top, best: DAY.state.sail.best, d: WILD.L.some(o => o.k === 'dolphins') };
  });
  ok(row.chain === 7 && row.best === 7, `seven in a row can be done (${row.chain})`);
  ok(row.top < 500, `never wildly fast (${Math.round(row.top)})`);
  ok(row.d, 'and then the dolphins come');
  const miss = await E(() => {
    SAIL.calm();
    ship.x = 3100;
    ship.v = 300;
    ship.thr = 0.91;
    const e = [DAY.state.energy, DAY.state.coins];
    SAIL.wind();
    for (let i = 0; i < 60 * 13; i++) (update(1 / 60), SAIL.kind(), (time += 1 / 60));
    return { same: e[0] === DAY.state.energy && e[1] === DAY.state.coins, chain: SAIL.chain, best: DAY.state.sail.best, v: ship.v, thr: ship.thr }; // prettier-ignore
  });
  ok(miss.same && miss.chain === 0 && miss.best === 7, 'whoever leaves the wind alone loses nothing');

  /* the swell */
  const swell = await E(() => {
    SAIL.calm();
    WILD.clear();
    ship.x = 3100;
    ship.v = 300;
    ship.thr = 0.91;
    SAIL.wave();
    let up = 0,
      k = '';
    for (let i = 0; i < 60 * 8; i++) {
      update(1 / 60);
      time += 1 / 60;
      up = Math.min(up, SAIL.lift());
      SAIL.kind(); // as every frame does
      if (SAIL.swell && !SAIL.swell.rode && SAIL.hot() && SAIL.lift() < -11) {
        k = SAIL.kind();
        SAIL.press();
        for (let j = 0; j < 60; j++) (update(1 / 60), SAIL.kind(), (time += 1 / 60));
        return { up, k, v: ship.v, rode: SAIL.swell?.rode };
      }
    }
    return { up, k, v: ship.v };
  });
  ok(swell.k === 'wave' && swell.rode && swell.v > 400, `a touch on its top, and she slides (${Math.round(swell.v)})`);
  await shot('slide');
  await E(() => {
    SAIL.calm();
    ship.x = 3100;
    ship.v = 300;
    ship.thr = 0.91;
    SAIL.wave();
    SAIL.swell.x = ship.x + 1050;
  });
  await wait(250);
  await shot('swell');

  /* the whistle: somebody answers */
  const horn = await E(() => {
    SAIL.calm();
    WILD.clear();
    ship.x = 4200;
    ship.v = ship.thr = 0;
    moveCamera(0, true);
    WILD.call('sail');
    DAY.state.sail.album = Object.fromEntries(Object.keys(SAIL.VIEWS).map(k => [k, DAY.state.n]));
    for (let i = 0; i < 60; i++) (update(1 / 60), SAIL.kind(), (time += 1 / 60));
    const k = SAIL.kind();
    SAIL.press();
    for (let i = 0; i < 90; i++) (update(1 / 60), SAIL.kind(), (time += 1 / 60));
    return { k, wave: WILD.L.find(o => o.k === 'sail')?.wave > 0 };
  });
  ok(horn.k === 'horn' && horn.wave, 'with nothing else to do it is a whistle, and the far boat answers');

  /* the album */
  await E(() => {
    playScene('album');
    closeModal();
    DAY.state.sail.album = {};
    hasMoved = true;
  });
  ok(await until(() => SAIL.kind() === 'photo', 0, 9000), 'something beautiful, and the sign is a camera');
  await touch();
  ok(await until(() => SAIL.taken().length === 1, 0, 3000), 'one touch takes the picture');
  const pic = await E(async () => {
    const d = JSON.parse(localStorage.getItem(SAVE_KEY + '-album')),
      k = Object.keys(d).pop(),
      im = new Image();
    im.src = d[k];
    await im.decode();
    const c = document.createElement('canvas').getContext('2d');
    c.canvas.width = 288;
    c.canvas.height = 192;
    c.drawImage(im, 0, 0);
    const p = c.getImageData(0, 0, 288, 192).data;
    return { k, kb: d[k].length / 1024, tones: new Set(p.filter((v, i) => i % 4 === 0)).size, w: im.width };
  });
  ok(pic.w === 288 && pic.tones > 60 && pic.kb < 60, `a real picture of ${pic.k} (${Math.round(pic.kb)} KB)`);
  await E(() => {
    DAY.journal('album'); // one picture, and hints for the others
  });
  await wait(400);
  await shot('album');
  await E(() => closeModal());

  /* and on the wall */
  await E(() => {
    sandGo('bedroom1');
    const L = DECOR.list(player.room);
    L.splice(
      L.findIndex(o => o.i === 'painting'),
      1,
    );
    L.push({ i: 'photoframe', x: 250, y: 104 });
    SAIL.inFrame(L.at(-1));
  });
  ok(await until(() => !!SAIL.inFrame({}), 0, 4000), 'the frame on the wall shows the picture');
  await t.settle();
  await shot('frame');

  /* sitting at the bow */
  await E(() => {
    SAIL.calm();
    ship.v = ship.thr = 0;
    ship.x = 4200;
    Object.assign(player, { on: 'ship', room: null, st: 'walk', x: bowX() - 12, y: DECK, vx: 0, ground: true });
  });
  await t.settle();
  ok(await E(() => /Sit at the bow/.test(nearbyAction()?.s)), 'at the very front he can sit down');
  await E(() => {
    window.z0 = camera.z;
    nearbyAction().f();
  });
  ok(await until(() => HERO.doing === 'sit' && camera.z < window.z0 * 0.75, 0, 14000), 'and slowly the picture widens');
  await shot('bow');
  await E(() => HERO.cancel());

  /* a soft landing: one good moment of the hand */
  const soft = await E(() => {
    const q = PORTS[2];
    player.st = 'helm';
    ship.x = portX(q) + 1500;
    ship.v = -300;
    ship.thr = -0.91;
    const L = [];
    const was = SOUND.play;
    for (let i = 0; i < 60 * 14; i++) {
      update(1 / 60);
      time += 1 / 60;
      if (ship.thr && VOYAGE.wouldLand()) steer(0);
      if (!ship.thr && !ship.v) break;
    }
    update(1 / 60);
    return DAY.state.sail.soft[q.name] === DAY.state.n || JSON.stringify(DAY.state.sail.soft);
  });
  ok(soft === true, `stopped at the right moment, she lies softly at the quay ${soft === true ? '' : soft}`);
});
