# Code guide

For whoever changes the game. `AGENTS.md` has the rules; this file has the shapes, names, and recipes.

## One frame

`main.js` calls `frame(t)` for every screen refresh:

1. `update(dt)`: ship, helm, ladders, walking, jumping, clock. Then `DAY.tick`, particles, and `updateHero`.
2. `moveCamera(dt)`.
3. `draw()`: works out the light and the view, then `STAGE.show(view)` slides every sheet and paints the few that need it.
4. A few times per second `updateHud()`; every few seconds `saveGame()`.

`update` is switched off for the world while a panel, Arrange, or Decorate is open.

## The stage

The picture is about 50 sheets lying on each other, like the glass of an old animation film. `js/stage.js` is the machine, `js/draw.js` the list from back to front: sky, two rows of hills, land, sea, mirror, ripples, quay and its people, boat, things on deck, doors, flag, Pip, hero, rails and vines, foam, wake, fish, hero on land, gulls, smoke, mist, the shade, the open room, light, stars, halos, signs.

There are three ways to put them on the screen. The game chooses by itself, and `HOW` tells which; the speed meter shows it too.

| `HOW` | When | What happens |
|---|---|---|
| `glass` | There is a graphics card. Phones and nearly all laptops | The card paints all sheets anew in every frame, from the original pictures, into the one canvas `#view`. Nothing is kept, copied, or uploaded while playing |
| `film` | No graphics card, one that is only imitated by software (told by its name), or `?gl=off` | Each sheet is a picture of its own, painted now and then, and slid along |
| `paper` | A card, but the page was opened by double-click, where a browser may not hand pictures to it | As film, on ordinary canvases |

| A sheet says | Meaning |
|---|---|
| `where(V)` | The box it fills, in world units, or null for nothing. `dx`, `dy` in it: how far it has moved along, so a sheet that rides on the boat or slides with the hills is not painted for that |
| `paint(c, L, U, R, B)` | Paint that piece of the world. `c` is a 2d context or the brush of the card (`c.glass`) |
| `flat` | The brush of the card can paint it. Every sheet of the world is flat, except the broken kitchen |
| `figure` | Painted with the fine brush, as often as `always` and `every` say: the hero, and each person on a quay (`plain`: one size and fewer samples, for they are small) |
| `own` | A canvas on top even with a card: the signs, for they hold writing |
| `key(V)`, `every`, `drift`, `always(V)` | When a kept picture must be painted again (film and paper) |
| `small`, `loose`, `whole`, `margin`, `indoor`, `opaque`, `blend`, `skew` | See the top of `stage.js` |

- **To add something that moves:** a sheet with the smallest box that holds it, in its place in the list, with `flat: true`. `around(boxes, V, step)` makes one box round many things, `aboard(f)` paints in the numbers of the boat, `shipBox` gives its box, `onSheet` serves old functions that only know `ctx`.
- **It must look right all ways.** The tests run `film`; `node tests/run.js glass` compares the brushes, and `GL=1 node tests/run.js town` runs a test with an imitated card (not `stage`, which measures the other way).
- **Light that is added** (halos, glitter, wake at night) uses `blend: 'plus-lighter'`; the light of the hour uses `multiply`.
- **Indoors** the whole world outside is one picture, painted about fifteen times a second.
- **The canvas `#game`** only takes the taps. It is empty and invisible. To see the whole picture in a test, use `STAGE.picture()`.
- **The edge of an `opaque` sheet** may lie between two pixels. What it paints begins a little before its box, all layers of it, or a dark line stays. Only a real screenshot shows that, not `STAGE.picture()`.
- **Mistakes to avoid (film):** a box that is too small cuts the picture off. A box in steps of the world, on a boat that moves, changes all the time: give `around` the place of the boat. A phone may throw pictures away while the game is hidden: `STAGE.fresh()` paints all again.

### The brush of the card

`js/glass.js` answers to the words of a 2d context, so the same functions paint either way. What it is asked for becomes a list of rectangles, handed over once a frame.

- **The broad brush** paints the world: `drawImage` (turned, scaled, leaning), `fillRect`, ellipses, simple bulging shapes, lines, clips that are upright rectangles, gradients that run straight down, and the blends `source-over`, `lighter`, `multiply`, `destination-out`. It throws an error for anything else, so a mistake shows at once. Extra words: `tint` and `wash` colour a picture from top to foot (clouds, hills), `mirror` bends one in the water.
- **The fine brush** (`GLASS.figure`) paints the hero: any path, curve, clip, dash, or gradient. Shapes are counted in the stencil and painted at twice the size with four samples a dot, so edges are as soft as on a canvas.
- **`GLASS.layer(name, w, h, f)`** is a picture the card paints for itself: the light, the land for its mirror, a room seen through a window (`kept` in `draw-ship.js`). It costs no upload.
- **A crowd takes turns.** Every person painted in every frame took the harbour from 3 to 11 ms. Now two in a frame at most (`plain` in `stage.js`): first who moves, then who waited longest.
- **Nothing else has a pace of its own here.** `every` counts only for film and paper, for the layer behind an open room, and for the hero when the player chose fewer effects.
- **What costs most is handing a canvas to the card.** With a real card every `drawImage(canvas)`, `transferToImageBitmap`, or `texImage2D(canvas)` makes the game wait, two milliseconds and more. Never do it in a frame. A canvas that must be handed over counts up its `v` when it was painted anew.
- **The boat is laid together in every frame** from its pictures. It used to be one large picture, painted again at each step of dusk and whenever he left a room; each time the game stood still for a moment.
- **A layer painted twice in one frame** shows its second state in both places: the list is only handed over at the end.
- When the card loses everything (`webglcontextlost`), it is set up again by itself.

## Coordinates

| Name | Meaning |
|---|---|
| World x | Pixels of the reference picture. The home quay is around 0 to 1600, Fernwick near -15000, the Breakwater near 15500 |
| Ship-local x | World x minus `ship.x`. Everything on the boat uses this, `player.x` too while `player.on` is `ship` |
| y | Down is larger. Deck `DECK` 591, quay the same; waterline `KEEL` 686 |
| Room grid | Column `c` from `GRID_X` 430 in steps of `CELL` 55; floor `s` from 0 in steps of `FLOOR` 158 |
| Inside a room | `DECOR.zone(room)`: `x0`, `y0` is the lower left; a thing's `y` counts **up** from the floor line |

