/* The hero in the world, the wooden labels, and the tap marker. The figure itself is hero.js. */
'use strict';

let seatLift = 0,
  seatTarget = 0;
function drawHero(x, y) {
  const up = Math.max(0, HERO.s.ground - y),
    k = player.st === 'climb' || PARK.leg === 'slide' ? 0 : clamp(1 - up / 130, 0, 1);
  if (k) {
    ctx.fillStyle = '#20130a';
    ctx.globalAlpha = 0.26 * k;
    ctx.beginPath();
    ctx.ellipse(x, HERO.s.ground + 1, 17 * (0.6 + 0.4 * k), 2.6, 0, 0, 7);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  seatLift += ((HERO.doing === 'sit' ? seatTarget : 0) - seatLift) * 0.16;
  const q = SWING.mine();
  ctx.save();
  if (q) SWING.lean(ctx, q);
  ctx.translate(x, y - seatLift);
  HERO.draw(ctx);
  ctx.restore();
}
/* what the hero needs to know about the world to move believably */
const addDust = (x, y, n, s) => {
  for (let i = 0; i < n; i++) {
    const d = i % 2 ? 1 : -1;
    addParticle({
      x: x + d * 5,
      y: y - 2,
      vx: d * (12 + 30 * Math.random()) * s,
      vy: -10 * Math.random() * s,
      life: 0.42,
      r: 2,
      c: '#f3e3c4',
      loc: player.on === 'ship' ? 1 : 0,
      grow: 3,
      soft: 1,
    });
  }
};
const smooth = k => ((k = clamp(k, 0, 1)), k * k * (3 - 2 * k));
let lastShipSpeed = 0,
  doorRoom = null; // the room whose door he is opening
/* the door follows his hand, and falls shut behind him */
function moveDoors(dt) {
  for (const r of ship.rooms) {
    if (r === doorRoom && HERO.doing === 'door') {
      const t = HERO.s.pt;
      if (!r.open && t > 0.1) SOUND.play('door_open');
      r.open = 0.3 * smooth((t - 0.44) / 0.26) + 0.7 * smooth((t - 0.66) / 0.34);
    } else if (r.open && player.room !== r) {
      r.open = Math.max(0, r.open - dt * 2.6);
      if (!r.open) SOUND.play('door_shut');
    }
  }
}
/* what is under his feet */
const footing = q =>
  q.on === 'land'
    ? 'step_' + ((PARK.aloft() && 'wood') || INDOORS.now()?.step || quayAt(q.x)?.ground || 'stone')
    : q.room
      ? 'step_floor'
      : 'step_wood';
let lastRung = 0;
function updateHero(dt) {
  const a = dt ? (ship.v - lastShipSpeed) / dt : 0;
  lastShipSpeed = ship.v;
  let gaze = null;
  if (player.st === 'walk' && !player.vx) {
    if (player.on === 'land') {
      const f = PEOPLE.near(player.x, 110) || FOLK.find(f => Math.abs(f.x - player.x) < 110);
      if (f) gaze = Math.sign(f.x - player.x);
    }
  }
  moveDoors(dt);
  const lad = player.st === 'climb' && ladderAt(),
    rung = Math.round(player.y / 21.3);
  if (player.st === 'climb' && rung !== lastRung) SOUND.play('rung');
  lastRung = rung;
  HERO.update(dt, player, ship, {
    calm,
    still: FEEL.still,
    shipA: a,
    gaze,
    hold: !!hold,
    item: BAG.inHand(),
    axe: ISLE.axe,
    rod: FISH.st ? { lean: FISH.lean(), bend: FISH.bend(), long: FISH.LONG, pull: FISH.st === 'pull' ? 1 : 0 } : null,
    want: player.st === 'walk' && !HERO.busy() ? player.want || 0 : 0,
    jog: !!player.jog,
    skid: q => addDust(q.x + Math.sign(q.vx) * 12, q.y, 2, 0.7),
    rail:
      lad && !ship.rooms.some(r => r.t === 'ladder' && r.c === lad.c && r.s === lad.s + 1)
        ? 184
        : PARK.aloft()
          ? 106
          : 0,
    ladder: lad ? roomY(lad) : PARK.aloft() ? DECK + 1.25 : 0,
    step: (q, run) => {
      SOUND.play(footing(q), { vol: 0.75 + 0.35 * run });
      if (run > 0.7 && !q.room) addDust(q.x - q.dir * 6, q.y, 1, 0.5);
    },
    land: (q, k) => {
      SOUND.play('land', { vol: k });
      addDust(q.x, q.y, 6, k);
    },
  });
}
/* words over somebody's head: on paper, in as many lines as they need, with a tail that shows whose they are */
let said = null; // how the last one was laid out
function drawSpeech({ x, y, s, who }) {
  const z = ((Math.min(innerWidth, innerHeight) < 500 ? 14 : 16) * (screenW / innerWidth)) / scale / 16,
    most = Math.min(330, (viewW / z) * 0.86);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(z, z);
  ctx.font = '700 15px Bitter, Georgia, serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  if (!said || said.s !== s || said.most !== most) {
    /* lines of about the same length look better than a full one and a rest */
    const wide = ctx.measureText(s).width,
      n = Math.ceil(wide / (most - 24)),
      room = n > 1 ? Math.min(most - 24, (wide / n) * 1.14) : 1e9,
      L = [''];
    for (const w of s.split(' ')) {
      const t = L.at(-1) ? L.at(-1) + ' ' + w : w;
      if (L.at(-1) && ctx.measureText(t).width > room) L.push(w);
      else L[L.length - 1] = t;
    }
    said = { s, most, L, w: Math.max(...L.map(l => ctx.measureText(l).width)) + 24 };
  }
  const { L, w } = said,
    h = L.length * 19 + 11,
    hx = clamp(0, (camera.x - viewW / 2 - x) / z + w / 2 + 6, (camera.x + viewW / 2 - x) / z - w / 2 - 6),
    foot = 15,
    box = (a, b, c, d, r, f) => {
      ctx.fillStyle = f;
      ctx.beginPath();
      ctx.roundRect(a, b, c, d, r);
      ctx.fill();
    },
    tail = (g, f) => {
      const t = clamp(0, hx - w / 2 + 14, hx + w / 2 - 14);
      ctx.fillStyle = f;
      ctx.beginPath();
      ctx.moveTo(t - 7 - g, foot - 4);
      ctx.lineTo(t + 7 + g, foot - 4);
      ctx.lineTo(t, foot + 8 + g * 1.6);
      ctx.closePath();
      ctx.fill();
    };
  box(hx - w / 2 - 2, foot - h - 2, w + 4, h + 4, 10, '#5a3720');
  if (who) tail(2.6, '#5a3720');
  box(hx - w / 2, foot - h, w, h, 8, '#fbeecb');
  if (who) tail(0, '#fbeecb');
  ctx.fillStyle = '#3a2415';
  L.forEach((l, i) => ctx.fillText(l, hx - w / 2 + 12, foot - h + 15.5 + i * 19));
  ctx.restore();
}
/* wooden sign in the world */
function drawLabel(x, y, k, s) {
  const z = ((Math.min(innerWidth, innerHeight) < 500 ? 14 : 16) * (screenW / innerWidth)) / scale / 16;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(z, z);
  ctx.font = '700 15px Bitter, Georgia, serif';
  ctx.textBaseline = 'middle';
  const kw = k ? 24 : 0,
    w = ctx.measureText(s).width + kw + 24;
  const hx = clamp(0, (camera.x - viewW / 2 - x) / z + w / 2 + 6, (camera.x + viewW / 2 - x) / z - w / 2 - 6);
  ctx.translate(hx, 0);
  const box = (a, b, c, d, r, f) => {
    ctx.fillStyle = f;
    ctx.beginPath();
    ctx.roundRect(a, b, c, d, r);
    ctx.fill();
  };
  box(-w / 2 - 2, -17, w + 4, 33, 7, '#5a3720');
  box(-w / 2 + 1, -14, w - 2, 27, 5, '#f8e4b6');
  ctx.fillStyle = '#ecc98c';
  ctx.fillRect(-w / 2 + 3, 9, w - 6, 3);
  if (k) {
    box(-w / 2 + 7, -10, 21, 19, 4, '#2f7f7c');
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.fillText(k, -w / 2 + 17.5, 0);
  }
  ctx.fillStyle = '#3a2415';
  ctx.textAlign = 'left';
  ctx.fillText(s, -w / 2 + 12 + kw, 0);
  ctx.restore();
  const q = (scale * innerWidth) / screenW,
    sx = (x + hx * z - camera.x) * q + innerWidth / 2,
    sy = (y - camera.y) * q + innerHeight / 2;
  return [sx - (w * z * q) / 2 - 8, sy - 30, sx + (w * z * q) / 2 + 8, sy + 28];
}
/* a small arrow marks where a tap is taking the hero */
function drawTapMarker() {
  if (!trip) return;
  const G = trip.goal,
    x = G.land != null ? G.land : G.x + ship.x,
    y = (G.land != null ? DECK : floorY(G.s) + ship.bob) - 6 + (calm ? 0 : Math.sin(time * 7) * 3),
    k = 1.2;
  ctx.beginPath();
  ctx.moveTo(x - 9 * k, y - 13 * k);
  ctx.lineTo(x + 9 * k, y - 13 * k);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#5a3720';
  ctx.stroke();
  ctx.fillStyle = '#ffd84a';
  ctx.fill();
}
