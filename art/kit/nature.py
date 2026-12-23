"""TREES, HEDGES, AND HILLS. A tree is one row in TREES: change a number and paint again.
size     width and height of the crown;  trunk: (height up to the crown, thickness at the foot);  lean: how far the top stands beside the foot
puffs    how many cushions of leaves the crown has;  leaf: outline from LEAVES, and its length
colors   materials for the shade, the middle, and the sun;  fruit: (material, count) or None;  bare: 0 full, 0.5 sky between the leaves
A tree always grows the same way: roots, trunk, limbs that reach into every cushion, then the leaves. Nothing hangs in the air."""

from contextlib import contextmanager

from house import *

GREEN = ('leaf_dark', 'leaf_green', 'lettuce')
TREES = {
    'plane': dict(size=(220, 150), trunk=(76, 24), lean=6, puffs=20, leaf=('grape', 9), colors=GREEN, bare=0.12),
    'young': dict(size=(98, 88), trunk=(56, 9), lean=-5, puffs=10, leaf=('round', 7.5), colors=GREEN, bare=0.2),
    'lemon': dict(size=(74, 58), trunk=(40, 8), lean=3, puffs=8, leaf=('long', 7.5), colors=('leaf_dark', 'leaf_green', 'leaf_green'), fruit=('yellow', 13), bare=0.1),  # fmt: skip
    'blossom': dict(size=(120, 88), trunk=(56, 13), lean=-12, puffs=12, leaf=('round', 6.5), colors=('blossom', 'blossom', 'blossom'), bare=0.2),  # fmt: skip
    'cypress': dict(size=(34, 150), trunk=(12, 7), lean=0, puffs=11, leaf=('long', 7), colors=('leaf_dark', 'leaf_dark', 'leaf_green'), tall=True),  # fmt: skip
}


@contextmanager
def at(L, x, y):
    """paint with (x, y) as the new corner"""
    o = L.o
    L.o = (o[0] + x, o[1] + y)
    yield L
    L.o = o


def cushion(L, x, y, rx, ry, colors=GREEN, leaf_=('round', 8), v=0.0, dense=1.0):
    """leaves in a heap, as a painter sees them: a dark body with a leafy edge, then leaves that catch the light on the upper right"""
    n = max(9, int((rx + ry) * 0.42))
    a0, d = R(L, 0, 6.28), ''
    P = []
    for i in range(n):
        q = a0 + i * 6.2832 / n
        k = R(L, 0.84, 1.1)
        P.append((x + math.cos(q) * rx * k, y + math.sin(q) * ry * k, q))
    for i, (a, b, q) in enumerate(P):
        c, e, q2 = P[(i + 1) % n]
        m, o = (a + c) / 2 + math.cos(q + 3.14 / n) * rx * R(L, 0.1, 0.24), (b + e) / 2 + math.sin(q + 3.14 / n) * ry * R(L, 0.1, 0.26)
        d += (f'M{a:.1f} {b:.1f}' if not i else '') + f'Q{m:.1f} {o:.1f} {c:.1f} {e:.1f}'
    L.shade(shift(d, -rx * 0.12, ry * 0.2), 4, 0.34)
    L.shape(d + 'Z', colors[0], 0.52 + v, g=0.4, form='dome', line=0.4, mottle=0.1)
    L.glow(oval(x + rx * 0.3, y - ry * 0.34, rx * 0.62, ry * 0.52), rx * 0.3, 0.24, '#b8d860' if colors[0] == 'leaf_dark' else '#ffd9c0', L.mask(d + 'Z'))
    for i in range(int((rx + ry) / leaf_[1] * 1.5)):  # single leaves break the edge
        q = R(L, 0, 6.28)
        face = math.cos(q) * LIGHT[0] + math.sin(q) * LIGHT[1]
        leaf(L, x + math.cos(q) * rx * 0.93, y + math.sin(q) * ry * 0.93, leaf_[1] * R(L, 0.8, 1.2), math.degrees(q) + 90 + R(L, -45, 45), colors[1] if face > 0 else colors[0], 0.44 + v + 0.2 * face, 0.44, leaf_[0])  # fmt: skip
    kind, long = leaf_
    for m, count, k, lo, up in ((colors[0], 0.24, 0.98, 0.5, 0), (colors[1], 1.0, 0.94, 0.5, 0.14), (colors[2], 0.74, 0.84, 0.46, 0.3)):
        Z = []
        for i in range(int(rx * ry / (long * long) * 3.6 * count * dense)):
            q, r = R(L, 0, 6.28), math.sqrt(R(L, 0, 1)) * k
            a, b = math.cos(q) * r, math.sin(q) * r
            face = a * LIGHT[0] + b * LIGHT[1]
            if m != colors[0] and face < R(L, -0.55, 0.1) + up * 0.5:
                continue
            Z.append((y + (b - up * 0.16) * ry, x + (a + up * 0.12) * rx, a, face))
        for b, a, side, face in sorted(Z):
            leaf(L, a, b, long * R(L, 0.8, 1.15), 180 - side * 60 + R(L, -40, 40), m, min(0.88, max(0.1, lo + v + 0.24 * face + R(L, -0.06, 0.06))), 0.44, kind)  # fmt: skip


