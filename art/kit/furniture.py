"""FURNITURE FAMILIES: cupboards, tables, wall shelves, crates, rugs, and windows. One function per family, one row per thing.
The size of a thing that is already in the game must stay as it is: saved rooms are built on it (pack.py checks this)."""

from things import *
from rooms import MOTIFS

# ---------- cupboards ----------
# top: thickness and material of the top board;  foot: 'legs', 'plinth', or None;  rows: from top to bottom (kind, height share, how many, contents)
# kinds: doors, drawers, books, jars (contents: the materials)
CUPBOARDS = {
    'bookcase': dict(
        size=(70, 121),
        top=(7, 'oak'),
        foot='plinth',
        body='walnut',
        front='oak',
        rows=[('books', 1.18, 1, 0.97), ('books', 1.12, 1, 0.8), ('books', 1.06, 1, 0.94), ('doors', 0.82, 2, None)],
        seed=11,
    ),
    'nightstand': dict(
        size=(57, 44), top=(6, 'oak_light'), foot='legs', body='walnut', front='oak', rows=[('drawers', 1, 1, None)] * 2, seed=3
    ),
    'counter': dict(
        size=(101, 52),
        top=(7, 'oak_light'),
        foot='plinth',
        body='walnut',
        front='panelling',
        rows=[('drawers', 0.42, 3, None), ('doors', 1, 3, None)],
        seed=6,
    ),
    'rack': dict(
        size=(44, 101),
        top=(5, 'oak'),
        foot='plinth',
        body='walnut',
        front='oak',
        rows=[
            ('jars', 1, 3, ('red_cloth', 'cream', 'leaf_green')),
            ('jars', 1, 2, ('orange', 'lettuce')),
            ('jars', 1, 3, ('plum', 'yellow', 'glaze')),
            ('jars', 1.05, 2, ('radish', 'potato')),
        ],
        seed=8,
    ),
}


def cupboard(L, w, h, top, foot, body, front, rows):
    t, tm = top
    ground = h - (6 if foot == 'legs' else 4 if foot == 'plinth' else 0)
    if foot == 'legs':
        [plank(L, x, ground - 2, 5, h - ground + 2, body, 0.38, veins=False) for x in (5, w - 10)]
    if foot == 'plinth':
        plank(L, 3.5, ground - 1, w - 7, h - ground + 1, body, 0.34, veins=False)
    plank(L, 2.5, t - 1, w - 5, ground - t + 1, body, 0.42)
    y, room = t + 1.5, ground - t - 3
    total = sum(r[1] for r in rows)
    for kind, share, n, what in rows:
        k = room * share / total
        x0, x1 = 6, w - 6
        if kind in ('drawers', 'doors'):
            c = (x1 - x0) / n
            for i in range(n):
                if kind == 'drawers':
                    drawer(L, x0 + i * c + 0.3, y + 0.3, c - 0.6, k - 1, front)
                else:
                    door(L, x0 + i * c + 0.3, y + 0.3, c - 0.6, k - 1, front, 0.5, 1 if i < n / 2 else -1)
        else:
            L.shape(rect(x0, y, x1 - x0, k), body, 0.2, line=0.35, grain=90, reach=20)  # dark back
            L.shade(f'M{x0} {y}H{x1}V{y + k}H{x1 - 3}V{y + 5}H{x0}Z', 2, 0.6)
            floor = y + k - 2.6
            if kind == 'books':
                book_row(L, x0 + 0.8, floor, x1 - x0 - 1.6, k - 7, what)
            else:
                c = (x1 - x0) / n
                for i, m in enumerate(what):
                    jar(
                        L,
                        x0 + i * c + 1,
                        floor,
                        c - 2,
                        (k - 7) * (0.96 if i % 2 == 0 else 0.82),
                        m,
                        'red_cloth' if (i + n) % 3 == 1 else None,
                    )
            plank(L, x0 - 2, floor, x1 - x0 + 4, 3.4, front, 0.62, veins=False)
        y += k
    L.shade(rect(3, t - 1, w - 6, 4), 1.6, 0.6)
    L.shape(f'M5 0.6H{w - 5}L{w - 1} {t * 0.55}H1Z', tm, 0.76, grain=0, reach=18, line=0.35)
    plank(L, 0.6, t * 0.5, w - 1.2, t * 0.55, tm, 0.56, veins=False)


for n, q in CUPBOARDS.items():
    q = dict(q)
    (w, h), seed = q.pop('size'), q.pop('seed')
    thing(n, w, h, (w / 2, h - 0.6, w * 0.47, 2.4), seed=seed)(lambda L, w=w, h=h, q=q: cupboard(L, w, h, **q))

