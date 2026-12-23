"""THE INSIDES OF THE TOWN: rooms one goes into for trade. A room is a row like those in rooms.py, then what stands along its wall, then its counter,
which is a picture of its own: whoever sells stands between the two. js/indoors.js knows the same places. python3 indoors.py out.png name"""

import sys

import cv2

from PIL import Image

from catalogue import MARGIN, PIXELS, THINGS
from furniture import crate, cupboard
from inside import bare
from nature import at
from rooms import *

GROUND = 189  # where the feet of the furniture along the wall stand

def R(L, a, b):
    return float(L.r.uniform(a, b))


ROOMS = {
    'marisol': dict(kind='paper', wall='cream', stripe=('orange', 0.16), motif='sprig', colors=('green', 'red_cloth'), size=0.9, gap=(26, 32), strength=0.42, panel='green', floor='octagon', width=520, door=(58, 'green', 'arch'), seed=21),
    'netloft': dict(kind='boards', wall='pine', light=0.66, panel='slate', floor='oak', width=520, door=(462, 'blue', 'round'), seed=22),
    'hut': dict(kind='paper', wall='honey', stripe=None, motif=None, colors=('cream', 'cream'), panel='walnut', floor='oak', width=520, door=(464, 'cherry', 'round'), seed=23),
}


def paste(z, n, x, foot=GROUND, k=1.0, flip=False, dye=None):
    """a thing from the catalogue, its left edge at x and its foot at foot"""
    w, h, f = THINGS[n]
    p = Image.fromarray(f())
    if dye:  # (hue, how much colour, how light): the same chair in another cloth. Wood and brass keep theirs
        a = np.asarray(p).copy()
        c = cv2.cvtColor(a[..., :3], cv2.COLOR_RGB2HSV).astype(float)
        t = (c[..., 0] > 70) & (c[..., 0] < 115) & (c[..., 1] > 60)
        c[t, 0], c[t, 1], c[t, 2] = dye[0], np.clip(c[t, 1] * dye[1], 0, 255), np.clip(c[t, 2] * dye[2], 0, 255)
        a[..., :3] = cv2.cvtColor(c.astype(np.uint8), cv2.COLOR_HSV2RGB)
        p = Image.fromarray(a)
    if flip:
        p = p.transpose(Image.FLIP_LEFT_RIGHT)
    if k != 1:
        p = p.resize((round(p.width * k), round(p.height * k)), Image.LANCZOS)
    m = MARGIN * k
    X, Y = round((x - m) * PIXELS), round((foot - h * k - m) * PIXELS)
    a = Image.new('RGBA', z.size)
    a.paste(p, (X, Y))
    z.alpha_composite(a)


def fruit(L, x, y, n, m, r=3.4, rows=2, w=None):
    """a heap in a box: the back rows higher"""
    w = w or n * r * 1.8
    for j in range(rows):
        for i in range(n - j % 2):
            L.shape(oval(x + (i + 0.5 + 0.5 * (j % 2)) * w / n, y - (rows - 1 - j) * r * 1.0, r, r * 0.96), m, 0.5 + float(L.r.uniform(-0.05, 0.07)), form='dome', line=0.35)


def ledge(L, x, y, w):
    """a wall shelf with two brackets"""
    for q in (x + 8, x + w - 11):
        L.shape(f'M{q} {y + 3}H{q + 3}V{y + 12}Q{q + 1.5} {y + 9} {q} {y + 6}Z', 'walnut', 0.42, line=0.35)
    L.shade(rect(x + 2, y + 4, w - 4, 6), 3, 0.42)
    plank(L, x, y, w, 4.4, 'oak_light', 0.6, veins=False)


def packets(L, x, y, n, step=9.4):
    """seed packets leaning against the wall, standing on y"""
    for i in range(n):
        m = ('radish', 'potato', 'lettuce', 'yellow', 'plum', 'orange')[i % 6]
        X = x + i * step
        L.shape(rect(X, y - 12, 7.6, 12), 'paper', 0.62, line=0.35, turn=(float(L.r.uniform(-4, 4)), X + 4, y))
        L.shape(oval(X + 3.8, y - 5.4, 2.1, 2.1), m, 0.56, form='dome', line=0.25)
        leaf(L, X + 3.8, y - 7.2, 3.4, 12, 'leaf_green', 0.55)


