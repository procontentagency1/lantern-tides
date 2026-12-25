# AGENTS.md: working on Lantern Tides

**Start here, whichever AI or tool you are.** Read this file and `HANDOFF.md` to the end, then only what the task needs.

## Which file owns what

**A change is finished when its document is too.** Update the owner below in the same commit, every time.

Each subject has one home. If two documents disagree, the owner below wins and you fix the other. If a document disagrees with the code about a number, the code wins.

| Subject | File | Update it when |
|---|---|---|
| Where the project stands, next step, open questions, known limits, prompts | `HANDOFF.md` | At the end of every session |
| Rules, structure, tests, publishing | `AGENTS.md` | A rule or the structure changes |
| **The road to version 1: every stage and release in order, when to stop, which decision of Ardy each needs** | `docs/ROADMAP.md` (Indonesian) | A stage is done, or the order changes |
| Stages, releases, **the sheet of the next release**, and how each is judged | `docs/PLAN.md` (Indonesian) | A release is done or changes |
| Sheets of finished releases, 1a to 1c, as they were | `docs/ARCHIVE.md` (Indonesian) | Never, except when another finished sheet moves there |
| How the game should be: systems, people, story, numbers | `docs/DESIGN.md` (Indonesian, long: read only your section) | Ardy decides something |
| The backbone: materials, tools, places, hints, what opens what, beside Stardew | `docs/BACKBONE.md` (Indonesian), numbers from `docs/calc/backbone.js` | Ardy decides something, or a loop is built |
| A full first season, the four ways to live, the player's own goals, a second voyage | `docs/VARIETY.md` (Indonesian), numbers from `docs/calc/styles.js` | Ardy decides something, or a step is built |
| The floating field: neighbours, levels, places on the raft, arranging and decorating it | `docs/FIELD.md` (Indonesian), numbers from `docs/calc/field.js` | Ardy decides something, or a part is built |
| Building freely: garden, animals, machines, home, boat, the Build screen | `docs/BUILD.md` (Indonesian), numbers from `docs/calc/build.js` and `docs/calc/flow.js` | Ardy decides something, or a part is built |
| The ten buildings, their five levels, rooms of one's own, how large home can grow | `docs/BUILDINGS.md` (Indonesian), numbers from `docs/calc/buildings.js` and `docs/calc/economy.js` | Ardy decides something, or a level is built |
| **All game rules in one place**, one line each with a link to the details. New rules are written here first | `docs/RULES.md` (Indonesian) | A rule is added or changed |
| Old plans that no longer count (rejected, replaced, withdrawn): never propose them again without a new reason | `docs/DECISIONS.md`, first section | A plan is replaced |
| **Ardy's one-page view of the whole game**, told as one day and one year, no new rules or numbers | `docs/OVERVIEW.md` (Indonesian) | **Every big decision** |
| Economy: comparison with Stardew and Halcyon, where each number lives, and the economy audit | `docs/ECONOMY.md` (Indonesian) | A price, income or material rule changes |
| Wild things to gather, dishes, the tea house and other places to rest | `docs/FOOD.md` (Indonesian), numbers from `docs/calc/food.js` | Ardy decides something, or a part is built |
| Regions and places: what each promises, its people, dive site, secret and key, and why one returns | `docs/REGIONS.md` (Indonesian) | Ardy decides something, or a place is painted |
| The sea: everything it gives, dive sites, and its balance against fishing and the cave | `docs/SEA.md` (Indonesian), numbers from `docs/calc/dive.js` | Ardy decides something, or a part is built |
| Ease of understanding: rules, what was tidied, the audit of what still confuses | `docs/CLARITY.md` (Indonesian) | Ardy decides something, or a test with a newcomer |
| Seasons and weather: what each opens, the deck of weather, winter, the turn of a season | `docs/SEASONS.md` (Indonesian), numbers from `docs/calc/seasons.js` | Ardy decides something, or a part is built |
| The Deep Cave: floors, the way down, ore and finds, creatures, what the house asks of it | `docs/CAVE.md` (Indonesian), numbers from `docs/calc/cave.js` | Ardy decides something, or a part is built |
| The boat and the raft as one house: what places give and like, the Home screen, how upgrading works | `docs/HOUSE.md` (Indonesian, **rejected by Ardy**, only its audit still counts), numbers from `docs/calc/house.js` | Ardy decides something, or a part is built |
| The contents of each system: missions, skills, recipes, crops, animals, pets, surprises, festivals | `docs/SYSTEMS.md` (Indonesian) | Ardy decides something, or a stage teaches us better |
| Farm, animals, raft, and fish in balance: prices, days, places | `docs/FARM.md` (Indonesian), numbers from `docs/calc/farm.js` | A number of the farm or the fish changes |
| **The main story:** what really happened, its five acts, how the house tells it, what is planted and when it pays off | `docs/STORY.md` (Indonesian) | Ardy decides something about the story, or an act is built |
| Who the people are: character sheets, how friendship and talk work, how lines are written | `docs/PEOPLE.md` (Indonesian) | Ardy decides something about a person, or lines are added |
| Paint, patterns, paintings, models, the look of the boat | `docs/CUSTOMIZE.md` (Indonesian) | Any of that is decided or built |
| What Stardew taught us, our own design mistakes, how we stand beside it | `docs/LESSONS.md` (Indonesian) | Ardy rejects or corrects something, or we learn something about Stardew: the same day |
| Every decision, with its reason | `docs/DECISIONS.md` (Indonesian) | Ardy decides something |
| Shapes, names, recipes, past mistakes in the code | `docs/CODE.md` | The code's shapes change |
| Pictures, people, movement, light | `docs/ART.md` | The kit or the style changes |
| Everything on the screen that is not the world: signs, pages, icons | `docs/UI.md` | A sign or page is added or changes |
| What the builder of stage B hands to the checker, release by release | `docs/CHECK-B.md` (Indonesian) | At the end of every release of stage B; it goes away once stage B is live |
| What changed for players | `CHANGELOG.md` | In the same commit as the change |