# ---------- tables on legs ----------
# drawers: (x, width) of drawers under the top;  under: a low shelf with a crate and a coil of rope
TABLES = {
    'desk': dict(size=(78, 38), top=6.5, leg=6, drawers=[(12, 25), (41, 25)], under=None, seed=4),
    'workbench': dict(size=(123, 38), top=9, leg=10, drawers=[], under='shelf', seed=5),
}


def table(L, w, h, top, leg, drawers, under):
    for x in (9, w - 9 - leg * 0.7):
        plank(L, x, top + 1, leg * 0.7, h - top - 5, 'walnut', 0.3, veins=False)  # far legs
    if under:
        plank(L, 6, h - 11, w - 12, 3.6, 'walnut', 0.5)
        plank(L, 30, h - 22, 26, 11, 'oak', 0.44)
        [plank(L, 30.6, h - 21.4 + i * 3.6, 24.8, 3.2, 'oak', 0.52, veins=False, line=0.3) for i in range(3)]
        for i in range(3):
            L.shape(
                oval(76, h - 13 - i * 2.4, 11 - i * 0.6, 2.8), 'rope', 0.5 + i * 0.08, line=0.35, grain=0, reach=3, texture=0.12
            )
        L.shape(oval(76, h - 18, 5, 1.2), 'walnut', 0.2, line=0.2)
        jar(L, 94, h - 11, 8, 11, 'orange')
    plank(L, 5, top - 1, w - 10, 11 if drawers else 5, 'walnut', 0.42)
    for x, c in drawers:
        drawer(L, x, top + 0.6, c, 8.6)
    L.shade(rect(4, top, w - 8, 3), 1.6, 0.6)
    for x in (3, w - 3 - leg):
        plank(L, x, top, leg, h - top, 'oak', 0.5)
    L.shape(f'M4 0.6H{w - 4}L{w - 1} {top * 0.5}H1Z', 'oak_light', 0.76, grain=0, reach=20, line=0.35)
    plank(L, 0.6, top * 0.45, w - 1.2, top * 0.6, 'oak_light' if drawers else 'oak', 0.56)


for n, q in TABLES.items():
    q = dict(q)
    (w, h), seed = q.pop('size'), q.pop('seed')
    thing(n, w, h, (w / 2, h - 0.6, w * 0.47, 2.4), seed=seed)(lambda L, w=w, h=h, q=q: table(L, w, h, **q))


@thing('table', 90, 46, (45, 45, 30, 2.4))
def _(L):
    L.shape('M37 10H53Q50 24 53 36H37Q40 24 37 10Z', 'walnut', 0.46, form='column', grain=90)
    L.shape('M18 46Q22 37 37 34H53Q68 37 72 46H63Q58 41 45 41T27 46Z', 'walnut', 0.5, grain=0)
    L.shade('M34 9H56V15H34Z', 1.6, 0.6)
    L.shape('M1 5.5Q1 1 45 1T89 5.5Q89 9 45 9T1 5.5Z', 'oak_light', 0.72, grain=0, reach=24)
    L.shape('M1 5.5Q3 9 45 9T89 5.5V8.5Q87 13 45 13T1 8.5Z', 'oak', 0.52, grain=0, reach=20)
    for d in ('M10 4Q40 1.8 72 3', 'M20 7Q50 8 78 5.6', 'M30 4.6Q48 4 60 5'):
        L.stroke(d, 'oak', 0.3, 0.35, 0.5)


# ---------- wall shelves ----------
# jars: (width, height, material, cloth cap or None)
SHELVES = {
    'jarshelf': dict(
        size=(85, 32),
        jars=[(14, 21, 'red_cloth', 'cream'), (13, 19, 'yellow', None), (14, 22, 'leaf_green', None), (13, 19, 'plum', 'blue')],
        seed=2,
    ),
    'jars': dict(
        size=(97, 28),
        jars=[
            (10, 16, 'red_cloth', None),
            (9, 13, 'yellow', 'cream'),
            (11, 17, 'leaf_green', None),
            (9, 12, 'cream', None),
            (10, 16, 'plum', None),
            (9, 13, 'orange', 'blue'),
        ],
        seed=7,
    ),
    'plank': dict(size=(85, 13), jars=[], seed=9),
}


def shelf(L, w, h, jars):
    y = h - 11 if jars else 1
    for x in (13, w - 17):
        L.shape(f'M{x} {y + 6}H{x + 4}V{h}Q{x + 0.6} {h - 0.6} {x} {h - 3.6}Z', 'walnut', 0.42, grain=90)
    L.shape(f'M4 {y}H{w - 4}L{w - 0.8} {y + 5}H0.8Z', 'oak_light', 0.74, grain=0, reach=20, line=0.35)
    if jars:
        gap = (w - 12 - sum(q[0] for q in jars)) / (len(jars) - 1)
        x = 6
        for a, b, m, c in jars:
            L.shade(oval(x + a / 2 - 1.5, y + 3, a * 0.6, 1.2), 1, 0.45)
            jar(L, x, y + 3.2, a, b, m, c)
            x += a + gap
    plank(L, 0.6, y + 4.6, w - 1.2, 3.8, 'oak', 0.56, veins=False)