`roomX(r)`, `roomY(r)` give the lower left of a room. `toShip(clientX, clientY)` turns a finger into ship-local units.

## State

| Object | Fields |
|---|---|
| `ship` | `x`, `v` speed, `thr` lever -1 to 1, `bob`, `ext` extra hull sections, `rooms` |
| a room | `t` type, `c` column, `s` floor, `k` its name for life (`bedroom1`), `a` how closed its wall is (1 closed, 0 open), `id` |
| `player` | `x`, `y`, `vx`, `vy`, `on` (`ship`, `land`), `st` (`walk`, `climb`, `helm`), `room`, `dir`, `ground`, `back` (turned to the sea, hooking) |
| `camera` | `x`, `y` centre, `z` zoom |
| `world` | `hour`, 6 to 26. 26 is two at night |
| `trip` | The way being walked after a tap, or `null` |

`DAY.state`, all saved:

| Field | Meaning |
|---|---|
| `n`, `coins`, `energy` | Day number, money, energy (60 at most) |
| `inv` | Bag: `{ radish: 2 }` |
| `raft` | `st` 0 a wreck, 1 Tobi has the wood, 2 whole; `day` it came; `off` numbers of the lumps gone; `field` eight beds |
| `hen` | `st` 1 Tobi builds the coop, 2 it stands; `k`, `name`; `p` days petted, `pet` the last; `egg` hiding place, `n` how many there; `nest` eggs not found; `mix` `{ n, till }` in the churn |
| `harvest`, `rich` | `{ crop: [how many, giants] }`; beds where moonbeans stood last, as `field3` |
| `can` | 2 once he has the wide watering can |
| `beds` | Six beds: `null` or `{ c: crop, d: watered nights, w: watered today }`, and when needed `p` picked so often, `g` first bed of a giant, `m` it shines |
| `kitchen` | 0 broken, 1 being repaired, 2 ready under the tarp, 3 in use |
| `crate` | What is in the shipping crate, sold at night |
| `got`, `picked` | Drift hooked today; the day each gathering spot was last picked |
| `dishes`, `gift`, `page` | Progress of the first logbook page |
| `seen` | First times: `letter`, `harvest`, `water`, `salma` |
| `pip` | `st` 0 not found yet, 2 found and hungry (in the pool on Shell Islet), 3 a friend; `fed`, `pet` the day it last happened; `dry` breakfasts without a find; `finds`; `gift` waiting by the bed; `home` where he was told to stay |
| `cat` | `st` 0 two eyes in the greenhouse, 1 a friend; `k` her fur, `name`; `home` as for Pip; `pet`, `fed` the day it last happened; `finds`, `dry` |
| `day` | Only today: finds, earnings, and `u`, what was used once today |

`DECOR` keeps a list per zone (`k` of a room, or `deck`) of `{ i: thing, x, y }`, with `off` for a lamp that is out, `h` for food on a table, `b` for goods in a crate, and `stash` for things in store: a list of the same objects without a place, so a thing keeps what it remembers. `stock(i)` counts, `take(i)` takes one out, `store(zone, thing)` puts one away.

## The save

`localStorage['rumah-perahu-1']`: `{ rooms, ext, x, hour, life: DAY.state, decor: { z: zones, s: stash } }`. `loadGame` in `save.js` reads it. A save that breaks the building rules or cannot be read starts a new voyage. Furniture is kept under the room's `k`.

New field in `DAY.state`: add it to `fresh()`; old saves then get the default. Renaming or changing the meaning of anything saved: convert it in `save.js`, with an example in `tests/saves.test.js`.

## The sandbox

`js/sandbox.js`, opened with `?sandbox`. It saves under `lantern-tides-sandbox` and never writes `rumah-perahu-1`; the first visit begins as a copy of the real voyage.

- **Every release adds its moments and places:** a row in `SCENES` (`life` is what `DAY.state` holds then; `sky` puts the boat out at sea: `x`, speed `v`, who comes along in `call`, and `star`) and in `PLACES()`. New items and furniture appear by themselves.
- A button on one of the pages is a `DAY.btn('verb key', …)` and a line in `SAND_ACTS`.
- `tests/sandbox.test.js` opens every moment and place, and checks that the real voyage is unchanged.

## Numbers that decide how the game feels

All in the tables of `items.js`.

| What | Now |
|---|---|
| Walking, jogging | 126 and 193 in `update.js`. The step follows through `PACE` and `STRIDE` in `hero.js`; change them together |
| A day | 20 hours of `HOUR` 36 seconds: 12 minutes |
| Energy | 60. Hook 3, pick 3, water a row 1, sow 1 |
| Crops | `CROPS`: watered nights until ripe. Not watered: it waits, it never dies |
| Dishes | `DISHES`: ingredients. What they give back: `eat` in `ITEMS` |
| Kitchen repair | `REPAIR` |
| Night stall | `STALL`, open from 17:00 after the first page |

## What things do

A row in `THINGS`: `id: T(name, place, action, options)`.

- **Place:** `floor`, `rug`, `wall`, `ceil`, `top` (stands on a surface, or on the floor), or `front` (small, nearer to us: it may stand before furniture, never before a door).
- **Options:** `top` others can stand on it, `keep` the room needs it, `seat` height of a seat, `glow` where a lamp shines, `eat` energy.
- **Actions** (`doing` and the table above it in `decor.js`):

| Action | What happens |
|---|---|
| `cook`, `grow`, `sleep`, `map`, `arrange`, `journal`, `craft` | Opens that part of the game |
| `sit`, `light`, `window`, `wait`, `read`, `memory` | Rest for energy; lamp on or off; what drifts nearby; an hour passes; a page of a book; Wren's words |
| `put`, `chest`, `drawer` | Food on a table; storage; a daily find |
| `spice`, `snack`, `plant`, `canful`, `barrel`, `rug`, `ring` | A small daily bonus or change |

