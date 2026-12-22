/* What the player decides about sound and picture. Nothing here changes by itself: a slow phone gets a lighter picture only when its owner says so.
   Kept on the device (keepView), not in the voyage. */
'use strict';
const SETTINGS = {
  sound: { n: 'Sound', of: { full: 'Full', soft: 'Soft', off: 'Off' }, say: '' },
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
};
let sharpness = view.sharp in SETTINGS.sharp.of ? +view.sharp : 1,
  effects = view.effects in SETTINGS.effects.of ? +view.effects : 2,
  pace = 0; // milliseconds between two frames, evened out
const settingNow = k => String({ sound: SOUND.level, sharp: sharpness, effects }[k]);
function setSetting(k, v) {
  if (k === 'sound') {
    SOUND.setLevel(v);
    drawBell();
  } else if (k === 'sharp') {
    sharpness = +v;
    resizeCanvas();
  } else effects = +v;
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
    `<h2>Settings</h2>${Object.entries(SETTINGS).map(row).join('')}<p class="setting pace">Right now: <b id="pace"></b> pictures a second. 50 to 60 feels smooth.</p>`,
    a => {
      setSetting(...a.split(' '));
      openSettings();
    },
  );
  showPace();
}
const showPace = () => $('pace') && ($('pace').textContent = Math.min(120, Math.round(1000 / (pace || 16.7))));
$('bSet').onclick = pickMenu(openSettings);
