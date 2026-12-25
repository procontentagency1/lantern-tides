/* The sandbox: a second game for trying things out, opened with ?sandbox behind the address. It has a save of its own, so the real voyage is never touched.
   Every release adds its new moments to SCENES and its new places to PLACES (docs/CODE.md, "The sandbox"). Without ?sandbox nothing here does anything. */
'use strict';

const SAND_RULES_KEY = 'lantern-tides-sandbox-rules';
const sandRules = { energy: true, clock: false }; // endless energy, stopped clock
const EVERYTHING = n => Object.fromEntries(Object.keys(DAY.ITEMS).map(k => [k, n]));
const AFTER_START = {
  v: 1,
  seen: { letter: 1, harvest: 1, water: 1 },
  pip: { st: 3, fed: 1, home: null },
  cat: { st: 1, k: 'smoke', name: 'Drizzle', pet: 0, home: { k: 'bedroom1', x: 150 } },
  story: { did: { shadow: 1, penny: 1, map: 1, song: 1 }, told: {} },
}; // no letter covers the moment; a moment about the story says so itself

/* the story of the first week is over */
const ALL_TOLD = { shadow: 1, penny: 2, map: 3, song: 4, pot: 5, whole: 6, hut: 6, wood: 6, percy: 7, light: 7 };
/* the voyage of somebody who chose the crab on the first pages */
const PIP_FIRST = { name: 'Robin', boat: 'Slow Tuesday', flag: 'sea', who: 'girl', cut: 'braid', wear: 'skirt', hair: 'copper', shirt: 'sage', legs: 'earth', first: 'pip' }; // prettier-ignore
/* everybody is known already, with so many points */
const MET = (p = 0) => Object.fromEntries(Object.keys(TOWNSFOLK).map(k => [k, { met: 1, day: 0, n: 0, said: {}, p }]));

