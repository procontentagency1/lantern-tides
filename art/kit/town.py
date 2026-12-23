"""THE TOWNS. A town is a style, a row for each building, and what lies between them. How a row is read: buildings.py.
python3 art/kit/town.py out.png [name ...]   some of them, or all of Lantern Harbor as it stands

Before the first building of a new town is painted, write its style here: what are the walls made of, what do the roofs look like, what colours,
and ONE THING THAT NO OTHER TOWN HAS. Then make the silhouettes differ: heights, roofs, gaps where the sea or the hill shows.
pack.py refuses two buildings that share more than half of what the eye notices (features in buildings.py)."""

import sys

import numpy as np
from PIL import Image

from buildings import *

GROUND = 579  # world y where the houses stand; people walk in front of them at 591

# LANTERN HARBOR. Honey stone and lime plaster, red and slate tiles, much green. Its own: a turret of glass on the roofs, lit every night
HARBOR = {
    'h_netloft': dict(
        x=-604, w=172, floors=(122,), wall=('batten', 'slate'), base=2, roof=('gable', 112, 'terracotta', 'orange'), roof_=dict(fill=('batten', 'slate')),
        open=[('door', 18, 62, 'oak', 'panel', 106), ('win', 104, 46, 46, 44, dict(frame='linen', across=2, down=2))],
        add=[('loft', 62, 126), ('hoist', 82, 200), ('halfboat', 128, 108, 78, "Tobi's"), ('crates', -26, 1), ('barrels', 138, 2), ('lamp_', 92, 92)],
    ),
    'h_tall': dict(
        x=-396, w=134, floors=(116, 92, 84), wall=(('brick_flemish', None), ('plaster', 'rose'), ('plaster', 'rose')), base=2, belt='stone', roof=('hip', 74, 'scales/teal', 'green'),
        open=[('door', 74, 46, 'blue', 'dutch'), ('win', 20, 44, 34, 44), ('win', 52, 142, 34, 46, dict(shutters='blue', box='yellow')), ('win', 26, 232, 26, 40), ('win', 82, 232, 26, 40)],
        add=[('lamp_', 64, 88), ('bells', 62, 74), ('turret', 67, 364), ('pots', 8, 2), ('vine', [(132, 0), (128, 70), (134, 150), (120, 206)], 10, 10, 0.8, 5, 3)],
    ),
    'h_marisol': dict(
        x=44, w=236, floors=(130, 98), wall=(('plaster', 'plaster'), ('plaster', 'cream')), base=2, belt='wood', roof=('hip', 84, 'red_cloth', 'orange'),
        behind=[('stack', 40, 262, 30, 58)],
        open=[('shop', 22, 38, 116, 62, 'oak'), ('door', 166, 48, 'green', 'arch'), ('win', 24, 150, 36, 48, dict(shutters='teal')), ('win', 100, 150, 36, 48, dict(shutters='teal', box='radish')), ('win', 176, 150, 36, 48, dict(shutters='teal'))],
        add=[('attic', 98, 238, 42, 36, 'red_cloth'), ('awning', 6, 126, 224), ('name', 118, 138, 92, "Marisol's"), ('goods', 26, 112, 3), ('pots', 232, 1), ('lamp_', 154, 84), ('shingle', 224, 214, 'radish')],
    ),
    'h_post': dict(
        x=426, w=156, floors=(118, 88), wall=(('ashlar', 'honey'), ('timber', 'plaster', 'brick_herring')), base=0, belt='wood', roof=('mansard', 78, 'slates/slate', 'teal'),
        open=[('door', 20, 48, 'red_cloth', 'arch'), ('french', 92, 3, 46, 96, 'oak'), ('win', 14, 142, 30, 40, dict(frame='walnut', hood=False)), ('win', 112, 142, 30, 40, dict(frame='walnut', hood=False))],
        add=[('attic', 12, 216, 34, 28, 'slate'), ('attic', 108, 216, 34, 28, 'slate'), ('clock', 78, 164, 17), ('mailbox', 78), ('shingle', 4, 132, 'post', -1), ('turret', 78, 282), ('balcony', 86, 112, 58, 'walnut')],
    ),
    'h_mira': dict(
        x=968, w=176, floors=(116,), wall=('boards', 'sage'), base=1, roof=('hull', 82, 'blue'),
        open=[('door', 22, 48, 'yellow', 'round'), ('win', 98, 44, 56, 44, dict(across=3, down=2, box='yellow', curtain=0.3))],
        add=[('catflap', 46), ('lamp_', 84, 90), ('birdhouse', 166), ('shingle', 97, 113, 'cat'), ('vine', [(-4, 0), (2, 56), (-6, 104)], 9, 9, 0.8, 3, 3, 'yellow')],
    ),
    'h_tower': dict(
        x=1262, w=98, floors=(120, 104, 62), wall=('rubble', None), base=3, belt='stone', roof=('cone', 104, 'scales/slate', 'teal'),
        open=[('win', 34, 50, 28, 46, dict(frame='teal', hood=False)), ('arch', 34, 146, 28, 52, 'teal')],
        add=[('lamproom', 98, 224, 62), ('vine', [(4, 0), (10, 70), (2, 130), (18, 196)], 12, 11, 0.9, 6, 4, 'radish')],
    ),
    'h_guild': dict(
        x=1352, w=252, floors=(126, 96), wall=(('blocks', None), ('ashlar', 'honey')), base=3, belt='stone', roof=('hip', 92, 'slate', 'teal'), roof_=dict(cap='slate'),
        behind=[('stack', 204, 262, 28, 54)],
        open=[('arch', 22, 44, 34, 60, 'teal'), ('arch', 198, 44, 34, 60, 'teal'), ('win', 26, 144, 34, 48, dict(frame='teal', across='lattice')), ('win', 192, 144, 34, 48, dict(frame='teal', across='lattice'))],
        add=[('gate', 126), ('name', 126, 146, 112, 'Beacon Guild', 10), ('window_star', 126, 188), ('lamp_', 80, 92), ('lamp_', 174, 92, -1), ('turret', 126, 308, 15), ('pots', 74, 1), ('pots', 178, 1, 'yellow')],
    ),
    'h_fisher': dict(
        x=1950, w=138, floors=(108, 62), wall=(('cobble', None), ('scales', 'teal')), base=1, belt='wood', roof=('gable', 86, 'thatch'), roof_=dict(at_=0.34, fill=('scales', 'teal')),
        behind=[('stack', 98, 190, 22, 44)],
        open=[('door', 72, 46, 'teal', 'round'), ('win', 18, 44, 34, 40, dict(frame='linen')), ('round', 47, 190, 12, 'linen'), ('win', 76, 118, 32, 34, dict(frame='linen', hood=False))],
        add=[('log_pile', -4, 0, 5, 3), ('lamp_', 64, 86), ('shingle', 141, 116, 'fish'), ('oars', 126)],
    ),
}  # fmt: skip


ELSEWHERE = {}  # houses on the islands whose doors people use: art/kit/breakwater.py adds its own


# ---------- parts of one building alone ----------
def bracket(L, x, y, a, w):
    """an iron arm with a curl under it; what hangs from it hangs on two short chains"""
    bent(L, f'M{x} {y}H{x + a * (w + 8)}', 'iron', 2.2)
    bent(L, f'M{x} {y + 17}Q{x + a * 4} {y + 4} {x + a * 15} {y + 1}', 'iron', 1.5)
    L.shape(oval(x + a * (w + 9), y, 2.2, 2.2), 'brass', 0.6, form='dome', line=0.4)
    L.shape(rect(x - 1.6, y - 5, 3.2, 26), 'iron', 0.46, line=0.5)


