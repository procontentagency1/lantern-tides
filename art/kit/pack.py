"""PACK: paints everything with the kit and puts it into the game: python3 art/kit/pack.py [check]

Writes img/decor.webp with js/decor-art.js, img/items.webp, img/plants.webp, img/signs.webp, img/pip.webp, img/hen.webp, img/wild.webp, img/ui_*.webp, img/inside_*.webp, and the pictures of outside.py.
It also writes the catalogue, lab/kit.html (book.py), and the fingerprints for the guard (guard.py).
Every painting must pass the style check, no part may float in the air, and every thing must keep the size it has in people's saved rooms (SIZES).
No two buildings of a town may be too alike (too_alike in buildings.py).
With "check" it only checks. About a minute and a half."""

import json, os, sys, time
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor

import numpy as np
from PIL import Image

from catalogue import THINGS, MARGIN, PIXELS
from boat import BOAT, hull_section
import raft  # its pictures join BOAT
from buildings import too_alike
from check import FLAT_ART, MIXED, judge
import book, guard
from creatures import CAT, CATS, CAT_LEGS, HEN, HENS, PIP, SCARF, SCARVES, WINDBELLS, BIRD
from crops import CROPS
from inside import STYLES, empty_room
import indoors
from items import ORDER
from outside import CLOUDS
from people import everyone
from together import calm
import breakwater, far, gullrest, market, park, shell
from town import HARBOR, SHARP, TOWN, doors, for_game, paint_door
from wild import WILD
from style import MATERIALS
from signs import ORDER as SIGNS, PANELS

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
IMG = os.path.join(ROOT, 'img', '')
WIDE = 2048  # width of the furniture sheet; phones take pictures up to 4096
# width and height of every thing in the world. Saved rooms are built on these numbers: add rows, never change one
SIZES = {
    n: tuple(float(x) for x in s.split('x'))
    for n, s in (
        q.split()
        for q in """bookcase 70.1x120.7,winB 133.4x119.6,floorlamp 36.8x112.7,tree 66.7x105.8,lantern 29.9x105.8,rack 43.7x101.2,stove 85.1x82.8
bed 138x75.9,bigplant 71.3x75.9,armchair 71.3x69,ring 69x66.7,chair 39.1x64.4,winK 73.6x62.1,toolboard 101.2x56.3,window 66.7x55.2
deckchair 59.8x55.2,wreck 144.9x52.9,cobweb 57.5x52.9,counter 101.2x51.7,smallplant 43.7x50.6,bench 96.6x48.3,table 89.7x46,map 75.9x46
barrel 36.8x46,nightstand 57.5x43.7,bigcrate 46x40.3,flowerbox 62.1x39.1,hanglamp 23x39.1,clock 39.1x39.1,desk 78.2x37.9,workbench 123x37.9
trough 143.8x36.8,tablelamp 27.6x32.2,jarshelf 85.1x32.2,hood 75.9x29.9,pans 34.5x29.9,stool 34.5x29.9,painting 36.8x29.9,crock 23x28.7
jars 96.6x27.6,smallcrate 34.5x26.4,globe 23x25.3,can 32.2x23,fruit 27.6x20.7,toolbox 23x19.5,books 18.4x14.9,rugR 105.8x13.8,rugT 119.6x13.8
blueprint 55.2x12.6,plank 85.1x12.6,openbook 29.9x11.5,bread 29.9x10.3
kettle 26x25,herbs 38x27,candle 15x20,vase 20x33,basket 44x33,telescope 52x76,pippot 35x29
lampstring 70x34,lampion1 13x21,lampion2 13x21,lampion3 13x21
longbench 146x52,hookshelf 96x44,birdhouse 40x112,pegs 66x50,lostshelf 74x62,cutlamp 34x42,photoframe 64x46,rosette 28x44,oven 86x104""".replace(
            '\n', ','
        ).split(
            ','
        )
    )
}


import sets

for s_ in sets.MANNERS:  # furniture in a style stands where the plain one stood
    SIZES |= {f'{n}_{s_}': SIZES['rugR' if n == 'rug' else n] for n in sets.PIECES}

