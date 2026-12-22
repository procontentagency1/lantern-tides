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
  /* a float on the water shows where her bow will be */
  const floatX = () => (to || !atHelm() || Math.abs(ship.v) < 20 ? null : stopAt() + (ship.v > 0 ? bowX() : sternX));
  const box = V => {
    const x = floatX();
    return x == null || x < V.L - 30 || x > V.L + V.w + 30
      ? null
      : { x0: x - 26, y0: KEEL - 64, x1: x + 34, y1: KEEL + 24, dx: 0, dy: 0 };
  };
  function draw(c, L, R, t) {
    const x = floatX(),
      y = KEEL + 6 + (calm ? 0 : Math.sin(t * 2) * 2);
    if (x == null || x < L - 30 || x > R + 30) return;
    const gold = wouldLand();
    c.save();
    c.translate(x, y);
    c.lineWidth = 2.5;
    c.strokeStyle = '#3a2415';
    c.lineJoin = 'round';
    c.beginPath(); // a pole with a pennant
    c.moveTo(0, -8);
    c.lineTo(0, -44);
    c.stroke();
    c.fillStyle = gold ? '#ffd76a' : '#fff4d3';
    c.beginPath();
    c.moveTo(1, -44);
    c.lineTo(20, -37);
    c.lineTo(1, -30);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = '#d2503c'; // the float
    c.beginPath();
    c.ellipse(0, -4, 11, 9, 0, 0, 7);
    c.fill();
    c.stroke();
    c.fillStyle = '#fff4d3';
    c.fillRect(-10, -6, 20, 4);
    c.restore();
    if (gold) DAY.glint(c, x + 6, y - 50, t);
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
