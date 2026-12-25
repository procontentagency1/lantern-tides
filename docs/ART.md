# Art guide

One style for people, rooms, and the world. The style is numbers in one file, so it cannot drift, and changing a detail later is cheap.

![Four rooms as they are in the game](img/rooms.webp)

## The rules

- **Light comes from the upper right**, shadows fall to the lower left. The same for people, rooms, and the world.
- Shadows lean to violet, lights lean to yellow. Never pure black or white.
- Outlines are 0.5 units, as thin as the hero's. Walls and floors have none.
- One world unit is one pixel of the reference picture (1600 x 898). The hero is about 104 units tall.
- **Nothing floats.** A leaf grows from a stalk, the stalk from a stem, the stem from soil. Every part visibly rests on, hangs from, or is fixed to something.
- **Nothing is only decoration.** A thing that does nothing is not drawn.

The numbers live in `art/kit/style.py`: 45 materials, the light, line, and shadows. One change there changes every painting.

## Before you draw: the catalogue, and after: the guard

- **`lab/kit.html`** (live: `/lab/kit.html`) shows every material, part, pattern, and painting there is, with a search box. `pack.py` writes it anew each time, so it is never out of date. **Borrow first.** A new part in `shapes.py` or `house.py` needs one line in `SAMPLES` (`book.py`), or nothing is packed.
- **`npm run art:guard`** after any change to the kit, before packing: which paintings changed, by how much, and old beside new in `tests/out/changed.png`. What it does not name is the same, dot for dot. If it names something you did not mean to touch, stop.
- A part that hangs in the air stops the packing, with its place in the picture.
- A mistake that eyes find becomes a check here, if it can be measured. Then it cannot come back, in any painting.

## The painting kit (`art/kit/`)

| File | Contents |
|---|---|
| `style.py` | The rules as numbers |
| `brush.py` | The brush: grain, mottling, soft steps between tones, line, shadow on the wall |
| `shapes.py` | Ready-made parts: `plank`, `drawer`, `knob`, `leaf`, `stem`, `bush`, `trailing` |
| `masonry.py` | Everything laid in rows or fitted together: brick, stone, tiles, shingles, slates, boards, parquet; thatch, turf, and sheets of metal. A row in `SURFACES`, a way of laying in `LAY` |
| `papers.py` | Wallpaper: motifs, six layouts (`scatter`, `stripe`, `vine`, `net`, `band`, `mural`), and 21 finished papers |
| `sets.py` | Furniture in styles: ten pieces built from `post`, `rail`, `board`, `front`, `cloth`, which every style makes in its own way |
| `together.py` | **Is it beautiful side by side?** Rooms with furniture in every style; walls and floors that are too loud; surfaces that are too alike |
| `things.py` | `@thing` and `@lamp`: how a recipe joins the list `THINGS` |
| `furniture.py` | Families that rooms share: cupboards, tables, shelves, crates, rugs, windows |
| `plants.py`, `rooms.py`, `crops.py` | Every plant, wall, floor, and crop as one row of numbers |
| `seats.py`, `kitchen.py`, `library.py`, `bedroom.py`, `garden.py`, `workshop.py`, `items.py` | Recipes by place, and the icons of the bag |
| `creatures.py` | Pip in five parts (body dark and lit, claw, leg, eye), his pot, his icons; and the Puffhen in five parts, three colours (`HENS`), on `img/hen.webp`; and Wren's cat in ten parts, four furs (`CATS`), her five leg parts a second time in shade (`CAT_LEGS`), on `img/cat.webp`. `js/pip.js`, `js/cat.js`, and `js/hen.js` put the parts together and move them |
| `wild.py` | Gulls, fish, dolphin, turtle, small boat, leaves: one row on `img/wild.webp`, in the order of `WILD`, which must match `PICS` in `js/wild.js` |
| `house.py` | Parts of a house from outside: walls, roofs, dormers, windows, doors, lanterns, chimneys, vines, flower boxes, railings, crates, barrels. The boat and the towns share them |
| `boat.py` | The boat from outside, made of those parts: one `@part` for each room front, roof, edge, vine, hull, mast, and flag. `python3 art/kit/boat.py out.png roof_kitchen` shows one |
| `raft.py` | The raft behind the boat: the wreck, the whole one, its field, a free place, the lumps, the coop with its churn, and the giant cauliflower |
| `signs.py` | The interface: icons, frames, buttons, the watch, the sea map (`docs/UI.md`) |
| `inside.py`, `outside.py` | The empty rooms; stall, tarp, crate, boards, clouds, the moon, water plants |
| `indoors.py` | Rooms inside the town's houses: a row like in `rooms.py`, what stands along the wall, and the counter as a picture of its own |
| `catalogue.py` | Loads all recipes |
| `pack.py` | **Paints everything and puts it into the game** |
| `pictures.py` | Small paintings to hang: a scene, a subject, a frame |
| `repaint.py` | Splits one painting so the game can give it any colour, and checks the result |
| `check.py` | The style check: light, line, colour, edges |
| `guard.py`, `prints.json` | What a change touched, and parts that float. The fingerprints are written by `pack.py` |
| `book.py` | Writes the catalogue, `lab/kit.html` |
| `sheet.py` | Look at paintings side by side. In the game: `node tests/look.js`, every room with the hero, by day and by night |

