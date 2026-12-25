"""THE PICTURES OF THE TOY (lab/flow.html), painted with the kit of the game (art/kit), so that they stand beside the boat as equals.
python3 lab/flow_art.py            paints everything: lab/flow_art.webp, and lab/flow-art.js, which says where each piece lies on it
python3 lab/flow_art.py wheel goat paints only these, on one sheet: /tmp/flow_art.png
Every piece is measured from where it stands or turns: (0, 0). What the game has already (plants, crate, raft, coop, hen) is taken from img/."""

import os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'art', 'kit'))

from raft import *
from nature import grown_tree, wildflowers
from items import plump

ART = {}


def pic(n, x0, y0, x1, y1, seed=1, colour=1.2):
    def g(f):
        def paint():
            L = Board(x0, y0, x1, y1, seed)
            f(L)
            return L.done(colour)

        ART[n] = ((x0, y0, x1, y1), paint)
        return f

    return g


ring = lambda r, q: oval(0, 0, r, r) + oval(0, 0, q, q)
ring_ = lambda x, y, r, h: oval(x, y, r, h) + oval(x, y, r * 0.42, h * 0.5)
nail = lambda L, x, y, r=1.1: L.shape(oval(x, y, r, r), 'iron', 0.6, form='dome', line=0.25)


# ---------- beds: three places in a row; the page cuts a left end, a middle, and a right end ----------
@pic('bed', 0, -20, 138, 1, 11)
def _(L):
    L.shape(rect(3, -17, 132, 8), 'soil', 0.3, line=0.4, grain=0, reach=5)
    for i, y in enumerate((-12.6, -6.4)):
        for x, w in ((2, 60), (62, 74)) if i else ((2, 84), (86, 50)):
            plank(L, x, y, w, 6.6, 'pine' if i else 'oak', 0.52, line=0.7)
    for x in (0, 42.5, 88.5, 131):
        plank(L, x, -15.5, 7, 16, 'oak', 0.58, veins=False, line=0.75)
        nail(L, x + 3.5, -10)
        nail(L, x + 3.5, -3.6)
    plank(L, 0.4, -16.4, 137, 4, 'oak_light', 0.64, line=0.75)
    L.shade(rect(3, -12.4, 132, 2.4), 1, 0.4)


for n, m, v in (('dry', 'potato', 0.42), ('wet', 'soil', 0.1)):

    @pic('soil_' + n, 0, -20, 46, -12, 12)
    def _(L, m=m, v=v):
        L.shape('M3 -14Q4 -18 12 -18.4Q23 -19.400 34 -18.4Q42 -18 43 -14Z', m, v, line=0.45, grain=0, reach=5, texture=0.12, mottle=0.12)
        for _ in range(34):
            L.shape(oval(R(L, 6, 40), R(L, -17.6, -15), R(L, 0.7, 1.7), 0.7), m, min(0.95, v + R(L, -0.1, 0.3)), line=0)


# ---------- the gutter: half a log, hollowed; the page lays the water between its back and its front ----------
@pic('gut_back', 0, -7, 138, 6, 13)
def _(L):
    plank(L, 1, -5, 136, 9, 'walnut', 0.24, line=0.7)
    L.shape(rect(1, -5.4, 136, 2.4), 'oak_light', 0.62, line=0.5)


@pic('gut_front', 0, -3, 138, 14, 14)
def _(L):
    d = 'M0.600 0H137.400V5Q137 10.600 131 10.600H7Q1 10.600 0.600 5Z'
    L.shape(d, 'oak', 0.52, form='roll', line=0.85, grain=0, reach=30, texture=0.07)
    grain(L, 1, 1, 136, 9, 'oak')
    plank(L, 0.4, -0.8, 137.2, 3, 'oak_light', 0.68, line=0.6)
    for x in (4, 46, 92, 134):
        for i in (-2.6, 0, 2.6):
            rope(L, f'M{x + i} -1.200Q{x + i - 1.6} 5 {x + i} 11.400', 2.2)


@pic('gut_post', -5, 0, 5, 70, 15)
def _(L):
    plank(L, -2.2, 0, 4.6, 70, 'walnut', 0.52, line=0.6)


# ---------- the upper floor: four places wide, y = 0 is what one stands on; it rests on the raft 100 lower ----------
@pic('boards', -6, -24, 190, 101, 16)
def _(L):
    for a, b in ((8, 92), (92, 176)):
        for y in (-18, -10):
            rope(L, f'M{a} {y}Q{(a + b) / 2} {y + 7} {b} {y}', 1.8)
    for x in (8, 92, 176):
        plank(L, x - 2.4, -21, 5, 22, 'oak', 0.52, line=0.65)
        L.shape(oval(x, -21.4, 3.4, 2.2), 'oak_light', 0.66, form='dome', line=0.5)
    for x in (4, 173):
        plank(L, x, 6, 7.4, 94, 'oak', 0.5, line=0.75)
    for x, s in ((11, 1), (173, -1)):
        L.shape(f'M{x} 38L{x + s * 27} 8H{x + s * 33}L{x} 45Z', 'walnut', 0.52, line=0.7, grain=50)
    plank(L, 0, 5, 184, 5.4, 'walnut', 0.48, form='roll', line=0.7)
    q = 0
    for i, w in enumerate((52, 38, 50, 44)):
        plank(L, q, -0.6, w, 7.2, 'oak_light' if i % 2 else 'pine', 0.6, line=0.8)
        nail(L, q + 3, 3, 0.8)
        nail(L, q + w - 3, 3, 0.8)
        q += w


@pic('vine', -30, -10, 30, 40, 17)
def _(L):
    """grows on the corner posts of the upper floor"""
    shrub(L, 0, 4, 44, 12, 'radish', 26, 7)
    for i in range(5):
        tail(L, -18 + i * 9, 4, (16, 30, 12, 24, 15)[i], 6, 0)


# ---------- the way upstairs ----------
@pic('ladder', -17, -124, 17, 3, 77)
def _(L):
    for y in range(-8, -112, -13):  # rungs, each a little different
        t = R(L, -0.7, 0.7)
        L.shape(f'M-11 {y - 2.3 + t}L11 {y - 2.3 - t}L11 {y + 2.1 - t}L-11 {y + 2.1 + t}Z', 'oak_light', R(L, 0.52, 0.62), line=0.7, grain=0)
    for s in (-1, 1):
        L.shape(f'M{s * 13.8 - 2.6} -119Q{s * 13.8} -123 {s * 13.8 + 2.6} -119L{s * 13.8 + 2.9} 1H{s * 13.8 - 2.9}Z', 'oak', 0.52, form='column', line=0.9, grain=90)
        for y in (-86, -34):
            L.shape(rect(s * 13.8 - 3.4, y, 6.8, 5), 'linen', 0.5, line=0.55)
            for i in (1.6, 3.3):
                L.stroke(f'M{s * 13.8 - 3.2} {y + i}H{s * 13.8 + 3.2}', 'walnut', 0.3, 0.45, 0.7, False)


# ---------- water: barrel, lever, wheel ----------
@pic('tank', -3, -96, 95, 2, 18)
def _(L):
    for x, s in ((16, 1), (76, -1)):  # the trestle
        L.shape(f'M{x + s * 6} -46H{x + s * 13}L{x + s * 1} 1H{x - s * 6}Z', 'walnut', 0.52, line=0.8, grain=80)
    plank(L, 14, -16, 64, 5, 'oak', 0.5, line=0.7)
    L.shape('M22 -41L66 -16H72L28 -41Z', 'walnut', 0.42, line=0.6)
    for a, b, c in ((-1, 22, 1), (93, 70, -1)):  # a spout to each side, into the gutter of this floor
        L.shape(f'M{a} -72H{b}V-63H{a + c * 3}Q{a} -66 {a} -72Z', 'copper', 0.56, form='roll', line=0.8)
    b = 'M24 -92H68Q78 -68 68 -44H24Q14 -68 24 -92Z'
    L.shape(b, 'oak', 0.54, form='column', line=0.95, grain=90, reach=24)
    k = L.mask(b)
    for x in (24, 31, 38, 54, 61, 68):
        L.stroke(f'M{x} -92Q{46 + (x - 46) * 1.36} -68 {x} -44', 'walnut', 0.18, 0.7, 0.75, False)
    for y in (-88, -51):
        L.shape(f'M10 {y}Q46 {y + 3.4} 82 {y}V{y + 4.600}Q46 {y + 8} 10 {y + 4.600}Z', 'iron', 0.52, form='column', line=0.6, clip=k)
    L.shape(oval(46, -92, 22, 3.6), 'oak_light', 0.62, line=0.75)
    L.shape(oval(46, -92, 18, 2.4), 'sea', 0.6, line=0.5)
    plank(L, 12, -46, 68, 6, 'oak', 0.6, line=0.85)
    # a tall window: here the page shows how full it is
    L.shape('M38.500 -82H53.500V-54H38.500Z', 'brass', 0.56, line=0.8)
    L.cut(rect(41, -79.500, 10, 23))
    for x, y in ((39.7, -81), (52.3, -81), (39.7, -55), (52.3, -55)):
        nail(L, x, y, 0.7)
    moss(L, 14, -46, 14, 0.7)


@pic('lever_foot', -9, -9, 9, 11, 19)
def _(L):
    plank(L, -7, -7, 14, 16, 'walnut', 0.5, veins=False, line=0.7)
    L.shape(oval(0, 0, 5, 5), 'brass', 0.6, form='dome', line=0.7)


@pic('lever', -8, -38, 8, 5, 20)
def _(L):
    L.shape('M-2.400 3L-1.800 -26H1.800L2.400 3Z', 'iron', 0.62, form='column', line=0.7)
    L.shape(oval(0, 0, 3, 3), 'brass', 0.76, form='dome', line=0.5)
    b = oval(0, -30, 6.6, 6.6)
    L.shape(b, 'red_cloth', 0.6, form='dome', line=0.8)
    plump(L, b, 0, -30, 6.6, '#ffb8a0', 0.8)


def wheel(L, rim, v):
    for i in range(10):  # paddles
        with_turn(L, i * 36, lambda t: (
            L.shape(turned(rect(-3, -44, 6, 14), t), 'walnut', 0.46, line=0.6),
            L.shape(turned('M-9 -47H9L8 -38H-8Z', t), 'oak_light', 0.6, line=0.7),
        ))
    L.shape(ring(36, 29), rim, v, line=0.85, texture=0.06, grain=20)
    for i in range(5):
        with_turn(L, i * 36, lambda t: L.shape(turned(rect(-2.4, -30, 4.8, 60), t), 'oak', 0.54, line=0.6, grain=90))
    L.shape(ring(17, 12.4), rim, v, line=0.7)
    for i in range(10):
        a = math.radians(i * 36)
        nail(L, math.sin(a) * 32.5, -math.cos(a) * 32.5, 1.3)
    L.shape(oval(0, 0, 8.6, 8.6), 'brass', 0.56, form='dome', line=0.85)
    L.shape(oval(0, 0, 3.4, 3.4), 'iron', 0.5, form='dome', line=0.5)


def turned(d, a):
    q = math.radians(a)
    M = np.array([[math.cos(q), math.sin(q)], [-math.sin(q), math.cos(q)]], np.float32)
    return [(z @ M).astype(np.float32) for z in path(d)]


with_turn = lambda L, a, f: f(a)

pic('wheel', -50, -50, 50, 50, 21)(lambda L: wheel(L, 'oak', 0.5))
pic('wheel_copper', -50, -50, 50, 50, 22)(lambda L: wheel(L, 'copper', 0.58))


@pic('gear', -12, -12, 12, 12, 23)
def _(L):
    for i in range(8):
        L.shape(turned('M-2.200 -11L2.200 -11L3 -6H-3Z', i * 45), 'brass', 0.56, line=0.5)
    L.shape(ring(8.4, 3.4), 'brass', 0.6, form='dome', line=0.6)
    L.shape(oval(0, 0, 3.6, 3.6), 'iron', 0.5, form='dome', line=0.45)


@pic('vane', -4, -66, 56, 4, 24)
def _(L):
    """the wind sail on the end of the raft"""
    plank(L, -2.4, -64, 5, 66, 'oak', 0.54, line=0.7)
    L.shape('M3 -58Q30 -60 46 -46Q54 -36 50 -20Q30 -10 3 -8Q14 -32 3 -58Z', 'linen', 0.62, form='dome', line=0.8)
    k = L.mask('M3 -58Q30 -60 46 -46Q54 -36 50 -20Q30 -10 3 -8Q14 -32 3 -58Z')
    L.shape('M3 -44Q34 -46 60 -36V-24Q34 -32 8 -28Z', 'red_cloth', 0.56, line=0.4, clip=k)
    L.shape(oval(0, -64, 3, 3), 'brass', 0.66, form='dome', line=0.5)


