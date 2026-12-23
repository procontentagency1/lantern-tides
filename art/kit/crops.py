"""THE GARDEN BED: four stages of growth from one row. A new vegetable is a new row, in the order of CROPS in js/day.js.
stages   height in units after sprouting, half grown, nearly ripe, ripe (the picture is 24 x 44)
habit    'vine': up a stick, with pods;  'bulb': blades and a flower on each stalk;  'stem': leaves along a stalk;  'head': leaves folded into a ball;  'tuft': leaves straight from the root
fruit    what shows when it is ripe: (material, half width) of a root in the soil, or None;  flower: material, or None"""

from things import *

CROPS = {
    'radish': dict(
        habit='tuft',
        stages=(6, 13, 20, 24),
        leaf=('leaf_green', 'round', 0.42),
        leaves=(2, 4, 6, 7),
        fruit=('radish', 6.6),
        flower=None,
        seed=3,
    ),
    'lettuce': dict(
        habit='head', stages=(6, 9, 14, 18), leaf=('lettuce', 'round', 0.6), leaves=(2, 5, 7, 9), fruit=None, flower=None, seed=5
    ),
    'potato': dict(
        habit='stem',
        stages=(6, 15, 24, 29),
        leaf=('leaf_green', 'round', 0.42),
        leaves=(2, 6, 9, 10),
        fruit=('potato', 5.6),
        flower='linen',
        seed=8,
    ),
    'pea': dict(
        habit='vine',
        stages=(6, 18, 32, 38),
        leaf=('leaf_green', 'round', 0.56),
        leaves=(2, 5, 8, 9),
        fruit=('lettuce', 6.4),
        flower='blossom',
        seed=11,
    ),
    'tulip': dict(
        habit='bulb',
        stages=(6, 15, 23, 29),
        leaf=('sage', 'long', 0.3),
        leaves=(2, 3, 5, 5),
        fruit=None,
        flower='wisteria',
        seed=4,
    ),
    'moonbean': dict(
        habit='vine',
        stages=(6, 19, 33, 40),
        leaf=('sage', 'round', 0.62),
        leaves=(2, 5, 8, 9),
        fruit=('wisteria', 7.4),
        flower='cloud',
        seed=13,
    ),
    'cauliflower': dict(
        habit='curd',
        stages=(6, 10, 15.5, 20),
        leaf=('leaf_green', 'round', 0.46),
        leaves=(2, 5, 7, 9),
        fruit=None,
        flower='blossom',
        seed=7,
    ),
    'berry': dict(
        habit='bush',
        stages=(6, 13, 21, 26),
        leaf=('deep_leaf', 'round', 0.44),
        leaves=(2, 8, 14, 18),
        fruit=None,
        flower='blossom',
        seed=9,
    ),
}
Y = 43  # the soil


def coral(L, x, y, rx, ry, m, n=30):
    """the head of a coral cauliflower: knobs in a spiral, rosy in the folds and pale where the light falls"""
    L.shape(oval(x, y, rx, ry), m, 0.3, form='dome', line=0.45)
    P = []
    for i in range(n):
        r, a = math.sqrt((i + 0.5) / n) * 0.93, i * 2.399
        P.append((y + math.sin(a) * ry * r, x + math.cos(a) * rx * r, r))
    big = rx * 1.5 / math.sqrt(n)
    for py, px, r in sorted(P):
        s = big * (1.1 - 0.25 * r)
        lit = 0.14 * (px - x) / rx - 0.2 * (py - y) / ry
        L.shape(oval(px, py, s, s * 0.92), m, 0.62 + lit, form='dome', line=0.18, texture=0.02)
        L.glow(oval(px + s * 0.25, py - s * 0.35, s * 0.4, s * 0.28), s * 0.2, 0.6, '#fff6ea')