A new action is a function there that returns `{ s: sign text, act: gesture, f: what happens }`. It **must** change something or tell something. `tests/things.test.js` tries every thing.

**Furniture in styles** (`js/furniture.js`): ten pieces in three styles, `chair_captain` and so on. Their rows are copies of the plain ones (`FURNITURE.rows`), so they behave the same; `kin` says what they can take the place of. `DECOR.swap` puts one where the old one stood, with everything that was in and on it. `FURNITURE.today(who, day)` is what a seller has: three of ten, others tomorrow. What a room needs (`keep`) may go into store once another of its kind stands there (`DECOR.needed`).

Things to make at a workbench or toolbox: `CRAFT`. What stands in a new room: `START`.



### The trial under the water

`js/deep.js` is a trial (docs/PLAN.md, 2a+f) that only the sandbox opens, with `DEEP.start()`; the scene is "Trial: under the water". Until then none of its pictures is loaded. While it is open, `FISH.tap`, `press`, `lean`, `bend`, and `FISH.st` hand over to `DEEP`; what a catch costs and brings stays in `FISH.won`. `LIVES` says how deep a fish lives and how it is tempted, `cares` whether it wants the hook now. The camera asks `DEEP.view`. Its pictures come from `python3 art/kit/deep.py`, not from `npm run art:pack`, and are listed in `js/deep-art.js`. If the trial is dropped: remove these files, `img/deep_*`, the sheet `deep` in `js/draw.js`, and the lines with `DEEP` in `fish.js` and `camera.js`.

### Lamps outside

A string of lamps (`lampstring`, type `string` in `THINGS`) has no place of its own: `spanAt` in `js/decor.js` finds the two neighbouring lantern posts around its middle, `hang` how high it is at a point, `lampsOf` its lamps. After anything on deck was moved, taken away, or put up, call `DECOR.restring()`: strings follow their posts or go into store. `DECOR.bright(x, d)` says if a lamp burns near a place; the hen's bedtime and the fish ask it. The deck and the whole raft are **one zone** (`host.tail`), and `RAFT.lanes()` names what must stay free there.

### Old cards

A card that is asked for more than its largest picture (`MAX_TEXTURE_SIZE`; 4096 on many older phones, 2048 at the least) says nothing and paints **black boxes**. `img/items.webp` and `img/wild.webp` are wider. So `drawImage` and `load` in `js/glass.js` cut such a picture into overlapping pieces (`inPieces`), and a picture for which memory runs out is halved. `?gl=on&glmax=2048` imitates such a card; `tests/oldcard.test.js` compares every icon and creature with a plain canvas. Black boxes are never a failed download: a picture that failed to arrive is asked for again and holds the dark screen.

## Sound, feel, and Pip

- **How it must sound** (Ardy, 22 December 2026: the first version was "a broken radio"). What was wrong: endless noise as the sea, which on a phone without bass is only hiss; a sawtooth engine; beginnings of 2 to 4 ms; up to 58 % of the energy above 2.5 kHz. The rules now, measured by `tests/sound.test.js`: notes (sines in C pentatonic) lead and noise only colours them; nothing begins within 5 ms; almost nothing above 2.5 kHz; what is heard all the time (steps, taps) is the quietest; the sea swells and falls to nothing. Everything passes `desk`: a small room that answers and one warm filter.
- **A sound** is a row in `SOUNDS` in `sound.js`. `SOUND.play(name, { pitch, vol, pan })` plays it; each time a little different. `v` is how loud. No permission, no sound, no error: it starts with the first touch and stops when the tab is hidden. `lab/sound.html` gets a button by itself. `tests/sound.test.js` records every row and checks loudness, length, and that every name the game asks for exists.
- **A kind of work** is a row in `HITS` in `feel.js`: how long the arm rests, how far the picture jumps, the sound, the bits. `FEEL.hit(kind, x, y, { loc, key })`; `loc` 1 is on the ship, 0 in the world, `key` names what sways. `FEEL.fly` sends a find to the bag; `gain` in `day.js` calls it. The number in the bag is right at once, the flight is only a picture.
- `day.js` and `decor.js` reach both through `host` (`sound`, `hit`, `sway`, `fly`).
- **Pip** walks exactly where the hero walked, a little behind (`trail` in `company.js`), so he needs no route of his own. Call `PIP.settle()` after anything that moves the hero or the rooms in one jump. He is drawn by `PIP.draw` in three places: on deck, on land, in the open room.
- When he is owed a label it comes from `PIP.option` (just greeted), then the room and its things, and last `PIP.nearby`.

## Sailing

- **By herself:** `VOYAGE.go(port)` in `voyage.js`; the sea map calls it ("Sail here"). `update` sets the lever each step so that she brakes in time and stops at `portX(port)`. Any call of `steer` takes the helm back. Arranging and decorating hold her; asleep under way, he wakes at the quay (`landfall`). Chosen on land, he goes aboard first.
- **By hand:** full speed is 330, she alone sails at 0.8 of it. `VOYAGE.stopAt()` is where she would come to rest; a lantern buoy floats there (`buoy` in `art/kit/wild.py`), and its lamp burns and the anchor shines when `ASHORE.reaches` finds a quay from that spot. Stopped up to 240 short of a quay, she drifts to it (`moor`).
- `tests/voyage.test.js` sails to every place.

## The raft

