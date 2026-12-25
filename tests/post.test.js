/* The page of the mailbox (release A7): a letter alone the moment it is opened, afterwards "To do" and every letter by sender. M1 to M10 of docs/PLAN.md. */
'use strict';
const { test, REPAIRED } = require('./helpers');
const FRESH = { n: 2, kitchen: 3, story: { did: { map: 1, shadow: 1 }, told: {} } };
const voyage = life => ({ ...REPAIRED, life: { ...REPAIRED.life, ...life } });
const box = async t => {
  await t.eval(() => (closeModal(), STORY.post()));
  await t.wait(300);
};
const see = (t, f) => t.eval(f);
const body = t => t.eval(() => ($('modal').hidden ? '' : $('mBody').textContent));

test(
  'post',
  async t => {
    const { ok, eval: E, wait, until, click, press } = t;
    await press([t.view.width / 2, t.view.height * 0.9]); // the very first tap only brings the camera in
    await E(() => (DAY.dawn(false), closeModal()));
    await until(() => STORY.mail());

    /* M1: the waiting letter opens alone */
    await box(t);
    ok(/A letter from Penny/.test(await body(t)) && /I will have a look/.test(await E(() => $('modal').textContent)) && !(await E(() => $('mBody').querySelector('.tabs'))), 'M1: only her letter, no leaves'); // prettier-ignore
    await click('#mClose');
    ok(await E(() => !STORY.mail() && STORY.did('penny') && DAY.state.post.penny === DAY.state.n), 'M1: flag down, chapter and day written down'); // prettier-ignore

    /* M2: again, the page on "To do"; in "Letters" hers is at the top, with its day */
    await box(t);
    let s = await body(t);
    ok(/Mailbox/.test(s) && /Now/.test(s) && !/pinned up two/.test(s), 'M2: opens on To do');
    await click('#mBody [data-a="tab letters"]');
    ok(await E(() => /Penny/.test($('mBody').querySelector('.env').textContent) && $('mBody').querySelector('.env small').textContent === 'Day ' + DAY.state.n), 'M2: her envelope at the top with its day'); // prettier-ignore

    /* M3: the sender filter, and its count */
    await click('#mBody [data-a="from wren"]');
    ok(await E(() => [...$('mBody').querySelectorAll('.env b')].every(b => b.textContent === 'Grandpa') && +$('mBody').querySelector('[data-a="from wren"] small').textContent === $('mBody').querySelectorAll('.env').length), 'M3: only Grandpa, and the count agrees'); // prettier-ignore

    /* M4: reading a bottle letter again gives nothing */
    await E(() => (closeModal(), (DAY.state.coins = 100), POSTBAG.read('bottle1', 'How kind'), closeModal()));
    await box(t);
    await click('#mBody [data-a="tab letters"]');
    await click('#mBody [data-a="from bottle"]');
    await click('#mBody .env');
    ok((await E(() => DAY.state.coins)) === 100 && /wave towards Fernwick/.test(await body(t)), 'M4: read again, no coins'); // prettier-ignore
    await E(() => closeModal());

    /* M5: a note he has read: how many he has, then ready and first, gone once delivered */
    await E(() => (DAY.state.board = { day: DAY.state.n, read: DAY.state.n, done: 0, notes: [{ id: 'tobi', k: 'wood', n: 4, t: 0, to: DAY.state.n + 2 }, { id: 'marisol', k: 'clam', n: 2, t: 1, to: DAY.state.n + 2 }] })); // prettier-ignore
    await E(() => (DAY.state.inv = { clam: 1 }));
    await box(t);
    ok(await E(() => /1\/2/.test($('mBody').querySelector('.errands').textContent) && /For Tobi/.test($('mBody').querySelector('.errands li').textContent)), 'M5: one of two, in the order they were pinned'); // prettier-ignore
    await E(() => (closeModal(), (DAY.state.inv.clam = 2)));
    await box(t);
    ok(await E(() => { const li = $('mBody').querySelector('.errands li'); return /Marisol/.test(li.textContent) && /Ready/.test(li.textContent); }), 'M5: ready, and first'); // prettier-ignore
    await E(() => (closeModal(), (DAY.state.board.notes = DAY.state.board.notes.filter(o => o.k !== 'clam'))));
    await box(t);
    ok(!/Marisol/.test(await E(() => $('mBody').querySelector('.errands').textContent)), 'M5: delivered, gone');

    /* M6: a note he has not read is only "New notes" */
    await E(() => (closeModal(), (DAY.state.board = { day: DAY.state.n, read: 0, done: 0, notes: [{ id: 'marisol', k: 'clam', n: 2, t: 1, to: DAY.state.n + 2 }] }))); // prettier-ignore
    await box(t);
    s = await E(() => $('mBody').querySelector('.errands').textContent);
    ok(/New notes/.test(s) && !/Marisol|clam/i.test(s) && !/Nobody asks/.test(await body(t)), 'M6: only that there is something new'); // prettier-ignore
    await E(() => (closeModal(), BOARD.show(), closeModal()));
    await box(t);
    ok(/Marisol/.test(await body(t)), 'M6: after the board, its contents');

    /* M7: a question answered leaves "Still wondering" and stays in the journal */
    await E(() => (closeModal(), (DAY.state.story.did.shadow = 1), delete DAY.state.story.did.eyes));
    const asks = () => E(() => STORY.asks().map(q => q.ask));
    const open = await asks();
    ok(open.length > 0, 'M7: something is still asked');
    await E(() => {
      for (const k of ['penny', 'map', 'shadow']) DAY.state.story.did[k] ??= 1;
      DAY.state.story.did.tobi = DAY.state.story.did.ask = DAY.state.story.did.eyes = DAY.state.story.did.heron = DAY.state.story.did.aboard = DAY.state.n; // prettier-ignore
    });
    await box(t);
    s = await body(t);
    const left = await asks();
    ok(left.every(q => s.includes(q)) && open.filter(q => !left.includes(q)).every(q => !s.includes(q)), 'M7: the page shows just what is open'); // prettier-ignore
    await E(() => closeModal());
  },
  { save: voyage(FRESH) },
)
  .then(() =>
    /* M8: a voyage from before the mailbox */
    test(
      'post',
      async t => {
        const { ok, eval: E, press } = t;
        await press([t.view.width / 2, t.view.height * 0.9]);
        await E(() => closeModal());
        const L = await E(() => POSTBAG.letters().map(l => [l.k, l.day]));
        ok(['helm', 'penny', 'bottle1', 'bottle2'].every(k => L.some(l => l[0] === k)) && L.length === 4, 'M8: Grandpa, Penny and two bottles'); // prettier-ignore
        ok(L[0][0] === 'penny' && L[1][0] === 'helm' && L[2][1] === null, 'M8: newest first, undated below');
        await box(t);
        await t.click('#mBody [data-a="tab letters"]');
        ok((await E(() => $('mBody').querySelectorAll('.env').length)) === 4, 'M8: four envelopes');
      },
      { save: voyage({ n: 9, seen: { letter: 1 }, sur: { day: 9, am: '', pm: '', met: {}, quiet: 0, read: 2 }, story: { did: { map: 1, shadow: 1, penny: 2 }, told: {} } }) }, // prettier-ignore
    ),
  )
  .then(() =>
    /* M9: the first day, no board yet */
    test(
      'post',
      async t => {
        const { ok, eval: E, press } = t;
        await press([t.view.width / 2, t.view.height * 0.9]);
        await E(() => closeModal());
        await box(t);
        ok(/Now/.test(await body(t)) && !/From the board|Still wondering/.test(await body(t)), 'M9: no empty headings');
        await t.click('#mBody [data-a="tab letters"]');
        ok(/yours now/.test(await body(t)), "M9: Grandpa's letter is there");
      },
      { save: voyage({ n: 1, seen: { letter: 1 }, story: { did: {}, told: {} }, board: undefined }) },
    ),
  )
  .then(() =>
    /* M10: twelve letters on a small screen */
    test(
      'post',
      async t => {
        const { ok, eval: E, press, click } = t;
        await press([t.view.width / 2, t.view.height * 0.9]);
        await E(() => {
          closeModal();
          const all = Array.from({ length: 12 }, (_, i) => ({ k: 'l' + i, from: ['wren', 'penny', 'bottle'][i % 3], day: 20 - i, sig: 'Signed, ' + i, text: '<p>“I carry the mail and the crates. You sleep late, so I leave this here. The harbor used to pin its wishes on the board by the pump. It has been empty since Wren left.”</p>' })); // prettier-ignore
          POST.show({ letters: () => all, todo: () => POSTBAG.todo(), tab: 'letters' });
        });
        await click('#mBody [data-a="pick l11"]');
        const r = await E(() => {
          const m = $('mBody'),
            box = m.getBoundingClientRect(),
            list = m.querySelector('.envs').getBoundingClientRect(),
            l = m.querySelector('.letter'),
            a = l.getBoundingClientRect();
          l.scrollTop = 9999;
          const sig = l.querySelector('.sig').getBoundingClientRect();
          return { page: m.scrollHeight - m.clientHeight, top: a.top - box.top, list: list.height, sig: sig.bottom <= innerHeight + 1, text: l.textContent.includes('Signed, 11') }; // prettier-ignore
        });
        ok(r.text && r.top >= -1 && r.page <= 2 && r.list > 60, `M10: the letter is in sight, the list stays ${JSON.stringify(r)}`); // prettier-ignore
        ok(r.sig, 'M10: readable down to the signature');
        await t.shot('twelve');
      },
      { save: voyage(FRESH) },
    ),
  );