@pic('bucket', -10, -9, 10, 9, 25)
def _(L):
    """hangs on the chain that rises"""
    L.stroke('M-7 -4Q0 -10 7 -4', 'iron', 0.4, 1.1, 1, False)
    L.shape('M-8.500 -4H8.500L6.600 7Q0 8.600 -6.600 7Z', 'oak', 0.56, form='column', line=0.75)
    L.shape(rect(-8, -0.6, 16, 2.4), 'iron', 0.56, form='column', line=0.35)
    L.shape(oval(0, -4, 8.4, 1.9), 'walnut', 0.3, line=0.6)


# ---------- below the raft ----------
@pic('buoy', -9, -8, 9, 9, 26)
def _(L):
    b = oval(0, 0, 7, 7)
    L.shape(b, 'red_cloth', 0.58, form='dome', line=0.8)
    L.shape(rect(-9, -2, 18, 3.6), 'linen', 0.8, line=0, clip=L.mask(b))
    plump(L, b, 0, 0, 7)


for i, (h, n) in enumerate(((20, 7), (42, 14), (66, 24))):

    @pic(f'kelp_{i}', -22, -2, 22, 74, 27)
    def _(L, h=h, n=n, i=i):
        """it grows downwards from its rope, and carries lights when it is ripe"""
        L.stroke(f'M0 -2Q3 {h * 0.4} -1 {h}', 'kelp', 0.3, 2.6, 1, False)
        for j in range(n):
            t = (j + 0.6) / n
            s = 1 if j % 2 else -1
            leaf(L, math.sin(t * 3) * 2, h * t, R(L, 13, 17) * (0.7 + 0.3 * i / 2), s * R(L, 112, 142), 'kelp', 0.36 + 0.26 * (s > 0) + R(L, -0.05, 0.08), 0.2, 'long')
        if i == 2:
            for x, y in ((-7, 14), (8, 25), (-9, 37), (8, 48), (-4, 61), (4, 9)):
                L.shape(oval(x, y, 3, 3.2), 'gold', 0.64, form='dome', line=0.5)
                L.glow(oval(x, y, 3, 3), 1.4, 0.4, '#fff0a0')


for i in range(2):

    @pic(f'clam_{i}', -20, -14, 20, 34, 28)
    def _(L, i=i):
        """a basket on a rope; full, it does not close any more"""
        if i:
            for x, y, m, a in ((-7, 2, 'shell', -14), (7, 1.4, 'blossom', 16), (0, -0.6, 'shell', 0)):
                fan(L, x, y + 8, 9.6, a, m)
        L.shape('M-14 8H14L11.500 28Q0 32 -11.500 28Z', 'rope', 0.44, form='column', line=0.85)
        k = L.mask('M-14 8H14L11.500 28Q0 32 -11.500 28Z')
        for j in range(5):
            for q in range(9):
                L.shape(oval(-15 + q * 3.8 + (j % 2) * 1.9, 12 + j * 3.9, 2.2, 1.5), 'rope', 0.56 + 0.1 * (q % 2) + q * 0.02, line=0.35, clip=k)
        L.shape('M-16 6Q0 9.400 16 6V9.600Q0 13 -16 9.600Z', 'canvas', 0.66, form='roll', line=0.7)


def fan(L, x, y, r, a, m):
    t = lambda d: [q @ np.array([[math.cos(math.radians(a)), math.sin(math.radians(a))], [-math.sin(math.radians(a)), math.cos(math.radians(a))]], np.float32) + np.float32((x, y)) for q in path(d)]
    L.shape(t(f'M-2 0L{-r} {-r * 0.7}Q{-r * 0.9} {-r * 1.25} {-r * 0.4} {-r * 1.35}Q0 {-r * 1.6} {r * 0.4} {-r * 1.35}Q{r * 0.9} {-r * 1.25} {r} {-r * 0.7}L2 0Z'), m, 0.6, form='dome', line=0.65)
    for q in (-0.6, -0.3, 0, 0.3, 0.6):
        p = t(f'M0 -1L{q * r * 1.1} {-r * (1.3 - q * q * 0.5)}')[0]
        L.stroke(f'M{p[0][0]} {p[0][1]}L{p[1][0]} {p[1][1]}', m, 0.12, 0.6, 0.6, False)


# ---------- machines in the gutter line: y = 0 is where goods roll ----------
@pic('mill_frame', -24, -34, 24, 12, 30)
def _(L):
    for x in (-21, 15):
        plank(L, x, -26, 6, 36, 'walnut', 0.52, line=0.7)
    plank(L, -23, -31, 46, 6.5, 'oak', 0.58, line=0.8)
    L.shape('M-9 -34H9L5 -26H-5Z', 'oak_light', 0.58, line=0.6)


@pic('mill_stone', -18, -18, 18, 18, 31)
def _(L):
    d = oval(0, 0, 16, 16)
    L.shape(d, 'chalk', 0.44, form='dome', line=0.9, mottle=0.09, texture=0.07)
    k = L.mask(d)
    for i in range(8):
        P = turned('M0 -5Q4 -10 2 -15', i * 45)[0]
        L.stroke('M' + 'L'.join(f'{a:.2f} {b:.2f}' for a, b in P), 'slate', 0.16, 1.2, 0.75, False)
    L.shape(ring(16, 13.6), 'iron', 0.52, line=0.6)
    L.shape(oval(0, 0, 4.6, 4.6), 'oak', 0.6, form='dome', line=0.6)
    L.shape(oval(0, 0, 1.7, 1.7), 'iron', 0.5, line=0.3)


@pic('press_frame', -24, -44, 24, 12, 32)
def _(L):
    for x in (-21, 15):
        plank(L, x, -36, 6, 46, 'oak', 0.52, line=0.75)
    plank(L, -24, -42, 48, 8, 'walnut', 0.56, line=0.85)
    L.shape(rect(-4, -44, 8, 11), 'brass', 0.56, form='column', line=0.6)


@pic('press_plate', -16, -30, 16, 6, 33)
def _(L):
    L.shape(rect(-2.6, -30, 5.2, 26), 'iron', 0.6, form='column', line=0.6)
    for y in range(-28, -8, 4):
        L.stroke(f'M-2.600 {y + 1.6}L2.600 {y}', 'iron', 0.1, 0.8, 0.9, False)
    L.shape('M-14 -7H14V1Q0 4 -14 1Z', 'copper', 0.6, form='roll', line=0.8)


# ---------- the one pot: a copper kettle on a stone hearth. What is cooked in it lies on top as a picture of its own ----------
@pic('pot', -4, -46, 50, 2, 34)
def _(L):
    L.shade(oval(22, 0, 20, 2), 1.4, 0.4)
    d = 'M3 0V-13Q3 -16 6 -16H40Q43 -16 43 -13V0Z'
    L.shape(d, 'stone', 0.46, line=0.8)
    k = L.mask(d)
    for x, y, w in ((3, -16, 13), (16, -16, 14), (30, -16, 13), (-3, -8, 13), (33, -8, 14)):
        L.shape(rect(x + 0.6, y + 0.6, w - 1.2, 7), 'stone', 0.5 + R(L, -0.1, 0.12), line=0.45, clip=k)
    L.shape('M12 0V-7Q13 -12 23 -12Q33 -12 34 -7V0Z', 'ink', 0.2, line=0.8)
    L.shape('M15 0Q14 -5 18 -8Q18 -5 21 -5Q21 -9 25 -10.500Q24 -7 28 -5.500Q29 -7 29 -8Q32 -4 31 0Z', 'fire', 0.6, line=0)
    L.glow(oval(23, -3, 8, 4), 3, 0.6)
    for x, q in ((1.6, 'M4 -31Q-0.600 -32 -0.200 -28.400Q0.200 -25.600 4.400 -26.200'), (44, 'M42 -31Q46.600 -32 46.200 -28.400Q45.800 -25.600 41.600 -26.200')):
        L.stroke(q, 'brass', 0.06, 3, 1, False)
        L.stroke(q, 'brass', 0.62, 1.7, 1, False)
    b = 'M3.400 -34H42.600Q45.400 -23 37 -16.600Q34 -15 30 -15H16Q12 -15 9 -16.600Q0.600 -23 3.400 -34Z'
    L.shape(b, 'copper', 0.54, form='dome', line=0.95, grain=0)
    k = L.mask(b)
    for i in range(26):  # beaten by hand
        x, y = R(L, 5, 41), R(L, -30, -17)
        L.shape(oval(x, y, R(L, 1.5, 2.3), R(L, 1.1, 1.6)), 'copper', R(L, 0.48, 0.68), line=0, a=0.55, clip=k)
    L.shade('M3 -21Q23 -12 43 -21V-14H3Z', 2.4, 0.34, clip=k)
    L.glow('M7 -30Q6.400 -23 11 -18.600Q9.600 -24 10.600 -30Z', 1, 0.75, '#ffe2b8', k)
    plump(L, b, 23, -27, 15, '#ffd2a0', 0.35)
    L.shape('M3 -32.500Q23 -27.500 43 -32.500V-30Q23 -24.800 3 -30Z', 'brass', 0.6, form='roll', line=0.6, clip=k)
    for x, y in ((8, -29.7), (15.4, -28.6), (30.6, -28.6), (38, -29.7)):
        nail(L, x, y, 0.8)
    L.shape(oval(23, -34, 20.4, 4.2), 'brass', 0.66, line=0.8)
    L.shape(oval(23, -33.8, 17.4, 3), 'copper', 0.2, line=0.5)
    # a spoon on a small shield: it cooks, and does not say what
    L.shape(oval(23, -21.8, 6.6, 5.6), 'cream', 0.8, form='dome', line=0.6)
    L.stroke('M23 -20.600L25.600 -17.900', 'walnut', 0.4, 1.4, 1, False)
    L.shape(oval(21.6, -23, 2.6, 2.1), 'walnut', 0.46, form='dome', line=0.45)


# what lies in the pot after a dish: the surface, and what swims in it
for n, m, v, bits in (
    ('soup', 'orange', 0.6, ((13, -34.4, 'radish'), (20, -33, 'leaf_green'), (27, -34.6, 'radish'), (33, -33.6, 'leaf_green'))),
    ('chowder', 'cream', 0.74, ((13, -34, 'potato'), (20, -33, 'linen'), (26, -34.6, 'potato'), (33, -33.6, 'leaf_green'))),
    ('golden', 'yellow', 0.6, ((12, -34.2, 'potato'), (18, -33.4, 'yellow'), (24, -34.8, 'potato'), (29.6, -33.4, 'yellow'), (35, -34, 'leaf_green'))),
    ('stew', 'gold', 0.6, ((14, -34, 'yellow'), (20, -33.4, 'leaf_green'), (26, -34, 'steel'), (32, -33.6, 'yellow'))),
    ('pancakes', 'linen', 0.72, ((15, -34, 'oak_light'), (24, -33.4, 'oak_light'), (32, -34.2, 'oak_light'))),
):

    @pic('in_' + n, 4, -40, 42, -29, 35)
    def _(L, m=m, v=v, bits=bits, n=n):
        L.shape(oval(23, -33.8, 17, 2.9), m, v, line=0.4)
        k = L.mask(oval(23, -33.8, 17, 3.6) + rect(5, -40, 36, 6))
        for x, y, q in bits:
            w = 4 if n == 'pancakes' else 2.8
            L.shape(oval(x, y, w, 1.5), q, 0.64, form='dome', line=0.35, clip=k)
            L.shape(oval(x - 0.6, y - 0.6, w * 0.4, 0.4), 'cloud', 0.96, line=0, a=0.7, clip=k)


# ---------- the net (N1): a rope rim and a bag of meshes. Its back lies behind the fish, its front before them ----------
def meshes(L, w, h, v, a, n, width=0.85, rim=0):
    """knotted cord crossing on the slant. The lattice is drawn on the bag itself, so it narrows and sags as the bag does"""

    def at(u, t):
        return u * w * (1 - 0.46 * t**2.4), t * h * (0.99 - 0.1 * u * u)

    lines = []
    for s in (1, -1):
        for i in range(-2 * n, 2 * n + 1):
            P = [at(u, t) for t in np.linspace(0, 1, 40) for u in [(i + 0.5) / n + s * t * h / w * 0.8] if abs(u) <= 0.99 and t * h > rim * (1 - u * u)]
            if len(P) > 1:
                lines.append('M' + 'L'.join(f'{x:.2f} {y:.2f}' for x, y in P))
    for q in lines:
        L.stroke(q, 'walnut', 0.16, width + 0.9, a * 0.5, False)
    for q in lines:
        L.stroke(q, 'rope', v, width, a, False)