/* moments of the story: life is what DAY.state holds then (the rest is as on the first morning), at is a place from PLACES */
const SCENES = {
  mailbox: { n: 'A full mailbox', icon: 'bottle', say: 'Touch the mailbox at the stern. To do says what can be brought, to whom, and where they are. Letters keeps every one.', hour: 11, at: 'deck', life: () => ({ n: 9, kitchen: 3, inv: { clam: 1, radish: 3 }, had: { clam: 1, radish: 1, wood: 1 }, seen: { ...AFTER_START.seen, drawer: 1 }, sur: { day: 9, am: '', pm: '', met: {}, quiet: 0, read: 2 }, story: { did: { shadow: 1, penny: 2, map: 3 }, told: {} }, board: { day: 9, read: 9, done: 2, notes: [{ id: 'marisol', k: 'clam', n: 2, t: 1, to: 11 }, { id: 'tobi', k: 'wood', n: 4, t: 0, to: 10 }] } }) }, // prettier-ignore
  post: { n: 'A letter in the mailbox', icon: 'bottle', say: 'The yellow flag is up and an arrow points down. Touch the mailbox from anywhere aboard. Then put something in the chest beside it, and sleep.', hour: 9, at: 'deck', life: () => ({ n: 3, kitchen: 3, inv: { radish: 3, clam: 2 }, story: { did: { shadow: 1, map: 1 }, told: {}, mail: 'penny' } }) }, // prettier-ignore
  cards: { n: 'Tools and cards', icon: 'hook', say: 'Touch the bag: the tools stand beside your things. Open one and ask to be shown. On the bag page every thing says where it is found and what it is good for.', hour: 10, at: 'deck', life: () => ({ n: 5, kitchen: 3, inv: { clam: 3, mushroom: 2, radish: 2, s_pea: 2, wood: 4, kelp: 3 } }) }, // prettier-ignore
  first: { n: 'The first page', icon: 's_radish', say: 'A new game: who you are, your boat, and who has been waiting. Then the first harvest. The boat is new too.', hour: 6.5, at: 'deck', newBoat: true, life: () => ({ v: 1 }) }, // prettier-ignore
  under: { n: 'Under the old pot', icon: 'pip', say: 'The other beginning: the crab kept house. The radishes are in; now something moves in the greenhouse.', hour: 8, at: 'greenhouse', life: () => ({ me: PIP_FIRST, pip: { st: 0 }, cat: { st: 0 } }) }, // prettier-ignore
  poolcat: { n: 'The cat at the pool', icon: 'heart', say: 'Day six of the other beginning, low tide. Look into the pool, then sit down beside her. Fur and name are chosen now.', hour: 9, at: 'shell', life: () => ({ n: 6, kitchen: 3, gift: true, page: true, dishes: ['broth', 'soup', 'stew'], me: PIP_FIRST, pip: { st: 3, fed: 5, pet: 5, home: null }, cat: { st: 0 }, folk: MET(), seen: { ...AFTER_START.seen, salma: 1 }, story: { did: { shadow: 1, penny: 2, map: 3, song: 4 }, told: {} } }) }, // prettier-ignore
  eyes: { n: 'Two eyes in the greenhouse', icon: 'heart', say: 'Somebody sits behind the plants. There is one tin of sardines. Choose her fur, and give her a name.', hour: 8, at: 'greenhouse', life: () => ({ cat: { st: 0 } }) }, // prettier-ignore
  pot: { n: 'The crab in the pool', icon: 'pip', say: 'Day six on Shell Islet, low tide. Look into the pool, meet Pip, and find him something to eat: it is in the same pool.', hour: 9, at: 'shell', life: () => ({ n: 6, kitchen: 3, gift: true, page: true, dishes: ['broth', 'soup', 'stew'], pip: { st: 0 }, cat: { st: 1, k: 'smoke', name: 'Drizzle', pet: 5, fed: 5, home: null }, folk: MET(), seen: { ...AFTER_START.seen, salma: 1 }, story: { did: { shadow: 1, penny: 2, map: 3, song: 4, pot: 1 }, told: {} } }) }, // prettier-ignore
  errand: { n: 'She fits, you do not', icon: 'heart', say: 'The cat comes along on Shell Islet. A shining paw marks where she can go: touch it. Two errands a day; three such places on every shore.', hour: 9, at: 'shell', life: () => ({ n: 8, kitchen: 3, gift: true, page: true, dishes: ['broth', 'soup', 'stew'], cat: { st: 1, k: 'calico', name: 'Patches', pet: 8, home: null }, pip: { st: 3, fed: 8, pet: 8, home: { k: 'greenhouse1', x: 200 } }, folk: MET(), seen: { ...AFTER_START.seen, salma: 1 }, story: { did: ALL_TOLD, told: {} } }) }, // prettier-ignore
  wind: { n: 'A row of wind', icon: 'star', say: 'At the helm, under way. Seven gusts come, one after the other. Touch the round sign as each one reaches the mast, and listen.', hour: 11, at: 'helm', life: () => ({ n: 8, kitchen: 3, gift: true, page: true, dishes: ['broth', 'soup', 'stew'], sail: { met: { wind: 1 } } }), sky: { x: 3100, v: 300, call: [] }, blow: 'wind' }, // prettier-ignore
  swell: { n: 'A long swell', icon: 'clam', say: 'A wave comes. Touch the sign when the boat is on its top, and slide down.', hour: 15, at: 'helm', life: () => ({ n: 8, kitchen: 3, sail: { met: { wind: 1, swell: 1 } } }), sky: { x: 3100, v: 300, call: [] }, blow: 'wave' }, // prettier-ignore
  album: { n: 'Pictures from the boat', icon: 'glass', say: 'Dolphins beside you. The sign takes a picture of them; the logbook keeps it. With nothing to see it is a whistle: who answers?', hour: 16.9, at: 'helm', life: () => ({ n: 8, kitchen: 3, sail: { met: { wind: 1, swell: 1 } } }), sky: { x: 3000, v: 300, call: ['dolphins'] } }, // prettier-ignore
  scratch: { n: 'Scratched for lantern light', icon: 'pip', say: 'Pip comes along on Shell Islet. Scratches in the stone, the bark, the shell: only his light shows what they are, and one word each.', hour: 19, at: 'shell', life: () => ({ n: 8, kitchen: 3, gift: true, page: true, dishes: ['broth', 'soup', 'stew'], pip: { st: 3, fed: 8, pet: 8, home: null }, cat: { st: 1, k: 'calico', name: 'Patches', pet: 8, home: { k: 'bedroom1', x: 60 } }, folk: MET(), seen: { ...AFTER_START.seen, salma: 1 }, story: { did: ALL_TOLD, told: {} } }) }, // prettier-ignore
  gift: { n: 'A gift from Pip', icon: 'glass', say: 'He had breakfast yesterday, and left something by the bed.', hour: 6.5, at: 'bedroom', life: () => ({ n: 2, inv: { kelp: 3 }, pip: { st: 3, fed: 1, finds: 1, gift: 'glass' } }) }, // prettier-ignore
  hungry: { n: 'Running out of energy', icon: 'broth', say: 'A long day: 8 energy left, and food in the bag. The sign below the menu offers it.', hour: 15, at: 'deck', life: () => ({ n: 3, energy: 8, inv: { broth: 1, radish: 2, kelp: 1 }, pip: { st: 3, fed: 2 } }) }, // prettier-ignore
  parts: { n: 'Parts for Tobi', icon: 'scrap', say: 'Everything for the kitchen is in the bag.', hour: 10, at: 'tobi', life: () => ({ inv: { wood: 4, scrap: 2 } }) }, // prettier-ignore
  tarp: { n: 'Under the tarp', icon: 'wood', say: 'The next morning. The kitchen waits to be unveiled.', hour: 6.5, at: 'deck', life: () => ({ n: 2, kitchen: 2, inv: { radish: 3, kelp: 4 } }) }, // prettier-ignore
  cook: { n: 'First dishes', icon: 'soup', say: 'The stove works, and there is enough for every dish.', hour: 9, at: 'kitchen', life: () => ({ n: 2, kitchen: 3, inv: { radish: 6, kelp: 6, mushroom: 4, lettuce: 2, clam: 4, potato: 2 } }) }, // prettier-ignore
  stew: { n: 'Stew for Marisol', icon: 'stew', say: 'Two dishes are known, and her favourite is in the bag. This turns the page.', hour: 11, at: 'marisol', life: () => ({ n: 3, kitchen: 3, dishes: ['broth', 'soup'], inv: { stew: 1 } }) }, // prettier-ignore
  stall: { n: 'Salma’s stall', icon: 'chowder', say: 'The first page is done. Her first evening.', hour: 17.5, at: 'salma', life: () => ({ n: 3, kitchen: 3, dishes: ['broth', 'soup', 'stew'], gift: true, page: true, inv: { soup: 2, broth: 1 } }) }, // prettier-ignore
  quay: { n: 'Lantern Harbor', icon: 'coin', say: 'The whole town, in the morning. Go over the gangplank: drink from the pump, sit under the tree, knock on doors, say hello to everyone.', hour: 10, at: 'deck', life: () => ({ n: 2, energy: 40 }) }, // prettier-ignore
  town: { n: 'The town wakes up', icon: 'coin', say: 'Just before seven. Stand on the square and watch: who opens, who sweeps, who runs. Say hello to each of them.', hour: 6.7, at: 'marisol', life: () => ({ n: 2 }) }, // prettier-ignore
  dusk: { n: 'Evening in town', icon: 'chowder', say: 'Half past six, and Salma cooks again. They come to supper, then go home one by one; watch the windows.', hour: 18.5, at: 'salma', life: () => ({ n: 4, kitchen: 3, dishes: ['broth', 'soup', 'stew'], gift: true, page: true }) }, // prettier-ignore
  sail: { n: 'The boat knows the way', icon: 'wood', say: 'Open the sea map, pick a place, Sail here. Go inside meanwhile: cook, water, harvest the row. By hand: take the helm, and stop when the anchor shines.', hour: 9, at: 'deck', life: () => ({ n: 2, kitchen: 3, inv: { radish: 4, kelp: 4 }, beds: [['radish', 9], ['potato', 9], ['lettuce', 9]].map(([c, d]) => ({ c, d, w: true })) }) }, // prettier-ignore
  mist: { n: 'Morning mist', icon: 'kelp', say: 'Dawn on the open sea. Leaves drift by, and birds pass far away.', hour: 5.6, at: 'helm', life: () => ({ n: 2 }), sky: { x: 4200, call: ['leaves', 'flock'] } }, // prettier-ignore
  dolphins: { n: 'Dolphins', icon: 'clam', say: 'Full speed into the evening, with company. Touch one.', hour: 16.9, at: 'helm', life: () => ({ n: 2 }), sky: { x: 3000, v: 300, call: ['dolphins'] } }, // prettier-ignore
  star: { n: 'A falling star', icon: 'star', say: 'A clear night, a large moon, a small boat with a lantern. Touch what you see.', hour: 22, at: 'helm', life: () => ({ n: 2 }), sky: { x: 4200, call: ['sail'], star: true } }, // prettier-ignore
  home: { n: 'Lights at home', icon: 'coin', say: 'Night on deck. The windows show your own rooms: go in, put out a lamp, move something, and look again from outside.', hour: 21, at: 'deck', life: () => ({ n: 2, kitchen: 3 }) }, // prettier-ignore
  tower: { n: 'A taller house', icon: 'wood', say: 'Another arrangement, three floors high. Move the rooms in Arrange: the roofs follow. Touch the chimney.', hour: 15, at: 'deck', life: () => ({ n: 2, kitchen: 3 }), rooms: 'workshop 0 0,ladder 5 0,library 6 0,kitchen 0 1,ladder 5 1,storeroom 6 1,bedroom 0 2' }, // prettier-ignore
  present: { n: 'A gift in his hands', icon: 'heart', say: 'Touch the bag once: the belt. Choose something, and he holds it. Then touch somebody, or put it on a table. A second touch on the bag opens the whole bag.', hour: 10, at: 'marisol', life: () => ({ n: 3, kitchen: 3, inv: { glass: 1, soup: 1, clam: 3, radish: 4, scrap: 2, stew: 1 } }) }, // prettier-ignore
  park: { n: 'The little park', icon: 'posy', say: 'Afternoon in the park at the east end. Climb the ship, take the wheel, slide down; swing, and push whoever swings; water everybody’s flowers; one puzzle a day at the draughts table.', hour: 13.6, at: 'park', life: () => ({ n: 4, kitchen: 3, park: { bed: 6, cut: 1 }, folk: Object.fromEntries(Object.keys(TOWNSFOLK).map(k => [k, { met: 1, day: 0, n: 0, said: {} }])) }) }, // prettier-ignore
  board: { n: 'Notes on the board', icon: 'wood', say: 'Two notes hang on the board by the pump. What they ask for is in the bag: bring it to whoever wrote it.', hour: 10, at: 'square', life: () => ({ n: 5, kitchen: 3, had: { radish: 1, wood: 1, clam: 1, kelp: 1, mushroom: 1, scrap: 1 }, inv: { radish: 5, wood: 5, clam: 5, kelp: 5, mushroom: 5, scrap: 5 }, folk: MET(), story: { did: { shadow: 1, penny: 2, map: 3 }, told: {} } }) }, // prettier-ignore
  talk: { n: 'Something on their mind', icon: 'heart', say: 'Two hearts with everybody, half past five. A heart hangs over whoever wants to talk: Marisol, Tobi, Salma, Mira.', hour: 17.5, at: 'square', life: () => ({ n: 6, kitchen: 3, gift: true, page: true, dishes: ['broth', 'soup', 'stew'], folk: MET(520), seen: { ...AFTER_START.seen, salma: 1 }, story: { did: { shadow: 1, penny: 2, map: 3 }, told: {} } }) }, // prettier-ignore
  shadow: { n: 'Something under the boat', icon: 'claw', say: 'The first time out on the open sea.', hour: 10, at: 'helm', life: () => ({ n: 1 }), sky: { x: 4200, v: 260, call: [] } }, // prettier-ignore
  rainbow: { n: 'Six surprises: the rainbow', icon: 'star', say: 'Early afternoon. Touch it. The others: mushrooms on deck, a gull, Pip in the pot, a bottle, dolphins.', hour: 14.1, at: 'deck', life: () => ({ n: 4, energy: 30, sur: { day: 4, am: '', pm: 'rainbow', met: {}, quiet: 0 } }) }, // prettier-ignore
  pool: { n: 'The other half of the map', icon: 'map', say: 'Shell Islet at low tide. Look into the pool, put your feet in, build a castle; then the hut on Gullrest.', hour: 9, at: 'shell', life: () => ({ n: 4, kitchen: 3, energy: 30, story: { did: { shadow: 1, penny: 2, map: 3 }, told: {} } }) }, // prettier-ignore
  hut: { n: 'Wren’s hut', icon: 'log', say: 'The key fits. Go in, read the names, sit by the stove. Then ask Percy.', hour: 10, at: 'gullrest', life: () => ({ n: 5, kitchen: 3, energy: 30, folk: MET(), story: { did: { shadow: 1, penny: 2, map: 3, whole: 4 }, told: {} } }) }, // prettier-ignore
  market: { n: 'The moon market', icon: 'glass', say: 'Every seventh evening. Swap, buy seeds, talk to everyone, and wait by the water until half past eight.', hour: 18.6, at: 'guild', life: () => ({ n: 7, kitchen: 3, gift: true, page: true, dishes: ['broth', 'soup', 'stew'], coins: 200, inv: { kelp: 9, clam: 6, wood: 9, scrap: 6, mushroom: 6, glass: 4, radish: 5, log: 5 }, folk: MET(100), seen: { ...AFTER_START.seen, salma: 1 }, story: { did: { shadow: 1, penny: 2, map: 3, song: 5 }, told: {} } }) }, // prettier-ignore
  rod: { n: 'Learning to fish', icon: 'rod', say: 'Wren’s old rod leans beside the crate at the stern. Take it, and do what the words above say.', hour: 9, at: 'deck', life: () => ({ n: 2, kitchen: 1, energy: 60, fish: { rod: 0, float: 0, book: {} }, story: { did: { shadow: 1, penny: 2, map: 3, song: 5 }, told: {} } }) }, // prettier-ignore
  peas: { n: 'Peas and tulips', icon: 'pea', say: 'All is ripe. Pick the peas: the plant stays, and gives again after three watered nights.', hour: 9, at: 'greenhouse', life: () => ({ n: 5, kitchen: 3, inv: { s_pea: 2, s_tulip: 2 }, beds: ['pea', 'pea', 'tulip', 'tulip', 'potato', 'radish'].map(c => ({ c, d: 9, w: false })) }) }, // prettier-ignore
  wreck: { n: 'Grandpa’s old raft', icon: 'log', say: 'Behind the stern lies a wreck. Touch what lies on it, piece by piece, and watch it rise. What sits fast takes three pulls. The wood for Tobi is in the bag.', hour: 9, at: 'stern', life: () => ({ n: 3, kitchen: 3, axe: 1, gift: true, page: true, dishes: ['broth', 'soup', 'stew'], inv: { log: 4, wood: 6 }, folk: MET(), seen: { ...AFTER_START.seen, salma: 1 }, raft: { st: 0, day: 1, off: [0, 3] } }) }, // prettier-ignore
  field: { n: 'The field on the raft', icon: 'pea', say: 'Half is ripe. Hold a finger ahead of him and lead him along the row, or touch it once. Pinch until the whole boat is in the picture. Tobi sells a wide watering can.', hour: 9, at: 'stern', life: () => ({ n: 8, kitchen: 3, coins: 300, inv: { s_radish: 4, s_tulip: 4 }, folk: MET(), raft: { st: 2, day: 1, off: [], field: ['pea', 'pea', 'tulip', 'tulip', 'lettuce', 'potato'].map((c, i) => ({ c, d: i < 4 ? 9 : 2, w: false })).concat(null, null) } }) }, // prettier-ignore
  coop: { n: 'A house for a Puffhen', icon: 'egg', say: 'The coop stands empty. Talk to Mira, choose one of three, give her a name, and go back to the raft.', hour: 9, at: 'mira', life: () => ({ n: 9, kitchen: 3, coins: 400, gift: true, page: true, folk: MET(), seen: { ...AFTER_START.seen, salma: 1, field: 1 }, raft: { st: 2, day: 1, off: [], field: Array(8).fill(null) }, hen: { st: 2 } }) }, // prettier-ignore
  hen: { n: 'Where is the egg?', icon: 'custard', say: 'Pet her: she looks at where she hid it. Two eggs are in the bag already: put them into the churn. The logbook has a page for her.', hour: 8, at: 'stern', life: () => ({ n: 16, kitchen: 3, gift: true, page: true, dishes: ['broth', 'soup', 'stew'], coins: 300, inv: { egg: 2 }, harvest: { radish: [12, 0], pea: [18, 0] }, folk: MET(), seen: { ...AFTER_START.seen, salma: 1, field: 1, egg: 1 }, raft: { st: 2, day: 1, off: [], field: ['pea', 'pea', 'tulip', 'tulip', null, null, null, null].map(c => c && { c, d: 3, w: false }) }, hen: { st: 2, k: 'biscuit', name: 'Pepper', p: 11, pet: 15, egg: 5, last: 5, n: 1 } }) }, // prettier-ignore
  lamps: { n: 'Lamps along the raft', icon: 'glass', say: 'Three strings hang from post to post, and a fourth waits in store with two more posts. Open Decorate, look along the boat with a finger, and put them where you like. The hen stays up late in the light, and fish come to it.', hour: 20.5, at: 'stern', deck: [['lantern', -360], ['lantern', -220], ['lantern', 52], ['lantern', 322], ['lampstring', -310], ['lampstring', -104], ['lampstring', 166]], spare: ['lantern', 'lantern', 'lampstring'], life: () => ({ n: 16, kitchen: 3, gift: true, page: true, rod: 1, dishes: ['broth', 'soup', 'stew'], coins: 300, folk: MET(), seen: { ...AFTER_START.seen, salma: 1, field: 1, egg: 1 }, raft: { st: 2, day: 1, off: [], field: ['pea', 'pea', 'tulip', 'tulip', 'pea', null, 'tulip', 'pea'].map(c => c && { c, d: 3, w: true }) }, hen: { st: 2, k: 'biscuit', name: 'Pepper', p: 11, pet: 16, egg: null, last: 5, n: 1 } }) }, // prettier-ignore
  giant: { n: 'After the full moon', icon: 'cauliflower', say: 'Three cauliflowers have become one, and some of the others shine. Harvest them all, then look at the harvest book.', hour: 7, at: 'stern', life: () => ({ n: 22, kitchen: 3, gift: true, page: true, dishes: ['broth', 'soup', 'stew'], coins: 300, inv: { s_moonbean: 2, s_cauliflower: 3 }, harvest: { radish: [24, 0], lettuce: [8, 0], potato: [6, 0], pea: [30, 0], tulip: [10, 0] }, folk: MET(), seen: { ...AFTER_START.seen, salma: 1, field: 1, egg: 1 }, raft: { st: 2, day: 1, off: [], field: [['cauliflower', 1], ['cauliflower', 1], ['cauliflower', 1], ['cauliflower'], ['moonbean', null, 1], ['moonbean'], ['berry', null, 1], ['berry']].map(([c, g, m]) => ({ c, d: 11, w: false, ...(g && { g: 0 }), ...(m && { m: 1 }) })) }, hen: { st: 2, k: 'fog', name: 'Misty', p: 20, pet: 21, egg: 0, last: 0, n: 2 } }) }, // prettier-ignore
  deep: { n: 'Trial: under the water', icon: 'glassfin', say: 'A trial, to be judged beside the old way. Touch the water. Hold: the hook rises. Let go: it sinks. Each fish likes something else. Ten in a row, and then: do you want the eleventh?', hour: 17, at: 'deck', deep: 1, life: () => ({ n: 9, kitchen: 3, gift: true, page: true, coins: 200, fish: { rod: 1, float: 0, book: {} } }) }, // prettier-ignore
  fish: { n: 'A day of fishing', icon: 'glassfin', say: 'Stand still by the water, and a sign comes up. Or touch the water anywhere. When the float goes under, touch again. Hold to reel, let go while the line is red.', hour: 9, at: 'rail', life: () => ({ n: 5, pip: { st: 3, fed: 1, home: null, pet: 5 }, kitchen: 3, energy: 60, fish: { rod: 1, float: 0, book: {} }, story: { did: { shadow: 1, penny: 2, map: 3, song: 5 }, told: {} } }) }, // prettier-ignore
  axe: { n: 'The axe in the stump', icon: 'axe', say: 'Gullrest, the beach. Pull the axe out, fell the two trees on this side, and mend the bridge.', hour: 9, at: 'gullrest', life: () => ({ n: 3, kitchen: 3 }) }, // prettier-ignore
  bridge: { n: 'The mended bridge', icon: 'log', say: 'The wood is open: fell a tree, plant a nut in the bare earth, look into the nest, sit on the swing and touch it as it goes forward.', hour: 9, at: 'wood', life: () => ({ n: 5, kitchen: 3, axe: 1, inv: { nut: 2, wood: 2 }, isle: { bridge: 1, t: { 1: [3], 3: [2], 0: [4] } } }) }, // prettier-ignore
  camp: { n: 'A fire on the beach', icon: 'wood', say: 'Evening at Gullrest. Light the fire and sit down on a log.', hour: 19.6, at: 'gullrest', life: () => ({ n: 5, kitchen: 3, inv: { wood: 2 } }) }, // prettier-ignore
  styles: { n: 'Furniture in three styles', icon: 'chair', say: 'Thirty new pieces wait in storage. Open Decorate, pick an old one, then touch a new one: it takes its place.', hour: 10, at: 'bedroom', store: 1, life: () => ({ n: 5, kitchen: 3, coins: 900 }) }, // prettier-ignore
  ondo: { n: 'A bird with a sentence', icon: 'feather', say: 'Day nine. Auntie Ondo stands before the Guild with her cart, and somebody on her shoulder. Talk to her, then touch the bird and send her off with a present or for seeds. An hour later she is back.', hour: 10, at: 'guild', life: () => ({ n: 9, coins: 300, kitchen: 3, gift: true, page: true, inv: { stew: 1, glass: 2, feather: 1 }, folk: MET() }) }, // prettier-ignore
  pell: { n: 'Pell keeps the stairs', icon: 'rod', say: 'The Breakwater, nine in the morning. Say hello to Pell twice, and he shows his rods. Ring the bell, fly the kite on the hill, look through the telescope.', hour: 9, at: 'breakwater', life: () => ({ n: 8, coins: 700, kitchen: 3, gift: true, page: true, fish: { rod: 1, float: 0, book: {} }, folk: { ...MET(), pell: undefined } }) }, // prettier-ignore
  contest: { n: 'The longest fish', icon: 'puffcod', say: 'Day twelve, ten in the morning. Fish from the quay until four; the table tells who leads. Afterwards Percy has something for you.', hour: 10.2, at: 'guild', life: () => ({ n: 12, coins: 100, kitchen: 3, gift: true, page: true, fish: { rod: 1, float: 0, book: { puffcod: [2, 22] } }, seen: { ...AFTER_START.seen, salma: 1, fish: 1 }, folk: MET() }) }, // prettier-ignore
  oven: { n: 'A corner with an oven', icon: 'loaf', say: 'The kitchen is longer this morning, and something stands under a cloth at its left end. Pull it off, bake, leave, and come back when it smells right.', hour: 7, at: 'kitchen', life: () => ({ n: 10, coins: 500, kitchen: 3, gift: true, page: true, dishes: ['broth', 'soup', 'stew'], inv: { flour: 6, egg: 2, nut: 2, berry: 4, mossback: 1, potato: 1 }, oven: { st: 1 } }), then: () => OVEN.dawn() }, // prettier-ignore
  beacon: { n: 'The pages of the beacon', icon: 'star', say: 'Day fourteen. The Garden wants one thing more, and you have it: go into the Beacon Guild, give it, and look along the quay. Then choose your path, on the last page.', hour: 11, at: 'guild', life: () => ({ n: 14, coins: 300, kitchen: 3, gift: true, page: true, dishes: ['broth', 'soup', 'stew'], inv: { tulip: 3, wood: 12, scrap: 5, clam: 4 }, beacon: { set: 0, got: { garden: [6, 3, 6, 0, 0] }, done: {} } }) }, // prettier-ignore
  leap: { n: 'Reasons to jump', icon: 'goldleaf', say: 'Three wind bells hang in the plane tree. Ring all three, and the wind brings something. Jump twice above Marisol’s awning, and it throws you. Then the cherry tree. A touch does it all as well.', hour: 10, at: 'square', life: () => ({ n: 6, kitchen: 3, gift: true, page: true, inv: { s_mystery: 1 }, folk: MET() }) }, // prettier-ignore
  all: { n: 'Everything open', icon: 'star', say: 'All that exists so far, 2000 coins, and twenty of everything.', hour: 9, at: 'deck', life: () => ({ n: 8, coins: 2000, kitchen: 3, dishes: ['broth', 'soup', 'stew', 'salad', 'chowder'], gift: true, page: true, inv: EVERYTHING(20), seen: { ...AFTER_START.seen, salma: 1 } }) }, // prettier-ignore
};

