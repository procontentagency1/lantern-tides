/* WHAT THE TOWN SAYS. One touch, one short line (90 letters at most). A line may have conditions; the one that fits the moment most closely wins,
   and nobody says the same thing twice within a week. How the people think and talk: docs/PEOPLE.md. Every line here is our own.

   conditions   at: a quarter (QUARTERS in js/town-life.js) · h: [from, to] · near: who stands beside him · holds: what is in his hands
                k: how far the kitchen is (0 broken, 3 done), k0: still broken · gift: Marisol had her stew · page: Salma cooks again
                pip: Pip is a friend · crop: harvested today · n: from which day on · coins: at least so many */
'use strict';

const LINES = {
  marisol: {
    first: 'You stand like Wren. As if the floor might move. Coffee?',
    say: [
      ['Seeds before noon, gossip after. I run a strict shop.'],
      ['That bench has heard more secrets than I have. And I have heard plenty.'],
      ['Eaten yet? That was not a question. Here, smell this orange.'],
      ['Tobi says he hates my coffee. He is on his third cup.'],
      ['First customer gets the good smile. After that it is only business.', { h: [6, 10] }],
      ['Nearly seven. My feet closed an hour ago. The shop is still thinking.', { h: [17.5, 19] }],
      ['The shop is shut. I am not. Stand here a minute.', { h: [19, 26] }],
      ['A boat with a cold stove is only a box. See Tobi. Tell him I sent you.', { k0: 1 }],
      ['I smelled soup from your boat. I just stood there like a fool.', { k: 3 }],
      ['That stew. I had two bowls and licked the spoon. Tell nobody.', { gift: 1 }],
      ['Salma’s lamps are on again. I counted them twice, like money.', { page: 1 }],
      ['Otto carries four crates and will not ask for a hand. Look at him.', { near: 'otto' }],
      ['Edda pays in exact coins and exact opinions.', { near: 'edda' }],
      ['Something with claws waved at me from your deck. I waved back.', { pip: 1 }],
      ['Your pockets jingle. Careful, Kiki hears that from the far end.', { coins: 300 }],
    ],
    aside: ['Oranges! Round ones!', 'Now who moved my broom?', 'Lemons today. Real ones.'],
  },
  tobi: {
    first: 'Hm. Wren’s boat. She was quieter with him.',
    say: [
      ['Wood tells you. People mostly don’t.'],
      ['Measure twice. Drink the coffee. Measure again.'],
      ['Marisol’s coffee is terrible. When does she open?'],
      ['Good light. Don’t waste it on talking.', { h: [6, 9.5] }],
      ['Hands are done. Head is still sawing.', { h: [17, 26] }],
      ['Ninety-one steps. Eleven are good. I know them by name.', { at: 'steps' }],
      ['Heard you pull that tarp. Good. That is what it is for.', { k: 3 }],
      ['Looking at your hull. Not worried. Just looking.', { at: 'boat' }],
      ['She sits a finger lower at the stern. Books, is it?', { at: 'boat', n: 3 }],
      ['The boy asked if glue has feelings. Been thinking about it since.', { near: 'bas' }],
      ['Percy wants the steps done by Friday. Which Friday, I said.', { near: 'percy' }],
      ['Salma fed me a whole winter. I never said thank you. Hm.', { page: 1 }],
      ['Your crab took a nail. Left a shell. Fair.', { pip: 1 }],
    ],
    aside: ['Hm.', 'Who uses a nail here. A nail.', 'Straight. Nearly.'],
  },
  edda: {
    first: 'You have your grandfather’s ears. He did not use them much either.',
    say: [
      ['Seventy-one years on this quay, and the pigeons still do not greet me.'],
      ['Wren still owes me a book. I have stopped charging by the day.'],
      ['Sit straight. The sea is looking.'],
      ['Percy plays the same waltz every night. Last night he found the ending.'],
      ['I am here early, before everyone’s thumbs have been on the oranges.', { at: 'shop' }],
      ['This bench is two planks younger than I am.', { at: 'square' }],
      ['At three I walk. The quay would worry otherwise.', { h: [15, 18] }],
      ['Ivy gives away half her flowers and calls it a shop.', { near: 'ivy' }],
      ['Bas reads the last page first. He says it saves worrying.', { near: 'bas' }],
      ['Smoke from Wren’s chimney. I had to sit down, and I was already sitting.', { k: 3 }],
      ['Salma’s lamps are lit. I shall be out late. Half past seven, at least.', { page: 1 }],
      ['There is a crab on your boat with better posture than Percy.', { pip: 1 }],
      ['You come back every day. He always said he would.', { n: 4 }],
    ],
    aside: ['That gull stands very well.', 'In my day this quay was quieter. It was dull.', 'Hm. Dust.'],
  },
  otto: {
    first: 'Welcome to the quay! I am Otto. Mind the third stone. No, the other third.',
    say: [
      ['Penny’s mail boat is late, so I carry everybody else’s things.'],
      ['Heavy? No. It only looks heavy because I am sweating.'],
      ['I live over the post office. The clock and I have stopped arguing.'],
      ['If you ever move a piano, do not ask me. Well. Ask me twice.'],
      ['Cannot wave, arms are full. Imagine I waved. Bigger than that.', { holds: 'crate' }],
      ['Marisol weighs the oranges. I weigh the crates. Very different work.', { at: 'shop' }],
      ['Lunch is the one thing I put down carefully.', { h: [12, 14] }],
      ['Evening! My shoulders have gone home already.', { h: [17, 26] }],
      ['Rosa makes mine in the soup bowl. Cups are for other people, she says.', { near: 'rosa' }],
      ['Your boat smells like supper. Need anything carried? Slowly? Past the stove?', { k: 3 }],
      ['I carried Salma’s pots back down the quay. Lightest load of my life.', { page: 1 }],
      ['Your crab carries his whole house. I respect that.', { pip: 1 }],
    ],
    aside: ['Coming through! Slowly!', 'Up she goes.', 'Left foot. Right foot. That is all it is.'],
  },
  ivy: {
    first: 'Oh! A garden with a boat under it. I’m Ivy. I have been admiring it all day.',
    say: [
      ['The blossom tree sells nothing. It is still my best colleague.'],
      ['Red for sorry, yellow for hello. White if you forgot and need it today.'],
      ['I talk to seedlings. They are very good at not interrupting.'],
      ['Water the feet, not the hats. That goes for most of us.', { holds: 'can' }],
      ['Smell this one. No, the small one. The big ones only look busy.', { holds: 'flowers' }],
      ['Edda says I give too much away. Then she takes two.', { near: 'edda' }],
      ['Somebody in that house waters the window box at night. I say nothing.', { at: 'mira' }],
      ['Herbs like a window over a stove. You have both now.', { k: 3 }],
      ['There is earth under your nails. It suits you.', { crop: 1 }],
      ['The yellow ones are closing. They have never once been late to bed.', { h: [17, 26] }],
      ['Does your crab eat petals? I ask for my tulips.', { pip: 1 }],
      ['I put flowers on Salma’s counter. She moved them next to the best bowl.', { page: 1 }],
    ],
    aside: ['There you are, little one.', 'Who sat on the daisies?', 'Drink up.'],
  },
  percy: {
    first: 'Percy, Beacon Guild. Have you an appointment? No? Splendid. Nobody has.',
    say: [
      ['Form eleven is for lamps. Form twelve is for finding form eleven.'],
      ['A busy day at the Guild. I have sharpened every pencil.'],
      ['The tower has one hundred and four steps. I keep a cushion on the fiftieth.'],
      ['The hall opens when there is a light to write down. The page is ready.', { at: 'guild' }],
      ['Lunch is from twelve to one. At one minute past I feel guilty.', { h: [12, 14] }],
      ['In the evening I play the piano. The neighbours are very brave.', { h: [16, 26] }],
      ['Tobi says the steps will be done on Friday. He did not say which.', { near: 'tobi' }],
      ['Rosa writes nothing down, and it all arrives. I find it frightening.', { near: 'rosa' }],
      ['A working stove! We have a box for stoves. It has been so empty.', { k: 3 }],
      ['One page of that logbook is done. I climbed the tower without the cushion.', { page: 1 }],
      ['Is the crab crew or cargo? It changes the form entirely.', { pip: 1 }],
      ['Day four, five, more? Forgive me. I count people who stay.', { n: 4 }],
    ],
    aside: ['…forty-one, forty-two, forty-two…', 'Where is my pencil? Ah. Ear.', 'Chin up, lamp. Any day now.'],
  },
  rosa: {
    first: 'You are new, so the first cup is mint. I’m Rosa. Everyone’s first is mint.',
    say: [
      ['Tea takes its time here. So does Percy.'],
      ['The kettle hums in G. Percy checked.'],
      ['They come for the tea and stay because my stools are hard to get out of.'],
      ['If somebody sits and says nothing, I pour and say nothing. It works.'],
      ['Water from the pump, before the pigeons wake. That is the whole secret.', { h: [6, 9.5] }],
      ['Last kettle. It always tastes a little of evening.', { h: [16.5, 26] }],
      ['He counts his sugar out loud. Two. It is always two.', { near: 'percy' }],
      ['Otto drinks from the soup bowl. I have stopped fighting it.', { near: 'otto' }],
      ['So you have a stove now. Come by anyway. Soup is not tea.', { k: 3 }],
      ['Salma has the evenings, I have the mornings. The quay never goes cold.', { page: 1 }],
      ['Your crab climbed a stool and waited his turn. Kiki could learn from him.', { pip: 1 }],
    ],
    aside: ['Kettle is on.', 'Mint today.', 'Mind, it is hot. It is always hot.'],
  },
  bas: {
    first: 'I’m Bas. I want to ride the boat too! Not far. Only to the end of the sea.',
    say: [
      ['This is the Admiral. She is a boat and also my friend.'],
      ['I did not put a sticker on your door. Which door? No door.'],
      ['Crabs walk sideways because forwards is too easy.'],
      ['If you plant a shell you get a beach. It takes a while.'],
      ['Kiki let me win again. She thinks I don’t see it. Don’t say.', { near: 'kiki' }],
      ['Your boat has a ladder AND a chimney. That is nearly a castle.', { at: 'boat' }],
      ['Mum gets up when the sun gets tired. Then it is breakfast and supper.', { h: [15.5, 26] }],
      ['Tobi says glue has no feelings. He had to think first.', { near: 'tobi' }],
      ['It smells like soup on your boat. I was just standing here. By accident.', { k: 3 }],
      ['That’s my mum’s stall! It has as many lamps as I have teeth. Nearly.', { page: 1 }],
      ['Does Pip have a mum? He can share mine. After four.', { pip: 1 }],
    ],
    aside: ['Ahoy, pigeon.', 'Splash. Splash. Land!', 'The Admiral wants to go home. No she doesn’t.'],
  },
  kiki: {
    first: 'I’m Kiki. Race you to the pump! Ready, set, I won.',
    say: [
      ['Rule one: I start. Rule two: I count. Rule three is secret.'],
      ['I am older than Bas. Four minutes. That is a lot when you are waiting.'],
      ['Nobody has beaten my record for standing still. It is nine.'],
      ['Pigeons only respect speed.', { at: 'square' }],
      ['Bas is slow on purpose, I think. He looks at everything.', { near: 'bas' }],
      ['How fast does she go? Faster than me? Show me. Tomorrow. I am busy.', { at: 'boat' }],
      ['Mum works at night. I am training for it. I got to nine o’clock.', { h: [15.5, 26] }],
      ['Edda says don’t run. So I walk very, very quickly.', { near: 'edda' }],
      ['If you need a taster: I am fast, and I am honest.', { k: 3 }],
      ['Mum sings when she cooks now. We pretend to sleep so she keeps going.', { page: 1 }],
      ['I raced your crab. He went sideways, so nobody knows who won.', { pip: 1 }],
    ],
    aside: ['I won!', 'Again! Again!', 'You blinked. I saw it.'],
  },
};