def bunch(L, x, y, m, n=5, r=2.6):
    """onions or garlic on a string"""
    L.stroke(f'M{x} 9V{y + n * 4}', 'rope', 0.4, 0.9, 1, False)
    for i in range(n):
        for s in (-1, 1):
            L.shape(oval(x + s * 2.3, y + i * 4.6 + (s > 0) * 1.6, r, r), m, 0.55, form='dome', line=0.32)


def shop(L):
    # her wall: two long shelves behind the counter
    for y, jars in ((66, ('plum', 'orange', 'yellow', 'radish', 'leaf_green', 'cream')), (100, ('potato', 'red_cloth', 'glaze', 'orange', 'plum', 'lettuce'))):
        ledge(L, 196, y, 168)
        for i, m in enumerate(jars):
            jar(L, 201 + i * 14.6, y, 12, 19 if i % 2 else 22, m, ('red_cloth', None, 'blue')[i % 3])
        packets(L, 294, y, 7)
    # apples on a slope, oranges, greens: one table under the wall
    plank(L, 112, 158, 74, 5, 'oak_light', 0.6)
    [plank(L, x, 162, 5, 27, 'oak', 0.44, veins=False) for x in (115, 178)]
    L.shade(rect(114, 163, 70, 7), 3, 0.5)
    for i, m in enumerate(('red_cloth', 'orange', 'lettuce')):
        x = 114 + i * 24
        fruit(L, x + 1, 148, 4, m, 3.2, 3, 20)
        for j in range(2):
            plank(L, x, 148.4 + j * 5, 22, 4.8, 'oak', 0.52 + 0.05 * j, veins=False, line=0.35)
    # what hangs from the beam
    for x, m, n in ((172, 'orange', 5), (184, 'cream', 6), (376, 'cream', 5)):
        bunch(L, x, 27, m, n)
    # a slate with today's price
    plank(L, 118, 78, 44, 32, 'walnut', 0.5, veins=False)
    L.shape(rect(121, 81, 38, 26), 'slate', 0.2, line=0.35, texture=0.08)
    L.write('Radish', 140, 91, 8, 'cream', 0.8)
    L.write('fresh!', 140, 101, 7.5, 'yellow', 0.8)


def seeds(L, x, y, w, h, across=5, down=6):
    """a tall chest of small drawers, a painted seed on each"""
    plank(L, x + 3, y + h - 6, w - 6, 6, 'walnut', 0.34, veins=False)
    plank(L, x, y + 4, w, h - 9, 'walnut', 0.42)
    a, b = (w - 6) / across, (h - 18) / down
    for j in range(down):
        for i in range(across):
            X, Y = x + 3 + i * a, y + 9 + j * b
            plank(L, X + 0.6, Y + 0.6, a - 1.2, b - 1.4, 'oak_light', 0.52, veins=False, line=0.35)
            L.shape(rect(X + a / 2 - 4, Y + 2.4, 8, 5.4), 'paper', 0.7, line=0.25)
            L.shape(oval(X + a / 2, Y + 5.2, 1.6, 1.6), ('radish', 'potato', 'lettuce', 'orange', 'plum', 'yellow', 'leaf_green')[(i * 3 + j * 2) % 7], 0.55, form='dome', line=0.2)
            knob(L, X + a / 2, Y + b - 5, 1.2)
    plank(L, x - 2, y, w + 4, 6, 'oak_light', 0.64)