| Task | Read besides the two above |
|---|---|
| A bug | `docs/CODE.md`, the file in question, its test |
| A new idea, plan, system, or item | **`docs/LESSONS.md` first**, then the section in `docs/DESIGN.md`, `docs/CODE.md` |
| Pictures or movement | `docs/ART.md` |
| Buttons, pages, icons | `docs/UI.md` |
| "What next?" | `docs/ROADMAP.md`, then the sheet in `docs/PLAN.md` |

## The owner and the goal

- The owner is **Ardy**. Chat in **Indonesian**, casual. When you explain progress or think ideas through with Ardy, write at length, like a very good game developer talking to a friend (his wish, 24 December 2026): the context, why it matters, an example from the game, plain words instead of terms, and never more at once than one can follow. Small answers stay small. **He is a person without a long memory for our documents** (he asked for this twice): tell it as a story, remind him what a thing is before you build on it, no tables of scores and no lists of rules in the chat, and one question at the end. **All text in the game and all code is English.** `PLAN.md`, `DESIGN.md`, `BACKBONE.md`, `VARIETY.md`, `FIELD.md`, `HOUSE.md`, `BUILD.md`, `BUILDINGS.md`, `SYSTEMS.md`, `PEOPLE.md`, `CUSTOMIZE.md`, and `DECISIONS.md` are Indonesian because Ardy reads and approves them.
- **The players: people who have played and love Stardew Valley** (Ardy, 25 December 2026; `docs/RULES.md`, A0). Do not teach at length what they know; show early what is different.
- **How to report to Ardy, and how to read them** (Ardy, 25 December 2026: "kamu ga pernah ngasih konteks", "saya ini manusia biasa"). This holds for every builder and checker, and a check also reads the report:
  1. **Every report about a change says four things:** how it was before, how it is now, why, and what it means for Ardy or for the player, the drawbacks too. Say again in a few words what a thing is; never count on Ardy remembering it.
  2. **Mark what you decided yourself,** and say that Ardy may change it. Say what was not checked. Never call a thing done when it is not.
  3. **If Ardy's words can be read in more than one way, ask first,** with one short question. This is about what Ardy means. Technical choices inside a stage that Ardy started are still ours ("What we decide without asking").
  4. **A question from Ardy is a question, not an order.** Answer it. Change nothing because of it, and do not give up a good reason only because Ardy asked about it.
  5. **Do what was asked, no more.** Criticism of one part is not leave to redo the rest. Further ideas are offered as ideas.
  6. **End with what still waits for Ardy's decision,** and what stands still until then.
