"""SHELL ISLET. A bank of pale rose sand in the open sea, so low that high water nearly takes it. Nobody lives here; everybody has been here once as a child.
Its own, that no other place has: THE STONE ARCH one can see the sea through, and a beach made of shells. Colours: rose sand, chalk, sage grass, turquoise.
python3 art/kit/shell.py out.png [name ...] [k=2]

The tide pool, the sand castle, and the great shell are pictures of their own: js/shell.js knows when they are there."""

import sys

import town
from town import *
from gullrest import mushroom, tuft  # noqa: F401  (grass that leans from the sea wind)

X0 = 7350  # world x of u = 0; everything here is written in u
ENDS = 7330, 8360
SHELL = {}
POOL = 520  # the middle of the tide pool
CASTLE = 716


def islet(n, u0, y0, u1, y1, seed=1, size=1.0):
    SHELL[n] = 1
    return piece('shell_' + n, X0 + u0, y0, X0 + u1, y1, seed, size=size)


def alone(n, x0, y0, x1, y1, seed=1):
    """painted round (0, 0), its foot"""
    SHELL[n] = 1
    return piece('shell_' + n, x0, y0, x1, y1, seed, ground=0)


def shells(L, x, y, k=1.0):
    """one small shell: a fan, a spiral, or a long one"""
    q, t = R(L, 0, 3), R(L, -40, 40)
    m, v = (('blossom', 0.7), ('cream', 0.7), ('orange', 0.75), ('cloud', 0.9), ('wisteria', 0.75))[int(R(L, 0, 4.99))]
    L.shade(oval(x - 0.6, y + 0.8, 3 * k, 1.2 * k), 0.6, 0.4)
    if q < 1.5:
        L.shape(f'M{x} {y + 1.4 * k}Q{x - 3.4 * k} {y - 0.4 * k} {x - 2.6 * k} {y - 2.4 * k}Q{x} {y - 4.2 * k} {x + 2.6 * k} {y - 2.4 * k}Q{x + 3.4 * k} {y - 0.4 * k} {x} {y + 1.4 * k}Z', m, v, form='dome', line=0.35, turn=(t, x, y))
        for i in (-1, 0, 1):
            L.stroke(f'M{x} {y + k}L{x + i * 1.5 * k} {y - 2.8 * k}', m, v - 0.4, 0.4, 0.6)
    elif q < 2.4:
        L.shape(oval(x, y, 2.6 * k, 1.9 * k), m, v, form='dome', line=0.35)
        L.stroke(f'M{x - 1.4 * k} {y}q{1.2 * k} {-1.6 * k} {2.2 * k} {-0.2 * k}q{-0.5 * k} {1.3 * k} {-1.3 * k} {0.5 * k}', m, v - 0.45, 0.45, 0.8)
    else:
        L.shape(f'M{x - 4 * k} {y}L{x + 3 * k} {y - 1.6 * k}Q{x + 4.4 * k} {y} {x + 3 * k} {y + 1.4 * k}Z', m, v, form='column', line=0.35, turn=(t, x, y))


