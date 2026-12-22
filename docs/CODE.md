# Code guide

For whoever changes the game. `AGENTS.md` has the rules; this file has the shapes, names, and recipes.

## One frame

`main.js` calls `frame(t)` for every screen refresh:

1. `update(dt)`: ship, helm, ladders, walking, jumping, clock. Then `DAY.tick`, particles, and `updateHero`.
2. `moveCamera(dt)`.
3. `draw()`: sky, far shore, clouds, sea, ports, boat, people, light, signs.
4. A few times per second `updateHud()`; every few seconds `saveGame()`.

`update` is switched off for the world while a panel, Arrange, or Decorate is open.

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
| `beds` | Six beds: `null` or `{ c: crop, d: watered nights, w: watered today }` |
| `kitchen` | 0 broken, 1 being repaired, 2 ready under the tarp, 3 in use |
| `crate` | What is in the shipping crate, sold at night |
| `got`, `picked` | Drift hooked today; the day each gathering spot was last picked |
| `dishes`, `gift`, `page` | Progress of the first logbook page |
| `seen` | First times: `letter`, `harvest`, `water`, `salma` |
| `pip` | `st` 0 not heard yet, 1 scratching, 2 out and hungry, 3 a friend; `fed`, `pet` the day it last happened; `dry` breakfasts without a find; `finds`; `gift` waiting by the bed; `home` where he was told to stay |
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

All in the tables at the top of `day.js`.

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

Things to make at a workbench or toolbox: `CRAFT`. What stands in a new room: `START`.

## Sound, feel, and Pip

- **How it must sound** (Ardy, 22 December 2026: the first version was "a broken radio"). What was wrong: endless noise as the sea, which on a phone without bass is only hiss; a sawtooth engine; beginnings of 2 to 4 ms; up to 58 % of the energy above 2.5 kHz. The rules now, measured by `tests/sound.test.js`: notes (sines in C pentatonic) lead and noise only colours them; nothing begins within 5 ms; almost nothing above 2.5 kHz; what is heard all the time (steps, taps) is the quietest; the sea swells and falls to nothing. Everything passes `desk`: a small room that answers and one warm filter.
- **A sound** is a row in `SOUNDS` in `sound.js`. `SOUND.play(name, { pitch, vol, pan })` plays it; each time a little different. `v` is how loud. No permission, no sound, no error: it starts with the first touch and stops when the tab is hidden. `lab/sound.html` gets a button by itself. `tests/sound.test.js` records every row and checks loudness, length, and that every name the game asks for exists.
- **A kind of work** is a row in `HITS` in `feel.js`: how long the arm rests, how far the picture jumps, the sound, the bits. `FEEL.hit(kind, x, y, { loc, key })`; `loc` 1 is on the ship, 0 in the world, `key` names what sways. `FEEL.fly` sends a find to the bag; `gain` in `day.js` calls it. The number in the bag is right at once, the flight is only a picture.
- `day.js` and `decor.js` reach both through `host` (`sound`, `hit`, `sway`, `fly`).
- **Pip** walks exactly where the hero walked, a little behind (`trail` in `pip.js`), so he needs no route of his own. Call `PIP.settle()` after anything that moves the hero or the rooms in one jump. He is drawn by `PIP.draw` in three places: on deck, on land, in the open room.
- When he is owed a label it comes from `PIP.option` (just greeted), then the room and its things, and last `PIP.nearby`.

## The boat from outside

- **What has a roof:** `hasRoof(room)` in `state.js`. Rooms with nothing standing higher and no ladder beside them get a roof; the others stay flat and one walks on them. `hasFloor` (paths), `platforms` (feet), gulls, smoke, and the pictures all ask this one function.
- **Painted once:** `cacheShip` paints all rooms into `roomsCanvas`, as fine as the screen shows them at their nearest (`fineness`), and the whole boat into `shipCanvas` at one pixel a unit for the mirror and the moonlight. It runs when `shipDirty` is set, when a room closes, on a new day, and three times as night falls. Live on top of it: hull, mast, wheel, deck things, flag, and the vines, which sway.
- **Honest windows:** `viewOf(room)` draws the real room with `DECOR.inside`, small, behind the `panes` of the front. Anything that changes a room from outside must set `shipDirty`.
- **Window light:** only when `DECOR.lights(room)` finds a burning lamp. It is painted into the light map in `draw.js`, with a pool on the boards and one in the water.
- **Touch:** `tapHouse` answers for the chimney and the yellow vines. It must leave doors, walls, and flat roofs alone: those are walks.

