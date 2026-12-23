"""THE LITTLE PARK at the east end of Lantern Harbor, where people have nothing to do and do it together: an arch of roses, a fountain, a bed of flowers
everybody waters, a table for draughts, an old wisteria with two swings, and a wooden ship to climb.
Its own, that no other place has: THE WISTERIA, whose flowers hang down to the water side in a violet curtain.
python3 art/kit/park.py out.png [k=2] [name ...]

Adds its pictures to those of the town (town.py). What moves or grows stands apart: js/park.js draws it."""

import sys

import town
from town import *
from gullrest import fern, tuft

X = dict(arch=2142, fountain=2215, bed=2330, table=2432, tree=2655, ship=2850)  # world x; js/park.js has the same
PARK = ['green', 'arch', 'wisteria', 'fountain', 'bed', 'draughts', 'playship']  # from back to front
PARTS_ = {}


def apart(n, x0, y0, x1, y1, seed=1):
    """a picture of its own round (0, 0) at its foot; the game puts it where it belongs"""
    PARTS_[n] = [x0, y0, x1, y1]

    def g(f):
        def paint():
            L = Board(x0, y0, x1, y1, seed)
            f(L)
            return L.done()

        TOWN[n] = ((x0, y0, x1, y1), paint)
        return f

    return g


def lupin(L, x, y, h, m='wisteria'):
    """a candle of flowers over a star of leaves"""
    b = R(L, -3, 3)
    for i in range(5):
        q = -1.57 + (i - 2) * 0.6
        L.stroke(f'M{x} {y - 2}Q{x + math.cos(q) * 5} {y - 2 + math.sin(q) * 6} {x + math.cos(q) * 10} {y + math.sin(q) * 8 + 2}', 'leaf_green', 0.42 + 0.08 * i, 1.9, 0.95)
    L.stroke(f'M{x} {y}Q{x + b * 0.2} {y - h * 0.6} {x + b} {y - h}', 'leaf_green', 0.4, 1.4)
    n = int(h * 0.55)
    for i in range(n):
        t = i / n  # from the tip down
        a = y - h + t * h * 0.62
        w = 0.8 + 3.2 * t**0.8
        for s_ in (-1, 0, 1):
            L.shape(oval(x + b * (1 - 0.6 * t) + s_ * w * 0.62, a + R(L, -0.5, 0.5), 1.2 + 0.7 * t, 1.1 + 0.4 * t), m, 0.42 + 0.17 * s_ + 0.2 * (1 - t) + R(L, -0.08, 0.08), line=0, texture=0, mottle=0)


def raceme(L, x, y, l, v=0.5):
    """a cluster of wisteria: wide above, a few buds below, and it hangs from a twig"""
    b = R(L, -2, 3)
    L.stroke(f'M{x} {y - 5}Q{x + 0.6} {y} {x + b * 0.3} {y + l * 0.5}', 'crown', 0.5, 0.9, 0.9)
    n = int(l * 1.5)
    for i in range(n):
        t = (i / n) ** 0.85
        w = 5.2 * (1 - t) ** 0.7 + 0.5
        q = R(L, -1, 1)
        L.shape(oval(x + b * t + q * w, y + t * l, R(L, 1.3, 2) * (1 - 0.4 * t), R(L, 1, 1.5) * (1 - 0.3 * t)), 'wisteria', min(0.97, max(0.08, v + 0.2 * q - 0.16 * t + R(L, -0.14, 0.18))), line=0, texture=0, mottle=0)