@islet('arch', 560, 300, 1010, 600, 71)
def _(L):
    """a stone arch the sea has left standing, turf on its back"""
    with at(L, X0, 0):
        out = [(585, 10), (592, -24), (582, -60), (596, -92), (592, -128), (610, -150), (616, -186), (646, -206), (662, -230), (706, -248), (742, -244), (776, -258), (820, -250), (848, -226), (880, -212), (896, -180), (917, -160), (914, -124), (934, -92), (927, -54), (943, -20), (948, 10)]
        inn = [(872, 10), (879, -30), (866, -62), (871, -92), (850, -118), (838, -146), (806, -160), (770, -151), (742, -157), (722, -128), (711, -98), (720, -64), (705, -34), (712, 10)]
        d = 'M' + 'L'.join(f'{a} {b}' for a, b in out + inn) + 'Z'
        L.shade(shift(d, -5, 4), 5, 0.24)
        L.shape(d, 'chalk', 0.62, g=0.12, line=0.8, reach=30, texture=0.05, mottle=0.08)
        k = L.mask(d)
        # it is broken stone: every plane is turned a little differently, and the sun comes from the upper right
        mid = [(648, 6), (652, -46), (650, -96), (664, -146), (694, -190), (742, -204), (792, -208), (838, -190), (872, -150), (892, -104), (902, -50), (910, 4)]
        F = []
        for (a, b), (c, e) in zip(mid, mid[1:]):
            for t in (0.0, 0.34, 0.68):
                x, y = a + (c - a) * t, b + (e - b) * t
                across = 58 if x < 720 else 52 if x < 850 else 36
                horizontal = -190 > y or 700 < x < 850
                for q in (-1, -0.4, 0.25, 0.9):
                    F.append((x + (0 if horizontal else q * across) + R(L, -8, 8), y + (q * 46 if horizontal else 0) + R(L, -9, 9)))
        for x, y in sorted(F, key=lambda q: q[1]):
            w, h = R(L, 20, 40), R(L, 26, 52)
            lean = R(L, -5, 5)
            ridge = [(x + w * 0.08, y - h * 0.5), (x + w * R(L, -0.06, 0.2) + lean, y - h * 0.08), (x + w * R(L, -0.1, 0.16), y + h * 0.5)]
            left = [(x - w * R(L, 0.3, 0.56), y + h * R(L, 0.3, 0.5)), (x - w * R(L, 0.4, 0.6), y - h * R(L, 0.1, 0.3))]
            right = [(x + w * R(L, 0.4, 0.6), y - h * R(L, 0.2, 0.36)), (x + w * R(L, 0.36, 0.6), y + h * R(L, 0.2, 0.44))]
            P = lambda Q: 'M' + 'L'.join(f'{a:.1f} {b:.1f}' for a, b in Q) + 'Z'
            v = R(L, -0.05, 0.05)
            L.shape(P(ridge + left), 'chalk', 0.46 + v, line=0, clip=k, texture=0.05, mottle=0.08, g=0.14)
            L.shade(P(ridge + left), 0.8, R(L, 0.1, 0.26), '#7f8dbc', clip=k)
            L.shape(P([ridge[0], *right, ridge[2], ridge[1]]), 'chalk', 0.84 + v, line=0, clip=k, texture=0.05, mottle=0.06, g=0.1)
            L.glow(P([ridge[0], (ridge[0][0] + 1.6, ridge[0][1]), (ridge[1][0] + 1.8, ridge[1][1]), ridge[1]]), 0.5, 0.6, '#fffaf0', k)
        for i, t in enumerate((-178, -134, -98, -52, -22)):  # a few layers run through all of it
            L.shade(f'M580 {t}L640 {t - 5}L700 {t + 1}L770 {t - 6}L860 {t}L960 {t + 5}V{t + 8}L860 {t + 3.4}L770 {t - 3}L700 {t + 4}L640 {t - 2}L580 {t + 3}Z', 0.7, 0.26, '#8b97bd', clip=k)
        for a, b in zip(inn, inn[1:]):  # the thickness of the arch: its underside, blue from the water
            u = 1 if a[0] > 775 else -1
            q = P([a, b, (b[0] + u * 11 * (b[1] > -150), b[1] - 10 * (b[1] < -110)), (a[0] + u * 11 * (a[1] > -150), a[1] - 10 * (a[1] < -110))])
            L.shade(q, 1.2, 0.5 if u > 0 else 0.3, '#5f79a8', clip=k)
        L.shade('M580 12V-150L616 -190L650 -206L640 -150L628 -70L632 12Z', 12, 0.34, '#6c7fae', clip=k)
        L.glow('M917 -160L914 -124L934 -92L927 -54L948 10H934L914 -54L918 -92L900 -124L902 -160L880 -200L896 -190Z', 3, 0.4, '#fff3d2', k)
        for x0, x1 in ((584, 714), (864, 950)):  # dark and green as far as the tide comes
            L.shade(rect(x0, -16, x1 - x0, 34), 6, 0.36, '#3d6a60', clip=k)
            for i in range(30):
                x = R(L, x0 + 4, x1 - 3)
                L.stroke(f'M{x} {R(L, -16, -4)}q{R(L, -2, 2)} 5 {R(L, -3, 3)} {R(L, 7, 13)}', 'kelp', R(L, 0.3, 0.7), R(L, 1, 2), 0.7)
        # turf on its back, hanging over the edge
        Q = out[6:18]
        top = [(a, b - 5) for a, b in Q]
        under = [(a + 2, b + 9 + (i * 7) % 13) for i, (a, b) in enumerate(Q)][::-1]
        T = P(top + under)
        L.shade(shift(T, -1, 5), 2.4, 0.42, '#4d5f90', clip=k)
        L.shape(T, 'turf', 0.5, line=0, g=0.2, texture=0.06, mottle=0.14)
        for (a, b), (c, e) in zip(Q, Q[1:]):
            n = int(math.hypot(c - a, e - b) * 1.5)
            for i in range(n):
                t = R(L, 0, 1)
                x, y = a + (c - a) * t, b + (e - b) * t
                m = ('sage', 'sun_leaf', 'lettuce', 'leaf_green')[int(R(L, 0, 3.99))]
                h = R(L, 6, 15)
                if i % 3:
                    y += R(L, -6, 8)
                    L.stroke(f'M{x} {y + 3}Q{x + 1} {y - h * 0.6} {x + R(L, 2, 9)} {y - h}', m, R(L, 0.35, 0.8), R(L, 1, 1.8), 0.95)
                else:  # and hangs over the edge
                    y += R(L, 3, 12)
                    L.stroke(f'M{x} {y}Q{x + 1.4} {y + h * 0.4} {x + R(L, -2, 3)} {y + h}', m, R(L, 0.3, 0.6), R(L, 1, 1.8), 0.9)
        for x0, x1, y in ((656, 700, -238), (716, 800, -248), (822, 850, -240)):
            wildflowers(L, x0, x1, y, (7, 13), 13, [('blossom', 0.6), ('blossom', 0.72), ('cloud', 0.95), ('wisteria', 0.65)], 1.9)
        for x, y in ((770, -150), (806, -158)):  # some hangs down
            for i in range(7):
                L.stroke(f'M{x + R(L, -8, 8)} {y - 4}q{R(L, -3, 3)} {R(L, 6, 12)} {R(L, -2, 4)} {R(L, 12, 26)}', 'sage' if i % 2 else 'leaf_green', R(L, 0.35, 0.65), 1.3, 0.9)
        for q in ((610, 6, 40, 26), (640, 9, 26, 16), (692, 8, 34, 22), (872, 8, 40, 27), (906, 10, 24, 15), (944, 9, 44, 30), (976, 11, 26, 15)):
            x, y, w, h = q
            boulder(L, x, y, w, h, 'chalk', 0.6, wet=7)
            if w > 30:
                for i in range(5):
                    shells(L, x + R(L, -w / 2, w / 2), y - R(L, 1, 6), 0.8)


