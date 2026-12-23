"""THE FULL MOON MARKET: what is wheeled onto the quay of Lantern Harbor every seventh evening and is gone the next morning.
python3 art/kit/market.py out.png [k=2]. js/market.js puts it where it belongs."""

import sys

from park import *


def wheel(L, x, r=15):
    L.shade(oval(x - 2, 1, r, 3), 2, 0.4)
    L.shape([*path(oval(x, -r, r, r)), *path(oval(x, -r, r - 4, r - 4))], 'walnut', 0.46, line=0.7)
    for i in range(8):
        q = i * math.pi / 8
        L.stroke(f'M{x - math.cos(q) * (r - 3)} {-r - math.sin(q) * (r - 3)}L{x + math.cos(q) * (r - 3)} {-r + math.sin(q) * (r - 3)}', 'walnut', 0.56, 1.7, 1, False)
    L.shape(oval(x, -r, 3.4, 3.4), 'iron', 0.5, form='dome', line=0.6)


def cart(L, w, cloth, wood='oak'):
    """two wheels, a deck at 42, two posts, a striped cloth"""
    for x in (-w / 2 + 5, w / 2 - 10):
        L.shape(rect(x, -118, 5, 78), wood, 0.44, form='column', grain=90, line=0.7)
    awning(L, -w / 2 - 2, 128, w + 4, cloth, 22, 7)
    L.shade(rect(-w / 2, -44, w, 34), 4, 0.4)
    n = 7
    for i in range(n):
        plank(L, -w / 2 + 3 + i * (w - 6) / n, -40, (w - 6) / n, 24, wood, 0.48 + 0.07 * (i % 2), line=0.6)
    plank(L, -w / 2, -16, w, 5, 'walnut', 0.44, line=0.7)
    plank(L, -w / 2 - 5, -45, w + 10, 6.5, 'oak_light', 0.64, line=0.75)
    plank(L, w / 2 - 4, -36, 26, 4, 'walnut', 0.5, line=0.6)  # the handle
    wheel(L, -w / 2 + 24), wheel(L, w / 2 - 24)


def paperlamp(L, x, y, r=9, m='lampshade'):
    L.shape(oval(x, y, r, r * 0.9), m, 0.74, form='dome', line=0.6)
    for i in (-0.55, -0.2, 0.2, 0.55):
        z = r * math.sqrt(1 - i * i)
        L.stroke(f'M{x - z} {y + i * r * 0.9}Q{x} {y + i * r * 0.9 + 2} {x + z} {y + i * r * 0.9}', m, 0.36, 0.5, 0.7, False)
    for s in (-1, 1):
        L.shape(rect(x - 3.4, y + s * r * 0.9 - 1.3, 6.8, 2.6), 'walnut', 0.4, line=0.4)