@piece('green', 2100, 470, 3100, 600, 71, size=1.0)
def _(L):
    """a meadow behind a white fence with the sea beyond it, and a path of raked sand"""
    x0, x1 = 2108, 3080
    with at(L, 0, 0):
        # bushes by the fence: a few, in heaps, with the sea between them
        for c, w, h, m in ((2186, 62, 44, 'crown'), (2262, 54, 34, 'crown'), (2392, 66, 50, 'crown'), (2482, 80, 60, 'crown'), (2560, 50, 32, 'crown'), (2786, 74, 48, 'crown'), (2856, 60, 62, 'crown'), (2990, 80, 40, 'crown')):
            for i in range(5):
                q = (i - 2) / 2
                leafage(L, c + q * w * 0.44, -h * (0.5 - 0.16 * q * q), w * 0.28, h * (0.5 - 0.12 * abs(q)), m, 0.32 + 0.07 * q, 3.6, 1.1, 0.5 + 0.12 * q)
        # the fence
        for x in range(x0 + 8, x1 - 20, 12):
            h = 31 + R(L, -1.2, 1.2)
            L.shape(f'M{x} -6V{-h + 4}L{x + 3.4} {-h}L{x + 6.8} {-h + 4}V-6Z', 'cream', 0.64 + R(L, -0.07, 0.08), line=0.6, texture=0.06)
        for y in (-25, -14):
            plank(L, x0 + 2, y, x1 - x0 - 14, 3.4, 'cream', 0.74, veins=False, line=0.5)
        L.shade(rect(x0, -10, x1 - x0, 10), 5, 0.3, '#24504a')
        # the meadow, and the path before it
        lawn = f'M{x0 - 2} 0Q{x0 + 30} -13 {x0 + 100} -11T2420 -12T2700 -13T2940 -11T{x1 - 30} -10Q{x1} -8 {x1 + 6} 1V13H{x0 - 2}Z'
        L.shape(lawn, 'leaf_green', 0.6, line=0, reach=14, texture=0.05, mottle=0.12)
        k = L.mask(lawn)
        path_ = f'M{x0 - 2} 1Q2300 -1.500 2500 0.600T2900 0T{x1 + 4} 2V13H{x0 - 2}Z'
        L.shape(path_, 'honey', 0.56, line=0, reach=8, texture=0.06, mottle=0.08)
        kp = L.mask(path_)
        L.shade(rect(x0 - 4, 10.5, x1 - x0 + 12, 4), 1.6, 0.3, clip=kp)
        for i in range(330):  # raked, with small stones
            x, y = R(L, x0, x1), R(L, 2, 12)
            if i % 3:
                L.stroke(f'M{x} {y}h{R(L, 7, 24)}', 'honey', R(L, 0.36, 0.8), 0.8, 0.5)
            else:
                L.shape(oval(x, y, R(L, 0.8, 1.7), R(L, 0.5, 0.9)), 'stone', R(L, 0.4, 0.8), line=0)
        shade_of = lambda x: math.exp(-(((x - X['tree']) / 170) ** 2))  # under the wisteria
        for i in range(2000):  # grass brushed by the wind
            x, y = R(L, x0, x1), R(L, -11, 2.4)
            h = R(L, 3, 7.5)
            s_ = shade_of(x) * 0.8 + R(L, -0.2, 0.2)
            g_ = math.sin(x * 0.021) * 0.12
            L.stroke(f'M{x} {y}Q{x + 0.6} {y - h * 0.6} {x + R(L, 0.4, 4)} {y - h}', 'deep_leaf' if s_ > 0.55 else 'sun_leaf', min(0.95, max(0.1, 0.56 + g_ + R(L, -0.2, 0.26))), R(L, 0.9, 1.5), 0.9)
        # flowers: lupins at the fence, small ones in the grass
        for c, n, m in ((2168, 5, 'radish'), (2284, 7, 'wisteria'), (2392, 6, 'blossom'), (2500, 5, 'wisteria'), (2806, 7, 'blossom'), (2838, 5, 'wisteria'), (2996, 7, 'radish')):
            for i in range(n):
                lupin(L, c + (i - n / 2) * 9 + R(L, -3, 3), -7 + R(L, -1.5, 1.5), R(L, 24, 40), m)
        wildflowers(L, x0 + 10, x1 - 16, 0, (6, 13), 120, r=1.8)
        for i in range(46):  # what the tree lets fall
            x = X['tree'] + R(L, -150, 150)
            L.shape(oval(x, R(L, -8, 11), R(L, 1, 2), R(L, 0.6, 1)), 'wisteria', R(L, 0.5, 0.9), line=0)


