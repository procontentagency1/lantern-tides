"""THE BREAKWATER. A long arm of granite against the open sea, a lighthouse that has gone dark, and the one who still climbs it every evening.
Its own, that no other place has: THE GREAT LIGHT, white with bands of faded red, and a roof tied down with ropes and stones. Colours: granite grey, lime white, heather, gorse.
python3 art/kit/breakwater.py out.png [name ...] [k=2]

The telescope, the kite, and the fog bell are pictures of their own: js/breakwater.js knows what they do."""

import sys

import town
from town import *
from gullrest import tuft

X0 = 15060  # world x of u = 0; everything here is written in u
ENDS = 15060, 16440
LIGHT_AT = 610  # the middle of the tower
MOLE = {}

ELSEWHERE['h_pell'] = dict(
    x=X0 + 236, w=190, floors=(104,), wall=('cobble', None), base=2, roof=('hip', 74, 'thatch'), roof_=dict(cap='rope'),
    behind=[('stack', 146, 140, 30, 48)],
    open=[('door', 78, 48, 'red_cloth', 'dutch'), ('win', 20, 42, 38, 38, dict(frame='linen', shutters='teal')), ('win', 142, 42, 34, 38, dict(frame='linen', across='lattice'))],
    add=[('tied', 190, 104, 74), ('shingle', 194, 112, 'light'), ('lamp_', 70, 84), ('rods', 6), ('barrels', 150, 1)],
)  # fmt: skip


@part_of_town
def tied(L, w, up, h):
    """the wind here takes roofs: ropes across the thatch, and a stone on every rope"""
    for i in range(7):
        t = (i + 0.5) / 7
        x = -4 + (w + 8) * t
        top = w / 2 + (x - w / 2) * 0.5
        q = R(L, -2, 2)
        L.shade(f'M{top - 1} {-up - h + 5}L{x - 1.6} {-up + 6}L{x + 0.6} {-up + 6}L{top + 1} {-up - h + 5}Z', 1.2, 0.4)
        L.stroke(f'M{top} {-up - h + 4}Q{(top + x) / 2 + q} {-up - h * 0.45} {x} {-up + 5}' + ('' if i in (3, 4) else f'V{-up + 15}'), 'rope', 0.7, 2, 1, False)
        if i in (3, 4):  # over the door they are tied to the beam: nobody walks under a stone
            continue
        L.shade(oval(x - 2, -up + 20, 6, 6), 2, 0.4)
        L.shape(oval(x, -up + 19, 5.6 + q * 0.4, 6.4), 'stone', 0.5 + q * 0.03, form='dome', line=0.7)
        L.stroke(f'M{x - 5} {-up + 18}Q{x} {-up + 21} {x + 5} {-up + 18}', 'rope', 0.62, 1.3, 1, False)
    for e in (0.3, 0.66):
        a = (w / 2 + 8) * (1 - (1 - e) * 0.5) - 4
        L.stroke(f'M{w / 2 - a} {-up - h * (1 - e)}Q{w / 2} {-up - h * (1 - e) + 5} {w / 2 + a} {-up - h * (1 - e)}', 'rope', 0.62, 1.7, 0.95, False)


@part_of_town
def rods(L, x):
    """three rods against the wall, a net, a basket: here one can ask about fish"""
    for i, (a, h, m) in enumerate(((-6, 118, 'oak'), (2, 104, 'cherry'), (9, 124, 'walnut'))):
        L.shade(f'M{x + a - 4} 0L{x + a + 5} {-h}L{x + a + 7} {-h}L{x + a} 0Z', 1.5, 0.35)
        L.stroke(f'M{x + a} 0L{x + a + 9} {-h}', 'walnut', 0.16, 2.8, 1, False)
        L.stroke(f'M{x + a} 0L{x + a + 9} {-h}', m, 0.6, 1.7, 1, False)
        L.stroke(f'M{x + a} -4L{x + a + 1.6} -22', 'oak_light', 0.7, 3.2, 1, False)
        L.shape(oval(x + a + 3.4, -28, 3.2, 3.2), 'brass', 0.6, form='dome', line=0.5)
    d = f'M{x - 14} 1L{x - 17} -16H{x + 12}L{x + 9} 1Z'
    L.shade(shift(d, -3, 2), 2, 0.4)
    L.shape(d, 'rope', 0.56, form='column', line=0.8)
    for j in range(4):
        L.stroke(f'M{x - 16 + j * 0.6} {-13 + j * 4}H{x + 11 - j * 0.6}', 'oak', 0.3, 0.9, 0.8, False)
    L.shape(oval(x - 2.5, -16, 15, 3), 'oak', 0.4, line=0.7)
    for a, m in ((-9, 'red_cloth'), (-2, 'cream'), (5, 'teal')):
        L.shape(oval(x + a, -18, 4.2, 4), m, 0.6, form='dome', line=0.5)