@apart('m_swap', -72, -150, 88, 6, 81)
def _(L):
    """Kiki and Bas: whatever one has too much of for whatever one has not got"""
    cart(L, 118, ('yellow', 'linen'))
    for i, (x, h, m) in enumerate(((-50, 17, 'glaze'), (-36, 22, 'blossom'), (-22, 16, 'orange'))):  # jars of shells, glass, buttons
        L.shape(f'M{x} -45V{-45 - h}Q{x + 5.500} {-49 - h} {x + 11} {-45 - h}V-45Z', 'cloud', 0.7, line=0.6, a=0.6)
        for q in range(12):
            L.shape(oval(x + R(L, 2, 9), -45 - R(L, 1.5, h - 3), 2, 1.7), m, R(L, 0.45, 0.8), form='dome', line=0.3)
        plank(L, x - 0.5, -48 - h, 12, 4, 'oak', 0.6, line=0.45, veins=False)
    for i in range(5):  # feathers in a pot
        q = (i - 2) * 0.26
        X, Y = 4 + math.sin(q) * 26, -56 - math.cos(q) * 22
        ux, uy = math.sin(q), -math.cos(q)
        at_ = lambda t, e: f'{4 + (X - 4) * t - uy * e:.1f} {-52 + (Y + 52) * t + ux * e:.1f}'
        m, v = (('slate', 0.62), ('cloud', 0.85), ('orange', 0.6), ('cloud', 0.8), ('teal', 0.55))[i]
        L.shape(f'M{at_(0.3, 0)}Q{at_(0.5, 5)} {at_(0.85, 4)}Q{at_(1, 2.4)} {at_(1.12, 0)}Q{at_(0.95, -3)} {at_(0.8, -3.4)}Q{at_(0.5, -4)} {at_(0.3, 0)}Z', m, v, line=0.5)
        L.stroke(f'M4 -52L{X} {Y}', 'walnut', 0.5, 0.7, 0.9, False)
        for t in (0.5, 0.64, 0.78):
            L.stroke(f'M{at_(t, 0)}L{at_(t + 0.14, 3.2)}M{at_(t, 0)}L{at_(t + 0.14, -2.8)}', m, v - 0.35, 0.45, 0.7, False)
    L.shape('M-1 -57H9L7.500 -45H0.500Z', 'terracotta', 0.55, form='column', line=0.6)
    crate(L, 20, -45, 32, 15)
    for i, m in enumerate(('leaf_green', 'red_cloth', 'yellow', 'oak')):  # beech nuts, a top, a ball, a small boat
        L.shape(oval(25 + i * 7, -61 - (i % 2) * 2, 4, 4), m, 0.6, form='dome', line=0.45)
    plank(L, -34, -35, 68, 15, 'cream', 0.72, line=0.7, veins=False)
    L.write('SWAPS', 0, -23.600, 11, 'red_cloth', 0.45)
    paperlamp(L, -40, -88), paperlamp(L, 40, -86, 8, 'yellow')


@apart('m_flowers', -72, -150, 88, 6, 82)
def _(L):
    """Ivy: seeds at half the price, because it is a full moon and she is in a good mood"""
    cart(L, 118, ('radish', 'linen'), 'oak_light')
    for x, m, v in ((-44, 'radish', 0.6), (-22, 'yellow', 0.7), (2, 'wisteria', 0.66), (25, 'cloud', 0.95), (46, 'orange', 0.7)):
        L.shape(f'M{x - 8} -57H{x + 8}L{x + 6} -45H{x - 6}Z', 'steel' if x % 4 else 'copper', 0.55, form='column', line=0.6)
        for i in range(11):
            a, b = x + R(L, -10, 10), -64 - R(L, 0, 14)
            L.stroke(f'M{x + (a - x) * 0.4} -57L{a} {b}', 'leaf_green', 0.45, 1, 0.9)
            leaf(L, (a + x) / 2, (b - 57) / 2, 6, R(L, -60, 60), 'leaf_green', 0.5)
        for i in range(10):
            a, b, q0 = x + R(L, -11, 11), -66 - R(L, 0, 15), R(L, 0, 6)
            for p in range(5):
                q = q0 + p * 1.257
                L.shape(oval(a + math.cos(q) * 2.2, b + math.sin(q) * 1.9, 1.9, 1.6), m, v + R(L, -0.1, 0.1), line=0.25, texture=0)
            L.shape(oval(a, b, 1.1, 1), 'yellow' if m != 'yellow' else 'orange', 0.75, line=0)
    for i in range(6):  # packets of seed along the front
        X = -48 + i * 17
        L.shape(rect(X, -37, 11, 15), 'paper', 0.7, line=0.5, turn=(R(L, -5, 5), X + 5, -30))
        L.shape(oval(X + 5.500, -29, 3, 3), ('radish', 'potato', 'lettuce')[i % 3], 0.6, form='dome', line=0.35)
    paperlamp(L, -40, -90, 8, 'blossom'), paperlamp(L, 40, -88)