@piece('arch', 2078, 408, 2206, 594, 72)
def _(L):
    """the way in: two posts and a bow, and roses that have taken it over"""
    with at(L, X['arch'], 0):
        for x in (-34, 28):
            L.shade(rect(x - 2, -120, 8, 120), 3, 0.35)
        d = 'M-34 -112Q-30 -146 0 -148T34 -112'
        bent(L, d, 'cream', 5.4, 0.62)
        bent(L, 'M-27 -112Q-24 -138 0 -140T27 -112', 'cream', 3.4, 0.5)
        for i in range(9):
            q = math.pi * (1 + (i + 0.5) / 9)
            L.stroke(f'M{math.cos(q) * 28} {-112 + math.sin(q) * 28}L{math.cos(q) * 34} {-112 + math.sin(q) * 36}', 'cream', 0.76, 2)
        for x in (-37, 30):
            plank(L, x, -114, 6.6, 115, 'cream', 0.66, veins=False, line=0.7)
            for y in range(-104, -8, 13):
                L.stroke(f'M{x + (6 if x < 0 else 0)} {y}h{9 if x < 0 else -9}', 'cream', 0.7, 1.8)
            plank(L, x + (13 if x < 0 else -10), -112, 3.4, 113, 'cream', 0.56, veins=False, line=0.5)
        P = [(-34, 0), (-37, -36), (-31, -76), (-35, -112), (-25, -138), (0, -150), (26, -140), (35, -112)]
        for a, b in ((-34, -20), (-38, -52), (-32, -84), (-35, -112), (-28, -132), (-12, -145), (8, -149), (24, -139), (34, -118), (36, -92)):
            leafage(L, a, b, 12, 12, 'crown', 0.36 + 0.002 * a, 3.4, 1.2, 0.55)
        leafage(L, 35, -8, 11, 10, 'crown', 0.4, 3.4, 1.2, 0.55)
        for i in range(30):
            a, b = P[1 + int(R(L, 0, 6.9))]
            spray(L, a + R(L, -9, 9), b + R(L, -12, 12), R(L, 2.8, 4.2), 2, 'blossom' if i % 3 else 'radish')
        for x in (-46, -24, 24, 44):
            tuft(L, x, 1, 12, 7)