def mole(n, u0, y0, u1, y1, seed=1, size=1.0):
    MOLE[n] = 1
    return piece('mole_' + n, X0 + u0, y0, X0 + u1, y1, seed, size=size)


def alone(n, x0, y0, x1, y1, seed=1):
    """painted round (0, 0), its foot"""
    MOLE[n] = 1
    return piece('mole_' + n, x0, y0, x1, y1, seed, ground=0)


@piece('h_pell', X0 + 186, 372, X0 + 486, 592, 81)
def _(L):
    with at(L, X0 + 236, 0):
        building(L, ELSEWHERE['h_pell'])
        for x in (-34, -22, 66, 134, 196, 210, 226):
            tuft(L, x, 3, R(L, 10, 17), 9, 'sage' if x % 4 else 'leaf_green', 0.45)


@mole('light', LIGHT_AT - 110, 118, LIGHT_AT + 130, 596, 82)
def _(L):
    """the great light: white tower, two bands of a red the salt has eaten, a gallery, and a lamp room with nobody at home"""
    with at(L, X0 + LIGHT_AT, 0):
        top, foot, H = 33, 56, 342
        w = lambda y: foot + (top - foot) * (1 - (1 + y / H) ** 1.25) if y > -H else top  # wide below, slender above
        side = [(-w(y), y) for y in range(0, -H - 1, -19)]
        d = 'M' + 'L'.join(f'{a:.1f} {b}' for a, b in side) + 'L' + 'L'.join(f'{-a:.1f} {b}' for a, b in side[::-1]) + 'Z'
        L.shade(shift(d, -7, 3), 6, 0.26)
        L.shape(d, 'plaster', 0.78, form='column', line=0.95, texture=0.05, mottle=0.1, reach=30)
        k = L.mask(d)
        for y0, y1 in ((-128, -66), (-262, -200)):
            q = f'M-80 {y0}Q0 {y0 + 9} 80 {y0}V{y1}Q0 {y1 + 9} -80 {y1}Z'
            L.shape(q, 'red_cloth', 0.6, form='column', line=0.4, clip=k, texture=0.09, mottle=0.16)
            for i in range(34):  # the salt has been at it
                x, y = R(L, -50, 46), R(L, y0 + 6, y1 + 4)
                L.shape(oval(x, y, R(L, 1, 4), R(L, 0.8, 2.4)), 'plaster', R(L, 0.62, 0.86), line=0, clip=k)
        for j in range(18):  # courses of stone under the lime
            y = -10 - j * 19
            L.stroke(f'M{-w(y)} {y}Q0 {y + 7} {w(y)} {y}', 'slate', 0.5, 0.8, 0.26, False)
            for i in range(4):
                x = -w(y) + (i + 0.5 * (j % 2) + 0.2) * w(y) / 2
                L.stroke(f'M{x} {y + 6}V{y - 13}', 'slate', 0.5, 0.8, 0.2, False)
        L.shade(f'M-70 4V-{H}H-24Q-30 -160 -36 4Z', 15, 0.36, '#6472a6', clip=k)
        L.glow(f'M28 4Q24 -180 20 -{H}H29Q34 -170 42 4Z', 7, 0.5, '#fff6df', k)
        for x, y in ((-3, -156), (6, -290)):  # small deep windows
            L.shape(f'M{x - 11} {y + 26}V{y - 1}Q{x} {y - 13} {x + 11} {y - 1}V{y + 26}Z', 'stone', 0.6, line=0.7)
            L.shape(f'M{x - 7} {y + 23}V{y + 1}Q{x} {y - 7} {x + 7} {y + 1}V{y + 23}Z', 'blue', 0.2, line=0.6)
            L.stroke(f'M{x} {y - 3}V{y + 22}M{x - 7} {y + 11}H{x + 7}', 'linen', 0.7, 1.3, 1, False)
            plank(L, x - 13, y + 24, 26, 4, 'stone', 0.66, veins=False, line=0.6)
        # the foot: granite steps and a door
        for i, (r, h) in enumerate(((78, 9), (68, 9))):
            plank(L, -r, -9 - i * 9, 2 * r, h + 1, 'stone', 0.5 + 0.07 * i, veins=False, form='roll', line=0.75)
        L.shape('M-26 -18V-74Q-26 -100 0 -100T26 -74V-18Z', 'stone', 0.58, line=0.85, texture=0.07)
        for i in range(9):
            a = math.pi * (i + 0.5) / 9
            L.stroke(f'M{math.cos(a) * 18} {-74 - math.sin(a) * 19}L{math.cos(a) * 26} {-74 - math.sin(a) * 26}', 'slate', 0.4, 1, 0.8, False)
        L.shape('M-18 -18V-74Q-18 -92 0 -92T18 -74V-18Z', 'teal', 0.42, line=0.8, grain=88, texture=0.08)
        for x in (-9, 0, 9):
            L.stroke(f'M{x} -18V-90', 'teal', 0.14, 0.9, 0.8, False)
        for y in (-36, -70):
            plank(L, -18, y, 28, 3.4, 'iron', 0.42, veins=False, line=0.5)
        L.shape(oval(12, -52, 2.4, 2.4), 'brass', 0.66, form='dome', line=0.5)
        # the gallery
        y = -H
        L.shape(f'M-{top} {y + 12}L-52 {y - 2}H52L{top} {y + 12}Z', 'stone', 0.44, line=0.8, form='column')
        plank(L, -55, y - 9, 110, 8, 'stone', 0.66, veins=False, form='roll', line=0.85)
        # the lamp room: dark glass, and a great lens asleep
        r = 25
        L.shape(rect(-r, y - 62, 2 * r, 54), 'blue', 0.24, form='column', line=0.8)
        L.shape(f'M-11 {y - 12}V{y - 40}Q-11 {y - 54} 0 {y - 54}T11 {y - 40}V{y - 12}Z', 'glaze', 0.5, form='column', line=0.7)
        for i in range(6):
            L.stroke(f'M-11 {y - 18 - i * 6}Q0 {y - 15 - i * 6} 11 {y - 18 - i * 6}', 'cloud', 0.9, 0.9, 0.6, False)
        g = L.mask(rect(-r, y - 62, 2 * r, 54))
        for a, b in ((-20, 7), (8, 4)):
            L.glow(f'M{a + 14} {y - 62}H{a + 14 + b}L{a + b} {y - 8}H{a}Z', 1, 0.34, '#dff6ff', g)
        for i in range(5):
            plank(L, -r - 2 + i * (2 * r) / 4, y - 63, 4, 55, 'red_cloth', 0.42 + 0.05 * i, veins=False, line=0.6)
        plank(L, -r - 2, y - 38, 2 * r + 4, 3, 'red_cloth', 0.6, veins=False, line=0.5)
        railing(L, -53, 53, y - 30, y - 8, 11)
        # its hat
        L.shape(f'M-33 {y - 60}Q-26 {y - 84} 0 {y - 92}Q26 {y - 84} 33 {y - 60}Q0 {y - 52} -33 {y - 60}Z', 'red_cloth', 0.52, form='dome', line=0.9, texture=0.06)
        h = L.mask(f'M-33 {y - 60}Q-26 {y - 84} 0 {y - 92}Q26 {y - 84} 33 {y - 60}Q0 {y - 52} -33 {y - 60}Z')
        for a in (-18, -6, 6, 18):
            L.stroke(f'M{a * 1.5} {y - 57}Q{a * 1.1} {y - 80} 0 {y - 92}', 'walnut', 0.2, 0.9, 0.6, False)
        L.glow(oval(14, y - 78, 8, 5), 3, 0.5, '#ffe9d0', h)
        L.shape(oval(0, y - 95, 5, 5), 'brass', 0.6, form='dome', line=0.7)
        L.stroke(f'M0 {y - 99}V{y - 112}', 'iron', 0.4, 1.8, 1, False)
        L.shape(f'M-13 {y - 109}L7 {y - 112}L6 {y - 115}L15 {y - 109}L7 {y - 104}L7 {y - 107}Z', 'brass', 0.56, line=0.6)
        for x in (-86, -72, 74, 88, 102):
            tuft(L, x, 3, R(L, 10, 18), 10, 'sage', 0.5)


