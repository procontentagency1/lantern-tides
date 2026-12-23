/* What the player decides about sound and picture. Nothing here changes by itself: a slow phone gets a lighter picture only when its owner says so.
   Kept on the device (keepView), not in the voyage. */
'use strict';
const SETTINGS = {
  sound: { n: 'Sound', of: { full: 'Full', soft: 'Soft', off: 'Off' }, say: '' },
  /* how many times as long an hour takes. Only the clock: he, the sea, and the people move as fast as ever */
  day: {
    n: 'Length of a day',
    of: { 2: 'Very long', 1.5: 'Long', 1: 'Normal', 0.7: 'Short' },
    say: 'From waking to two at night: 24, 18, 12, or 8 minutes. Energy, crops, and prices stay the same.',
  },
  /* pixels of the canvas, as a part of the full number */
  sharp: {
    n: 'Sharpness',
    of: { 1: 'High', 0.8: 'Medium', 0.62: 'Low' },
    say: 'Lower is a little softer, and much easier for the phone.',
  },
  /* 2: everything. 1: the costly ones become simpler. 0: sky, waves and creatures stay; mist, glow and mirrors are at their plainest */
  effects: {
    n: 'Effects',
    of: { 2: 'All', 1: 'Some', 0: 'Few' },
    say: 'Mist, glitter, mirrors in the water, light on the waves.',
  },
  thrift: {
    n: 'Pictures a second',
    of: { 2: 'As many as possible', 1: '30, saves battery' },
    say: 'With 30 the phone stays cooler, and movement is a little less smooth.',
  },
  meter: { n: 'Speed meter', of: { 1: 'On', 0: 'Off' }, say: 'The small numbers at the edge of the picture.' },
};
let dayLength = view.day in SETTINGS.day.of ? +view.day : 1;
let sharpness = view.sharp in SETTINGS.sharp.of ? +view.sharp : 1,
  effects = view.effects in SETTINGS.effects.of ? +view.effects : 2,
  meter = view.meter in SETTINGS.meter.of ? +view.meter : 1,
  thrift = view.thrift in SETTINGS.thrift.of ? +view.thrift : 2;
const settingNow = k => String({ sound: SOUND.level, sharp: sharpness, day: dayLength, effects, meter, thrift }[k]);
function setSetting(k, v) {
  if (k === 'sound') {
    SOUND.setLevel(v);
    drawBell();
  } else if (k === 'sharp') {
    sharpness = +v;
    resizeCanvas();
  } else if (k === 'day') dayLength = +v;
  else if (k === 'meter') meter = +v;
  else if (k === 'thrift') thrift = +v;
  else effects = +v;
  keepView({ [k]: v });
}
function openSettings() {
  const row = ([k, s]) =>
    `<div class="setting"><b>${s.n}</b><div class="tabs">${Object.keys(s.of)
      .sort((a, b) => b - a || 0)
      .map(
        v =>
          `<button data-a="${k} ${v}"${v === settingNow(k) ? ' class="on" aria-pressed="true"' : ''}>${s.of[v]}</button>`,
      )
      .join('')}</div>${s.say ? `<small>${s.say}</small>` : ''}</div>`;
  openPanel(
    `<h2>Settings</h2>${INSTALL.fresh ? '<div class="setting"><b>A new version is here</b><button class="plank go" data-a="renew">Open it now</button><small>Your voyage stays as it is.</small></div>' : ''}${Object.entries(SETTINGS).map(row).join('')}<div class="setting"><b>Game files</b><button class="plank" data-a="check">Check and repair</button><small id="files">If a picture is missing or black. Your voyage stays as it is.</small></div><p class="setting pace">Right now: <b id="pace"></b> pictures a second. 50 to 60 feels smooth.<br>Painted by: ${HOW === 'film' ? 'the processor, no graphics card in use' : 'the graphics card'}${CARD ? ` (${CARD.replace(/[<>&]/g, '')})` : ''}.</p>`,
    a => {
      if (a === 'renew') return INSTALL.renew();
      if (a === 'check') return INSTALL.check(s => $('files') && ($('files').textContent = s));
      setSetting(...a.split(' '));
      openSettings();
    },
  );
  showPace();
}
/* How smooth it is right now. gaps: milliseconds between two pictures, work: what the game itself needed for each, over the last two seconds.
   The meter says: pictures a second, the longest wait, the work in the middle and at its worst, and which way the picture is made (js/stage.js) */
const gaps = [],
  works = [];
function timeFrame(gap, work) {
  if (gap > 0 && gap < 1000) gaps.push(gap);
  works.push(work);
  let sum = 0;
  for (let i = gaps.length; i--; )
    if ((sum += gaps[i]) > 2000) return void (gaps.splice(0, i), works.splice(0, works.length - gaps.length));
}
let meterText = '';
function showPace() {
  const n = gaps.length;
  if (!n) return;
  const rate = Math.round((1000 * n) / gaps.reduce((a, b) => a + b, 0)),
    W = [...works].sort((a, b) => a - b);
  if ($('pace')) $('pace').textContent = rate;
  $('meter').hidden = !meter;
  if (!meter) return;
  const text = `${rate} fps · wait ${Math.round(Math.max(...gaps))} · work ${W[W.length >> 1].toFixed(0)}/${W[W.length - 1].toFixed(0)} · ${HOW}`;
  if (text !== meterText) $('meter').textContent = meterText = text;
}
$('bSet').onclick = pickMenu(openSettings);
