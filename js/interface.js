/* Everything outside the canvas: signs, panels, the lever, the help text. */
'use strict';

let toastTime = 0;
function toast(s, sec = 3.2) {
  $('toast').textContent = PIP.named(s);
  $('toast').classList.add('on');
  toastTime = sec;
}

document.documentElement.style.setProperty('--icons', DAY.ICONS.length);

/* ---------- panels ---------- */
/* no label: a round X in the corner that is always in sight. A label: one plank at the foot, for a page that wants an answer */
function openModal(html, close) {
  closeMenu();
  if ($('modal').hidden) SOUND.play('page');
  const c = $('mClose');
  c.hidden = false;
  c.className = close ? 'plank go' : 'disc';
  c.innerHTML = close || '<i class="sg cross"></i>';
  c.setAttribute('aria-label', close || 'Close');
  $('mBody').onclick = null;
  $('mBody').innerHTML = html;
  $('modal').hidden = false;
  $('mBody').scrollTop = 0;
  $('modal').firstElementChild.focus({ preventScroll: true });
  for (const k in held) held[k] = false;
}
function openPanel(html, f, close) {
  const m = $('mBody'),
    title = () => m.querySelector('h2')?.textContent.slice(0, 6),
    keep = !$('modal').hidden && title(),
    y = m.scrollTop,
    y2 = m.querySelector('.slots, .envs')?.scrollTop;
  openModal(html, close);
  if (keep && keep === title()) {
    // the same page drawn again: stay where the reader was
    m.scrollTop = y;
    if (y2) m.querySelector('.slots, .envs').scrollTop = y2;
    m.parentElement.style.animation = 'none';
  } else m.parentElement.style.animation = '';
  const row = m.querySelector('.tabs'),
    on = row?.querySelector('.on');
  if (on) row.scrollLeft = on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2; // more pages than fit: the open one stays in sight
  PEOPLE.portraits(m);
  HEN.portraits(m);
  CAT.portraits(m);
  BIRD.portraits(m);
  ERRAND.portraits(m);
  for (const q of m.querySelectorAll('canvas[data-pip]')) PIP.portrait(q);
  m.onclick = e => {
    const b = e.target.closest('button[data-a]');
    if (b && f) f(b.dataset.a);
  };
}
function closeModal() {
  $('modal').hidden = true;
  updateHud();
  canvas.focus();
}
$('mClose').onclick = closeModal;
$('modal').addEventListener('pointerdown', e => {
  if (e.target === $('modal') && $('mClose').className === 'disc') e.target.dataset.out = 1; // began outside the page
});
$('modal').addEventListener('click', e => {
  if (e.target === $('modal') && e.target.dataset.out) closeModal();
  delete $('modal').dataset.out;
});
const HELP_TEXT = touch
  ? `<h2>How to play</h2><dl>
<dt>Tap</dt><dd>Go there, or use it. Tap a door to enter a room.</dd>
<dt>Hold</dt><dd>Follow your finger. Farther away is faster. Point up at a ladder to climb.</dd>
<dt>Swipe up</dt><dd>Jump. Again in the air: jump higher.</dd>
<dt>Pinch</dt><dd>Zoom.</dd>
<dt>Bag</dt><dd>One tap shows your belt: pick what he holds in his hand. A second tap opens the whole bag.</dd>
<dt>Fish</dt><dd>Grandpa’s old rod leans beside the crate, at the stern. Then stand on the lower deck, the raft, or a quay, and tap the water.</dd>
<dt>Helm</dt><dd>Slide the lever left or right. The anchor stops the boat, the boots let go of the helm. She comes to rest where the lantern buoy floats. When its lamp burns, stop, and you are at the quay.</dd>
<dt>Watch</dt><dd>The sun shows the time. Your energy and coins stand beside it. Tap it for the hour and the day.</dd></dl>`
  : `<h2>How to play</h2><dl>
<dt>Click</dt><dd>Go there, or use it. Click a door to enter a room.</dd>
<dt>A / D</dt><dd>Walk, or move the lever at the helm. Hold Shift to jog.</dd>
<dt>W / S</dt><dd>Climb. W at a door enters, S at the helm stops the boat. She comes to rest where the lantern buoy floats. When its lamp burns, stop, and you are at the quay.</dd>
<dt>Space</dt><dd>Jump. Again in the air: jump higher.</dd>
<dt>E</dt><dd>Use what is near.</dd>
<dt>1 to 8</dt><dd>Take a thing from your belt in hand, or put it back. Walk up to somebody to give it.</dd>
<dt>Fish</dt><dd>Grandpa’s old rod leans beside the crate, at the stern. Then stand on the lower deck, the raft, or a quay, and click the water.</dd>
<dt>I / J / M</dt><dd>Bag, logbook, sea map.</dd>
<dt>B</dt><dd>Rooms outside, Decorate inside.</dd>
<dt>Wheel</dt><dd>Zoom.</dd>
<dt>Watch</dt><dd>The sun shows the time. Your energy and coins stand beside it. Click it for the hour and the day.</dd></dl>`;