def shop_counter(L, w=136, h=50):
    """the counter from the front: boards, a cloth, a scale, a bowl, the till"""
    y = 26  # the top of the counter; what stands on it is above
    plank(L, 5, y + h - 5, w - 10, 5, 'walnut', 0.34, veins=False)
    n = 9
    for i in range(n):
        plank(L, 3 + i * (w - 6) / n, y + 5, (w - 6) / n, h - 9, 'panelling', 0.52 + 0.05 * (i % 2), line=0.35)
    L.shade(rect(3, y + 5, w - 6, 5), 2, 0.55)
    # a red cloth over the edge, scalloped
    d = f'M16 {y + 3}H{w - 34}V{y + 13}' + ''.join(f'Q{w - 34 - i * 14.333 - 7.166} {y + 21} {w - 34 - (i + 1) * 14.333} {y + 13}' for i in range(6)) + 'Z'
    L.shape(d, 'red_cloth', 0.56, line=0.4)
    L.stroke(f'M17 {y + 11}H{w - 35}', 'cream', 0.8, 0.9, 0.8, False)
    plank(L, 0, y, w, 5.6, 'oak_light', 0.66)
    # scale: a foot, a beam, two pans
    x = 34
    L.shape(f'M{x - 8} {y}H{x + 8}L{x + 5} {y - 3}H{x - 5}Z', 'brass', 0.5, line=0.4)
    L.shape(rect(x - 1.2, y - 22, 2.4, 20), 'brass', 0.55, form='column', grain=90, line=0.4)
    L.stroke(f'M{x - 13} {y - 18}Q{x} {y - 23} {x + 13} {y - 20}', 'brass', 0.25, 2.2, 1, False)
    L.stroke(f'M{x - 13} {y - 18}Q{x} {y - 23} {x + 13} {y - 20}', 'brass', 0.75, 1.2, 1, False)
    for s, q in ((-13, -18), (13, -20)):
        L.stroke(f'M{x + s} {y + q}L{x + s - 6} {y + q + 9}M{x + s} {y + q}L{x + s + 6} {y + q + 9}', 'iron', 0.3, 0.5, 0.9, False)
        L.shape(f'M{x + s - 7} {y + q + 9}H{x + s + 7}Q{x + s + 5} {y + q + 13} {x + s} {y + q + 13}T{x + s - 7} {y + q + 9}Z', 'brass', 0.6, line=0.4)
    fruit(L, x - 17, y - 10.4, 2, 'orange', 2.7, 1, 8)
    # a till, and a glass of sweets
    plank(L, w - 34, y - 13, 26, 13, 'oak', 0.52)
    plank(L, w - 32, y - 8, 22, 6.4, 'oak_light', 0.6, veins=False, line=0.35)
    knob(L, w - 21, y - 4.6, 1.3)
    L.shape(rect(w - 29, y - 19, 16, 6), 'brass', 0.55, line=0.4)
    jar(L, 82, y, 12, 17, 'radish')


def coil(L, x, y, r, m='rope'):
    """rope on a peg, the loops never quite the same"""
    L.shade(oval(x - 2, y + r + 2, r, r), 2.6, 0.34)
    for i in range(6):
        a, b = R(L, -1.6, 1.6), R(L, 0.8, 1.06)
        L.stroke(oval(x + a, y + r * b, r * b * 0.62, r * b), m, 0.3, 3, 1)
        L.stroke(oval(x + a, y + r * b, r * b * 0.62, r * b), m, 0.56 + 0.04 * i, 2.1, 1)
    L.stroke(f'M{x - 5} {y + r * 0.7}Q{x} {y + r * 0.86} {x + 5} {y + r * 0.7}', m, 0.75, 3.4, 1)
    L.shape(oval(x, y, 2, 2), 'brass', 0.6, form='dome', line=0.4)


def drape(L, x, y, w, h, m, side=1):
    """a curtain, tied back"""
    a, b = (x, x + w) if side > 0 else (x + w, x)
    d = f'M{a} {y}H{b}Q{b - side * 1} {y + h * 0.45} {a + side * w * 0.42} {y + h * 0.62}Q{a + side * w * 0.62} {y + h * 0.8} {a + side * w * 0.6} {y + h}H{a - side * 2}Q{a + side * 2} {y + h * 0.5} {a} {y}Z'
    L.shade(shift(d, -1.6, 2), 2, 0.3)
    L.shape(d, m, 0.62, line=0.5, form='column')
    k = L.mask(d)
    for t in (0.25, 0.5, 0.75):
        L.stroke(f'M{a + side * w * t} {y}Q{a + side * w * t} {y + h * 0.4} {a + side * w * 0.36 * t} {y + h * 0.62}', m, 0.36, 1.1, 0.6)
    L.stroke(f'M{a - side} {y + h * 0.61}L{a + side * w * 0.45} {y + h * 0.63}', 'yellow', 0.6, 2, 1)


def light_from(L, x, w, y):
    """what the window throws across the room, and the dust in it"""
    L.glow(f'M{x} {y}H{x + w}L{x + w + 74} 204H{x + 26}Z', 7, 0.2, '#fff0bd')
    L.glow(oval(x + w / 2 + 50, 197, w * 0.62, 7), 5, 0.34, '#fff0bd')
    for i in range(16):
        L.shape(oval(x + R(L, 14, w + 40), R(L, y + 14, 180), 0.6, 0.6), 'cloud', 0.95, line=0, a=0.5)


