"""THE INSIDES OF THE TOWN: rooms one goes into for trade. A room is a row like those in rooms.py, then what stands along its wall, then its counter,
which is a picture of its own: whoever sells stands between the two. js/indoors.js knows the same places. python3 indoors.py out.png name"""

import sys

from PIL import Image

from catalogue import MARGIN, PIXELS, THINGS
from furniture import crate, cupboard
from inside import bare
from nature import at
from rooms import *

GROUND = 189  # where the feet of the furniture along the wall stand

ROOMS = {
    'marisol': dict(kind='paper', wall='cream', stripe=('orange', 0.16), motif='sprig', colors=('green', 'red_cloth'), size=0.9, gap=(26, 32), strength=0.42, panel='green', floor='floorboards', width=520, door=(58, 'green', 'arch'), seed=21),
    'netloft': dict(kind='boards', wall='oak', light=0.55, panel='slate', floor='oak', width=520, door=(462, 'walnut', 'round'), seed=22),
}


def paste(z, n, x, foot=GROUND, k=1.0, flip=False):
    """a thing from the catalogue, its left edge at x and its foot at foot"""
    w, h, f = THINGS[n]
    p = Image.fromarray(f())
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


def shed(L):
    # the window towards the water
    casement(L, 38, 52, 92, 54, (2, 1), 'oak', 5, 5)
    # nets and floats between the beams
    L.stroke('M130 9L138 24Q190 58 246 24L254 9', 'rope', 0.4, 1.3, 1, False)
    for i in range(9):
        t = (i + 1) / 10
        x = 138 + 108 * t
        y = 24 + 34 * 2 * t * (1 - t) * 1.0
        L.stroke(f'M{x} {y}Q{x + 7} {y + 16} {x + 15} {y + 7}M{x} {y}Q{x - 7} {y + 16} {x - 15} {y + 7}', 'rope', 0.55, 0.55, 0.85, False)
    for x, m in ((160, 'red_cloth'), (192, 'yellow'), (222, 'teal')):
        t = (x - 138) / 108
        y = 24 + 68 * t * (1 - t)
        L.shape(oval(x, y + 3, 4, 4.6), m, 0.55, form='dome', line=0.4)
    # long boards leaning in the corner
    for i, (x, h, m) in enumerate(((12, 128, 'oak'), (18, 140, 'oak_light'), (25, 118, 'walnut'), (31, 133, 'oak'))):
        plank(L, x, GROUND - h, 6.4, h, m, 0.5, turn=(3 + i * 0.5, x, GROUND))
    # plans pinned to the wall
    L.shape(rect(394, 62, 32, 42), 'paper', 0.6, line=0.35, turn=(-2, 410, 80))
    L.stroke('M399 90Q410 98 422 89M401 90V84H419V89M410 84V69L419 82', 'blue', 0.3, 0.8, 0.9, False)
    L.shape(oval(410, 65, 1.4, 1.4), 'red_cloth', 0.6, form='dome', line=0.25)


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


# the picture of the room, and of the counter: (what, width, height with what stands on it)
COUNTER = {'marisol': (shop_counter, 136, 76), 'netloft': (shed_counter, 128, 68)}
ALONG = {  # what stands along the wall: thing, left edge, foot
    'marisol': [('basket', 92, 191), ('hanglamp', 268, 50)],
    'netloft': [('toolboard', 276, 112), ('barrel', 392, 190), ('ring', 154, 128), ('hanglamp', 318, 50)],
}


def room(n):
    q = ROOMS[n]
    L = bare(q)
    if n == 'marisol':
        shop(L)
        seeds(L, 400, 66, 104, 124)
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
    p = Image.fromarray(front(n))
    a = Image.new('RGBA', z.size)
    x = {'marisol': 212, 'netloft': 268}[n]
    a.paste(p, (round((x - MARGIN) * PIXELS), round((197 - COUNTER[n][2] - MARGIN) * PIXELS)))
    z.alpha_composite(a)
    z.save(sys.argv[1])