@apart('m_contest', -66, -128, 66, 6, 84)
def _(L):
    """the longest fish: a table with a ruler as long as an eel, a scale, a jar of ribbons, and a pennant"""
    for x in (-50, 46):
        L.shape(f'M{x} 0L{x + 3} -40H{x + 8}L{x + 7} 0Z', 'oak', 0.42, line=0.7)
    L.stroke('M-46 -12H52', 'oak', 0.36, 3.4, 1, False)
    L.stroke('M-57 0V-122', 'walnut', 0.2, 4.4, 1, False), L.stroke('M-57 0V-122', 'oak', 0.6, 2.8, 1, False)
    L.shape('M-56 -121Q-40 -125 -24 -117T4 -116L-10 -107L5 -97Q-12 -95 -26 -99T-56 -98Z', 'blue', 0.52, line=0.8, texture=0.08)
    L.shape('M-46 -110Q-37 -118 -27 -111L-20 -115L-22 -109L-20 -103L-27 -107Q-37 -101 -46 -110Z', 'cream', 0.82, line=0.5)
    d = 'M-58 -42H56L58 -30Q50 -25 44 -30T30 -30T16 -30T2 -30T-12 -30T-26 -30T-40 -30T-60 -30Z'
    L.shade(shift(d, 0, 4), 3, 0.4)
    plank(L, -60, -46, 118, 6, 'oak_light', 0.6, line=0.7)
    L.shape(d, 'linen', 0.76, line=0.7, texture=0.06)
    for i in range(7):
        L.stroke(f'M{-50 + i * 16} -41V-30', 'red_cloth', 0.6, 3, 0.8, False)
    plank(L, -52, -51, 74, 5, 'yellow', 0.66, line=0.6, veins=False)
    for i in range(15):
        L.stroke(f'M{-49 + i * 5} -51V{-47.5 if i % 5 else -46}', 'ink', 0.3, 0.8, 0.9, False)
    fish_ = 'M-42 -56Q-24 -67 -4 -58L8 -64L6 -56L8 -49L-4 -54Q-24 -47 -42 -56Z'
    L.shape(fish_, 'sage', 0.5, form='dome', line=0.8, mottle=0.12)
    L.shape(oval(-35, -57.5, 1.6, 1.6), 'cream', 0.9, line=0.5)
    L.stroke('M-29 -61Q-26 -56 -29 -52', 'ink', 0.4, 0.9, 0.8, False)
    L.shape('M30 -47V-62Q30 -65 33 -65H45Q48 -65 48 -62V-47Z', 'glass' if 'glass' in MATERIALS else 'cloud', 0.6, line=0.7, a=0.85)
    for a, m in ((33, 'blue'), (38, 'red_cloth'), (43, 'yellow')):
        L.stroke(f'M{a} -49Q{a - 3} -58 {a + 1} -68Q{a + 6} -73 {a + 3} -66', m, 0.6, 2.6, 1, False)


for n_, m_ in (('m_lamp', 'lampshade'), ('m_lamp2', 'orange'), ('m_lamp3', 'blossom')):

    def _(L, m=m_):
        L.stroke('M0 0V6', 'iron', 0.3, 1, 1, False)
        paperlamp(L, 0, 14, 9, m)

    apart(n_, -11, 0, 11, 25, 83)(_)


SHARP |= {'m_contest': 1.6, 'm_swap': 1.6, 'm_flowers': 1.6}

if __name__ == '__main__':
    k = float(next((a[2:] for a in sys.argv if a.startswith('k=')), 2))
    o = Image.new('RGB', (int(440 * k), int(170 * k)), (120, 150, 190))
    for i, n in enumerate(q for q in PARTS_ if q.startswith('m_')):
        a, b, c, d = PARTS_[n]
        im = Image.fromarray(paint_one(n)[1]).resize((round((c - a) * k), round((d - b) * k)), Image.LANCZOS)
        o.paste(im, (int(((80 + i * 170 if i < 2 else 330 + (i - 2) * 30) + a) * k), int((160 + b if i < 2 else 40) * k)), im)
    o.save(sys.argv[1])
