/* The boat sails by itself: pick a place on the sea map, and she goes there, slows down, and lies down at the quay while he cooks or gardens.
   Whoever takes the lever has the helm again (steer in interface.js). Sailing by hand is faster; this is always enough. */
'use strict';

const VOYAGE = (() => {
  const CRUISE = 0.8, // of full speed
    BRAKE = 95, // how fast the boat gains and loses speed (update.js)
    CALM = 0.75; // she brakes earlier than she must
  let to = null, // the port she is bound for
    wish = null; // chosen on land: first he goes back aboard
  /* where she comes to rest if the lever goes to zero now */
  const stopAt = () => ship.x + (ship.v * Math.abs(ship.v)) / (2 * BRAKE);
  const here = q => Math.abs(portX(q) - ship.x) < 30 || ASHORE.plank()?.port === q;
  const stop = () => {
    to = wish = null;
  };
  function go(q) {
    if (here(q)) return;
    if (player.on === 'land') {
      ASHORE.home();
      wish = q;
      return;
    }
    wish = null;
    to = q;
    SOUND.play('horn');
    toast(`Under way to ${q.name.replace('The ', 'the ')}. The boat knows the way.`, 4);
  }
  function arrive() {
    const q = to;
    stop();
    ship.x = portX(q);
    ship.v = ship.thr = 0;
    return q.name;
  }
  function update() {
    if (wish) {
      if (player.on === 'ship' && !fadeAction) go(wish);
      else if (!trip && !fadeAction) wish = null; // he turned away on the quay
    }
    if (!to || arranging || decorZone) return;
    const d = portX(to) - ship.x,
      far = Math.abs(d);
    if (far < 1.5) {
      toast(`${arrive()}. The gangplank is out.`, 4);
      SOUND.play('arrive');
      saveGame();
      return;
    }
    ship.thr = Math.sign(d) * Math.min(CRUISE, Math.max(14, Math.sqrt(2 * BRAKE * CALM * far)) / 330);
  }
  /* sailing by hand: would she lie at a quay if he stopped now? */
  const wouldLand = () => Math.abs(ship.v) > 20 && !!ASHORE.reaches(stopAt() + ship.v * 0.25); // a finger needs a quarter of a second
  /* a lantern buoy on the water shows where her bow will be. Its lamp burns when that is at a quay */
  let lit = 0;
  const SIZE = 0.92;
  const floatX = () => (to || !atHelm() || Math.abs(ship.v) < 20 ? null : stopAt() + (ship.v > 0 ? bowX() : tail()));
  const box = V => {
    const x = floatX();
    return x == null || x < V.L - 60 || x > V.L + V.w + 60
      ? null
      : { x0: x - 52, y0: KEEL - 92, x1: x + 52, y1: KEEL + 24, dx: 0, dy: 0 };
  };
  function draw(c, L, R, t) {
    const x = floatX();
    if (x == null || x < L - 60 || x > R + 60) return;
    if (!DAY.state.seen.buoy) {
      DAY.state.seen.buoy = 1;
      toast('When the lamp on the buoy burns, touch the anchor to land.', 6);
    }
    lit += ((wouldLand() ? 1 : 0) - lit) * 0.14;
    const y = KEEL + 12,
      wave = calm ? 0 : Math.sin(t * 1.9),
      ring = (rx, ry, a) => {
        c.globalAlpha = a;
        c.beginPath();
        c.ellipse(x, y, rx, ry, 0, 0, 7);
        c.fill();
      };
    c.fillStyle = '#123f5c'; // the water around it: shade below, a ring of foam before it
    ring(22, 5, 0.3);
    c.globalAlpha = 1;
    /* it leans over its own foot, so the water holds it */
    c.save();
    c.translate(x, y + wave * 1.4);
    c.rotate(calm ? 0 : Math.sin(t * 1.3) * 0.07);
    WILD.pic(c, lit > 0.5 ? 'buoy_lit' : 'buoy', 0, -28 * SIZE, SIZE);
    c.restore();
    c.fillStyle = '#e8f7fb';
    for (const [dx, w, a] of [
      [-10, 9, 0.75],
      [9, 10, 0.75],
      [0, 15, 0.5],
    ]) {
      // prettier-ignore
      c.globalAlpha = a;
      c.beginPath();
      c.ellipse(x + dx + wave * 1.5, y + 1.5 + Math.abs(dx) * -0.08, w, 1.5, 0, 0, 7);
      c.fill();
    }
    c.globalAlpha = 1;
    if (lit > 0.02) {
      const r = 34 + (calm ? 0 : Math.sin(t * 5) * 1.5);
      c.globalAlpha = lit;
      c.drawImage(lampHalo, x - r, y - 43 * SIZE - r, 2 * r, 2 * r);
      c.globalAlpha = 1;
    }
  }
  return {
    go,
    stop,
    update,
    here,
    stopAt,
    wouldLand,
    draw,
    box,
    arrive,
    get to() {
      return to;
    },
  };
})();
