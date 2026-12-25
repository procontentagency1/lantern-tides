/* Friendship: hearts, gifts, what each one likes, and the page with everybody's card. The numbers are those of Stardew Valley (docs/PEOPLE.md, part 2):
   one heart is 250 points, ten hearts at most; the first talk of a day gives 20; a day without a word takes 2, unless all ten are full.
   One gift a day and two a week each. Hearts can go down, but nothing that was won is taken away.
   What is kept: DAY.state.folk[id] = { met, day, n, said (js/town-talk.js), p: points, hi: day of the last talk, gift: day of the last gift,
   wk: [week, gifts in it], likes: { item: level } as far as he knows them } */
'use strict';
const FRIENDS = (() => {
  const HEART = 250,
    MOST = 10,
    TALK_POINTS = 20,
    FUN = 10, // something enjoyed side by side
    AWAY = 2,
    WEEKLY = 2,
    SECOND = 10; // on top, for the second gift of a week
  const LEVEL = { love: 80, like: 45, ok: 20, meh: -20, no: -40 };
  const LIKES = { love: 'Loves', like: 'Likes', ok: 'Takes it kindly', meh: 'Does not care for', no: 'Cannot stand' };
  /* Everybody with hearts. What is not named here goes by OTHERS. at: what a number of hearts brings (only what is built) */
  const WHO = {
    marisol: {
      love: ['stew', 'soup'],
      like: ['clam', 'chowder', 'broth', 'salad', 'mushroom', 'radish', 'potato', 'tulip', 'berry', 'custard'],
      meh: ['wood', 'log'],
      no: ['scrap'],
      at: { 3: 'She pays a tenth more for what the sea gives.' },
    },
    tobi: {
      love: ['glass', 'log'],
      like: ['wood', 'scrap', 'broth', 'stew', 'nut', 'egg', 'custard'],
      meh: ['lettuce', 'radish'],
      no: ['salad'],
      at: { 3: 'His wood, his scrap, and his furniture cost a fifth less.' },
    },
    salma: {
      name: 'Salma',
      love: ['radish', 'mushroom'],
      like: ['posy', 'clam', 'kelp', 'potato', 'lettuce', 's_radish', 'pea', 'tulip', 'egg', 'cauliflower', 'moonbean'],
      meh: ['wood', 'log'],
      no: ['scrap'],
    },
    mira: {
      love: ['lettuce', 'clam'],
      like: ['nut', 'kelp', 'mushroom', 'posy', 'wood', 'radish', 'pea', 'moonbean', 'berry', 'egg'],
      meh: ['chowder', 'stew'],
      no: ['scrap'],
    },
    edda: {
      love: ['broth', 'feather'],
      like: ['posy', 'goldleaf', 'soup', 'lettuce', 'glass', 'stew', 'tulip', 'cauliflower', 'berry', 'custard'],
      meh: ['clam', 'wood', 'log'],
      no: ['scrap'],
    },
    bas: {
      love: ['clam', 'nut', 'custard'],
      like: ['glass', 'feather', 'wood', 'soup', 'log'],
      meh: ['lettuce', 'broth'],
      no: ['salad'],
    },
    kiki: {
      love: ['feather', 'chowder', 'goldleaf'],
      like: ['glass', 'clam', 'soup', 'scrap', 'stew', 'berry', 'custard'],
      meh: ['kelp', 'lettuce'],
      no: ['broth'],
    },
  };
  const OTHERS = k =>
    k === 'dew' ? 'love' : DAY.ITEMS[k].dish ? 'like' : k === 'kelp' || k === 'scrap' ? 'meh' : 'ok';
  /* what they say to a gift. A line of its own for one thing goes first */
  const SAYS = {
    marisol: {
      love: ['Oh, you. Sit. No, you sit. I am going to eat this very slowly.', 'You remembered. I shall pretend I have something in my eye.'], // prettier-ignore
      like: ['For me? Then you leave with an orange. That is the rule.', 'Look at that. I had only just decided today was dull.'], // prettier-ignore
      ok: ['Thank you, dear. I will find the right shelf for it.', 'That is kind. I will not ask what I am to do with it.'], // prettier-ignore
      meh: ['Oh. It is... heavy. I shall put it somewhere. Else.', 'Wood. For the counter Tobi built. He will be jealous.'], // prettier-ignore
      no: ['Rust, on my table. You are lucky I like you.'],
      posy: 'Flowers! For the counter. No, for upstairs. ...No. The counter. Everybody should see.',
      clam: 'Still talking of the sea, this one. Lovely. Off to the cold shelf.',
      soup: 'Radish soup. Wren burned his every time. Do not tell him I said so.',
    },
    tobi: {
      love: ['Hm.  That goes on the windowsill. The good one.', 'You could have sold that. ...Hm. Thank you.'],
      like: ['Useful. Good.', 'Hm. Somebody raised you right.'],
      ok: ['Hm. All right.', 'I will find a nail for it.'],
      meh: ['Leaves. Rusty might want it.', 'Hm. It is very... green.'],
      no: ['Cold leaves in a bowl. What did I do to you?'],
      glass: 'Look what the sea did with a bottle. Took its time. That is the trick.',
      log: 'Straight grain. No knots. Hear that? ...I could knock on this all day.',
      scrap: 'Everybody else calls that rubbish. Hm. Not in here.',
    },
    salma: {
      love: ['Now that is worth lighting the big pot for.', 'You picked this with me in mind. The soup will know it too.'], // prettier-ignore
      like: ['Good. Supper has just become longer.', 'Give it here before I start crying into the onions.'], // prettier-ignore
      ok: ['Somebody taught you to come with full hands. Good.', 'I will think of a pot for it. There is always a pot.'], // prettier-ignore
      meh: ['Wet wood, beside my soup. Put it down there. Further.', 'I do not cook that. Yet.'],
      no: ['I will not ask where this has been.'],
      radish: 'A fresh one. Hear it snap? That is the sound of spring.',
    },
    mira: {
      love: ['Oh. For him? For me? ...For us, then. Thank you.', 'You brought exactly this. You listen, don’t you.'], // prettier-ignore
      like: ['I know somebody who will sleep on this for a week.', 'That is kind. Slowly. ...There. Now he has seen it, too.'], // prettier-ignore
      ok: ['Thank you. I will find out who likes it.', 'It is quiet. I like that in a thing.'],
      meh: ['It smells very... far. I will leave it by the door.', 'Hot things make him nervous. I will eat it outside.'], // prettier-ignore
      no: ['It rattles. We do not rattle here. I am sorry.'],
      feather: 'She lost this by herself, didn’t she? Good. Then I may be glad about it.',
      kelp: 'For the nest box. It is as soft as it looks. Feel.',
    },
    edda: {
      love: ['Well. You do have manners. I had begun to give up on boats.', 'I shall write the date of this down. In ink.'], // prettier-ignore
      like: ['Very proper. Wren brought me a pebble once. A pebble.', 'Thank you. You may carry my basket as far as the post.'], // prettier-ignore
      ok: ['How thoughtful. I will find out what it is.', 'One says thank you. So: thank you.'],
      meh: ['I am seventy-one. What am I to do with this, child?', 'Perhaps Tobi has a corner for it.'],
      no: ['Is it finished falling apart, or does it want an audience?'],
      posy: 'From the bed by the fountain. I water it on Thursdays. I did not think anyone knew.',
      feather: 'Woodpecker. The third stripe is always crooked. I shall write with it.',
      broth: 'Warm, plain, and on time. If only people were like that.',
    },
    bas: {
      love: ['For ME? To keep? For always, or until supper?', 'I am going to show the Admiral. She has never seen one.'], // prettier-ignore
      like: ['It fits in my pocket! Nearly! It fits in my hat!', 'I have a thing for you too. It is a secret. It is a button.'], // prettier-ignore
      ok: ['Thank you. I will give it a name. Gerald.', 'What does it do? ...Oh. I like that.'],
      meh: ['It is a leaf you can eat. I know about those. No thank you.', 'I will plant it. Then it is far away.'],
      no: ['That is only garden with a spoon.'],
      clam: 'If I plant it, there is a beach on Friday. I will let you know.',
      nut: 'There is a whole tree in there? Folded up? How does it breathe?',
    },
    kiki: {
      love: ['YES. This makes me faster. I can feel it already.', 'You win today. Only today. I am writing it down.'], // prettier-ignore
      like: ['I wanted one before Bas knew he wanted one.', 'Quick, before he sees! ...Too late. We will share. Mostly.'], // prettier-ignore
      ok: ['How far do you think I can throw it? Not that I would.', 'Thanks! Bye! Thanks!'],
      meh: ['It is slow food. You can tell by the colour.', 'Bas will take it. He takes everything. He is nice like that.'], // prettier-ignore
      no: ['Soup with nothing in it. Somebody ate the good part!'],
      feather: 'A FEATHER. Everybody knows feathers are the fast part of a bird.',
    },
  };
  /* the neighbours have no hearts yet: they look at it, and give it back */
  const KEEPS = {
    pell: 'Good hands bring things. Put it in your own boat, though. Mine is full of rope.',
    otto: 'Very fine! But my arms are full. My pockets, too. And my hat.',
    ivy: 'Oh, it suits you much better. Keep it near a window.',
    percy: 'A gift? I should have to fill in form nine. Keep it, please, keep it.',
    rosa: 'Put that away, you. In here it is me who hands things over.',
  };

  const rec = id => (DAY.state.folk[id] ??= { met: 0, day: 0, n: 0, said: {} }),
    has = id => id in WHO,
    name = id => WHO[id]?.name || TOWNSFOLK[id].name,
    hearts = id => Math.floor((rec(id).p || 0) / HEART),
    at = (id, n) => hearts(id) >= n,
    level = (id, k) => Object.keys(LEVEL).find(l => WHO[id][l]?.includes(k)) || OTHERS(k),
    weekNow = () => Math.floor((DAY.state.n - 1) / 7),
    inWeek = f => (f.wk?.[0] === weekNow() ? f.wk[1] : 0);

  /* ---------- hearts that rise over a head ---------- */
  const rising = [];
  const rise = (k, x, y, n = 1) => {
    for (let i = 0; i < n; i++) rising.push({ k, x: x + (i - (n - 1) / 2) * 17, y: y - (i % 2) * 7, t: -i * 0.13 });
  };
  function add(id, d) {
    const f = rec(id),
      was = hearts(id);
    f.p = Math.max(0, Math.min(MOST * HEART, (f.p || 0) + d));
    if (hearts(id) <= was) return false;
    SOUND.play('goal');
    toast(`${name(id)} is glad you are here. ${hearts(id)} heart${hearts(id) > 1 ? 's' : ''}.`, 4);
    return true;
  }
  /* spoken to. The first word of a day counts */
  function hello(id) {
    if (!has(id)) return;
    const f = rec(id);
    if (f.hi === DAY.state.n) return;
    f.hi = DAY.state.n;
    if (!LINES[id]) f.met ||= DAY.state.n; // the others count as met once they have said their first line
    add(id, TALK_POINTS);
  }
  /* they enjoyed something side by side (js/park.js). Once a day for each. true: it was the first time today */
  function share(q) {
    const f = rec(q.id);
    if (!f.met || f.fun === DAY.state.n) return false;
    f.fun = DAY.state.n;
    if (has(q.id)) {
      add(q.id, FUN);
      rise('heart', q.x, 452 - (q.high || 0));
      SOUND.play('soft');
    }
    saveGame();
    return true;
  }
  const learn = (id, k) => (rec(id).likes ??= {})[k] = level(id, k); // prettier-ignore

  /* what the hero can do with the thing in his hand beside this person: { id, name, x }. null: nothing, he only talks */
  function offer(q) {
    const note = BOARD.offer(q);
    if (note) return note;
    const k = BAG.held(),
      f = rec(q.id);
    if (!k || !f.met) return null;
    const thing = DAY.ITEMS[k].n.toLowerCase(),
      y = 452;
    if (KEEPS[q.id]) return { s: `Show ${q.name} the ${thing}`, act: 'offer', f: () => say(q, KEEPS[q.id]) };
    if (!has(q.id) || f.gift === DAY.state.n || inWeek(f) >= WEEKLY) return null;
    return {
      s: `Give ${q.name} the ${thing}`,
      act: 'offer',
      f: () => {
        if (!DAY.has(k)) return;
        const l = level(q.id, k),
          story = DAY.favour(q.id, k); // the dish the logbook asks for is a gift as well
        if (!story) DAY.take(k);
        f.gift = DAY.state.n;
        f.wk = [weekNow(), inWeek(f) + 1];
        learn(q.id, k);
        hello(q.id);
        const up = add(q.id, LEVEL[l] + (f.wk[1] === WEEKLY && LEVEL[l] > 0 ? SECOND : 0));
        if (LEVEL[l] > 0) rise('heart', q.x, y - 26, l === 'love' ? 3 : l === 'like' ? 2 : 1);
        if (!up) SOUND.play(l === 'love' ? 'dish' : LEVEL[l] > 0 ? 'soft' : 'wood');
        BAG.drawBelt();
        if (story) story();
        else {
          const L = SAYS[q.id];
          say(q, L[k] || L[l][(DAY.state.n + k.length) % L[l].length]);
        }
        saveGame();
        updateHud();
      },
    };
  }
  /* by courier (js/bird.js): the same rules, six tenths of the points, and the answer comes back with her */
  const BY_AIR = 0.6;
  const mayGive = id => has(id) && rec(id).met && rec(id).gift !== DAY.state.n && inWeek(rec(id)) < WEEKLY;
  function sent(id, k) {
    if (!mayGive(id) || !DAY.has(k)) return null;
    const f = rec(id),
      l = level(id, k),
      L = SAYS[id];
    DAY.take(k);
    f.gift = DAY.state.n;
    f.wk = [weekNow(), inWeek(f) + 1];
    learn(id, k);
    add(id, Math.round(LEVEL[l] * (LEVEL[l] > 0 ? BY_AIR : 1)));
    BAG.drawBelt();
    return { love: l === 'love', says: L[k] || L[l][(DAY.state.n + k.length) % L[l].length] };
  }
  /* the stew, given across the counter */
  function feasted() {
    const f = rec('marisol');
    f.gift = DAY.state.n;
    f.wk = [weekNow(), inWeek(f) + 1];
    learn('marisol', 'stew');
    add('marisol', LEVEL.love);
  }
  /* who is one of the townspeople answers with a gesture, Salma from behind her pots */
  /* now and then somebody calls him by his name: once in five times, and never in a long sentence */
  let calls = 3;
  function called(s) {
    const n = OPENING.name();
    if (!n || ++calls % 5 || s.includes(n) || s.length + n.length > 86) return s;
    return `${n}! ${s}`;
  }
  function say(q, s) {
    s = PIP.named(called(s));
    const sec = Math.max(3.5, 2 + s.length * 0.055),
      p = PEOPLE.who(q.id);
    if (p) {
      PEOPLE.greet(p);
      PEOPLE.speak(p, s, sec);
    } else speech = { x: q.x, y: 440, s, t: sec, who: 1 };
  }
  /* a night went by: whoever heard nothing from him yesterday */
  function dawn() {
    for (const id in WHO) {
      const f = DAY.state.folk[id];
      if (f?.p && f.p < MOST * HEART && f.hi !== DAY.state.n - 1) f.p = Math.max(0, f.p - AWAY);
    }
  }

  /* ---------- everybody's card, in the logbook ---------- */
  const row = n =>
    `<span class="hearts" aria-label="${n} of ${MOST} hearts">${Array.from({ length: MOST }, (_, i) => DAY.icon(i < n ? 'heart' : 'hollow', 20)).join('')}</span>`; // prettier-ignore
  const face = (id, z) =>
    PEOPLE.who(id)
      ? `<canvas data-face="${id}" width="${z * 2}" height="${z * 2}" style="width:${z}px;height:${z}px"></canvas>`
      : DAY.icon('chowder', z);
  function card(id) {
    const f = rec(id);
    if (!f.met) return DAY.about(id, 'You have not met yet.', '', '', 'Somebody at the harbor', face(id, 74));
    const L = Object.entries(f.likes || {}),
      told = ['love', 'like', 'meh', 'no']
        .map(l => [l, L.filter(q => q[1] === l).map(q => q[0])])
        .filter(q => q[1].length)
        .map(([l, K]) => `<p class="taste"><small>${LIKES[l]}</small>${K.map(k => DAY.icon(k, 26)).join('')}</p>`)
        .join(''),
      next = Object.entries(WHO[id].at || {}).map(
        ([n, s]) => `<p class="taste"><small>${at(id, +n) ? '' : `At ${n} hearts: `}${s}</small></p>`,
      ),
      where = PEOPLE.where(id);
    return `<div class="about person">${face(id, 74)}<div><h3>${name(id)}</h3><small>Now ${where}</small></div>${row(hearts(id))}<div class="bio">${STORY.memory(id) ? `<p class="quote">${STORY.memory(id)}</p>` : ''}${told || '<p class="taste"><small>Listen, or give something, and you find out what is liked.</small></p>'}${next.join('')}<p class="taste"><small>${f.gift === DAY.state.n ? 'Had a gift today' : 'No gift today yet'} · ${inWeek(f)} of ${WEEKLY} this week</small></p></div></div>`;
  }
  const page = () => {
    const L = Object.keys(WHO).map(id => ({
      k: id,
      name: rec(id).met ? name(id) : 'Somebody',
      dim: !rec(id).met,
      art: face(id, 48),
    }));
    return DAY.shelf('journal', L, card);
  };

  const telling = q => player.on === 'land' && !STORY.talking && Math.abs(q.x - player.x) < viewW && PEOPLE.outside(q) && STORY.wants(q.id); // prettier-ignore
  function update(dt) {
    for (let i = rising.length; i--; ) if ((rising[i].t += dt) > 1.5) rising.splice(i, 1);
  }
  function draw(c) {
    /* somebody has something to say: a heart in a bubble over the head */
    for (const q of PEOPLE.lives)
      if (telling(q)) {
        const y =
          440 +
          (1 - FOLK_ART[q.id].look.size) * 118 -
          (Math.abs(q.x - player.x) < 90 ? 34 : 0) +
          (calm ? 0 : Math.sin(time * 2.4) * 2); // over the sign, when he stands there
        c.fillStyle = '#fff6dc';
        c.strokeStyle = '#4a2c1f';
        c.lineWidth = 1.6;
        c.beginPath();
        c.ellipse(q.x, y, 14, 12, 0, 0, 7);
        c.stroke();
        c.fill();
        DAY.pic(c, 'heart', q.x, y, 18);
      }
    for (const o of rising) {
      if (o.t < 0) continue;
      const k = Math.min(1, o.t / 0.3),
        z = 21 * (calm ? 1 : k < 1 ? 1.25 * Math.sin(k * 1.9) + 0.02 : 1);
      c.globalAlpha = Math.min(1, (1.5 - o.t) * 2.2);
      DAY.pic(c, o.k, o.x + (calm ? 0 : Math.sin(o.t * 3 + o.x) * 2.5), o.y - 34 * (1 - (1 - o.t / 1.5) ** 2), z);
      c.globalAlpha = 1;
    }
  }
  return {
    name,
    WHO,
    SAYS,
    KEEPS,
    LEVEL,
    HEART,
    level,
    hearts,
    at,
    add,
    hello,
    share,
    learn,
    offer,
    mayGive,
    sent,
    feasted,
    dawn,
    page,
    name,
    rising,
    rise,
    say,
    calls: () => PEOPLE.lives.some(telling),
    /* one of them is right here: then Pip waits his turn */
    calling: () => PEOPLE.lives.some(q => Math.abs(q.x - player.x) < 80 && telling(q)),
    update,
    draw,
    rec,
  };
})();
