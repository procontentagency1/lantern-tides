/* Everything outside the canvas: signs, panels, the lever, the help text. */
'use strict';

let toastTime = 0;
function toast(s, sec = 3.2) {
  $('toast').textContent = s;
  $('toast').classList.add('on');
  toastTime = sec;
}
function openModal(html) {
  $('mBody').onclick = null;
  $('mClose').textContent = 'Close';
  $('mBody').innerHTML = html;
  $('modal').hidden = false;
  $('mClose').focus({ preventScroll: true });
  $('modal').firstElementChild.scrollTop = 0;
  for (const k in held) held[k] = false;
}
function openPanel(html, f, close = 'Close') {
  const m = $('mBody');
  const keep = !$('modal').hidden && m.querySelector('h2')?.textContent.slice(0, 6),
    y = $('modal').firstElementChild.scrollTop;
  openModal(html);
  $('mClose').textContent = close;
  if (keep && keep === m.querySelector('h2')?.textContent.slice(0, 6)) $('modal').firstElementChild.scrollTop = y;
  m.onclick = e => {
    const b = e.target.closest('button[data-a]');
    if (b && f) f(b.dataset.a);
  };
}
function closeModal() {
  $('modal').hidden = true;
  canvas.focus();
}
$('mClose').onclick = closeModal;
const HELP_TEXT = touch
  ? `<h2>How to play</h2><dl>
<dt>Tap</dt><dd>Tap the deck, a ladder, the helm or a person. You find your own way there, ladders included. Tap a door to enter a room.</dd>
<dt>Hold</dt><dd>You follow your finger. The farther it is, the faster you go. Near a ladder, point up or down to climb.</dd>
<dt>Swipe up</dt><dd>Jump. Swipe again in the air for a double jump. While holding, tap with your other thumb.</dd>
<dt>Pinch</dt><dd>Zoom in or out.</dd></dl>
<p>At the helm, slide the lever left or right. The boat keeps sailing when you let go of the helm, and it has to stop before you can step onto the quay.</p>`
  : `<h2>How to play</h2><dl>
<dt>Click</dt><dd>Click the deck, a ladder, the helm or a person to go there. Click a door to enter a room.</dd>
<dt>A / D</dt><dd>Walk. The arrow keys work too. Hold Shift to jog.</dd>
<dt>W / S</dt><dd>Climb up and down. Press W at a door to enter.</dd>
<dt>Space</dt><dd>Jump. Press again in the air for a double jump.</dd>
<dt>E</dt><dd>Enter, leave, take the helm or use a thing.</dd>
<dt>B</dt><dd>Arrange the boat: drag, swap, store and add rooms.</dd></dl>
<p>At the helm, hold A or D to move the lever and S to stop. The boat keeps sailing when you let go of the helm. The mouse wheel zooms.</p>`;
$('bHelp').onclick = () => openModal(HELP_TEXT);
{
  const f = $('bFull'),
    el = document.documentElement;
  f.hidden = !el.requestFullscreen || !document.fullscreenEnabled;
  f.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else {
        await el.requestFullscreen({ navigationUI: 'hide' });
        await screen.orientation?.lock?.('landscape');
      }
    } catch {}
    canvas.focus();
  };
}
/* one button, two jobs: outside it moves rooms, inside it moves furniture */
const toggleArrange = () => (arranging ? setArrange(false) : player.room ? setDecorate(player.room) : setArrange(true));
$('bBuild').onclick = () => toggleArrange();
$('bDeck').onclick = () => {
  setArrange(false);
  setDecorate('deck');
};
$('bBag').onclick = () => DAY.bag();
$('goal').onclick = () => DAY.journal();
const trackPercent = x => clamp(((x - SEA_RANGE[0]) / (SEA_RANGE[1] - SEA_RANGE[0])) * 100, 0, 100);
const portX = q => q.dock ?? clamp((q.quay[0] + q.quay[1]) / 2 - 750, ...SEA_RANGE);
$('track').innerHTML =
  PORTS.map(q => `<b${q.short ? '' : ' class="small"'} style="left:${trackPercent(portX(q))}%">${q.short}</b>`).join(
    '',
  ) + '<i></i>';
function updateHud() {
  $('track').lastChild.style.left = trackPercent(ship.x) + '%';
  const h = world.hour % 24;
  $('dayN').textContent = 'Day ' + DAY.state.n;
  $('clock').textContent = String(h | 0).padStart(2, '0') + ':' + String((((h % 1) * 6) | 0) * 10).padStart(2, '0');
  $('coins').textContent = DAY.state.coins;
  {
    const e = Math.min(100, (DAY.state.energy / DAY.ENERGY) * 100),
      i = $('energy').firstElementChild;
    i.style.width = e + '%';
    $('energy').classList.toggle('low', e < 25);
    $('energy').setAttribute('aria-label', `Energy ${DAY.state.energy} of ${DAY.ENERGY}`);
  }
  const A = player.room ? 'Decorate' : 'Arrange';
  if ($('bBuild').textContent !== A) $('bBuild').textContent = A;
  const G = DAY.goal();
  if ($('goalS').textContent !== G) $('goalS').textContent = G;
  $('helm').hidden = !atHelm();
  document.body.classList.toggle('helming', atHelm());
  const kn = $('knob');
  kn.style.left = 50 + ship.thr * 42 + '%';
  const w = Math.abs(ship.thr),
    t = !w ? 'Stopped' : (ship.thr > 0 ? 'Right' : 'Left') + (w < 0.45 ? ', slow' : w < 0.85 ? ', steady' : ', full');
  if ($('gear').textContent !== t) {
    $('gear').textContent = t;
    $('lever').setAttribute('aria-valuetext', t);
  }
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
$('helmOut').onclick = () => {
  player.st = 'walk';
  canvas.focus();
};
const atHelm = () => player.st === 'helm' || !!player.back; // still the helmsman while the hook is out
function steer(t) {
  if (t && (t > 0 ? ship.x >= SEA_RANGE[1] - 2 : ship.x <= SEA_RANGE[0] + 2)) {
    toast('The waters ahead are not charted yet.');
    t = 0;
  }
  ship.thr = t;
}