Setup once: `pip install -r art/requirements.txt`.

### Put it into the game

```
npm run art:pack      paints, checks, and writes (about two minutes)
npm run look          pictures of every room with the hero, in tests/out/
```

`pack.py` stops when a painting breaks the style, or when a thing no longer has the size in `SIZES`. Saved rooms are built on those sizes: add rows, never change one.

It writes the furniture sheet (`img/decor.webp`, `js/decor-art.js`), icons, crops, Pip (`img/pip.webp`), the creatures of sky and sea (`img/wild.webp`), clouds, the moon, water plants, `img/inside_*.webp`, stall, tarp, crate, the broken kitchen, and the boat from outside with `js/boat-art.js` (the corners of each picture, 3 pixels a unit). A lamp gets a second picture put out (`name_off`). Glass gets a second picture for the night (`name_night`): a recipe says where the glass is with `L.glass(outline)`, and the game fades the night in over it.

### Change a plant

![One plant, six rows of numbers](img/plant-variants.webp)

Change its row in `plants.py` and paint again. Nothing else moves.

```python
'bigplant': dict(kind='round', stems=7, leaves=7, length=13, plump=0.32, spread=58, bare=0.3, size=(58, 46), ...)
```

| To get | Change |
|---|---|
| Fuller or sparser | `stems`, `leaves` |
| Another leaf | `kind`: `round`, `long`, `heart`, `oak`. A new outline is one row in `LEAVES` (`shapes.py`) |
| Bigger or slimmer leaves | `length`, `plump` |
| A wider or taller plant | `size` |
| Flowers | `blossom` (a material) and `blossoms` (how many) |
| Autumn | `colors` |
| Vines over the rim | `trails`: 0 for a bush |

### Change a wall or floor

![Six walls and three beds](img/room-variants.webp)

Change or add a row in `STYLES` (`rooms.py`), then `empty_room('name')` (`inside.py`).

```python
'workshop': dict(wall='paper', stripe=None, motif='anchor', colors=('blue', 'red_cloth'), size=1, gap=(30, 34), strength=0.6, panel='walnut', floor='floorboards')
```

`layout` chooses how the pattern is arranged, `below` what covers the lower wall (`frames`, or a surface), `floor` boards or a surface, `laid` the materials of that floor. Patterns are small functions in `MOTIFS` (`papers.py`). Keep `strength` between 0.4 and 0.75: walls stay quiet, people stand out.

### Beauty first, then variety

Ardy, 23 December 2026: the aim is beauty, not only being different. So nothing new is accepted from its sample alone.