@islet('dune', 60, 470, 660, 600, 72)
def _(L):
    """rose sand heaped by the wind, sea holly and pale grass"""
    with at(L, X0, 0):
        L.shape('M70 8Q110 -22 180 -34Q250 -58 330 -42T470 -30Q560 -26 640 8Z', 'plaster', 0.62, g=0.3, form='dome', line=0, texture=0.045, mottle=0.06, reach=34)
        k = L.mask('M70 8Q110 -22 180 -34Q250 -58 330 -42T470 -30Q560 -26 640 8Z')
        L.shade('M70 8Q110 -22 180 -34Q250 -58 330 -42T470 -30Q560 -26 640 8Z', 1, 0.13, '#e07a90', clip=k)
        L.shade('M70 8Q110 -22 180 -34L200 -22Q140 -8 120 12Z', 9, 0.2, '#8f6f9a', clip=k)
        L.glow('M250 -52Q330 -46 470 -32L560 -22Q420 -20 300 -34Z', 5, 0.5, '#fff6e2', k)
        for i in range(34):
            x, y = R(L, 110, 560), R(L, -30, 4)
            w = R(L, 20, 50)
            L.stroke(f'M{x} {y}q{w / 2} {R(L, -4, -1)} {w} {R(L, -1, 1)}', 'terracotta', 0.86, R(L, 0.8, 1.3), 0.4)
        h_ = lambda x: 46 * math.exp(-(((x - 270) / 150) ** 2)) + 18 * math.exp(-(((x - 480) / 90) ** 2))
        for i in range(96):
            c = R(L, 90, 610)
            y = 6 - h_(c) * R(L, 0.05, 1)
            L.shade(oval(c, y, 9, 2), 1.6, 0.26)
            g_ = R(L, 0, 1)
            for q in range(12):
                e, z = c + R(L, -7, 7), R(L, 8, 24)
                L.stroke(f'M{e} {y + 1}Q{e + z * 0.14} {y - z * 0.66} {e + z * R(L, 0.24, 0.7)} {y - z * R(L, 0.76, 1)}', ('sage', 'sun_leaf', 'sage')[int(g_ * 2.99)], min(0.95, R(L, 0.35, 0.65) + 0.2 * (q > 8)), R(L, 0.9, 1.6), 0.95)
        for x, y in ((150, -10), (236, -34), (392, -26), (560, -6)):  # sea holly: blue heads on stiff stalks
            for i in range(7):
                e, z = x + R(L, -10, 10), R(L, 10, 22)
                L.stroke(f'M{x + (e - x) * 0.4} {y + 2}L{e} {y - z}', 'sage', 0.5, 1, 0.95)
                for q in range(6):
                    a = q * 1.047
                    L.stroke(f'M{e} {y - z}l{math.cos(a) * 3.6} {math.sin(a) * 3}', 'sage', 0.75, 0.9, 0.9)
                L.shape(oval(e, y - z - 0.6, 2, 2.4), 'wisteria', 0.6, form='dome', line=0.3)
        wildflowers(L, 100, 600, 2, (8, 15), 44, [('blossom', 0.6), ('blossom', 0.72), ('yellow', 0.72), ('cloud', 0.95)], 1.9)