def rise(u):
    """the kite hill: how high it stands at u"""
    f = lambda c, w, h: h * math.exp(-(((u - c) / w) ** 2))
    return (f(1085, 150, 128) + f(930, 90, 44) + f(1250, 80, 40)) * min(1, max(0, (u - 780) / 90)) * min(1, max(0, (1356 - u) / 70))


@mole('hill', 762, 392, 1380, 596, 83)
def _(L):
    """behind the light the granite wears a coat of turf: heather, gorse, and a path to where the wind is"""
    with at(L, X0, 0):
        P = [(u, -rise(u)) for u in range(776, 1366, 10)]
        d = 'M776 8' + ''.join(f'L{a} {b:.1f}' for a, b in P) + 'L1366 8Z'
        L.shape(d, 'turf', 0.5, line=0, g=0.4, form='dome', texture=0.06, mottle=0.14, reach=34)
        k = L.mask(d)
        L.shade('M770 10V-60Q900 -60 960 -90Q900 -30 880 10Z', 16, 0.34, '#2f5a72', clip=k)
        L.glow('M1100 -126Q1180 -110 1240 -60L1300 -20Q1200 -60 1100 -96Z', 16, 0.5, '#fff0b8', k)
        for x, y, w, h in ((842, 6, 60, 40), (884, 4, 40, 26), (1010, -46, 70, 44), (1056, -40, 40, 24), (1196, -34, 60, 38), (1290, 5, 74, 46), (1334, 7, 44, 28), (1160, 5, 46, 26), (960, 5, 38, 22)):
            boulder(L, x, y, w, h, 'stone', 0.52, line=0.55)
            moss(L, x - w * 0.2, y - h * 0.84, w * 0.44, 1.5)
        # the path: worn pale by feet
        W = [(1120, 6), (1104, -14), (1134, -36), (1108, -60), (1122, -84), (1100, -108), (1092, -124)]
        for i, (a, b) in enumerate(zip(W, W[1:])):
            n = 7
            for q in range(n):
                t = q / n
                x, y = a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t
                r = 13 - 9 * (-y / 124)
                L.shape(oval(x, y, r, r * 0.36), 'canvas', 0.56 + R(L, -0.05, 0.05), line=0, clip=k)
        for i in range(620):
            u = R(L, 782, 1360)
            y = -rise(u) * R(L, 0, 1) ** 0.7 + 4
            if y < 2 and abs(u - 1112) < 12 - y * -0.03:
                continue
            m = ('sage', 'sun_leaf', 'leaf_green', 'lettuce')[int(R(L, 0, 3.99))]
            h = R(L, 6, 14)
            for q in range(3):
                e = u + R(L, -4, 4)
                L.stroke(f'M{e} {y + 1}Q{e + 1} {y - h * 0.6} {e + R(L, 2, 8)} {y - h}', m, R(L, 0.34, 0.78), R(L, 0.9, 1.6), 0.9)
        for i in range(46):  # heather in cushions
            u = R(L, 800, 1346)
            y = -rise(u) * R(L, 0, 0.96) + 2
            if abs(u - 1112) < 20:
                continue
            w = R(L, 7, 15)
            L.shade(oval(u - 1, y + 1, w, 3), 1.6, 0.36)
            for q in range(int(w * 5)):
                e, z = u + R(L, -1, 1) * w, R(L, 0, 1)
                L.stroke(f'M{e} {y - z * w * 0.5}l{R(L, -1, 2)} {-R(L, 3, 6)}', 'wisteria' if q % 3 else 'blossom', R(L, 0.35, 0.8), 1.5, 0.95)
        for u, s in ((828, 1), (912, 0.8), (990, 0.7), (1040, 0.9), (1178, 0.9), (1236, 1.1), (1316, 0.9), (1262, 0.7)):  # gorse
            y = -rise(u) * (0.12 if s >= 0.9 else 0.6) + 3
            leafage(L, u, y - 11 * s, 22 * s, 14 * s, 'deep_leaf', 0.4, 2.6, 1.1, 0.5)
            for q in range(int(80 * s)):
                a, r = R(L, 0, 6.28), math.sqrt(R(L, 0, 1))
                L.shape(oval(u + math.cos(a) * r * 22 * s, y - 12 * s + math.sin(a) * r * 13 * s, 1.7, 1.5), 'yellow', R(L, 0.62, 0.95), line=0)


