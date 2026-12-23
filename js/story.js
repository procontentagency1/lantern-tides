/* STORY: the small questions of the first seven days, and the talks. A chapter is one row of CHAPTERS: when its time has come it happens once, and it leaves
   a question behind that stands in the logbook until something answers it. Nothing has a date: whoever is slow gets the same chapters later.
   A talk is a list of beats: [who, words], [{ pick: [[answer, beats that follow], …] }], or a function. Who '' tells what happens. While they talk the clock
   and the feet stand still. Kept: DAY.state.story = { did: { chapter: day }, told: { person: day } } */
'use strict';
const STORY = (() => {
  const S = () => (DAY.state.story ??= { did: {}, told: {} }),
    did = k => !!S().did[k],
    done = k => ((S().did[k] = DAY.state.n), saveGame()),
    since = k => (did(k) ? DAY.state.n - S().did[k] : -1);

  /* ---------- a talk: a sign in the sky ---------- */
  let talk = null; // { beats, i, who, end }
  const el = () => $('talk');
  function play(beats, { who = null, end } = {}) {
    stopTrip();
    speech = null;
    talk = { beats: [...beats], who, end };
    el().hidden = false;
    document.body.classList.add('talking');
    next();
  }
  function next() {
    const b = talk.beats.shift();
    if (!b) return stop();
    if (typeof b === 'function') return (b(), talk && next());
    if (b.pick) return ask(b.pick);
    const [id, words] = b,
      q = PEOPLE.who(id);
    talk.now = b;
    talk.pick = null;
    el().innerHTML = `<div class="sign">${id ? `<canvas data-face="${id}" width="148" height="148"></canvas>` : ''}<div><b>${id ? FRIENDS.name(id) : ''}</b><p class="${id ? '' : 'quote'}">${words}</p></div><i class="more" aria-hidden="true"></i></div>`;
    PEOPLE.portraits(el());
    SOUND.play('soft', { vol: 0.35, pitch: id ? 1 : 0.8 });
    if (q?.fig && !q.fig.acting && PEOPLE.outside(q)) q.fig.act('tell', () => {});
  }
  function ask(L) {
    talk.pick = L;
    const box = document.createElement('div');
    box.className = 'planks';
    box.innerHTML = L.map(([s], i) => `<button class="plank" data-i="${i}">${s}</button>`).join('');
    el().querySelector('.sign > div').append(box);
    el().querySelector('.more')?.remove();
    box.firstElementChild.focus({ preventScroll: true });
  }
  function choose(i) {
    talk.beats.unshift(...talk.pick[i][1]);
    talk.pick = null;
    next();
  }
  function stop() {
    const { end } = talk;
    talk = null;
    el().hidden = true;
    el().innerHTML = '';
    document.body.classList.remove('talking');
    end?.();
    saveGame();
    updateHud();
  }
  /* a tap anywhere, E, or the space bar goes on; an answer has to be chosen */
  function tap(e) {
    const b = e?.target?.closest?.('[data-i]');
    if (!talk) return;
    if (talk.pick) {
      if (b) choose(+b.dataset.i);
    } else next();
  }

  /* ---------- the second heart: what each of them has carried about for a long time ---------- */
  /* when: the hours it can be told, at: 'home' if only in that quarter; keep: what stays on the card; gift: what he goes home with */
  const HEARTS = {
    marisol: {
      h: [16, 26],
      keep: 'She stood under the shop lamp all night, the night the lights went out.',
      gift: { s_potato: 3 },
      beats: [
        ['marisol', 'Hold this lantern for me. Higher. No, that is my chin.'],
        ['', 'She trims the wick, and takes a long time over it.'],
        ['marisol', 'The night the lamps went out I stood here with this one until morning. In case somebody came.'],
        {
          pick: [
            [
              'Did anybody come?',
              [['marisol', 'Four boats. Soup for all of them, and I charged for none. Do not tell Percy.']],
            ],
            [
              'That is a long night.',
              [['marisol', 'Long, yes. But by three o’clock you know who snores on which boat.']],
            ],
          ],
        },
        ['marisol', 'I still look out before I lock the door. Habit. Now there are two of us who look.'],
        ['marisol', 'Here. Tide potatoes. I hid them from the customers, so they must be good.'],
      ],
    },
    tobi: {
      h: [15, 26],
      keep: 'Three days adrift without a light. Wren threw him a rope. He has not sailed since.',
      gift: { log: 2 },
      answers: 'penny',
      beats: [
        ['', 'He is sanding a board that is smooth already.'],
        ['tobi', 'You want to know why I don’t come aboard.'],
        ['tobi', 'The night the lamps went out I was halfway up the coast. Three days, no light.'],
        ['tobi', 'Then that rattling engine. Wren threw me a rope and talked about soup all the way home.'],
        {
          pick: [
            ['I’m glad he found you.', [['tobi', 'Hm. So was he, I think. He never said it. I never said it.']]],
            ['What kind of soup?', [['tobi', '...Hm. Radish.']]],
          ],
        },
        ['tobi', 'She is a good boat. It is not the boat.'],
        ['tobi', 'Take these two. Straight grain. I was only going to sand them until they were gone.'],
      ],
    },
    salma: {
      h: [17, 26],
      keep: 'She cooked for nine, then for three, then washed the pot and put it on the shelf.',
      gift: { chowder: 1 },
      beats: [
        ['salma', 'Sit. You look like somebody who eats standing up.'],
        ['salma', 'When the lamps went out, nobody came. The first week I cooked for nine. Then for three.'],
        ['salma', 'Then I washed the pot, very well, and put it on the shelf. You know how high that shelf was?'],
        {
          pick: [
            ['And now?', [['salma', 'Now Otto has thirds. A pot is like a door. It wants to be opened.']]],
            ['What was the last soup?', [['salma', 'Radish. Wren said too much salt. He had two bowls to be sure.']]],
          ],
        },
        ['', 'She hums while she fills a bowl, and stops when she notices.'],
        ['salma', 'Bas asked who is humming. I said the pot. It is not the pot. Eat this while it is warm.'],
      ],
    },
    mira: {
      h: [6, 26],
      keep: 'A grey cat lives under her house. He does not trust hands yet. She is not in a hurry.',
      gift: { mushroom: 2 },
      beats: [
        ['mira', 'Stand very still. ...Behind the pot. Do not look straight at him.'],
        ['', 'Two green eyes, a grey ear. Then only the pot.'],
        ['mira', 'He came in the winter when nobody visited. He does not like hands. I told him I know.'],
        {
          pick: [
            ['How do you make them trust you?', [['mira', 'You don’t. You sit down, and you have time.']]],
            ['What is his name?', [['mira', 'He has not told me yet.']]],
          ],
        },
        ['mira', 'He counted you yesterday. He looked up once for you. He does not do that for everyone.'],
        ['mira', 'These grow behind the house. We don’t eat them. He sits on them.'],
      ],
    },
  };
  /* does this person want to say something now? */
  const wants = id => {
    const q = HEARTS[id];
    return !!q && !S().told[id] && FRIENDS.at(id, 2) && world.hour >= q.h[0] && world.hour < q.h[1];
  };
  function heart(id) {
    const q = HEARTS[id],
      p = PEOPLE.who(id);
    play(q.beats, {
      who: p,
      end() {
        S().told[id] = DAY.state.n;
        if (q.answers) done('why_' + id);
        for (const [k, n] of Object.entries(q.gift)) DAY.gain(k, n, p.x, DECK - 60, 0);
        toast('They will remember this talk. So will you: it is on the card in your logbook.', 4.5);
      },
    });
    return true;
  }
  const memory = id => (S().told[id] ? HEARTS[id].keep : '');

  /* ---------- chapters ---------- */
  /* when: its time has come; go: what happens; ask: the question it leaves; by: which chapter answers it, with: how */
  const early = () => $('modal').hidden && !fadeAction && !arranging && !decorZone;
  const CHAPTERS = {
    shadow: {
      when: () => early() && player.on === 'ship' && !player.room && DAY.state.seen.harvest && Math.abs(ship.v) > 150 && TIDE.openness() > 0.6 && !WILD.L.some(o => o.k === 'whale'), // prettier-ignore
      go() {
        WILD.call('whale');
        SOUND.play('horn', { vol: 0.3, pitch: 0.45 });
        toast('Something passes under the boat. It takes a long time to pass.', 5);
      },
      ask: 'What swam under the boat?',
    },
    penny: {
      when: () => early() && DAY.state.n >= 2 && world.hour < 14 && !player.room && DAY.state.seen.harvest,
      go: () =>
        DAY.open(
          `<h2>${DAY.icon('bottle')} Post, on the railing</h2><p>“I carry the mail and the crates. You sleep late, so I leave this here. The harbor used to pin its wishes on the board by the pump. It has been empty since Wren left, and I am tired of looking at one mitten. I pinned up two. Go and read them.”</p><p>“P.S. Tobi mends your kitchen but will not set foot on your boat. Otto has to carry everything. Do not ask me why. Ask him, some day.”</p><p class="sig">Penny, mail boat</p>`, // prettier-ignore
          null,
          'I will have a look',
        ),
      ask: 'Why does Tobi never come aboard?',
      by: 'why_tobi',
      with: 'He was three days adrift the night the lamps went out. It is not the boat.',
    },
    map: {
      when: () => early() && DAY.state.n >= 3 && DAY.state.kitchen === 3 && DAY.state.pip.st === 3 && world.hour < 12,
      go() {
        SOUND.play('scratch');
        DAY.open(
          `<h2>Pip has been digging</h2><div class="find">${DAY.icon('map', 96)}</div><p>He drags it over the boards and lets go at your feet, very pleased. Half a map, torn down the middle, in Grandpa’s hand. A key is tied to it, and one word on the label: “Gullrest.”</p>`,
          null,
          'Good crab',
        );
      },
      ask: 'Where is the other half of the map?',
    },
    song: {
      when: () => false, // Salma tells it: see speaks()
      ask: 'Who sings under the Breakwater cliff?',
    },
  };
  /* what somebody has to tell before anything else: true if he did */
  function speaks(q) {
    if (talk) return true;
    if (wants(q.id)) return heart(q.id);
    if (q.id === 'salma' && DAY.state.page && !did('song') && DAY.state.n >= 4 && FRIENDS.rec('salma').met) {
      play(
        [
          ['salma', 'You sail past the Breakwater? Then listen, when the engine is off.'],
          ['salma', 'Two fishermen sat here last night. They say somebody sings under the cliff.'],
          { pick: [['What does it sound like?', [['salma', 'One says like a door. The other says like his mother. They had the same soup.']]], ['The wind, maybe?', [['salma', 'Maybe. Wind does not stop when you row closer.']]]] }, // prettier-ignore
          ['salma', 'I do not believe everything I hear. I only remember it.'],
        ],
        { who: q, end: () => done('song') },
      );
      return true;
    }
    return false;
  }

  /* the logbook's page of questions */
  function page() {
    const L = Object.entries(CHAPTERS).filter(([k]) => did(k));
    if (!L.length) return '<p class="quote">Nothing to wonder about yet. Give it a day.</p>';
    return `<ul class="asks">${L.map(([k, q]) => `<li class="${q.by && did(q.by) ? 'ok' : ''}"><b>${q.ask}</b>${q.by && did(q.by) ? `<br><small>${q.with}</small>` : ''}</li>`).join('')}</ul>`;
  }
  /* what the star on the screen says once the first page is done, or null */
  function goal() {
    if (!DAY.state.page) return null;
    if (!did('song') && DAY.state.n >= 4)
      return DAY.stallOpen()
        ? 'Salma has heard something. Ask her'
        : 'Salma has heard something. Her stall opens at 17:00';
    const id = Object.keys(HEARTS).find(wants);
    if (id) return `${FRIENDS.name(id)} would like to talk, ${PEOPLE.where(id)}`;
    return BOARD.goal();
  }
  /* an old voyage, far into the story, gets one chapter a day and not all at once */
  let last = 0;
  function update() {
    if (talk) {
      if (talk.who) Object.assign(talk.who, { pause: Math.max(talk.who.pause, 0.5), face: player });
      const on = pressed.act || pressed.jump;
      clearPressed(); // the key that ends a talk does nothing else
      if (on && !talk.pick) next();
      return;
    }
    if (HERO.busy() || PIP.showing) return;
    for (const [k, q] of Object.entries(CHAPTERS))
      if (!did(k) && (k === 'shadow' || last !== DAY.state.n) && q.when()) {
        if (k !== 'shadow') last = DAY.state.n;
        done(k);
        q.go();
        updateHud();
        return;
      }
  }
  el().onclick = tap;
  return {
    play,
    tap,
    speaks,
    wants,
    memory,
    page,
    goal,
    update,
    did,
    since,
    HEARTS,
    CHAPTERS,
    /* another voyage, another moment */
    fresh() {
      last = 0;
      if (talk) {
        talk = { beats: [] };
        stop();
      }
    },
    get talking() {
      return !!talk;
    },
    get asking() {
      return !!talk?.pick;
    },
  };
})();