def cord(L, d, v, width):
    L.stroke(d, 'walnut', 0.12, width + 1.5, 1, False)
    L.stroke(d, 'rope', v, width, 1, False)


def bag(w, h):
    """the outline of the bag: the rim at y = 0, its deepest point in the middle"""
    return f'M{-w} 0Q{-w * 0.98:.1f} {h * 0.62:.1f} {-w * 0.56:.1f} {h * 0.9:.1f}Q0 {h * 1.1:.1f} {w * 0.56:.1f} {h * 0.9:.1f}Q{w * 0.98:.1f} {h * 0.62:.1f} {w} 0Z'


def net_back(L, w, h):
    d = bag(w, h)
    L.shape(d, 'blue', 0.2, line=0, a=0.34, grain=0, texture=0)
    meshes(L, w, h, 0.3, 0.55, round(w / 12))
    cord(L, f'M{-w} 0Q0 -7 {w} 0', 0.4, 2.2)


def net_front(L, w, h, lines):
    d = bag(w, h)
    meshes(L, w, h, 0.8, 0.95, round(w / 12), 1.1, 4.5)
    cord(L, d[:-1], 0.62, 1.7)
    for x in lines:
        cord(L, f'M{x} 4L{x * 0.94:.1f} -20', 0.56, 1.8)
    cord(L, f'M{-w} 0Q0 9 {w} 0', 0.72, 3)
    for i in range(int(w / 6)):
        x = -w + 5 + i * 12
        if x < w - 2:
            y = 4.4 * (1 - (x / w) ** 2)
            L.stroke(f'M{x - 1.6:.1f} {y - 2:.1f}L{x + 1.6:.1f} {y + 2:.1f}', 'walnut', 0.36, 1, 0.9, False)


def glass_float(L, x, y, r=5.4):
    b = oval(x, y, r, r)
    L.shape(b, 'gem', 0.62, form='dome', line=0.7)
    L.stroke(f'M{x - r} {y}Q{x} {y + 3} {x + r} {y}M{x} {y - r}Q{x + 2.6} {y} {x} {y + r}', 'rope', 0.6, 0.9, 1, False)
    plump(L, b, x, y, r)


@pic('net1_back', -28, -24, 28, 50, 91)
def _(L):
    net_back(L, 23, 40)


@pic('net1_front', -28, -24, 28, 50, 92)
def _(L):
    net_front(L, 23, 40, (-20, 20))
    L.shape(oval(0, 42.4, 3.4, 3), 'iron', 0.5, form='dome', line=0.6)


@pic('net2_back', -70, -24, 70, 62, 93)
def _(L):
    net_back(L, 63, 52)


@pic('net2_front', -70, -24, 70, 62, 94)
def _(L):
    net_front(L, 63, 52, (-58, 0, 58))
    for x, y in ((-30, 50.6), (0, 54), (30, 50.6)):
        L.shape(oval(x, y, 3.4, 3), 'iron', 0.5, form='dome', line=0.6)
    for x in (-58, 58):
        glass_float(L, x * 0.97, -9)


@pic('net3_front', -70, -24, 70, 62, 95)
def _(L):
    """the third level hangs in an iron hoop from two chains, so that the lever can lift it"""
    net_front(L, 63, 52, ())
    L.shape('M-66 -2Q0 10 66 -2L66 2Q0 15 -66 2Z', 'brass', 0.6, form='roll', line=0.75)
    for x in (-30, 0, 30):
        L.shape(rect(x - 3.4, 3 - abs(x) / 30, 6.8, 7), 'iron', 0.5, form='roll', line=0.5)
        L.shape(oval(x, 54 - abs(x) * 0.11, 3.4, 3), 'iron', 0.5, form='dome', line=0.6)
    for x in (-58, 58):
        for i in range(5):
            L.shape(ring_(x * 0.98, -21 + i * 4.8, 2.5, 3.2), 'iron', 0.5 + 0.12 * (i % 2), form='dome', line=0.5)
    for x in (-34, 34):
        glass_float(L, x, -7, 5)


# ---------- the trough of a Grower, in three levels, measured from the middle of its two places; the goods come from the right, the sacks go to the left ----------
def trough_legs(L, xs):
    for x in xs:
        for s in (-1, 1):
            L.shape(f'M{x - s * 7 - 2} -17H{x - s * 7 + 2.4}L{x + s * 7 + 2.4} 1H{x + s * 7 - 2}Z', 'walnut' if s < 0 else 'oak', 0.5, line=0.65)
        nail(L, x, -8)


@pic('trough1_back', -47, -50, 47, 3, 101)
def _(L):
    """half a small log on two crossed legs"""
    L.shade(oval(12, 0, 24, 2), 1.4, 0.4)
    trough_legs(L, (0, 24))
    L.shape('M-9 -22Q12 -26 33 -22L31 -14Q12 -11 -7 -14Z', 'walnut', 0.26, line=0.75)


@pic('trough1_front', -47, -50, 47, 3, 102)
def _(L):
    d = 'M-11 -20Q12 -15.600 35 -20Q35 -11 28 -8.400Q12 -5.600 -4 -8.400Q-11 -11 -11 -20Z'
    L.shape(d, 'oak', 0.54, form='roll', line=0.9, grain=0)
    k = L.mask(d)
    for y in (-15, -12):
        L.stroke(f'M-9 {y}Q12 {y + 4.400} 33 {y}', 'walnut', 0.24, 0.6, 0.6, False)
    L.shape(oval(12, -11.400, 2.6, 1.6), 'walnut', 0.36, line=0.4, clip=k)
    L.stroke('M-10.600 -20Q12 -15.600 34.600 -20', 'oak_light', 0.8, 1.7, 1, False)


def trough_long(L, band):
    d = 'M-15 -21H45L41 -6.600H-11Z'
    for i in range(2):
        plank(L, -14 + i * 1.8, -21 + i * 7.2, 58 - i * 3.6, 7.6, 'pine' if i else 'oak_light', 0.56, line=0.75)
    k = L.mask(d)
    for x in (-13, 5, 24, 38):
        L.shape(rect(x, -22, 4.6, 16), band, 0.56, form='roll', line=0.55, clip=k)
        nail(L, x + 2.3, -17.6, 0.8)
        nail(L, x + 2.3, -10.4, 0.8)
    plank(L, -16.5, -23, 63, 3.6, 'oak_light', 0.7, line=0.7)


for n, band in ((2, 'iron'), (3, 'copper')):

    @pic(f'trough{n}_back', -47, -92, 47, 3, 103)
    def _(L, n=n):
        """a long one of boards, room for three; the third stands under a loft for the sacks, and a copper mouth catches what rolls in"""
        L.shade(oval(14, 0, 30, 2.2), 1.6, 0.4)
        trough_legs(L, (-3, 32))
        L.shape('M-14 -27H44L45 -20H-15Z', 'walnut', 0.26, line=0.75)
        for x in (4, 24):
            L.shape(rect(x, -27.5, 2.6, 7), 'oak', 0.46, line=0.4)
        if n == 3:
            L.shade(oval(-28, 0, 17, 2), 1.4, 0.4)
            for x in (-43, -15):
                plank(L, x, -64, 5, 65, 'oak', 0.52, line=0.75)
            for a, b in ((-40, -16), (-16, -40)):
                L.stroke(f'M{a} -56L{b} -34', 'walnut', 0.16, 4, 1, False)
                L.stroke(f'M{a} -56L{b} -34', 'oak', 0.54, 2.6, 1)

    @pic(f'trough{n}_front', -47, -92, 47, 3, 104)
    def _(L, n=n, band=band):
        trough_long(L, band)
        if n == 3:
            # the loft: boards that lean a little towards the gutter, straw hanging over the edge
            L.shape('M-47 -62L-7 -66V-61L-47 -56.600Z', 'oak_light', 0.62, line=0.8, grain=0)
            L.stroke('M-46 -59.600L-8 -63.800', 'walnut', 0.3, 0.6, 0.6, False)
            for _ in range(34):
                x = R(L, -44, -10)
                y = -62 - (x + 47) * 0.1
                L.stroke(f'M{x} {y}q{R(L, -2, 2)} {R(L, 3, 5)} {R(L, -4, 4)} {R(L, 6, 11)}', 'yellow', R(L, 0.45, 0.9), 0.95, 0.95)
            # the mouth
            m = 'M10 -58Q23 -54.500 36 -58L29 -43V-36H17V-43Z'
            L.shape(m, 'copper', 0.56, form='column', line=0.9)
            L.shape(oval(23, -58, 13.4, 3.2), 'copper', 0.8, line=0.7)
            L.shape(oval(23, -57.7, 11, 2.2), 'walnut', 0.2, line=0.3)
            L.stroke('M17 -41.500H29', 'copper', 0.86, 1.2, 0.9, False)
            L.stroke('M-12 -52L15 -47', 'iron', 0.4, 1.8, 1)


def sack(L, x, y, k):
    d = f'M{x - 3.4 * k} {y - 9.6 * k}Q{x - 9.6 * k} {y - 5 * k} {x - 9.4 * k} {y + 4 * k}Q{x - 9 * k} {y + 10 * k} {x} {y + 10 * k}Q{x + 9 * k} {y + 10 * k} {x + 9.4 * k} {y + 4 * k}Q{x + 9.6 * k} {y - 5 * k} {x + 3.4 * k} {y - 9.6 * k}Z'
    for a in (-34, -14, 10, 30):
        q = math.radians(a)
        L.stroke(f'M{x} {y - 9 * k}l{math.sin(q) * 7 * k} {-math.cos(q) * 7 * k}', 'yellow', 0.8, 1.2 * k, 1)
    L.shape(d, 'linen', 0.46, form='dome', line=0.85)
    m = L.mask(d)
    for i in (-5, 0, 5):
        L.shade(f'M{x + i * 0.4 * k} {y - 9 * k}Q{x + i * 1.3 * k} {y} {x + i * k} {y + 9 * k}', 0.4, 0.4, width=0.7, clip=m)
    plump(L, d, x, y, 10 * k, '#ffe9b8', 0.5)
    L.shape(oval(x, y + 2.4 * k, 5 * k, 4.4 * k), 'soil', 0.3, line=0.4, clip=m)
    leaf(L, x, y + 5 * k, 7 * k, -32, 'lettuce', 0.66, 0.5)
    leaf(L, x, y + 5 * k, 7 * k, 34, 'leaf_green', 0.6, 0.5)
    rope(L, f'M{x - 4 * k} {y - 8.6 * k}Q{x} {y - 6.6 * k} {x + 4 * k} {y - 8.6 * k}', 2.4 * k)


@pic('strewn', 0, -26, 46, -10, 105)
def _(L):
    """compost and golden straw over the soil of a bed: its next harvest is double"""
    for _ in range(26):
        L.shape(oval(R(L, 5, 41), R(L, -18.6, -14.4), R(L, 1.4, 2.7), R(L, 0.9, 1.4)), 'walnut', R(L, 0.08, 0.26), line=0.2)
    for _ in range(34):
        x, y = R(L, 4, 42), R(L, -18.4, -14)
        a = R(L, -1.25, 1.25)
        L.stroke(f'M{x} {y}l{math.sin(a) * 7} {-abs(math.cos(a)) * 4.4}', 'yellow', R(L, 0.6, 0.98), 1.15, 1)


# ---------- the boat of an Angler: what takes the place of the pennant, the door's lintel, and the flowers on the ledge ----------
@pic('mast', -4, -106, 4, 3, 96)
def _(L):
    plank(L, -2.2, -101, 4.4, 103, 'oak', 0.54, line=0.7)
    L.shape(oval(0, -102, 3, 3), 'brass', 0.66, form='dome', line=0.5)
    L.shape(rect(-3, -3, 6, 4), 'iron', 0.5, form='column', line=0.5)


@pic('pennant_net', 0, -11, 46, 12, 97)
def _(L):
    d = 'M1 -10L45 0L1 10Z'
    L.shape(d, 'blue', 0.64, line=0.8)
    k = L.mask(d)
    L.shape(rect(1, -10, 4, 20), 'linen', 0.8, line=0.4, clip=k)
    L.shape('M10 0Q16 -5.400 23 0L28 -3.400V3.400L23 0Q16 5.400 10 0Z', 'linen', 0.86, line=0.5, clip=k)


