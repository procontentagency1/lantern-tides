/* The bag: sixteen squares, the belt under them (its first eight), and what he holds in his hand.
   A full bag never loses anything. Whatever he could pick up waits where it is; what is given to him anyway (his own things, coming back out of furniture)
   goes in, however full it is. DAY.state.inv keeps the order of the squares; DAY.state.hold is what he holds. */
'use strict';
const BAG = (() => {
  const SQUARES = 16,
    BELT = 8,
    MOST = 99; // of one kind in one square
  const inv = () => DAY.state.inv;
  /* what lies in each square: more than 99 of a kind take a second one */
  const squares = () =>
    Object.entries(inv()).flatMap(([k, n]) =>
      Array.from({ length: Math.ceil(n / MOST) }, (_, i) => ({ k, n: Math.min(MOST, n - i * MOST) })),
    );
  /* do n more of this kind fit? */
  function room(k, n = 1) {
    const have = inv()[k] || 0,
      free = Math.max(0, SQUARES - squares().length);
    return Math.ceil(have / MOST) * MOST - have + free * MOST >= n;
  }
  const full = () => toast('Your bag is full. This waits here for you.');
  const held = () => (DAY.has(DAY.state.hold) ? DAY.state.hold : '');
  function hold(k) {
    DAY.state.hold = k === held() ? '' : k;
    if (held()) SOUND.play('soft');
    drawBelt();
    saveGame();
  }
  /* to the front of the belt */
  function first(k) {
    const { [k]: n, ...rest } = inv();
    DAY.state.inv = { [k]: n, ...rest };
  }
  const belt = () => Object.keys(inv()).slice(0, BELT);

  /* ---------- the belt on the screen: a touch on the bag brings it out, a second one opens the whole bag ---------- */
  const el = $('belt');
  let left = 0; // seconds until it folds away by itself
  const shown = () => !el.hidden;
  function drawBelt() {
    const h = held();
    $('bBag').innerHTML = `<i class="sg bag"></i>${h ? `<span>${DAY.icon(h, 24)}</span>` : ''}`;
    $('bBag').setAttribute('aria-label', h ? `Bag. In his hand: ${DAY.ITEMS[h].n}` : 'Bag');
    if (!shown()) return;
    const L = belt();
    el.style.setProperty('--tools', GUIDE.tools().length); // the belt is as wide as what stands on it
    el.innerHTML =
      `<div class="toolrow">${DAY.toolRow(36)}</div>` +
      L.map(
        (k, i) =>
          `<button class="slot${k === h ? ' on' : ''}" data-k="${k}" title="${DAY.ITEMS[k].n} (${i + 1})" aria-label="${DAY.ITEMS[k].n}">${DAY.icon(k, 36)}${DAY.has(k) > 1 ? `<small>${Math.min(MOST, DAY.has(k))}</small>` : ''}</button>`,
      ).join('') + '<span class="slot"></span>'.repeat(BELT - L.length);
  }
  function show(on = true) {
    el.hidden = !on;
    $('bBag').setAttribute('aria-expanded', on);
    left = 7;
    drawBelt();
  }
  function choose(k) {
    if (!k) return;
    hold(k);
    show(false);
    if (held() && !DAY.state.seen.hold) {
      DAY.state.seen.hold = 1;
      toast('It is in his hands now. Walk up to somebody, and he can give it.', 4.5);
    }
    updateHud();
  }
  const touched = () => (shown() ? (show(false), DAY.bag()) : show());
  el.onclick = e => {
    const b = e.target.closest('button');
    if (b?.dataset.tool) return (show(false), DAY.toolCard(b.dataset.tool));
    choose(b?.dataset.k);
  };
  function update(dt) {
    if (shown() && ((left -= dt) < 0 || !$('modal').hidden || arranging || decorZone)) show(false);
  }
  /* something was eaten, sold, or picked up: the sign and the belt follow */
  let seen = '';
  function follow() {
    const now = held() + (shown() ? JSON.stringify(inv()) : '');
    if (now !== seen) drawBelt();
    seen = now;
  }
  /* the hero's hands: a brush for hero.js, or null while there is nothing to see */
  const inHand = () => {
    const k = held();
    return k ? (c, z) => DAY.pic(c, k, 0, 0, z) : null;
  };
  return {
    SQUARES,
    BELT,
    MOST,
    squares,
    room,
    full,
    held,
    hold,
    first,
    belt,
    show,
    shown,
    choose,
    touched,
    drawBelt,
    update,
    follow,
    inHand,
  };
})();