def pod(L, x, y, l, a, m='lettuce'):
    """a pea pod hanging from (x, y), turned by a degrees"""
    t = math.radians(a)
    at = lambda u, v: (x + u * math.cos(t) - v * math.sin(t), y + u * math.sin(t) + v * math.cos(t))
    P = [at(u * l, v * l) for u, v in ((0, 0), (0.34, 0.2), (0.36, 0.7), (0.06, 1.12), (-0.16, 0.7), (-0.16, 0.24))]
    d = 'M%.2f %.2fQ%.2f %.2f %.2f %.2fQ%.2f %.2f %.2f %.2f' % sum(((*P[0],), (*P[1],), (*P[2],), (*at(0.3 * l, 0.98 * l),), (*P[3],)), ())
    d += 'Q%.2f %.2f %.2f %.2fQ%.2f %.2f %.2f %.2fZ' % sum(((*at(-0.1 * l, 0.96 * l),), (*P[4],), (*P[5],), (*P[0],)), ())
    L.shape(d, m, 0.6, form='roll', line=0.34)
    for v in (0.34, 0.56, 0.78):
        L.shape(oval(*at(0.1 * l, v * l), 0.12 * l, 0.11 * l), m, 0.76, form='dome', line=0.12)


def tulip_head(L, x, y, r, m, a=0):
    """a closed cup of three petals; its foot is at (x, y)"""
    for d, v in ((-1, 0.46), (1, 0.58), (0, 0.7)):
        w = 0.62 if d else 0.56
        L.shape(
            [q + np.float32((x, y)) for q in path(f'M0 0Q{(d - w) * r:.2f} {-r * 0.7:.2f} {d * r * 0.72:.2f} {-r * (1.9 if d else 1.75):.2f}Q{(d * 0.8 + w) * r:.2f} {-r * 0.7:.2f} 0 0Z')],
            m,
            v,
            turn=(a, x, y),
            form='dome',
            line=0.3,
        )