for n, q in SHELVES.items():
    q = dict(q)
    (w, h), seed = q.pop('size'), q.pop('seed')
    thing(n, w, h, seed=seed)(lambda L, w=w, h=h, q=q: shelf(L, w, h, **q))

# ---------- crates ----------
CRATES = {
    'bigcrate': dict(size=(46, 40), slats=4, mark='anchor', seed=3),
    'smallcrate': dict(size=(34, 26), slats=3, mark=None, seed=6),
}


def crate(L, w, h, slats, mark):
    L.shape(rect(3, 3, w - 6, h - 5), 'walnut', 0.16, line=0.3)
    k = (h - 4) / slats
    for i in range(slats):
        plank(L, 2, 2 + i * k + 0.4, w - 4, k - 0.9, 'oak', 0.46 + 0.05 * (i % 2))
    if mark:
        MOTIFS[mark](L, w / 2, h / 2 + 1.5, 1.5, 0.75, 'walnut', 'walnut')
    for x in (1, w - 7):
        plank(L, x, 1.4, 6, h - 1.4, 'oak', 0.6)
        [L.shape(oval(x + 3, 2 + (i + 0.5) * k, 0.8, 0.8), 'iron', 0.55, line=0.2) for i in range(slats)]
    L.shade(f'M7 3H{w - 7}V{h}H{w - 9}V6H7Z', 1.4, 0.35)
    plank(L, 0.5, 0.6, w - 1, 4, 'oak_light', 0.62, veins=False)


for n, q in CRATES.items():
    q = dict(q)
    (w, h), seed = q.pop('size'), q.pop('seed')
    thing(n, w, h, (w / 2, h - 0.5, w * 0.48, 2.2), seed=seed)(lambda L, w=w, h=h, q=q: crate(L, w, h, **q))

# ---------- rugs, lying on the floor ----------
# round: rings from outside to inside;  flat: field, border, motif and its colours, fringe
RUGS = {
    'rugR': dict(size=(106, 14), rings=['red_cloth', 'cream', 'red_cloth', 'blue', 'cream', 'red_cloth'], seed=3),
    'rugT': dict(size=(120, 14), field='teal', border='cream', motif='diamond', colors=('yellow', 'red_cloth'), count=7, seed=3),
}


def rug_round(L, w, h, rings):
    n = len(rings)
    X, Y = w / 2, h / 2
    for i, b in enumerate(rings):
        k = 1 - i * 0.93 / n
        L.shape(
            oval(X, Y, (X - 1) * k, (Y - 0.7) * k),
            b,
            (0.42, 0.56, 0.6, 0.5)[i % 4],
            line=0.3 if i == 0 else 0.16,
            grain=0,
            reach=4,
            texture=0.12,
            edge=0.06,
        )
        for t in range(int(44 * k)):
            a = t / int(44 * k) * 6.283
            p, q = X + math.cos(a) * (X - 1) * (k - 0.07), Y + math.sin(a) * (Y - 0.7) * (k - 0.07)
            L.stroke(f'M{p - 1:.2f} {q - 0.3:.2f}L{p + 1:.2f} {q + 0.4:.2f}', b, 0.12, 0.24, 0.38)


def rug_flat(L, w, h, field, border, motif, colors, count):
    lean = 9
    at = lambda u, v: (lean * (1 - v) + u * (w - 2 * lean * (1 - v)), 1 + v * (h - 2.6))  # u across, v towards the viewer

    def patch(a, b, c, d, *k, **o):
        P = [at(a, b), at(c, b), at(c, d), at(a, d)]
        L.shape('M' + 'L'.join(f'{x:.2f} {y:.2f}' for x, y in P) + 'Z', *k, **o)

    soft = dict(grain=0, reach=5, texture=0.1, edge=0.06)
    for i in range(int(h * 1.2)):
        v = (i + 0.5) / (h * 1.2)
        for u, s in ((0, -1), (1, 1)):
            x, y = at(u, v)
            L.stroke(f'M{x:.2f} {y:.2f}L{x + s * 2.6:.2f} {y + 0.5:.2f}', border, 0.7, 0.45, 0.95)
    patch(0, 0, 1, 1, field, 0.44, **soft)
    patch(0.03, 0.1, 0.97, 0.9, border, 0.6, line=0.2, **soft)
    patch(0.045, 0.2, 0.955, 0.8, field, 0.56, line=0.2, **soft)
    for i in range(count):
        u = (i + 0.5) / count * 0.88 + 0.06
        x, y = at(u, 0.5)
        for a, b, m in ((6, 3.1, colors[0]), (3, 1.5, colors[1])):
            L.shape(f'M{x:.2f} {y - b:.2f}L{x + a:.2f} {y:.2f}L{x:.2f} {y + b:.2f}L{x - a:.2f} {y:.2f}Z', m, 0.6, line=0.16)