/* ---------- the menu: everything that is not needed every minute ---------- */
function openMenu() {
  slips.goal.t = 0; // it would lie under the menu
  drawSlip('goal');
  $('menu').hidden = false;
  $('bMenu').setAttribute('aria-expanded', true);
  $('bMenu').firstElementChild.className = 'sg cross';
}
function closeMenu() {
  if ($('menu').hidden) return;
  $('menu').hidden = true;
  $('bMenu').setAttribute('aria-expanded', false);
  $('bMenu').firstElementChild.className = 'sg menu';
}
const pickMenu = f => () => {
  closeMenu();
  f();
};
$('bMenu').onclick = () => ($('menu').hidden ? openMenu() : closeMenu());
/* a tap beside the menu only puts it away: he does not walk there as well */
addEventListener(
  'pointerdown',
  e => {
    if ($('menu').hidden || e.target.closest('#menu, #bMenu')) return;
    closeMenu();
    if (e.target === canvas) e.stopPropagation();
  },
  true,
);
/* the bell in the menu: full, soft, off. It stays open, so the next touch is near */
const BELLS = { full: ['sound', 'Sound'], soft: ['soft', 'Soft'], off: ['mute', 'Muted'] };
function drawBell() {
  const [icon, name] = BELLS[SOUND.level];
  $('bSound').innerHTML = `<i class="sg ${icon}"></i>${name}`;
}
$('bSound').onclick = () => {
  SOUND.setLevel(SOUND.LEVELS[(SOUND.LEVELS.indexOf(SOUND.level) + 1) % SOUND.LEVELS.length]);
  keepView({ sound: SOUND.level });
  drawBell();
};
addEventListener('click', e => e.target.closest('button') && SOUND.play('tap'), true);
$('bHelp').onclick = pickMenu(() => openModal(HELP_TEXT));
$('bLog').onclick = pickMenu(() => DAY.journal());
$('bMap').onclick = pickMenu(() => openMap());
$('under').onclick = pickMenu(() => {
  mapPick = PORTS.indexOf(VOYAGE.to);
  openMap();
});
$('bBag').onclick = pickMenu(() => BAG.touched());
$('bBuild').onclick = pickMenu(() => setArrange(true));
$('bDeco').onclick = pickMenu(() => setDecorate(player.room || 'deck'));
/* one sign that changes with the place, for what is worth a single touch there. A new use: a row here. No row: no sign.
   Hunger goes before the place: when energy runs low and there is food, it shows the very thing he would eat */
