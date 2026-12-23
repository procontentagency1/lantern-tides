/* Furniture in styles: the same ten pieces, each in three styles. A piece in a style does what the plain one does; only its look differs.
   A new style is a row in STYLES and one in MANNERS (art/kit/sets.py). */
'use strict';
const FURNITURE = (() => {
  /* names: how a piece is called where the style's own word is not enough. glow: where the light of its lamp sits */
  const STYLES = {
    driftwood: {
      word: 'Driftwood',
      names: { tablelamp: 'Glass float lamp', rug: 'Braided rug' },
      glow: [14, 17, 78],
      // made at a workbench or a toolbox
      make: {
        stool: { wood: 3 },
        chair: { wood: 4, kelp: 1 },
        nightstand: { wood: 5, kelp: 1 },
        tablelamp: { wood: 1, glass: 2 },
        bench: { wood: 6, kelp: 1 },
        table: { wood: 6, kelp: 1 },
        rug: { kelp: 7 },
        desk: { wood: 7, kelp: 2 },
        bookcase: { wood: 9, glass: 1 },
        bed: { wood: 12, kelp: 4 },
      },
    },
    captain: {
      word: 'Captain’s',
      names: { tablelamp: 'Ship’s lamp', rug: 'Compass rug' },
      glow: [14, 19, 84],
      seller: 'tobi',
      price: { stool: 90, chair: 150, nightstand: 180, tablelamp: 140, bench: 210, table: 240, rug: 190, desk: 320, bookcase: 420, bed: 560 }, // prettier-ignore
    },
    cottage: {
      word: 'Cottage',
      names: { tablelamp: 'Teapot lamp', rug: 'Meadow rug' },
      glow: [14, 9, 80],
      seller: 'marisol',
      price: { stool: 80, chair: 130, nightstand: 160, tablelamp: 120, bench: 190, table: 210, rug: 170, desk: 280, bookcase: 380, bed: 500 }, // prettier-ignore
    },
  };
  /* the order in which a shop shows them: something small in every three */
  const ROUND = ['stool', 'bookcase', 'rug', 'chair', 'desk', 'tablelamp', 'nightstand', 'bed', 'table', 'bench'],
    PLAIN = { rug: 'rugR' }; // whose behaviour a piece has, where the name differs
  const id = (piece, style) => `${piece}_${style}`;
  /* rows for THINGS. kin: what it can take the place of */
  function rows(things) {
    const L = {};
    for (const [s, q] of Object.entries(STYLES))
      for (const p of ROUND) {
        const { keep, glow, ...plain } = things[PLAIN[p] || p];
        L[id(p, s)] = { ...plain, n: q.names[p] || `${q.word} ${p}`, kin: p, ...(glow && { glow: q.glow }) };
      }
    return L;
  }
  const crafts = () =>
    Object.fromEntries(
      Object.entries(STYLES).flatMap(([s, q]) => Object.entries(q.make || {}).map(([p, needs]) => [id(p, s), needs])),
    );
  /* what this seller has on day n: [thing, price], three of ten, other ones tomorrow */
  function today(who, n) {
    const [s, q] = Object.entries(STYLES).find(([, q]) => q.seller === who) || [];
    return s ? [0, 1, 2].map(i => ROUND[(n * 3 + i) % ROUND.length]).map(p => [id(p, s), q.price[p]]) : [];
  }
  return { STYLES, ROUND, rows, crafts, today };
})();