@part_of_town
def shingle(L, x, up, what, a=1):
    """what a house is, cut out of wood and hung over the street: each its own shape, so one knows it from afar"""
    y, w = -up, 34
    c = x + a * 24
    bracket(L, x, y, a, 38)
    for e in (-9, 9):
        L.stroke(f'M{c + e} {y + 1}V{y + 9}', 'iron', 0.34, 1.1, 1, False)
    t = y + 8
    back = lambda d: L.shade(shift(d, -3, 4), 2.6, 0.42)
    if what == 'post':  # a letter, sealed
        d = rect(c - 18, t, 36, 24)
        back(d), L.shape(d, 'cream', 0.74, line=0.95)
        L.stroke(f'M{c - 17} {t + 1}L{c} {t + 14}L{c + 17} {t + 1}M{c - 17} {t + 23}L{c - 5} {t + 11}M{c + 17} {t + 23}L{c + 5} {t + 11}', 'walnut', 0.34, 1.2, 0.9)
        L.shape(oval(c, t + 13.500, 4.6, 4.4), 'red_cloth', 0.55, form='dome', line=0.6)
    elif what == 'cup':  # a cup with its steam
        L.shape(rect(c - 11, t - 0.5, 22, 3.4), 'oak', 0.5, line=0.7)
        d = f'M{c - 14} {t + 13}H{c + 12}Q{c + 12} {t + 29} {c - 1} {t + 30}Q{c - 14} {t + 29} {c - 14} {t + 13}Z'
        for e in (-6, 1):
            L.stroke(f'M{c + e} {t + 12}Q{c + e - 3} {t + 8} {c + e} {t + 6}T{c + e + 1} {t + 2}', 'cloud', 0.95, 1.9, 1)
        back(d)
        L.stroke(f'M{c + 11} {t + 16}Q{c + 20} {t + 15} {c + 17} {t + 22}Q{c + 14} {t + 26} {c + 8} {t + 25}', 'walnut', 0.2, 4.4, 1, False)
        L.stroke(f'M{c + 11} {t + 16}Q{c + 20} {t + 15} {c + 17} {t + 22}Q{c + 14} {t + 26} {c + 8} {t + 25}', 'blossom', 0.7, 2.8, 1, False)
        L.shape(d, 'blossom', 0.66, line=0.95, form='dome')
        L.stroke(f'M{c - 13} {t + 18}Q{c - 1} {t + 21} {c + 11.500} {t + 18}', 'cream', 0.8, 2, 0.95)
        L.shape(oval(c - 1, t + 31, 16, 2.6), 'cream', 0.72, line=0.7)
    elif what == 'cat':  # the one who lives there more than she does
        d = f'M{c - 14} {t + 31}Q{c - 17} {t + 18} {c - 7} {t + 14}Q{c - 12} {t + 8} {c - 10} {t}L{c - 5} {t + 4}H{c + 1}L{c + 6} {t}Q{c + 8} {t + 8} {c + 3} {t + 14}Q{c + 9} {t + 20} {c + 9} {t + 28}Q{c + 17} {t + 28} {c + 14} {t + 18}Q{c + 13} {t + 13} {c + 17} {t + 12}Q{c + 22} {t + 18} {c + 18} {t + 27}Q{c + 15} {t + 33} {c + 6} {t + 32}Z'
        back(d), L.shape(d, 'orange', 0.6, line=0.95, form='dome')
        for e in (-6, 2):
            L.stroke(f'M{c + e - 1.4} {t + 8}Q{c + e} {t + 9.6} {c + e + 1.4} {t + 8}', 'walnut', 0.1, 1, 1, False)
        L.stroke(f'M{c - 3} {t + 10.4}V{t + 11.4}', 'walnut', 0.2, 1.1, 1, False)
        for e in (0, 4, 8):
            L.stroke(f'M{c - 13 + e * 0.3} {t + 20 + e}Q{c - 9} {t + 20 + e} {c - 6} {t + 21 + e}', 'cream', 0.8, 1.5, 0.9)
    elif what == 'fish':  # a big one and two small ones: Salma, and hers
        def fish(q, r, k, m):
            d = f'M{q - 15 * k} {r}Q{q - 4 * k} {r - 10 * k} {q + 8 * k} {r - 2 * k}L{q + 17 * k} {r - 8 * k}Q{q + 14 * k} {r} {q + 17 * k} {r + 8 * k}L{q + 8 * k} {r + 2 * k}Q{q - 4 * k} {r + 10 * k} {q - 15 * k} {r}Z'
            back(d), L.shape(d, m, 0.6, line=0.9 * max(0.7, k), form='dome')
            L.shape(oval(q - 9 * k, r - 1.6 * k, 1.5 * k, 1.5 * k), 'cream', 0.9, line=0.4)
            for e in (-3, 1, 5):
                L.stroke(f'M{q + e * k} {r - 4 * k}Q{q + (e + 3) * k} {r} {q + e * k} {r + 4 * k}', 'cream', 0.8, 0.9 * k, 0.8)
        fish(c, t + 9, 1.16, 'teal')
        for e, m in ((-10, 'yellow'), (10, 'red_cloth')):
            L.stroke(f'M{c + e} {t + 15}V{t + 24}', 'iron', 0.34, 0.9, 1, False)
            fish(c + e, t + 27, 0.56, m)
    elif what == 'light':  # a lighthouse, and a fish that swims round it
        L.shape(rect(c - 11, t - 2.5, 22, 3.4), 'oak', 0.5, line=0.7)
        d = f'M{c - 7} {t + 34}L{c - 4.500} {t + 11}H{c + 4.500}L{c + 7} {t + 34}Z'
        back(d), L.shape(d, 'cream', 0.8, line=0.95, form='column')
        k = L.mask(d)
        for e in (15, 25):
            L.shape(rect(c - 9, t + e, 18, 5), 'red_cloth', 0.56, line=0.3, clip=k)
        L.shape(rect(c - 4, t + 3, 8, 8), 'yellow', 0.8, line=0.8)
        L.shape(f'M{c - 6} {t + 3.500}L{c} {t - 3}L{c + 6} {t + 3.500}Z', 'red_cloth', 0.5, line=0.8)
        d = f'M{c - 17} {t + 38}Q{c - 4} {t + 29} {c + 8} {t + 36}L{c + 17} {t + 31}Q{c + 14} {t + 38} {c + 17} {t + 45}L{c + 8} {t + 40}Q{c - 4} {t + 47} {c - 17} {t + 38}Z'
        back(d), L.shape(d, 'blue', 0.6, line=0.95, form='dome')
        L.shape(oval(c - 10, t + 37, 1.5, 1.5), 'cream', 0.9, line=0.4)
    elif what == 'radish':
        d = f'M{c - 14} {t + 17}Q{c - 13} {t + 8} {c} {t + 9}Q{c + 13} {t + 8} {c + 14} {t + 17}Q{c + 12} {t + 29} {c + 2} {t + 32}L{c} {t + 40}L{c - 2} {t + 32}Q{c - 12} {t + 29} {c - 14} {t + 17}Z'
        for q in (-50, 0, 48):
            leaf(L, c + q * 0.16, t + 10, 17, q - 90, 'leaf_green', 0.55, 0.42)
        back(d), L.shape(d, 'radish', 0.6, line=0.95, form='dome')
        L.shape(f'M{c - 5} {t + 28}Q{c} {t + 31} {c + 5} {t + 28}L{c + 1.4} {t + 32}L{c} {t + 40}L{c - 1.4} {t + 32}Z', 'cream', 0.8, line=0.3)
        L.glow(oval(c + 5, t + 14, 3.4, 2.2), 1, 0.7, '#ffffff')