def shed(L):
    # the window towards the water: no curtain, he wants the light
    casement(L, 42, 50, 88, 56, (2, 1), 'oak', 5, 5)
    light_from(L, 48, 78, 58)
    L.shade(rect(36, 48, 100, 9), 2, 0.4)
    L.shape(rect(33, 38, 106, 13), 'canvas', 0.62, line=0.6, form='roll')  # an old sail, rolled up over it
    for x in (48, 84, 122):
        L.shape(rect(x, 36, 3.6, 17), 'rope', 0.5, line=0.4)
    # a net between the beams, and what he has caught in it over the years: floats, a star, two glass balls
    X, W, n = 216, 122, 12
    sag = lambda t, d: 15 + 4 * d + (24 + 8 * d) * 4 * t * (1 - t) / 2
    for j in range(4):
        for i in range(n):
            a, b = (i + (j % 2) / 2) / n, (i + 1 + (j % 2) / 2) / n
            c = (a + b) / 2
            if b > 1.01:
                continue
            for e in (a, b):
                L.stroke(f'M{X + W * e} {sag(e, j)}Q{X + W * (e + c) / 2} {sag((e + c) / 2, j) + 3} {X + W * c} {sag(c, j + 1) + 2}', 'teal', 0.32, 1, 0.9, False)
    P = ''.join(f'{"L" if i else "M"}{X + W * i / 20:.1f} {sag(i / 20, 0):.1f}' for i in range(21))
    L.stroke(P, 'teal', 0.2, 2.8, 1), L.stroke(P, 'teal', 0.5, 1.7, 1)
    for t, m, r in ((0.2, 'red_cloth', 4.6), (0.42, 'yellow', 5.6), (0.62, 'cream', 4.6), (0.82, 'red_cloth', 5.2)):
        x, y = X + W * t, sag(t, 2)
        L.shade(oval(x - 1, y + 2, r, r), 1.6, 0.3)
        L.shape(oval(x, y, r, r), m, 0.62, form='dome', line=0.5)
        L.glow(oval(x + r * 0.3, y - r * 0.4, r * 0.3, r * 0.26), 0.6, 0.8, '#ffffff')
    # long boards leaning in the corner, no two alike
    for i, (x, h, m) in enumerate(((8, 118, 'oak'), (14, 136, 'pine'), (21, 104, 'walnut'))):
        plank(L, x, GROUND - h, 6.4, h, m, 0.55, turn=(3.4 + i * 1.2, x, GROUND))
    # a shelf over the raft: paint, brushes, a small boat he made for nobody in particular
    L.shape('M148 112Q190 115 238 111L239 116Q190 120 148 117Z', 'oak', 0.62, line=0.6, form='roll')
    for x in (156, 226):
        L.shape(f'M{x} 117H{x + 5}Q{x + 4} 127 {x + 1} 130Q{x} 124 {x} 117Z', 'walnut', 0.4, line=0.45)
    for x, m, h in ((152, 'teal', 11), (164, 'red_cloth', 13), (177, 'yellow', 10)):
        L.shape(f'M{x} {112 - h}H{x + 10}L{x + 9.500} 112.500H{x + 0.5}Z', 'steel', 0.6, form='column', line=0.45)
        L.shape(f'M{x - 0.5} {112 - h}Q{x + 5} {109 - h} {x + 10.500} {112 - h}V{115 - h}Q{x + 8} {120 - h} {x + 7} {115 - h}Q{x + 4} {118 - h} {x + 2} {115 - h}H{x - 0.5}Z', m, 0.6, line=0.4)
    for i, m in enumerate(('red_cloth', 'cream', 'teal')):
        L.stroke(f'M{191 + i * 1.4} 110L{188 + i * 4.4} 94', 'oak_light', 0.6, 1.6, 1)
        L.stroke(f'M{188 + i * 4.4} 94L{187.300 + i * 4.8} 89', m, 0.5, 2.6, 1)
    L.shape('M187 102H197L196 113H188Z', 'cream', 0.7, form='column', line=0.45)
    L.shape('M204 104Q218 109 235 103Q232 112 224 112H211Q206 110 204 104Z', 'cherry', 0.5, form='dome', line=0.5)
    L.stroke('M218 105V78', 'walnut', 0.4, 1.3, 1)
    L.shape('M220 79Q234 90 232 101Q226 99 220 101Z', 'cloud', 0.86, line=0.45)
    L.shape('M216 84Q207 93 207 100Q212 99 216 101Z', 'red_cloth', 0.62, line=0.45)
    # tar, for seams
    d = 'M86 166H110L107.500 190H88.500Z'
    L.shade(oval(97, 190, 14, 2.6), 2, 0.45)
    L.shape(d, 'walnut', 0.34, line=0.7, form='column', grain=90)
    L.stroke('M86.800 173H109.200M88 184H108.200', 'iron', 0.5, 1.8, 1)
    L.shape(oval(98, 166, 12, 3), 'ink', 0.16, line=0.6)
    L.glow(oval(95, 165.500, 5, 1), 0.8, 0.5, '#9fb4d8')
    L.stroke('M86 167Q97 150 110 167', 'iron', 0.4, 1.2, 1, False)
    L.stroke('M104 165L114 143', 'oak_light', 0.6, 2.4, 1)
    # rope by the door, plans pinned to the wall
    coil(L, 388, 66, 17, 'blue')
    L.shape(rect(404, 56, 26, 34), 'paper', 0.72, line=0.35, turn=(-3, 417, 70))
    L.stroke('M408 79Q417 85 427 78M410 79V74H424V79M417 74V62L424 72', 'blue', 0.42, 0.8, 0.9, False)
    L.shape(oval(417, 58, 1.4, 1.4), 'red_cloth', 0.6, form='dome', line=0.25)
    # shavings under the bench: he sweeps on Sundays
    for i in range(46):
        x, y = R(L, 130, 400), R(L, 194, 204)
        L.stroke(f'M{x} {y}q{R(L, 1, 3)} -{R(L, 2, 4)} {R(L, 3, 6)} -1', 'pine', R(L, 0.7, 0.95), R(L, 0.9, 1.5), 0.9, False)