const HERE = {
  eat: { name: 'Eat', f: () => DAY.eatSnack() },
  helm: { icon: 'map', name: 'Sea map', f: () => openMap() },
  boat: { icon: 'chair', name: 'Decorate', f: () => setDecorate(player.room || 'deck') },
};
const placeNow = () => (DAY.snack() ? 'eat' : atHelm() ? 'helm' : player.on === 'ship' ? 'boat' : '');
/* ashore the boat has a sign of its own, below the bag */
$('bShip').onclick = pickMenu(() => ASHORE.home());
let hereShown = '';
function drawHere() {
  $('bShip').hidden = player.on !== 'land';
  const k = placeNow(),
    food = k === 'eat' ? DAY.snack() : '',
    b = $('bHere');
  if (k + food === hereShown) return;
  const was = hereShown;
  hereShown = k + food;
  b.hidden = !k;
  b.classList.toggle('eat', !!food);
  if (!k) return;
  b.innerHTML = food ? DAY.icon(food, 30) + '<b>Eat</b>' : `<i class="sg ${HERE[k].icon}"></i>`;
  b.title = food ? `Eat: ${DAY.ITEMS[food].n}` : HERE[k].name;
  b.setAttribute('aria-label', b.title);
  if (food && !was.startsWith('eat')) bump(b);
}
$('bHere').onclick = pickMenu(() => {
  HERE[placeNow()]?.f();
  updateHud();
});
const toggleArrange = () => (arranging ? setArrange(false) : player.room ? setDecorate(player.room) : setArrange(true));
{
  const f = $('bFull'),
    el = document.documentElement;
  f.hidden = !el.requestFullscreen || !document.fullscreenEnabled;
  f.onclick = pickMenu(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else {
        await el.requestFullscreen({ navigationUI: 'hide' });
        await screen.orientation?.lock?.('landscape');
      }
    } catch {}
    canvas.focus();
  });
}