@piece('wisteria', 2432, 280, 2878, 594, 73, size=1.0)
def _(L):
    """the old wisteria: a trunk of twisted cords, two long limbs that carry the swings, and flowers that hang"""
    with at(L, X['tree'], 0):
        spots = [(-150, -196, 48, 22), (-104, -222, 54, 28), (-52, -244, 58, 30), (4, -254, 60, 30), (60, -244, 58, 30), (112, -220, 52, 28), (156, -194, 44, 22), (-78, -196, 50, 20), (76, -194, 50, 20), (0, -214, 56, 24)]
        for a, b, rx, ry in spots:
            leafage(L, a * 0.96, b + 13, rx, ry * 0.9, 'crown', 0.14, 4.4, 0.5, 0.05)
        limbs = [((-40, -178), (-160, -186), 21), ((40, -180), (162, -184), 20), ((-26, -200), (-66, -238), 14), ((26, -200), (70, -238), 14), ((0, -206), (6, -246), 14)]
        roots = 'M-48 3Q-26 -6 -21 -40Q-30 -84 -14 -120Q-8 -150 -18 -184H20Q10 -150 17 -116Q27 -80 20 -40Q27 -6 50 3Q30 -2 18 4Q6 -2 -6 5Q-22 -1 -48 3Z'
        wood = grown(L, [roots, *(limb_shape((t[0] * 0.03, -158), b, t, k * 1.3, k * 0.42) for b, t, k in limbs)], 'bark', 0.46)
        for j in range(6):  # cords that wind about each other
            f0 = j * 1.047
            for i in range(60):
                y = -i * 3.1
                f = f0 + i * 0.06
                if math.cos(f) < 0.05:
                    continue
                w = 17 + 5 * math.exp(y / 16) * 1.6 - 5 * math.exp(-(((y + 134) / 24) ** 2))
                x, x2 = math.sin(f) * w, math.sin(f + 0.07) * w
                L.stroke(f'M{x} {y}L{x2} {y - 3.6}', 'bark', 0.1, 1.5, 0.75)
                L.stroke(f'M{x + 2.4} {y}L{x2 + 2.4} {y - 3.6}', 'bark', min(0.95, 0.66 + 0.26 * math.sin(f) + 0.1 * math.sin(i * 0.5 + j)), 1.9, 0.6)
        for way in (-1, 1):  # bark along the limbs
            for i in range(90):
                t = R(L, 0.05, 0.92)
                px, py, a_ = curve((0, -158), (way * 40, -179), (way * 161, -185), t)
                o = R(L, -0.45, 0.45) * 21 * (1 - 0.6 * t)
                L.stroke(f'M{px} {py + o}l{way * R(L, 5, 12)} {-R(L, 0, 1.4)}', 'bark', min(0.95, max(0.05, 0.46 - o * 0.04 + R(L, -0.14, 0.14))), R(L, 1, 1.8), 0.75)
        L.shade(rect(-50, -190, 40, 196), 8, 0.36, '#2c3a5c', clip=wood)
        for x in (-114, -87, 87, 113):  # rope worn into the bark
            for i in range(3):
                L.stroke(f'M{x - 3.4} {-191 + i * 2.6}q3.4 1.6 6.8 0', 'rope', 0.66 - 0.12 * i, 2.4)
            L.stroke(f'M{x} -186V-172', 'rope', 0.5, 2.6)
        behind = [(R(L, -186, 186), R(L, 24, 46)) for _ in range(46)]
        for a, l in behind:
            if abs(a) > 22:
                raceme(L, a, -198 + abs(a) * 0.12 + R(L, -8, 8), l * 0.9, 0.32)
        for a, b, rx, ry in sorted(spots, key=lambda q: -q[1]):
            for e, z in ((-0.42, 0.26), (0.4, 0.2), (0, -0.26)):
                leafage(L, a + e * rx, b + z * ry, rx * 0.74, ry * 0.58, 'crown', 0.44 + 0.0006 * a - 0.1 * z, 4.4, 1.1, 0.78 - 0.2 * z, droop=0.35)
            for i in range(int(rx / 5)):
                c = -0.92 + 1.84 * (i + R(L, 0.1, 0.9)) / int(rx / 5)
                raceme(L, a + c * rx, b + ry * (0.1 + 0.8 * (1 - c * c)) + R(L, -12, 4), R(L, 22, 40), 0.56 + 0.0008 * a)
            L.shade(oval(a - rx * 0.2, b + ry * 1.5, rx * 0.8, ry * 0.3), 7, 0.16, '#2c2a5c')
        for x, h in ((-44, 12), (-30, 9), (34, 10), (50, 13)):
            tuft(L, x, 4, h, 8)


