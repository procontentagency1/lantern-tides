/* The keyboard. Touch and mouse are in touch.js. */
'use strict';

const held = {},
  pressed = {};
const KEY_MAP = {
  ArrowLeft: 'left',
  KeyA: 'left',
  ArrowRight: 'right',
  KeyD: 'right',
  ShiftLeft: 'run',
  ShiftRight: 'run',
  ArrowUp: 'up',
  KeyW: 'up',
  ArrowDown: 'down',
  KeyS: 'down',
  Space: 'jump',
  KeyE: 'act',
  Enter: 'act',
  KeyB: 'build',
  Escape: 'esc',
};
const PANEL_KEYS = { KeyI: () => DAY.bag(), KeyJ: () => DAY.journal(), KeyM: () => openMap() };
const pressKey = k => {
  if (!held[k]) pressed[k] = true;
  held[k] = true;
};
addEventListener('keydown', e => {
  const k = KEY_MAP[e.code];
  if (PANEL_KEYS[e.code] && !e.ctrlKey && !e.metaKey && !e.altKey && $('modal').hidden && !arranging && !decorZone)
    return PANEL_KEYS[e.code]();
  if (
    /^Digit[1-8]$/.test(e.code) &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    $('modal').hidden &&
    !arranging &&
    !decorZone
  )
    return BAG.choose(BAG.belt()[e.code[5] - 1]);
  if (!k || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!$('modal').hidden) {
    if (k === 'esc' && !$('mClose').hidden) closeModal(); // the first pages have to be read
    return;
  }
  if (k === 'esc' && !$('menu').hidden) return closeMenu();
  if (k === 'esc' && BAG.shown()) return BAG.show(false);
  if (e.target.closest?.('button') && (e.code === 'Enter' || e.code === 'Space')) return;
  e.preventDefault();
  if (FISH.st && /act|jump/.test(k)) return void (e.repeat || FISH.press(true));
  if (MOLE.kite && /left|right/.test(k)) return void (e.repeat || MOLE.pull(k === 'left' ? -1 : 1));
  if (!e.repeat) pressKey(k);
});
addEventListener('keyup', e => {
  const k = KEY_MAP[e.code];
  if (/act|jump/.test(k)) FISH.press(false);
  if (k) held[k] = false;
});
addEventListener('blur', () => {
  for (const k in held) held[k] = false;
});
document.addEventListener('contextmenu', e => {
  if (e.target.closest('canvas')) e.preventDefault();
});
