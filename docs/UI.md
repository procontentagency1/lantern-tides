# Interface guide

What is on the screen, why, and how to add to it. The picture is the game; the interface is a guest in it.

![Every screen on a phone held sideways](img/ui.webp)

## What was wrong (audit of 22 December 2026)

Ardy's words: too many signs, crowded, confusing, nothing hideable, everything appears at once, and it spoils a beautiful picture. Photographed on the size of Ardy's phone (720 x 290 inside a browser, 360 x 670 upright):

| Found | Now |
|---|---|
| Seven signs always on screen, five rows of them upright, over the hero | Four round signs in the corners: watch, star, bag, menu. Energy and coins beside the watch |
| Every sign had the same weight | Three weights: press, panel, tell (below) |
| The route map was always there, but is only useful at the helm | Only at the helm. A real painted map is in the menu |
| Full screen and Help were permanent and are used once | In the menu |
| Words on buttons that a picture says faster | Painted icons. Words only in the menu, on planks inside pages, and in labels for screen readers |
| Panels were long lists; Close was at the bottom, out of sight | Pictures to choose from and one card about the chosen one. The X is always in the corner |
| Six word buttons over a quarter of the screen while arranging | Icons that appear when they can do something; the drawer folds away, also while dragging |
| Messages in the middle of the boat | At the edge: below outside, above in a room |

## Rules

1. **Quiet by default.** A walk on deck shows four round signs, the one sign of this place (below), and energy and coins beside the watch. Nothing else. Under 9 % of the smallest screen, about 5 % of Ardy's (`tests/ui.test.js` measures it).
2. **News shows itself, then leaves.** The day and the goal slide out when they change and fold away. A tap brings them back. The watch stays open for who wants it, remembered on the device (`lantern-tides-view`).
   **Side goals fold (Ardy, 23 December 2026; built).** The screen keeps the one star. Under it a small arrow with a count ("2 more") opens the goals of the week and the season; another tap hides them. Folded at first, and the choice is remembered on the device. At most two lines of side goals, never over the hero or a sign; the full list is on the front page of the logbook, where each group folds the same way. Something new shows as a dot on the arrow, not as an opened list.
3. **Only when it is useful.** The lever and the route at the helm, Turn and Put away when a thing is chosen, Undo when there is something to undo.
4. **Three weights.**

| Weight | Looks like | Means |
|---|---|---|
| `.disc`, `.plank` | Painted brass, wood | Press me |
| `.sign` | Parchment in a wooden frame | A page |
| `.say` | Dark, half transparent, no frame | I only tell you something |

5. **One teal button on a page:** what you most likely came for. Others are plain wood.
6. **One way to look at things:** pictures on the left, a card about the chosen one on the right (below it when upright). The bag, shops, cooking, crates, seeds, and making things all work like this.
7. **The way out is always in sight:** the X, a tap beside the page, or Esc. A page that wants an answer (a letter, a new morning) has one plank instead.
8. **A thumb is 44 px wide.** Nothing to press is smaller than 36, round signs are 46 or more.
9. A button that cannot work now is pale, and the card says why. Numbers stand on the button: "Sell · 32".
10. Warm technology only: wood, brass, paper, glass. No digital screens.

## The sign of this place

Ardy, 22 December 2026: not everything belongs behind the menu; what matters here should be here. So there is **one** sign, `#bHere`, whose meaning follows the place. The rows are in `HERE` in `js/interface.js`.

| Place | Sign | Why it earns its place |
|---|---|---|
| On deck, on a roof, in a room | **Decorate**, for exactly this room or the deck | The boat is the home of the game, and changing it should cost one touch |
| At the helm | **Sea map** | Steering asks "where to?" |
| Anywhere, when energy is under a quarter and there is food | **Eat**, with a picture of the food | It is needed in the very moment the bag is farthest away. Goes before the place |
| On land | **Back aboard**, a boat | The gangplank may be far away. He walks when it is near, else the picture goes dark for a moment |
| Under way by herself | A small boat with **the miles that are left** | He is in the kitchen or the greenhouse and wants to know how far it is. Opens the sea map, where the boat can be stopped |

What Eat offers is chosen by `snack` in `day.js`: the cheapest food for what it gives, never the last of what somebody waits for (`promised`).