GLASS = ('window', 'winK', 'winB')  # things with a view: they get a second picture for the night, laid over their glass


def paint(n):
    if n.endswith('_night'):
        b = n[:-6]
        return n, empty_room(b[5:], night=True) if b.startswith('room_') else THINGS[b][2](night=True), []
    if n.startswith('b_'):
        return n, BOAT[n[2:]][1](), []
    if n.startswith('inside_'):
        return n, empty_room(n[7:]), []
    if n.startswith('indoor_'):
        return n, indoors.front(n[7:-6]) if n.endswith('_front') else indoors.room(n[7:]), []
    if n.startswith('door_'):
        return n, paint_door(n[5:]), []
    if n.startswith('t_'):
        z = TOWN[n[2:]][1]()
        return n, z if n in guard.APART else guard.sweep(z), []
    z = THINGS[n][2]()
    return n, z, [] if n[:2] in ('o_', 'p_', 'u_', 'n_', 'c_', 'w_') else judge(z, n in FLAT_ART, n in MIXED)[0]


def frame(z):
    """without the margin: exactly the size of the thing"""
    m = MARGIN * PIXELS
    return z[m:-m, m:-m]


def cat_sheet(P):
    """a row for each fur, and under them the same furs again with only the legs of the far side"""
    none = np.zeros((56 * PIXELS, 56 * PIXELS, 4), np.uint8)
    near = [np.hstack([frame(P[f'c_cat_{k}_{n}']) for n in CAT]) for k in CATS]
    far = [np.hstack([frame(P[f'c_cat_{k}_far_{n}']) if n in CAT_LEGS else none for n in CAT]) for k in CATS]
    save(np.vstack(near + far), 'cat')


JOBS = []
WRITER = ThreadPoolExecutor(4)


def save(a, name, q=90):
    """in the background; main waits for all of them at the end"""
    JOBS.append(WRITER.submit(Image.fromarray(a.copy()).save, IMG + name + '.webp', quality=q, method=6, alpha_quality=100))


def furniture(P):
    names = [n for n in P if n[:2] not in ('b_', 'o_', 'p_', 'i_', 'u_', 'n_', 'c_', 'w_', 't_') and not n.startswith('inside_')]
    cut = {}
    for n in names:
        z = P[n]
        m = 0 if n.startswith('room_') else MARGIN
        ys, xs = np.nonzero(z[..., 3] > 2)
        y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        cut[n] = (z[y0:y1, x0:x1], x0 / PIXELS - m, y0 / PIXELS - m)
    at, x, y, row = {}, 0, 0, 0
    for n in sorted(names, key=lambda n: -cut[n][0].shape[0]):
        h, w = cut[n][0].shape[:2]
        if x + w > WIDE:
            x, y, row = 0, y + row + 2, 0
        b = n.removesuffix('_off').removesuffix('_night')
        W, H = SIZES.get(b) or (STYLES[b[5:]]['width'], 210)
        at[n] = [
            x,
            y,
            w,
            h,
            W,
            H,
            round(float(cut[n][1]), 2),
            round(float(cut[n][2]) + H - (THINGS[b][1] if b in THINGS else H), 2),
        ]  # feet stay on the floor
        x, row = x + w + 2, max(row, h)
    sheet = np.zeros((y + row, WIDE, 4), np.uint8)
    for n, (x, y, w, h, *_) in at.items():
        sheet[y : y + h, x : x + w] = cut[n][0]
    save(sheet, 'decor', 82)
    with open(os.path.join(ROOT, 'js', 'decor-art.js'), 'w') as f:
        f.write(
            '/* made by art/kit/pack.py. at: [x, y, width, height on the sheet, width, height in the world, where the picture starts beside and above the thing];\n'
            '   name_off is a lamp put out, name_night the view through its glass after dark; k: pixels per unit; G: scale of the numbers inside THINGS (js/decor.js) */\n'
            f'const DECOR_ART = {{ k: {PIXELS}, G: 1.15, at: {json.dumps(at)} }};\n'
        )
    print(f'furniture: {len(names)} pictures on {WIDE} x {len(sheet)}')