@islet('tree', 70, 306, 410, 596, 73)
def _(L):
    """the only tree: a sea pine that has leaned away from the wind all its life"""
    with at(L, X0 + 176, -12):
        d = 'M-20 6Q-12 -30 -12 -58Q-12 -104 14 -140Q36 -168 70 -180L74 -172Q44 -158 28 -132Q8 -100 10 -58Q10 -26 24 6Q2 10 -20 6Z'
        L.shade(shift(d, -4, 2), 3, 0.3)
        bole(L, d, m='bark', v=0.5, box=(-22, -182, 76, 8))
        for a, b, c, e, w in ((16, -140, -44, -176, 7), (40, -164, 120, -186, 8), (56, -174, 66, -216, 6), (-2, -90, -40, -118, 5)):
            L.shape(limb_shape((a, b), ((a + c) / 2, b - 16), (c, e), w, 2), 'bark', 0.4, line=0, texture=0.05)
        # flat shelves of needles, one above another, all of them swept to the right
        Q = [(-48, -182, 44, 15), (-42, -124, 28, 10), (134, -192, 52, 17), (30, -206, 56, 19), (92, -222, 54, 18), (54, -238, 42, 14), (170, -178, 30, 10), (2, -196, 40, 15)]
        for x, y, rx, ry in sorted(Q, key=lambda q: -q[1]):
            leafage(L, x, y, rx, ry, 'deep_leaf', 0.34, 3.4, 1.2, 0.62, droop=-0.5)
            L.shade(oval(x - 4, y + ry * 0.9, rx * 0.8, ry * 0.4), 3, 0.24, '#123a48')
            for i in range(int(rx * 1.1)):  # needles that stand up in the light
                e = x + R(L, -0.9, 1) * rx
                f = y - ry * math.sqrt(max(0, 1 - ((e - x) / rx) ** 2)) * R(L, 0.5, 1)
                L.stroke(f'M{e} {f + 2}l{R(L, 1, 4)} {-R(L, 4, 7)}', 'sun_leaf', R(L, 0.5, 0.86), 1.2, 0.9)
        for i in range(9):
            tuft(L, R(L, -30, 34), R(L, 4, 8), R(L, 9, 16), 8, 'sage', 0.5)


