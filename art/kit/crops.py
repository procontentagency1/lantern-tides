"""THE GARDEN BED: four stages of growth from one row. A new vegetable is a new row, in the order of CROPS in js/day.js.
stages   height in units after sprouting, half grown, nearly ripe, ripe (the picture is 24 x 44)
habit    'stem': leaves along a stalk;  'head': leaves folded into a ball;  'tuft': leaves straight from the root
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
}
Y = 43  # the soil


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
    if fruit and s == 3:  # the shoulder of the root looks out of the soil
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