/* ---------- the watch and the star: they show themselves when something changes, then fold away ---------- */
const slips = { status: { t: 0, pin: false }, goal: { t: 0, pin: false } };
const VIEW_KEY = 'lantern-tides-view'; // how this player likes the screen; not part of the voyage
let view = {};
try {
  view = JSON.parse(localStorage.getItem(VIEW_KEY)) || {};
} catch {}
slips.status.pin = view.watch === true;
SOUND.setLevel(view.sound);
drawBell();
function keepView(o) {
  Object.assign(view, o);
  try {
    localStorage.setItem(VIEW_KEY, JSON.stringify(view));
  } catch {}
}
function showSlip(k, sec) {
  slips[k].t = Math.max(slips[k].t, sec);
  drawSlip(k);
}
function drawSlip(k) {
  const on = slips[k].pin || slips[k].t > 0,
    b = $(k);
  if (b.getAttribute('aria-expanded') !== String(on)) b.setAttribute('aria-expanded', on);
}
function foldSlips(dt) {
  for (const k in slips) {
    if (slips[k].t > 0) slips[k].t -= dt;
    drawSlip(k);
  }
}
$('status').onclick = () => {
  const s = slips.status,
    open = s.pin || s.t > 0;
  s.pin = !open;
  s.t = 0;
  keepView({ watch: s.pin });
  drawSlip('status');
  canvas.focus();
};
/* folded: read it. Open: turn to its page in the logbook */
$('goal').onclick = () => {
  if (slips.goal.t > 0) {
    slips.goal.t = 0;
    drawSlip('goal');
    DAY.journal();
  } else {
    showSlip('goal', 6);
    canvas.focus();
  }
};
/* the longer goals hang under the star: an arrow with their number while the star is open, and the list for whoever wants it always */
let sidesShown = '';
function drawSides() {
  const L = $('modal').hidden ? DAY.sides() : [],
    on = L.length && (view.sides || slips.goal.t > 0),
    now = on ? (view.sides ? 'v|' : '>|') + L.join('|') : '';
  if (now === sidesShown) return;
  sidesShown = now;
  const b = $('sides');
  b.hidden = !on;
  b.setAttribute('aria-expanded', !!view.sides);
  b.innerHTML = view.sides ? L.map(s => `<span>${s}</span>`).join('') : `<span>${L.length} more</span>`;
}
$('sides').onclick = () => {
  keepView({ sides: !view.sides });
  if (!view.sides) showSlip('goal', 3);
  SOUND.play('soft', { vol: 0.4 });
  drawSides();
  canvas.focus();
};
/* Grandpa Wren's watch: the sun or moon crosses the sky from left to right, the ring is what energy is left */
const watchCase = new Image();
watchCase.onload = () => (dialShown = '');
watchCase.src = 'img/ui_watch.webp';
let dialShown = '';
const SKY = [
  [5, '#27345f', '#54507c'],
  [6.5, '#6f86b8', '#f3b88c'],
  [9, '#4fa9d8', '#c4e6e8'],
  [16, '#4fa3d4', '#d3e6d6'],
  [18.3, '#7a6fa6', '#f59a5c'],
  [20, '#26305e', '#5a4a80'],
  [27, '#131b40', '#2c3563'],
];
function drawDial(hour, energy) {
  const id = ((hour * 6) | 0) + '/' + energy;
  if (id === dialShown) return;
  dialShown = id;
  const c = $('dial').getContext('2d'),
    disc = (x, y, r, col) => {
      c.fillStyle = col;
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fill();
    };
  c.setTransform(3.9, 0, 0, 3.9, 0, 0);
  c.clearRect(0, 0, 40, 40);
  const i = Math.max(
      1,
      SKY.findIndex(q => q[0] > hour),
    ),
    [h0, ...a] = SKY[i - 1],
    [h1, ...b] = SKY[i],
    t = clamp((hour - h0) / (h1 - h0), 0, 1);
  c.save();
  c.beginPath();
  c.arc(20, 21, 15, 0, 7);
  c.clip();
  for (const [L, w] of [
    [a, 1],
    [b, t],
  ]) {
    const g = c.createLinearGradient(0, 8, 0, 28);
    g.addColorStop(0, L[0]);
    g.addColorStop(1, L[1]);
    c.globalAlpha = w;
    c.fillStyle = g;
    c.fillRect(4, 5, 32, 32);
  }
  c.globalAlpha = 1;
  const day = hour >= 5.5 && hour < 18.6,
    k = day ? (hour - 5.5) / 13.1 : (hour - 18.6) / 8,
    x = 20 - 7 * Math.cos(Math.PI * k),
    y = 25 - 8.6 * Math.sin(Math.PI * k);
  if (day) {
    disc(x, y, 6, '#fff3b070');
    disc(x, y, 4.2, '#ffcf4a');
    disc(x + 0.7, y - 0.7, 2.8, '#ffeb9a');
  } else {
    for (const [u, v] of [
      [13, 15],
      [19, 12.5],
      [26, 16],
      [15.5, 21],
      [24, 21.5],
    ])
      disc(u, v, 0.55, '#fff3cf');
    c.fillStyle = '#fff3cf'; // a crescent: the outside of one circle, the inside of another
    c.beginPath();
    c.arc(x, y, 4, 0.35, 4.95);
    c.arc(x + 1.9, y - 1.2, 3.1, 4.6, 0.75, true);
    c.fill();
  }
  c.fillStyle = day ? '#2f7f9c' : '#1d3560';
  c.fillRect(4, 26.5, 32, 12);
  c.fillStyle = '#ffffff55';
  c.fillRect(13, 28.6, 5, 0.7);
  c.fillRect(20, 30.6, 6, 0.7);
  c.restore();
  const ring = (from, to, col, w) => {
    c.strokeStyle = col;
    c.lineWidth = w;
    c.beginPath();
    c.arc(20, 21, 13.1, from, to);
    c.stroke();
  };
  ring(0, 7, '#3a2415', 3.8);
  if (energy > 0)
    ring(-Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, energy), energy < 0.25 ? '#e0674f' : '#8fc552', 2.6);
  if (watchCase.complete && watchCase.naturalWidth) c.drawImage(watchCase, 0, 0, 40, 40);
}