/* where to stand: a room, a spot on deck (x on the boat), or a spot on land (x in the world) with the boat beside it */
const PLACES = () => {
  const isle = name => {
    const q = PORTS.find(q => q.name === name);
    return { n: name.replace('The ', ''), land: (q.quay[0] + q.quay[1]) / 2, dock: portX(q) };
  };
  return {
    'On the boat': {
      deck: { n: 'Deck', deck: 700 },
      rail: { n: 'By the water', deck: 560, dock: 0 },
      helm: { n: 'Helm', deck: helmX() },
      stern: { n: 'Raft', deck: 290 },
      ...Object.fromEntries(
        ship.rooms
          .filter(r => DECOR.isRoom(r.t))
          .map(r => [r.k, { n: ROOMS[r.t].name + r.k.replace(/^\D+1?/, ' '), room: r }]),
      ),
    },
    'Lantern Harbor': {
      marisol: { n: 'Marisol', land: 160, dock: 0 },
      tobi: { n: 'Tobi', land: 370, dock: 0 },
      shop: { n: 'Marisol’s shop, inside', land: 40236, dock: 0 },
      shed: { n: 'Tobi’s workshop, inside', land: 42390, dock: 0 },
      square: { n: 'The square', land: 780, dock: 0 },
      mira: { n: 'Mira’s house', land: 1080, dock: 0 },
      guild: { n: 'Beacon Guild', land: 1505, dock: 0 },
      salma: { n: 'Salma’s stall', land: DAY.STALL.x, dock: 0 },
      park: { n: 'The little park', land: 2300, dock: 0 },
      swings: { n: 'The swings and the ship', land: 2690, dock: 0 },
    },
    'Along the coast': {
      fernwick: isle('Fernwick'),
      gullrest: { n: 'Gullrest, the beach', land: ISLE.X(500), dock: portX(PORTS.find(q => q.img === 'gullrest')) },
      wood: {
        n: 'Gullrest, the wood',
        land: ISLE.X(1010),
        dock: portX(PORTS.find(q => q.img === 'gullrest')),
        over: 1,
      },
      shell: { n: 'Shell Islet', land: SHELLS.X(440), dock: portX(PORTS.find(q => q.img === 'shell')) },
      hut: { n: 'Wren’s hut, inside', land: 44400, dock: portX(PORTS.find(q => q.img === 'gullrest')) },
      breakwater: { n: 'The Breakwater', land: MOLE.X(420), dock: portX(PORTS.find(q => q.img === 'mole')) },
      hill: { n: 'The kite hill', land: MOLE.X(1000), dock: portX(PORTS.find(q => q.img === 'mole')) },
    },
  };
};
function sandGo(k) {
  const all = Object.assign({}, ...Object.values(PLACES())),
    p = all[k] || all[k + '1'] || all.deck;
  stopTrip();
  HERO.cancel();
  hasMoved = true;
  Object.assign(ship, { thr: 0, v: 0, x: p.dock ?? ship.x });
  Object.assign(player, {
    room: null,
    back: false,
    st: 'walk',
    vx: 0,
    vy: 0,
    dir: 1,
    on: p.land == null ? 'ship' : 'land',
  });
  landOn(DECK);
  if (p.room) {
    player.room = p.room;
    p.room.a = 0;
    const q = DECOR.frame(p.room);
    player.x = q.x + q.w / 2;
    landOn(roomY(p.room));
  } else player.x = p.land ?? p.deck;
  if (p.over) (DAY.state.isle ??= { t: {} }).bridge = 1; // nobody gets there without it
  PIP.settle();
  CAT.settle();
  BIRD.settle();
  HEN.settle();
  closeModal();
  moveCamera(0, true);
}
function playScene(k) {
  const c = SCENES[k];
  if (c.newBoat) {
    DECOR.load(null);
    ship.ext = 0;
    ship.rooms = nameRooms(firstLayout().map(addRoomId));
  }
  if (c.rooms)
    ship.rooms = nameRooms(
      c.rooms.split(',').map(q => {
        const [t, x, s] = q.split(' ');
        return addRoomId({ t, c: +x, s: +s });
      }),
    );
  ship.x = 0;
  DAY.load({ life: c.newBoat ? c.life() : { ...structuredClone(AFTER_START), ...c.life() } });
  world.hour = c.hour;
  shipDirty = true;
  sandGo(c.at);
  if (c.store) for (const i in DECOR.THINGS) if (DECOR.THINGS[i].kin && !DECOR.stock(i)) DECOR.add(i);
  if (c.deck) {
    for (const o of [...DECOR.list('deck')]) DECOR.store(DECOR.zone('deck'), o);
    for (const [i, x] of c.deck) DECOR.list('deck').push({ i, x, y: 0 });
    DECOR.restring();
    for (const i of c.spare || []) if (DECOR.stock(i) < 1) DECOR.add(i);
  }
  DAY.begin();
  OVEN.fit();
  c.then?.();
  WILD.clear();
  SAIL.calm();
  c.deep ? DEEP.start() : DEEP.end();
  if (c.sky) {
    player.st = 'helm';
    Object.assign(ship, { x: c.sky.x, v: c.sky.v || 0, thr: (c.sky.v || 0) / 330 });
    moveCamera(0, true);
    c.sky.call.forEach(WILD.call);
    if (c.sky.star) AIR.shoot();
    if (c.blow) SAIL[c.blow]();
  }
  saveGame();
}