- `js/porch.js`, `PORCH`: the mailbox and the chest at the stern, only what is seen of them. The flag stands while `STORY.mail()` says that something waits (`PORCH.letters = true` or `false` overrules it, for tests; `null` gives it back). `PORCH.open` opens the little door of the mailbox. The chest needs nothing: it shows `DAY.state.crate`, stays open while something is in it, and opens for whoever comes near. `PORCH.MAIL` and `PORCH.CHEST` (also `DAY.CRATE`) are their middles. The sheet `boxes` paints them, `drawStill` puts them into the mirror.
- `js/post.js`, `POST`: the page of the mailbox, to look at: `show({ letters, todo })` for both leaves, `read(letter, answer)` for one letter alone. The shapes of the data stand at its top; it reads nothing of the story itself. A new sender without a face is a row of `SENDERS`; somebody of the town needs none, the stamp is the face. Called through `js/postbag.js`.
- `js/postbag.js`, `POSTBAG`: the words of every letter, written once (the helm, the drawer, the raft chest, Penny, the bottles), and what the two leaves hold. `read(name, answer, above)` opens one and keeps it; `DAY.state.post = { name: day first opened or null }`; a voyage from before reads it off what it already saved. A new letter is a row of `LETTERS`, opened with `read`.
- **The veil** (`veil`, `veiled` in `js/draw.js`): while he is aboard, a thin colour of the sky lies over everything on land except the people. Wrap the `paint` of a new sheet on land in `veiled(...)`. With a card it is `c.veil`, a colour in the brush, and costs no painting; without one the sheet is painted again five times while it changes, so its `key` needs `veilStep()`. Do not lay it on with `source-atop`: the brush of the card knows no such word.
- `js/raft.js`, `RAFT`: Wren's raft behind the stern, numbers of the boat -440 to 336. It lies as high as the deck, so feet, paths, and gangplank stay one way. **Ask `tail()` where the boat ends**, not `sternX`, and **`deckAt(x)` how high the boards lie**: the wreck lies up to 16 lower and rises as lumps go. A walk still names the deck: `{ s: 0, y: DECK }`.
- **The wreck:** `LUMPS` in the order in which the tide loosens them, six a day, the first beside the boat; `KIND` says what each gives. Tobi's work stands in `jobs` and `hire`; `RAFT.dawn` makes it whole.
- **Rows of beds:** `DAY.work(row, i)` works for any row: `{ beds, x(i), go(x), y, u, key, free }`. The greenhouse is `house(room)`, the field is `plot()`. `everyBed()` is all of them, for the night and for counting. `state.can` is 2 with the wide watering can: three beds in one go.
- **Drawn** on the sheets `raft` (boards, lumps), `raftplants` (what grows, signs from far away), and `raftmirror`. Pictures: `art/kit/raft.py`, which join `BOAT_ART`. How far one may look: `leastZoom()`.
- A voyage from before the raft has no `state.raft` until the next `dawn`. Test: `tests/raft.test.js`.

## Friends who come along

- `js/company.js`, `COMPANY`: following, staying, strolling at home, for everyone small who lives with him. `COMPANY.walker({ me, S, name, friend, gap, bed, call, nest, stay, who, face, can, unmet })` gives one of them his legs: `settle`, `update`, `option` (follow or stay), `visit`. `COMPANY.along(who)` sends everybody else home: **one at a time**. A new pet is a file like `js/cat.js` with its own walker, a sheet in `people()` of `js/draw.js`, a line in `touch.js` and `actions.js`, and `settle` where `PIP.settle` stands.
- `js/cat.js`, `CAT`: the meeting, fur and name, petting, a fish a day, what she brings. Her parts are on `img/cat.webp`: one row for each fur (`CATS` in `art/kit/creatures.py`), the last fur is the shadow before she is known, and the five rows below hold the legs of her far side, darker. `walking` moves her: `GAITS` has a walk, a trot, and a gallop; `me.step` counts strides by the way she really went, so a paw on the ground does not slide; `limb` bends knee and elbow to reach the paw. Look at it with `node tests/cat-frames.js`.
- **The page “Pets”** in the logbook is `COMPANY.page()`; `COMPANY.ask('come' or 'go', who)` answers its buttons, from anywhere.
- **The Breakwater** is `MOLE` (`js/breakwater.js`), a place like Shell Islet. Pell is one of the townspeople whose door and spots lie out there, so `PEOPLE.update` also runs near `MOLE`. The kite is an arc: `a` is its place on the circle, a touch adds speed, and the wind pulls it back to the top.
- **The contest** is `CONTEST`: `FISH.won` reports every catch. The neighbours' fish come from the day's number, so a loaded save changes nothing.
- **The oven** is `OVEN`. `DECOR.grow` makes the kitchen longer on the side away from its door by moving what is in it, `OVEN.fit` does the same for a save or a sandbox scene that disagrees, and `roomW`, `doorAt`, and the picture `inside_kitchen2` follow `host.grown()`.
- **The beacon pages and paths** are `BEACON`. `PAGES[p].lists` holds two lists, `S().set` says which this game has. What a path or a page changes is asked where it happens: `BEACON.on('cook')`, `BEACON.whole('sea')`.
- **The sea parrot** is `BIRD` (`js/bird.js`), a walker with a `follow` of her own: a soft spring towards his shoulder or a place behind him. `S().job` is what she carries; it is saved, and `deliver` runs once she has reached him. `FRIENDS.sent` and `BOARD.sent` do by courier what `offer` does by hand. `BIRD.row` puts Ondo on the quay every ninth day.
- **Jumping** is `LEAP` (`js/leap.js`): `blow(kind, side)` sends something by on the wind, `AWNINGS`, `BELLS`, and `BOUGH` are the places, `steer` lets him leap after a touch, `bounce` is asked by `js/update.js` before he lands. `PEOPLE.copy(x)` makes the children jump, `ISLE.bump(x)` shakes a tree. `S().met` remembers what was explained, `got` what was had today.
- **A mystery seed** (`s_mystery`) becomes a bed with `q: 1`: its crop is settled when it is sown and told when it sprouts.
- **A scarf** is `COMPANY.scarf(c, who, x, y, size, sway)`, drawn from `img/scarf.webp` (`SCARVES` in `art/kit/creatures.py`, one row for each cloth of `js/looks.js`, in the same order). Kept in `S().scarf`.
- **Clearing the raft** (`js/raft.js`): `want(i)` puts a lump on a list, `begin` works through it in one chain (`DAY.breakChain()` gives the number, `DAY.inChain(id)` asks whether it still counts). What is not `loose` takes `PULLS`.
- **`FISH.near`** answers a touch anywhere on the water, after everything else had its chance.
- **Pip** is `st` 2 as soon as the chapter `whole` has happened: `PIP.settle()` looks, so no order of events can lose him.
- **Longer goals:** `DAY.sides()` says them, `drawSides()` in `interface.js` shows them under the star; `view.sides` is the choice of the device.
- Tests: `tests/cat.test.js`, `tests/pip.test.js`.