@mole('wall', 60, 500, 800, 592, 88)
def _(L):
    """the wall that takes the waves, as high as a table, with what a keeper leaves lying about"""
    with at(L, X0, 0):
        for x, w, h in ((78, 60, 44), (128, 46, 34), (470, 60, 40), (512, 40, 30), (716, 56, 42), (764, 60, 34)):
            boulder(L, x + 6, 4, w, h, 'slate', 0.56, line=0.5)
        for x0, x1 in ((84, 250), (420, 552), (672, 786)):
            y = 2
            for j, h in enumerate((13, 12, 11)):
                y -= h
                x = x0 + j * 5
                while x < x1 - j * 5 - 8:
                    w = min(R(L, 22, 44), x1 - j * 5 - x)
                    plank(L, x, y, w - 1, h, 'slate' if R(L, 0, 1) < 0.5 else 'chalk', R(L, 0.44, 0.6), veins=False, form='dome', line=0.6)
                    x += w
            for i in range(int((x1 - x0) / 9)):
                x = R(L, x0 + 12, x1 - 12)
                tuft(L, x, y + 2, R(L, 6, 12), 6, 'sage', 0.5)
            for i in range(5):
                moss(L, R(L, x0 + 10, x1 - 30), R(L, -30, -4), R(L, 12, 26), 1.6)
        for x, y in ((452, 2), (486, 2), (468, -19)):  # lobster pots
            L.shade(oval(x - 3, y, 19, 3), 2, 0.4)
            d = f'M{x - 17} {y}V{y - 9}Q{x - 15} {y - 21} {x} {y - 21}T{x + 17} {y - 9}V{y}Z'
            L.shape(d, 'walnut', 0.24, line=0.7)
            k = L.mask(d)
            for q in range(-22, 24, 5):
                L.shape(f'M{x + q} {y}l1 0l9 -22l-1 0Z', 'rope', 0.62, line=0, clip=k)
            for e in (-16, -1, 14):
                L.stroke(f'M{x + e} {y}V{y - (20 if e == -1 else 10)}', 'oak', 0.6, 2.2, 1, False)
            plank(L, x - 18, y - 3, 36, 4, 'oak', 0.56, line=0.6)
        for i in range(5):  # a coil of rope as thick as an arm
            L.stroke(oval(716, -4 - i * 4, 18 - i * 0.8, 5), 'walnut', 0.2, 5, 1, False)
            L.stroke(oval(716, -4 - i * 4, 18 - i * 0.8, 5), 'rope', 0.6, 3.6, 1, False)
        for x, m in ((752, 'red_cloth'), (770, 'yellow')):
            L.shape(oval(x, -9, 9, 10), m, 0.58, form='dome', line=0.8)
            L.shape(rect(x - 2.5, -23, 5, 6), 'cream', 0.7, line=0.6)