@piece('fountain', 2150, 470, 2282, 600, 74)
def _(L):
    """two bowls of pale stone, and a copper fish that has turned green. The water is drawn by js/park.js"""
    with at(L, X['fountain'], 0):
        L.shade(oval(-4, 6, 62, 5), 4, 0.5)
        L.shape('M-9 -24Q-7 -48 -13 -61H13Q7 -48 9 -24Z', 'chalk', 0.5, form='column', line=0.8)
        L.shape('M-30 -66Q-26 -52 0 -52T30 -66Z', 'chalk', 0.54, form='dome', line=0.85)
        for i in range(9):  # ribs, like a shell
            q = (i - 4) / 4
            L.stroke(f'M{q * 28} -65Q{q * 18} -56 {q * 7} -53', 'chalk', 0.2, 0.7, 0.6)
        L.shape(oval(0, -66, 31, 4.6), 'chalk', 0.7, line=0.8)
        L.shape(oval(0, -66, 27, 3), 'sea', 0.62, line=0.4)
        # the fish stands on its tail
        L.shape('M-4 -67Q-10 -78 -4 -88Q-1 -97 6 -98Q10 -92 7 -84Q4 -76 8 -68Z', 'teal', 0.6, form='dome', line=0.8)
        L.shape('M-5 -76L-13 -72L-8 -82Z', 'teal', 0.46, line=0.6)
        L.shape('M6 -80L13 -76L8 -87Z', 'teal', 0.7, line=0.6)
        for i in range(5):
            L.stroke(f'M{-3 + i * 0.6} {-72 - i * 3.6}q3.4 -2 6.600 0', 'teal', 0.18, 0.6, 0.7)
        L.shape(oval(3.4, -92, 1.3, 1.3), 'ink', 0.3, line=0)
        L.glow(oval(4, -84, 2, 7), 1.5, 0.4)
        # the great bowl
        L.shape('M-56 -25Q-54 -6 -40 4H40Q54 -6 56 -25Z', 'chalk', 0.46, form='column', line=0.9, texture=0.06)
        for i in range(11):
            q = math.sin((i - 5) / 5 * 1.3)
            L.stroke(f'M{q * 54} -20Q{q * 51} -5 {q * 40} 3', 'chalk', 0.12, 0.8, 0.55)
            if i < 10:
                q2 = math.sin((i - 4.5) / 5 * 1.3)
                L.shape(oval(q2 * 52.5, -13, 2.2 * math.cos((i - 4.5) / 5 * 1.2) + 0.5, 2.6), 'chalk', 0.66 + 0.1 * q2, form='dome', line=0.4)
        plank(L, -44, 1, 88, 6, 'chalk', 0.6, veins=False, form='roll', line=0.8)
        L.shape(oval(0, -26, 60, 7.4), 'chalk', 0.7, line=0.9, texture=0.05)
        L.shape(oval(0, -26, 53, 5.2), 'sea', 0.5, line=0.5, g=0.3)
        L.shade(oval(0, -29, 50, 2.4), 1.6, 0.4, '#1d4a66')
        L.shape('M-8 -23Q-7 -36 -10 -44H10Q7 -36 8 -23Q0 -21 -8 -23Z', 'chalk', 0.48, form='column', line=0.7)  # the foot of the upper bowl stands in the water
        L.shape('M-10 -43Q-7 -48 -13 -61H13Q7 -48 10 -43Z', 'chalk', 0.5, form='column', line=0)
        moss(L, -52, -19, 30, 1.6), moss(L, 20, 3, 28, 1.4), moss(L, -40, 5, 26, 1.4)
        for x in (-58, -47, 48, 60):
            tuft(L, x, 7, 11, 7)


@piece('bed', 2272, 550, 2388, 596, 75)
def _(L):
    """everybody's bed: earth in a ring of field stones, and a sign with a watering can. What grows in it: bloom_1 to bloom_4"""
    with at(L, X['bed'], 0):
        L.shape('M-50 5Q-48 -8 0 -9T50 5Z', 'soil', 0.42, line=0.5, texture=0.12)
        for i in range(40):
            L.shape(oval(R(L, -42, 42), R(L, -5, 3), R(L, 1, 2.4), R(L, 0.7, 1.4)), 'soil', R(L, 0.4, 0.75), line=0)
        x = -54
        while x < 50:
            w = R(L, 11, 17)
            boulder(L, x + w / 2, 10, w, R(L, 8, 11), 'chalk' if R(L, 0, 1) < 0.3 else 'stone', 0.52, line=0.5)
            x += w * 0.86


def grows(n):
    """what grows in the bed after so many days of water"""
    S_ = n / 4

    @apart(f'bloom_{n}', -54, -64, 54, 6, 80 + n)
    def _(L):
        for i in range(8 + 4 * n):  # leaves first
            x = R(L, -40, 40)
            tuft(L, x, R(L, -4, 1), 6 + 13 * S_ * R(L, 0.6, 1.1), 6, 'leaf_green' if i % 3 else 'sun_leaf', 0.46)
        if n == 1:
            for i in range(9):
                x, y, h = -38 + i * 9.5, R(L, -2, 1), R(L, 7, 11)
                L.stroke(f'M{x} {y}V{y - h}', 'leaf_green', 0.56, 1.3)
                L.shape(oval(x, y - h - 1, 1.8, 2.6), 'sun_leaf', 0.6, form='dome', line=0.3)
            return
        if n > 2:
            for i in range(5 if n == 3 else 8):
                lupin(L, -36 + i * (18 if n == 3 else 10.4) + R(L, -2, 2), -4, R(L, 36, 54) * (0.8 if n == 3 else 1), ('wisteria', 'radish', 'blossom')[i % 3])
        kinds = [('cloud', 0.95), ('yellow', 0.7), ('blossom', 0.6), ('orange', 0.66), ('radish', 0.62)]
        for i in range((0, 0, 9, 13, 20)[n]):  # daisies and poppies, tall behind, low in front
            x, y = R(L, -42, 42), R(L, -3, 2)
            h = R(L, 11, 20) + 7 * (n - 2)
            m, v = kinds[int(R(L, 0, 4.99))]
            b, r = R(L, -3, 4), R(L, 3.4, 4.8)
            L.stroke(f'M{x} {y}Q{x} {y - h * 0.6} {x + b} {y - h}', 'leaf_green', 0.46, 1.3)
            if n == 2 and i % 3 == 0:
                L.shape(oval(x + b, y - h, 2, 2.8), m, v - 0.1, form='dome', line=0.4)
            else:
                bloom(L, x + b, y - h, r, m, v)