@part_of_town
def bells(L, x, up):
    """three people, three bells, three small enamel signs: wool for Edda, a cup for Rosa, a note for Percy"""
    y = -up
    for i, (m, k) in enumerate((('wisteria', 'wool'), ('blossom', 'cup'), ('blue', 'note'))):
        r = y + i * 20
        L.shade(oval(x - 1.6, r + 2, 9, 8.6), 2, 0.4)
        L.shape(oval(x, r, 9, 8.4), 'cream', 0.8, form='dome', line=0.8)
        L.stroke(oval(x, r, 7.2, 6.6), m, 0.5, 0.9, 1, False)
        if k == 'wool':
            L.shape(oval(x, r, 4.4, 4.2), m, 0.6, form='dome', line=0.4)
            for q in (-2, 0, 2):
                L.stroke(f'M{x - 3.6} {r + q}Q{x} {r + q - 2.4} {x + 3.6} {r + q}', m, 0.3, 0.7, 0.9, False)
        elif k == 'cup':
            L.shape(f'M{x - 4} {r - 2}H{x + 3}Q{x + 3} {r + 4} {x - 0.5} {r + 4}Q{x - 4} {r + 4} {x - 4} {r - 2}Z', 'radish', 0.6, line=0.4)
            L.stroke(f'M{x + 3} {r - 1}Q{x + 6} {r} {x + 2.6} {r + 2}', 'radish', 0.4, 1, 1, False)
        else:
            L.stroke(f'M{x - 2} {r + 3}V{r - 4}L{x + 3} {r - 5}V{r + 2}', m, 0.26, 1.2, 1, False)
            for a, b in ((-3.2, 3), (1.8, 2)):
                L.shape(oval(x + a, r + b, 1.9, 1.5), m, 0.3, line=0)
        L.shape(oval(x + 12, r, 2, 2), 'brass', 0.62, form='dome', line=0.4)


@part_of_town
def halfboat(L, x, up, w, text):
    """half a boat on the wall, the way boatbuilders hang them, with his name along her side and a saw for an oar"""
    y = -up
    d = f'M{x - w / 2} {y - 9}Q{x} {y - 3} {x + w / 2} {y - 12}Q{x + w / 2 - 4} {y + 9} {x + w / 2 - 17} {y + 12}H{x - w / 2 + 13}Q{x - w / 2 + 2} {y + 7} {x - w / 2} {y - 9}Z'
    q = x + w * 0.1
    L.shape(f'M{q - 34} {y - 11}L{q + 20} {y - 25}L{q + 23} {y - 15}L{q - 32} {y - 7}Z', 'steel', 0.66, line=0.8)
    L.shape(oval(q + 27, y - 21, 7.5, 6.5), 'red_cloth', 0.55, form='dome', line=0.8)
    L.shape(oval(q + 27, y - 21, 3, 2.6), 'walnut', 0.3, line=0.5)
    L.shade(shift(d, -3, 4), 3, 0.45)
    L.shape(d, 'cream', 0.72, line=1, form='dome')
    k = L.mask(d)
    L.shape(f'M{x - w / 2 - 2} {y + 7}H{x + w / 2 + 2}V{y + 16}H{x - w / 2 - 2}Z', 'red_cloth', 0.52, line=0.5, clip=k)
    L.stroke(f'M{x - w / 2 + 1} {y - 6.500}Q{x} {y - 0.5} {x + w / 2 - 1} {y - 9.500}', 'teal', 0.5, 2.2, 1)
    L.write(text, x, y + 6, 10.500, 'walnut', 0.12)


@part_of_town
def loft(L, x, up):
    """the door for the nets, under the gable"""
    y = -up
    L.shade(rect(x - 8, y - 52, 54, 58), 3, 0.45)
    for i, a in enumerate((x, x + 23)):
        panel(L, a, y - 48, 23, 48, 'red_cloth', 0.48 + 0.06 * i, 3)
        L.shape(f'M{a + 3} {y - 4}L{a + 17} {y - 45}H{a + 20}L{a + 6} {y - 4}Z', 'red_cloth', 0.62, line=0.5)
    plank(L, x - 5, y - 53, 56, 6, 'linen', 0.62, veins=False, line=0.75)
    plank(L, x - 6, y - 1, 58, 5, 'linen', 0.6, veins=False, line=0.75)


@part_of_town
def mailbox(L, x):
    """letters for every island go in here"""
    L.shade(rect(x - 14, -56, 24, 56), 3, 0.45)
    L.shape(f'M{x - 11} 0V-48Q{x - 11} -60 {x} -60T{x + 11} -48V0Z', 'red_cloth', 0.56, form='column', line=0.9)
    plank(L, x - 13, -5, 26, 6, 'iron', 0.46, veins=False, line=0.6)
    plank(L, x - 13, -48, 26, 4, 'red_cloth', 0.66, veins=False, line=0.6)
    L.shape(rect(x - 7, -42, 14, 3), 'ink', 0.2, line=0.5)
    L.shape(rect(x - 6.5, -34, 13, 10), 'linen', 0.7, line=0.5)
    L.stroke(f'M{x - 6} -33.5L{x} -28.500L{x + 6} -33.5', 'walnut', 0.4, 0.7, 0.8, False)


@part_of_town
def catflap(L, x):
    """a small door in the door, for someone small"""
    L.shape(f'M{x - 8} -4V-15Q{x} -24 {x + 8} -15V-4Z', 'oak', 0.5, line=0.7)
    L.shape(f'M{x - 5.6} -5V-14Q{x} -20 {x + 5.6} -14V-5Z', 'ink', 0.25, line=0.4)
    L.shade(f'M{x - 5} -14H{x + 5}V-10H{x - 5}Z', 1, 0.4)


@part_of_town
def birdhouse(L, x):
    """on a pole beside the house, and rented out"""
    plank(L, x - 2.5, -128, 5, 128, 'walnut', 0.54, line=0.7)
    L.shade(rect(x - 16, -152, 28, 28), 3, 0.4)
    L.shape(f'M{x - 14} -128V-150L{x} -164L{x + 14} -150V-128Z', 'linen', 0.62, line=0.8)
    L.shape(f'M{x - 18} -147L{x} -167L{x + 18} -147L{x + 16} -143L{x} -160L{x - 16} -143Z', 'red_cloth', 0.6, line=0.75)
    L.shape(oval(x, -142, 4.4, 4.6), 'ink', 0.2, line=0.6)
    plank(L, x - 5, -134, 10, 2, 'walnut', 0.6, veins=False, line=0.4)
    plank(L, x - 17, -129, 34, 4, 'oak', 0.6, line=0.6)


@part_of_town
def lamproom(L, w, up, h):
    """the top of the tower is all glass: here the beacons of the coast are watched"""
    y = -up - h
    L.shape(rect(4, y + 4, w - 8, h - 8), 'lampshade', 0.5, form='column', line=0.8)
    L.glow(oval(w * 0.55, y + h * 0.5, w * 0.24, h * 0.3), 9, 0.7, '#fffbe6')
    L.shape(oval(w / 2, y + h * 0.56, 11, 14), 'yellow', 0.8, form='dome', line=0.8)
    for a in (-6, 0, 6):
        L.stroke(f'M{w / 2 + a} {y + h * 0.36}V{y + h * 0.76}', 'brass', 0.4, 1, 0.7, False)
    plank(L, w / 2 - 13, y + h * 0.76, 26, 5, 'brass', 0.5, veins=False, line=0.6)
    plank(L, w / 2 - 6, y + h * 0.8, 12, h * 0.16, 'brass', 0.42, veins=False, line=0.6)
    k = L.mask(rect(4, y, w - 8, h))
    for q, t in ((0.12, 9), (0.3, 4), (0.66, 11)):
        L.glow(f'M{w * q + 26} {y + 4}H{w * q + 26 + t}L{w * q + t} {y + h - 4}H{w * q}Z', 1, 0.28, '#e8fbff', k)
    for i in range(6):
        plank(L, 2 + i * (w - 8) / 5, y, 4, h, 'teal', 0.42 + 0.05 * i, veins=False, line=0.65)
    plank(L, 2, y + h * 0.3, w - 4, 3, 'teal', 0.6, veins=False, line=0.5)
    L.shade(rect(0, y, w, 9), 3, 0.5)
    railing(L, -8, w + 8, -up - 26, -up + 2, 15)
    plank(L, -12, -up, w + 24, 7, 'honey', 0.64, veins=False, form='roll', line=0.8)