- The goal, in Ardy's words: a game as fun and as hard to put down as Stardew Valley, but cozy. Test every idea with: does this make someone want to play one more day?
- Ardy plays on an **Android phone in landscape**. Phone and PC count equally, and the phone is checked first.
- **Every release adds its new moments and places to the sandbox** (`?sandbox`, `docs/CODE.md`), so Ardy can try them without playing up to them.
- **No release without its sheet.** Write it in `docs/PLAN.md` (goal, contents, what is left out, texts, tests), Ardy agrees, then build only that. New ideas go to "Kotak ide" in `docs/SYSTEMS.md`. Exceptions: bugs, and what makes the game unpleasant to play.
- **At least like Stardew, and beyond it where we can** (Ardy, 24 December 2026). Before proposing anything, answer the six questions in `docs/LESSONS.md`, 4. Design for a player who reads nothing: never assume they understand as fast as you do (Ardy, 24 December 2026). Never repeat a mistake listed there.
- "Rencanain dulu" means plan only: change nothing until Ardy agrees.
- Say plainly what was tested and what was not. A browser that imitates a phone is not a phone.
- Movement and pictures are judged by eye. Look at real frames beside the hero before you call them good.

## Rules of the game

- Cozy: no game over, no fail state, nothing dies. Neglect only delays a reward.
- **Nothing is only decoration.** Everything visible does something when touched, however small.
- Friendship today; courting and marriage are planned at Ardy's wish (`docs/PEOPLE.md`): grown-ups only, warm and modest, never required. Grandpa Wren is the grandfather; his letters are real, and no ghosts appear.
- No alcohol, pork, gambling, amulets, or worshipped creatures. **Ardy reviews every line that touches faith.**
- Names, creatures, and art are original. Other games are references for feeling only.
- **Depth, by Ardy's wish (24 December 2026; `docs/RULES.md`, B, rules with a test for each; all game rules live in `docs/RULES.md`).** Freedom first: an empty floor, no right arrangement, no hidden bonus for neighbours. Every new idea passes them: little room makes choices; everything serves at least two other activities; no single best answer (ways to live at most 20 % apart, counted in `docs/calc/`); a choice changes what one does tomorrow; it can be guessed from real life; it can be seen; only bonuses, and swapping is free; one new thing every day or two; rich by connections, not by number; the player picks the goal and the game remembers it.
- **The screen stays quiet:** four round signs, one that follows the place, energy, and coins; nothing else without a reason (`docs/UI.md`). One main goal on screen. A new system may not make the first day harder to understand.
- The design continues from Ardy's earlier game, Halcyon Drift. Its decisions hold unless `DESIGN.md` says otherwise. That is a separate repository: do not change it from here.

## How it is built

A static page: plain JavaScript on a canvas, no build step, no dependencies in the game. `index.html` must also work by double-clicking it. The scripts share one scope and load in the order listed in `index.html`:

| File | What it holds |
|---|---|
| `hero-art.js`, `decor-art.js`, `boat-art.js`, `town-art.js` | Made by scripts in `art/`. Never edit by hand |
| `hero.js` | The jointed figure and every movement: `makeFigure(ART)`, `HERO` |
| `town-life.js`, `town-talk.js` | Data only: who lives where and does what at which hour (`ROUTINE`), and what they say (`LINES`, `DUETS`) |
| `wardrobe.js`, `people.js` | `WARDROBE`: hair, hats, and clothes on the hero's joints. `PEOPLE`: everyone on the quays, alive |
| `indoors.js` | `INDOORS`: inside the houses of a town, where one trades |
| `ashore.js`, `town.js` | `ASHORE`: the gangplank, land and back. `TOWN`: a town of the kit, and what answers on its square |
| `swing.js`, `isle.js` | `SWING`: a board on two ropes, for any place. `ISLE`: Gullrest, its axe, trees, bridge, fire |
| `park.js` | `PARK`: the little park of Lantern Harbor: swings, fountain, the ship on dry land, draughts, everybody's flower bed |
| `story.js` | `STORY`: talks, the chapters of the first days, the questions in the logbook, the scenes of the second heart |
| `fish.js` | `FISH`: the nine fish, shadows, one cast from throw to catch, the fish book |
| `deep-art.js`, `deep.js` | `DEEP`: a trial, only in the sandbox: fishing with the water below in sight (2a+f) |
| `porch.js` | `PORCH`: how the mailbox and the chest at the stern look and move: flag, little door, lid, goods |
| `post.js` | `POST`: the page of the mailbox, how it looks: what is to do, and every letter by its sender |
| `postbag.js` | `POSTBAG`: the words of every letter, which of them have been opened, and what “To do” says |
| `raft.js` | `RAFT`: Wren's raft behind the stern, the wreck, its field; `tail()`, `deckAt(x)` |
| `hen.js` | `HEN`: the coop, the Puffhen, her hidden egg, the churn |
| `shell.js` | `SHELLS`: Shell Islet, its tide, the pool, the castle |
| `market.js` | `MARKET`: the moon market every seventh evening, the light from the sea |
| `breakwater.js` | `MOLE`: Pell's shop, the bell, the kite, the telescope |
| `contest.js` | `CONTEST`: the longest fish, once a season |
| `oven.js` | `OVEN`: the kitchen, level 2 |
| `beacon.js` | `BEACON`: the pages of the beacon, and the four paths |
| `bird.js` | `BIRD`: the sea parrot, a courier, and Auntie Ondo |
| `leap.js` | `LEAP`: reasons to jump: the wind, awnings, wind bells, boughs |
| `board.js`, `surprise.js` | `BOARD`: notes that ask for something. `SURPRISE`: small things nobody planned |
| `bag.js`, `friends.js` | `BAG`: sixteen squares, the belt, the thing in his hand. `FRIENDS`: hearts, gifts, everybody's card |
| `furniture.js` | `FURNITURE`: the same ten pieces in three styles, who sells them, how they are made |
| `decor.js` | `DECOR`: every thing in rooms and on deck, how it is placed, what it does |
| `items.js` | `TABLES`: every item, crop, dish, and price |
| `day.js` | `DAY`: the day, energy, coins, beds, cooking, people, shops, goals, logbook |
| `core.js`, `data.js` | Helpers; sizes, `ROOMS`, `PORTS`, `FOLK` |
| `sound.js` | `SOUND`: every sound as one row, made by code; the sea, gulls, crickets, engine |
| `feel.js` | `FEEL`: what happens when a hand meets a thing, and the find that flies into the bag |
| `company.js` | `COMPANY`: how small friends follow, stay, and stroll; one at a time |
| `pip.js`, `cat.js` | `PIP`: the crab, his pot, what he leaves. `CAT`: Wren's cat, her fur and name |
| `looks.js`, `first.js` | `LOOKS`: skin, hair, and clothes of the hero, dyed. `OPENING`: the first pages, the pegs, the names, the flag |
| `errand.js` | `ERRAND`: where the cat and Pip can be sent, what they find, the paws, the page “Finds” |
| `sail.js` | `SAIL`: wind, swell, whistle, the album of pictures, the seat at the bow, soft landings: one sign at the helm |
| `guide.js` | `GUIDE`: the tools and their cards, “Found at” and “Good for” of every thing, “Show me” |
| `sandbox.js` | The sandbox: jump to any moment or place, with a save of its own |
| `sky.js`, `sea.js`, `wild.js` | `AIR`: colours of the hour, sun, moon, clouds, stars, mist. `TIDE`: ripples, mirrors, glitter, wake, reeds. `WILD`: gulls, fish, dolphins, and who else passes |
| `settings.js` | Sharpness and effects, chosen by the player and kept on the device; the speed meter |
| `state.js`, `save.js`, `layout.js` | What is true now; saving; the rules for placing rooms |
| `pictures.js`, `keys.js`, `interface.js` | Loading pictures, place by place (`ARRIVALS`); keyboard; signs and panels |
| `install.js` | `INSTALL`: the game as an app, new versions. The service worker is `site/sw.js`; `site/build.js` writes the published one |
| `actions.js`, `update.js`, `particles.js` | What can be done here; one step of the world; smoke and drops |
| `glass.js` | `GLASS`: a brush for the graphics card that answers to the words of a 2d context; `HOW` the picture is made |
| `stage.js` | `STAGE`: the stack of sheets the picture is made of, who is painted when |
| `camera.js`, `draw*.js` | Camera; light; the boat; every sheet from back to front (`draw.js`); the hero in the world |
| `route.js`, `touch.js` | Finding a way over floors and ladders; fingers and mouse |
| `decorate.js`, `arrange.js` | Moving things; moving rooms |
| `main.js` | The loop, the start, and `window.game` for tests |