const SAND_TABS = [
  ['story', 'Story'],
  ['places', 'Places'],
  ['things', 'Things'],
  ['state', 'Set up'],
  ['day', 'Day'],
];
const SAND_PAGES = {
  story: () =>
    DAY.shelf(
      'sandbox',
      Object.keys(SCENES).map(k => ({ k, name: SCENES[k].n, art: DAY.icon(SCENES[k].icon, 36) })),
      k =>
        DAY.about(k, SCENES[k].say, DAY.btn('scene ' + k, 'Play from here', false, true), '', SCENES[k].n, DAY.icon(SCENES[k].icon, 46)), // prettier-ignore
    ),
  places: () =>
    Object.entries(PLACES())
      .map(
        ([s, L]) =>
          `<h3>${s}</h3><div class="planks">${Object.entries(L)
            .map(([k, p]) => DAY.btn('go ' + k, p.n))
            .join('')}</div>`,
      ) // prettier-ignore
      .join(''),
  things: () =>
    DAY.shelf(
      'sandbox',
      ['coin', ...Object.keys(DAY.ITEMS)].map(k => ({ k, n: k === 'coin' ? 0 : DAY.has(k), name: k === 'coin' ? 'Coins' : '' })), // prettier-ignore
      k =>
        k === 'coin'
          ? DAY.about(k, `${DAY.state.coins} coins`, DAY.btn('coins 100', '+100', false, true) + DAY.btn('coins 1000', '+1000') + DAY.btn('coins 0', 'None'), '', 'Coins') // prettier-ignore
          : DAY.about(k, `${DAY.has(k)} in the bag`, DAY.btn('one ' + k, '+1', false, true) + DAY.btn('ten ' + k, '+10') + DAY.btn('none ' + k, 'None', !DAY.has(k))), // prettier-ignore
    ) +
    `<div class="planks">${DAY.btn('fill', 'Twenty of everything')}${DAY.btn('empty', 'Empty the bag')}${DAY.btn('furniture', 'All furniture, into storage')}</div>`,
  /* any part of the voyage, put the way one wants it */
  state: () =>
    `<h3>Raft</h3><div class="planks">${DAY.btn('raft wreck', 'A wreck')}${DAY.btn('raft clear', 'Cleared, for Tobi')}${DAY.btn('raft whole', 'Whole, with a field')}${DAY.btn('raft hen', 'With a Puffhen')}</div>
    <h3>Kitchen and fishing</h3><div class="planks">${DAY.btn('kitchen 0', 'Kitchen broken')}${DAY.btn('kitchen 3', 'Kitchen repaired')}${DAY.btn('rod 1', 'Grandpa’s rod')}${DAY.btn('rod 2', 'The keeper’s rod')}</div>
    <h3>Small friends</h3><div class="planks">${DAY.btn('friend cat', 'The cat comes along')}${DAY.btn('friend pip', 'Pip comes along')}</div>
    <h3>Hearts with everybody</h3><div class="planks">${[0, 2, 4, 7, 10].map(n => DAY.btn('hearts ' + n, n || 'None')).join('')}</div>`,
  day: () =>
    `<h3>Day ${DAY.state.n}</h3><div class="planks">${[
      ['6.5', 'Morning'],
      ['12', 'Noon'],
      ['17.5', 'Evening'],
      ['21', 'Night'],
    ]
      .map(([h, s]) => DAY.btn('hour ' + h, s))
      .join('')}${DAY.btn('morrow', 'Sleep until tomorrow')}</div>
    <div class="planks">${[1, 5, 12, 20, 28].map(n => DAY.btn('date ' + n, 'Day ' + n)).join('')}</div>
    <h3>Rules</h3><div class="planks">${DAY.btn('rule energy', `Endless energy: ${sandRules.energy ? 'on' : 'off'}`, false, sandRules.energy)}${DAY.btn('rule clock', `Stopped clock: ${sandRules.clock ? 'on' : 'off'}`, false, sandRules.clock)}</div>
    <h3>Garden and sea</h3><div class="planks">${DAY.btn('ripen', 'Ripen all plants')}${DAY.btn('sowall', 'Two of each crop')}${DAY.btn('regrow', 'Bring everything back that was gathered')}</div>
    <h3>This sandbox</h3><div class="planks">${DAY.btn('copy', 'Copy my real game here', !localStorage.getItem(REAL_SAVE_KEY))}${DAY.btn('leave', 'Back to my real game')}</div>`,
};
const SAND_ACTS = {
  scene: k => (playScene(k), true),
  go: k => (sandGo(k), true),
  coins: k => {
    DAY.state.coins = +k ? DAY.state.coins + +k : 0;
  },
  one: k => DAY.give(k, 1),
  ten: k => DAY.give(k, 10),
  none: k => DAY.take(k, DAY.has(k)),
  fill: () => Object.keys(DAY.ITEMS).forEach(k => (DAY.state.inv[k] = Math.max(20, DAY.has(k)))),
  empty: () => {
    DAY.state.inv = {};
  },
  furniture: () => {
    for (const i in DECOR.THINGS) if (!DECOR.THINGS[i].keep) DECOR.stash.push({ i });
    closeModal();
    toast('One of everything is in storage. Open Decorate to place it.');
    saveGame();
    return true;
  },
  hour: k => {
    world.hour = +k;
  },
  date: k => {
    DAY.state.n = +k;
    if (DAY.state.raft) DAY.state.raft.day = Math.min(DAY.state.raft.day, +k);
    DAY.begin();
  },
  raft: k => {
    const s = DAY.state;
    if (k === 'wreck' || k === 'clear') {
      s.raft = { st: 0, day: s.n, off: k === 'clear' ? RAFT.LUMPS.map((_, i) => i) : [] };
      s.hen = null;
      s.kitchen = 3; // Tobi does one thing after the other
    } else {
      s.raft = { st: 2, day: 1, off: [], field: Array(8).fill(null) };
      s.hen = k === 'hen' ? { st: 2, k: 'biscuit', name: 'Pepper', p: 11, pet: 0, egg: 5, last: 5, n: 1 } : null;
    }
    shipDirty = true;
    sandGo('stern');
    return true;
  },
  kitchen: k => {
    DAY.state.kitchen = +k;
    shipDirty = true;
  },
  rod: k => {
    DAY.state.fish = { float: 0, book: {}, ...DAY.state.fish, rod: +k };
    sandGo('stern');
    toast('Tap the water beside him.');
    return true;
  },
  friend: k => {
    if (k === 'cat')
      Object.assign(DAY.state.cat, { st: 1, k: DAY.state.cat.k || 'smoke', name: DAY.state.cat.name || 'Drizzle' }); // prettier-ignore
    else DAY.state.pip.st = 3;
    COMPANY.ask('come', k);
  },
  hearts: k => {
    for (const id in FRIENDS.WHO) Object.assign(FRIENDS.rec(id), { met: 1, p: FRIENDS.HEART * +k });
  },
  morrow: () => {
    closeModal();
    fadeAction = () => DAY.dawn(false);
    return true;
  },
  rule: k => {
    sandRules[k] = !sandRules[k];
    localStorage.setItem(SAND_RULES_KEY, JSON.stringify(sandRules));
  },
  ripen: () => DAY.state.beds.forEach(b => b && (b.d = 99)),
  sowall: () => {
    DAY.state.beds = ['radish', 'lettuce', 'potato', 'pea', 'pea', 'tulip'].map(c => ({ c, d: 0, w: false }));
  },
  regrow: () => {
    Object.assign(DAY.state, { got: [], picked: {} });
    DAY.begin();
  },
  copy: () => {
    saving = false; // or the page would write over the copy while it closes
    localStorage.setItem(SAVE_KEY, localStorage.getItem(REAL_SAVE_KEY));
    location.reload();
    return true;
  },
  leave: () => {
    saveGame();
    location.href = location.href.split(/[?#]/)[0];
    return true;
  },
};
function openSandbox() {
  DAY.panel(
    'sandbox',
    () => `<h2>Sandbox ${DAY.tabs('sandbox', SAND_TABS)}</h2>${SAND_PAGES[DAY.tab('sandbox', SAND_TABS)]()}`,
    (v, k) => SAND_ACTS[v](k),
  );
}
/* every frame, after the world has moved */
function keepSandRules() {
  if (SANDBOX && sandRules.energy) DAY.state.energy = Math.max(DAY.state.energy, DAY.ENERGY);
}
let sandboxIsNew = false;
if (SANDBOX) {
  $('bSand').hidden = false;
  $('bSand').onclick = openSandbox;
  try {
    Object.assign(sandRules, JSON.parse(localStorage.getItem(SAND_RULES_KEY)));
    sandboxIsNew = !localStorage.getItem(SAVE_KEY);
    if (sandboxIsNew && localStorage.getItem(REAL_SAVE_KEY))
      localStorage.setItem(SAVE_KEY, localStorage.getItem(REAL_SAVE_KEY));
  } catch {}
}