/* Two who stand together. The first name begins; the lines take turns. A third part, if there is one, holds conditions */
const DUETS = [
  ['tobi marisol', ['Your shelf is crooked.', 'You built it.', 'Hm. The floor is crooked.']],
  ['marisol tobi', ['Sugar?', 'No.', 'You always say no.', 'And you always put it in.']],
  ['edda marisol', ['These are smaller than last week.', 'You said that last week.', 'And I was right.']],
  ['marisol edda', ['How is the knee?', 'Older than the other one.']],
  ['otto marisol', ['Where do you want the crates?', 'Where is your back?', 'Behind me, I hope.']],
  ['marisol otto', ['Did you eat?', 'I smelled your oranges. Does that count?', 'It does not. Sit.']],
  ['ivy edda', ['White or yellow today?', 'Which is cheaper?', 'They are free, Edda.', 'Then both.']],
  ['edda ivy', ['That one is drooping.', 'She is resting.', 'So am I. Nobody waters me.']],
  ['percy rosa', ['Is this the usual?', 'It is the usual.', 'It tastes new.', 'You came on time.']],
  ['rosa otto', ['Soup bowl?', 'Soup bowl.']],
  ['otto percy', ['There was a form on my crate.', 'There was a crate on my form.', 'Swap?']],
  ['edda percy', ['You found the ending last night.', 'You heard that?', 'The whole house heard it. Well done.']],
  ['edda rosa', ['Too hot.', 'Wait a little.', 'At my age one asks for warm.']],
  ['rosa ivy', ['Mint?', 'Is that from my pot?', 'It was leaning over. It wanted to come.']],
  ['kiki bas', ['First one to the bench is captain!', 'What is the second one?', 'The other captain.']],
  ['bas kiki', ['Do pigeons know us?', 'They know me. I am the fast one.', 'They sit down when I come.']],
  ['bas tobi', ['Does glue have feelings?', 'No.', 'Are you sure?', 'Hm.']],
  ['ivy tobi', ['You stepped around the daisy.', 'It was in the way.', 'You stepped around it, Tobi.', 'Hm.']],
  ['bas ivy', ['Is this flower taken?', 'It is yours if you know its name.', 'Gerald.']],
  ['tobi edda', ['Third step still wobbles.', 'I know. I have been meaning to tell you since spring.']],
  ['otto tobi', ['Second bowl?', 'Third.', 'I did not see a second.', 'Hm.'], { page: 1 }],
  ['marisol tobi', ['You are smiling.', 'It is the steam.'], { page: 1 }],
];

