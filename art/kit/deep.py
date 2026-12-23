"""UNDER THE WATER of Lantern Harbor: what stands behind (the foot of the quay), the ground, weeds, the boat below her waterline, three fish as they swim.
A trial (docs/PLAN.md, 2a+f). python3 art/kit/deep.py writes img/deep_*.webp and js/deep-art.js; python3 art/kit/deep.py look out.png shows them together.

Colours are painted as they are in the air; js/deep.js lays the blue of the water over them, thicker the deeper."""

import json
import os
import re
import sys

from town import *
from items import RECIPE

DEEP = {}
WIDE = 1200  # the ground and the quay repeat after so many units
SEA_FLOOR = 0


def deep(n, x0, y0, x1, y1, seed=1, k=2):
    DEEP[n] = k
    return piece('deep_' + n, x0, y0, x1, y1, seed, ground=0)


def twice(f):
    """what crosses the right edge comes in again on the left, so the picture can stand beside itself"""

    def g(L):
        for dx in (-WIDE, 0, WIDE):
            with at(L, dx, 0):
                f(L, dx)

    return g


# ---------- behind: the foot of the quay, old stone below, piles before it ----------
@deep('quay', 0, -420, WIDE, 8, 5, 1.5)
def _(L):
    r = np.random.default_rng(12)
    L.shape(f'M-20 -440H{WIDE + 20}V20H-20Z', 'slate', 0.3, line=0, texture=0.03, mottle=0.04)
    y = -420
    j = 0
    while y < 0:  # blocks as long as they came out of the ground, no two rows alike
        h = 34 + r.integers(0, 14)
        cuts, x = [], (j % 2) * 40 + int(r.integers(0, 24))
        while x < WIDE - 30:
            cuts.append(x)
            x += int(r.integers(56, 118))
        for a, b in zip(cuts, [*cuts[1:], cuts[0] + WIDE]):
            for dx in (0, -WIDE):
                A, B = a + dx + 2, b + dx - 2
                if B < -10 or A > WIDE + 10:
                    continue
                e = [float(v) for v in np.random.default_rng(int(a * 7 + y) + 999).uniform(0, 5, 8)]
                d = f'M{A + e[0]} {y + 2 + e[1] * 0.5}L{B - e[2]} {y + 2 + e[3] * 0.5}L{B - e[4] * 0.4} {y + h - 2 - e[5]}L{A + e[6] * 0.6} {y + h - 2 - e[7] * 0.5}Z'
                v = 0.34 + 0.16 * ((int(a * 13 + y * 7) % 10) / 10)
                L.shape(d, 'slate' if (int(a) + j) % 4 else 'teal', v + 0.06, line=0.4, g=0.1, reach=10, texture=0.03, mottle=0.05)
                L.stroke(f'M{A + 6} {y + 5}L{B - 8} {y + 5 + e[3] * 0.3}', 'cloud', 0.7, 0.9, 0.25)
        y += h
        j += 1
    for i in range(120):  # weed in the joints, more of it near the light
        x, y = float(r.uniform(0, WIDE)), float(-420 + 380 * r.random() ** 1.8)
        for q in range(4):
            L.stroke(f'M{x + q * 2.4} {y}q{r.uniform(-3, 3):.1f} {r.uniform(5, 10):.1f} {r.uniform(-2, 4):.1f} {r.uniform(12, 24):.1f}', 'kelp', float(r.uniform(0.3, 0.7)), 1.7, 0.7)


@deep('pile', -20, -430, 20, 10, 8)
def _(L):
    """one leg of the quay: a trunk that has stood in the sea for a hundred years"""
    d = 'M-10 -440L10 -440L11 -300L9 -210L12 -90L13 6L-13 6L-11 -120L-9 -230L-11 -330Z'
    bole(L, d, 0.42, 'bark', 0.3, (-14, -430, 14, 8))
    m = L.mask(d)
    for y in range(-420, 0, 23):
        L.stroke(f'M-9 {y}Q-3 {y + 6} -6 {y + 17}M4 {y + 3}L6 {y + 15}', 'ink', 0.3, 0.8, 0.5)
    L.shape('M-14 -196L14 -200L14 -190L-14 -186Z', 'iron', 0.4, line=0.5)
    r = np.random.default_rng(4)
    for i in range(70):  # mussels and barnacles, thick where the tide goes up and down
        x, y = float(r.uniform(-10, 10)), float(-430 + 300 * r.random() ** 2.2)
        if i % 3:
            L.shape(f'M{x - 2.4} {y + 2}L{x - 1} {y - 1.6}L{x + 1} {y - 1.8}L{x + 2.6} {y + 2}Z', 'chalk', 0.6, line=0.35, clip=m)
            L.stroke(f'M{x - 0.6} {y - 1}h1.2', 'ink', 0.2, 0.7, 0.7)
        else:
            L.shape(f'M{x} {y - 4}L{x + 2.4} {y}L{x + 0.8} {y + 4}L{x - 1.8} {y + 2}Z', 'slate', 0.3, form='dome', line=0.4)


