"""ROOMS: walls and floors as rows of numbers. To restyle a room, change its row and paint it again. inside.py puts them together.
kind     'paper': wallpaper;  'boards': wooden wall (light: how light);  'pieces': a surface from masonry.py;  'glass': the greenhouse
wall     material of the wall;  stripe: (material, strength) or None
layout   how the pattern lies: scatter, stripe, vine, net, band, mural (papers.py). Rooms differ by their layout first, by their motif second
motif    a pattern from MOTIFS, or None;  colors: main and accent material;  size: 1 is about 10 units
gap      distance between motifs: across, down;  strength: how clearly the pattern shows (walls stay quiet, people stand out)
panel    material of the lower wall, or None;  below: 'boards', 'frames', or a surface;  floor: material of the floor boards, or a surface (laid: its materials)
door     x of its middle, material, and glass: 'arch' or 'round'. x and width are ROOM in js/decor.js and must match it"""

from papers import *


def sprig(L, x, y, k, a, c, d):
    L.stroke(f'M{x} {y + 5 * k}Q{x + k} {y} {x + 0.5 * k} {y - 5 * k}', c, 0.4, 0.5 * k, a)
    for s, q in ((-1, 2), (1, 0), (-1, -2)):
        L.stroke(
            f'M{x + 0.6 * k} {y + q * k}Q{x + s * 2 * k} {y + (q - 3) * k} {x + s * 3.4 * k} {y + (q - 2.4) * k}', c, 0.5, k, a
        )
    L.stroke(f'M{x - 0.7 * k} {y - 5.6 * k}L{x + 1.7 * k} {y - 5 * k}', d, 0.62, 1.7 * k, a * 1.2)


def star(L, x, y, k, a, c, d):
    P = [
        (x + math.sin(i * 0.6283) * k * (4.4 if i % 2 == 0 else 1.7), y - math.cos(i * 0.6283) * k * (4.4 if i % 2 == 0 else 1.7))
        for i in range(10)
    ]
    L.shape([np.float32(P)], c, 0.6, line=0, a=a)
    L.shape(oval(x + 7 * k, y + 6 * k, 0.8 * k, 0.8 * k), d, 0.6, line=0, a=a)


def anchor(L, x, y, k, a, c, d):
    for q in (
        f'M{x} {y - 3.6 * k}V{y + 4.6 * k}',
        f'M{x - 2.4 * k} {y - 1.8 * k}H{x + 2.4 * k}',
        f'M{x - 4 * k} {y + 1.4 * k}Q{x - 3.6 * k} {y + 4.8 * k} {x} {y + 5 * k}Q{x + 3.6 * k} {y + 4.8 * k} {x + 4 * k} {y + 1.4 * k}',
    ):
        L.stroke(q, c, 0.4, 0.9 * k, a, False)
    L.stroke(
        f'M{x} {y - 6 * k}Q{x + 1.6 * k} {y - 5 * k} {x} {y - 3.8 * k}Q{x - 1.6 * k} {y - 5 * k} {x} {y - 6 * k}',
        d,
        0.5,
        0.7 * k,
        a,
        False,
    )


def branch(L, x, y, k, a, c, d):
    L.stroke(f'M{x - 1.5 * k} {y + 8 * k}Q{x + 2.5 * k} {y} {x - k} {y - 8 * k}', c, 0.35, 0.5 * k, a)
    for i in range(6):
        t = i / 5
        s = 1 if i % 2 else -1
        px, py = x + k * (1.2 - 7 * (t - 0.5) ** 2), y + k * (7 - 13.5 * t)
        L.shape(
            [q + np.float32((px, py)) for q in path(LEAVES['round'](4.6 * k, 1.5 * k, 0))],
            c,
            0.45 + 0.3 * t,
            turn=(s * 52, px, py),
            line=0,
            a=a,
        )
    L.shape(oval(x - k, y - 9 * k, 1.1 * k, 1.1 * k), d, 0.6, line=0, a=a)


def diamond(L, x, y, k, a, c, d):
    L.shape(f'M{x} {y - 6 * k}L{x + 4 * k} {y}L{x} {y + 6 * k}L{x - 4 * k} {y}Z', c, 0.55, line=0, a=a * 0.8)
    L.shape(f'M{x} {y - 2.4 * k}L{x + 1.6 * k} {y}L{x} {y + 2.4 * k}L{x - 1.6 * k} {y}Z', d, 0.6, line=0, a=a)


def scallop(L, x, y, k, a, c, d):
    for q, m in ((5.4, c), (3.4, d), (1.5, c)):
        L.stroke(
            f'M{x - q * k} {y + 2.6 * k}Q{x - q * k} {y + (2.6 - q * 1.15) * k} {x} {y + (2.6 - q * 1.15) * k}Q{x + q * k} {y + (2.6 - q * 1.15) * k} {x + q * k} {y + 2.6 * k}',
            m,
            0.5,
            0.8 * k,
            a,
            False,
        )


MOTIFS |= dict(sprig=sprig, star=star, anchor=anchor, branch=branch, diamond=diamond, scallop=scallop)

STYLES = {
    'bedroom': dict(
        kind='paper',
        layout='vine',
        wall='plaster',
        stripe=None,
        motif='daisy',
        colors=('green', 'radish'),
        size=0.92,
        gap=(32, 0),
        strength=0.5,
        panel='panelling',
        below='frames',
        floor='floorboards',
        width=440,
        door=(380, 'oak', 'arch'),
        seed=9,
    ),
    'kitchen': dict(
        kind='paper',
        wall='cream',
        stripe=None,
        motif='cherry',
        colors=('leaf_green', 'red_cloth'),
        size=0.86,
        gap=(23, 27),
        strength=0.5,
        panel='teal',
        below='lozenge',
        floor='checker',
        laid=('honey', 'canvas'),
        width=440,
        door=(380, 'oak', 'arch'),
        seed=4,
    ),
    'library': dict(
        kind='paper',
        wall='sage',
        layout='net',
        stripe=None,
        motif='branch',
        colors=('green', 'cream'),
        size=0.9,
        gap=(22, 46),
        strength=0.44,
        panel='walnut',
        below='frames',
        floor='weave',
        laid=('oak', 'oak'),
        width=440,
        door=(60, 'teal', 'round'),
        seed=6,
    ),
    'greenhouse': dict(
        kind='glass', wall=None, panel='panelling', floor='honeycomb', width=440, door=(60, 'green', 'round'), seed=3, laid=('honey', 'rose')
    ),
    'workshop': dict(
        kind='boards',
        wall='oak_light',
        light=0.56,
        panel='walnut',
        floor='oak',
        width=440,
        door=(380, 'red_cloth', 'arch'),
        seed=5,
    ),
    'storeroom': dict(
        kind='pieces', wall='batten', mix=('sage',), panel='walnut', floor='oak', width=300, door=(250, 'oak', 'arch'), seed=7
    ),
}
STYLES['kitchen2'] = STYLES['kitchen'] | dict(width=530, door=(470, 'oak', 'arch'))  # level 2: longer, away from its door (js/oven.js)


def wallpaper(L, W, q):
    quiet = dict(line=0, edge=0, shade=0, steps=0.2, texture=0.02)
    L.shape(rect(-4, -4, W + 8, 160), q['wall'], 0.5, g=0.12, grain=74, reach=9, mottle=0.035, **quiet)
    LAYOUTS[q.get('layout', 'scatter')](L, W, q)
