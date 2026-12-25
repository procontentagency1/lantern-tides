/* The loop, the start, and the handle for tests (window.game). */
'use strict';

/* what a piece costs today: a friend of Tobi pays a fifth less */
const furniturePrice = (who, k) =>
  Math.round(
    FURNITURE.today(who, DAY.state.n).find(q => q[0] === k)[1] * (who === 'tobi' && FRIENDS.at(who, 3) ? 0.8 : 1),
  );

let lastFrame = 0,
  hudTime = 0,
  saveTime = 0,
  paceTime = 0,
  unpainted = 0; // tests paint every fourth picture only (window.paintEvery): the world moves as always, and nobody is looking
/* The browser may take the graphics card away from a page: memory was short, a driver began anew. Mostly it gives it back within a second, and the brush
   sets itself up again. When it does not, the page is opened again with the voyage saved, at most once in five minutes, instead of staying dark */
let goneSince = 0;
function cardGone(now) {
  if (!GLASS?.lost()) return !!(goneSince = 0);
  goneSince ||= now;
  if (now - goneSince > 4000 && Date.now() - (+sessionStorage.again || 0) > 3e5) {
    sessionStorage.again = Date.now();
    saveGame();
    location.reload();
  }
  return true;
}
function frame(now) {
  requestAnimationFrame(frame); // asked for first: one bad frame may never stop the game
  if (thrift === 1 && now - lastFrame < 30) return; // 30 a second: the owner's wish, in Settings
  const dt = clamp((now - lastFrame) / 1000 || 0, 0, 0.04);
  const gap = now - lastFrame,
    began = performance.now();
  lastFrame = now;
  if (ARRIVALS.wait() || cardGone(now)) return;
  if ($('modal').hidden) {
    checkHold();
    update(dt);
    updateHero(dt);
    PIP.update(dt);
    CAT.update(dt);
    BIRD.update(dt);
    HEN.update(dt);
    FEEL.update(dt);
    FRIENDS.update(dt);
    BAG.update(dt);
    AIR.update(dt);
    TIDE.update(dt);
    WILD.update(dt);
    keepSandRules();
  } else {
    clearPressed();
    fingers.clear();
    hold = null;
  }
  moveCamera(dt);
  if (!window.paintEvery || ++unpainted >= window.paintEvery) {
    unpainted = 0;
    draw();
  }
  const at = player.x + (player.on === 'ship' ? ship.x : 0);
  SOUND.mood({
    dt,
    inside: !!(player.room || INDOORS.now()),
    speed: Math.abs(ship.v) / 330,
    night: nightNow(),
    shore: clamp(1.4 - Math.min(...PORTS.map(q => Math.max(q.quay[0] - at, at - q.quay[1], 0))) / 1200, 0, 1),
  });
  if ((hudTime += dt) > 0.15) {
    foldSlips($('modal').hidden ? hudTime : 0);
    hudTime = 0;
    updateHud();
  }
  if ((saveTime += dt) > 5) {
    saveTime = 0;
    if (!arranging) saveGame();
  }
  timeFrame(gap, performance.now() - began);
  if ((paceTime += dt) > 0.5) {
    paceTime = 0;
    showPace();
  }
}
addEventListener('pagehide', saveGame);
Promise.all(FIRST.map(loadPicture))
  .then(() => {
    /* what the card will paint with is handed over now, behind the loading screen */
    if (GLASS) for (const n of FIRST) GLASS.load(images[n]);
    HERO.setArt(images.hero);
    DECOR.init({
      sail: SAIL,
      player,
      ship,
      world,
      images,
      ROOMS,
      HERO,
      DECK,
      FLOOR,
      CELL,
      roomX,
      roomY,
      sternX,
      bowX,
      USE,
      toast,
      sound: SOUND.play,
      hit: FEEL.hit,
      sway: FEEL.sway,
      usePot: PIP.usePot,
      dress: OPENING.clothes,
      finds: () => DAY.journal('finds'),
      ribbon: CONTEST.ribbon,
      oven: OVEN,
      grown: () => OVEN.grown(),
      night: nightNow,
      perform,
      state: () => DAY.state,
      give: (k, n = 1) => (k === 'coins' ? (DAY.state.coins += n) : DAY.give(k, n)),
      take: DAY.take,
      has: DAY.has,
      gain: DAY.gain,
      panel: DAY.panel,
      room: BAG.room,
      shelf: DAY.shelf,
      about: DAY.about,
      tabs: DAY.tabs,
      tab: DAY.tab,
      btn: DAY.btn,
      parts: DAY.parts,
      all: DAY.all,
      open: DAY.open,
      journal: DAY.journal,
      beds: DAY.drawBeds,
      pic: DAY.pic,
      close: closeModal,
      save: saveGame,
      redraw: () => (shipDirty = true),
      broken: () => DAY.state.kitchen < 3,
      goods: all => Object.keys(DAY.state.inv).filter(k => all || !DAY.ITEMS[k].seed),
      dish: k => (DAY.ITEMS[k].dish ? DAY.ITEMS[k].eat : 0),
      feed: n => {
        const S = DAY.state;
        if (S.energy >= DAY.ENERGY) return false;
        S.energy = Math.min(DAY.ENERGY, S.energy + n);
        return true;
      },
      tail: () => (RAFT.whole() ? tail() : sternX - 2),
      lanes: () => [
        ...RAFT.lanes(),
        [helmX(), 36, 'helm'],
        [DAY.MAIL, 30, 'mailbox'],
        [DAY.CRATE, 30, 'shipping crate'],
        ...ship.rooms
          .filter(r => !r.s && (ROOMS[r.t].door || r.t === 'ladder'))
          .map(r => (r.t === 'ladder' ? [roomX(r) + 27, 30, 'ladder'] : [roomX(r) + ROOMS[r.t].door, 28, 'door'])),
      ],
      sit: (x, y0, seat, dir) => {
        player.x = x;
        player.dir = dir;
        player.vx = 0;
        HERO.s.seat = seat;
        seatTarget = player.y - y0;
        sitTime = 0;
        HERO.act('sit');
      },
      wait: () => {
        if (world.hour >= 25) return toast('It is far too late to wait up.');
        fadeAction = () => {
          world.hour += 1;
          toast('An hour goes by.');
          saveGame();
        };
      },
      lookout: () => {
        const c = ship.x + 700,
          L = DAY.drift
            .filter(o => !o.st && Math.abs(o.x - c) > 200)
            .sort((a, b) => Math.abs(a.x - c) - Math.abs(b.x - c));
        const seen = {};
        for (const o of L) if (!seen[o.k]) seen[o.k] = o;
        return (
          'Out there: ' +
          Object.values(seen)
            .slice(0, 3)
            .map(o => `${DAY.ITEMS[o.k].n.toLowerCase()} to the ${o.x < c ? 'left' : 'right'}`)
            .join(', ') +
          '.'
        );
      },
    });
    DAY.init({
      glint: TIDE.glint,
      player,
      ship,
      world,
      images,
      HERO,
      DECK,
      calm,
      roomX,
      roomY,
      toast,
      openPanel,
      closeModal,
      map: port => {
        mapPick = port;
        openMap();
      },
      travel,
      save: saveGame,
      sound: SOUND.play,
      hit: FEEL.hit,
      wobble: FEEL.wobble,
      sway: FEEL.sway,
      fly: FEEL.fly,
      stillness: () => FEEL.still,
      pip: PIP,
      CAT,
      BIRD,
      puff,
      redraw: () => (shipDirty = true),
      fading: () => !!fadeAction,
      still: () => SANDBOX && sandRules.clock,
      line: id => TALK.line(PEOPLE.who(id)),
      bag: BAG,
      hello: FRIENDS.hello,
      story: STORY,
      raft: RAFT,
      hen: HEN,
      cat: CAT,
      bird: BIRD,
      contest: CONTEST,
      beacon: BEACON,
      oven: OVEN,
      company: COMPANY,
      opening: OPENING,
      errand: ERRAND,
      sail: SAIL,
      dayLength: () => dayLength,
      fishing: () => FISH.goal(),
      board: BOARD,
      bottle: SURPRISE.open,
      fond: FRIENDS.at,
      feasted: FRIENDS.feasted,
      nightfall: FRIENDS.dawn,
      people: FRIENDS.page,
      furniturePrice,
      /* the furniture a seller has today, and what happens to a piece once it is paid */
      furniture: (who, S) =>
        DAY.shelf(
          who,
          FURNITURE.today(who, S.n).map(([k]) => ({
            k,
            n: DECOR.stock(k),
            name: DECOR.THINGS[k].n,
            art: DECOR.thumb(k, 38),
            dim: S.coins < furniturePrice(who, k),
          })),
          k =>
            DAY.about(
              k,
              `${DECOR.hint(k)}. Other pieces tomorrow`,
              DAY.btn('home ' + k, `Buy · ${furniturePrice(who, k)}`, S.coins < furniturePrice(who, k), true),
              '',
              DECOR.THINGS[k].n,
              DECOR.thumb(k, 64),
            ),
        ),
      toHome: k => {
        DECOR.add(k);
        toast(`${DECOR.THINGS[k].n}: it waits aboard. Place it with Decorate, in the menu.`, 4.5);
      },
      where: id => PEOPLE.where(id),
      fade: f => {
        fadeAction = f;
      },
      dustRow: (x, y, w) => {
        for (let i = 0; i < 40; i++)
          addParticle({
            x: x + Math.random() * w,
            y: y - Math.random() * 40,
            vx: Math.random() * 40 - 20,
            vy: -20 * Math.random(),
            life: 0.5 + Math.random() * 0.7,
            r: 4,
            c: '#efe0ba',
            loc: 1,
            grow: 5,
            soft: 1,
          });
      },
      splash: (x, y) => {
        for (let i = 0; i < 12; i++)
          addParticle({
            x: x + Math.random() * 24 - 12,
            y,
            vx: Math.random() * 80 - 40,
            vy: -50 - 70 * Math.random(),
            g: 260,
            life: 0.6,
            r: 3,
            c: '#e9fbff',
          });
      },
      landfall: () => VOYAGE.to && VOYAGE.arrive(),
      bed: () => {
        const r = ship.rooms.find(r => r.t === 'bedroom');
        stopTrip();
        HERO.cancel();
        player.back = false;
        player.on = 'ship';
        player.st = 'walk';
        player.vx = player.vy = 0;
        ship.thr = 0;
        ship.v = 0;
        if (r) {
          player.room = r;
          r.a = 0;
          const o = DECOR.bed(r);
          player.x = DECOR.zone(r).x0 + (o ? o.x + 60 : 240);
          landOn(roomY(r));
        } else {
          player.room = null;
          player.x = 1077 + extW();
          landOn(DECK);
        }
      },
    });
    loadGame();
    moveCamera(0, true);
    updateHud();
    INSTALL.start();
    $('load').classList.add('off');
    ARRIVALS.start();
    started = true;
    canvas.focus();
    toast(
      touch
        ? 'Tap where you want to go. Tap a door to enter a room.'
        : 'Click where you want to go, or walk with A and D.',
      5,
    );
    DAY.begin();
    if (sandboxIsNew) openSandbox();
    requestAnimationFrame(t => {
      lastFrame = t;
      frame(t);
    });
  })
  .catch(n => {
    $('load').innerHTML = '<p></p>';
    $('load').firstChild.textContent = `Picture "${n}" did not load. Reload the page.`;
  });

/* small handle for tests and tinkering in the console */
window.game = {
  ship,
  player,
  camera,
  world,
  DAY,
  DECOR,
  PIP,
  CAT,
  FEEL,
  AIR,
  TIDE,
  WILD,
  SOUND,
  PEOPLE,
  INDOORS,
  ROOMS,
  toShip,
  hookDrift,
  checkLayout,
  findRoute,
  setArrange,
  setDecorate,
  steer,
  saveGame,
  get arranging() {
    return arranging;
  },
  get decorZone() {
    return decorZone;
  },
  get trip() {
    return trip;
  },
};