@part_of_town
def gate(L, c):
    """the great door of the Guild: two leaves with iron, under a ring of cut stones"""
    r, h = 31, 74
    o = lambda f: f'M{c - r - f} 0V{-h}C{c - r - f} {-h - r * 1.34 - f * 1.3} {c + r + f} {-h - r * 1.34 - f * 1.3} {c + r + f} {-h}V0Z'
    L.shade(o(16), 5, 0.4)
    L.shape(o(13), 'honey', 0.6, line=0.85)
    for i in range(11):  # the ring
        a0, a1 = (math.pi * (1 + (i + t) / 11) for t in (0.04, 0.96))
        q = lambda a, s: f'{c + math.cos(a) * (r + s)} {-h + math.sin(a) * (r + s)}'
        L.shape(f'M{q(a0, 1)}L{q(a0, 15)}L{q(a1, 15)}L{q(a1, 1)}Z', 'honey', 0.56 + 0.14 * math.cos(a0 + 0.7) + R(L, -0.05, 0.05), form='dome', line=0.6)
    for s_ in (-1, 1):
        for i in range(5):
            y = -i * 15
            plank(L, c + (r if s_ > 0 else -r - 14), y - 15, 14, 15, 'honey', 0.54 + 0.08 * s_ + R(L, -0.04, 0.04), veins=False, line=0.6)
    L.shape(o(0), 'teal', 0.4, line=0.9)
    k = L.mask(o(0))
    for i in range(8):
        L.shape(rect(c - r + i * r / 4, -h - r, r / 4, h + r), 'teal', 0.42 + 0.03 * i, grain=90, reach=22, line=0.5, clip=k)
    L.stroke(f'M{c} {-h - r}V0', 'ink', 0.1, 1.4, 0.9, False)
    for y in (-18, -70):
        for s_ in (-1, 1):
            L.shape(f'M{c + s_ * r} {y - 2}H{c + s_ * 12}L{c + s_ * 6} {y}L{c + s_ * 12} {y + 2}H{c + s_ * r}Z', 'iron', 0.5, line=0.6)
    L.shade(o(0), 3, 0.3)
    L.shade(f'M{c - r} {-h - r}H{c + r}V{-h - 6}H{c - r}Z', 6, 0.5, clip=k)
    for s_ in (-1, 1):
        L.shape(oval(c + s_ * 6, -44, 3.6, 3.6), 'brass', 0.3, line=0.6)
        L.shape(oval(c + s_ * 6, -43.4, 2, 2), 'teal', 0.3, line=0.3)
    plank(L, c - r - 18, -4, 2 * r + 36, 6, 'honey', 0.66, veins=False, line=0.8)


@part_of_town
def window_star(L, c, up):
    """the sign of the Guild in coloured glass: a light with eight rays"""
    y = -up
    L.shade(oval(c - 3, y + 4, 25, 25), 3, 0.45)
    L.shape(oval(c, y, 26, 26), 'honey', 0.66, form='dome', line=0.9)
    L.shape(oval(c, y, 20, 20), 'blue', 0.36, line=0.8)
    for i in range(8):
        a = math.pi * i / 4 - math.pi / 2
        b = math.pi / 8 * 0.62
        n = 19 if i % 2 == 0 else 13
        P = [(c + math.cos(a) * n, y + math.sin(a) * n), (c + math.cos(a + b) * 7, y + math.sin(a + b) * 7), (c, y), (c + math.cos(a - b) * 7, y + math.sin(a - b) * 7)]
        L.shape('M' + 'L'.join(f'{p[0]} {p[1]}' for p in P) + 'Z', 'gold' if i % 2 == 0 else 'orange', 0.66, line=0.55)
    L.shape(oval(c, y, 4.6, 4.6), 'lampshade', 0.8, form='dome', line=0.55)


@part_of_town
def ring(L, x, up):
    with at(L, x, -up):
        life_ring(L, 0, 0, 15)


@part_of_town
def oars(L, x):
    """two oars that lean on the wall"""
    for a, t in ((x, 9), (x + 11, 5)):
        L.shade(f'M{a - 4} 0L{a + t - 4} -118H{a + t}L{a} 0Z', 2, 0.4)
        L.shape(f'M{a - 1.7} 0L{a + t - 1.4} -96H{a + t + 1.4}L{a + 1.7} 0Z', 'oak_light', 0.56, line=0.6)
        L.shape(f'M{a + t - 5} -94Q{a + t - 6} -124 {a + t + 1} -130Q{a + t + 8} -124 {a + t + 6} -94Q{a + t} -90 {a + t - 5} -94Z', 'linen' if t > 6 else 'red_cloth', 0.6, line=0.7)


# ---------- between the houses ----------
TOWN = {}  # name: (corners in the world, paint). The higher in the list, the farther back


def piece(n, x0, y0, x1, y1, seed=1, ground=GROUND, size=1.0):
    """painted from its own ground: (0, 0) is world (x0 as given in 'left', ground). size: world units of one unit of paint; larger is softer"""

    def g(f):
        def paint():
            L = Board(*((v - (0, ground)[i % 2]) / size for i, v in enumerate((x0, y0, x1, y1))), seed)
            f(L)
            return L.done()

        TOWN[n] = ((x0, y0, x1, y1), paint)
        return f

    return g


def mass(L, x, y, rx, ry, m, v=0.0):
    """a tree far away: only its light and its shade"""
    n = max(7, int((rx + ry) * 0.5))
    a0 = R(L, 0, 6)
    P = [(x + math.cos(a0 + i * 6.2832 / n) * rx * R(L, 0.86, 1.08), y + math.sin(a0 + i * 6.2832 / n) * ry * R(L, 0.86, 1.08)) for i in range(n)]
    d = ''
    for i, (a, b) in enumerate(P):
        c, e = P[(i + 1) % n]
        q = a0 + (i + 0.5) * 6.2832 / n
        d += (f'M{a} {b}' if not i else '') + f'Q{(a + c) / 2 + math.cos(q) * rx * 0.24} {(b + e) / 2 + math.sin(q) * ry * 0.26} {c} {e}'
    L.shape(d + 'Z', m, 0.44 + v, g=0.42, form='dome', line=0, texture=0.05, mottle=0.09)
    for i in range(int(rx * ry / 5)):
        q, r = R(L, 0, 6.28), math.sqrt(R(L, 0, 1)) * 0.92
        a, b = math.cos(q) * r, math.sin(q) * r
        face = a * LIGHT[0] + b * LIGHT[1]
        s = R(L, 1.1, 2.2)
        L.shape(oval(x + a * rx, y + b * ry, s * 1.2, s * 0.8), m, min(0.92, max(0.08, 0.46 + v + 0.36 * face + R(L, -0.08, 0.1))), line=0, texture=0, mottle=0, edge=0, shade=0, turn=(R(L, -40, 40), x + a * rx, y + b * ry))


