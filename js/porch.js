/* The two boxes at the stern, to look at: the mailbox with its flag and its little door, and the market chest that shows what is in it (pictures: "CHEST"
   and "MAIL" in art/kit/boat.py). Here is only what is seen. Whoever knows about letters says so:
     STORY.mail()              true while something waits: the flag swings up, once past the top and back, and then flies. false: it falls and hangs
     PORCH.open = true         the little door of the mailbox falls open; false shuts it
   The chest looks after itself: DAY.state.crate lies in it, its lid stands open while there is something inside, and it opens for whoever comes near. */
'use strict';

const PORCH = (() => {
  const MAIL = 356, // the middle of the mailbox, ship-local
    CHEST = 424, // the middle of the chest
    RIM = 546, // its upper edge
    HINGE = RIM - 9, // where the lid turns
    LID = 36, // how high it stands when open
    DOOR = 542, // the hinge of its little door
    PIVOT = [MAIL - 19.5, 531], // where the arm of the flag is screwed to the box
    CLOTH = 17, // how much of the picture of the flag, from its left, is cloth
    NEAR = 58; // so close, and the lid opens
  const flag = { a: 0, v: 0 }, // 0 hangs, 1 stands; v: its speed
    lid = { a: 0, v: 0 },
    door = { a: 0 };
  let said = null, // what PORCH.letters was told, before STORY.mail() there is, and in tests; null: ask the story
    open = false,
    goods = [], // [icon, x, y, size, turn, when it came], from back to front
    was = null, // what lay in the chest when it was last looked at
    rest = ''; // the still picture the mirror in the water has
  const waits = () => said ?? !!STORY.mail?.(),
    has = () => goods.length > 0,
    near = () => player.on === 'ship' && !player.room && Math.abs(player.y - DECK) < 60 && Math.abs(player.x - CHEST) < NEAR; // prettier-ignore

  /* ---------- what lies in the chest ---------- */
  /* one thing looks like one, a few like a few, and many fill it: two rows, eight pieces at most, every kind in turn */
  function pieces(crate) {
    const left = Object.entries(crate).filter(([k, n]) => n > 0 && DAY.ICONS.includes(k)),
      L = [];
    for (let i = 0; L.length < 8 && left.some(([, n]) => n > i); i++)
      for (const [k, n] of left) if (n > i && L.length < 8) L.push(k);
    return L;
  }
  const FRONT = [[0], [-12, 12], [-21, 0, 21], [-23, -8, 8, 23]],
    BACK = [-26, 26, -14, 14]; // the coin in the middle stays free
  function fill(crate, fresh) {
    const L = pieces(crate),
      row = L.length && FRONT[Math.min(4, L.length) - 1],
      old = goods.map(q => q[0]);
    goods = L.map((k, i) => {
      const at = old.indexOf(k),
        x = i < 4 ? row[i] : BACK[i - 4],
        y = i < 4 ? RIM - 8 : RIM - 15;
      if (at >= 0) old.splice(at, 1);
      return [k, CHEST + x, y, i < 4 ? 24 : 22, ((i * 5) % 7) * 0.07 - 0.21, fresh && at < 0 ? time + i * 0.07 : -9];
    });
    goods = [...goods.slice(4), ...goods.slice(0, 4)];
  }

  /* ---------- movement ---------- */
  /* pulled to where it belongs like something with weight: k how hard, d how soon it comes to rest */
  function pull(q, to, k, d, dt) {
    if (calm) return ((q.a = to), (q.v = 0));
    for (let t = Math.min(dt, 0.1); t > 0; t -= 1 / 120) {
      const h = Math.min(t, 1 / 120);
      q.v += ((to - q.a) * k - q.v * d) * h;
      q.a += q.v * h;
    }
    if (q.a < 0) ((q.a = 0), (q.v *= -0.25)); // wood on wood: it bounces a little
    if (Math.abs(to - q.a) < 0.002 && Math.abs(q.v) < 0.02) ((q.a = to), (q.v = 0));
  }
  const still = (q, to) => q.a === to && !q.v,
    lidTo = () => (has() || near() ? 1 : 0),
    moving = () =>
      !still(flag, +waits()) || !still(lid, lidTo()) || door.a !== +open || goods.some(q => time - q[5] < 0.5);
  function update(dt) {
    const now = JSON.stringify(DAY.state.crate);
    if (now !== was && $('modal').hidden) {
      fill(DAY.state.crate, was !== null && !calm);
      was = now;
    }
    pull(flag, +waits(), 48, waits() ? 4.6 : 9, dt);
    pull(lid, lidTo(), 130, 15, dt);
    door.a = calm ? +open : clamp(door.a + (open ? dt : -dt) * 4.5, 0, 1);
    const q = waits() + goods.map(q => q[0]).join();
    if (q !== rest) {
      rest = q;
      shipDirty = true; // its mirror
    }
  }

  /* ---------- pictures ---------- */
  function drawFlag(c, a, wind) {
    const [x0, y0, x1, y1] = BOAT_ART.at.mail_flag,
      im = images.mail_flag,
      K = BOAT_ART.k,
      w = x1 - x0,
      h = y1 - y0;
    c.save();
    c.translate(...PIVOT);
    c.rotate(-(1 - a) * Math.PI);
    /* the cloth in upright strips: the further from the arm, the more it follows the wind */
    const N = wind ? 9 : 1,
      s = CLOTH / N;
    for (let i = 0; i < N; i++) {
      const far = 1 - (i + 0.5) / N,
        y = wind ? Math.sin(time * 6 + far * 4.2) * 2.1 * far * wind : 0;
      c.drawImage(im, i * s * K, 0, s * K, h * K, x0 + i * s, y0 + y, s + (N > 1 ? 0.12 : 0), h);
    }
    c.drawImage(im, CLOTH * K, 0, (w - CLOTH) * K, h * K, x0 + CLOTH, y0, w - CLOTH, h);
    c.restore();
  }
  function drawMail(c, a, o, wind) {
    drawFlag(c, a, wind);
    drawPart(c, 'mail');
    if (o < 0.02) return drawPart(c, 'mail_door');
    if (waits()) drawPart(c, 'mail_letter');
    /* it falls toward us on its lower edge: first shorter, then hanging down with its back to us */
    const [x0, y0, x1, y1] = BOAT_ART.at.mail_door,
      foot = DOOR,
      k = Math.cos(smooth(o) * 2.2);
    c.save();
    c.translate(MAIL, foot);
    c.scale(1 + 0.1 * Math.sin(smooth(o) * 2.2), k);
    c.drawImage(images.mail_door, x0 - MAIL, y0 - foot, x1 - x0, y1 - y0);
    c.restore();
  }
  function drawChest(c, a) {
    const up = Math.min(1.06, a),
      turn = up * (Math.PI / 2),
      s = Math.sin(turn),
      k = Math.max(0, Math.cos(turn)),
      face = Math.max(0, 1 - 1.7 * s); // its outside turns away first, or one would see two coins
    if (up > 0.02) {
      /* the inside of the lid, as much of it as one sees */
      const [x0, y0, x1, y1] = BOAT_ART.at.salebox_lid,
        foot = RIM - 3;
      c.save();
      c.translate(CHEST, foot);
      c.scale(1 + 0.05 * k, s);
      c.drawImage(images.salebox_lid, x0 - CHEST, y0 - foot, x1 - x0, y1 - y0);
      c.restore();
      drawPart(c, 'salebox_in');
      for (const [n, x, y, z, turned, came] of goods) {
        const t = clamp((time - came) / 0.42, 0, 1),
          fall = (1 - t) * (1 - t) * 26 - Math.sin(t * Math.PI) * 5 * t; // it drops in, and settles
        if (time < came) continue;
        c.save();
        c.translate(x, y - fall);
        c.rotate(turned);
        c.globalAlpha = Math.min(1, t * 5);
        c.drawImage(images.items, DAY.ICONS.indexOf(n) * 96, 0, 96, 96, -z / 2, -z / 2, z, z);
        c.restore();
      }
    }
    drawPart(c, 'salebox');
    if (face > 0.03) {
      /* its outside, on the edge that comes up toward us */
      const [x0, y0, x1, y1] = BOAT_ART.at.salebox_shut,
        foot = RIM + (HINGE - RIM) * (1 - k) - LID * s;
      c.save();
      c.translate(CHEST, foot);
      c.scale(1, face);
      c.drawImage(images.salebox_shut, x0 - CHEST, y0 - RIM, x1 - x0, y1 - y0);
      c.restore();
    }
  }
  function draw(c) {
    drawMail(c, flag.a, door.a, calm || !effects ? 0 : clamp(flag.a, 0, 1));
    drawChest(c, lid.a);
  }
  /* as they stand when nobody comes near: for the mirror in the water */
  function drawStill(c) {
    drawMail(c, +waits(), 0, 0);
    drawChest(c, +has());
  }
  return {
    MAIL,
    CHEST,
    get letters() {
      return waits();
    },
    set letters(v) {
      said = v;
    },
    get open() {
      return open;
    },
    set open(v) {
      open = !!v;
    },
    get lid() {
      return lid.a;
    },
    get flag() {
      return flag.a;
    },
    goods: () => goods.map(q => q[0]),
    box: () => [290, 470, 476, 600],
    moving,
    flies: () => waits() && !calm && effects > 0,
    update,
    draw,
    drawStill,
  };
})();