@islet('ground', 0, 552, 1010, 666, 74)
def _(L):
    """the bank itself: dry sand, wet sand, a ribbon of shells, and the last wave"""
    with at(L, X0, 0):
        bank = 'M10 72Q26 40 52 16Q74 -10 130 -16H800Q900 -14 940 2Q986 26 1002 74Q860 85 700 81Q520 77 370 83Q200 85 10 72Z'
        L.shape(bank, 'plaster', 0.4, line=0, reach=26, texture=0.03, mottle=0.06)
        k0 = L.mask(bank)
        L.shade(bank, 1, 0.34, '#b0667e', clip=k0)
        L.shade('M0 100V66Q200 62 400 70T760 64T1010 68V100Z', 9, 0.5, '#4d9aa6', clip=k0)  # it goes on under the water
        L.glow('M60 52Q260 44 460 54T900 48V56Q700 62 460 62T60 60Z', 5, 0.42, '#ffe6ec', k0)  # wet, so it shines
        dry = 'M40 34Q54 6 86 -8Q140 -18 240 -18H800Q890 -16 926 0Q956 14 964 32Q900 48 820 42T660 50T500 41T330 49T170 42T40 34Z'
        L.shape(dry, 'plaster', 0.66, line=0, g=0.26, reach=34, texture=0.04, mottle=0.07)
        k = L.mask(dry)
        L.shade(dry, 1, 0.13, '#e07a90', clip=k)
        L.glow('M120 -14H880Q760 2 520 -2T120 -14Z', 6, 0.45, '#fff6e0', k)
        for i in range(74):
            x, y = R(L, 60, 900), R(L, -8, 40)
            w = R(L, 16, 46)
            L.stroke(f'M{x} {y}q{w / 2} {R(L, -2.6, -1)} {w} {R(L, -0.6, 0.6)}', 'terracotta', R(L, 0.8, 0.95), R(L, 0.8, 1.3), 0.4)
        for i in range(330):  # the beach is made of them: thick in the ribbon where the water stops, thin above it
            x = R(L, 66, 944)
            y = 38 + 5 * math.sin(x * 0.021) + (R(L, -7, 7) if i % 4 else R(L, -44, 8))
            shells(L, x, y, R(L, 0.55, 1.15))
        for y, w, a in ((62, 3.6, 0.9), (69, 2, 0.6), (76, 1.6, 0.5)):  # the last waves, each a little behind the other
            L.stroke(f'M{30 - y * 0.2} {y}' + ''.join(f'Q{x + 42} {y + R(L, 5, 9)} {x + 84} {y + R(L, -2, 2)}' for x in range(30, 940, 84)), 'cloud', 0.95, w, a)
        for i in range(24):
            tuft(L, R(L, 90, 900), R(L, -15, -9), R(L, 7, 13), 7, 'sage', 0.5)


def pool(L, low):
    """water the sea forgot between the rocks: at low tide one looks to its floor"""
    a = 'M-52 2Q-56 -9 -30 -12Q4 -17 34 -12Q58 -8 52 3Q44 13 6 13T-52 2Z'
    L.shade(shift(a, 0, -1.6), 2.5, 0.4, '#7a4f66')
    L.shape(a, 'sea', 0.62 if low else 0.5, line=0.5, g=0.35, texture=0.03, mottle=0.05)
    k = L.mask(a)
    if low:
        L.glow('M-30 -2Q0 -9 36 -3Q30 9 0 9T-30 -2Z', 5, 0.6, '#c9f7e6', k)
        for i in range(24):
            shells(L, R(L, -40, 42), R(L, -6, 9), 0.7)
        for x, y, m in ((-26, 3, 'orange'), (24, -5, 'radish')):  # starfish
            L.shape('M' + 'L'.join(f'{x + math.cos(i * 0.6283 - 1.57) * (5.6 if i % 2 == 0 else 2.3):.1f} {y + math.sin(i * 0.6283 - 1.57) * (4 if i % 2 == 0 else 1.7):.1f}' for i in range(10)) + 'Z', m, 0.62, line=0.4, clip=k)
        for x, y in ((38, 4), (-42, -2), (4, -8)):  # anemones
            for i in range(9):
                q = -math.pi * (i + 0.5) / 9
                L.stroke(f'M{x} {y}q{math.cos(q) * 2} {math.sin(q) * 3} {math.cos(q) * 5.4} {math.sin(q) * 5.6}', 'wisteria' if x < 10 else 'radish', 0.7, 1.2, 0.95)
        L.veil(a, '#8fe0dc', 0.16, 1) if hasattr(L, 'veil') else None
        for i in range(5):
            x = -34 + i * 15 + R(L, -4, 4)
            L.stroke(f'M{x} {R(L, -8, 6)}q6 -2 {R(L, 10, 16)} 0', 'cloud', 0.95, 0.9, 0.7)
    else:
        for i in range(9):
            x = R(L, -44, 26)
            L.stroke(f'M{x} {R(L, -9, 9)}q7 -2.4 {R(L, 12, 22)} 0', 'cloud', 0.95, R(L, 0.9, 1.7), 0.75)
    for x, y, w, h in ((-54, 5, 26, 17), (-38, -8, 18, 9), (52, 7, 30, 20), (34, -9, 20, 10), (-22, 15, 16, 8), (28, 16, 18, 8)):
        boulder(L, x, y, w, h if low else h * 0.7, 'chalk', 0.52, wet=5)