def raft(L):
    """half a raft on two trestles: five logs, two crossbeams, no mast yet"""
    for x in (18, 116):
        L.stroke(f'M{x} 34L{x - 9} 60M{x} 34L{x + 9} 60', 'ink', 0.3, 5, 1, False)
        L.stroke(f'M{x} 34L{x - 9} 60M{x} 34L{x + 9} 60', 'oak', 0.5, 3.8, 1, False)
        plank(L, x - 14, 31, 28, 5, 'oak', 0.55, veins=False)
    for i, (x, w) in enumerate(((8, 118), (2, 126), (6, 104))):
        y = 9 + i * 7.6
        plank(L, x, y, w, 8.4, 'oak', 0.44 + 0.07 * i, form='column')
        L.shape(oval(x + w, y + 4.2, 2.4, 4.2), 'oak_light', 0.66, line=0.4)
        L.stroke(oval(x + w, y + 4.2, 1.2, 2.2), 'oak', 0.3, 0.4, 0.8, False)
    for x in (30, 92):
        plank(L, x, 5, 7, 28, 'walnut', 0.5)
        for q in (10, 18, 26):
            L.stroke(f'M{x - 1} {q}L{x + 8} {q + 2}M{x - 1} {q + 2.6}L{x + 8} {q - 0.6}', 'rope', 0.7, 1.2, 1, False)
    # the sail that will be hers, thrown over one end to see how it looks
    d = 'M44 5Q58 1 84 5Q90 20 86 34Q90 42 82 50Q76 40 70 47Q63 55 57 44Q50 50 45 39Q40 22 44 5Z'
    L.shade(shift(d, -2, 3), 2.4, 0.4)
    L.shape(d, 'cream', 0.72, line=0.6, form='dome')
    k = L.mask(d)
    for a in ('M44 14Q64 9 88 14', 'M42 26Q64 22 89 27'):
        L.stroke(a, 'red_cloth', 0.6, 4, 0.85)
    for a in ('M58 4Q55 24 58 44', 'M74 4Q71 24 72 45'):
        L.stroke(a, 'canvas', 0.4, 1.2, 0.6)