Until he has gone ashore once, the gangplank itself says **Go ashore**, from the second task of the first morning on. Later only a tap on the town from the deck brings it back.

Never a second one: a new use is a new row, and a place has one row. The menu still holds all of them, so nothing is ever lost. The limit of rule 1 went from 8 to 9 % for it.

## The bag and its belt

One touch on the bag brings out the belt, eight squares at the lower edge. Choose one, the belt folds away, and he holds it. A second touch opens the whole bag, where a thing can be brought to the front or eaten. Keys: I for the bag, 1 to 8 for the belt. What he holds is offered to whoever he touches next, a person, Pip, or a table.

**People** is a page of the logbook: faces, ten hearts, where somebody is now, and the tastes he has found out by giving or by listening.

## Tools and cards of things

- **Tools are not things in squares.** They stand left of the things on the belt, behind a strip of wood, and in the title of the bag page, in the same painted squares: can, hook, rod once he has it, axe once it is pulled out.
- **A tool’s card:** what it does, what a better one does if there is one, “Back to the bag”, and “Show me”. Show me puts a yellow arrow over the nearest thing (a thirsty bed, drift, a standing tree) for seven seconds; at the edge of the screen it points the way. Where nothing is near, words or the sea map.
- **The sign by the hero** carries the picture of the tool beside its words (water, hook, cast, fell).
- **A thing’s card:** name, one short line, buttons. “Found at” and “Good for” stand below the squares, without what the card says already. A place is a button that opens the sea map on it.
- **Nothing is cut off on a phone.** With four tools, a full bag, and every card, the page fits 640 x 300 without scrolling, and every button is at least 44 dots (`tests/guide.test.js`). The belt is no higher than it was without tools; only on a screen narrower than 636 do they become a small tab on its upper left edge.
- **Nothing on a card is typed twice.** `js/guide.js` reads the tables the game plays by; what no table knows (the churn, the park’s flowers) is one list there.

## The speed meter

Small numbers at the lower left, on until the player turns them off in Settings (`meter`). Ardy asked for them, 22 December 2026. Example: `60 fps · wait 18 · work 3/6 · glass`.

| Part | Meaning |
|---|---|
| `60 fps` | Pictures a second, over the last two seconds |
| `wait 18` | The longest time between two pictures, in milliseconds. 17 is perfect at 60; above 34 one sees a hitch |
| `work 3/6` | What the game itself needed for a picture: usually, and at worst |
| `glass` | Which way the picture is made (`docs/CODE.md`, "The stage") |

Settings also names the card that paints. `film` on a laptop, or the name of a weak card where there is a stronger one, means the browser does not use the machine: hardware acceleration in its settings, or the choice of card in the system's.

A long wait with little work: the graphics card or the browser is busy. A long wait with much work: our code. `timeFrame` and `showPace` in `js/settings.js`. Before a public release it should start switched off.

## Settings

A page behind the gear in the menu: Sound (the same as the bell), Sharpness (High, Medium, Low), Effects (All, Some, Few), Speed meter (On, Off), and the number of pictures a second, measured live. Below them "Check and repair" for the game's files (`INSTALL.check`). A row is a line in `SETTINGS` in `js/settings.js`. Ardy, 22 December 2026: nothing gets coarser by itself; the player chooses.

## Sound in the menu

One entry, three states: Sound, Soft, Muted, with the bell drawn for each. A touch goes to the next and the menu stays open. Remembered on the device beside the watch (`lantern-tides-view`).

## The pocket watch

The sun, later the moon, crosses its sky from left (6:00) to right (18:30, then 2:00). The ring is energy: green, and red under a quarter. **A bar for energy and the number of coins always stand beside it.** They hop when they change. Open, the slip adds the hour, the day, and the exact energy. It opens by itself for a new day.

The first version folded energy and coins away too. Ardy missed them within a day of seeing it: what a player weighs before every action must not be hidden.

## Where it is

| What | Where |
|---|---|
| Elements | `index.html` |
| Looks. Two special shapes of screen, **flat** (`max-height: 520px`) and **tall** (`max-width: 560px`), and one for big screens. No other breakpoints | `style.css` |
| Watch, star, menu, map, opening and closing pages | `js/interface.js` |
| `panel`, `shelf`, `about`, `tabs`, `btn`, `parts` | `js/day.js`, handed to `DECOR` through `host` |
| Icons, frames, buttons, watch, sea map | `art/kit/signs.py`, painted by `npm run art:pack` into `img/signs.webp` and `img/ui_*.webp` |