1. `python3 art/kit/together.py out.png bedroom,library plain,captain` puts it into rooms with furniture. For a house: `python3 art/kit/town.py out.png`, the whole quay. Look at the picture as a whole first, from afar.
2. **One lively surface beside quiet ones.** A patterned floor wants a plain wall. On a house, one storey or the roof may be lively, not both.
3. **Everything leans warm.** Grey and white carry a little cream or violet. The first driftwood was a cold grey and looked like another game; the first patchwork used seven full colours and shouted. What helped: colours that already live in the set, paler.
4. **Small pieces turn to noise** when a floor is seen at a slant. Herringbone looked like splinters there; use `weave` or boards.
5. `pack.py` measures what can be measured: `LOUD` (how much light and colour a wall and a floor may have) and `twins` (two surfaces or papers nobody could tell apart). Passing is not the same as beautiful.

### Not everything is round

Ardy, 23 December 2026: animals, things, and items were too round beside the hero, who is made of folds, corners, and changes of direction. **Since then an outline is cut, not rolled:**

- **Runs and corners.** Nearly straight runs of unlike length that meet in soft corners. `hewn(d, e, soft, most)` in `shapes.py` does it: give it a polygon of 8 to 20 points (`e` 0.05 to 0.1), or an old curve with a larger `e`. `soft` 0.2 is crisp, 0.35 gentle.
- **An animal has bones.** Shoulder blade, belly that draws in, thigh with a knee, hock, toes. Then what its coat does: tufts at the cheek and chest, feathers that end singly (`ragged`). A limb is never a pipe.
- **A pot has a maker.** Shoulder, waist, lip, foot, handles (`VESSELS` in `items.py`). Two dishes side by side do not share an outline, so they are told apart at 40 pixels.
- **What is truly round stays round,** egg, coin, pearl, wheel, but gets the one mark that belongs to it: the star a flower left on a berry, speckles, a milled rim.
- Zigzags inside a shape look like writing. Put the points on the outline.
- Judge at game size beside the hero. If the points shimmer or it looks like a hedgehog, make them fewer and shallower.

### Wood

Every wood grows its own way: `WOODS` in `style.py` says how many lines, how wavy, how many knots, whether it has arches, cracks, or marks. `plank` draws it by itself. A new wood is a row in `MATERIALS` and one in `WOODS`.

### Change the material of anything

`THINGS['bed'][2]({'red_cloth': 'green', 'oak': 'walnut'})` paints the same bed in other cloth and wood. It works for every thing, because all paint goes through `style.py`.

### Make a new family

When a similar thing is needed for the **third** time, make one function that reads a row, as `bush` and `wallpaper` do. Whatever someone may want to change later is a number in the row. The seed is in the row too: the same row always gives the same picture, and a new name must not change it. The families still to make are in [PLAN.md](PLAN.md).

### Small things of the bag

`items.py`. **Polish before painting anew** (Ardy): a good icon with a weak surface needs `plump` (round things: a shadow that turns, a warm rim thrown back from below, one soft highlight), `wet` (fish: dark back, glowing belly, light along the side, a gill), or `rays` (bones in a fin). Glass is light in the middle and dark at its walls. Judge it at 40 pixels too, not only large.

### Add a thing

1. Write its recipe. Build it from `shapes.py` where possible.
   ```python
   @thing('i_radish', 32, 32, (16, 30.5, 6, 1.2), False)  # name, width, height, contact shadow, shadow on the wall
   def _(L):
       for a, l, v in ((-34, 13, 0.42), (30, 13, 0.4), (-3, 15, 0.6)):
           leaf(L, 16, 16, l, a, 'leaf_green', v, 0.46)
       L.shape('M16 14.5C24 14 ...Z', 'radish', 0.56, form='dome')  # outline, material, lightness, volume
   ```