def far_house(L, x, y, w, h, wall_='cream', tile='red_cloth', floors=2, ridge_=True):
    """a house on the hill: walls, a roof, dark windows"""
    L.shade(oval(x + w * 0.4, y, w * 0.6, 3), 2, 0.4)
    L.shape(rect(x, y - h, w, h), wall_, 0.62, g=0.3, line=0.25)
    L.shade(rect(x, y - h, w * 0.3, h), 3, 0.3)
    t = h * 0.42
    L.shape(f'M{x + w * 0.76} {y - h - t * 0.4}V{y - h - t * 1.5}H{x + w * 0.86}V{y - h - t * 0.4}Z', 'terracotta', 0.5, line=0.25)
    d = f'M{x - 3} {y - h + 1}L{x + (w * 0.2 if ridge_ else w * 0.5)} {y - h - t}H{x + (w * 0.8 if ridge_ else w * 0.5)}L{x + w + 3} {y - h + 1}Z'
    L.shape(d, tile, 0.54, g=0.3, line=0.3, grain=0, reach=8, texture=0.1)
    L.shade(rect(x, y - h + 1, w, 2.4), 1, 0.4)
    n = max(2, round(w / 9))
    for j in range(floors):
        for i in range(n):
            a, b = x + w * (i + 0.5) / n - 1.5, y - h + 4 + j * (h - 3) / floors
            L.shape(rect(a, b, 3, 4.6), 'blue', 0.22, line=0.25)
            L.stroke(f'M{a - 0.6} {b + 5}H{a + 3.8}', wall_, 0.95, 0.5, 0.8, False)


def ground_line(x):
    """how high the wooded hill stands at x, in world units above the ground"""
    f = lambda c, w, h: h * math.exp(-(((x - c) / w) ** 2))
    end = min(1, max(0, (x + 790) / 150)) * min(1, max(0, (2226 - x) / 150))
    return end * (60 + end * (f(-560, 260, 170) + f(-250, 200, 130) + f(330, 240, 60) + f(1330, 330, 180) + f(1770, 310, 300) + f(2040, 150, 50)))


HOUSES = [  # on the hill: x, share of its height, width, height, walls, tiles, floors, ridge
    (-640, 0.42, 26, 20, 'cream', 'red_cloth', 2, True), (-520, 0.66, 22, 24, 'plaster', 'slate', 2, True), (-460, 0.36, 30, 18, 'rose', 'terracotta', 1, True),
    (-215, 0.55, 26, 22, 'linen', 'slate', 2, True), (-160, 0.3, 20, 22, 'cream', 'red_cloth', 2, False),
    (320, 0.5, 28, 18, 'plaster', 'terracotta', 2, True), (1010, 0.55, 26, 20, 'rose', 'slate', 2, True), (1120, 0.72, 24, 22, 'cream', 'red_cloth', 2, True), (1225, 0.5, 22, 26, 'plaster', 'terracotta', 2, False),
    (1420, 0.86, 28, 20, 'linen', 'red_cloth', 2, True), (1530, 0.94, 24, 24, 'cream', 'slate', 2, True), (1640, 0.78, 32, 24, 'plaster', 'red_cloth', 2, True), (1650, 1.0, 22, 18, 'rose', 'terracotta', 2, True),
    (1755, 0.9, 26, 26, 'cream', 'slate', 2, False), (1790, 0.62, 34, 22, 'linen', 'terracotta', 2, True), (1890, 0.8, 26, 22, 'rose', 'slate', 2, True), (1905, 0.5, 30, 24, 'cream', 'red_cloth', 2, True), (2010, 0.56, 24, 22, 'plaster', 'slate', 2, True),
]  # fmt: skip


@piece('hill', -780, 150, 2220, 596, 3, size=2)
def _(L):
    """the wooded hill behind the town: three depths, the farthest the bluest"""
    H = [(x / 2, -(s * (ground_line(x) - 40) + 30) / 2, w, h, *q) for x, s, w, h, *q in HOUSES]
    H.sort(key=lambda h: h[1])
    Z = []
    for depth, m, v in ((1.0, 'wood_far', 0.06), (0.74, 'wood_far', -0.02), (0.52, 'wood_mid', 0.04), (0.3, 'wood_mid', -0.04), (0.12, 'leaf_green', -0.02)):
        x = -392
        while x < 1112:
            r = R(L, 11, 19)
            g = ground_line(x * 2) / 2
            if g < 10:
                x += 6
                continue
            Z.append((-g * depth + r * 0.6 + R(L, -4, 4), x, r, m, v))
            x += r * 1.15
    for i in range(46):  # cypresses
        x = R(L, -380, 1100)
        s = R(L, 0.2, 0.95)
        Z.append((-ground_line(x * 2) / 2 * s, x, -R(L, 13, 22), 'wood_far' if s > 0.6 else 'wood_mid', -0.2))
    L.shape('M-394 10' + ''.join(f'L{x} {-ground_line(x * 2) / 2 + 12}' for x in range(-392, 1112, 12)) + 'L1112 10Z', 'wood_mid', 0.36, line=0, mottle=0.1)
    for y, x, r, m, v in sorted(Z):
        while H and H[0][1] < y - 5:
            a, b, w, *_ = h = H.pop(0)
            far_house(L, *h)
            for i in range(4):  # its garden
                mass(L, a + (i + R(L, 0, 0.6)) * w / 3.4, b + R(L, 0, 3), R(L, 5, 8), R(L, 3.6, 5.6), m, v - 0.03)
        if r < 0:
            for i in range(6):
                t = i / 5
                mass(L, x, y + r * 1.9 * t, 3.6 * (1 - t * 0.8) + 0.6, -r * 0.3, m, v)
        else:
            mass(L, x, y, r, r * 0.82, m, v)
    [far_house(L, *h) for h in H]


def rocks(L, x0, x1):
    """where the quay ends, big stones go down into the water: large ones with small ones about them"""
    w, Z = x1 - x0, []
    for y, big, n in ((14, 34, 4), (34, 44, 4), (54, 50, 4), (74, 54, 3), (82, 26, 6)):
        for i in range(n):
            k = big * R(L, 0.8, 1.2)
            x = min(x1 - k / 2 - 2, max(x0 + k / 2 + 2, x0 + w * (i + 0.5 + R(L, -0.28, 0.28)) / n))
            Z.append((y + R(L, -5, 4), x, k, k * R(L, 0.6, 0.82)))
    for foot, x, k, h in sorted(Z):
        boulder(L, x, foot, k, h, 'chalk' if R(L, 0, 1) < 0.18 else 'stone', 0.46 + R(L, -0.05, 0.06), wet=max(0, foot - 60), line=0.5)
        if k > 32 and foot < 60 and R(L, 0, 1) < 0.7:
            moss(L, x - k * 0.24, foot - h * 0.86, k * 0.5, 1.6)
    L.shade(rect(x0, 62, w, 26), 6, 0.35, '#3f6a72')


PAVE = 320  # the quay repeats after this much
QUAY = -705, 9  # where it begins, and how many times


@piece('quay', 0, 570, PAVE, 654, 5)
def _(L):
    """flat stones on top, seen a little from above; the wall down to the water"""
    L.shape(rect(-9, -9, PAVE + 18, 90), 'stone', 0.4, line=0)

    def row(y, h, widths, m, v, form=None, bow=0):
        k = PAVE / sum(widths)
        x = R(L, 0, 30)
        for t in widths:
            q = R(L, -0.07, 0.07)
            for o in (-PAVE, 0, PAVE):
                a, b = x + o + 0.7, x + o + t * k - 0.7
                if b > -9 and a < PAVE + 9:
                    L.shape(f'M{a + 2} {y + 0.6}H{b - 2}Q{b} {y + 0.6} {b} {y + 2.6}V{y + h - 2.6}Q{b} {y + h - 0.6} {b - 2} {y + h - 0.6}H{a + 2}Q{a} {y + h - 0.6} {a} {y + h - 2.6}V{y + 2.6}Q{a} {y + 0.6} {a + 2} {y + 0.6}Z', m, v + q, form=form, line=0.45, texture=0.05)
            x += t * k

    for y, h, n in ((-9, 7, 11), (-2, 8, 9), (6, 9, 7)):
        row(y, h, [R(L, 20, 38) for _ in range(n)], 'canvas', 0.62 + 0.03 * (y > 0))
    L.shade(rect(-9, -12, PAVE + 18, 8), 3, 0.35)
    for j in range(4):
        row(20 + j * 14, 14, [R(L, 26, 48) for _ in range(9)], 'stone' if j % 2 else 'canvas', 0.44 - 0.03 * j, 'dome')
    L.shade(rect(-9, 20, PAVE + 18, 9), 3, 0.5)
    row(13, 8.6, [R(L, 44, 60) for _ in range(6)], 'honey', 0.66, 'roll')
    for x, y in ((46, 60), (170, 52), (268, 62)):
        for o in (-PAVE, 0, PAVE):
            moss(L, x + o, y, 34, 1.6)
    L.shade(rect(-9, 62, PAVE + 18, 14), 5, 0.4, '#3f6a72')


