/* Going ashore: the gangplank between the boat and a quay, and the way back. On land the boat is out of the picture and the place fills the screen.
   player.on says where he is: 'ship' (x on the boat) or 'land' (x in the world). */
'use strict';

const ASHORE = (() => {
  const LONG = 100, // how far the plank reaches beyond the boat
    REACH = 60, // how near the quay the end of the boat must be; kept as it was, so that no boat at rest moves
    WHEEL = 49, // how far right of the helm its picture goes: a finger there takes the helm, never the plank
    SEEN = 'plank'; // in DAY.state.seen: he has used one, so it need not shine any more
  let asked = 0; // shakes when someone taps the town from the deck
  const onLand = () => player.on === 'land',
    onGlass = n => (n * screenW) / innerWidth / scale, // so many pixels of the screen, in the world's units
    seen = () => !!DAY.state.seen[SEEN];
  /* the end of the boat that lies at a quay: { side, x: where the plank begins, port, land: where it ends in the world }. The bow first, there the helm is */
  const plank = () => (docked() ? reaches(ship.x) : null);
  function reaches(at) {
    for (const [side, x] of [
      [1, bowX()],
      [-1, tail()],
    ]) {
      const port = quayAt(at + x + side * (REACH - 10)),
        [a, b] = port ? ISLE.moorings(port) : [];
      if (port && at + x + side * (REACH - 10) < b)
        return { side, x, port, land: clamp(at + x + side * LONG, a + 60, b - 60) };
    }
    return null;
  }
  /* stopped a little short of a quay, or with the whole boat before a short one, so that neither end reaches it: she drifts on until one does */
  function moor(dt) {
    if (!docked() || onLand() || plank()) return;
    const q = PORTS.find(q => q.quay[0] - 240 < ship.x + bowX() && q.quay[1] + 240 > ship.x + tail());
    if (!q) return;
    const [a, b] = ISLE.moorings(q),
      bow = b - 80 - bowX() - REACH, // farthest right with the bow still at the quay
      stern = a + 80 - tail() + REACH,
      d = Math.abs(bow - ship.x) < Math.abs(stern - ship.x) ? bow - ship.x : stern - ship.x;
    ship.x += Math.sign(d) * Math.min(Math.abs(d), 55 * dt);
  }
  /* the dark between the two is short: under half a second */
  const through = f => {
    fadeFast = true;
    fadeAction = () => {
      f();
      player.vx = player.vy = 0;
      landOn(DECK);
      COMPANY.come();
      epoch++;
      moveCamera(0, true);
      saveGame();
    };
  };
  let zoomWas = 1;
  function goAshore() {
    const p = plank();
    if (!p || fadeAction || onLand()) return;
    const next = trip?.goal.land != null ? trip : null;
    SOUND.play('step_wood');
    through(() => {
      DAY.state.seen[SEEN] = 1;
      zoomWas = userZoom;
      userZoom = 1;
      const [a, b] = p.port.quay,
        dir = p.land < (a + b) / 2 ? 1 : -1;
      Object.assign(player, { on: 'land', st: 'walk', x: p.land, dir });
      if (next) Object.assign((trip = next), { steps: null, t: 0 });
      else travel({ land: p.land + dir * 34 });
    });
  }
  function goAboard() {
    const p = plank();
    if (!p || fadeAction || !onLand()) return;
    const next = trip && trip.goal.land == null ? trip : null;
    through(() => {
      userZoom = zoomWas;
      Object.assign(player, { on: 'ship', st: 'walk', x: p.x + p.side * 24, dir: -p.side });
      if (next) Object.assign((trip = next), { steps: null, t: 0 });
      else travel({ x: p.x - p.side * 26, s: 0, y: DECK });
    });
  }
  /* walk to the plank and over it */
  const leave = () => {
    const p = plank();
    if (p) travel({ x: p.x + p.side * 34, s: 0, y: DECK, f: goAshore });
  };
  /* the sign with the boat: from far away he need not run the whole quay */
  function home() {
    const p = plank();
    if (!p || !onLand()) return;
    if (Math.abs(p.land - player.x) > 420) return (stopTrip(), goAboard());
    travel({ land: p.land, f: goAboard });
  }
  /* what the action key does at the plank */
  function option() {
    const p = plank();
    if (!p) return null;
    if (onLand())
      return Math.abs(player.x - p.land) < 24
        ? { x: player.x, y: player.y, s: 'Back aboard', far: Math.abs(player.x - p.land), f: goAboard }
        : null;
    return !player.room && Math.abs(player.y - deckAt(player.x)) < 3 && (player.x - p.x) * p.side > -12
      ? { x: player.x, y: player.y, s: 'Go ashore', f: leave }
      : null;
  }
  /* is the plank under this finger? x on the boat, wx in the world */
  function hit(x, wx, y, slack) {
    const p = plank();
    if (!p) return false;
    if (onLand()) return Math.abs(wx - p.land) < 30 + slack && y > DECK - 50 && y < SHORE + 40;
    const d = (x - p.x) * p.side,
      /* at the bow it begins past the wheel; and it is never narrower than a thumb, growing toward the town */
      from = p.side > 0 ? helmX() + WHEEL - p.x : -4 - slack,
      to = Math.max(LONG + 14 + slack, from + onGlass(48));
    return d > from && d < to && y > DECK - 90 && y < DECK + 70;
  }
  /* a finger on the town while he stands on deck */
  function hint() {
    const p = plank();
    if (!p) return toast(docked() ? 'Too far from the quay.' : 'Stop the boat first to go ashore.');
    asked = 1;
    toast('Take the gangplank to go ashore.');
  }
  function update(dt) {
    moor(dt);
    asked = Math.max(0, asked - dt * 1.6);
  }

  /* ---------- how it looks ---------- */
  const at = n => BOAT_ART.at[n];
  function box() {
    const p = !onLand() && plank(),
      [x0, y0, x1, y1] = at('gangplank');
    return p && [p.side > 0 ? p.x + x0 : p.x - x1, DECK + y0 - 10, p.side > 0 ? p.x + x1 : p.x - x0, DECK + y1 + 20];
  }
  function draw(c) {
    const p = plank(),
      [x0, y0] = at('gangplank');
    if (!p) return;
    c.save();
    c.translate(p.x, DECK);
    c.scale(p.side, 1);
    const low = deckAt(p.x) - DECK; // from a wreck that lies low it climbs to the quay
    if (low) {
      c.translate(LONG, 0);
      c.rotate(-Math.atan(low / LONG));
      c.translate(-LONG, 0);
    }
    c.rotate(Math.sin(asked * 24) * asked * 0.05);
    c.drawImage(images.gangplank, x0, y0, images.gangplank.width / BOAT_ART.k, images.gangplank.height / BOAT_ART.k);
    c.restore();
    if (!seen()) DAY.glint(c, p.x + p.side * 62, DECK - 16, time);
  }
  /* until he has gone ashore once, and whenever someone taps the town from the deck, the plank says what it is for. On the first morning it keeps quiet */
  function sign() {
    const p = !onLand() && !player.room && (asked > 0 || (!seen() && DAY.state.seen.harvest)) && plank();
    return p && [ship.x + p.x + p.side * 64, DECK - 78, '', 'Go ashore'];
  }
  function landingBox() {
    const p = onLand() && plank(),
      [x0, y0, x1, y1] = at('landing');
    return p && [p.land + x0, DECK + y0, p.land + x1, DECK + y1];
  }
  function drawLanding(c) {
    const p = plank(),
      [x0, y0] = at('landing');
    if (p) c.drawImage(images.landing, p.land + x0, DECK + y0, images.landing.width / BOAT_ART.k, images.landing.height / BOAT_ART.k); // prettier-ignore
  }
  return { LONG, WHEEL, through, plank, reaches, leave, home, goAshore, goAboard, option, hit, hint, update, box, draw, sign, landingBox, drawLanding, busy: () => asked > 0 || !seen() }; // prettier-ignore
})();