@mole('ground', 0, 556, 1380, 666, 84)
def _(L):
    """granite: long slabs one walks on, a wall down to the water, and stones as big as cows where the sea is loudest"""
    with at(L, X0, 0):
        L.shape('M70 -10H1330V86H70Z', 'slate', 0.34, line=0)

        def row(y, h, a, b, m, v, form=None, x0=84, x1=1302):
            x = x0 + R(L, -20, 0)
            while x < x1:
                w = R(L, a, b)
                e, z = max(x, x0) + 0.7, min(x + w, x1) - 0.7
                if z - e > 6:
                    L.shape(f'M{e + 2} {y + 0.6}H{z - 2}Q{z} {y + 0.6} {z} {y + 2.6}V{y + h - 2.6}Q{z} {y + h - 0.6} {z - 2} {y + h - 0.6}H{e + 2}Q{e} {y + h - 0.6} {e} {y + h - 2.6}V{y + 2.6}Q{e} {y + 0.6} {e + 2} {y + 0.6}Z', m, v + R(L, -0.06, 0.06), form=form, line=0.5, texture=0.08, mottle=0.1)
                x += w

        for y, h in ((-9, 7), (-2, 8), (6, 9)):
            row(y, h, 34, 74, 'chalk', 0.44 + 0.04 * (y > 0))
        L.shade(rect(80, -12, 1230, 8), 3, 0.3)
        for j in range(4):
            row(24 + j * 15, 15, 40, 86, 'slate', 0.6 - 0.06 * j, 'dome')
        L.shade(rect(80, 24, 1230, 9), 3, 0.5)
        row(13, 11, 60, 100, 'chalk', 0.56, 'roll')
        for i in range(700):  # granite glitters a little
            L.stroke(f'M{R(L, 90, 1296)} {R(L, -8, 60)}l1 0.3', 'cloud' if i % 2 else 'ink', 0.8 if i % 2 else 0.3, 0.9, 0.5)
        for i in range(26):
            moss(L, R(L, 100, 1260), R(L, 48, 70), R(L, 24, 50), 1.6)
        for x in (150, 520, 760, 1230):  # iron rings for ships that do not come any more
            L.stroke(oval(x, 38, 5.6, 6.6), 'iron', 0.2, 3, 1, False)
            L.stroke(oval(x, 38, 5.6, 6.6), 'iron', 0.55, 1.5, 1, False)
            L.shape(oval(x, 31, 2.6, 2.4), 'iron', 0.5, form='dome', line=0.5)
        L.shade(rect(80, 62, 1230, 20), 6, 0.45, '#2f5a68')
        Z = []
        for a, b, n in ((8, 116, 15), (1272, 1366, 15)):
            for i in range(n):
                y = 16 + 74 * i / (n - 1) + R(L, -5, 5)
                w = R(L, 34, 62)
                Z.append((y, min(1372 - w / 2, max(w / 2 + 6, R(L, a, b) + (y - 40) * 0.2 * (-1 if a < 500 else 1))), w))
        for y, x, w in sorted(Z):
            boulder(L, x, y, w, w * R(L, 0.62, 0.8), 'chalk' if w < 44 else 'slate', 0.5 + R(L, -0.05, 0.06), wet=max(0, y - 58), line=0.55)
            if y < 60:
                moss(L, x - w * 0.24, y - w * 0.6, w * 0.4, 1.5)
        for i in range(60):
            x = R(L, 100, 1290)
            L.stroke(f'M{x} {R(L, 76, 84)}q8 -3 {R(L, 14, 30)} 0', 'cloud', 0.95, R(L, 1, 2), 0.6)