for n_, low_ in (('pool', True), ('pool_full', False)):

    def _(L, low=low_):
        pool(L, low)

    alone(n_, -76, -30, 76, 26, 75)(_)


def castle(L, n):
    """a castle of wet sand. n: 1 a mound with one tower, 2 walls, 3 all of it, with a feather for a flag"""
    m, v = 'plaster', 0.4
    def tower(x, w, h, top=True):
        d = f'M{x - w / 2 - 1.5} 2L{x - w / 2} {-h}H{x + w / 2}L{x + w / 2 + 1.5} 2Z'
        L.shade(shift(d, -2.4, 1), 2, 0.3)
        L.shape(d, m, v, form='column', line=0.6, texture=0.09, mottle=0.08)
        c = w / 5
        for i in range(3):
            L.shape(rect(x - w / 2 + i * 2 * c, -h - 3.6, c, 4.4), m, v + 0.08, line=0.5, texture=0.08)
        L.shape(f'M{x - 1.8} {-h * 0.5}Q{x} {-h * 0.5 - 4} {x + 1.8} {-h * 0.5}V{-h * 0.5 + 5}H{x - 1.8}Z', 'bark_deep', 0.3, line=0.3)
        shells(L, x + R(L, -2, 2), -h + 4, 0.7)
    L.shade(oval(0, 3, 40, 4), 3, 0.34)
    L.shape('M-40 4Q-34 -9 -16 -11H16Q36 -9 41 4Q0 9 -40 4Z', m, v - 0.04, form='dome', line=0.5, texture=0.09)
    if n > 2:
        tower(0, 15, 47)
    if n > 1:
        L.shape('M-25 1V-17H25V1Z', m, v - 0.02, line=0.6, texture=0.09, mottle=0.08)
        for i in range(8):
            L.shape(rect(-24 + i * 6.4, -20.4, 3.4, 4), m, v + 0.08, line=0.45, texture=0.08)
        L.shape('M-5 2V-6Q0 -12.500 5 -6V2Z', 'bark_deep', 0.26, line=0.45)
        tower(27, 13, 29)
    tower(-26, 13, 27 if n < 3 else 32)
    for i in range(7):
        shells(L, R(L, -36, 38), R(L, -1, 5), 0.75)
    if n > 2:
        L.stroke('M0 -50V-66', 'walnut', 0.4, 1.3, 1)
        L.shape('M0.500 -66Q9 -70 17 -65Q10 -60 0.500 -60Z', 'cloud', 0.85, line=0.5)
        L.stroke('M1 -63Q9 -66 15 -65', 'slate', 0.5, 0.7, 0.8)


for n_ in (1, 2, 3):

    def _(L, n=n_):
        castle(L, n)

    alone(f'castle{n_}', -46, -76, 46, 12, 76)(_)