def grown(L, parts, m='walnut', v=0.5, **k):
    """several shapes become one, as wood does where a limb leaves the trunk: parts are outlines or lists of points"""
    z = np.zeros((L.H, L.W), np.float32)
    for d in parts:
        z = np.maximum(z, L.mask(d))
    z = cv2.GaussianBlur(z, (0, 0), 1.6 * S)  # the forks grow round
    C, _ = cv2.findContours((z > 0.5).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    o = np.float32(L.o)
    P = [c[:, 0].astype(np.float32) / S - o for c in C if len(c) > 8]
    L.shape(P, m, v, **{**dict(grain=90, reach=26, texture=0.08, line=0.8), **k})
    return L.mask(P)


def limb_shape(p0, p1, p2, a, b):
    """the outline of a limb, a thick at p0 and b at p2"""
    T = [k / 14 for k in range(15)]
    P = [(*curve(p0, p1, p2, t), (a + (b - a) * t) / 2) for t in T]
    side = lambda s: [(x + s * math.cos(math.radians(q)) * w, y + s * math.sin(math.radians(q)) * w) for x, y, q, w in P]
    return [np.float32(side(-1) + side(1)[::-1])]


def tree(L, x, y, name=None, **q):
    """a tree that stands on (x, y)"""
    q = {**(TREES[name] if name else {}), **q}
    (w, h), (up, thick), lean = q['size'], q['trunk'], q.get('lean', 0)
    colors, bare = q['colors'], q.get('bare', 0)
    cx, cy = x + lean, y - up - h * 0.46
    n = q['puffs']
    spots = []
    for i in range(n):  # a ring of cushions, then the middle; low ones first, so the upper ones lie over them
        if q.get('tall'):
            t = i / (n - 1)
            k = math.sin(math.pi * min(0.94, 0.16 + 0.8 * t)) ** 0.7
            spots.append((cx + R(L, -1, 1) * w * 0.05, y - up - 8 - h * t * 0.9, w * 0.46 * k + 1, h / n * 1.25))
            continue
        ring = i < n * 0.62
        a = 6.2832 * i / max(1, int(n * 0.62)) + 0.4 if ring else R(L, 0, 6.28)
        r = R(L, 0.62, 0.74) if ring else R(L, 0, 0.36)
        s = R(L, 0.24, 0.31) * (1 if ring else 1.15) * (1 + 4.4 / n) * (1 - bare * 0.5)
        spots.append((cx + math.cos(a) * r * w / 2, cy + math.sin(a) * r * h / 2, w * s * 0.72, h * s * 0.86))
    if not q.get('tall'):
        spots.sort(key=lambda p: (p[1] > cy, -abs(p[0] - cx) * 0.3 - p[1]), reverse=False)
    fork = (x + lean * 0.7, y - up * 0.86)
    L.shade(oval(x - thick, y, thick * 2.4, 4), 3, 0.5)
    limbs = spots if not q.get('tall') else []
    for a, b, rx, ry in limbs:
        stem(L, (fork[0], fork[1] + thick * 0.5), (fork[0] + (a - fork[0]) * 0.3, b + (fork[1] - b) * 0.4), (a, b), thick * 0.42, 'walnut', 0.4)
    back = spots[: len(spots) // 2]
    for a, b, rx, ry in back:
        cushion(L, a, b, rx, ry, colors, q['leaf'], -0.1, 1 - bare)
    trunk(L, x, y, fork[0], fork[1] - thick * 0.4, thick)
    for a, b, rx, ry in spots[len(spots) // 2 :]:
        cushion(L, a, b, rx, ry, colors, q['leaf'], 0.02, 1 - bare)
    if q.get('fruit'):
        m, count = q['fruit']
        for i in range(count):
            a, b, rx, ry = spots[i % n]
            a, b = a + R(L, -0.6, 0.6) * rx, b + R(L, -0.3, 0.7) * ry
            L.stroke(f'M{a} {b - 5}L{a} {b - 1}', 'leaf_dark', 0.3, 0.7, 0.9)
            L.shape(oval(a, b + 1.6, 3, 3.6), m, 0.6, form='dome', line=0.5)


def trunk(L, x, y, a, b, thick):
    """from the roots at (x, y) up to (a, b): bark with long plates, moss on the side of the shade"""
    f, t = thick * 0.5, thick * 0.36
    m = (y + b) / 2
    d = f'M{x - f * 2} {y + 1}Q{x - f * 1.1} {y - f} {x - f} {y - f * 3}Q{x - f * 0.9} {m} {a - t} {b}H{a + t}Q{x + f * 0.8} {m} {x + f} {y - f * 3}Q{x + f * 1.1} {y - f} {x + f * 2.1} {y + 1}Q{x + f * 0.8} {y - 1.4} {x + f * 0.5} {y + 1.6}Q{x} {y - 1} {x - f * 0.6} {y + 1.8}Q{x - f * 1.1} {y - 0.6} {x - f * 2} {y + 1}Z'
    L.shape(d, 'walnut', 0.5, form='column', grain=90, reach=26, texture=0.08, line=0.8)
    k = L.mask(d)
    for i in range(int((y - b) * thick / 60)):
        u = R(L, 0.02, 0.96)
        q, z = R(L, -0.86, 0.86), R(L, 6, 15)
        px_, py_ = x + (a - x) * u + q * f * (1 - 0.25 * u), y - (y - b) * u
        L.shape(f'M{px_ - 1.6} {py_}Q{px_ - 2.2} {py_ - z / 2} {px_ - 0.6} {py_ - z}L{px_ + 1.4} {py_ - z + 1}Q{px_ + 2} {py_ - z / 2} {px_ + 1.2} {py_ + 1}Z', 'walnut', 0.42 + 0.26 * q + R(L, -0.1, 0.1), line=0.3, clip=k, a=0.8)  # fmt: skip
    L.shade(f'M{a - thick} {b - 4}H{a + thick}V{b + thick * 0.7}H{a - thick}Z', 5, 0.4, clip=k)
    for i in range(int(thick / 3)):
        L.shape(oval(x - f * R(L, 0.5, 1.5), y - R(L, 0, f * 3), R(L, 1.4, 3), R(L, 0.8, 1.6)), 'leaf_green', R(L, 0.35, 0.6), line=0, a=0.7, clip=k)


def hedge(L, x0, x1, y, h, colors=GREEN, leaf_=('round', 7), flower=None):
    """a row of low cushions that stand on y"""
    w = h * 1.5
    n = max(1, round((x1 - x0) / (w * 0.62)))
    L.shade(rect(x0 - 5, y - 4, x1 - x0, 7), 3, 0.45)
    for i in range(n + 1):
        a = x0 + w * 0.4 + (x1 - x0 - w * 0.8) * i / max(1, n)
        k = R(L, 0.8, 1.1)
        cushion(L, a, y - h * 0.44 * k, w * 0.46, h * 0.56 * k, colors, leaf_, 0.02)
        if flower:
            for _ in range(3):
                bloom(L, a + R(L, -0.34, 0.34) * w, y - h * R(L, 0.4, 0.95), h * 0.1, flower, 0.62)
    moss(L, x0, y - 0.6, x1 - x0, 1)


def boulder(L, x, y, w, h, m='stone', v=0.5, wet=0, line=0.6):
    """a rock that lies on y, w wide and h high: broken, not round. A flat top that takes the light, a front, and a side in the shade; cracks follow the planes"""
    j = lambda a, k=0.05: a + R(L, -k, k)
    X = lambda a: x + (a - 0.5) * w
    Y = lambda b: y - b * h
    a0, a1, a2, a3 = j(0.14), j(0.38), j(0.7), j(0.9)  # the upper edge from left to right
    top = [(a0, j(0.62)), (a1, j(0.96, 0.03)), (a2, j(0.93)), (a3, j(0.66))]
    out = [(j(0.0, 0.02), 0), (j(0.02, 0.02), j(0.3)), *top, (j(1.0, 0.02), j(0.28)), (j(0.98, 0.02), 0)]
    ridge = [(j(a0 + 0.1, 0.02), j(0.5, 0.04)), (j(0.46), j(0.66, 0.04)), (j(0.74), j(0.6, 0.04)), (a3, top[-1][1])]
    P = lambda Q: 'M' + 'L'.join(f'{X(a):.1f} {Y(b):.1f}' for a, b in Q) + 'Z'
    d = P(out)
    L.shade(shift(d, -w * 0.05, 2), 3, 0.34)
    L.shape(d, m, v - 0.04, g=0.2, line=line, texture=0.05, mottle=0.08, grain=70, reach=12)
    k = L.mask(d)
    L.shape(P([(a0, top[0][1]), *top[1:], *ridge[::-1][1:]]), m, v + 0.24, line=0, clip=k, texture=0.05, mottle=0.06)  # what faces the sky
    edge = j(0.34)
    L.shade(P([(-0.05, -0.05), (-0.05, 0.6), (a0, top[0][1] + 0.02), ridge[0], (edge, j(0.3)), (j(edge + 0.04), -0.05)]), 0.8, 0.34, '#3c3a5c', clip=k)
    L.glow(P([ridge[2], (a3 + 0.12, top[-1][1]), (1.05, 0.2), (j(0.82), 0.1)]), 1.2, 0.2, '#fff0cc', k)
    a, b = ridge[1]
    for _ in range(1 + int(w > 26)):  # cracks
        c = R(L, -0.16, 0.2)
        L.stroke(f'M{X(a + c)} {Y(b)}L{X(a + c + R(L, -0.06, 0.06))} {Y(b * 0.6)}L{X(a + c + R(L, -0.12, 0.12))} {Y(b * 0.2)}', m, 0.04, 0.6, 0.6)
    if wet:  # dark and green as far as the tide comes
        L.shade(rect(x - w, y - wet, w * 2, wet + 6), 2, 0.4, '#2c4a4a', clip=k)
    return k


def leafage(L, x, y, rx, ry, m='deep_leaf', v=0.4, size=3.2, dense=1.0, sun=0.5, body=True, droop=0.0):
    """leaves as a brush leaves them: a dark heap without an outline, then dabs that lie over one another. sun: how much of the upper right side is in the light"""
    if body:
        n = 11
        a0 = R(L, 0, 6.28)
        P = [(x + math.cos(a0 + i * 0.571) * rx * R(L, 0.72, 0.98), y + math.sin(a0 + i * 0.571) * ry * R(L, 0.72, 0.98)) for i in range(n)]
        d = ''
        for i, (a, b) in enumerate(P):
            c, e = P[(i + 1) % n]
            q = a0 + (i + 0.5) * 0.571
            d += (f'M{a} {b}' if not i else '') + f'Q{(a + c) / 2 + math.cos(q) * rx * 0.2} {(b + e) / 2 + math.sin(q) * ry * 0.2} {c} {e}'
        L.shape(d + 'Z', m, max(0.04, v - 0.2), g=0.2, line=0, texture=0.03, mottle=0.06, edge=0, shade=0)
    n = int(rx * ry / size ** 2 * 2.4 * dense)
    Z = []
    for i in range(n):
        q, r = R(L, 0, 6.28), math.sqrt(R(L, 0, 1)) * 1.06
        a, b = math.cos(q) * r, math.sin(q) * r
        face = a * 0.5 - b * 0.86 + R(L, -0.35, 0.35)
        Z.append((face, a, b))
    for face, a, b in sorted(Z):  # those in the light last, as one paints
        w = v + 0.13 * face
        if face > 1.0 - sun:
            w = v + 0.3 + 0.32 * min(1, face - 1 + sun)
        z = size * R(L, 0.7, 1.3)
        q = math.atan2(b + 0.4 + droop, a) + R(L, -0.7, 0.7)
        X, Y = x + a * rx, y + b * ry
        L.stroke(f'M{X} {Y}Q{X + math.cos(q) * z * 0.5 + 0.4} {Y + math.sin(q) * z * 0.5 - 0.5} {X + math.cos(q) * z} {Y + math.sin(q) * z}', m, min(0.98, max(0.03, w)), size * 0.62, 0.94)


BLOOMS = [('cloud', 0.95), ('yellow', 0.7), ('radish', 0.6), ('red_cloth', 0.66), ('blossom', 0.6), ('orange', 0.7)]


def wildflowers(L, x0, x1, y, h=(7, 16), n=30, kinds=BLOOMS, r=1.7):
    """flowers of the meadow, in companies of one colour, each on its own stalk"""
    while n > 0:
        c, (m, v), k = R(L, x0, x1), kinds[int(R(L, 0, len(kinds) - 0.01))], int(R(L, 3, 8))
        for _ in range(k):
            x, z = c + R(L, -13, 13), R(L, *h)
            if not x0 <= x <= x1:
                continue
            b, f = R(L, -3, 4), y + R(L, -2, 2)
            L.stroke(f'M{x} {f}Q{x + b * 0.2} {f - z * 0.6} {x + b} {f - z}', 'leaf_green', 0.5, 0.8, 0.9)
            q0 = R(L, 0, 6)
            for p in range(5):
                q = q0 + p * 1.257
                L.shape(oval(x + b + math.cos(q) * r * 0.62, f - z + math.sin(q) * r * 0.5, r * 0.56, r * 0.46), m, v + R(L, -0.1, 0.1), line=0, texture=0, mottle=0)
            L.shape(oval(x + b, f - z, r * 0.3, r * 0.26), 'yellow' if m != 'yellow' else 'orange', 0.75, line=0, texture=0, mottle=0)
        n -= k


def bole(L, d, v=0.45, m='bark', dark=0.34, box=None):
    """an old trunk: outline d, bark in upright dabs, and the sun lying on it in patches. box: (left, top, right, bottom)"""
    L.shape(d, m, v, form='column', grain=90, reach=22, texture=0.06, line=0.5)
    k = L.mask(d)
    x0, y0, x1, y1 = box
    w = x1 - x0
    for i in range(int(w * (y1 - y0) / 9)):
        X, Y = R(L, x0, x1), R(L, y0, y1)
        q = (X - x0) / w * 2 - 1
        spot = math.sin(Y * 0.075 + X * 0.05) + math.sin(Y * 0.031 + 1.3) + 1.2 * q
        t = v + 0.12 * q + (R(L, 0.18, 0.4) if spot > 1.05 else R(L, -0.2, 0.06))
        z = R(L, 3, 9)
        if not k[min(L.H - 1, max(0, int((Y - z / 2 + L.o[1]) * S))), min(L.W - 1, max(0, int((X + L.o[0]) * S)))]:
            continue
        L.stroke(f'M{X} {Y}Q{X + R(L, -0.8, 0.8)} {Y - z / 2} {X + R(L, -0.5, 0.5)} {Y - z}', m, min(0.95, max(0.03, t)), R(L, 0.9, 2), 0.8)
    L.shade(rect(x0 - 4, y0 - 4, w * 0.34 + 4, y1 - y0 + 8), w * 0.12, dark, '#2c3a5c', clip=k)
    return k


def grown_tree(L, x, y, w, h, up, thick, lean=0, m='crown', wood='bark', size=4.2, layers=4, v=0.42, sun=0.62, plump=0.5):
    """a tree as it grows: a trunk that forks, limbs that carry shelves of leaves, dark holes between them, the sun on their upper right shoulders.
    w, h: the crown; up: how high it begins; layers: shelves one above the other; plump: how thick a shelf is"""
    top = y - up - h
    fork = (x + lean * 0.5, y - up * 0.92)
    shelves = []
    for j in range(layers):
        t = (j + 0.5) / layers  # 0 below, 1 at the top
        wide = w / 2 * (math.sin(math.pi * (0.2 + 0.68 * t)) ** 0.9)
        cy = y - up - h * (0.1 + 0.8 * t)
        n = max(2, round(wide * 2 / (w * 0.27)))
        for i in range(n):
            q = (i + 0.5) / n * 2 - 1 + R(L, -0.12, 0.12)
            rx = w * R(L, 0.15, 0.2)
            shelves.append((x + lean + q * (wide - rx * 0.7), cy + abs(q) * h * 0.07 + R(L, -0.05, 0.05) * h, rx, rx * plump * R(L, 0.85, 1.15), t))
    L.shade(oval(x - thick, y, thick * 2.6, 4), 3, 0.5)
    for a, b, rx, ry, t in shelves:  # the inside: dark, and seen through the gaps
        leafage(L, a + (x + lean - a) * 0.2, b + ry * 0.8, rx * 0.95, ry * 0.95, m, 0.14, size, 0.5, 0.08)
    f = thick * 0.5
    a, b = fork
    stemy = f'M{x - f * 2.3} {y + 1}Q{x - f * 1.2} {y - f} {x - f} {y - f * 3.4}Q{x - f * 0.8} {(y + b) / 2} {a - f * 0.72} {b}H{a + f * 0.72}Q{x + f * 0.85} {(y + b) / 2} {x + f} {y - f * 3.4}Q{x + f * 1.2} {y - f} {x + f * 2.4} {y + 1}Q{x + f} {y - 1.6} {x + f * 0.5} {y + 2}Q{x - f * 0.6} {y - 1} {x - f * 2.3} {y + 1}Z'
    L.shade(stemy, 3, 0.3)
    bole(L, stemy, m=wood, box=(x - f * 2, b, x + f * 2, y + 2))
    for a, b, rx, ry, t in shelves:
        if R(L, 0, 1) < 0.75:
            bend = (fork[0] + (a - fork[0]) * 0.35, b + (fork[1] - b) * 0.36)
            L.shape(limb_shape((fork[0], fork[1] + f), bend, (a, b + ry * 0.4), thick * (0.6 - 0.3 * t), 1.6), wood, 0.34, line=0, texture=0.05)
    for a, b, rx, ry, t in sorted(shelves, key=lambda q: (q[4], abs(q[0] - x - lean))):
        side = (a - x - lean) / (w / 2)
        leafage(L, a, b, rx, ry, m, v - 0.1 + 0.12 * t + 0.07 * side, size, 1.15, sun * (0.7 + 0.3 * t + 0.16 * side), droop=0.25)
        L.shade(oval(a - rx * 0.2, b + ry * 0.95, rx * 0.8, ry * 0.4), ry * 0.3, 0.2, '#123a48')
    for i in range(int(w * h / 420)):  # single leaves break the edge
        a, b, rx, ry, t = shelves[int(R(L, 0, len(shelves) - 0.01))]
        q = R(L, 0, 6.28)
        X, Y, z = a + math.cos(q) * rx * R(L, 1, 1.16), b + math.sin(q) * ry * R(L, 1, 1.2), size * R(L, 0.8, 1.2)
        L.stroke(f'M{X} {Y}L{X + math.cos(q) * z} {Y + math.sin(q) * z + 1}', m, min(0.95, v + 0.3 * (math.cos(q) * 0.5 - math.sin(q))), size * 0.6, 0.95)