2. `python3 art/kit/check.py`. It must say PASS.
3. `python3 art/kit/sheet.py out.png name`, and **look at it**, next to the hero. The check finds a style that drifts, not a bad drawing.
4. Its size in `SIZES` (`pack.py`), then `npm run art:pack`.
5. Add a row to `THINGS` in `js/decor.js`, with what it does.

Pictures from elsewhere, painted by a person or generated, must pass the same check: transparent background, light from the upper right.

## The people and the world (`art/cutouts/`)

Cut and rebuilt from the two pictures in `art/sources/`. `npm run art:build` makes all of `img/` again, pixel for pixel, in about a minute, the painting kit last.

| Script | Makes |
|---|---|
| `world.py`, `town.py` | Sky and far shore, islands. Of the old harbour only the script is left; the town comes from the kit |
| `extras.py` | Older single pictures. Gullrest and Shell Islet come from the kit now |
| `shell.py` | Shell Islet: arch, pine, dune, beach, pool at low and high tide, castle in three steps |
| `market.py` | The two carts and the paper lamps of the moon market |
| `hero.py` | The hero's parts and joints: `img/hero.webp`, `js/hero-art.js` |

## People

**One person is one row** in `PEOPLE` (`art/kit/people.py`), and wears the body of the hero: his joints, folds, neck, hands, breathing, and every movement. A better hero makes everyone better. The first try painted people from the kit's own shapes. They stood like dolls beside him, and Ardy saw it at once.

| Part | Where | What it gives |
|---|---|---|
| Skeleton and every movement | `js/hero.js`, `makeFigure` | The same for all |
| Dyed parts | `art/kit/people.py` writes `img/people.webp` | The hero's own painted parts in another skin, cloth, and colour; vest, coat, dress, and bib painted onto the chest |
| What has a shape of its own | `js/wardrobe.js` | Hair, hats, skirts, aprons, coats, shawls, beards, glasses, things in the hand, ways of standing |
| Life | `js/people.js` | Breathing, blinking, habits, turning to whoever comes by, waving or nodding when greeted |

To add a person: a row in `PEOPLE`, `npm run art:pack`, the same name in `TOWNSFOLK` and `ROUTINE` (`js/town-life.js`) and in `LINES` (`js/town-talk.js`), then `node tests/people.js`. No drawing and no code, unless a garment is new.

| In the row | Words |
|---|---|
| Build | `size`, `leg`, `back`, `girth`, `belly`, `broad`, `limb`, `calf`, `head`, `face`, `stoop` |
| Face | `mood`, `brow`, `skin`, `beard`, `moustache`, `glasses`, `lashes`, `freckles`, `ring` |
| Hair and hat | `hair` (colour), `cut` (crop, side, bun, braid, bob, mop), `hat` (straw, cap, kerchief) |
| Clothes | `top`, `long`, `vest`, `coat`, `dress`, `bib`, `stripes`, `skirt`, `apron`, `sash`, `scarf`, `shawl`, `bow`, `legs`, `shoes` |
| Manner | `hold` (basket, flowers, boat, book, wrench, cup), `stand` for empty hands (hips, hip, behind), `habits`. What is held decides how it is held |

- **Nobody is built like anybody else** (Ardy). Change at least three numbers of the build; colour alone does not make a person. `tests/town.test.js` refuses two alike.
- **A new garment** is a function in `wardrobe.js` that hangs on the hero's joints and works from every angle. Look at it from the front, the side, and behind with `node tests/people.js`. Then everyone can wear it.
- **Leave the hero alone.** Every addition is asked for by `W`, the wardrobe of a person, which he has not got.
- **Things in the hand** are `STAND` (the arm) and `HOLD` (the thing) in `wardrobe.js`: basket, flowers, cup, book, boat, wrench, hammer, broom, can, crate. Work with them is a gesture in `hero.js` (`sweep`, `hammer`, `water`).
- **Doors that open** come from the kit too: `paint_door` in `town.py` paints the leaf and, by itself, what hangs before it (awning, vine). Both lie in `img/town_doors.webp`.
- The people at Fernwick are still painted into its old picture.