for n_ in (1, 2, 3, 4):
    grows(n_)


@piece('draughts', 2370, 530, 2494, 596, 76)
def _(L):
    """a round stone table with a board let into it, and two stumps to sit on. The pieces are drawn by js/park.js"""
    with at(L, X['table'], 0):
        L.shade(oval(-3, 6, 52, 4), 3, 0.45)
        for x in (-43, 43):
            L.shape(f'M{x - 11} 6Q{x - 10} -4 {x - 9.5} -19H{x + 9.5}Q{x + 10} -4 {x + 11} 6Z', 'bark', 0.44, form='column', line=0.7, grain=90)
            for i in range(24):
                a, b = x + R(L, -9, 9), R(L, -15, 4)
                L.stroke(f'M{a} {b}v{-R(L, 3, 6)}', 'bark', 0.4 + 0.02 * (a - x) + R(L, -0.2, 0.2), R(L, 0.9, 1.7), 0.8)
            L.shape(oval(x, -19.5, 10, 2.9), 'birch', 0.6, line=0.7)
            L.stroke(oval(x, -19.5, 5.4, 1.5), 'birch', 0.2, 0.5, 0.6)
        L.shape('M-7 5Q-4 -10 -9 -32H9Q4 -10 7 5Z', 'chalk', 0.46, form='column', line=0.8)
        L.shape('M-15 6Q-13 0 0 0T15 6Z', 'chalk', 0.56, form='dome', line=0.7)
        L.shape('M-29 -36Q-28 -30 0 -29T29 -36Z', 'chalk', 0.42, line=0.8)
        L.shape(oval(0, -37, 29.5, 5.4), 'chalk', 0.7, line=0.9, texture=0.06)
        n = 6  # the board, seen from low down
        for j in range(4):
            for i in range(n):
                y0, y1 = -40.6 + j * 1.8, -38.8 + j * 1.8
                w0, w1 = 15 + j * 0.9, 15.9 + j * 0.9
                a, b = -1 + 2 * i / n, -1 + 2 * (i + 1) / n
                L.shape(f'M{a * w0} {y0}L{b * w0} {y0}L{b * w1} {y1}L{a * w1} {y1}Z', 'cream' if (i + j) % 2 else 'walnut', 0.6, line=0, texture=0)
        L.stroke('M-15 -40.600H15L18.600 -33.400H-18.600Z', 'walnut', 0.2, 0.7)
        for x in (-57, 58):
            tuft(L, x, 5, 10, 7)


DECK_UP = 62  # how high the deck of the ship lies over the path