Shapes, names, and step-by-step recipes are in `docs/CODE.md`. Good to know:

- **Names are shared by all files**, so each top-level name exists once. `node tests/run.js structure` checks this.
- `DAY` and `DECOR` do not reach into the game. `main.js` hands them what they need through `init({...})`, inside they call it `host`. A new need is a new key there.
- Order matters where files listen to the same events: `touch.js`, then `decorate.js`, then `arrange.js`.
- **World units** are pixels of the reference picture (1600 x 898). A thing on the boat uses ship-local x; add `ship.x` for the world. Deck at `DECK` (591), a grid cell is `CELL` (55), a floor is `FLOOR` (158).
- `ship` is `{ x, v, thr, ext, rooms }`; a room is `{ t: type, c: column, s: floor, k: its name for life }`. Furniture is stored under `k`, so it moves with its room.
- `player.st` is `walk`, `climb`, `helm`...; `player.on` is `ship` or `land`; `player.room` is the open room.
- Clear names for new code. Comments say why, not what.

### Add something

| To add | Do |
|---|---|
| A thing | A row in `THINGS` (`decor.js`) **with what it does**, and its picture (`docs/ART.md`) |
| A wall, floor, wood, or furniture style | A row in the kit, judged **together** with its neighbours, beauty before variety (`docs/ART.md`, "Beauty first") |
| A room | A row in `ROOMS` and `ROOFS` (`data.js`), parts `front_*` and `roof_*` (`art/kit/boat.py`), picture `inside_*` (`docs/CODE.md`, "Recipes") |
| A picture of one place only | Also its list in `LATER` (`pictures.js`), if its name does not begin like the others of that place |
| A crop | Rows in `CROPS`, `YIELD`, `ITEMS` (`items.js`, new ones at the end; without `buy` no shop sells the seeds), `CROPS` (`crops.py`), icon and packet (`items.py`), `MADE_OF` (`feel.js`), and who likes it (`friends.js`) |
| A picture | A row in an existing family first (`docs/ART.md`); a new drawing only when no family fits |
| A place | A row in `PORTS` (`data.js`), its people in `FOLK`; its houses are rows too (`docs/ART.md`, "A town") |
| A swing | `SWING.add({ x, top, seat })` in the file of its place |
| A chapter of the story | A row of `CHAPTERS` (`story.js`): `when`, `go`, the question `ask`, and `by` and `with` once it has an answer |
| A talk | `STORY.play([[who, words], { pick: [[answer, beats], …] }, …], { who, end })`. A second heart: a row of `HEARTS` |
| A note on the board | A row of `NOTES` (`board.js`), and a word of thanks in `THANKS` |
| A lump on the wreck, or work for Tobi | `KIND` and `LUMPS`, or `jobs` and `hire` (`raft.js`) |
| A room to go into | First its row in “Tiap ruangan punya bahasanya sendiri” (`docs/ART.md`), then `ROOMS` in `indoors.py` and `ROOMS_IN` in `js/indoors.js` |
| A swap at the market | A row of `SWAPS` (`market.js`). No two rows may make something out of nothing; the test checks |
| Where somebody stands at the market | `STANDS` (`market.js`) |
| A place for a friend’s errand | A row of `PLACES` (`errand.js`) |
| A sight for the album | A row of `VIEWS` (`sail.js`): where it is now, or null |
| A surprise | A row of `MORNING` or `LATER` (`surprise.js`) |
| A gift somebody loves | A word in `WHO` (`friends.js`), and an answer in `SAYS` |
| A person | A row in `PEOPLE` (`art/kit/people.py`) and ones in `TOWNSFOLK`, `ROUTINE`, and `LINES` (`docs/ART.md`, "People") |
| An item, dish, or crop | A row in the tables of `items.js` |
| A creature of sky or sea | A row in `KINDS` (`wild.js`) with its answer to a touch, and a line in `tests/sky.test.js` |
| A sound, or a kind of work | A row in `SOUNDS` (`sound.js`) or `HITS` (`feel.js`) |