## Sky and sea

- **Colours:** `HOURS` in `sky.js` holds what the player should *see* at each hour. The light of the hour is multiplied over everything afterwards, so `AIR.lit()` works out the brighter colour that must be painted. Blue painted under orange light turns to mud: that was the old evening.
- **Sun and moon** are brighter than that light. `cutLight` puts a hole for them into the small light picture and cuts out all that stands in front (clouds, hills, trees, houses, boat).
- **Strokes:** everything that glints is `TIDE.glint(c, kind, x, y, w, h)`, thick in the middle and nothing at the ends. No rectangles on water. Call `TIDE.plain(c)` after a group.
- **Creatures:** a row in `KINDS` in `wild.js`: `often`, `when`, `come` (who arrives), `step` (true when gone), `draw`, `at`, `r`, `touch`. The scheduler keeps it to two groups at once. `WILD.call('dolphins')` brings one at once.
- **What is kept instead of painted again:** the whole view above the shore for three frames while the camera stands still (`farCanvas`), the sky alone while sailing (`showSky`), the mirrors and the ripples for three frames each. While sailing, a kept picture stays at the place where it was made.
- **Mistakes to avoid:** drawing from a *canvas* with `imageSmoothingQuality` 'medium' makes smaller copies of it again on every call: hills, clouds, and strokes use 'low'. Rows of a mirror laid one by one on the water leave lines, so they are joined in a canvas first. Setting `canvas.width` every frame throws its memory away: use `fitCanvas`.
- **Measuring:** a screen read back with getImageData changes how the browser draws. Open every canvas with the option willReadFrequently, let old and new take turns, and compare blocks of frames, since many things happen only every third one.

## People and gestures

`HERO.act('pull', done)` plays a gesture and then calls `done`. The gestures are in `ACTS` in `hero.js`. `HERO.doing` tells which one runs, `HERO.cancel()` stops it.

A third value says where the hand must go: `HERO.act('reach', done, () => ({ x, u }))`, across from the hero (left is negative) and up from his feet. It is asked again every frame, so the hand can follow a door that swings. Things in rooms get this by themselves: `doing` in `decor.js` returns `at` (where he stands), `aside` (he works from beside the thing), and `aim`, and `perform` in `actions.js` walks him there first. `ASIDE` and `SOIL` hold the distances. `tests/aim.test.js` measures whether hands and water arrive.

A door is `leaf` in `ROOMS`: its edges, height, and knob in the front picture. `drawDoor` cuts it out of that picture and turns it on its hinge by `r.open` (0 to 1).

Someone on a quay is a row in `FOLK`: x, one line, and for a real person an id and a name. The id is a function in `DAY.people`, which opens a panel.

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

**A room.** A row in `ROOMS` (width in cells, `door`, `leaf`, `lamps`, `panes`), one in `ROOFS` (`data.js`), in `decor.js` its inside width and door in `ROOM` and its furniture in `START`, `inside_*` in `PICTURES`, and `front_*` and `roof_*` as parts in `art/kit/boat.py`. Then `node tests/run.js doors ship structure`.

**A place.** A row in `PORTS`: picture, x, `quay` where one can walk, `dock` where the ship stops. Gathering spots in `NODES`.

**A goal.** `goal()` in `day.js` returns one line, the next clear step. Never two.

## Mistakes already made once

- **A long tap list hides a closed door.** Screens are narrow: a target can be outside the picture. Test in portrait.
- **Rooms are wider inside than outside.** Ask `DECOR.zone(room)`, do not compute from the grid.
- **Random patterns came from the length of a name.** Renaming a room changed its wood grain. Seeds are written down now.
- **An index from a joint angle went below zero** and froze the game. Limit every index that comes from movement.
- **Lamps with `lighter`** burned the picture out. Lamps now warm a light map.
- **Tests that wait a fixed time** fail on a busy computer. Wait for the thing itself: `t.until(...)`.