## A town

| File | Contents |
|---|---|
| `nature.py` | Trees and hedges: one row for a crown, trunk, bark, and blossom |
| `buildings.py` | Houses: one row for storeys, walls, roof, windows, door, sign, plants, and what stands before it |
| `town.py` | What stands where in Lantern Harbor, and quay, steps, wall, hill, pump, bench, board, gazebo |

- **Each town has its own dialect:** wall, roof, windows, colours, plants, and one mark no other town has. Lantern Harbor has the glass lantern on the roofs, lit at night.
- **What a house can choose from:** walls `plaster`, `ashlar`, `timber` (a third value fills it, for instance with `brick_herring`), or any surface of `masonry.py`; roofs `hip`, `gable`, `gambrel`, `steps`, `mansard`, `cone`, `hull`, `flat`, covered with a colour (round tiles), `slates/slate`, `seams/copper`, `thatch`, or `turf`; windows with bars or `lattice`, `bay`, `arch`, `round`; doors `arch`, `round`, `panel`, `dutch`, `fan`, `glazed`.
- **Judge the town, not the house:** its roofs against the sky, gaps where hills are seen, one empty place, one centre.
- Pictures of a town have 2 pixels a unit, far hills fewer. `node tests/town.js` walks along the quay, by day and by night; `SHARP=2` in front of it gives sharp pictures.

The **little park** (`art/kit/park.py`) shows how a town grows: pieces of its own put into the town's `ORDER`, and `apart` for what changes in play (`bloom_1` to `bloom_4`). `python3 art/kit/park.py out.png k=1.6` paints only this end. What a figure holds or stands on must fit the figure: rungs every 10.65 units, the posts of a ladder 31 apart, as wide as his two hands.

### A wild place

Gullrest (`art/kit/gullrest.py`) is the pattern: a list of pieces from back to front (`isle`), and single pictures that stand on their own foot (`alone`), because they fall, grow, or are taken away by `js/isle.js`. `python3 art/kit/gullrest.py out.png 2 woods oak` paints only what you name; `whole=1` shows the mended bridge.

The first version was bad, and Ardy saw it at once: a cliff like a loaf, trunks like poles, stones in rows. He then sent five forest pictures. What they taught, and what the kit has for it (`nature.py`):

| Rule | With |
|---|---|
| The inside of a wood is **dark and blue**, and light comes in at two or three places only. Everything beautiful stands in those places | Materials `deep`, `deep_leaf`, `sun_leaf`; one function `lit(x)` asked by grass, ferns, bark, and flowers alike |
| **Leaves are dabs over a dark heap,** the lightest last, on the upper right. No outline around a crown | `leafage` |
| A tree is a trunk that forks, limbs that carry shelves of leaves, and **dark holes between the shelves**. Never one ball | `grown_tree` |
| Bark is many short upright dabs, and the sun lies on it in patches, not in a stripe | `bole` |
| Rocks have planes: a lit top, a front, a dark side, a wet foot. Sizes differ greatly, and small ones lie in front of large ones | `boulder` |
| Flowers stand in companies of one colour | `wildflowers` |
| **What is far has few contrasts.** No line, no repeated bead, bar, or bump. Large planes, soft edges | `hill` in `gullrest.py`, `far.py` |

Look at such a picture small and large, and ask what it looks like to someone who does not know what it should be.

**The hills on the horizon** (`art/kit/far.py`, two seconds) are one strip of 2400 pixels whose ends meet. The hour's air is laid over it in `js/sky.js`.

## Movement, learned the hard way