def shed_counter(L, w=128, h=46):
    """the workbench: a vice, shavings, a tin for coins, the cup"""
    y = 22
    for x in (6, w - 14):
        plank(L, x, y + 6, 8, h - 6, 'oak', 0.46)
    plank(L, 8, y + h - 14, w - 16, 5, 'walnut', 0.46)
    for i in range(4):
        plank(L, 22 + i * 3, y + h - 19 - i * 4.4, 62 - i * 5, 4.6, ('oak', 'oak_light')[i % 2], 0.5, veins=False, line=0.35)
    for i in range(3):
        L.shape(rect(92 + i * 5, y + h - 26 + i, 4.4, 12 - i), 'steel', 0.5, form='column', grain=90, line=0.35)
    L.shade(rect(6, y + 7, w - 12, 5), 2.4, 0.55)
    plank(L, 0, y, w, 8, 'oak_light', 0.58)
    # vice
    L.shape(f'M10 {y}V{y - 9}H18V{y - 5}H26V{y - 9}H34V{y}Z', 'iron', 0.5, line=0.4)
    L.stroke(f'M4 {y - 3}H11M4 {y - 7}V{y + 1}', 'steel', 0.6, 1.6, 1, False)
    # shavings
    for i in range(7):
        x = 44 + i * 4.6
        L.stroke(f'M{x} {y - 1}Q{x + 1} {y - 5} {x + 4} {y - 3}T{x + 3} {y - 1}', 'oak_light', 0.85, 1, 1, False)
    # the cup, gone cold, and the tin with a slot
    L.shape(f'M83 {y - 8}H91L90.400 {y}H83.600Z', 'cream', 0.6, form='column', grain=90, line=0.4)
    L.stroke(f'M91 {y - 6.4}Q95 {y - 6} 90.600 {y - 2}', 'cream', 0.4, 1.2, 1, False)
    L.shape(f'M102 {y - 13}H120V{y}H102Z', 'teal', 0.5, form='column', grain=90, line=0.4)
    L.shape(oval(111, y - 13, 9, 2.2), 'teal', 0.72, line=0.4)
    L.stroke(f'M107 {y - 13}H115', 'ink', 0.3, 1, 1, False)
    L.shape(rect(105, y - 9.4, 12, 6), 'paper', 0.7, line=0.25)


def firewood(L, x, foot, w, h, m='birch'):
    """a bundle as he tied them: split and round logs lying as they fell, a rope around, a tag with a name"""
    L.shade(oval(x + w / 2, foot - h * 0.4, w * 0.56, h * 0.6), 4, 0.36)
    P, y = [], foot
    while y > foot - h + 5:
        t = (foot - y) / h
        span = w * (1 - 0.62 * t**1.7)
        X = x + (w - span) / 2 + R(L, 0, 3)
        while X < x + (w + span) / 2 - 6:
            r = R(L, 4.4, 6.6)
            P.append((X + r, y - r * 0.9 + R(L, -0.8, 0.8), r))
            X += r * 1.86
        y -= 9
    for X, Y, r in P:
        bark = ('bark', 'walnut', 'driftwood')[int(R(L, 0, 2.99 if m == 'birch' else 1.99))]
        q = R(L, 0, 6.28)
        L.shape(oval(X, Y, r, r * R(L, 0.9, 1.04)), bark, 0.4, line=0.45)
        L.shape(oval(X + 0.3, Y - 0.2, r * 0.8, r * 0.76), 'pine' if m != 'oak' else 'oak_light', R(L, 0.6, 0.82), line=0, texture=0.05)
        for k in (0.52, 0.26):
            L.stroke(oval(X + 0.3, Y, r * k, r * k * 0.94), 'oak', 0.46, 0.45, 0.55, False)
        L.stroke(f'M{X} {Y}l{math.cos(q) * r * 0.7} {math.sin(q) * r * 0.7}', 'walnut', 0.36, 0.5, 0.55, False)
    for a in (0.3, 0.7):  # the rope, over the heap and tied in front
        c = x + w * a
        L.stroke(f'M{c - 3} {foot - 1}Q{c - 5} {foot - h * 0.5} {c + (4 if a < 0.5 else -4)} {foot - h * 0.86}', 'rope', 0.3, 2.3, 1)
        L.stroke(f'M{c - 3} {foot - 1}Q{c - 5} {foot - h * 0.5} {c + (4 if a < 0.5 else -4)} {foot - h * 0.86}', 'rope', 0.74, 1.5, 1)


def tag(L, x, y, text, m='paper'):
    """a name on a string"""
    L.stroke(f'M{x + 11} {y - 7}L{x + 11} {y}', 'rope', 0.5, 0.8, 1, False)
    w = 12 + len(text) * 2.9
    x += 11 - w / 2
    L.shade(rect(x + 0.6, y + 1.4, w, 10.4), 1.4, 0.4)
    L.shape(f'M{x} {y}H{x + w}V{y + 10.4}H{x}Z', m, 0.72, line=0.4)
    L.write(text, x + w / 2, y + 7, 5.4, 'ink', 0.25)