# ---------- the ground ----------
def pot(L, x, y, k=1.0, turn=0, m='terracotta'):
    """a jar for oil that fell from a boat long ago: two handles, a chipped lip"""
    a = math.radians(turn)

    def t(d):
        n = [float(v) for v in re.findall(r'-?\d+\.?\d*', d)]
        P = iter([(x + (p - x) * math.cos(a) - (q - y) * math.sin(a), y + (p - x) * math.sin(a) + (q - y) * math.cos(a)) for p, q in zip(n[::2], n[1::2])])
        return re.sub(r'-?\d+\.?\d*\s+-?\d+\.?\d*', lambda _: '%.2f %.2f' % next(P), d)

    L.stroke(t(f'M{x - 5 * k} {y - 47 * k}Q{x - 17 * k} {y - 48 * k} {x - 13 * k} {y - 31 * k}M{x + 5 * k} {y - 47 * k}Q{x + 17 * k} {y - 48 * k} {x + 13 * k} {y - 31 * k}'), m, 0.4, 3.4 * k, 1)
    d = f'M{x - 7 * k} {y - 54 * k}L{x + 3 * k} {y - 54.6 * k}L{x + 7.4 * k} {y - 51 * k}L{x + 5 * k} {y - 48 * k}L{x + 5.4 * k} {y - 39 * k}L{x + 15 * k} {y - 30 * k}L{x + 16.4 * k} {y - 19 * k}L{x + 10 * k} {y - 5 * k}L{x + 4 * k} {y + 2 * k}L{x - 4 * k} {y + 2 * k}L{x - 11 * k} {y - 7 * k}L{x - 16.4 * k} {y - 20 * k}L{x - 14 * k} {y - 31 * k}L{x - 5.4 * k} {y - 39 * k}L{x - 5 * k} {y - 48 * k}Z'
    L.shape(t(d), m, 0.54, form='dome', line=0.7, texture=0.06, mottle=0.12)
    L.stroke(t(f'M{x - 14 * k} {y - 27 * k}Q{x} {y - 22 * k} {x + 15 * k} {y - 27 * k}M{x - 15 * k} {y - 22 * k}Q{x} {y - 17 * k} {x + 15.6 * k} {y - 22 * k}'), 'plum', 0.34, 1 * k, 0.6)