## Recipes

**A page with things to choose:**

```js
panel(
  'cook',                                     // its name: remembers what was chosen
  () => `<h2>Cook</h2>${shelf('cook', list, k => about(k, 'one line', btn('cook ' + k, 'Cook', !can, true), parts(need)))}`,
  (verb, k) => { ... },                       // after this the page is drawn again; return true if you closed it
);
```

`list` is `{ k, n, dim, dot, art, name }`: key, how many, not possible now, new, another picture, another name.

**An icon.** A function in `signs.py` with `@sign('name')`, its name at the end of `ORDER`, `npm run art:pack`, a line `.sg.name { --n: number }` in `style.css`, and the number of pictures in `.sg` (23) goes up by one. A thing is a painted object, an action is one bold glyph.

**Something in the menu.** A button in `#menu`, and `pickMenu(...)` in `interface.js`. Eight fit: three in a row upright, four on a phone on its side; it holds eight, so it is **full**. Ask first whether it can live in a page that exists.

**Something always on screen.** Do not. If it must be, something else leaves.

## Look at it

```
node tests/ui.js                 every screen on a phone held sideways
node tests/ui.js tall pc         upright, and a PC
node tests/ui.js flat bag shop   only some screens
```

The sheets are `tests/out/ui_<device>.png`. Look at all three after any change here.

## The mailbox

`js/post.js`. Two leaves: "To do" says what can be done now, "Letters" keeps every opened letter. A letter that waits opens alone, before any leaf. A sender is known by the stamp, not by reading: a picture on a colour, or the face of somebody in town. The round buttons over the list choose one sender; with a single sender they are not there. On a phone on its side the list and the letter scroll each by itself, so a touch far down the list shows its letter at once. In "To do" nothing is ticked off by hand; green and "Ready" mean that it is in the bag. Sheet: `docs/PLAN.md`, "A6".

## Not decided yet

- The belt with eight places (release 1b) has to fit these rules: small, at the bottom, and away when nothing in it can be used.
- Whether the bag should sit at the bottom right, nearer to the thumb. It would lie where people tap to walk, so it is at the top for now.

## Words and signs never cover each other

The sign of an action stays where it is and can always be touched. What somebody says looks for a free place around it: above, right, left, below, clear of the signs in the corners (`wordsAt` and `cornersNow` in `js/draw-hero.js`; `tests/signs.test.js`).

## The first pages

Three pages of Wren's letter (`js/first.js`), under a minute. No round X and no closing by a touch beside them: the letter has to be read. The input stands in the upper half, so the keyboard of a phone leaves it in sight. A choice is a swatch, a word, or his own head with the hat on; he stands beside it and changes at once. "Next" sleeps only on the third page, until a friend is chosen. The same swatches open at the pegs in the bedroom.

## The sign at the helm

`#deed`, under the right thumb, 64 px (above the lever on an upright phone). One sign that changes: sail, wave, camera, whistle. Larger when it is about something passing, with a glow while it can be caught, and a number for gusts in a row. It answers as the finger comes down, not as it leaves. Nothing else is added at the helm: a second sign would have to be learned while the wind passes.

## The paw

A round sign of 31 units, parchment with a brown rim, like the four on the screen but in the world. It shows only when the right friend is there and has an errand left; otherwise a faint print. A thin golden paw was tried first and could not be seen on stone, leaves, or sand.

## A lesson

One sentence at the top (`#lesson`), away from the thumbs. It says what to do now, stays until it is done, and an arrow in the picture marks where. It never stops the game. Fishing is the first (`FISH.advice`); later lessons use the same place, one at a time.

## Talks and the board

- A talk is a sign at the top of the screen, never at the foot: the two who talk stay in sight. Everything else on the screen steps back.
- A touch anywhere goes on. An answer has to be touched itself; the first one has the focus for the keyboard.
- A white bubble with a heart over somebody's head means: a talk is waiting. It moves up when the hero's own sign needs the room.
- Notes on the board are paper with a pin, one rule each: what, how much, how long, and where that person is now.