for n, q in RUGS.items():
    q = dict(q)
    (w, h), seed = q.pop('size'), q.pop('seed')
    f = rug_round if 'rings' in q else rug_flat
    thing(n, w, h, shadow=False, seed=seed)(lambda L, w=w, h=h, q=q, f=f: f(L, w, h, **q))


# ---------- windows ----------
@thing('window', 67, 55)
def _(L):
    casement(L, 9.5, 5.5, 48, 39, rim=5, sill=4)


@thing('winK', 74, 62)
def _(L):
    casement(L, 10.5, 9, 53, 41, rim=5, sill=5)
    k = 'M4 4H70L69 15Q66.5 18.5 63 15.4Q59.5 19 56 15.6Q52.5 19 49 15.6Q45.5 19 42 15.6Q38.5 19 35 15.6Q31.5 19 28 15.6Q24.5 19 21 15.6Q17.5 19 14 15.6Q9 19 5 15Z'
    F = [(f'M{x} 4Q{x + 1} 10 {x - 1} 16', 1.8, -0.34) for x in (12, 20, 28, 36, 44, 52, 60)]
    F += [(f'M{x} 4V15', 1.8, 0.16) for x in (16, 24, 32, 40, 48, 56, 65)]
    L.shade(rect(8, 14, 60, 5), 1.6, 0.4)
    L.shape(k, 'red_cloth', 0.6, folds=F, grain=88, reach=8)  # a short curtain
    L.stroke('M5 12.6Q38 14.4 69 12.6', 'cream', 0.7, 1.1, 0.85, False)
    plank(L, 1, 2.4, 72, 3, 'walnut', 0.56, form='roll')
    [L.shape(oval(q, 4, 2.6, 2.6), 'brass', form='dome', v=0.6, mottle=0.02, line=0.35) for q in (2.8, 71.2)]


@thing('winB', 133, 120)
def _(L):
    casement(L, 40, 18, 54, 44, rim=7, sill=5)
    left_side = 'M10 10H52C54 30 47 48 26 62C24 78 28 98 27 117Q22 119.5 17 117.5T7 117C9 84 6 44 10 10Z'
    right_side = 'M123 10H81C79 30 86 48 107 62C109 78 105 98 106 117Q111 119.5 116 117.5T126 117C124 84 127 44 123 10Z'
    F = [
        ('M18 12Q20 42 16 60', 2.4, -0.38),
        ('M28 12Q32 38 21 60', 2.6, -0.4),
        ('M39 12Q41 34 26 58', 2.4, -0.38),
        ('M23 12Q27 40 19 58', 2.6, 0.2),
        ('M34 12Q37 36 24 58', 2.6, 0.2),
        ('M46 12Q47 30 32 54', 2.6, 0.2),
        ('M14 70Q17 94 13 117', 2.2, -0.38),
        ('M21 70Q23 92 21 117', 2.4, -0.34),
        ('M17 72Q20 94 17 116', 2, 0.2),
    ]
    mirrored = lambda d: re.sub(r'([MQ ])(\d+\.?\d*) (\d+\.?\d*)', lambda m: f'{m[1]}{133 - float(m[2])} {m[3]}', d)
    L.shape(left_side, 'linen', 0.58, folds=F, grain=86, reach=14, g=0.12)
    L.shape(right_side, 'linen', 0.66, folds=[(mirrored(a), b, c) for a, b, c in F], grain=94, reach=14, g=0.12)
    L.glow('M38 12H52C54 30 47 46 32 56Q44 34 38 12Z', 2.4, 0.4, clip=L.mask(left_side))
    L.glow('M81 12H92Q90 32 100 54Q86 44 81 26Z', 2.4, 0.3, clip=L.mask(right_side))
    for q in ('M8 60Q17 65 28 58L29 62Q18 69 8 64Z', 'M125 60Q116 65 105 58L104 62Q115 69 125 64Z'):
        L.shape(q, 'red_cloth', 0.62, line=0.4)
    plank(L, 4, 5.5, 125, 4, 'walnut', 0.56, form='roll')
    [L.shape(oval(q, 7.5, 3.6, 3.6), 'brass', form='dome', v=0.6, mottle=0.02) for q in (4, 129)]
    [L.shape(oval(q, 9.5, 1.5, 2.2), 'brass', 0.5, line=0.3) for q in (14, 23, 32, 42, 50, 84, 92, 102, 111, 119)]