@deep('floor', 0, -96, WIDE, 210, 9)
@twice
def _(L, dx):
    r = np.random.default_rng(31)
    if dx == 0:
        L.shape(f'M-30 0Q110 -13 260 -3Q430 9 600 -6Q790 -18 930 -2Q1070 8 {WIDE + 30} 0V230H-30Z', 'honey', 0.56, line=0.4, texture=0.02, mottle=0.03)
    for i in range(46):  # what the current writes into the sand
        x, y = float(r.uniform(0, WIDE)), float(r.uniform(12, 200))
        w = float(r.uniform(50, 130)) * (0.7 + y / 200)
        L.stroke(f'M{x} {y}q{w * 0.25} {-3 - y * 0.02} {w * 0.5} 0q{w * 0.25} {3 + y * 0.02} {w * 0.5} 0', 'honey', 0.24, 1.7 + y * 0.006, 0.5)
        L.stroke(f'M{x + 3} {y + 3}q{w * 0.25} {-3 - y * 0.02} {w * 0.5} 0q{w * 0.25} {3 + y * 0.02} {w * 0.5} 0', 'cream', 0.92, 1.4, 0.5)
    for x, y, w, h, m in ((92, 12, 78, 52, 'stone'), (150, 20, 44, 27, 'slate'), (520, 8, 96, 66, 'slate'), (585, 20, 52, 30, 'stone'), (468, 22, 40, 22, 'stone'), (905, 14, 70, 40, 'stone'), (1115, 16, 86, 58, 'slate'), (1064, 28, 38, 20, 'stone')):
        L.shade(oval(x - 5, y + 2, w * 0.6, 6), 4, 0.4)
        boulder(L, x, y, w, h, m, 0.44)
    for x, y, k, t, m in ((250, 20, 1, 0, 'terracotta'), (292, 34, 0.8, 84, 'terracotta'), (735, 30, 0.95, -74, 'orange')):
        L.shade(oval(x + (30 if t > 50 else -30 if t < -50 else -4), y + 2, 30 if t else 17, 5), 4, 0.4)
        pot(L, x, y, k, t, m)
    # an anchor somebody still misses, and its chain
    L.shade(oval(1006, 32, 40, 5), 4, 0.36)
    with at(L, 1000, 30):
        for d in ('M0 -60L-14 -2', 'M-15 -48L13 -41', 'M-46 -20Q-34 2 -13 0Q9 3 26 -10'):
            L.stroke(d, 'ink', 0.2, 8, 1)
            L.stroke(d, 'iron', 0.42, 5.6, 1)
            L.stroke(shift(d, 0.8, -1), 'copper', 0.6, 1.4, 0.7)
        L.shape('M-52 -30L-36 -20L-48 -10Z', 'iron', 0.42, line=0.6), L.shape('M33 -20L18 -12L31 -1Z', 'iron', 0.42, line=0.6)
        for i in range(9):
            L.stroke(oval(4 + i * 7, -64 + min(i * 13, 66) + (i % 2) * 2, 4.4, 3), 'iron', 0.36, 1.8, 1)
    for x, y, m in ((372, 44, 'orange'), (842, 30, 'radish'), (640, 66, 'wisteria')):  # stars of the sea
        P = [(x + (11 if i % 2 == 0 else 4.4) * math.sin(i * math.pi / 5 + x), y - (6.4 if i % 2 == 0 else 2.6) * math.cos(i * math.pi / 5 + x)) for i in range(10)]
        L.shade(oval(x - 1, y + 3, 11, 4), 1.4, 0.36)
        L.shape('M' + 'L'.join(f'{a:.1f} {b:.1f}' for a, b in P) + 'Z', m, 0.6, form='dome', line=0.5)
    for i in range(80):
        x, y = float(r.uniform(0, WIDE)), float(r.uniform(16, 150))
        if i % 4 == 0:
            L.shape(f'M{x - 3} {y + 1.6}L{x - 2.4} {y - 1.4}L{x} {y - 2.6}L{x + 2.6} {y - 1.2}L{x + 3} {y + 1.6}Z', ('blossom', 'chalk', 'cloud')[i % 3], 0.66, line=0.35)
        else:
            w = float(r.uniform(1.6, 5))
            L.shape(f'M{x - w} {y + w * 0.5}L{x - w * 0.6} {y - w * 0.4}L{x + w * 0.5} {y - w * 0.5}L{x + w} {y + w * 0.4}Z', ('stone', 'slate', 'driftwood')[i % 3], 0.5, line=0.35)


# ---------- what sways: one bunch each, painted straight; js/deep.js bends it ----------
def blades(L, n, h, w, m, seed, wide=5.0, notch=False):
    r = np.random.default_rng(seed)
    for i in sorted(range(n), key=lambda i: r.random()):
        x = (i / max(1, n - 1) - 0.5) * w
        t, b, a = h * float(r.uniform(0.6, 1)), wide * float(r.uniform(0.7, 1.15)), float(r.uniform(-8, 8))
        v = float(r.uniform(0.3, 0.72))
        X = lambda f: x * (0.55 + 0.5 * f) + a * math.sin(f * 3.4)
        F = [k / 7 for k in range(8)]
        left = [(X(f) - b * (0.5 + 0.5 * math.sin(f * 2.6)) * (1 - f**4), -t * f) for f in F]
        right = [(X(f) + b * (0.5 + 0.5 * math.sin(f * 2.6)) * (1 - f**4) * (0.72 if notch and k % 2 else 1), -t * f) for k, f in enumerate(F)]
        d = 'M' + 'L'.join(f'{p:.1f} {q:.1f}' for p, q in left + right[::-1]) + 'Z'
        L.shape(d, m, v, form='column', line=0.55, texture=0.03)
        L.stroke('M' + 'L'.join(f'{X(f):.1f} {-t * f:.1f}' for f in F[:-1]), m, v + 0.26, 0.9, 0.7)


@deep('weed1', -46, -176, 46, 6, 3)
def _(L):
    blades(L, 7, 168, 44, 'kelp', 3, 5.6, True)