def hut(L):
    """Wren's hut on Gullrest. One chair, one cup, and wood for a whole town"""
    # an alcove under an arch of grown timber: three shelves that sag a little, nine bundles, a name on each
    X0, X1, C = 196, 380, 288
    d = f'M{X0} {GROUND}V84Q{X0 + 4} 24 {C} 22Q{X1 - 4} 24 {X1} 84V{GROUND}Z'
    L.shade(shift(d, -3, 2), 4, 0.4)
    L.shape(d, 'walnut', 0.36, line=0.8, form='roll', grain=90)
    e = f'M{X0 + 9} {GROUND}V86Q{X0 + 14} 33 {C} 31Q{X1 - 14} 33 {X1 - 9} 86V{GROUND}Z'
    L.shape(e, 'plaster', 0.3, line=0.6)
    k = L.mask(e)
    L.shade(f'M{X0} 22H{X1}V60Q{C} 30 {X0} 70Z', 9, 0.5, clip=k)
    L.shade(rect(X1 - 22, 30, 20, 170), 7, 0.4, clip=k)
    rows = (
        (80, ((222, 44, 30, 'birch', 'Marisol'), (270, 42, 37, 'oak', 'Tobi'), (316, 40, 28, 'birch', 'Salma'))),
        (131, ((208, 50, 33, 'oak', 'Edda'), (264, 46, 30, 'birch', 'Otto'), (317, 50, 35, 'pine', 'Rosa'))),
        (182, ((207, 46, 29, 'pine', 'Ivy'), (260, 52, 35, 'birch', 'Percy'), (320, 46, 30, 'oak', 'Mira'))),
    )
    for y, B in rows:
        L.shape(f'M{X0 + 8} {y - 1}Q{C} {y + 3} {X1 - 8} {y - 1}V{y + 4}Q{C} {y + 8.500} {X0 + 8} {y + 4}Z', 'oak', 0.58, line=0.6, form='roll', clip=k)
        for x, w, h, m, n in B:
            firewood(L, x, y + 1.4, w, h, m)
        for x, w, h, m, n in B:
            tag(L, x + w / 2 - 11, y + 4.500, n)
    # the window to the sea, its curtains, a jar of heather on the sill
    casement(L, 132, 46, 44, 52, (1, 1), 'oak', 4, 4)
    light_from(L, 136, 38, 54)
    drape(L, 121, 38, 19, 68, 'sage', 1), drape(L, 168, 38, 19, 68, 'sage', -1)
    L.stroke('M117 38H191', 'walnut', 0.4, 2.8, 1)
    # what he worked with: the block, the saw on its nail
    L.shape('M386 40L426 32L428 41Q424 46 418 42L388 46Z', 'steel', 0.62, line=0.6)
    L.stroke('M388 46.500' + ''.join(f'L{390 + i * 3} {45 - i * 0.4 + (i % 2) * 2}' for i in range(10)), 'ink', 0.3, 0.7, 0.8, False)
    L.shape('M424 30Q438 28 437 40Q436 48 425 44Q431 38 424 30Z', 'cherry', 0.5, line=0.6)
    # the fire is the lamp of this room: it colours everything near it
    L.glow(oval(74, 160, 120, 70), 26, 0.3, '#ffb45e')
    L.glow(oval(70, 198, 90, 9), 7, 0.42, '#ffb860')
    # the coast, drawn by hand, small lamps along it, one far out at sea with nothing under it
    L.shape('M18 42Q62 38 106 41Q104 60 107 80Q62 84 19 81Q21 60 18 42Z', 'paper', 0.7, line=0.45, texture=0.06)
    L.stroke('M24 70Q36 62 46 67T66 63T84 68T101 60', 'walnut', 0.46, 1, 0.9, False)
    L.shade('M24 70Q36 62 46 67T66 63T84 68T101 60V78H24Z', 2, 0.14, '#4d8a5a')
    for x, y in ((33, 64), (49, 65), (66, 62), (90, 64)):
        L.glow(oval(x, y, 4, 4), 1.6, 0.5, '#ffd25e')
        L.shape(oval(x, y, 1.6, 1.6), 'yellow', 0.72, line=0.3)
    L.glow(oval(76, 50, 6, 6), 2, 0.6, '#ffd25e')
    L.shape(oval(76, 50, 2.1, 2.1), 'yellow', 0.8, line=0.3)
    L.write('?', 85, 54, 9, 'red_cloth', 0.45)
    for x in (22, 102):
        L.shape(oval(x, 45, 1.2, 1.2), 'red_cloth', 0.6, form='dome', line=0.25)
    # his coat, his hat, his boots
    L.shape('M386 62Q408 59 432 62V67Q408 64 386 67Z', 'oak', 0.6, line=0.5, form='roll')
    for x in (394, 422):
        L.shape(oval(x, 68, 1.8, 2.4), 'brass', 0.6, form='dome', line=0.35)
    d = 'M394 69Q386 72 384 82Q380 104 382 117Q385 119 388 117L387 128Q396 132 406 128L405 116Q408 118 410 115Q410 96 404 80Q402 72 394 69Z'
    L.shade(shift(d, -2, 3), 3, 0.4)
    L.shape(d, 'blue', 0.44, line=0.6, form='column')
    k = L.mask(d)
    L.stroke('M388 117Q386 100 389 86M405 116Q406 100 402 86M396 84V129', 'blue', 0.2, 0.9, 0.7)
    L.shape('M394 69Q388 74 387 83Q392 85 396 90Q400 85 404 82Q401 73 394 69Z', 'blue', 0.6, line=0.45)
    L.shape(oval(395.500, 78, 3.4, 3), 'ink', 0.3, line=0.3)
    for y in (96, 106, 116):
        L.shape(oval(398.500, y, 1.2, 1.2), 'brass', 0.66, line=0.25)
    L.shape('M410 73Q411 60 422 60Q433 60 434 73Q422 78 410 73Z', 'canvas', 0.66, line=0.5, form='dome')
    L.shape('M412.500 68.500Q422 71 431.500 68.500V72.500Q422 75 412.500 72.500Z', 'red_cloth', 0.55, line=0.35)
    for x in (384, 398):
        d = f'M{x} 168H{x + 9}Q{x + 9} 180 {x + 11} 183Q{x + 17} 184 {x + 17} 190H{x}Z'
        L.shade(oval(x + 8, 190, 10, 2), 2, 0.4)
        L.shape(d, 'yellow', 0.52, line=0.6, form='column')
        L.stroke(f'M{x} 171H{x + 9}', 'yellow', 0.8, 1.6, 0.9)
        L.stroke(f'M{x} 189.500H{x + 17}', 'walnut', 0.4, 2, 1)