@alone('conch', -30, -40, 30, 8, 77)
def _(L):
    """a shell as big as a chair: the sea in it is louder than the sea"""
    L.shade(oval(-2, 2, 24, 4), 3, 0.42)
    d = 'M-23 1Q-29 -13 -14 -25Q-2 -36 12 -29Q17 -33 25 -31Q24 -25 21 -22Q28 -8 15 1Q-4 6 -23 1Z'
    L.shape(d, 'blossom', 0.72, form='dome', line=0.8, texture=0.05, mottle=0.08)
    k = L.mask(d)
    for i, (a, b) in enumerate(((13, -29), (5, -31), (-5, -29), (-14, -24))):
        L.stroke(f'M{a} {b}Q{a + 9 - i} {-14 + i} {a + 5 - i * 1.5} 3', 'terracotta', 0.62, 1.6, 0.6)
        L.stroke(f'M{a + 1.6} {b}Q{a + 10.6 - i} {-14 + i} {a + 6.6 - i * 1.5} 3', 'cream', 0.86, 1.1, 0.6)
    L.shape('M-21 0Q-24 -12 -11 -18Q-2 -17 -3 -8Q-5 1 -21 0Z', 'radish', 0.7, line=0.6, clip=k)
    L.shade('M-18 -2Q-18 -11 -10 -14Q-6 -10 -8 -4Z', 1.6, 0.5, '#7a2f4c', clip=k)
    L.glow('M4 -27Q14 -24 17 -14L12 -10Q12 -20 4 -27Z', 1.6, 0.6, '#fffaf0', k)
    for i in range(6):
        shells(L, R(L, -26, 26), R(L, 1, 5), 0.7)


@alone('seat', -44, -22, 44, 10, 78)
def _(L):
    """a log the sea brought, white as bone"""
    L.shade(oval(0, 3, 40, 4), 3, 0.4)
    d = 'M-38 1Q-41 -9 -33 -14Q0 -18 33 -14Q40 -10 38 0Q0 5 -38 1Z'
    L.shape(d, 'driftwood', 0.7, form='dome', line=0.7, grain=2, texture=0.07)
    L.shape(oval(-35, -6.6, 3.6, 7), 'driftwood', 0.86, line=0.6)
    L.stroke(oval(-35, -6.6, 1.8, 3.8), 'driftwood', 0.45, 0.6, 0.8)
    L.shape('M16 -14L22 -21L27 -20L24 -14Z', 'driftwood', 0.62, line=0.6)
    tuft(L, 32, 4, 11, 8, 'sage', 0.5), tuft(L, -40, 4, 9, 6, 'sage', 0.5)


ORDER_ = ['arch', 'dune', 'tree', 'ground']
SHARP |= {'shell_ground': 1.5, 'shell_arch': 1.5, 'shell_dune': 1.5, 'shell_tree': 1.6}


def shell_game():
    """what js/town-art.js says about Shell Islet"""
    L = []
    for n in ORDER_:
        x0, y0, x1, y1 = TOWN['shell_' + n][0]
        L.append(['town_shell_' + n, x0, y0, x1 - x0, y1 - y0])
    parts = {n: list(TOWN['shell_' + n][0]) for n in SHELL if n not in ORDER_}
    return dict(ends=list(ENDS), order=L, parts=parts, lamps=[], windows=[], pool=X0 + POOL, castle=X0 + CASTLE, u0=X0)


if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor

    k = float(next((a[2:] for a in sys.argv if a.startswith('k=')), 1))
    names = [a for a in sys.argv[2:] if '=' not in a] or list(SHELL)
    with ProcessPoolExecutor(3) as E:
        P = dict(E.map(paint_one, ['shell_' + n for n in names]))
    o = Image.new('RGB', (int(1060 * k), int(420 * k)), (120, 190, 226))

    def put(n, u=None, y=None):
        if 'shell_' + n not in P:
            return
        a, b, c, d = TOWN['shell_' + n][0]
        im = Image.fromarray(P['shell_' + n]).resize((round((c - a) * k), round((d - b) * k)), Image.LANCZOS)
        x, y = (a - X0, b) if u is None else (u + a, y + b)
        o.paste(im, (int((x + 20) * k), int((y - 270) * k)), im)

    for n in ORDER_:
        put(n)
    put('pool', POOL, 590), put('castle3', CASTLE, 588), put('conch', 330, 588), put('seat', 200, 590), put('pool_full', 860, 640), put('castle1', 100, 640)
    put('castle2', 320, 640)
    o.save(sys.argv[1])