@piece('garden', -262, 400, 44, 592, 7)
def _(L):
    """between the tall house and Marisol's: a wall, a gate to the lane up the hill, and a lemon tree over it"""
    with at(L, -262, 0):
        tree(L, 34, -4, 'lemon')
        tree(L, 262, -4, 'cypress', size=(30, 120))
        for x0, x1 in ((0, 96), (152, 306)):
            stones(L, x0, 0, x1 - x0, 5, 10)
            plank(L, x0 - 3, -56, x1 - x0 + 6, 8, 'honey', 0.64, veins=False, form='roll', line=0.75)
        for i in range(6):  # steps that lead up behind the gate
            plank(L, 98 + i * 1.5, -7 - i * 8, 53 - i * 3, 9, 'honey', 0.42 + 0.03 * i, veins=False, line=0.5)
        for x in (92, 148):
            plank(L, x, -72, 13, 73, 'honey', 0.56, veins=False, line=0.8)
            plank(L, x - 2, -77, 17, 7, 'honey', 0.7, veins=False, line=0.75)
            L.shape(oval(x + 6.5, -84, 7, 7), 'honey', 0.6, form='dome', line=0.8)
        for i in range(7):
            bent(L, f'M{109 + i * 6} -4V{-52 - 9 * math.sin((i + 0.5) / 7 * 3.14)}', 'iron', 1.7)
        bent(L, 'M106 -18H148', 'iron', 1.8)
        bent(L, 'M106 -46Q127 -64 148 -46', 'iron', 2)
        hedge(L, 6, 90, 4, 22, flower='radish')
        hedge(L, 166, 300, 4, 26, flower='yellow')
        ivy(L, [(170, -10), (196, -52), (244, -58), (286, -50)], 9, 9, 0.8, 5, 3)


@piece('lane', 280, 300, 440, 592, 8)
def _(L):
    """the steps between Marisol's and the post, with a lamp over them"""
    with at(L, 280, 0):
        stones(L, 0, 0, 30, 6, 10)
        stones(L, 118, 0, 42, 6, 10)
        for i in range(9):
            plank(L, 28 + i * 2.4, -9 - i * 9, 92 - i * 4.8, 10, 'honey', 0.4 + 0.03 * i, veins=False, line=0.5)
        L.shade(rect(28, -92, 20, 92), 9, 0.36)
        for x in (18, 114):
            plank(L, x, -132, 12, 133, 'honey', 0.54, veins=False, line=0.8)
        L.shape('M14 -128Q72 -172 130 -128V-116Q72 -158 14 -116Z', 'honey', 0.6, line=0.85)
        ivy(L, [(12, 0), (16, -124), (50, -150), (96, -148), (128, -120), (126, -50)], 18, 10, 0.9, 11, 6, 'blossom')
        bent(L, 'M72 -146V-134', 'iron', 1.6)
        lantern_hanging(L, 72, -118)
        pot(L, 38, 0, 19, 19)
        shrub(L, 38, -17, 32, 25, 'radish', 20, 8)


@piece('square', 582, 380, 978, 592, 9)
def _(L):
    """the back of the square: a low wall with a hedge, and the plane tree whose shade everybody knows"""
    with at(L, 582, 0):
        hedge(L, -4, 390, -30, 30)
        stones(L, 0, -2, 392, 3, 10)
        plank(L, -3, -38, 398, 8, 'honey', 0.64, veins=False, form='roll', line=0.75)
        hedge(L, 4, 60, 3, 20, flower='blossom')
        hedge(L, 330, 386, 3, 20, flower='yellow')


@piece('planetree', 640, 330, 930, 594, 10)
def _(L):
    with at(L, 640, 0):
        tree(L, 138, 6, 'plane')
        L.shape('M104 8Q138 -2 176 8L172 13H108Z', 'soil', 0.5, line=0.5)
        moss(L, 108, 9, 62, 2)


@piece('blossom', 1120, 410, 1282, 592, 12)
def _(L):
    with at(L, 1132, 0):
        tree(L, 70, 0, 'blossom')
        for i in range(16):  # fallen petals
            L.shape(oval(R(L, 14, 130), R(L, 0, 10), 1.8, 1), 'blossom', R(L, 0.5, 0.8), line=0.25)


@piece('teahouse', 1612, 330, 1800, 592, 13)
def _(L):
    """a roof on six posts, a counter, and lanterns on a string"""
    with at(L, 1612, 0):
        L.shade(rect(16, -96, 116, 96), 10, 0.2)
        L.shape(rect(20, -110, 108, 110), 'walnut', 0.24, line=0)
        L.glow(oval(74, -70, 46, 34), 14, 0.4)
        plank(L, 26, -84, 96, 4, 'oak', 0.5, line=0.5)
        for i in range(8):
            jar(L, 30 + i * 11.4, -84, 9, 13 + 2 * (i % 2), ('red_cloth', 'yellow', 'green', 'plum', 'orange')[i % 5], ('linen', None)[i % 2])
        for x in (20, 60, 82, 122):
            plank(L, x, -128, 6, 128, 'walnut', 0.44, line=0.7)
        L.shape('M62 -48Q60 -66 74 -68Q88 -66 86 -48Z', 'copper', 0.56, form='dome', line=0.8)  # the urn
        bent(L, 'M86 -56Q94 -58 95 -50', 'copper', 2.2)
        for i in range(8):
            plank(L, 16 + i * 14.5, -40, 14.5, 41, 'teal', 0.46 + 0.05 * (i % 2), line=0.6)
        plank(L, 10, -46, 128, 7, 'oak_light', 0.64, line=0.85)
        for x in (36, 104):
            L.shape(oval(x, -48, 6, 2.6), 'linen', 0.7, line=0.5)
            L.stroke(f'M{x} -52Q{x - 4} -58 {x} -63T{x} -72', 'cloud', 1, 1.6, 0.4)
        for x in (10, 132):
            plank(L, x, -132, 7, 133, 'walnut', 0.56, line=0.8)
        d = 'M-4 -122Q36 -140 60 -186H88Q112 -140 152 -122Q74 -108 -4 -122Z'
        L.shape(d, 'red_cloth', 0.3, line=1)
        tiles(L, d, -12, -112, 176, 11, 8.4, 11, 'red_cloth', 'orange')
        k = L.mask(d)
        L.shade('M-4 -122Q36 -140 60 -186H70L50 -112Z', 9, 0.4, clip=k)
        L.glow('M80 -186H88Q112 -140 152 -122L110 -112Z', 9, 0.2, '#ffe9b0', k)
        L.stroke(d, 'walnut', 0.05, 1, 0.85, False)
        turret(L, 74, 184, 11)
        bent(L, 'M4 -118Q40 -96 74 -104T144 -118', 'ink', 0.8)
        for x, y in ((24, -103), (50, -99), (98, -101), (124, -108)):
            L.shape(oval(x, y + 6, 5, 6), 'lampshade', 0.76, form='dome', line=0.6)
            plank(L, x - 2, y - 1.5, 4, 2, 'walnut', 0.5, veins=False, line=0.3)
        shingle(L, 136, 100, 'cup')
        for x in (28, 74, 120):  # stools
            plank(L, x - 9, -25, 18, 4.4, 'oak', 0.6, line=0.7)
            for q in (-7, 4):
                plank(L, x + q, -21, 3, 22, 'walnut', 0.5, veins=False, line=0.5)