/* ---------- the sea map ---------- */
/* where each port stands on img/ui_chart.webp: per cent of its width, of its height, and where its name begins; painted in art/kit/signs.py */
const ISLANDS = [
  [10, 53, 23],
  [26.6, 67, 48],
  [50.3, 51, 15],
  [67.8, 65, 46],
  [90, 51, 7],
];
let mapPick = null;
function openMap() {
  const X = PORTS.map(portX);
  let i = X.findIndex(x => x > ship.x);
  i = i < 0 ? X.length - 1 : Math.max(1, i);
  const t = clamp((ship.x - X[i - 1]) / (X[i] - X[i - 1]), 0, 1),
    e = t * t * (3 - 2 * t),
    [a, b] = [ISLANDS[i - 1], ISLANDS[i]],
    miles = q => Math.round((portX(q) - ship.x) / 100),
    here = PORTS.reduce((p, q) => (Math.abs(miles(q)) < Math.abs(miles(p)) ? q : p)),
    q = PORTS[mapPick ?? PORTS.indexOf(here)],
    d = miles(q),
    finds = DAY.finds(q.quay),
    bound = VOYAGE.to === q;
  openPanel(
    `<h2>Sea map${OPENING.boat() ? ` <small>The ${OPENING.boat()}</small>` : ''}</h2><div class="chart">${PORTS.map(
      (p, n) =>
        `<button data-a="${n}" class="${p === q ? 'on' : ''}" style="left:${ISLANDS[n][0]}%;top:${ISLANDS[n][2]}%;height:${ISLANDS[n][1] + 13 - ISLANDS[n][2]}%">${p.name.replace('The ', '').replace(' Islet', '')}</button>`,
    ).join(
      '',
    )}<i class="boat" style="left:${a[0] + (b[0] - a[0]) * t}%;top:${a[1] + (b[1] - a[1]) * e + 10}%"></i></div>
    <div class="where"><b>${q.name}</b><small>${VOYAGE.here(q) ? 'You are here' : `${bound ? 'Under way, ' : ''}${Math.abs(d)} miles to the ${d < 0 ? 'left' : 'right'}`}</small>${finds
      .map(([k, known]) => (known ? DAY.icon(k, 30) : '<span class="ask">?</span>'))
      .join(
        '',
      )}${VOYAGE.here(q) ? '' : bound ? '<button class="plank" data-a="stop">Stop the boat</button>' : '<button class="plank go" data-a="go">Sail here</button>'}</div>`,
    n => {
      if (n === 'go') return (closeModal(), VOYAGE.go(q));
      if (n === 'stop') return (closeModal(), steer(0));
      mapPick = +n;
      openMap();
    },
  );
}
const trackPercent = x => clamp(((x - SEA_RANGE[0]) / (SEA_RANGE[1] - SEA_RANGE[0])) * 100, 0, 100);
const portX = q => q.dock ?? clamp((q.quay[0] + q.quay[1]) / 2 - 750, ...SEA_RANGE);
$('track').innerHTML =
  PORTS.map(q => `<b${q.short ? '' : ' class="small"'} style="left:${trackPercent(portX(q))}%">${q.short}</b>`).join(
    '',
  ) + '<i class="boat"></i>';