- **Order of a step:** hips, chest, elbow, hand. The further from the hips, the later. The head does not nod with each step, the neck damps it.
- **Feet follow distance, not time**, or they slide.
- **Walking:** the standing leg is almost straight (knee about 15 degrees) when the body passes over it. More than 40 reads as crouching.
- **Running:** the back leg pushes off almost straight. Two bent knees read as sneaking.
- **Hands and feet are never squashed to reach something.** Change the pose instead.
- **A hole in a clip is drawn backwards** (a rectangle with a negative width). `clip('evenodd')` works on the canvas, but the card counts turns and ignores it. `tests/glass.test.js` caught it.
- **An arm before the body has its elbow inside the sleeve.** At rest, walking, and reaching out, the sleeve runs straight to the cuff. Whatever is folded, held, or pressed on the hip needs the bend: `b0`/`b1` = 1, `e0`/`e1` = elbow out to the side, `c0`/`c1` = hand closed round something. Use `fore(...)` in `ACTS` and `bent(...)` in `STAND`; they set all three. Without the bend, arms cross the chest like two sticks. Ardy saw it.
- **Elbow out means a full shoulder.** The top of a hanging sleeve is narrow because it grows out of the shirt; `open` in `armShape` gives it its whole round when the elbow goes sideways.
- **A held thing belongs to hand 0.** It is painted before that hand, so the fingers close over it. The other hand may let go and wave (`middle` in `wardrobe.js`), and it stays in hand while walking (`carry`).
- **From behind, no elbow on the back.** The hand that does nothing rests at the side with its elbow clear of the body. What he works with is in the hand that shows past his back (`near`).
- **Down to the ground on one knee, not with the seat out.** `stoop` in `ACTS` asks `s.aim` how low the thing lies: a planter takes a small bow, the ground takes a knee.
- **A hand at the face needs a turned body** (`yaw` 38 or so) and an elbow that hangs. From straight in front the arm is too short: it points at the viewer and the elbow breaks upward. Ardy saw it in the yawn.
- **A line needs a throw.** Wind up, throw, then hand over hand; the rope in the sea begins at his real hand (`hand` in `day.js`, `THROW`). A pull without a rope is `haul`.
- **The last plant of a row** is lifted before his chest (`pick`); `HERO.s.show` paints what it is, and only then it flies to the bag.
- **Turning:** head, then chest, then hips. The outer foot stays planted.
- **Ladders:** hands hold the rails, not the rungs.
- **Jumping:** push, fold, open, reach for the floor, then the knees take the weight.
- **From behind, everything turns round, not only the head.** Ardy caught this: front pieces on a turned body look broken. From behind you see the elbow, the **back** of the hand (knuckles, no thumb, fingers curling away), the heel of the shoe, the braces crossing over the shoulders on top of the sleeves, and the hat from above its brim, which covers most of the hair. Those pieces are drawn in `hero.js` under "seen from behind": `sleeveBehind`, `foreBehind`, `heel`, `hatBehind`.
- **What he reaches for lies beyond him.** So the order is: forearm and hand, then the body, then the upper arm (`ahead` in `draw`). He turns about 158 degrees, not 180, toward the side of the thing, so arm and cheek are seen.
- **On a ladder** the hands stay between shoulder and hat, the elbows hang down, one knee rises at a time.
- **A hand meets the thing.** A gesture gets an aim, the place of the knob, lamp, or plant, and `meet` puts the hand there. He first walks to where his arm can reach. A gesture without an aim plays in the air, and people see it at once.
- **Hair from the side and behind** is a shell round the head (`hairShell`). Each lock has its own place round the head, so the hair turns with him. Leave some neck between hair and collar.
- **Light stays where it is when he turns.** Painted shade turns with the body, light does not. From behind, neck, cheek, and ear are one skin in the light, dark only on the left and under the hair (`from` in `trunk` and `head`). Ardy caught a neck in the colour of the shade under the chin.
- **Habits** (`fold`, `braces`, `hip`, `glance`, `hat`, `stretch` in `ACTS`) start by themselves after about five seconds of standing, never twice in a row, and end at the first step. A habit nobody can read at phone size is worse than none: rubbing the neck was tried and thrown away.
- Judge a move in the real game with `node tests/scenes.js door:library beds pot`: does the hand meet the thing? Judge the body with `node tests/frames.js door`: eight moments in a row, larger than on a phone. `turn` shows him from all round, `head` comes closer, `-1` faces left.