@piece('shoreend', 2040, 400, 2240, 664, 14)
def _(L):
    with at(L, 2084, 0):
        tree(L, 66, 0, 'young')
        hedge(L, 10, 78, 4, 26)
    rocks(L, 2104, 2232)


@piece('shorestart', -790, 384, -590, 664, 15)
def _(L):
    with at(L, -770, 0):
        tree(L, 74, 0, 'young', size=(116, 100), lean=8)
        hedge(L, 40, 168, 4, 30, flower='radish')
    rocks(L, -782, -650)


@piece('pump', 706, 470, 776, 592, 31)
def _(L):
    """good water; once a day it wakes you up"""
    with at(L, 740, 0):
        L.shape('M-26 1V-17Q-26 -20 -23 -20H23Q26 -20 26 -17V1Z', 'honey', 0.5, form='column', line=0.8, texture=0.06)
        for x in (-12, 4, 15):
            L.stroke(f'M{x} -16V-1', 'honey', 0.1, 0.5, 0.6)
        plank(L, -29, -24, 58, 6, 'honey', 0.68, veins=False, form='roll', line=0.8)
        L.shape('M-22 -23H22L20 -20H-20Z', 'sea', 0.6, line=0.5)
        plank(L, -7, -70, 13, 48, 'teal', 0.5, veins=False, form='column', line=0.8)
        for y in (-34, -62):
            plank(L, -9, y, 17, 4, 'teal', 0.62, veins=False, line=0.6)
        L.shape('M-10 -69Q-9 -84 0 -84T9 -69Z', 'teal', 0.58, form='dome', line=0.8)
        L.shape(oval(-0.4, -87, 3.4, 3.8), 'brass', 0.64, form='dome', line=0.6)
        L.shape('M-6 -57H-15Q-20 -57 -20 -51V-46H-14V-50Q-14 -51.500 -12 -51.500H-6Z', 'brass', 0.58, form='roll', line=0.75)
        moss(L, -26, 0.6, 52, 1.4)


@piece('pumparm', 730, 480, 790, 552, 31)
def _(L):
    """its handle; the game turns it about (746, -64)"""
    with at(L, 740, 0):
        bent(L, 'M4 -64Q20 -68 26 -56Q30 -46 28 -36', 'iron', 3.4)
        L.shape(oval(28, -34, 3.4, 4), 'oak', 0.6, form='dome', line=0.6)
        L.shape(oval(5, -64, 3, 3), 'brass', 0.6, form='dome', line=0.5)


@piece('seat', 806, 520, 896, 594, 32)
def _(L):
    """the bench under the plane tree"""
    with at(L, 850, 2):
        for x in (-33, 27):
            L.shape(f'M{x} 1L{x + 2} -40H{x + 5}L{x + 7} 1H{x + 3.600}L{x + 2.600} -16L{x + 2} 1Z', 'iron', 0.5, line=0.7)
        for i, y in enumerate((-44, -36, -28)):
            plank(L, -40, y, 80, 6.4, 'oak', 0.5 + 0.05 * i, line=0.75)
        plank(L, -42, -19, 84, 5, 'oak', 0.7, line=0.75)
        plank(L, -41, -14.500, 82, 4, 'oak', 0.5, line=0.7)


@piece('board', 600, 446, 704, 592, 33)
def _(L):
    """the notice board of the harbour, under a little roof of tiles"""
    with at(L, 652, 0):
        for x in (-36, 29):
            plank(L, x, -100, 7, 101, 'walnut', 0.5, line=0.75)
        L.shade(rect(-34, -92, 64, 60), 3, 0.4)
        L.shape(rect(-31, -92, 62, 54), 'oak_light', 0.5, reach=22, line=0.8, texture=0.09)
        for y in (-94, -40):
            plank(L, -34, y, 68, 5, 'walnut', 0.6, line=0.7)
        for x in (-34, 29):
            plank(L, x, -94, 5, 58, 'walnut', 0.52, line=0.7)
        for x, y in ((-20, -84), (14, -80), (-6, -56), (20, -52)):  # pins without a note
            L.shape(oval(x, y, 1.5, 1.5), 'red_cloth' if x > 0 else 'brass', 0.6, form='dome', line=0.4)
        L.shape('M-9 -86L10 -84.500L9 -66Q5 -64.500 2 -66L-10 -67Z', 'paper', 0.7, line=0.4)
        for i in range(3):
            L.stroke(f'M-5.500 {-80.500 + i * 4}L{5 - 2 * i} {-79.500 + i * 4}', 'ink', 0.4, 0.6, 0.6)
        L.shape(oval(0.6, -84, 1.7, 1.7), 'red_cloth', 0.64, form='dome', line=0.4)
        d = 'M-48 -94L-38 -116H38L48 -94Z'
        L.shape(d, 'red_cloth', 0.3, line=0.9)
        tiles(L, d, -54, -91, 108, 4, 8, 11, 'red_cloth', 'orange')
        L.stroke(d, 'walnut', 0.05, 0.9, 0.85, False)
        plank(L, -41, -120, 82, 6, 'red_cloth', 0.6, veins=False, form='roll', line=0.8)
        pot(L, -20, 0, 16, 15), shrub(L, -20, -13, 27, 20, 'yellow', 16, 7)


for n_, q_ in HARBOR.items():
    x_, w_, h_ = q_['x'], q_['w'], sum(q_['floors']) + q_['roof'][1]

    def one(L, q=q_):
        with at(L, q['x'], 0):
            building(L, q)

    piece(n_, x_ - 34, GROUND - h_ - (74 if any(a[0] in ('turret', 'lamproom') for a in q_.get('add', ())) else 26), x_ + w_ + 34, 592, seed=sum(map(ord, n_)))(one)