@piece('playship', 2828, 380, 3076, 600, 77)
def _(L):
    """a ship on dry land, built by somebody who likes children: a ladder at the stern, a wheel, a mast with a patched sail, and a slide over the bow"""
    H = DECK_UP
    with at(L, X['ship'], 0):
        L.shade('M6 8Q70 2 150 8L196 6V12H6Z', 4, 0.5)
        # mast, rigging, sail
        for d in ('M66 -196L14 -78', 'M66 -196L126 -74', 'M66 -150L24 -80'):
            L.stroke(d, 'rope', 0.4, 1.3, 0.9)
        plank(L, 63, -200, 7, 142, 'pine', 0.6, veins=False, form='column', line=0.8)
        plank(L, 32, -186, 74, 4.6, 'pine', 0.66, veins=False, form='roll', line=0.7)
        s_ = 'M34 -182H104Q100 -168 108 -150T113 -122Q86 -128 70 -122T30 -124Q42 -138 38 -154T34 -182Z'  # the wind stands in it
        L.shape(s_, 'linen', 0.66, line=0.9, form='dome', texture=0.05)
        k = L.mask(s_)
        for i in range(3):
            L.shape(f'M28 {-172 + i * 17}Q68 {-164 + i * 17} 110 {-172 + i * 17}V{-164 + i * 17}Q68 {-156 + i * 17} 28 {-164 + i * 17}Z', 'red_cloth', 0.6, line=0, clip=k, texture=0.05)
        L.shape('M44 -147L58 -149L59 -136L46 -134Z', 'blue', 0.6, line=0.5)  # a patch, and its stitches
        L.stroke('M45.500 -145.500L56.500 -147L57.500 -137.500L47 -135.800Z', 'linen', 0.9, 0.7, 0.8)
        L.shade('M34 -184H48L46 -124H34Z', 6, 0.3, clip=k)
        L.shape('M70 -199L96 -192L70 -184Z', 'yellow', 0.66, line=0.7)
        L.shape(oval(66.5, -202, 4, 4), 'brass', 0.64, form='dome', line=0.6)
        # the hull: broad planks, a white band, a bow that rises
        d = f'M9 {-H - 1}Q9 -26 24 5H108Q128 -16 134 {-H - 1}Z'
        L.shape(d, 'teal', 0.5, line=1.0, texture=0.06)
        k = L.mask(d)
        for i in range(6):
            y = -H + 2 + i * 11
            L.stroke(f'M0 {y + 10}Q70 {y + 13} 144 {y + 8}', 'teal', 0.12, 0.9, 0.75)
            L.stroke(f'M0 {y + 11.4}Q70 {y + 14.4} 144 {y + 9.4}', 'teal', 0.8, 0.8, 0.5)
            for j in range(3):
                x = R(L, 14, 126)
                L.stroke(f'M{x} {y + 1}v9', 'teal', 0.14, 0.7, 0.6)
        L.shape(f'M0 {-H + 3}Q70 {-H + 8} 146 {-H}V{-H + 11}Q70 {-H + 18} 0 {-H + 14}Z', 'cream', 0.68, line=0.6, clip=k)
        L.shade('M0 -76Q8 -30 22 6H46L30 -76Z', 9, 0.36, clip=k)
        L.glow('M100 -70H142Q132 -18 112 5H100Z', 9, 0.18, '#ffe9b0', k)
        for x in (44, 76, 106):
            porthole(L, x, -30, 7.4)
        L.shape(oval(125, -46, 2.6, 2.6), 'brass', 0.7, form='dome', line=0.5)
        plank(L, 12, -H - 3, 118, 6, 'pine', 0.7, line=0.85)  # the deck
        # stern rail and the wheel on its post
        for x in (18, 34):
            plank(L, x, -H - 28, 3.6, 26, 'pine', 0.6, veins=False, line=0.6)
        plank(L, 14, -H - 31, 28, 4.6, 'pine', 0.72, veins=False, form='roll', line=0.7)
        plank(L, 98, -H - 30, 5.6, 28, 'walnut', 0.5, veins=False, form='column', line=0.7)
        w_ = (101, -H - 36)
        for i in range(8):
            q = i * math.pi / 4 + 0.2
            L.stroke(f'M{w_[0]} {w_[1]}L{w_[0] + math.cos(q) * 16.5} {w_[1] + math.sin(q) * 16.5}', 'walnut', 0.24, 3.4)
            L.stroke(f'M{w_[0]} {w_[1]}L{w_[0] + math.cos(q) * 16} {w_[1] + math.sin(q) * 16}', 'cherry', 0.66 + 0.1 * math.cos(q), 2)
        L.stroke(oval(*w_, 11, 11), 'walnut', 0.16, 4.8)
        L.stroke(oval(*w_, 11, 11), 'cherry', 0.6, 3.2)
        L.shape(oval(*w_, 3, 3), 'brass', 0.66, form='dome', line=0.5)
        # chocks that hold her upright
        for x in (26, 92):
            L.shape(f'M{x - 7} 7L{x + 1} -10H{x + 11}L{x + 19} 7Z', 'walnut', 0.5, line=0.8, grain=90)
        # the slide: over the bow, down to the sand
        s_ = f'M128 {-H - 2}Q140 {-H - 2} 150 {-H + 9}L186 -8Q192 -1 204 -1V7Q186 7 180 0L144 {-H + 17}Q138 {-H + 10} 128 {-H + 8}Z'
        for x, y in ((158, -38), (180, -10)):
            plank(L, x - 2, y, 5, -y + 5, 'pine', 0.48, veins=False, line=0.7)
        L.shape(s_, 'copper', 0.56, line=0.95, texture=0.03)
        L.stroke(f'M128 {-H - 3}Q140 {-H - 3} 151 {-H + 8}L187 -9Q193 -2 204 -2', 'yellow', 0.66, 3.2)
        L.stroke(f'M130 {-H - 4}Q140 {-H - 4} 152 {-H + 7}L188 -10Q194 -3 204 -3', 'yellow', 0.95, 1, 0.8)
        # the ladder at the stern
        for x in (-11.5, 20):  # as wide as his two hands
            plank(L, x, -H - 32, 4.4, H + 36, 'pine', 0.66, veins=False, line=0.8)
        for i in range(6):
            plank(L, -9, -H + 4 + i * 10.65, 31, 3.4, 'pine', 0.76, veins=False, form='roll', line=0.6)
        for x in (-18, 60, 134, 210):
            tuft(L, x, 7, 11, 8)
        wildflowers(L, 30, 120, 7, (5, 11), 22, r=1.7)


