/* POSTBAG: what stands on the two leaves of the mailbox. The words of every letter are written here once, for the moment it is opened and for reading it
   again; js/post.js paints them. Kept: DAY.state.post = { name of the letter: the day it was first opened, null if nobody wrote it down }, newest last. */
'use strict';
const POSTBAG = (() => {
  const BOTTLES = [
    ['To whoever finds this: I am well, and the soup was too hot. Yours, a stranger with a burnt tongue.', 15],
    ['If you can read this, wave towards Fernwick at four o’clock. I will not see it, but I shall be glad.', 20],
    ['I threw this in to see how far it goes. Please put it back when you are done. P.S. Keep the coins.', 25],
    ['My brother says bottles always sink. Tell him, if you meet him. He has a blue hat.', 15],
  ];
  const said = (...L) => L.map(s => `<p>“${s}”</p>`).join('');
  const LETTERS = {
    helm: {
      from: 'wren',
      sig: 'Grandpa Wren',
      text: () => {
        const { name, boat } = DAY.state.me || {};
        return said(
          `${name ? `Dear ${name}, the ${boat}` : 'She'} is yours now. The stove is cold, the lamps along the coast are dim, and I never did finish my logbook. There is a radish or two in the greenhouse that ought to be ripe. Start there. The rest of the sea can wait until you have eaten.`,
        );
      },
    },
    drawer: { from: 'wren', sig: 'Grandpa Wren', text: () => said('For the day you forget to go to market. It happens to every captain.') }, // prettier-ignore
    chest: { from: 'wren', sig: 'Grandpa Wren', text: () => said('This was going to be a garden. Then one neighbour after the other needed a plank. Finish it for me, will you? Peas like the sea wind.') }, // prettier-ignore
    penny: {
      from: 'penny',
      sig: 'Penny, mail boat',
      text: () =>
        said(
          'I carry the mail and the crates. You sleep late, so I leave this here. The harbor used to pin its wishes on the board by the pump. It has been empty since Wren left, and I am tired of looking at one mitten. I pinned up two. Go and read them.',
          'P.S. Tobi mends your kitchen but will not set foot on your boat. Otto has to carry everything. Do not ask me why. Ask him, some day.',
        ),
    },
    ...Object.fromEntries(
      BOTTLES.map(([s, coins], i) => ['bottle' + i, { from: 'bottle', coins, text: () => said(s) }]),
    ),
  };

  /* a voyage from before the mailbox kept its letters: they are read off what it did keep */
  function remembered() {
    const S = DAY.state,
      P = {},
      read = S.sur?.read || 0;
    for (let i = Math.max(1, read - BOTTLES.length + 1); i <= read; i++) P['bottle' + (i % BOTTLES.length)] = null;
    if (S.raft?.off?.includes(RAFT.LUMPS.indexOf('chest'))) P.chest = null;
    if (S.seen.drawer) P.drawer = null;
    if (S.seen.letter) P.helm = 1;
    if (S.story?.did.penny) P.penny = S.story.did.penny;
    return P;
  }
  const kept = () => (DAY.state.post ??= remembered());

  const letter = k => ({ ...LETTERS[k], k, day: kept()[k] ?? null, text: LETTERS[k].text() });
  /* newest first; what has no day lies under what has one */
  const letters = () =>
    Object.keys(kept())
      .filter(k => LETTERS[k])
      .reverse()
      .map(letter)
      .sort((a, b) => (b.day ?? 0) - (a.day ?? 0));
  const keep = k => void (kept()[k] ??= DAY.state.n);

  function todo() {
    const B = BOARD.open() && (BOARD.notes(), DAY.state.board);
    return {
      now: DAY.goal(),
      today: DAY.chores(),
      fresh: BOARD.fresh(),
      /* only what he has read on the board himself */
      notes:
        B &&
        B.notes
          .filter(o => (B.read ?? 0) >= o.to - 2)
          .map(o => ({ k: o.k, n: o.n, id: o.id, where: PEOPLE.where(o.id), left: BOARD.left(o), pay: BOARD.pay(o) })),
      asks: STORY.asks(),
    };
  }

  /* the letter that has just come to hand, alone, with one answer under it; before: what stands above it only this time */
  function read(k, answer, before = '') {
    keep(k);
    saveGame();
    const l = letter(k);
    POST.read({ ...l, text: before + l.text }, answer);
  }
  const show = () => POST.show({ letters, todo });
  return { LETTERS, BOTTLES, letters, todo, keep, read, show };
})();