### Saves

One voyage, in the browser, under `rumah-perahu-1` (the working title; changing it would lose every voyage). **Old saves must open for ever.** When the shape changes, convert it in `save.js` and add an old example to `tests/saves.test.js`. Never rename a room type or a thing without converting it.

### Speed

The picture is a stack of sheets (`js/stage.js`, listed in `js/draw.js`). With a graphics card, the card paints all of them in every frame (`js/glass.js`). Without one, each is painted now and then and slid along. **In a frame, never hand a canvas to the card, and never paint one large thing again:** both make the game stand still for a moment. How: `docs/CODE.md`, "The stage".

- Measure before and after: `node tests/speed.js <folder of the old version>` (no card), and **with an imitated card** `node tests/card.js`: the game's own work, the longest frame at dusk, in a turn, and at a door, and how many screens the card fills. A PC without a card says nothing about a phone: we were wrong once.
- Set `shipDirty = true` when the boat changes. Respect reduced motion (`calm`).
- A costly effect is made cheaper, or gets a simpler form for `effects` 1 and 0. It is not removed, and nothing lowers itself: the player chooses in Settings.

## Tests

```
node tests/run.js              everything: phone, small phone, portrait, PC; what fails is tried once more, alone
node tests/run.js day touch    only files whose name contains a word
node tests/run.js changed      what your change asks for, chosen by the map of the last whole run; in doubt everything
node tests/run.js changed list the same, only told: which tests, and why
node tests/run.js quick raft   the core on two devices, and what has "raft" in its name
node tests/day-1.test.js pc    one file on one device
V=1 node tests/run.js doors    print passed checks too
node tests/play.js 28 cook     not a test: somebody plays for four weeks in minutes, five styles; coins, purchases, what goes wrong
REAL=1 node tests/run.js day   on the clock on the wall, without running ahead
node tests/scenes.js beds pot  not a test: the hero at work in the game, eight moments in a row
node tests/bench.js walk       not a test: the bench for movements: every one from start to end, three sides, and a body checker (--old <folder>)
node tests/cat-frames.js       not a test: the cat walking, trotting, running, and sitting down, eight moments each
node tests/ui.js flat tall pc  not a test: every sign and page on one sheet per device
node tests/town.js pc          not a test: along the quay of Lantern Harbor, by day and by night (SHARP=2 for sharp pictures)
node tests/people.js           not a test: everyone beside the hero, from four sides
node tests/card.js             not a test: the game's work and the longest frames where a graphics card paints
GL=1 node tests/run.js town    a test with an imitated graphics card (slow; stage measures the other way and cannot run so)
node tests/speed.js ../old     not a test: what a frame costs, beside another version (only=night size=720x290 what=1)
```