# the picture of the room, and of the counter: (what, width, height with what stands on it)
COUNTER = {'marisol': (shop_counter, 136, 76), 'netloft': (shed_counter, 128, 68)}
ALONG = {  # what stands along the wall: thing, left edge, foot
    'marisol': [('basket', 92, 191), ('hanglamp', 268, 50)],
    'netloft': [('toolboard', 276, 112), ('barrel', 400, 190), ('ring', 154, 98, 0.62), ('hanglamp', 318, 50)],
    'hut': [('stove', 22, 190), ('herbs', 24, 36), ('armchair', 118, 191, 1, False, (9, 0.72, 0.82)), ('rug_driftwood', 92, 205)],
}


def room(n):
    q = ROOMS[n]
    L = bare(q)
    if n == 'marisol':
        shop(L)
        seeds(L, 400, 66, 104, 124)
    elif n == 'hut':
        hut(L)
    else:
        shed(L)
    z = Image.fromarray(L.finish(False))
    for t in ALONG[n]:
        paste(z, *t)
    if n == 'netloft':
        R = Painting(132, 62, seed=6)
        raft(R)
        p = Image.fromarray(R.finish(True, (66, 61, 62, 2.6)))
        a = Image.new('RGBA', z.size)
        a.paste(p, (round((126 - MARGIN) * PIXELS), round((GROUND + 2 - 62 - MARGIN) * PIXELS)))
        z.alpha_composite(a)
    return np.array(z)


def front(n):
    f, w, h = COUNTER[n]
    L = Painting(w, h, seed=9)
    f(L)
    return L.finish(False, (w / 2, h - 0.6, w * 0.48, 2.4))


if __name__ == '__main__':
    n = sys.argv[2]
    z = Image.fromarray(room(n))
    if n in COUNTER:
        p = Image.fromarray(front(n))
        a = Image.new('RGBA', z.size)
        x = {'marisol': 212, 'netloft': 268}[n]
        a.paste(p, (round((x - MARGIN) * PIXELS), round((197 - COUNTER[n][2] - MARGIN) * PIXELS)))
        z.alpha_composite(a)
    z.save(sys.argv[1])