function bump(b) {
  b.classList.remove('bump');
  void b.offsetWidth; // so that it starts again
  b.classList.add('bump');
}
const kindOf = goal => goal.replace(/[\d/]+/g, ''); // a counter that went up is not a new goal
let boundFor = null; // the port marked on the strip at the helm
let shown = null; // what the watch and the star said last
function updateHud() {
  $('track').lastChild.style.left = trackPercent(ship.x) + '%';
  const h = world.hour % 24,
    S = DAY.state,
    e = Math.min(1, S.energy / DAY.ENERGY),
    G = DAY.goal();
  $('dayN').textContent = 'Day ' + S.n;
  $('clock').textContent = String(h | 0).padStart(2, '0') + ':' + String((((h % 1) * 6) | 0) * 10).padStart(2, '0');
  $('coins').textContent = S.coins;
  $('energyN').textContent = S.energy;
  $('energyBar').style.width = e * 100 + '%';
  $('energy').classList.toggle('low', e < 0.25);
  $('energy').setAttribute('aria-label', `Energy ${S.energy} of ${DAY.ENERGY}`);
  drawDial(world.hour, e);
  if ($('goalS').textContent !== G) $('goalS').textContent = G;
  BAG.follow();
  drawSides();
  if ($('modal').hidden && started) {
    // nobody reads a slip under an open panel, so news waits until it is closed
    if (!shown || shown.n !== S.n) showSlip('status', 6);
    else {
      if (shown.coins !== S.coins) bump($('coins').parentElement);
      if ((shown.e >= 0.25 && e < 0.25) || e > shown.e + 0.04) bump($('energy'));
    }
    if (shown?.G !== G) {
      showSlip('goal', shown ? 6 : 9);
      if (shown && kindOf(shown.G) !== kindOf(G)) SOUND.play('goal');
      $('goal').classList.remove('new');
      if (shown) requestAnimationFrame(() => $('goal').classList.add('new'));
    }
    shown = { n: S.n, coins: S.coins, e, G };
  }
  document.body.classList.toggle('inside', !!player.room);
  drawHere();
  $('voyage').hidden = !atHelm();
  const to = VOYAGE.to;
  $('stop').classList.toggle('lands', !to && atHelm() && VOYAGE.wouldLand());
  $('under').hidden = !to || atHelm();
  if (to) {
    const s = String(Math.max(1, Math.round(Math.abs(portX(to) - ship.x) / 100)));
    if ($('under').lastChild.textContent !== s) {
      $('under').lastChild.textContent = s;
      $('under').title = `Under way to ${to.name}, ${s} miles`;
      $('under').setAttribute('aria-label', $('under').title);
    }
  }
  if (boundFor !== to) {
    boundFor = to;
    PORTS.forEach((q, i) => $('track').children[i].classList.toggle('to', q === to));
  }
  $('helm').hidden = !atHelm();
  {
    /* one sign for whatever can be done: catch the wind, ride the swell, take a picture, blow the whistle */
    const k = player.on === 'ship' && !player.room && !arranging && !decorZone ? SAIL.kind() : null,
      d = $('deed');
    d.hidden = !k;
    if (k) {
      const n = `sg ${{ sail: 'sailing', wave: 'swell', photo: 'camera', horn: 'whistle' }[k]}`;
      if (d.firstChild.className !== n) {
        d.firstChild.className = n;
        d.title = { sail: 'Catch the wind (Space)', wave: 'Ride the swell (Space)', photo: 'Take a picture (Space)', horn: 'Blow the whistle (Space)' }[k]; // prettier-ignore
        d.setAttribute('aria-label', d.title);
      }
      d.classList.toggle('hot', SAIL.hot());
      d.classList.toggle('big', k !== 'horn');
      const s = k === 'sail' && SAIL.chain ? String(SAIL.chain) : '';
      if (d.lastChild.textContent !== s) d.lastChild.textContent = s;
    }
    const f = $('flash');
    f.hidden = !SAIL.flash;
    f.style.opacity = SAIL.flash * 0.9;
  }
  document.body.classList.toggle('helming', atHelm());
  const kn = $('knob');
  kn.style.left = 50 + ship.thr * 42 + '%';
  const w = Math.abs(ship.thr),
    t = !w ? 'Stopped' : (ship.thr > 0 ? 'Right' : 'Left') + (w < 0.45 ? ', slow' : w < 0.85 ? ', steady' : ', full');
  if ($('lever').getAttribute('aria-valuetext') !== t) $('lever').setAttribute('aria-valuetext', t);
}
{
  /* the lever stays where the thumb leaves it; its middle is a full stop */
  const lv = $('lever'),
    set = e => {
      const r = lv.getBoundingClientRect();
      let v = clamp((e.clientX - r.left - r.width / 2) / (r.width * 0.42), -1, 1);
      if (Math.abs(v) < 0.14) v = 0;
      steer(v);
      updateHud();
    };
  lv.addEventListener('pointerdown', e => {
    e.preventDefault();
    lv.setPointerCapture(e.pointerId);
    set(e);
  });
  lv.addEventListener('pointermove', e => {
    if (lv.hasPointerCapture(e.pointerId)) set(e);
  });
  lv.addEventListener('pointerup', () => canvas.focus());
  $('stop').onclick = () => {
    steer(0);
    updateHud();
    canvas.focus();
  };
}
$('deed').addEventListener('pointerdown', e => {
  e.preventDefault(); // at once: the wind does not wait for the finger to leave
  SAIL.press();
});
$('deed').onclick = e => e.detail || SAIL.press(); // from a keyboard
$('helmOut').onclick = () => {
  player.st = 'walk';
  canvas.focus();
};
const atHelm = () => player.st === 'helm' || !!player.back; // still the helmsman while the hook is out
function steer(t) {
  if (VOYAGE.to) {
    VOYAGE.stop();
    if (t) toast('You have the helm.');
  }
  if (t && (t > 0 ? ship.x >= SEA_RANGE[1] - 2 : ship.x <= SEA_RANGE[0] + 2)) {
    toast('The waters ahead are not charted yet.');
    t = 0;
  }
  ship.thr = t;
}