@pic('awning_net', -38, -16, 38, 24, 98)
def _(L):
    """a blue net drawn over two short poles; three glass floats hold its hem down"""
    d = 'M-31 -11L31 -11L36 9Q30 15 24 9Q18 16 12 9Q6 16 0 9Q-6 16 -12 9Q-18 16 -24 9Q-30 15 -36 9Z'
    L.shape(d, 'blue', 0.6, form='roll', line=0.8)
    for i in range(9):
        for p in (-1, 1):
            x = -30 + i * 7.5
            t = min(1, max(0, (p * 32 - x) / (p * 17)))  # the last ones end at the edge
            L.stroke(f'M{x} -10L{x + p * 17 * t:.1f} {-10 + 21 * t:.1f}', 'linen', 0.72, 1, 0.8, False)
    plank(L, -34, -14, 68, 4.6, 'oak_light', 0.62, line=0.7)
    cord(L, 'M-36 9Q-30 15 -24 9Q-18 16 -12 9Q-6 16 0 9Q6 16 12 9Q18 16 24 9Q30 15 36 9', 0.7, 1.7)
    for x in (-24, 0, 24):
        glass_float(L, x, 14.5, 4.6)


@pic('ledge_net', -44, -28, 44, 5, 99)
def _(L):
    """two oars on a rack, and red floats beside them, so that they stand out from the green shingles"""
    for x in (-26, 22):
        plank(L, x, -21, 5, 23, 'walnut', 0.5, line=0.75)
    for y, a in ((-16.6, 1), (-7, -1)):
        L.shape(rect(-34 if a > 0 else -26, y - 1.5, 60, 3), 'oak_light', 0.7, form='roll', line=0.7)
        x = 24 * a
        L.shape(f'M{x} {y - 1.6}Q{x + 5 * a} {y - 5} {x + 16 * a} {y - 4.4}V{y + 4.4}Q{x + 5 * a} {y + 5} {x} {y + 1.6}Z', 'linen', 0.84, form='dome', line=0.75)
        L.shape(rect(min(x + 11 * a, x + 16 * a), y - 4.4, 5, 8.8), 'blue', 0.62, line=0.4)
    for x, y in ((-6, -4.6), (7, -4.6)):
        b = oval(x, y, 6, 6)
        L.shape(b, 'red_cloth', 0.6, form='dome', line=0.75)
        L.shape(rect(x - 7, y - 1.6, 14, 3.2), 'linen', 0.84, line=0, clip=L.mask(b))
        plump(L, b, x, y, 6)


# ---------- the two dishes that only the toy has ----------
def dish(n):
    return pic('i_' + n, -16, -16, 16, 16, 60, 1.22)


def plate(L, m):
    L.shade(oval(0, 13.6, 12, 1.5), 1, 0.4)
    L.shape(hewn('M-14.600 5L-11 10L-5.600 13.200H5.600L11 10L14.600 5Z', 0.1, 0.26), m, 0.46, form='roll', line=0.5)
    L.shape(oval(0, 5, 14.6, 5), m, 0.62, line=0.5, form='dome')
    L.shape(oval(0, 5, 11.4, 3.6), 'glaze', 0.8, line=0.4)


@dish('golden')
def _(L):
    """halved potatoes roasted in oil, crisp and scored, a sprig beside them"""
    plate(L, 'blue')
    L.stroke('M3 -6Q8 -10.600 12.600 -11', 'leaf_green', 0.24, 1.1, 1)
    for x, y in ((6, -9.8), (8.6, -11.8), (11.4, -12.6), (8.4, -7.8), (11, -9), (13.6, -10.4)):
        L.shape(oval(x, y, 1.9, 1.2), 'leaf_green', 0.58, line=0.4)
    for x, y, w, h in ((-5.6, -3.2, 6.4, 5), (4.4, -3.6, 6.6, 5.2), (-8.2, 3.4, 6, 4.8), (7.8, 3.4, 6, 4.8), (-0.2, 4, 6.8, 5.4)):
        L.shape(oval(x, y + 0.9, w, h), 'copper', 0.42, form='dome', line=0.6)
        f = oval(x, y - 0.2, w - 0.7, h - 0.9)
        L.shape(f, 'gold', 0.72, form='dome', line=0.45)
        k = L.mask(f)
        L.shape(oval(x, y - 0.4, w - 2.4, h - 2.4), 'yellow', 0.86, line=0, a=0.85, clip=k)
        for d in (-2.6, 0.2, 3):
            L.stroke(f'M{x + d - 1:.2f} {y + h * 0.42:.2f}L{x + d + 1:.2f} {y - h * 0.5:.2f}', 'copper', 0.46, 0.8, 0.7, False)
        L.stroke(f'M{x - w * 0.6:.2f} {y - 1.4:.2f}Q{x - w * 0.3:.2f} {y - h * 0.66:.2f} {x + 0.6:.2f} {y - h * 0.68:.2f}', 'cloud', 1, 0.9, 0.9, False)


@dish('pancakes')
def _(L):
    """a stack of three, butter that melts, syrup over the edge"""
    plate(L, 'teal')
    for i, y in enumerate((4.6, 0.8, -3)):
        x = (0.4, -0.6, 0.3)[i]
        d = f'M{x - 10.6} {y - 1.6}Q{x - 11.4} {y + 2.8} {x - 7} {y + 3.4}Q{x} {y + 5.2} {x + 7} {y + 3.4}Q{x + 11.4} {y + 2.8} {x + 10.6} {y - 1.6}Z'
        L.shape(d, 'cream', 0.62, form='roll', line=0.6)
        L.shape(f'M{x - 10.2} {y + 2.2}Q{x} {y + 5.6} {x + 10.2} {y + 2.2}L{x + 7} {y + 3.8}Q{x} {y + 5.2} {x - 7} {y + 3.8}Z', 'copper', 0.5, line=0, a=0.8)
        L.shape(oval(x, y - 1.8, 10.8, 3.8), 'copper', 0.6, line=0.6, form='dome', mottle=0.12)
    L.shape(oval(0.3, -5, 8.4, 2.6), 'orange', 0.66, line=0, a=0.6)
    s = 'M-7.400 -5.200Q-2 -8.600 5 -7Q9 -5.600 8.200 -3.400L8 1Q7.200 2.800 6 1.200L5.600 -2.200Q3 -1.200 1 -1.800L0.800 4.200Q-0.600 6 -1.800 4.200L-2.200 -1.800Q-7 -2.800 -7.400 -5.200Z'
    L.shape(s, 'orange', 0.46, form='roll', line=0.5)
    L.glow('M-5.600 -5Q-1.600 -7 3 -6.200Q-1.600 -5.600 -5.600 -5Z', 0.5, 0.8, '#ffe6a8')
    L.shape(hewn('M-3 -6.600L0 -9.800L4.400 -8.600L4 -5.400L0.600 -4.200L-2.600 -5Z', 0.06, 0.4), 'yellow', 0.84, form='dome', line=0.55)
    L.glow('M-1.800 -6.800L0.400 -8.800L2.600 -8.200Q0 -7.800 -1.800 -6.800Z', 0.4, 0.8, '#fffbe0')


# ---------- the kitchen shelf: what makes things of what the animals and the garden give ----------
for n, m in (('jar', None), ('jar_full', 'radish')):

    @pic(n, 3, -46, 43, 2, 35)
    def _(L, m=m):
        d = 'M9 -33Q6 -31 6 -26V-4Q6 0 10 0H36Q40 0 40 -4V-26Q40 -31 37 -33Z'
        L.shade(oval(22, 0, 16, 2), 1.2, 0.4)
        L.shape(d, 'glaze', 0.8, line=0.9, a=0.62)
        k = L.mask(d)
        if m:
            L.shape('M6 -25Q14 -27 23 -25T40 -25V-4Q40 0 36 0H10Q6 0 6 -4Z', m, 0.5, form='column', line=0.4, clip=k, mottle=0.1)
            for _ in range(12):
                L.shape(oval(R(L, 10, 36), R(L, -21, -4), 2.6, 2.2), m, R(L, 0.4, 0.8), line=0, a=0.7, clip=k)
        L.stroke('M34.500 -28V-6', 'cloud', 1, 2.4, 0.7)
        L.stroke('M10.500 -27V-14', 'cloud', 1, 1.4, 0.5)
        L.shape(rect(12, -17, 20, 11), 'paper', 0.76, line=0.45)
        L.shape('M22 -14.500Q18 -17 17 -13.500Q17 -10.500 22 -8Q27 -10.500 27 -13.500Q26 -17 22 -14.500Z', 'radish', 0.5, line=0.3)
        L.shape('M4.500 -29Q8 -36 8 -40Q23 -44 38 -40Q38 -36 41.500 -29Q35 -32 31 -29.500Q26 -32 23 -29.500Q19 -32 15 -29.500Q10 -32 4.500 -29Z', 'red_cloth', 0.6, line=0.75)
        for x in (12, 19, 27, 34):
            L.stroke(f'M{x} -41Q{x - 0.5} -36 {23 + (x - 23) * 1.2} -31', 'linen', 0.8, 1.1, 0.75, False)
        rope(L, 'M8 -35.500Q23 -33 38 -35.500', 1.8)


@pic('soap', 0, -46, 46, 2, 36)
def _(L):
    L.shade(oval(22, 0, 18, 2), 1.4, 0.4)
    for x in (8, 34):
        L.shape(f'M{x} -12H{x + 5}L{x + 4} 1H{x + 1}Z', 'iron', 0.5, line=0.6)
    b = 'M4 -30H42Q45 -14 34 -8H12Q1 -14 4 -30Z'
    L.shape(b, 'copper', 0.56, form='dome', line=0.95)
    plump(L, b, 23, -20, 17, '#ffd0a0', 0.8)
    L.shape(oval(23, -30, 20, 4.2), 'copper', 0.8, line=0.8)
    L.shape(oval(23, -29.8, 17, 3), 'wisteria', 0.66, line=0.5)
    for x, y, r in ((12, -32, 4), (19, -34, 5.4), (28, -33, 4.6), (34, -31.500, 3.2), (24, -30.500, 3.6)):
        L.shape(oval(x, y, r, r), 'cloud', 0.76, form='dome', line=0.45, a=0.92)
        L.glow(oval(x + r * 0.3, y - r * 0.4, r * 0.3, r * 0.25), 0.4, 1, '#ffffff')


for n in ('loom', 'loom_full'):

    @pic(n, 0, -50, 46, 2, 37)
    def _(L, full=n.endswith('full')):
        L.shade(oval(22, 0, 20, 2), 1.2, 0.4)
        if full:
            L.shape('M10 -28H36V-6Q23 -3 10 -6Z', 'red_cloth', 0.56, line=0.5)
            for i, y in enumerate((-25, -20, -15, -10)):
                L.shape(f'M10 {y}H36V{y + 2.2}H10Z', ('yellow', 'cream', 'teal', 'cream')[i], 0.62, line=0)
        for i in range(12):
            x = 11 + i * 2.2
            L.stroke(f'M{x} -39V{-28 if full else -7}', 'linen', 0.6, 0.7, 0.95, False)
        for x in (3, 37):
            plank(L, x, -46, 6, 47, 'oak', 0.54, line=0.75)
            L.shape(oval(x + 3, -46.500, 4, 2.6), 'oak_light', 0.7, form='dome', line=0.6)
        for y in (-42, -7):
            plank(L, 1, y, 44, 5, 'walnut' if y > -9 else 'oak_light', 0.58, form='roll', line=0.75)
        plank(L, 7, -30, 32, 3.4, 'oak_light', 0.66, veins=False, line=0.55)


@pic('chest', 0, -21, 88, 2, 38)
def _(L):
    """one tier of the post crates; the page stacks them"""
    for i in range(2):
        plank(L, 2, -19 + i * 9.6, 84, 9.6, 'oak_light' if i else 'pine', 0.54, line=0.75)
    for x in (2, 40, 78):
        plank(L, x, -19.600, 8, 20, 'oak', 0.52, veins=False, line=0.75)
        nail(L, x + 4, -15)
        nail(L, x + 4, -4)
    rope(L, 'M26 -19.600Q24 -9 26 0.600', 2.2)
    rope(L, 'M62 -19.600Q60 -9 62 0.600', 2.2)


for n, m, v in (('sign', 'canvas', 0.6), ('sign_lit', 'gold', 0.72)):

    @pic(n, -12, -12, 12, 12, 39)
    def _(L, m=m, v=v):
        L.shape(oval(0, 0, 10.6, 10.6), 'walnut', 0.5, form='dome', line=0.7)
        L.shape(oval(0, 0, 8.6, 8.6), m, v, form='dome', line=0.4)