def crop(L, s, habit, stages, leaf_, leaves, fruit, flower):
    h, n = stages[s], leaves[s]
    m, kind, plump = leaf_
    x = 12
    if s == 0:  # a sprout looks alike everywhere: two seed leaves on a stalk
        stem(L, (x, Y), (x + 0.6, Y - 3), (x, Y - 5), 1.4, 'lettuce', 0.6)
        for a in (-58, 58):
            leaf(L, x, Y - 4.6, 6.6, a, m, 0.62, 0.46)
        return
    if habit == 'tuft':
        for i in sorted(range(n), key=lambda i: -abs(i - (n - 1) / 2)):
            q = (i - (n - 1) / 2) / max(1, (n - 1) / 2)
            a = q * 50 + float(L.r.uniform(-4, 4))
            l = h * (1 - 0.26 * abs(q))
            t = math.radians(a * 0.8)
            bx, by = x + math.sin(t) * l * 0.42, Y - math.cos(t) * l * 0.42
            L.stroke(f'M{x + q} {Y}Q{x + q} {Y - l * 0.2:.2f} {bx:.2f} {by:.2f}', 'radish' if fruit else m, 0.6, 1.2, 1, False)
            leaf(L, bx, by, l * 0.62, a, m, 0.42 + 0.16 * (1 - abs(q)) + 0.07 * q, plump, kind)
    if habit == 'head':
        w = h * 0.62
        for i in range(n):
            q = (i - (n - 1) / 2) / ((n - 1) / 2)
            leaf(
                L,
                x + q * 1.4,
                Y,
                h * (0.86 - 0.12 * abs(q)),
                q * 76,
                'leaf_green' if abs(q) > 0.6 else m,
                0.4 + 0.1 * (1 - abs(q)),
                plump,
                kind,
            )
        if s > 1:
            L.shape(
                f'M{x} {Y}Q{x - w} {Y - 1} {x - w * 0.86} {Y - h * 0.5}Q{x - w * 0.6} {Y - h * 0.96} {x} {Y - h * 0.94}Q{x + w * 0.6} {Y - h * 0.96} {x + w * 0.86} {Y - h * 0.5}Q{x + w} {Y - 1} {x} {Y}Z',
                m,
                0.62,
                form='dome',
                grain=85,
                line=0.4,
            )
            L.stroke(f'M{x} {Y - 1}V{Y - h * 0.76}', m, 1, 0.8, 0.9)
            for k in (0.3, 0.52):
                for d in (-1, 1):
                    L.stroke(
                        f'M{x} {Y - h * k}Q{x + d * w * 0.4:.2f} {Y - h * (k + 0.06):.2f} {x + d * w * 0.56:.2f} {Y - h * (k + 0.22):.2f}',
                        m,
                        1,
                        0.5,
                        0.7,
                    )
    if habit == 'stem':
        for d, k in ((-1, 0.72), (1, 0.78), (0, 1)):
            p0, p1, p2 = (x + d * 0.8, Y), (x + d * 3, Y - h * k * 0.5), (x + d * 6, Y - h * k * 0.9)
            stem(L, p0, p1, p2, 1.5, 'leaf_dark', 0.5)
            for i in range(n // 2 + 1):
                t = 0.24 + 0.72 * i / (n // 2)
                px, py, a = curve(p0, p1, p2, t)
                for g in (-1, 1):
                    leaf(L, px, py, 7.4 - t * 2, a + g * 58, m, 0.38 + 0.2 * t + 0.05 * g + (0.06 if d == 0 else 0), plump, kind)
            px, py, a = curve(p0, p1, p2, 1)
            leaf(L, px, py, 5.6, a, m, 0.66, plump, kind)
            if flower and s == 3:
                L.stroke(f'M{px:.2f} {py:.2f}V{py - 3.4:.2f}', 'leaf_dark', 0.6, 0.7, 1, False)
                for j in range(5):
                    q = j * 1.257
                    L.shape(
                        oval(px + math.sin(q) * 1.7, py - 4.4 - math.cos(q) * 1.6, 1.4, 1.4), flower, 0.68, form='dome', line=0.22
                    )
                L.shape(oval(px, py - 4.4, 0.9, 0.9), 'yellow', 0.7, line=0.12)
    if habit == 'vine':  # it winds round a stick, and the pods hang from it
        if s > 0:
            plank(L, x - 0.7, Y - max(h, 24) - 3, 1.6, max(h, 24) + 3, 'oak_light', 0.5, veins=False)
        turns = lambda t: (x + math.sin(t * 9.4 + 0.6) * (3.6 - 1.2 * t), Y - h * t)
        L.stroke('M' + 'L'.join('%.2f %.2f' % turns(i / 24) for i in range(25)), 'leaf_dark', 0.55, 1.3, 1, False)
        for i in range(n):
            t = 0.1 + 0.88 * i / (n - 1)
            px, py = turns(t)
            d = -1 if i % 2 else 1
            for g in (24, 78):
                leaf(L, px, py, 7.6 - 2.4 * t, d * g, m, 0.4 + 0.18 * t + (0.08 if d > 0 else 0), plump, kind)
        if s == 2:
            for t, d in ((0.42, -1), (0.62, 1), (0.84, -1)):
                px, py = turns(t)
                for k in (-0.9, 0.9):
                    L.shape(oval(px + d * 3.4 + k, py - 0.4, 1.7, 2), flower, 0.66 + 0.06 * k, form='dome', line=0.25)
        if s == 3:
            f, r = fruit
            for t, d in ((0.3, 1), (0.42, -1), (0.6, 1), (0.74, -1), (0.9, 1)):
                px, py = turns(t)
                pod(L, px + d * 2.6, py, r * 1.18, d * 14, f)
    if habit == 'curd':  # broad leaves round a head of coral
        w = h * 0.5
        for i in sorted(range(n), key=lambda i: -abs(i - (n - 1) / 2)):
            q = (i - (n - 1) / 2) / ((n - 1) / 2)
            leaf(L, x + q * 1.6, Y, h * (0.92 - 0.2 * abs(q)), q * 50, 'sage' if i % 2 else m, 0.4 + 0.12 * (1 - abs(q)), plump, kind)
        if s > 1:
            coral(L, x, Y - h * 0.42, w * (0.62 if s == 2 else 0.96), w * (0.56 if s == 2 else 0.84), 'lettuce' if s == 2 else flower, 16 if s == 2 else 26)
            for q in (-1, 1):
                leaf(L, x + q * w * 0.5, Y, h * 0.52, q * 40, m, 0.54, plump + 0.06, kind)
    if habit == 'bush':  # a small bush; the pearls sit in twos and threes
        for i in range(5):
            q = (i - 2) / 2
            L.stroke(f'M{x} {Y}Q{x + q * 3} {Y - h * 0.5:.2f} {x + q * 8} {Y - h * (0.86 - 0.22 * abs(q)):.2f}', 'walnut', 0.4, 1.1, 1, False)
        for i in range(n):
            a, r = i * 2.399, math.sqrt((i + 0.5) / n)
            px, py = x + math.cos(a) * h * 0.34 * r, Y - h * 0.55 + math.sin(a) * h * 0.36 * r
            leaf(L, px, py + 2, h * 0.3, math.degrees(math.atan2(px - x, Y - h * 0.3 - py)) * 0.8, m, 0.4 + 0.22 * (Y - py) / h, plump, kind)
        if s > 1:
            for i, (u, v) in enumerate(((-0.28, 0.42), (0.26, 0.5), (0.02, 0.72), (-0.2, 0.76), (0.3, 0.78), (0.02, 0.32))):
                for dx, dy in ((0, 0), (2.4, 0.9), (0.9, 2.6))[: 2 + i % 2]:
                    r = 1.75 if s == 3 else 0.9
                    L.shape(oval(x + u * h + dx, Y - v * h + dy, r, r), flower if s == 3 else 'lettuce', 0.86 if s == 3 else 0.72, form='dome', line=0.26, texture=0, mottle=0)
                    if s == 3:
                        L.glow(oval(x + u * h + dx + 0.5, Y - v * h + dy - 0.6, 0.6, 0.5), 0.3, 1, '#ffffff')
    if habit == 'bulb':
        for i in range(n):
            q = (i - (n - 1) / 2) / ((n - 1) / 2)
            leaf(L, x + q * 2.4, Y, h * (0.62 - 0.12 * abs(q)), q * 40, m, 0.42 + 0.1 * (1 - abs(q)), plump, kind)
        if s > 1:
            for d, k in ((-1, 0.74), (1, 0.82), (0, 1)):
                px, py = x + d * 5.6, Y - h * k + 5
                L.stroke(f'M{x + d * 1.6} {Y}Q{x + d * 2.4} {Y - h * k * 0.5:.2f} {px} {py:.2f}', 'leaf_green', 0.55, 1.3, 1, False)
                tulip_head(L, px, py + 1, 4.4 if s == 3 else 2.8, flower if s == 3 else 'sage', d * 9)
    if fruit and s == 3 and habit != 'vine':  # the shoulder of the root looks out of the soil
        f, r = fruit
        L.shape(
            f'M{x - r} {Y}Q{x - r * 1.1} {Y - r * 1.15} {x} {Y - r * 1.25}Q{x + r * 1.1} {Y - r * 1.15} {x + r} {Y}Q{x} {Y + 1.4} {x - r} {Y}Z',
            f,
            0.58,
            form='dome',
            line=0.45,
        )
        L.stroke(f'M{x + r * 0.3} {Y - r}Q{x + r * 0.76} {Y - r * 0.8} {x + r * 0.76} {Y - r * 0.4}', f, 1, 0.9, 0.8)


for n, q in CROPS.items():
    for s in range(4):
        k = {('leaf_' if a == 'leaf' else a): b for a, b in q.items() if a != 'seed'}
        thing(f'p_{n}_{s}', 24, 44, (12, 43, 7, 1), False, q['seed'], 1.12)(lambda L, s=s, k=k: crop(L, s, **k))