## The first pages and his looks

- `js/first.js` (`OPENING`) writes `DAY.state.me = { name, boat, flag, first, who, cut, wear, skin, hair, shirt, legs, hat }`. No `me`: a voyage from before, everything as it was. `first` is `'cat'` or `'pip'`; `OPENING.first()` answers `'cat'` when there is none.
- `DAY.begin()` opens the pages while the letter is unread, then the letter itself. `OPENING.put()` makes the world look like `me`; call it whenever `DAY.state` was replaced (`begin()` does).
- Names go into pages as HTML. **Everything typed goes through `OPENING.tidy`** first.
- `js/looks.js` (`LOOKS`) dyes the hero's sheet: line stays line, shade becomes the new shade, light the new light. `PARTS` holds every choice; the first of each row is the painting. `HERO.dress(look, sheet, top)` puts it on; `top` is a row for `WARDROBE` (hair, hat, lashes, skirt), the same helper the townspeople use. Both canvases carry `piece = true`, so the card treats them like pictures.
- **Pip may have another name.** Write "Pip" in every sentence; `PIP.named()` puts in his name where words leave the code (toast, talks, questions, people).
- States: `pip.st` 1 is under the pot (only when he is first), 2 out and hungry, 3 a friend. `cat.st` 2 is at the pool (only when Pip is first), 1 a friend.
- Tests: `tests/first.test.js`. Every other test that starts a new voyage has the pages filled in by `tests/helpers.js` (`{ letter: false }` to do it by hand).

## Errands of small friends

- `js/errand.js`: `PLACES` is the whole content. `who` cat or pip; `x`, `y` where the paw or the scratch is; `up` how high she climbs; `out` where she comes out again. Kept: `DAY.state.err = { day, n, got }`. Two a day for both together, each place once.
- `WALK.job(steps, done)` in `js/company.js` sends any friend off: a list of `{ x, y, pace, hide, wait, start, jump, end }`; after the last one he walks back to the hero. **`done` is called exactly once, also when it is interrupted** (gangplank, door, a new day), so nothing is lost. While `me.job` is set he cannot be petted.
- Each mark is a sheet of its own (in `js/draw.js`), six in sight at most. One sheet around all of them was cut off: a `small` sheet does not hold the width of an island.
- Look at all places at once before calling them right: the paw must sit on the thing, and people must not stand before it all day.

## Sailing for its own sake

- `js/sail.js`. `kind()` says what the one sign (`#deed`) is now: `wave`, `sail`, `photo`, `horn`, in that order, or nothing. After wind or swell it stays for 0.6 s, so a late finger does not blow the whistle. `press()` does it; a press up to 0.4 s early still counts.
- Gusts and swell lie in the world, not on the clock: they are placed ahead by her speed when they come (`wind()`, `wave()`). `push()` is how much faster than her engine she wants to go, used once in `js/update.js`; it is zero while she sails by herself, so `js/voyage.js` still reckons right. `lift()` is added to `ship.bob`.
- Pictures: `STAGE.picture()` cut around the subject, 288 by 192, JPEG. They lie in the browser under the save's name plus `-album`, **apart from the save**, which is written often. The save only knows the day of each (`DAY.state.sail.album`). Sail state: `{ best, soft, album, met, frame, row, called }`.
- Sitting at the bow is the pose `sit` with `seatTarget` below zero: the deck is the seat.

## The length of a day

`dayLength` (`js/settings.js`, kept on the device) divides the speed of `world.hour` in `DAY.tick`, and nothing else. What counts in hours (shops, tide, churn, routines) follows by itself. What counts in seconds (walking, bites, errands) stays, so more fits into a long day; energy is what limits it.

## The Puffhen and the richer garden

- `js/hen.js`, `HEN`: the coop on the second place of the raft (`COOP`), the churn (`CHURN`), the hen, her egg. `job` and `hire` are Tobi's part, `shop` is Mira's, `dawn` hides the egg, `waiting` and `missed` speak in the evening. A new hiding place is a row of `HIDES`, a new kind of hen a row of `KINDS` here and of `HENS` in `art/kit/creatures.py`.
- **Drawn** on three small sheets, `churn`, `egg`, and `hen`, so that a step of hers paints nothing else. The coop is part of the sheet `raft`. `figure()` joins her five parts in a box of 56; the pages use it too (`<canvas data-hen="fog">`, `HEN.portraits`).
- **A soft shine is `TIDE.glint`** (`host.glint` in `day.js`). The brush of the graphics card (`js/glass.js`) has no `createRadialGradient`: it would stop the picture on a phone and pass on a PC without a card. `tests/brush.test.js` paints every sandbox scene with the card and finds such things.
- **What the garden does at night** stands in `day.js`: `wonders()` (giants, and the packet for a full harvest book) before the beds grow, `moonlight()` after the night of the moon market. A giant is three beds with the same `g`; `RAFT.plants` draws it, `reap` empties all three.
- Test: `tests/hen.test.js`.

## The boat from outside

- **What has a roof:** `hasRoof(room)` in `state.js`. Rooms with nothing standing higher and no ladder beside them get a roof; the others stay flat and one walks on them. `hasFloor` (paths), `platforms` (feet), gulls, smoke, and the pictures all ask this one function.
- **Painted once:** `cacheShip` paints rooms, hull, mast, and wheel on the sheet `boat`, as fine as the screen shows them at their nearest (`fineness`), and all of it once more into `shipCanvas` at one pixel a unit for the mirror and the moonlight. `shipKey` says when: `shipDirty` is set, a room closes, a new day, and three times as night falls. Rails, porch, and vines (`frontParts`) are sheets of their own in front of the hero; the vines sway because the card leans their sheet.
- **Honest windows:** `viewOf(room)` draws the real room with `DECOR.inside`, small, behind the `panes` of the front. Anything that changes a room from outside must set `shipDirty`.
- **Window light:** only when `DECOR.lights(room)` finds a burning lamp. It is painted into the light map in `draw.js`, with a pool on the boards and one in the water.
- **Touch:** `tapHouse` answers for the chimney and the yellow vines. It must leave doors, walls, and flat roofs alone: those are walks.