@pic('stall', -4, -92, 96, 2, 40)
def _(L):
    L.shade(oval(44, 0, 44, 2.4), 1.6, 0.4)
    for x in (4, 82):
        plank(L, x, -72, 6, 73, 'walnut', 0.5, line=0.75)
    L.shape(rect(10, -66, 72, 36), 'cream', 0.4, line=0.4)
    L.shade(rect(8, -68, 76, 12), 4, 0.5)
    for i, x in enumerate(range(3, 88, 12)):
        plank(L, x, -23, min(12, 89 - x), 23.500, 'teal', 0.5 + 0.06 * (i % 2), line=0.6)
    L.shade(rect(3, -24, 86, 6), 2, 0.5)
    plank(L, -1, -30, 94, 7, 'oak_light', 0.64, line=0.85)
    L.shape(oval(46, -11, 8, 8), 'cream', 0.72, form='dome', line=0.6)
    L.shape(oval(46, -11, 4.6, 4.6), 'gold', 0.62, form='dome', line=0.5)
    plank(L, -2, -90, 96, 6, 'oak', 0.6, line=0.8)
    for i in range(8):
        x = -3 + i * 12.25
        a, b = x * 1.03 - 1.4, (x + 12.25) * 1.03 - 1.4
        L.shape(f'M{x} -85H{x + 12.25}L{b:.1f} -67Q{b - 1:.1f} -61.500 {(a + b) / 2:.1f} -61.500Q{a + 1:.1f} -61.500 {a:.1f} -67Z', 'red_cloth' if i % 2 else 'linen', 0.6, line=0.65)
    L.shade(rect(-3, -86, 100, 5), 1.6, 0.35)


def _straw(L, x0, x1, n=60):
    for _ in range(n):
        x = R(L, x0, x1)
        L.stroke(f'M{x} 0Q{x + R(L, -3, 3)} -2 {x + R(L, -7, 7)} {R(L, -5, -1)}', 'yellow', R(L, 0.45, 0.9), 0.9, 0.95)


@pic('goat_home', -40, -78, 40, 3, 41)
def _(L):
    """the goat's own: a thatched lean-to, and a rack full of hay"""
    L.shade(oval(0, 0, 34, 2.2), 1.6, 0.4)
    L.shape(rect(-29, -52, 58, 52), 'walnut', 0.34, line=0, a=0.9)
    for i, x in enumerate(range(-29, 29, 9)):
        plank(L, x, -52, 9, 52, 'oak', 0.5 + 0.04 * (i % 2), line=0.6)
    L.shade(rect(-29, -54, 58, 16), 5, 0.5)
    for x in (-31, 26):
        plank(L, x, -56, 5.4, 57, 'oak', 0.6, line=0.8)
    # hay
    for _ in range(110):
        x = R(L, -17, 17)
        y = -26 - (1 - (x / 19) ** 2) * R(L, 0, 13)
        L.stroke(f'M{x} {y}Q{x + R(L, -4, 4)} {y + 5} {x + R(L, -5, 5)} {y + R(L, 7, 13)}', 'yellow', R(L, 0.42, 0.92), 1.1, 1)
    for x in range(-18, 20, 6):
        plank(L, x - 1, -30, 2.2, 15, 'oak', 0.5, line=0.5)
    for y in (-31, -16):
        plank(L, -20, y, 40, 3, 'oak_light', 0.66, line=0.6)
    # thatch
    d = 'M-38 -51Q-34 -60 -28 -72Q0 -77 28 -72Q34 -60 38 -51Q20 -47 0 -48.500Q-20 -47 -38 -51Z'
    L.shape(d, 'yellow', 0.5, form='roll', line=0.95)
    k = L.mask(d)
    for i in range(120):
        x, y = R(L, -34, 34), R(L, -74, -50)
        L.stroke(f'M{x} {y}L{x * 1.05 + R(L, -1, 1)} {y + R(L, 4, 9)}', 'yellow', R(L, 0.28, 0.85), 0.9, 0.9)
    _straw(L, -32, 32, 46)


@pic('gate', -4, -34, 4, 2, 40)
def _(L):
    """a low post between two homes"""
    plank(L, -2.6, -29, 5.2, 30, 'oak', 0.58, line=0.75)
    L.shape(oval(0, -30, 3.6, 2.6), 'oak_light', 0.74, form='dome', line=0.6)


# ---------- animals, in parts ----------
def wool(L, x, y, rx, ry, m, v, n=13, line=0.75):
    from creatures import fluffy, tufts

    d = fluffy(x, y, rx, ry, n, 0.09)
    L.shape(d, m, v, form='dome', line=line, mottle=0.03)
    k = L.mask(d)
    tufts(L, k, x, y, rx * 0.9, ry * 0.9, m, v, 34, 3)
    return k


@pic('goat_body', -34, -36, 26, 4, 42)
def _(L):
    leaf(L, -18, -24, 12, -48, 'cream', 0.74, 0.5)
    k = wool(L, -1, -19, 20, 12, 'cream', 0.72)
    for x, y, a, b in ((-10, -23, 7, 5), (6, -13, 6, 4)):
        L.shape(oval(x, y, a, b), 'copper', 0.56, line=0, a=0.7, clip=k)
    L.shade('M-24 -14Q0 -4 22 -14V0H-24Z', 2, 0.28, '#5a3560', clip=k)


@pic('goat_leg', -5, -2, 6, 18, 43)
def _(L):
    L.shape('M-3 0H3L2.400 13H-2.200Z', 'cream', 0.6, form='column', line=0.65)
    L.shape('M-2.800 12H3L3.800 16H-3Z', 'walnut', 0.4, line=0.6)


@pic('goat_head', -16, -32, 22, 14, 44)
def _(L):
    """turns at 0, 0 where the neck begins"""
    for q in ('M2 -20Q-1 -29 -9 -29Q-4 -26 -3 -18Z', 'M8 -20Q8 -30 1 -31Q4 -26 3 -18Z'):
        L.shape(q, 'canvas', 0.5, line=0.7, form='column')
    L.shape('M-2 -16Q-12 -20 -14 -13Q-9 -9 -1 -12Z', 'copper', 0.6, line=0.65)
    L.shape('M-6 5L-3 -10L8 -8L7 6Q0 10 -6 5Z', 'cream', 0.66, line=0)
    d = hewn('M-4 -12Q-3 -20 5 -21Q11 -21 13 -15L19 -8Q20 -3 15 -2Q9 0 4 -3Q-3 -5 -4 -12Z', 0.05, 0.3)
    L.shape(d, 'cream', 0.74, form='dome', line=0.75)
    k = L.mask(d)
    L.shape('M3 -22H12Q9 -14 14 -8Q8 -9 5 -13Z', 'copper', 0.6, line=0, a=0.75, clip=k)
    L.shape(oval(17.4, -5.6, 1.3, 1), 'radish', 0.4, line=0)
    L.stroke('M12.500 -3.600Q15.500 -3 18 -4', 'walnut', 0.2, 0.7, 0.9)
    L.shape('M8 -1.500Q9 5 6 9Q12 6 12 -1.500Z', 'linen', 0.72, line=0.55)
    L.shape(oval(9.6, -12.4, 1.9, 2.1), 'ink', 0.1, line=0)
    L.shape(oval(10.3, -13.2, 0.7, 0.7), 'cloud', 1, line=0)
    L.shape('M-5 3Q1 7 7 3V6.600Q1 10 -5 6.600Z', 'teal', 0.56, line=0.5)
    L.shape(oval(2, 10, 3, 3), 'brass', 0.64, form='dome', line=0.5)


@pic('snail_body', -26, -26, 30, 4, 45)
def _(L):
    """the foot and the head; it stretches"""
    for x in (17, 23):
        L.stroke(f'M{x} -11Q{x + 1} -16 {x + 1.6} -20', 'teal', 0.6, 2.2, 1, False)
        L.shape(oval(x + 1.6, -21, 2.5, 2.6), 'cloud', 0.9, form='dome', line=0.5)
        L.shape(oval(x + 2.3, -21, 1.2, 1.4), 'ink', 0.1, line=0)
    d = 'M-24 0Q-18 -6 -8 -8L10 -8Q12 -16 20 -16Q28 -15 27 -7Q26 0 18 1H-20Z'
    L.shape(d, 'gem', 0.66, form='dome', line=0.8)
    L.glow('M-20 0H20L16 -3H-16Z', 1, 0.5, '#eafff0', L.mask(d))
    L.stroke('M21 -7Q23.500 -5.400 26 -7.600', 'teal', 0.2, 0.8, 1)
    L.shape(oval(19.500, -8.500, 2, 1.3), 'radish', 0.7, line=0, a=0.6)


@pic('snail_shell', -20, -36, 18, 2, 46)
def _(L):
    d = oval(-1, -16, 16, 15.500)
    L.shape(d, 'blossom', 0.56, form='dome', line=0.9)
    k = plump(L, d, -1, -16, 16, '#ffe0d0', 0.7)
    P = [(-1 + math.cos(t) * (15 - t * 1.05), -16 + math.sin(t) * (15 - t * 1.05)) for t in (i * 0.3 for i in range(44))]
    L.stroke('M' + 'L'.join(f'{a:.2f} {b:.2f}' for a, b in P), 'wisteria', 0.24, 1.7, 0.9, False)
    for a in (0.4, 1.4, 2.5, 3.6, 4.7, 5.6):
        L.shape(oval(-1 + math.cos(a) * 11.500, -16 + math.sin(a) * 11.500, 1.8, 1.8), 'cream', 0.8, form='dome', line=0.3, clip=k)


@pic('rabbit_body', -22, -26, 20, 3, 47)
def _(L):
    wool(L, -16, -9, 5.6, 5.4, 'cloud', 0.8, 9, 0.6)
    wool(L, 0, -11.500, 15, 11.500, 'linen', 0.72, 13)
    L.shape(oval(-5, -2, 8, 3.4), 'linen', 0.8, form='dome', line=0.6)
    L.shape(oval(11, -1.400, 5, 2.4), 'linen', 0.84, form='dome', line=0.55)


@pic('rabbit_head', -12, -36, 14, 12, 48)
def _(L):
    for q, t in (('M-4 -7Q-11 -26 -5 -33Q2 -28 2 -8Z', 0.6), ('M2 -7Q0 -27 8 -33Q12 -24 8 -7Z', 0.74)):
        L.shape(q, 'linen', t, line=0.7, form='column')
    L.shape('M4 -10Q3 -24 7.400 -28Q9 -20 6.600 -10Z', 'blossom', 0.6, line=0, a=0.85)
    d = hewn('M-9 -1Q-9 -10 1 -11Q10 -11 12 -2Q12 6 3 8Q-8 8 -9 -1Z', 0.05, 0.3)
    L.shape(d, 'linen', 0.76, form='dome', line=0.75)
    L.shape(oval(6, -1.600, 1.9, 2.2), 'ink', 0.1, line=0)
    L.shape(oval(6.7, -2.500, 0.7, 0.7), 'cloud', 1, line=0)
    L.shape(oval(11.300, 0.600, 1.6, 1.2), 'radish', 0.6, line=0.3)
    L.shape(oval(4, 3, 2.2, 1.4), 'radish', 0.7, line=0, a=0.5)
    L.stroke('M10.800 2Q9.600 4.400 7.400 3.800', 'walnut', 0.2, 0.7, 0.9)


# ---------- the everfig ----------
@pic('tree', -96, -156, 96, 4, 49)
def _(L):
    grown_tree(L, 0, 0, 158, 100, 56, 17, lean=4)
    for i in range(3):
        moss(L, -13 + i * 8, 0, 12, 0.8)


@pic('tub', -30, -26, 30, 3, 50)
def _(L):
    """a tree on a raft stands in a tub"""
    L.shape(oval(0, -21, 25, 4), 'soil', 0.4, line=0.5)
    d = 'M-28 -21Q0 -15 28 -21L23 0Q0 4 -23 0Z'
    L.shape(d, 'oak', 0.52, form='column', line=0.9, grain=90)
    k = L.mask(d)
    for x in (-19, -11, -3, 5, 13, 21):
        L.stroke(f'M{x * 1.1} -20L{x * 0.9} 1', 'walnut', 0.16, 0.7, 0.7, False)
    for y in (-15, -5):
        L.shape(f'M-30 {y}Q0 {y + 6} 30 {y}V{y + 3.400}Q0 {y + 9.400} -30 {y + 3.400}Z', 'brass', 0.52, form='column', line=0.5, clip=k)


# ---------- two crops that the game does not have yet, in the four stages of the others ----------
def wheat_ear(L, x, y, a, ripe):
    m = 'gold' if ripe else 'lettuce'
    for i in range(5):
        for s in (-1, 1):
            q = math.radians(a)
            u = i * 3
            leaf(L, x + math.sin(q) * u, y - math.cos(q) * u, 5.4, a + s * 30, m, 0.5 + 0.07 * s + 0.03 * i, 0.44)
    leaf(L, x + math.sin(math.radians(a)) * 14, y - math.cos(math.radians(a)) * 14, 6, a, m, 0.68, 0.36)
    for s in (-14, 0, 14):
        q = math.radians(a + s)
        L.stroke(f'M{x + math.sin(q) * 14} {y - math.cos(q) * 14}l{math.sin(q) * 9} {-math.cos(q) * 9}', m, 0.76, 0.5, 0.9)