@deep('weed2', -36, -92, 36, 6, 4)
def _(L):
    blades(L, 13, 86, 46, 'leaf_green', 8, 2.7)


@deep('weed3', -34, -66, 34, 6, 5)
def _(L):
    blades(L, 9, 58, 38, 'plum', 5, 4, True)


# ---------- the boat below her waterline: 0 is the stern, HULL the bow; js/deep.js stretches the middle when she grows ----------
HULL = 790


@deep('hull', -14, -4, HULL + 16, 104, 6)
def _(L):
    d = f'M4 -10H{HULL}L{HULL - 14} 20L{HULL - 44} 48L{HULL - 96} 68L{HULL - 170} 76H92L40 68L20 40L8 12Z'
    L.shape(f'M70 70H{HULL - 160}L{HULL - 190} 88H96L74 92Z', 'walnut', 0.3, line=0.7)
    L.shape(d, 'red_cloth', 0.4, line=0.8, texture=0.03, mottle=0.03, g=0.24, reach=36)
    m = L.mask(d)
    for i, y in enumerate((8, 22, 36, 50, 63)):
        q = f'M-6 {y}H{HULL - 150}Q{HULL - 60} {y - 2} {HULL + 10} {y - 24}'
        L.stroke(q, 'plum', 0.1, 1.3, 0.7), L.stroke(shift(q, 0, 1.5), 'red_cloth', 0.86, 0.8, 0.4)
    r = np.random.default_rng(3)
    for i in range(34):
        x, y = float(r.uniform(10, HULL - 40)), float(r.uniform(0, 5) + 14 * (i % 5))
        L.stroke(f'M{x} {y + 1}v11', 'plum', 0.14, 1, 0.5)
    L.shape(f'M-10 -10H{HULL + 10}V3Q{HULL * 0.7} 6 {HULL * 0.5} 3T-10 4Z', 'cream', 0.6, line=0, clip=m)
    for i in range(110):  # what has moved in since the last time she was on land
        x, y = float(r.uniform(16, HULL - 60)), float(70 * r.random() ** 0.8)
        w = float(r.uniform(1.4, 3.2))
        L.shape(f'M{x - w} {y + w}L{x - w * 0.4} {y - w * 0.7}L{x + w * 0.5} {y - w * 0.6}L{x + w} {y + w}Z', 'chalk', 0.62, line=0.35, clip=m)
    for i in range(26):
        x = 100 + i * 21 + float(r.uniform(-8, 8))
        for q in range(3):
            L.stroke(f'M{x + q * 2.6} {74 + q}q{r.uniform(-3, 3):.1f} 7 {r.uniform(-2, 5):.1f} {r.uniform(12, 24):.1f}', 'kelp', float(r.uniform(0.3, 0.7)), 1.6, 0.9)
    # rudder and screw
    L.shape('M6 6L-10 10L-12 66L-4 78L14 74L18 40Z', 'walnut', 0.42, line=0.7, texture=0.05)
    L.stroke('M-10 24L10 22M-11 52L15 50', 'iron', 0.4, 3, 1)
    L.shape('M34 66L44 50L49 54L43 68L52 80L46 86L36 74L26 78L24 70Z', 'brass', 0.56, form='dome', line=0.6)


# ---------- the three fish of the trial: the recipe from the bag, painted twice as large, looking left ----------
for fish_ in ('glassfin', 'puffcod', 'ribbon'):
    DEEP[fish_] = 3
    piece('deep_' + fish_, 0, 0, 64, 64, 3, ground=0, size=2)(RECIPE[fish_])


def done(n):
    x0, y0, x1, y1 = TOWN['deep_' + n][0]
    k = DEEP[n]
    return n, np.array(Image.fromarray(TOWN['deep_' + n][1]()).resize((round((x1 - x0) * k), round((y1 - y0) * k)), Image.LANCZOS))


ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor

    only = [a for a in sys.argv[1:] if a in DEEP]
    with ProcessPoolExecutor(3) as E:
        P = dict(E.map(done, only or DEEP))
    for n, z in P.items():
        print(n, z.shape)
        Image.fromarray(z).save(os.path.join(ROOT, 'img', f'deep_{n}.webp'), quality=84, method=6, alpha_quality=100)
    with open(os.path.join(ROOT, 'js', 'deep-art.js'), 'w') as f:
        f.write('/* made by art/kit/deep.py: the corners of every picture below the water, round its own foot */\n')
        f.write(f"const DEEP_ART = {json.dumps({n: TOWN['deep_' + n][0] for n in DEEP})};\n")