## Sky and sea

- **Colours:** `HOURS` in `sky.js` holds what the player should *see* at each hour. The light of the hour is multiplied over everything afterwards, so `AIR.lit()` works out the brighter colour that must be painted. Blue painted under orange light turns to mud: that was the old evening.
- **Sun and moon** are brighter than that light. `cutLight` puts a hole for them into the small light picture and cuts out all that stands in front (clouds, hills, trees, houses, boat).
- **Strokes:** everything that glints is `TIDE.glint(c, kind, x, y, w, h)`, thick in the middle and nothing at the ends. No rectangles on water. Call `TIDE.plain(c)` after a group.
- **Creatures:** a row in `KINDS` in `wild.js`: `often`, `when`, `come` (who arrives), `step` (true when gone), `draw`, `at`, `r`, `touch`. The scheduler keeps it to two groups at once. `WILD.call('dolphins')` brings one at once.
- **How often:** clouds, sea, mirror, and ripples are painted about ten times a second, foam and flag twenty times, gulls and fish in every frame while they move ("The stage"). The mirror of the land is put together from the sheets that stand above the shore.
- **Mistakes to avoid:** drawing from a *canvas* with `imageSmoothingQuality` 'medium' makes smaller copies of it again on every call: hills, clouds, and strokes use 'low'. Rows of a mirror laid one by one on the water leave lines, so they are joined in a canvas first. Setting `canvas.width` every frame throws its memory away: use `fitCanvas`.
- **Measuring:** a screen read back with getImageData changes how the browser draws. Open every canvas with the option willReadFrequently, let old and new take turns, and compare blocks of frames, since many things happen only every third one.

## People and gestures

`HERO.act('pull', done)` plays a gesture and then calls `done`. The gestures are in `ACTS` in `hero.js`. `HERO.doing` tells which one runs, `HERO.cancel()` stops it.

A third value says where the hand must go: `HERO.act('reach', done, () => ({ x, u }))`, across from the hero (left is negative) and up from his feet. It is asked again every frame, so the hand can follow a door that swings. Things in rooms get this by themselves: `doing` in `decor.js` returns `at` (where he stands), `aside` (he works from beside the thing), and `aim`, and `perform` in `actions.js` walks him there first. `ASIDE` and `SOIL` hold the distances. `tests/aim.test.js` measures whether hands and water arrive.

A door is `leaf` in `ROOMS`: its edges, height, and knob in the front picture. `drawDoor` cuts it out of that picture and turns it on its hinge by `r.open` (0 to 1).

`FOLK` (`js/data.js`) holds only the two painted people of the older pictures. Everyone in Lantern Harbor is alive:

| Where | What |
|---|---|
| `TOWNSFOLK` in `js/town-life.js` | Name, house, lane (how far in front he walks), pace, until when his window is lit |
| `ROUTINE` | His day: `{ at: hour, hold, do: [spots] }`. The last row whose hour has come applies, and he goes round its spots. `page: true`: only once Salma cooks again. Spots are made with `at`, `sit`, `bench`, `stool`, `rim`, `stump`, `swing`, `ship`, `run`, `into(house)`, `stay(house)` |
| `LINES`, `DUETS` in `js/town-talk.js` | What they say, with conditions (listed at the top of the file). `TALK.line(q)` takes the line that fits most closely and remembers it in `state.folk` |
| `PEOPLE` in `js/people.js` | The machine: walks them, takes them through doors, lets them meet and talk. States: walk, enter, in, wait, leave, stay, play (on the ship in the park) |

- The town is only alive while it is near. When the clock jumps (sleep, voyage, sandbox) `PEOPLE.settle()` puts everyone where he belongs.
- What is in a hand changes only behind a door: a row with something new begins with `into`.
- A spot within 30 units of somebody is taken; the next one is tried.
- `PEOPLE.put(id, x, dir, hold)` makes somebody stand still, and `PEOPLE.frozen` stops them all: for tests and pictures.
- Words over a head: `PEOPLE.speak(q, s)`. The bubble (`drawSpeech` in `js/draw-hero.js`) follows him and breaks into lines.
- `tests/life.test.js` lives through a whole day. Run it after every change of a row.

`makeFigure({ part, pos, look })` gives a figure. Without `look.wear` it is the hero. With it, `WARDROBE(L)` (`js/wardrobe.js`) is asked at each step of `draw` for what belongs there: `hairBack`, `below` (skirt), `chest`, `around` (shawl, coat), `sleeve`, `beard`, `hat`. After any change to `hero.js`, the hero himself must look the same, dot for dot.

## Inside the houses of a town

`INDOORS` (`js/indoors.js`). A room is a place on land far beyond the map (`x0`, 40000 and more), so walking, talking, and touching work in it unchanged. `INDOORS.now()` tells by `player.x` which room he is in, or null.

- A row in `ROOMS_IN`: `door`, `host` and `at` (who sells, where he stands), `counter` (its picture lies in front of him), `guests`, `lamp`, `open` (hours), `spots` (what answers), `free` (one may pay into the tin when nobody is there). x counts from the left wall.
- Pictures: `ROOMS` in `art/kit/indoors.py`; the places in both files must match.
- The town stands still meanwhile. Whoever is `in` that house by his routine is shown as a guest; on leaving, everyone goes back behind the door.
- Sheets: `indoors` (opaque), then the people, then `counter`. Every other outdoor sheet rests; a new sheet that belongs indoors must be added to the list in `js/draw.js`.
- A new house: a row in both files, `house(x, name)` in `SPOTS` (`js/town.js`), a place in the sandbox. **It needs a use of its own.** `tests/indoors.test.js`; in a test `t.goIn('marisol')`.

## Gullrest

`js/isle.js` owns what happens there: the axe in the stump, felling, growing, the bridge, the fire, the nest, the woodpecker. A place is written `X(u)`, u being how far along the island it stands, as in `art/kit/gullrest.py`.