for i, h in enumerate((9, 18, 27, 32)):

    @pic(f'wheat_{i}', -27, -66, 27, 1, 51)
    def _(L, i=i, h=h):
        m = 'gold' if i == 3 else 'leaf_green'
        for j in range((3, 6, 6, 6)[i]):
            x = -13 + j * (13 if i == 0 else 5.2)
            a = (x / 13) * 9 + R(L, -3, 3)
            t = h * R(L, 0.86, 1.06)
            q = math.radians(a)
            X, Y = x + math.sin(q) * t, -math.cos(q) * t
            L.stroke(f'M{x} 0L{X} {Y}', m, 0.42, 1.5, 1, False)
            for s in (-1, 1):
                leaf(L, x + math.sin(q) * t * 0.35, Y * 0.35, min(13, h * 0.5), a + s * R(L, 24, 40), m, 0.44 + 0.1 * s, 0.17, 'long')
            if i > 1:
                wheat_ear(L, X, Y, a, i == 3)


for i, h in enumerate((8, 19, 32, 38)):

    @pic(f'sunflower_{i}', -21, -64, 21, 1, 52)
    def _(L, i=i, h=h):
        stem(L, (0, 0), (1.6, -h * 0.5), (0, -h), 3 if i > 1 else 2, 'leaf_green', 0.4)
        for j in range((2, 3, 4, 4)[i]):
            t = 0.2 + 0.5 * j / max(1, (2, 3, 4, 4)[i] - 1)
            leaf(L, 0.4, -h * t, (8, 12, 16, 18)[i] * (1.1 - 0.3 * t), (1 if j % 2 else -1) * (74 - 26 * t), 'leaf_green', 0.42 + 0.14 * (j % 2), 0.36, 'round')
        if i == 2:
            for a in (-40, -14, 14, 40):
                leaf(L, 0, -h + 1, 9, a, 'lettuce', 0.5, 0.4)
            L.shape(oval(0, -h - 4, 4.4, 4.4), 'lettuce', 0.5, form='dome', line=0.5)
            for a in (-18, 0, 18):
                leaf(L, 0, -h - 4, 7, a, 'gold', 0.6, 0.3)
        if i == 3:
            sunflower(L, 0, -h - 7, 1)


def sunflower(L, x, y, k):
    for r, n, v in ((14.5, 15, 0.5), (12, 13, 0.7)):
        for j in range(n):
            leaf(L, x, y, r * k, j * 360 / n + (12 if n == 13 else 0), 'gold', v + 0.06 * math.sin(j), 0.3)
    L.shape(oval(x, y, 6.6 * k, 6.6 * k), 'walnut', 0.44, form='dome', line=0.6)
    for j in range(26):
        q, r = j * 2.4, math.sqrt(j / 26) * 5.8 * k
        L.shape(oval(x + math.cos(q) * r, y + math.sin(q) * r, 0.7, 0.7), 'oak_light', 0.5 + 0.3 * (j % 2), line=0)


# ---------- goods, as large as the icons of the game (32 units) ----------
def good(n):
    return pic('i_' + n, -16, -16, 16, 16, 60, 1.22)


good('compost')(lambda L: sack(L, 0, 3, 1.18))


@good('wheat')
def _(L):
    for x, a in ((-4, -20), (4, 20), (0, 0)):
        L.stroke(f'M0 14L{x * 1.3} -2', 'yellow', 0.4, 1.6, 1, False)
        wheat_ear(L, x * 1.3, 1, a, True)
    rope(L, 'M-4 6Q0 8 4 6', 2.4)


good('sunflower')(lambda L: sunflower(L, 0, 0, 1))


@good('fig')
def _(L):
    leaf(L, 1, -7, 11, 56, 'leaf_green', 0.52, 0.5)
    d = 'M0 -13Q2 -8 7 -3Q13 4 9 10Q5 15 0 14.500Q-6 15 -10 10Q-13 4 -7 -3Q-2 -8 0 -13Z'
    L.shape(d, 'plum', 0.46, form='dome', line=0.85, grain=80)
    plump(L, d, 0, 5, 10, '#e8a0c0', 0.7)
    for q in (-5, 0, 5):
        L.stroke(f'M{q * 0.3} -8Q{q * 1.5} 2 {q} 12', 'plum', 0.86, 0.6, 0.5)


def bottle(L, m, cork='oak_light'):
    d = 'M-3.500 -10H3.500V-6Q9 -3 9 3V11Q9 14 6 14H-6Q-9 14 -9 11V3Q-9 -3 -3.500 -6Z'
    L.shape(d, m, 0.6, form='column', line=0.85)
    L.shape('M-9 1Q0 3 9 1V11Q9 14 6 14H-6Q-9 14 -9 11Z', m, 0.44, line=0, a=0.6)
    L.stroke('M5.800 1V10', 'cloud', 1, 1.6, 0.8)
    L.shape(rect(-3, -14.500, 6, 5.4), cork, 0.6, form='column', line=0.6)
    L.shape(rect(-6, 3.500, 9.500, 6.500), 'paper', 0.76, line=0.4)


@good('oil')
def _(L):
    bottle(L, 'gold')
    L.shape(oval(-1.200, 6.700, 2.2, 2.2), 'gold', 0.6, line=0.3)


@good('juice')
def _(L):
    bottle(L, 'radish')
    L.shape(oval(-1.200, 6.700, 2.2, 2.2), 'plum', 0.6, line=0.3)


@good('butter')
def _(L):
    L.shape('M-14 6H14L10 12H-10Z', 'glaze', 0.7, form='roll', line=0.75)
    L.shape('M-10 -2L-5 -8H12L9 -2Z', 'gold', 0.9, line=0.7)
    L.shape('M-10 -2H9V7H-10Z', 'gold', 0.72, line=0.75)
    L.shape('M9 -2L12 -8V1L9 7Z', 'gold', 0.5, line=0.7)
    L.shape('M-4 -2V-7.500L2 -8V-2Q0 1 -4 -2Z', 'cream', 0.96, line=0.3)


@good('jam')
def _(L):
    jar(L, -9, 14, 18, 25, 'radish', 'red_cloth')


@good('milk')
def _(L):
    d = 'M-4 -10H4V-6Q9 -3 9 2V12Q9 14 7 14H-7Q-9 14 -9 12V2Q-9 -3 -4 -6Z'
    L.shape(d, 'cloud', 0.8, form='column', line=0.85)
    L.shape(rect(-5, -13.500, 10, 4.500), 'blue', 0.6, form='roll', line=0.6)
    L.shape(rect(-9, 3, 18, 5), 'sky', 0.5, line=0.3, clip=L.mask(d))


@good('slime')
def _(L):
    d = 'M-13 12Q-15 3 -8 0Q-8 -9 1 -10Q9 -9 9 0Q15 3 13 12Q0 15 -13 12Z'
    L.shape(d, 'gem', 0.6, form='dome', line=0.8, a=0.94)
    plump(L, d, 0, 3, 11, '#d8fff0', 0.9)
    for x, y, r in ((-5, 6, 2), (4, 2, 1.6), (7, 9, 1.4)):
        L.shape(oval(x, y, r, r), 'gem', 0.95, line=0.2)


@good('soap')
def _(L):
    L.shape(hewn('M-13 0Q-13 -5 -8 -6H8Q13 -5 13 0V7Q12 11 7 11H-7Q-12 11 -13 7Z', 0.1, 0.3), 'wisteria', 0.66, form='dome', line=0.8)
    L.shape(oval(0, 1.500, 7, 3.4), 'wisteria', 0.86, line=0.4)
    for x, y, r in ((-7, -9, 3.4), (1, -11, 2.4), (7, -9, 3)):
        L.shape(oval(x, y, r, r), 'sky', 0.86, form='dome', line=0.45, a=0.85)


@good('wool')
def _(L):
    d = oval(0, 2, 12, 11.500)
    L.shape(d, 'linen', 0.62, form='dome', line=0.85)
    k = L.mask(d)
    for i in range(-4, 5):
        L.shade(f'M{i * 3 - 9} -12Q{i * 3 + 3} 0 {i * 3 - 5} 15', 0.4, 0.5, width=0.7, clip=k)
    for i in range(4):
        L.shade(f'M-12 {i * 4 - 6}Q0 {i * 4 - 11} 12 {i * 4 - 4}', 0.4, 0.45, width=0.7, clip=k)
    L.stroke('M8 11Q14 15 15 10', 'linen', 0.4, 1.4, 1, False)
    plump(L, d, 0, 2, 11)


@good('cloth')
def _(L):
    for i, m in enumerate(('teal', 'cream', 'red_cloth')):
        y = 11 - i * 7
        L.shape(f'M-12 {y - 6}Q-14 {y - 3} -12 {y}H11Q14 {y} 14 {y - 3}Q14 {y - 6} 11 {y - 6.500}Z', m, 0.6, form='roll', line=0.75)
        L.stroke(f'M9 {y - 3}Q12 {y - 4} 11 {y - 1.400}', m, 0.1, 0.8, 0.8)


# ---------- the long table of a Cook, in three levels, measured from the middle of its three places: chairs behind, then the guests, then the table ----------
def chair(L, x):
    """seen from the front, over the edge of the table: two posts and a slat"""
    L.shade(oval(x, 0, 12, 1.8), 1.2, 0.35)
    for s in (-1, 1):
        plank(L, x + s * 10 - 1.7, -48, 3.4, 49, 'walnut', 0.44, line=0.65)
        L.shape(oval(x + s * 10, -48.6, 2.3, 1.9), 'oak_light', 0.62, form='dome', line=0.45)
    plank(L, x - 9, -45, 18, 5, 'oak', 0.54, line=0.6)
    plank(L, x - 9, -36, 18, 4, 'oak', 0.48, line=0.6)
    L.shape(f'M{x - 12} -19H{x + 12}L{x + 10} -15.5H{x - 10}Z', 'oak', 0.56, line=0.6)


def checks(L, x0, x1, y0, drop, seed_edge=6):
    """a cloth in red and white squares, hanging in soft points"""
    n = max(2, round((x1 - x0) / 13))
    w = (x1 - x0) / n
    d = f'M{x0} {y0}H{x1}V{y0 + drop}' + ''.join(f'Q{x1 - (i + 0.5) * w} {y0 + drop + 5} {x1 - (i + 1) * w} {y0 + drop}' for i in range(n)) + 'Z'
    L.shape(d, 'linen', 0.8, line=0.75)
    k = L.mask(d)
    q = 6.5
    i = 0
    x = x0
    while x < x1:
        L.shape(rect(x, y0, q, drop + 6), 'red_cloth', 0.56, line=0, a=0.62, clip=k)
        x += q * 2
    for j in range(int(drop / q) + 1):
        if j % 2 == 0:
            L.shape(rect(x0, y0 + j * q * 0.8, x1 - x0, q * 0.8), 'red_cloth', 0.56, line=0, a=0.62, clip=k)
    L.shade(rect(x0 - 2, y0 - 1, x1 - x0 + 4, 3.6), 1.4, 0.35, clip=k)


@pic('long1_back', -72, -56, 72, 3, 111)
def _(L):
    chair(L, -6)


@pic('long1_front', -72, -56, 72, 3, 112)
def _(L):
    """one small table, one chair"""
    L.shade(oval(0, 0, 27, 2.2), 1.5, 0.4)
    for x in (-24, 20):
        plank(L, x, -22, 4.6, 23, 'oak', 0.5, line=0.75)
    plank(L, -29, -26, 58, 5.4, 'oak_light', 0.64, line=0.85)
    checks(L, -15, 15, -26.6, 15)


for n in (2, 3):

    @pic(f'long{n}_back', -72, -100, 72, 3, 113)
    def _(L, n=n):
        for x in (-47, -6, 35):
            chair(L, x)
        if n == 3:
            # two posts for the lanterns, and the copper hood of a cook on each
            for s in (-1, 1):
                plank(L, s * 66 - 2.2, -90, 4.4, 91, 'walnut', 0.5, line=0.75)
                L.shape(f'M{s * 66 - 5} -90L{s * 66} -97L{s * 66 + 5} -90Z', 'copper', 0.6, line=0.7)

    @pic(f'long{n}_front', -72, -100, 72, 3, 114)
    def _(L, n=n):
        L.shade(oval(0, 0, 64, 2.4), 1.6, 0.4)
        for a, b in ((-58, -44), (-44, -58), (44, 58), (58, 44)):
            L.stroke(f'M{a} -23L{b} -1', 'walnut', 0.12, 5.4, 1, False)
            L.stroke(f'M{a} -23L{b} -1', 'oak', 0.52, 3.8, 1)
        L.stroke('M-51 -9H51', 'walnut', 0.12, 4.6, 1, False)
        L.stroke('M-51 -9H51', 'oak', 0.46, 3.2, 1)
        plank(L, -66, -26, 70, 5.6, 'oak_light', 0.64, line=0.85)
        plank(L, 3, -26, 63, 5.6, 'pine', 0.62, line=0.85)
        if n == 2:
            for x in (-47, -6, 35):
                checks(L, x - 11, x + 11, -26.6, 13)
        else:
            checks(L, -60, 60, -26.6, 15)
            # a copper tray at each end, held out to the pots
            for s in (-1, 1):
                L.shape(f'M{s * 57} -30H{s * 71}Q{s * 71} -26 {s * 67} -25.5H{s * 60}Q{s * 57} -26 {s * 57} -30Z', 'copper', 0.58, form='roll', line=0.75)