def boat(P):
    """the boat from outside: its pictures, and js/boat-art.js with the corners of each"""
    at = {n: list(q) for n, (q, _) in BOAT.items()}
    for n in BOAT:
        save(P['b_' + n], n, 88)
    save(hull_section(P['b_hull']), 'hull_more', 88)
    front = Image.fromarray(P['b_front_kitchen'])
    front.alpha_composite(Image.fromarray(frame(P['o_boards'])))
    save(np.array(front), 'front_kitchen_broken', 88)
    at['front_kitchen_broken'] = at['front_kitchen']
    at['hull_more'] = [841, at['hull'][1], 841 + 165, at['hull'][3]]
    with open(os.path.join(ROOT, 'js', 'boat-art.js'), 'w') as f:
        f.write(
            '/* made by art/kit/pack.py. The corners of every picture of the boat: left, top, right, bottom. Rooms, roofs, and vines count from the upper left corner of the wall,\n'
            '   hull, porch, mast, and bow rail in ship units; k: pixels per unit */\n'
            f'const BOAT_ART = {{ k: {PIXELS}, at: {json.dumps(at)} }};\n'
        )


def town(P):
    """the houses of a town, its people on one sheet, and js/town-art.js"""
    for n, ((x0, y0, x1, y1), _) in TOWN.items():
        k = SHARP.get(n, 2)
        save(np.array(Image.fromarray(P['t_' + n]).resize((round((x1 - x0) * k), round((y1 - y0) * k)), Image.LANCZOS)), 'town_' + n, 74 if n.endswith('hill') else 80 if n.startswith(('gull_', 'shell_', 'mole_')) else 86)  # what is far away is soft already
    D = [P[f'door_{d[0]}'] for d in doors()]  # leaves above, what stays before them below
    sheet = np.zeros((2 * max(a.shape[0] for a, _ in D), sum(a.shape[1] for a, _ in D), 4), np.uint8)
    x = 0
    for a, b in D:
        h, w = a.shape[:2]
        sheet[:h, x : x + w] = a
        sheet[len(sheet) // 2 :][:h, x : x + w] = b
        x += w
    save(sheet, 'town_doors', 90)
    sheet, folk = everyone()
    save(sheet, 'people', 92)
    with open(os.path.join(ROOT, 'js', 'town-art.js'), 'w') as f:
        f.write(
            '/* made by art/kit/pack.py. For every town: order is what is painted from back to front: [picture, x, y, width, height in the world, how often it repeats];\n'
            '   doors: [house, x, width, height, step, height of the straight side if it is a gate with two leaves], their pictures on img/town_doors.webp. lamps and windows shine at night. FOLK_ART: one row for every person, his colours and what he wears, and where his parts start on img/people.webp */\n'
            f'const TOWN_ART = {{ harbour: {json.dumps(for_game() | dict(parts=park.park_game()))}, gullrest: {json.dumps(gullrest.gull_game())}, shell: {json.dumps(shell.shell_game())}, mole: {json.dumps(breakwater.mole_game())} }};\nconst FOLK_ART = {json.dumps(folk)};\n'
        )


def names():
    return [
        *THINGS,
        *('t_hill', 't_oldtree'),  # the longest first
        *('t_' + t for t in TOWN if t not in ('hill', 'oldtree')),
        *('door_' + d[0] for d in doors()),
        *('b_' + b for b in BOAT),
        *('inside_' + s for s in STYLES),
        *(f'indoor_{r}{k}' for r in indoors.ROOMS for k in ('', '_front') if not k or r in indoors.COUNTER),
        *(g + '_night' for g in GLASS),
        *(f'room_{s}_night' for s in STYLES),
    ]


def main():
    t = time.time()
    with ProcessPoolExecutor(os.cpu_count()) as E:
        R = list(E.map(paint, THINGS))  # the small things first: they take seconds, and a mistake among them ends it here
        early = [f'{n}: {", ".join(s)}' for n, _, s in R if s] + [f'{n}: a part floats at {q[0][0]},{q[0][1]}' for n, z, _ in R for q in [guard.floats(n, z)] if q]
        early += [f'{n}: add its size to SIZES' for n in THINGS if n[:2] not in ('o_', 'p_', 'i_', 'u_', 'n_', 'c_', 'w_') and n.removesuffix('_off') not in SIZES]
        if early:
            sys.exit('NOT PACKED\n' + '\n'.join(early))
        R += E.map(paint, [n for n in names() if n not in THINGS])
    P = {n: z for n, z, _ in R}
    leaves = {n: P.pop(n) for n in list(P) if n.startswith(('door_', 'indoor_'))}  # cut from houses that are already looked at
    wrong = [f'{n}: {", ".join(s)}' for n, _, s in R if s]
    wrong += [f'{n}: a part floats at {q[0][0]},{q[0][1]}' for n in P for q in [guard.floats(n, P[n])] if q]
    for n, (w, h, _) in THINGS.items():
        if n[:2] in ('o_', 'p_', 'i_', 'u_', 'n_', 'c_', 'w_'):
            continue
        s = SIZES.get(n.removesuffix('_off'))
        if not s:
            wrong.append(f'{n}: add its size to SIZES')
        elif max(abs(w - s[0]), abs(h - s[1])) > 0.7:
            wrong.append(f'{n}: painted {w} x {h}, but saved rooms expect {s[0]} x {s[1]}')
    wrong += [f'{a} and {b} look alike: they share {k:.0%} of what one notices' for a, b, k in too_alike(HARBOR)]
    wrong += [f'inside_{s}: {q}' for s in STYLES for q in calm(s, P['inside_' + s])]
    if wrong:
        sys.exit('\n'.join(['NOT PACKED', *wrong]))
    print(f'{len(R)} paintings pass, {time.time() - t:.0f} s')
    if 'check' in sys.argv:
        return
    furniture(P)
    save(np.hstack([frame(P['i_' + n]) for n in ORDER]), 'items')
    save(np.hstack([frame(P['u_' + n]) for n in SIGNS]), 'signs')
    save(np.hstack([frame(P['c_' + n]) for n in PIP]), 'pip')
    save(np.vstack([np.hstack([frame(P[f'c_{k}_{n}']) for n in HEN]) for k in HENS]), 'hen')
    cat_sheet(P)
    save(np.vstack([np.hstack([frame(P[f'c_scarf_{k}_{n}']) for n in SCARF]) for k in SCARVES]), 'scarf')
    save(np.hstack([frame(P['c_bird_' + n]) for n in BIRD]), 'bird')
    save(np.hstack([frame(P['c_windbell_' + n]) for n in WINDBELLS]), 'windbell')
    save(np.hstack([frame(P['w_' + n]) for n in WILD]), 'wild')
    for n in PANELS:
        save(frame(P['n_' + n]), 'ui_' + n, 92)
    save(np.vstack([np.hstack([frame(P[f'p_{c}_{s}']) for s in range(4)]) for c in CROPS]), 'plants')
    for s in STYLES:
        save(P['inside_' + s], 'inside_' + s, 88)
    for n in ('crate', 'tarp', 'stall_open', 'stall_shut', 'moon', 'reeds1', 'reeds2'):
        save(frame(P['o_' + n]), n)
    for n in CLOUDS:
        z = frame(P['o_' + n])  # the painted sky has one pixel per unit
        save(np.array(Image.fromarray(z).resize((z.shape[1] // PIXELS, z.shape[0] // PIXELS), Image.LANCZOS)), n)
    for r in indoors.ROOMS:
        save(leaves['indoor_' + r], 'indoor_' + r, 76 if r == 'hut' else 86)
        if r in indoors.COUNTER:
            save(frame(leaves[f'indoor_{r}_front']), f'indoor_{r}_front', 88)
    save(np.array(far.paint()), 'far', 84)
    boat(P)
    town(P | leaves)
    guard.write(P)
    book.main(P)
    [j.result() for j in JOBS]  # an error while writing shows here
    print(f'done, {time.time() - t:.0f} s')


if __name__ == '__main__':
    main()