- **One touch on a tree fells it.** He goes on swinging until it lies, or until he is sent elsewhere, is too tired, or the bag is full. One energy a swing; `KINDS` says how many swings and what it gives.
- `stage(tree)` follows from the day it was felled (`DAY.state.isle.t`): stump, sprout, sapling, and after four days a tree. A planted nut needs as long.
- The creek is a gap in the ground. `bounds` holds him back until the bridge is mended, `moorings` keeps the boat on the beach side. The two trees on that side give exactly the six logs.
- `option`, `target`, `tap` answer the same questions as in `js/town.js`. What was touched goes before what lies next to it.

**Swings** (`js/swing.js`) belong to no place: `SWING.add({ x, top, seat })`, then `SWING.sit(q)`. It swings by weight and length of rope. A push fits best in the middle of the way forward, and a missed one costs nothing. While he sits, `HERO.s.ride` is the swing, and his hands and legs follow it.

A row may say `most`, how far it goes: two swings under one tree must not meet. Whoever sits there is `who`, `'hero'` or the id of somebody.

## The little park

`js/park.js` owns the east end of the quay, painted by `art/kit/park.py`: swings, fountain, ship, draughts, flower bed. `spots()` lists what the hero can do; `target` says where a finger sends him.

- **The ship on dry land.** `PARK.step(dt, ax)` takes the hero's step while he is on the ladder or the slide, and `me.leg` says where he is: `up`, `deck`, `slide`, `down`. On her deck he walks as always, only the floor (`PARK.floor`) and the ends (`PARK.bounds`) are hers. Walking past an end takes the slide or the ladder, so every tap elsewhere simply works.
- **Townspeople use the same things.** A spot with `swing: 0` or `ship: 'wheel'` in `ROUTINE` is enough. In `js/people.js` they are then in the state `play`, and `q.high` is how far above the ground they are.
- **On a slide the legs follow the slide.** `PARK.feetAt(x)` gives the place of the feet, `HERO.s.slope` receives it. The body is never turned as a whole.
- **Everybody's bed.** `DAY.state.park.bed` counts the days it was watered, `NEEDS` says from how many it looks like `bloom_1` to `bloom_4`. It never withers. When full it gives a posy every second day.
- **Draughts.** `puzzle(n)` deals from a pack of 160, each with exactly one way to take all three dark pieces. The answer is built first, then checked with `chains`.
- **Company.** `FRIENDS.share(q)`: something enjoyed side by side is worth ten points, once a day for each.

**What can be made after the bridge:** whatever in `CRAFT` takes a `log` (`DECOR.makes`).

## The bag, gifts, and hearts

`js/bag.js`: sixteen squares, 99 of a kind in each; the first eight are the belt. `BAG.held()` is what he holds. A full bag never loses anything: what would be picked up stays where it is (`DAY.crammed`), and what an old save holds beyond sixteen stays too.

`js/friends.js`: `WHO` says what everybody loves, `SAYS` what they answer, `LEVEL` how many points it brings. The numbers are Stardew Valley's (`docs/PEOPLE.md`). With something in his hand, a touch on a person offers it (`FRIENDS.offer`). The four without hearts look at it and give it back (`KEEPS`), and so does Pip (`THINKS` in `js/pip.js`).

`js/story.js`: a talk is a list of beats, `[who, words]`, `{ pick }`, or a function. While `STORY.talking` the clock (`DAY.tick`) and the feet stand still, and the key that ends a talk does nothing else. `CHAPTERS` are tried every step; at most one a day opens by itself, so an old voyage does not get them all at once. Only the shadow under the boat is free of that rule. Kept: `DAY.state.story = { did: { chapter: day }, told: { person: day } }`. `goal()` feeds the star once page 1 is done.

`js/board.js`: `pin()` hangs two notes a day, drawn from the day's number, so the board is the same whenever one looks. A note asks only for what is in `DAY.state.had` (set by `DAY.give`; a voyage from before is seeded from its bag and dishes). `FRIENDS.offer` asks `BOARD.offer` first: a note is handed over before a gift or a greeting.

`js/surprise.js`: `plan()` settles the day's two at dawn, also from the day's number: none within five days of the last time, never more than two quiet days. The rainbow is a sheet of its own at half resolution, and it stays with the sky.

`js/fish.js`: one row per fish in `KINDS` (waters, hours, how common, length, pull, `easy`: the line never breaks). `shadows` swim near him whenever `can()`; `tap(x, y)` or `option()` casts, at a shadow or, through `castAt(x, y)`, at a place where a fish then swims in (a cast given up leaves its fish, so nobody rerolls). `option()` shows as a sign after a short stand and `glow()` fades it, except before the first catch; the sign gives way to every other sign that can be seen (`js/actions.js`). `st` goes `cast` → `wait` → `bite` → `pull` → nothing; `press(true/false)` is the finger or the key, and touch.js and keys.js ask it first. `HERO.act('fish')` holds the pose for as long as it takes; `lean()` and `bend()` place the rod in his hand (js/hero.js) and the line (here) with the same numbers. Energy is taken only for a catch. Kept: `DAY.state.fish = { rod, float, book }`. A new fish: a row here, one in `ITEMS` and `ICONS` (js/day.js), one `@item` in `art/kit/items.py`.

The rod stands beside the crate (`take`, `drawRod`) until he takes it. `lesson()` is true until the first catch: `advice()` gives the one sentence for `#lesson`, a bite waits nine seconds, and an easy shadow is always near. `pick()` makes the three great fish rare for the old rod.

### What a day's fish and a bed are worth

`DAY.worthOf(k, n, one)` is the only place that knows about fresh fish: `FRESH` (5) of a kind a day at the full price, the rest at half, counted in `state.day.sold` for shop and crate together. `YIELD` says what a bed gives, `AGAIN` which plants stay (`nights` until the next picking, `times` in all; the bed counts in `p`).

### Pictures by place, and the app

`js/pictures.js`: `FIRST` is waited for at the start, `LATER` has one list per place, fetched two at a time, the nearest place first. `ARRIVALS.wait()` is asked in every frame: if he sees, or within 1500 units will see, a place that is not whole, the world stands still behind `#load` until it is. With a graphics card each picture is unpacked on another thread and handed over between frames.