@piece('oldtree', -470, 0, 420, 596, 21)
def _(L):
    """the great tree at the corner of the quay; its lowest branches hang into the picture"""
    x, y = -48, 8
    # every limb: where it bends, where it ends, how thick; then twigs from its end into the leaves
    limbs = [((-120, -470), (-280, -528), 40), ((-88, -432), (-196, -450), 26), ((-26, -480), (-80, -570), 32), ((40, -480), (120, -566), 34), ((66, -428), (212, -470), 26), ((110, -478), (300, -536), 40)]
    puffs_ = [(-392, -556, 62, 36), (-330, -524, 62, 36), (-262, -548, 74, 44), (-214, -448, 54, 32), (-170, -520, 70, 40), (-96, -556, 74, 46), (-10, -566, 80, 42), (70, -548, 74, 44), (150, -556, 74, 46), (220, -472, 60, 34), (244, -532, 70, 42), (318, -536, 66, 38), (366, -560, 48, 30)]  # fmt: skip
    for a, b, rx, ry in puffs_[1::2]:
        cushion(L, a, b - 8, rx, ry, GREEN, ('grape', 13), -0.12, 0.7)
    roots = f'M{x - 74} {y + 2}Q{x - 40} {y - 14} {x - 33} {y - 92}Q{x - 30} {y - 210} {x - 26} -392H{x + 34}Q{x + 28} {y - 210} {x + 33} {y - 92}Q{x + 42} {y - 14} {x + 80} {y + 2}Q{x + 46} {y - 3} {x + 30} {y + 4}Q{x + 6} {y - 4} {x - 14} {y + 5}Q{x - 36} {y - 3} {x - 74} {y + 2}Z'
    wood = grown(L, [roots, *(limb_shape((x + 4 + (tip[0] - x) * 0.04, -330), bend, tip, k * 1.3, k * 0.42) for bend, tip, k in limbs)])
    for i in range(330):  # plates of bark
        q, u = R(L, -0.92, 0.92), R(L, 0.01, 1)
        X, Y, z = x + q * 32 * (1 - 0.14 * u) * (1.5 if u < 0.06 else 1), y - 392 * u, R(L, 8, 20)
        L.shape(f'M{X - 2} {Y}Q{X - 3} {Y - z / 2} {X - 1} {Y - z}L{X + 1.8} {Y - z + 1}Q{X + 2.6} {Y - z / 2} {X + 1.6} {Y + 1}Z', 'walnut', 0.42 + 0.26 * q + R(L, -0.1, 0.1), line=0.3, clip=wood, a=0.8)
    L.shade(rect(x - 34, -400, 22, 420), 9, 0.36, clip=wood)
    L.glow(rect(x + 14, -390, 12, 380), 7, 0.16, '#ffd9a0', wood)
    for i in range(26):
        L.shape(oval(x - R(L, 14, 40), y - R(L, 0, 80), R(L, 2, 4.5), R(L, 1, 2)), 'leaf_green', R(L, 0.35, 0.6), line=0, a=0.7, clip=wood)
    for bend, tip, thick in sorted(limbs, key=lambda q: abs(q[1][0])):
        root = (x + 4 + (tip[0] - x) * 0.05, -352)
        for t in range(2, 15):  # bark
            px_, py_, a_ = curve(root, bend, tip, t / 17)
            for q in (-0.3, 0.05, 0.3):
                w_ = thick * (1 - 0.6 * t / 17)
                b_ = math.radians(a_)
                X, Y = px_ + math.cos(b_) * q * w_ + R(L, -2, 2), py_ + math.sin(b_) * q * w_ + R(L, -2, 2)
                L.shape(f'M{X - 1.6} {Y + 6}Q{X - 2.4} {Y} {X - 0.8} {Y - 7}L{X + 1.6} {Y - 6}Q{X + 2.2} {Y} {X + 1.2} {Y + 7}Z', 'walnut', 0.44 + 0.3 * q + R(L, -0.1, 0.1), line=0.3, a=0.75, turn=(a_, X, Y), clip=wood)  # fmt: skip
    for a, b, rx, ry in puffs_[::2] + [puffs_[3], puffs_[9]]:
        cushion(L, a, b, rx, ry, GREEN, ('grape', 13), 0.02, 0.9)


ORDER = ['hill', 'quay', 'shorestart', 'shoreend', 'garden', 'lane', 'square', 'h_netloft', 'h_tall', 'h_marisol', 'h_post', 'h_mira', 'blossom', 'h_guild', 'h_tower', 'teahouse', 'h_fisher', 'planetree', 'board', 'seat', 'pump', 'pumparm', 'oldtree']  # fmt: skip


SHARP = {'hill': 1.33, 'oldtree': 1.5}  # pixels a unit; the rest has 2. No picture may be wider than 4096
APART = ('pumparm',)  # drawn by js/town.js, because it moves


def for_game():
    """what js/town-art.js says about Lantern Harbor: the picture, its corner, its size in the world, how often it repeats"""
    L = []
    for n in ORDER:
        x0, y0, x1, y1 = TOWN[n][0]
        if n not in APART:
            L.append(['town_' + n, QUAY[0] if n == 'quay' else x0, y0, x1 - x0, y1 - y0, *([QUAY[1]] if n == 'quay' else [])])
    lamps, windows = lights()
    return dict(ends=[TOWN[ORDER[2]][0][0], TOWN['shoreend'][0][2]], order=L, arm=TOWN['pumparm'][0], doors=doors(), lamps=lamps, windows=windows)


# ---------- doors that open ----------
def doors():
    """[house, x of the left edge, width, height, height of the step, arch?] in the order of img/town_doors.webp. Every door has its hinge at the left; a gate has two leaves"""
    L = []
    for n, q in (HARBOR | ELSEWHERE).items():
        L += [[n[2:], q['x'] + o[1], o[2], o[5] if len(o) > 5 else 104, 3, 0] for o in q['open'] if o[0] == 'door']
        L += [[n[2:], q['x'] + a[1] - 31, 62, 106, 2, 74] for a in q.get('add', ()) if a[0] == 'gate']
    return L


def paint_door(n, k=2):
    """two pictures side by side, k pixels a unit: the leaf by itself, and what hangs or grows before it (an awning, a vine, a pot), which stays when it opens"""
    q = (HARBOR | ELSEWHERE)['h_' + n]
    _, x, w, h, step, arch = next(d for d in doors() if d[0] == n)
    x0, y0, x1, y1 = TOWN['h_' + n][0]
    box = (x0, y0 - GROUND, x1, y1 - GROUND)
    L = Board(*box, sum(map(ord, 'h_' + n)))
    with at(L, q['x'], 0):
        building(L, {**q, 'add': [a for a in q.get('add', ()) if a[0] == 'gate']} if arch else {**q, 'add': []})
        dice = L.r.bit_generator.state
        F = Board(*box, 1)
        F.r.bit_generator.state = dice
        with at(F, q['x'], 0):
            for a in q.get('add', ()):
                if a[0] != 'gate':
                    PARTS[a[0]](F, *a[1:])
    leaf, over = L.done(), F.done()
    W, H = (x1 - x0) * k, (y1 - y0) * k
    cut = lambda z: np.array(Image.fromarray(z).resize((round(W), round(H)), Image.LANCZOS))[round((GROUND - h - y0) * k) : round((GROUND - step - y0) * k), round((x - x0) * k) : round((x + w - x0) * k)]
    return cut(leaf), cut(over)


def lights():
    """(lamps, windows) in the world, for the night: js/town-art.js"""
    P, W = [], []
    for q in HARBOR.values():
        x = q['x']
        for a in q.get('add', ()):
            if a[0] == 'lamp_':
                P.append([x + a[1], GROUND - a[2]])
            if a[0] == 'turret':
                P.append([x + a[1], GROUND - a[2] - 18])
            if a[0] == 'lamproom':
                P.append([x + a[1] / 2, GROUND - a[2] - a[3] * 0.45])
        for o in q['open']:
            if o[0] in ('win', 'arch', 'shop'):
                W.append([x + o[1], GROUND - o[2] - o[4], o[3], o[4]])
    P += [[352, GROUND - 120], [1686, GROUND - 202], [1636, GROUND - 97], [1662, GROUND - 93], [1710, GROUND - 95], [1736, GROUND - 102]]
    return P, W


def paint_one(n):
    return n, TOWN[n][1]()


def whole(out, names, x0=-780, x1=2220, k=1.0):
    """the town as it stands, k pixels a unit"""
    from concurrent.futures import ProcessPoolExecutor

    with ProcessPoolExecutor(4) as E:
        P = dict(E.map(paint_one, names))
    o = Image.new('RGB', (int((x1 - x0) * k), int(690 * k)), (120, 190, 226))
    for n in [n for n in ORDER if n in P]:
        a, b, c, d = TOWN[n][0]
        z = P[n]
        im = Image.fromarray(z).resize((round((c - a) * k), round((d - b) * k)), Image.LANCZOS)
        xs = [QUAY[0] + q * PAVE for q in range(QUAY[1])] if n == 'quay' else [a]
        for x in xs:
            o.paste(im, (int((x - x0) * k), int(b * k)), im)
    o.save(out)


if __name__ == '__main__':
    whole(sys.argv[1], sys.argv[2:] or list(TOWN))