# the quay goes on under the park, and its end moves with it
town.QUAY = town.QUAY[0], 12


@piece('shoreend', 3000, 400, 3200, 664, 14)
def _(L):
    with at(L, 3044, 0):
        grown_tree(L, 60, 2, 150, 112, 58, 13, lean=6)
        for x, r in ((6, 20), (96, 17)):
            leafage(L, x, -9, r, 13, 'crown', 0.36, 3.6, 1.1, 0.5)
        wildflowers(L, 0, 100, 3, (7, 15), 26)
    rocks(L, 3064, 3192)


ORDER[ORDER.index('oldtree') : ORDER.index('oldtree')] = PARK
ORDER.remove('shoreend')
ORDER.insert(ORDER.index('green'), 'shoreend')
SHARP |= {'wisteria': 1.6, 'green': 1.6}


def park_game():
    """what js/town-art.js says about the park: where each part that js/park.js draws has its corner and its size"""
    return PARTS_


if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor

    k = float(next((a[2:] for a in sys.argv if a.startswith('k=')), 1))
    names = [a for a in sys.argv[2:] if '=' not in a] or ['quay', 'shoreend', *PARK, *PARTS_]
    with ProcessPoolExecutor(4) as E:
        P = dict(E.map(paint_one, names))
    x0 = 2080
    o = Image.new('RGB', (int(1140 * k), int(690 * k)), (120, 190, 226))
    for n in [n for n in ORDER if n in P]:
        a, b, c, d = TOWN[n][0]
        im = Image.fromarray(P[n]).resize((round((c - a) * k), round((d - b) * k)), Image.LANCZOS)
        for x in [town.QUAY[0] + q * PAVE for q in range(town.QUAY[1])] if n == 'quay' else [a]:
            o.paste(im, (int((x - x0) * k), int(b * k)), im)
    for i, n in enumerate(q for q in PARTS_ if q in P):
        a, b, c, d = TOWN[n][0]
        im = Image.fromarray(P[n]).resize((round((c - a) * k), round((d - b) * k)), Image.LANCZOS)
        x = X['bed'] if i == 3 or len(P) < 6 else 2140 + i * 120
        o.paste(im, (int((x + a - x0) * k), int((GROUND + (0 if x == X['bed'] else -300) + b) * k)), im)
    o.save(sys.argv[1])