- They play the real game with taps and keys. Screenshots land in `tests/out/`: look at them after any visual change.
- While building, run what you touch.
- **How much to test before `main` depends on what can break** (Ardy asked on 23 December 2026 why a small, exact change waits for everything):
  - *a change of any size:* `node tests/run.js changed`. Mostly half a minute to three minutes. If it says `Note: no test comes through …`, that function has no test: write one, or say so
  - *movement or a mechanic that changes how the game is played, several systems at once, a stage, or saves:* everything, and `node tests/play.js`
  - *in doubt:* everything
- A new system gets a test. A bug gets a test that fails first.
- Any page error or missing file fails a test.
- **The clock of a test runs ahead** (`tests/clock.js`): while a test waits, the world goes on picture by picture as fast as it can be worked out, and nothing is left out. The game knows nothing of it. Everything takes about ten minutes instead of thirty-three.
- Tests paint every twentieth picture only (`every` in `tests/helpers.js`); a screenshot is painted anew. A test that measures painting belongs in `PAINTERS` there: it runs on the clock on the wall and paints everything.
- **`tests/map.json` is written by every whole run that passes** with `js/` committed: which test comes through which function. Commit it with the change. Tables of numbers have no function that tells who reads them: `TABLES` in `tests/pick.js` says it by hand, so a new table needs a row there.
- Settle before you tap: the camera moves after most actions (`t.settle()`, `t.idle()`). The very first tap of a voyage only brings the camera in.

## Who builds, who checks

Ardy, 25 December 2026: quality matters more than speed, and this runs by itself, without asking him each time. **Hard decisions are made by the strongest model at hand (now Opus); a lighter one (now Sonnet) builds what they say.** **Everything that can be seen is made by the stronger model:** pictures, animation, light, effects, and the look of pages. The lighter one makes logic, data, and tests (Ardy, 25 December 2026: "Setuju bro", after a toy built by the lighter one came back uglier than the old one).

1. **A sheet before every stage.** The stronger model writes it in `docs/PLAN.md` before the stage starts: what the player sees and touches, in order; the words on the screen; what must not change; cases for the tests; what counts as good. **It starts from Stardew** (Ardy, 25 December 2026): for each release, what Stardew does there, what we do, where we must be beyond it, and where we could fall below (`docs/LESSONS.md`, 4b). A release that cannot name what it does better is designed again before it is built. A builder who has to guess about taste, or finds the sheet wrong, asks the checker, not Ardy, and writes the answer into the sheet.
2. **A check before `main`.** A small stage (A) is checked once, at its end, as a whole; a large one (B, C, and what is as large) after every release, because its parts stand on each other (Ardy, 25 December 2026). The builder pushes the release to its own branch and gives the checker: branch and commit, test results as they are, pictures (phone, small phone, PC; day and night; before and after), what differs from the sheet, what was not checked. The checker runs or reads the tests, **looks at the pictures**, reads the change beside the sheet, and answers "passed" or a list of what to repair. **Without "passed", nothing goes to `main`.** Passed: the builder pushes at once, without waiting for Ardy. While waiting, the builder may prepare the next release.
   **Pictures are judged first, side by side with what was there before** and with the sample Ardy approved (Ardy, 25 December 2026, after a toy came back uglier than the old one). Less beautiful or less alive than either: not passed, however many tests pass.
   **Every check compares what the release touches with Stardew,** openly and by name, through the seven glasses in `docs/LESSONS.md`, 4b (Ardy, 25 December 2026). Easy to understand and pleasant to use may never be below Stardew; at least one glass must be beyond it, in one sentence a player can see. Say what the evidence is: played by a person, seen in the game, or only on paper.