## The boat from outside

- **One picture, one box.** A part is painted around the place it is hung: room fronts and roofs count from the upper left corner of the wall, vines from the corner they grow on. A plant that is cut off by its box looks cut: make the box larger.
- **Door leaves and window glass must match `ROOMS`** (`leaf`, `panes` in `js/data.js`): the game cuts the door out of the front, and lays the real room behind the glass.
- **What moves is a picture of its own.** The mailbox is `mail`, `mail_flag` (it turns round 0, 0), `mail_door`, and `mail_letter`; the chest is `salebox_lid`, `salebox_in`, `salebox`, and `salebox_shut`, from back to front. The goods in it are the icons of the bag.
- **Glass is a hole** with reflections on it. Nothing may be painted there that belongs to the room.
- **Lanterns are painted unlit.** The light map lights them at night.
- **The hull grows in the middle.** `hull_section` cuts one more length out of the painted hull and blends its end, so that any number join. Portholes stand 82.5 units apart, half a section.

## Light at night

- Night is one small light map (the sheet `light`, a sixth of the screen) multiplied over the picture. Lamps paint warmth into the map, so the brightest thing only returns to its daytime colour and never burns out.
- Sun and moon get a hole in that map, cut out along whatever stands in front of them: `AIR.cutLight`, `docs/CODE.md`, "Sky and sea".
- Do not add lamps with `lighter` over walls or people. That is only for the small glint in the bulb.
- A new lamp in a room: `lamps` (from outside) and `in` (room open) in `ROOMS`. In town: `PORT_LAMPS`.

## Tiap ruangan punya bahasanya sendiri

Permintaan Ardy, 23 Desember 2026. Ruangan harus bercerita apa gunanya sebelum satu huruf pun dibaca. Sebelum melukis ruangan baru, isi dulu satu baris di tabel ini. Benda yang tidak cocok dengan barisnya tidak masuk, secantik apa pun.

| Ruangan | Gunanya | Nada | Bahan dan warna | Bentuk dan cahaya | Tidak boleh ada |
|---|---|---|---|---|---|
| **Marisol's** | Toko benih dan panen | Ceria, ramah, wangi sayur | Kertas dinding krem, hijau daun, ubin biru putih | Deretan stoples dan laci. Terang merata | Perkakas, besi, kayu mentah |
| **Bengkel Tobi** | Membuat dan memperbaiki kapal | Jujur, sibuk, bau tar | Pinus mentah, biru cat kapal, baja, tali | Rakit setengah jadi, jaring, serutan di lantai. Lampu kerja dan cahaya jendela tanpa tirai | Tirai, karpet, bunga |
| **Gubuk Kakek** | Menyimpan kayu untuk seluruh kota | Sunyi, hangat, ada rahasianya | Plester madu, kenari tua, kulit cokelat, wol | Ceruk lengkung penuh kayu. Api adalah lampunya | Barang baru, warna cerah, apa pun yang mengilap |

**Label harus muat.** Nama di papan atau label selalu punya ruang kosong di kiri dan kanannya.

## Tiap rumah bilang siapa di dalamnya

Penanda di luar tidak seragam. Bentuknya sendiri yang bicara: `shingle`, `bells`, dan `halfboat` di `town.py`.

| Rumah | Penanda |
|---|---|
| Bengkel Tobi | Setengah badan perahu bertuliskan namanya, dengan gergaji di belakangnya |
| Rumah tinggi | Tiga bel dengan tiga lencana: wol (Edda), cangkir (Rosa), not balok (Percy) |
| Marisol's | Papan nama, dan lobak kayu di lantai atas |
| Kantor pos | Surat bersegel |
| Mira | Kucing oranye |
| Beacon Guild | Papan nama dan bintang |
| Warung teh | Cangkir dengan uapnya |
| Rumah Salma | Satu ikan besar dan dua ikan kecil |