# ---------- the cargo boom of a Trader, in three levels, measured from the middle of its two places: a mast at the left, an arm, and a net that hangs from it ----------
for n in (1, 2, 3):

    @pic(f'boom{n}_back', -48, -100, 48, 3, 121)
    def _(L, n=n):
        end = 24 if n == 1 else 42
        L.shade(oval(-28, 0, 16, 2.2), 1.5, 0.4)
        # the pole of the flag, thin, up over the gutter
        L.shape(rect(-29.4, -95, 2.8, 40), 'oak_light', 0.6, form='column', line=0.55)
        L.shape(oval(-28, -95.600, 2.8, 2.6), 'brass', 0.66, form='dome', line=0.5)
        # the foot: two struts on a beam
        for x in (-41, -15):
            L.stroke(f'M{x} -2L-28 -23', 'walnut', 0.12, 5.6, 1, False)
            L.stroke(f'M{x} -2L-28 -23', 'oak', 0.5, 4, 1)
        plank(L, -44, -5, 32, 6, 'walnut', 0.46, line=0.75)
        w = 6 if n == 1 else 8
        L.shape(rect(-28 - w / 2, -60, w, 59), 'oak' if n < 3 else 'walnut', 0.56, form='column', line=0.85, grain=1)
        # the arm, and what holds it up
        L.stroke(f'M-28 -38L{end * 0.36} -54', 'walnut', 0.12, 4.8, 1, False)
        L.stroke(f'M-28 -38L{end * 0.36} -54', 'oak', 0.52, 3.2, 1)
        plank(L, -36, -58, end + 38, 5 if n == 1 else 6, 'oak_light', 0.62, line=0.85)
        m = 'rope' if n == 1 else 'iron' if n == 2 else 'copper'
        for y in (-59, -43) if n > 1 else (-59,):
            if n == 1:
                rope(L, 'M-33 -57L-23 -52M-33 -52L-23 -57', 2)
            else:
                L.shape(rect(-33.5, y, 11, 5.4), m, 0.56, form='column', line=0.6)
                nail(L, -28, y + 2.7, 0.9)
        if n > 1:
            # a winch on the mast
            L.shape(ring_(-28, -29, 7, 7), m, 0.56, form='dome', line=0.75)
            for q in range(4):
                a = q * math.pi / 2 + 0.5
                L.shape(oval(-28 + math.cos(a) * 7.6, -29 + math.sin(a) * 7.6, 1.7, 1.7), 'oak_light', 0.7, form='dome', line=0.4)
            L.stroke('M-25 -35L10 -51', 'linen', 0.5, 1.2, 1)
        x = 10 if n == 1 else 15
        L.shape(ring_(x, -50, 3.6, 3.8), 'iron' if n < 3 else 'copper', 0.52, form='dome', line=0.6)
        if n == 3:
            # the copper mouth: it leans into the gutter that runs above, and drops what was ordered into the net
            L.shape('M-3 -66Q15 -62 33 -66L25 -50V-44H5V-50Z', 'copper', 0.56, form='column', line=0.95)
            L.shape(oval(15, -66, 18.4, 3.4), 'copper', 0.8, line=0.7)
            L.shape(oval(15, -65.700, 15.6, 2.3), 'walnut', 0.2, line=0.3)
            L.stroke('M5 -47H25', 'copper', 0.88, 1.3, 0.9, False)


def sling(L, r, deep, front):
    """a cargo net under a ring of rope, measured from the middle of the ring; it hangs from two cords"""
    if not front:
        net_back(L, r, deep)
        return
    for x in (-r * 0.96, r * 0.96):
        cord(L, f'M0 -14L{x:.1f} 0', 0.6, 1.7)
    net_front(L, r, deep, ())


for n, r, deep in ((1, 15, 23), (2, 27, 29)):

    @pic(f'sling{n}_back', -32, -17, 32, 33, 122)
    def _(L, r=r, deep=deep):
        sling(L, r, deep, False)

    @pic(f'sling{n}_front', -32, -17, 32, 33, 123)
    def _(L, r=r, deep=deep):
        sling(L, r, deep, True)


@pic('flag', -2, -11, 34, 13, 124)
def _(L):
    """linen with a red hem; the page puts on it what was ordered"""
    d = 'M0 -10Q9 -7.600 16 -9.600Q24 -11.400 33 -8.600Q30.500 1 33 10.400Q24 7.800 16 9.800Q9 11.600 0 9.200Z'
    L.shape(d, 'linen', 0.76, line=0.85)
    k = L.mask(d)
    for e, y in ((-1, -9.4), (1, 9)):
        L.shape(f'M0 {y - 1.4}Q9 {y + 0.9} 16 {y - 1}Q24 {y - 2.8 * -e * -1} 33 {y + 0.4}V{y + 3}Q24 {y + 0.4} 16 {y + 1.8}Q9 {y + 3.4} 0 {y + 1.6}Z', 'red_cloth', 0.56, line=0, clip=k)


@pic('port', -120, -84, 120, 4, 125)
def _(L):
    """a small town on the edge of the sea, far away: it comes nearer when somebody waits there for an order"""
    L.shape('M-118 2Q-104 -20 -72 -26Q-40 -52 -6 -46Q30 -56 60 -32Q96 -24 118 2Z', 'leaf_green', 0.5, line=0.6)
    for _ in range(46):
        x = R(L, -92, 94)
        y = R(L, -34, -12) + abs(x) * 0.12
        L.shape(oval(x, y, R(L, 5, 10), R(L, 3.4, 6.4)), 'leaf_green', R(L, 0.4, 0.74), form='dome', line=0.25)
    L.shape(hewn('M-119 3L-108 -8Q-60 -12 0 -9Q60 -12 108 -8L119 3Z', 0.06, 0.3), 'stone', 0.6, line=0.7)
    houses = ((-78, -9, 22, 17, 'red_cloth', 'cream'), (-52, -10, 19, 24, 'teal', 'linen'), (-28, -24, 21, 17, 'red_cloth', 'cream'), (-6, -9, 24, 20, 'slate', 'cream'), (20, -25, 19, 18, 'teal', 'linen'), (40, -10, 23, 21, 'red_cloth', 'cream'))
    for x, y, w, h, roof, wall in sorted(houses, key=lambda q: q[1]):
        L.shape(rect(x - w / 2, y - h, w, h), wall, 0.66, line=0.6)
        L.shape(f'M{x - w / 2 - 3} {y - h + 1}L{x - w / 4} {y - h - 9}H{x + w / 4}L{x + w / 2 + 3} {y - h + 1}Z', roof, 0.54, line=0.65)
        for q in (-w * 0.24, w * 0.24):
            L.shape(rect(x + q - 2, y - h + 5, 4, 5), 'yellow', 0.72, line=0.4)
        L.shape(rect(x - 2, y - 7, 4.4, 7), 'walnut', 0.36, line=0.4)
    # the light at the end of the mole
    L.shape('M80 -6L83 -54H93L96 -6Z', 'cream', 0.72, form='column', line=0.7)
    k = L.mask('M80 -6L83 -54H93L96 -6Z')
    for y in (-46, -28):
        L.shape(rect(78, y, 20, 9), 'red_cloth', 0.56, form='column', line=0, clip=k)
    L.shape(rect(83.5, -63, 9, 9), 'yellow', 0.8, line=0.55)
    L.shape('M81 -63L88 -72L95 -63Z', 'red_cloth', 0.52, line=0.65)
    # a quay, and a boat that has come in
    plank(L, -100, -5, 172, 4.5, 'oak', 0.52, line=0.6)
    for x in range(-96, 72, 21):
        plank(L, x, -3, 3.4, 7, 'walnut', 0.44, line=0.45)


# ---------- what a building grows, and what Tobi asks for ----------
@pic('table', -4, -62, 96, 2, 80)
def _(L):
    """the stall at level 1: a folding table with a cloth"""
    L.shade(oval(46, 0, 42, 2.2), 1.6, 0.4)
    for a, b in ((14, 34), (34, 14), (58, 78), (78, 58)):
        L.stroke(f'M{a} -27L{b} -1', 'walnut', 0.12, 5.4, 1, False)
        L.stroke(f'M{a} -27L{b} -1', 'oak', 0.52, 3.8, 1)
    plank(L, 0, -31, 92, 6, 'oak_light', 0.64, line=0.85)
    d = 'M20 -32H72V-13Q66 -9 61 -13Q56 -9 51 -13Q46 -9 41 -13Q36 -9 31 -13Q26 -9 20 -13Z'
    L.shape(d, 'linen', 0.62, line=0.75)
    k = L.mask(d)
    for x in (26, 40, 54, 68):
        L.shape(rect(x - 2.500, -32, 5, 24), 'red_cloth', 0.6, line=0, clip=k)
    L.shade(rect(18, -33, 56, 5), 1.6, 0.35, clip=k)


@pic('board', -18, -50, 18, 2, 81)
def _(L):
    """the board of a harbour: one thing that is wanted there (the page puts it on)"""
    L.shade(oval(0, 0, 15, 2), 1.2, 0.4)
    for a, b in ((-9, -14), (9, 14)):
        L.stroke(f'M{a} -40L{b} -1', 'walnut', 0.12, 5, 1, False)
        L.stroke(f'M{a} -40L{b} -1', 'oak', 0.52, 3.4, 1)
    L.shape(rect(-16, -46, 32, 32), 'oak_light', 0.6, form='roll', line=0.85)
    L.shape(rect(-12.500, -42.500, 25, 25), 'slate', 0.24, line=0.6)
    L.shape(rect(-17, -13, 34, 3.500), 'oak', 0.6, line=0.6)
    L.shape(rect(3, -14.800, 7, 2.2), 'cloud', 0.9, line=0.35)


@pic('moss', -30, -58, 30, 3, 82)
def _(L):
    """the moss garden: a wet stone basin under ferns, where a sea snail likes to live"""
    L.shade(oval(0, 0, 27, 2.2), 1.4, 0.4)
    for x, h, b, v in ((-19, 34, -9, 0.36), (-12, 41, -3, 0.46), (-4, 36, 4, 0.4), (9, 40, 6, 0.46), (17, 33, 10, 0.38)):
        L.stroke(f'M{x} -14Q{x} {-14 - h * 0.7} {x + b} {-14 - h}', 'leaf_green', v, 1.5, 1)
        for i in range(9):
            t = 0.2 + i * 0.09
            px, py = x + b * t * t, -14 - h * t
            for e in (-1, 1):
                w = 8 - i * 0.7
                L.shape(f'M{px} {py}Q{px + e * w * 0.5} {py - 4.5} {px + e * w} {py - 1.5}Q{px + e * w * 0.5} {py + 1} {px} {py}Z', 'leaf_green', v + 0.12 + 0.05 * (i % 2), line=0.35)
    d = hewn('M-27 -15H27L23 0Q0 3 -23 0Z', 0.08, 0.3)
    L.shape(d, 'stone', 0.58, line=0.9)
    k = L.mask(d)
    for x in (-13, 1, 14):
        L.stroke(f'M{x} -14Q{x + 2} -7 {x - 1} 1', 'stone', 0.3, 0.7, 0.8)
    L.shape(oval(0, -15, 26, 4.2), 'sea', 0.6, line=0.55)
    L.stroke('M-15 -15.500H-4M4 -14.300H12', 'cloud', 1, 0.9, 0.7)
    for x, y, rx, ry in ((-20, -16, 8, 5), (20, -16, 8, 5)):
        L.shape(oval(x, y, rx, ry), 'leaf_green', 0.56, form='dome', line=0.7)
        for i in range(16):
            a, r = R(L, 0, 6.28), R(L, 0, 1)
            L.shape(oval(x + math.cos(a) * rx * r, y - 1 + math.sin(a) * ry * r, 1.3, 1), 'leaf_green', R(L, 0.6, 0.92), line=0)