/* ---------- who says what now ---------- */
const TALK = (() => {
  const WEEK = 7;
  const known = id => (DAY.state.folk[id] ??= { met: 0, day: 0, n: 0, said: {} });
  const key = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36); // a line is remembered by its words, so rows can move
  const TEST = {
    at: (v, q) => PEOPLE.quarter(q.x) === v,
    h: ([a, b]) => world.hour >= a && world.hour < b,
    near: (v, q) => PEOPLE.lives.some(o => o.id === v && PEOPLE.outside(o) && Math.abs(o.x - q.x) < 130),
    holds: (v, q) => q.hold === v,
    k: v => DAY.state.kitchen >= v,
    k0: () => DAY.state.kitchen === 0,
    gift: () => DAY.state.gift,
    page: () => DAY.state.page,
    pip: () => DAY.state.pip.st === 3,
    crop: () => DAY.state.day.crop > 0,
    n: v => DAY.state.n >= v,
    coins: v => DAY.state.coins >= v,
  };
  const fits = (c = {}, q) => Object.entries(c).every(([k, v]) => TEST[k](v, q));
  const pick = L => L[Math.floor(Math.random() * L.length)];
  /* the best line for this moment that he has not said within a week; if there is none, the one he said longest ago */
  function best(q, f) {
    const L = LINES[q.id].say.filter(([, c]) => fits(c, q)),
      when = ([s]) => f.said[key(s)] ?? -99,
      fresh = L.filter(l => DAY.state.n - when(l) >= WEEK);
    if (!fresh.length) return L.sort((a, b) => when(a) - when(b))[0][0];
    const close = l => Object.keys(l[1] || {}).length,
      most = Math.max(...fresh.map(close));
    return pick(fresh.filter(l => close(l) === most))[0];
  }
  /* spoken to: a line the first and the second time in a day, later only a nod ('') */
  function line(q) {
    const f = known(q.id),
      S = DAY.state;
    if (f.day !== S.n) Object.assign(f, { day: S.n, n: 0 });
    f.n++;
    if (!f.met) {
      f.met = S.n;
      return LINES[q.id].first;
    }
    if (f.n > 2) return '';
    const s = best(q, f);
    for (const k in f.said) if (S.n - f.said[k] >= WEEK) delete f.said[k];
    f.said[key(s)] = S.n;
    return s;
  }
  const duet = (a, b, not) => {
    const L = DUETS.filter(
      ([w, l, c]) => (w === `${a.id} ${b.id}` || w === `${b.id} ${a.id}`) && !not.has(l) && fits(c, a),
    );
    if (!L.length) return null;
    const [w, lines] = pick(L);
    return { lines, who: w.startsWith(a.id) ? [a, b] : [b, a] };
  };
  return { line, duet, fits, TEST, met: id => !!known(id).met, aside: q => pick(LINES[q.id].aside) };
})();