@alone('scope', -30, -92, 34, 8, 85)
def _(L):
    """a telescope of brass on three legs: made to look for ships, used to look for whales"""
    L.shade(oval(0, 2, 24, 4), 3, 0.4)
    for a in (-17, 2, 18):
        L.stroke(f'M0 -52L{a} 1', 'walnut', 0.18, 5, 1, False)
        L.stroke(f'M0 -52L{a} 1', 'cherry', 0.56, 3.2, 1, False)
    L.shape(oval(0, -54, 6, 5), 'iron', 0.45, form='dome', line=0.7)
    for x0, x1, r, m in ((-25, -8, 4.4, 'brass'), (-9, 10, 6, 'cherry'), (9, 26, 7.6, 'brass')):
        y0, y1 = -58 - x0 * 0.36, -58 - x1 * 0.36
        L.shape(f'M{x0} {y0 - r}L{x1} {y1 - r}L{x1 + r * 0.5} {y1 + r}L{x0 + r * 0.5} {y0 + r}Z', m, 0.6, form='dome', line=0.85)
        L.glow(f'M{x0 + 1} {y0 - r + 1.5}L{x1} {y1 - r + 1.5}L{x1} {y1 - r + 3.4}L{x0 + 1} {y0 - r + 3.4}Z', 0.8, 0.6, '#fff8e0')
    L.shape(oval(28, -67.500, 3.2, 7.8), 'glaze', 0.7, line=0.7)
    L.shape(oval(-25, -49, 2.4, 4.4), 'ink', 0.24, line=0.5)


