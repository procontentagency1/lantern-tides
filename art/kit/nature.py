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