`node site/build.js <folder>` makes what is published: the game, and the service worker (from `site/sw.js`) with the fingerprint of every file. One version is always whole; a new one is fetched beside it (only changed files) and takes over at the next start, before play begins, or from Settings. In the repository there is no service worker, so nothing old is ever shown while working. `tests/app.test.js` plays the published game without a connection and through an update.

**Files that are missing or broken.** `INSTALL.check` (Settings, "Check and repair") asks the service worker to read every file and compare its fingerprint; what differs is fetched again. A picture that fails to load is asked for once more with `?again=`, which goes past the copy on the device and replaces it. `tests/app.test.js` breaks two files and looks.

**Nothing may darken the whole picture.** `GLASS.careful` (`js/glass.js`) paints each sheet: if one throws, it is left out, the brush goes back to how it was, and the error is thrown again outside the picture, once, so tests still fail. Until 23 December 2026 the outline of a rectangle threw while a fish took the bait, and the screen went dark on every device with a card. The lesson: **`tests/brush.test.js` must play every state of a thing, not only its scene.** `cardGone` (`js/main.js`) saves and opens the page again when the card stays away for four seconds.

`js/shell.js`: like `js/isle.js`: `spots()` (what one can do, and where he stands for it), `option(x)`, `target(x, y)`, `draw()`. `low()` is the tide. The castle belongs to one day: `built()` is 0 on any other.

`js/market.js`: `on()` is true on every seventh day from 17 to 23. While it is, `MARKET.row(id)` takes the place of the person's row in `ROUTINE`. `flash()` starts the light from the sea, `shine()` says how bright it is now; the sheet `beam` in `js/draw.js` paints it above the light of the night.

A room without anybody behind a counter (the hut) is a row of `ROOMS_IN` without `host` and `counter`; `gate()` says where its door is, since it is not one of `TOWN.doors`.

A chapter with `when: () => false` is opened by hand: `STORY.tell('whole')`, or by what somebody says (`percy`). One without `ask` leaves no question behind.

**Tests that need a quiet voyage** use `REPAIRED`: its chapters are told already. Without that, Penny's letter opens over the test.

## Going ashore

`player.on` is `ship` or `land`, and only `ASHORE` (`js/ashore.js`) changes it. A docked boat that has stopped has a gangplank at the end that lies at a quay, the bow first (`ASHORE.plank()`). On land the boat and everything on it are out of the picture, the camera comes closer, and the sign of this place brings him home. If neither end reaches a short quay, the boat drifts on by itself until one does (`moor`). In a test: `await t.ashore()`, `await t.aboard()`.

`TOWN` (`js/town.js`) paints a port that comes from the kit and holds what answers there: a row in `SPOTS` is `{ x, s: name, f }`. A person within 34 units goes before it. Pictures and places come from `js/town-art.js`, made by `pack.py`.

## Panels, signs, messages

| Call | Use |
|---|---|
| `toast(text, seconds)` | One line that fades |
| `DAY.panel(name, draw, act)` | A page with things to choose. Recipe in `docs/UI.md` |
| `DAY.shelf`, `DAY.about`, `DAY.tabs`, `DAY.btn`, `DAY.icon` | Its parts: pictures, the card, tabs, buttons, icons |
| `openPanel(html, onClick, closeLabel)` | A page to read. Buttons carry `data-a`, and the function in the second place receives it. Without a label it closes with the X, with one it has a plank at its foot |
| `showSlip('status' or 'goal', seconds)` | Lets the watch or the star speak |
| `nearbyAction()` | The one thing possible here. Its text shows above the hero, E or a tap does it |

Player text is short, warm, plain English. A disabled button says why.

## Recipes

**A dish.** `ITEMS`: `porridge: { n: 'Oat porridge', sell: 40, eat: 26, dish: 1 }`. `DISHES`: what goes in. `ICONS`: its place in `img/items.webp`, and the picture there. Then `node tests/run.js kitchen`.

**A thing.** A row in `THINGS`, its picture on the sheet (`docs/ART.md`), a way to get it (`CRAFT`, `GIFTS`, or a shop). Then `node tests/run.js things decorate`.

**A style of furniture.** A row in `MANNERS` and a branch in `post`, `rail`, `board`, `front`, and `cloth` (`art/kit/sets.py`), and a row in `STYLES` (`js/furniture.js`) with prices or recipes. Look at it with `art/kit/together.py`. Then `node tests/run.js furniture things decorate`.

**A room.** A row in `ROOMS` (width in cells, `door`, `leaf`, `lamps`, `panes`), one in `ROOFS` (`data.js`), in `decor.js` its inside width and door in `ROOM` and its furniture in `START`, `inside_*` in `PICTURES`, and `front_*` and `roof_*` as parts in `art/kit/boat.py`. Then `node tests/run.js doors ship structure`.

**A place.** A row in `PORTS`: picture, x, `quay` where one can walk, `dock` where the ship stops. Gathering spots in `NODES`.

**A goal.** `goal()` in `day.js` returns one line, the next clear step. Never two.

## Mistakes already made once

- **A long tap list hides a closed door.** Screens are narrow: a target can be outside the picture. Test in portrait.
- **Rooms are wider inside than outside.** Ask `DECOR.zone(room)`, do not compute from the grid.
- **Random patterns came from the length of a name.** Renaming a room changed its wood grain. Seeds are written down now.
- **An index from a joint angle went below zero** and froze the game. Limit every index that comes from movement.
- **Lamps with `lighter`** burned the picture out. Lamps now warm a light map.
- **A word the card's brush does not know stops the picture** on every device with a graphics card, while tests without one pass: `roundRect` on the swing. `node tests/run.js brush` paints every scene and place of the sandbox with the card, in five seconds. Add new moments there.
- **A sheet of icons grew, and one size of it was written down as a number** (`style.css`, small screens): the goal showed an axe. Ask `--icons`.
- **Tests that wait a fixed time** fail on a busy computer. Wait for the thing itself: `t.until(...)`.