@alone('bell', -34, -104, 34, 8, 86)
def _(L):
    """the fog bell, in a frame of oak"""
    L.shade(oval(0, 2, 28, 4), 3, 0.4)
    for x in (-24, 19):
        plank(L, x, -84, 6, 85, 'oak', 0.5, line=0.75)
    L.shape('M-32 -82L0 -101L32 -82L28 -77L0 -93L-28 -77Z', 'slate', 0.52, line=0.8)
    plank(L, -26, -78, 52, 6, 'oak', 0.6, line=0.75)
    d = 'M-5 -71Q0 -75 5 -71Q12 -66 12 -50Q13 -40 18 -35H-18Q-13 -40 -12 -50Q-12 -66 -5 -71Z'
    L.shade(shift(d, -3, 3), 2.4, 0.4)
    L.shape(d, 'brass', 0.54, form='column', line=0.9, texture=0.06)
    k = L.mask(d)
    L.stroke('M-13 -43Q0 -40 13 -43M-11 -60Q0 -57 11 -60', 'walnut', 0.3, 1.1, 0.8, False)
    L.shape('M-9 -56Q-2 -60 1 -48L-6 -42Q-12 -46 -9 -56Z', 'teal', 0.6, line=0, clip=k, texture=0.1)
    L.shape(oval(0, -32, 3.4, 3.6), 'iron', 0.45, form='dome', line=0.6)
    L.stroke('M0 -29Q3 -20 0 -10', 'rope', 0.7, 2, 1, False)
    L.shape(oval(0, -8, 2.6, 3), 'rope', 0.6, form='dome', line=0.5)


@alone('kite', -30, -34, 30, 34, 87)
def _(L):
    """two colours of sailcloth on two sticks, mended more than once"""
    Q = ((0, -31), (25, -6), (0, 30), (-25, -6))
    for i, (m, v) in enumerate((('red_cloth', 0.62), ('cream', 0.8), ('red_cloth', 0.54), ('cream', 0.7))):
        a, b = Q[i], Q[(i + 1) % 4]
        L.shape(f'M0 -6L{a[0]} {a[1]}L{b[0]} {b[1]}Z', m, v, line=0.5, texture=0.07)
    L.stroke('M0 -31L25 -6L0 30L-25 -6Z', 'walnut', 0.2, 1.7, 1, False)
    L.stroke('M0 -30V29M-24 -6H24', 'oak', 0.4, 1.8, 1, False)
    L.shape('M7 3L15 1L14 9L8 11Z', 'blue', 0.6, line=0.5)
    L.shape(oval(-9, -13, 3.4, 3.4), 'yellow', 0.76, line=0.45)


ORDER_ = ['hill', 'wall', 'light', 'ground']
SHARP |= {'mole_ground': 1.4, 'mole_hill': 1.5, 'mole_wall': 1.7, 'mole_light': 1.7}


def mole_game():
    """what js/town-art.js says about the Breakwater"""
    L = []
    for n in ('mole_hill', 'mole_wall', 'mole_light', 'h_pell', 'mole_ground'):
        x0, y0, x1, y1 = TOWN[n][0]
        L.append(['town_' + n, x0, y0, x1 - x0, y1 - y0])
    parts = {n: list(TOWN['mole_' + n][0]) for n in MOLE if n not in ORDER_}
    q = ELSEWHERE['h_pell']
    lamps = [[q['x'] + a[1], GROUND - a[2]] for a in q['add'] if a[0] == 'lamp_']
    windows = [[q['x'] + o[1], GROUND - o[2] - o[4], o[3], o[4]] for o in q['open'] if o[0] == 'win']
    return dict(ends=list(ENDS), order=L, parts=parts, lamps=lamps, windows=windows, light=X0 + LIGHT_AT, u0=X0)


if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor

    k = float(next((a[2:] for a in sys.argv if a.startswith('k=')), 1))
    names = [a for a in sys.argv[2:] if '=' not in a] or ['h_pell', *('mole_' + n for n in MOLE)]
    with ProcessPoolExecutor(4) as E:
        P = dict(E.map(paint_one, names))
    o = Image.new('RGB', (int(1400 * k), int(590 * k)), (120, 190, 226))

    def put(n, u=None, y=None):
        if n not in P:
            return
        a, b, c, d = TOWN[n][0]
        im = Image.fromarray(P[n]).resize((round((c - a) * k), round((d - b) * k)), Image.LANCZOS)
        x, y = (a - X0, b) if u is None else (u + a, y + b)
        o.paste(im, (int((x + 10) * k), int((y - 90) * k)), im)

    for n in ('mole_hill', 'mole_wall', 'mole_light', 'h_pell', 'mole_ground'):
        put(n)
    put('mole_scope', 1250, 588), put('mole_bell', 790, 588), put('mole_kite', 1010, 300)
    o.save(sys.argv[1])