@pic('hutch', -26, -84, 26, 2, 83)
def _(L):
    """the rabbit's loft: a small house on legs, with a ramp"""
    L.shade(oval(0, 0, 22, 2.2), 1.4, 0.4)
    for x in (-18, 13):
        plank(L, x, -40, 5, 41, 'walnut', 0.5, line=0.7)
    for i, x in enumerate(range(-20, 20, 8)):
        plank(L, x, -62, 8, 25, 'cream', 0.62 + 0.05 * (i % 2), line=0.6)
    L.shape('M-9 -37V-49Q-9 -56 0 -56Q9 -56 9 -49V-37Z', 'walnut', 0.18, line=0.8)
    for x in range(-7, 8, 5):
        L.stroke(f'M{x} -37Q{x + 2} -41 {x + 3} -42', 'yellow', 0.7, 1.3, 1)
    plank(L, -24, -39, 48, 5, 'oak_light', 0.62, line=0.8)
    L.shape('M-26 -60L0 -83L26 -60L21 -56.500L0 -74L-21 -56.500Z', 'red_cloth', 0.54, form='roll', line=0.9)
    L.shape(oval(0, -64, 3.4, 3.4), 'sky', 0.6, form='dome', line=0.7)


@pic('stack', -36, -30, 36, 3, 84)
def _(L):
    """what Tobi will need, lying ready the evening before"""
    L.shade(oval(0, 0, 32, 2.4), 1.6, 0.42)
    for x, y in ((-24, -6), (-11, -6), (2, -6), (-17.500, -17), (-4.500, -17)):
        L.shape(oval(x, y, 6.8, 6.4), 'oak_light', 0.66, form='dome', line=0.85)
        L.stroke(oval(x, y, 3.8, 3.6), 'oak', 0.4, 0.8, 0.9)
        L.shape(oval(x, y, 1.1, 1.1), 'oak', 0.4, line=0)
    for i in range(3):
        plank(L, 9 + i, -5.500 - i * 5.500, 24 - i * 2, 5.200, 'pine' if i % 2 else 'oak_light', 0.6, line=0.7)
    d = 'M12 -17H28L27 -25H13Z'
    L.shape(d, 'red_cloth', 0.56, form='roll', line=0.8)
    L.stroke('M15 -25Q20 -33 25 -25', 'iron', 0.5, 1.8, 1, False)


def bar(L, m, v):
    """a cast bar, seen from above its long side"""
    L.shape('M-15 9L-10 -2H11L15 9V12H-15Z', m, v - 0.12, form='roll', line=0.85)
    L.shape('M-10 -2L-7 -8H8L11 -2Z', m, v + 0.2, line=0.75)
    L.shape('M-15 9L-10 -2H11L15 9Z', m, v, line=0.7)
    L.stroke('M-8 1H5', 'cloud', 0.95, 1.4, 0.7)


for n, m, v in (('copper', 'copper', 0.6), ('iron', 'iron', 0.56), ('silver', 'cloud', 0.62)):
    good(n)(lambda L, m=m, v=v: bar(L, m, v))


@good('stone')
def _(L):
    for x, y, w, h, v in ((-6, 12, 18, 14, 0.5), (8, 13, 15, 11, 0.42), (1, 2, 16, 12, 0.6)):
        L.shape(hewn(f'M{x - w / 2} {y}L{x - w * 0.42} {y - h * 0.7}L{x - w * 0.1} {y - h}L{x + w * 0.36} {y - h * 0.8}L{x + w / 2} {y - h * 0.1}L{x + w * 0.4} {y}Z', 0.08, 0.25), 'stone', v, form='dome', line=0.85)
        L.stroke(f'M{x - w * 0.3} {y - h * 0.62}L{x - w * 0.05} {y - h * 0.84}', 'cloud', 0.9, 1, 0.6)


@good('gem')
def _(L):
    L.shape('M-9 -10H9L14 -3L0 13L-14 -3Z', 'blossom', 0.5, line=0.9)
    L.shape('M-9 -10H9L5 -3H-5Z', 'blossom', 0.82, line=0.5)
    L.shape('M-5 -3H5L0 13Z', 'blossom', 0.66, line=0.5)
    L.shape('M-14 -3L-9 -10L-5 -3Z', 'blossom', 0.7, line=0.5)
    L.stroke('M-7 -7.500H1', 'cloud', 1, 1.3, 0.9)


# ---------- the hold of the boat, cut open: the round hole where the goods come in, a rail under the deck, a window, the ladder down, and the shelf ----------
def _hatch_ladder(L, x):
    """the ladder from the deck, with daylight falling through the hatch"""
    L.glow(f'M{x - 13} 8H{x + 13}L{x + 25} 76H{x - 25}Z', 5, 0.5, '#fff3c4', L.a)
    for q in (-9, 7):
        plank(L, x + q, 4, 3.4, 73, 'oak_light', 0.7, line=0.75)
    for y in range(15, 74, 10):
        plank(L, x - 7, y, 15, 3, 'oak_light', 0.78, line=0.6)


@pic('hold', -4, -2, 344, 104, 70)
def _(L):
    hull = 'M0 0H344V104H46Q12 96 0 0Z'
    L.shape(hull, 'oak_light', 0.62, line=1, grain=0, reach=40)
    k = L.mask(hull)
    L.shape('M0 82H344V104H0Z', 'red_cloth', 0.5, line=0.7, clip=k, grain=0, reach=40)
    L.shape('M0 99H344V104H0Z', 'teal', 0.4, line=0.6, clip=k)
    room = 'M22 9H344V80H38Q28 60 22 9Z'
    L.shape(room, 'walnut', 0.3, line=1.4)
    q = L.mask(room)
    for i in range(8):
        L.shape(rect(10, 9 + i * 9, 340, 9), 'walnut', 0.42 + R(L, -0.04, 0.04), line=0.35, clip=q, grain=0, reach=30)
    for x in (92, 141, 190, 238):
        plank(L, x, 8, 5, 70, 'oak', 0.5, line=0.65)
    L.shade(rect(22, 9, 322, 6), 4, 0.5, clip=q)
    x = 118
    L.shape(oval(x, 45, 20, 20), 'brass', 0.56, form='dome', line=1)
    for i in range(10):
        a = i * math.pi / 5
        nail(L, x + math.cos(a) * 17.600, 45 + math.sin(a) * 17.600, 1)
    L.stroke(oval(x, 45, 15.300, 15.300), 'walnut', 0.1, 1.2, 1, False)
    L.cut(oval(x, 45, 15, 15))
    L.veil(f'M{x - 11} 51L{x + 3} 31H{x + 9}L{x - 6} 57Z', '#ffffff', 0.22, 1.5, L.mask(oval(x, 45, 15, 15)))
    # the deck above, with the hatch open over the ladder
    plank(L, 14, 3, 190, 7, 'oak', 0.56, line=0.85)
    plank(L, 232, 3, 112, 7, 'oak', 0.56, line=0.85)
    _hatch_ladder(L, 217)
    # the shelf
    for y in (42, 60):
        plank(L, 246, y, 96, 4.4, 'oak_light', 0.68, line=0.75)
    for x in (246, 338):
        plank(L, x, 24, 4.4, 54, 'oak', 0.6, line=0.75)
    plank(L, 34, 76, 310, 6, 'oak', 0.6, line=0.8)
    lantern_hanging(L, 190, 30)
    L.glow(oval(190, 34, 44, 34), 16, 0.4, '#ffbe6a', q * L.a)
    L.glow(oval(60, 40, 40, 34), 18, 0.26, '#ffbe6a', q * L.a)
    # the round hole: a brass ring in the wall
    L.shape(oval(15, 27, 9.6, 13), 'brass', 0.62, form='dome', line=1)
    L.shape(oval(15.6, 27, 6.6, 9.8), 'walnut', 0.1, line=0.9)
    # the rail, a wooden gutter hung from the deck
    for x in (44, 96, 145):
        plank(L, x, 8, 2.6, 16, 'oak', 0.44, line=0.5)
    plank(L, 19, 24, 220, 5.4, 'oak_light', 0.66, line=0.8)
    L.shape('M20 24.6H238V26.4H20Z', 'walnut', 0.2, line=0)


@dish('stew')
def _(L):
    """a deep blue bowl: broth, potato, and a tail of fish over the rim"""
    L.shade(oval(0, 13.6, 12, 1.5), 1, 0.4)
    L.shape('M3 -4Q4 -11 9 -15L14.600 -14.600L12.600 -10.600L14.600 -6.600L9.600 -7Q8 -4 8 -1Z', 'steel', 0.66, form='dome', line=0.6)
    L.stroke('M10 -12L12.800 -13M9.600 -9.600L12.600 -8.600', 'blue', 0.34, 0.7, 0.8, False)
    L.shape(hewn('M-14.600 0L-12 7L-6.600 13.200H6.600L12 7L14.600 0Z', 0.1, 0.27), 'blue', 0.46, form='roll', line=0.5)
    L.shape(oval(0, 0, 14.6, 5), 'blue', 0.62, line=0.5, form='dome')
    L.shape(oval(0, 0.2, 12, 3.8), 'gold', 0.66, line=0.4)
    for x, y in ((-6.6, -0.6), (-0.8, 1), (4.6, -0.4)):
        L.shape(oval(x, y, 3.2, 1.9), 'yellow', 0.86, form='dome', line=0.4)
    for x, y in ((-3.6, -1.8), (2, -1.6), (7.8, 1), (-9, 1)):
        L.shape(oval(x, y, 1.4, 0.7), 'leaf_green', 0.5, line=0.25)


@pic('chute', -14, -6, 30, 104, 72)
def _(L):
    """from the end of the gutter down to the round hole of the hull; its front is open, so that one sees what falls"""
    d = 'M-11 0H11V84Q11 90 17 90H26V102H8Q-11 102 -11 88Z'
    L.shape(d, 'walnut', 0.34, line=0.9, grain=90)
    k = L.mask(d)
    L.shade('M-11 0H-4V104H-11Z', 2, 0.4, clip=k)
    plank(L, -13, -4, 4.6, 92, 'oak_light', 0.66, line=0.8)
    plank(L, 8.600, -4, 4.6, 88, 'oak_light', 0.6, line=0.8)
    L.shape('M-13 87Q-13 104 7 104H27V99.500H8Q-8.400 99.500 -8.400 87Z', 'oak_light', 0.66, line=0.8)
    for y in (12, 44, 74):
        L.shape(rect(-13.6, y, 27.6, 3.4), 'brass', 0.56, form='roll', line=0.6)
        for x in (-11, 11):
            nail(L, x, y + 1.7, 0.8)


@pic('float', -3, -1, 89, 58, 71)
def _(L):
    k = float_barrel(L, 0, 0, 86, 56, 'oak', 0.52)
    for i in range(12):
        x = 6 + i * 6.6
        L.shape(f'M{x - 3} 57Q{x - 3} {50 - R(L, 0, 6)} {x} {48 - R(L, 0, 7)}Q{x + 3} 50 {x + 4} 57Z', 'kelp', R(L, 0.2, 0.5), line=0, a=0.8, clip=k)


def cv(z):
    return cv2.cvtColor(z, cv2.COLOR_RGBA2BGRA)


def shelf(names, wide=2000):
    """lay the pictures in rows"""
    P = {n: ART[n][1]() for n in names}
    x = y = row = 0
    at = {}
    for n in sorted(P, key=lambda n: -P[n].shape[0]):
        h, w = P[n].shape[:2]
        if x + w > wide:
            x, y, row = 0, y + row + 4, 0
        at[n] = (x, y)
        x, row = x + w + 4, max(row, h)
    S_ = np.zeros((y + row, wide, 4), np.uint8)
    for n, (x, y) in at.items():
        h, w = P[n].shape[:2]
        S_[y : y + h, x : x + w] = P[n]
    return S_, at


if __name__ == '__main__':
    only = sys.argv[1:]
    if only:
        z, _ = shelf([n for n in ART if any(n.startswith(q) for q in only)], 1500)
        a = z[..., 3:].astype(np.float32) / 255
        cv2.imwrite('/tmp/flow_art.png', (z[..., 2::-1] * a + np.float32((200, 190, 130)) * (1 - a)).astype(np.uint8))
    else:
        z, at_ = shelf(list(ART))
        cv2.imwrite(os.path.join(HERE, 'flow_art.webp'), cv(z), [cv2.IMWRITE_WEBP_QUALITY, 90])
        rows = [f"  {n}: [{at_[n][0]}, {at_[n][1]}, {', '.join(str(v) for v in ART[n][0])}]," for n in ART]
        with open(os.path.join(HERE, 'flow-art.js'), 'w') as f:
            f.write("/* Written by lab/flow_art.py: where each piece lies on flow_art.webp (x, y in dots) and its corners in units, three dots to a unit */\n'use strict';\nconst FLOW_ART = {\n" + '\n'.join(rows) + '\n};\n')
        print(z.shape, len(ART))