3. **Whoever built it does not check it.**
4. **One feature, one release.** Two large things in one sheet are two releases. The sheet says for each part who makes it. Pictures are finished first; the lighter model puts them in and does not repaint them.
5. **One example first** for pictures of a new kind: Ardy judges it, then the others follow it.
6. **Built by the stronger model as well**, besides everything that can be seen: movement of the body, the flow of water and goods, how a blow feels in the cave, and saves. Their cases in the sheet become tests before the code.
7. **At the end of a stage Ardy plays it on the phone,** about ten minutes. Give him three things to try, and one question.

**What we decide without asking** (Ardy, 25 December 2026: "langsung saya percayain sama kamu", and the same for dialogue and characters): prices, names of creatures, what The Deep holds, the style of pictures, which model builds what, lines and the depth of people, small repairs. Write each in `docs/DECISIONS.md` with its reason and tell Ardy at the end of the stage; he may change any of it. Within a stage nothing is asked; it runs until it is live.

**Where we still stop:**
- **after every stage:** it goes live, Ardy plays it, and the next one starts only when Ardy says "mulai" (Ardy, 25 December 2026: "tiap tahap selesai dipush dulu saya biar coba dulu bro di live gamenya")
- marriage, and every line or thing that touches faith: always ask
- **stage B is the exception to "who builds" and "after every release"** (Ardy, 25 December 2026): Opus builds all of it in one run on the branch `tahap-b`, without a stop after B1, and never pushes to `main`; it is checked whole, release by release, before `main` (`docs/PLAN.md`, "Tahap B")
- the whole first spring is judged after stage C with D1 and D2. We can check that the game is right, not that it is fun
- when Ardy says stop. And nothing agreed with Ardy is cut without explaining it first

## Git and publishing

- `main` is what players get: GitHub Pages publishes it after each push (`.github/workflows/pages.yml`), only what `site/build.js` copies (the game and `lab/`), with a service worker that keeps it on the device. Finished, tested work only.
- **Ardy, 25 December 2026: every finished release of the stage he started goes to `main` at once,** after the tests its size asks for and the check above (`docs/ROADMAP.md`, 2). Work that belongs to no started stage: push only when Ardy says so. (He has, on 23 December 2026, for the stages of the night plan in `HANDOFF.md`, each after the tests its size asks for, see Tests; a stage means the whole suite.) Short English subject lines, one subject per commit, `CHANGELOG.md` in the same commit.
- Never commit saves, personal details, keys, or `tests/out/`.
- GitHub is the home of the game. The repository is public. The Claude artifact was only a preview.

## At the end of a session

1. All tests pass after the last change, and you looked at the screenshots.
2. `HANDOFF.md`: date, Now, Next, open questions, known limits. `docs/PLAN.md`: the status table.
3. `CHANGELOG.md`, if players would notice.
4. **Everything that matters is in a document, not only in the chat:** decisions with their reasons (`docs/DECISIONS.md`), plans, things that turned out wrong. The next session sees only the files.
5. Tell Ardy, in Indonesian: what changed, what to try on the phone, what was not checked.

`node tests/run.js structure` also checks that every file and name mentioned in the documents still exists.
