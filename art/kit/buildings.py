"""BUILDINGS: one building is one row, one town is one style. towns are in town.py.
Every number counts from the foot of the building: x from its left corner, "up" from the ground. A floor is about 118 high at the ground and 96 above.

w         width;  floors: heights from the ground up;  wall: one (kind, material) for all floors, or one for each
          kinds: plaster, ashlar (plaster over cut stone), timber (beams; a third value fills them with a surface), shingle, or any surface of masonry.py.
          material None: the surface's own mix
base      rows of rough stones at the foot;  belt: what runs between two floors, 'wood', 'stone', or None
roof      (kind, height, material, stray tile) and what the kind needs: hip, gable (at_=where the ridge is, 0 to 1), gambrel (broken, like a barn), steps (a gable like stairs), mansard, cone, hull (a boat upside down), flat
open      windows and doors: ('win', x, up, w, h, {shutters, box, frame, across, down}), ('round', x, up, r, frame), ('door', x, w, material, kind), ('french', x, up, w, h), ('shop', x, up, w, h)
add       everything that hangs on it or stands before it, painted in this order: (name of a function below, its numbers ...)

A row says what a building has in common with others. What makes it itself is a function of its own, named in add."""

from masonry import SURFACES, surface
from nature import *


# ---------- walls ----------
def ashlar(L, w, y0, y1, material='honey', high=17):
    """a wall of cut stone, plastered long ago: here and there the blocks still show"""
    plaster(L, w, y0, y1, material=material)
    k = L.mask(rect(0, y0, w, y1 - y0))
    j = 0
    while y1 - j * high > y0:
        y = y1 - (j + 1) * high
        x = -R(L, 0, 30)
        while x < w:
            t = R(L, 26, 44)
            if R(L, 0, 1) < 0.4 or x < 4 or x + t > w - 6:
                L.shape(rect(x + 0.8, y + 0.8, t - 1.6, high - 1.6), material, R(L, 0.46, 0.7), line=0.32, form='dome', texture=0.05, clip=k, a=0.9)
            elif R(L, 0, 1) < 0.5:
                L.stroke(f'M{x} {y + high}H{x + t * 0.7}', material, 0.12, 0.5, 0.55)
            x += t
        j += 1


def timber(L, w, y0, y1, material='plaster', wood='walnut', bays=4, fill=None):
    """plaster between beams, with a slanting brace at each end"""
    if fill:
        surface(L, fill, rect(0, y0, w, y1 - y0), 0, y0, w, y1 - y0, quiet=0.8)
    else:
        plaster(L, w, y0, y1, material=material)
    h = y1 - y0
    b = w / bays
    for i in range(bays):
        if i in (0, bays - 1):
            s = 1 if i == 0 else -1
            x0, x1 = (i * b + 4, i * b + b - 3) if s > 0 else (i * b + b - 4, i * b + 3)
            L.shade(f'M{x0 - 3} {y1 + 2}L{x1 - 3} {y0 + 2}V{y0 + 12}L{x0 - 3} {y1 + 9}Z', 2, 0.3)
            L.shape(f'M{x0} {y1}L{x1} {y0}H{x1 + s * 7}L{x0 + s * 7} {y1}Z', wood, 0.5, reach=22, line=0.7)
    for i in range(bays + 1):
        x = min(w - 7, max(0, i * b - 3.5))
        L.shade(rect(x - 3, y0, 5, h), 1.8, 0.3)
        plank(L, x, y0, 7, h, wood, 0.46 + 0.12 * i / bays, line=0.75)
    for y in (y0, y1 - 7):
        plank(L, 0, y, w, 7, wood, 0.56, line=0.75)


def wall(L, kind, material, w, y0, y1, fill=None):
    if kind in SURFACES:
        mix = (material,) if isinstance(material, str) else material
        surface(L, kind, rect(0, y0, w, y1 - y0), 0, y0, w, y1 - y0, mix=mix, quiet=0.85)
    if kind == 'plaster':
        plaster(L, w, y0, y1, material=material)
    if kind == 'boards':
        boards(L, w, y0, y1, material)
    if kind == 'ashlar':
        ashlar(L, w, y0, y1, material)
    if kind == 'timber':
        timber(L, w, y0, y1, material or 'plaster', fill=fill)
    if kind == 'shingle':
        L.shape(rect(0, y0, w, y1 - y0), material, 0.3, line=0)
        tiles(L, rect(0, y0, w, y1 - y0), 0, y1, w, int((y1 - y0) / 11) + 1, 11, 13, material, round_=0.4)
    L.shade(rect(-2, y0, w * 0.16, y1 - y0), 9, 0.26)  # the light comes from the right
    L.stroke(rect(0, y0, w, y1 - y0), 'walnut', 0.1, 0.7, 0.8, False)


def belt(L, w, y, kind):
    """what divides two floors"""
    L.shade(rect(-2, y + 4, w + 4, 8), 3, 0.45)
    if kind == 'wood':
        for x in range(8, int(w) - 6, 22):  # the ends of the beams
            L.shape(rect(x, y + 2, 7, 6), 'walnut', 0.46, line=0.6)
        plank(L, -4, y - 4, w + 8, 7, 'walnut', 0.58, line=0.8)
    else:
        plank(L, -4, y - 3, w + 8, 7.5, 'honey', 0.62, veins=False, form='roll', line=0.75)
        plank(L, -2, y + 4, w + 4, 3, 'honey', 0.44, veins=False, line=0.5)


# ---------- roofs: y is the top of the wall, h how far they rise ----------
def hip(L, w, y, h, material, odd=None, inset=None, cap='red_cloth'):
    with at(L, 0, y - 31):
        slope(L, w, 31 - h, inset or min(w * 0.3, h * 0.62), material, odd, cap, rows=max(4, round(h / 8.4)))


def gable(L, w, y, h, material, odd=None, at_=0.5, fill=('plaster', 'plaster'), out=14):
    """the end of the house faces us: a triangle of wall between two rows of tiles"""
    c, top = w * at_, y - h
    d = f'M0 {y + 1}L{c} {top}L{w} {y + 1}Z'
    kind, m = fill
    soft, material = material in ('thatch', 'turf'), material.split('/')[-1]
    if kind in SURFACES:
        surface(L, kind, d, 0, top, w, h + 2, mix=(m,) if isinstance(m, str) else m, quiet=0.85)
        k = L.mask(d)
    elif kind == 'boards':
        L.shape(d, m, 0.4, line=0)
        k = L.mask(d)
        for i in range(int(w / 10) + 1):
            L.shape(rect(i * 10, top, 10, h + 1), m, 0.5 + R(L, -0.07, 0.07), grain=90, reach=20, line=0.5, clip=k)
    else:
        L.shape(d, m, 0.6, g=0.14, grain=12, reach=26, mottle=0.07, line=0)
        k = L.mask(d)
        for i in range(5):
            L.shade(oval(R(L, 20, w - 20), R(L, y - h * 0.6, y), 24, 8), 7, 0.14, '#d58f5e', clip=k)
    L.shade(f'M-6 {y + 14}L{c} {top + 16}L{w + 6} {y + 14}V{y}L{c} {top - 2}L-6 {y}Z', 4, 0.6, clip=k)
    for s_, v, e, run in ((-1, 0.42, -out, c + out), (1, 0.62, w + out, w - c + out)):
        g = h * run / max(1, run - out)
        foot = top + g
        L.shape(f'M{c} {top + 3}L{e} {foot}L{e} {foot + 6}L{c} {top + 11}Z', 'oak', v, reach=20, line=0.8)
        if soft:
            straw_edge(L, c, top, e, foot, s_, v, material)
            continue
        n = max(6, round(math.hypot(run, g) / 12))
        for i in reversed(range(n)):
            a, b = i / n, (i + 1.14) / n
            (x0, y0), (x1, y1) = ((c + (e - c) * t, top - 4 + (foot - top + 2) * t) for t in (a, b))
            m = odd if odd and R(L, 0, 1) < 0.12 else material
            L.shape(f'M{x0} {y0 - 7}Q{x1 - s_} {y1 - 13} {x1 + s_ * 1.4} {y1 - 3}L{x1 + s_ * 0.6} {y1 + 4.4}L{x0} {y0 + 5}Z', m, v + R(L, -0.06, 0.08), form='dome', line=0.85)  # fmt: skip
    L.shape(f'M{c - 9} {top + 3}Q{c - 8} {top - 14} {c} {top - 16}Q{c + 8} {top - 14} {c + 9} {top + 3}Q{c} {top - 4} {c - 9} {top + 3}Z', material, 0.62, form='dome', line=0.9)  # fmt: skip


def straw_edge(L, c, top, e, foot, s_, v, material):
    """one side of a gable under thatch: a thick soft bolster"""
    d = f'M{c - s_ * 5} {top - 13}Q{(c + e) / 2 + s_ * 7} {(top + foot) / 2 - 22} {e + s_ * 9} {foot - 5}Q{e + s_ * 10} {foot + 9} {e - s_ * 3} {foot + 10}Q{(c + e) / 2 - s_ * 1} {(top + foot) / 2 + 2} {c - s_ * 5} {top + 9}Z'
    L.shape(d, material, v + 0.02, grain=math.degrees(math.atan2(foot - top, e - c)), reach=20, texture=0.12, line=0.9, form='dome')
    k = L.mask(d)
    for i in range(int(abs(e - c) / 1.5)):
        t = R(L, 0, 1)
        x, y = c + (e - c) * t, top - 9 + (foot - top) * t + R(L, -7, 14)
        L.shape(f'M{x} {y - 0.5}L{x + s_ * 9} {y + 9 * (foot - top) / abs(e - c) + R(L, -1, 1)}L{x} {y + 0.6}Z', material, R(L, 0.08, 0.95), line=0, clip=k, a=0.7, texture=0, mottle=0, edge=0, shade=0)


def gambrel(L, w, y, h, material, odd=None, fill=('boards', 'red_cloth'), out=12):
    """a roof that breaks half way, like a barn's: room for a whole loft"""
    c, top, m = w / 2, y - h, material.split('/')[-1]
    b, z = w * 0.2, y - h * 0.62
    d = f'M0 {y + 1}L{b} {z}L{c} {top}L{w - b} {z}L{w} {y + 1}Z'
    if fill[0] in SURFACES:
        surface(L, fill[0], d, 0, top, w, h + 2, mix=(fill[1],) if isinstance(fill[1], str) else fill[1], quiet=0.85)
    else:
        L.shape(d, fill[1], 0.6, g=0.14, grain=12, reach=26, mottle=0.07, line=0)
    k = L.mask(d)
    L.shade(f'M-6 {y + 14}L{b} {z + 13}L{c} {top + 14}L{w - b} {z + 13}L{w + 6} {y + 14}V{y - h * 0.4}L{w - b} {z - 4}L{c} {top - 4}L{b} {z - 4}L-6 {y - h * 0.4}Z', 4, 0.5, clip=k)
    for s_, v in ((-1, 0.44), (1, 0.62)):
        X = lambda t: c + s_ * t
        P = [(X(0), top), (X(c - b), z), (X(c + out), y + 5)]
        for (x0, y0), (x1, y1) in zip(P, P[1:]):
            L.shape(f'M{x0} {y0 + 3}L{x1} {y1 + 3}V{y1 + 9}L{x0} {y0 + 10}Z', 'linen', v + 0.06, reach=20, line=0.8)
            n = max(4, round(math.hypot(x1 - x0, y1 - y0) / 11))
            for i in reversed(range(n)):
                (ax, ay), (bx, by) = ((x0 + (x1 - x0) * t, y0 + (y1 - y0) * t) for t in (i / n, (i + 1.12) / n))
                q = odd if odd and R(L, 0, 1) < 0.12 else m
                L.shape(f'M{ax} {ay - 7}Q{bx - s_} {by - 12} {bx + s_ * 1.4} {by - 3}L{bx + s_ * 0.6} {by + 4.4}L{ax} {ay + 5}Z', q, v + R(L, -0.06, 0.08), form='dome', line=0.85)
    L.shape(f'M{c - 9} {top + 3}Q{c - 8} {top - 13} {c} {top - 15}Q{c + 8} {top - 13} {c + 9} {top + 3}Q{c} {top - 4} {c - 9} {top + 3}Z', m, 0.62, form='dome', line=0.9)


def steps(L, w, y, h, material='honey', odd=None, fill=('brick', None), n=5):
    """a gable like stairs, each step under a flat stone; the roof lies behind it"""
    P, c = [], w / 2
    for i in range(n):
        a, b = c * i / n * 0.86 - 4, y - h * (i + 1) / n
        P += [(a, y - h * i / n), (a, b)]
    Q = P + [(w - x, v) for x, v in reversed(P)]
    d = 'M' + 'L'.join(f'{x} {v}' for x, v in Q) + 'Z'
    L.shade(shift(d, -4, 6), 4, 0.35)
    surface(L, fill[0], d, -4, y - h, w + 8, h, mix=(fill[1],) if isinstance(fill[1], str) else fill[1], quiet=0.85)
    L.stroke(d, 'walnut', 0.1, 0.8, 0.85, False)
    k = L.mask(d)
    L.shade(f'M-4 {y}L{c} {y - h}H{c - 20}L-30 {y}Z', 10, 0.25, clip=k)
    for i in range(n):
        a, v = P[2 * i + 1]
        b = P[2 * i + 3][0] if i < n - 1 else c + 1
        for s_ in (0, 1):
            x = a - 3 if not s_ else w - b - 3
            L.shade(rect(x + 1, v + 3, b - a + 4, 5), 1.6, 0.4, clip=k)
            plank(L, x, v - 4, b - a + 6, 7, material, 0.56 + 0.08 * s_, veins=False, form='roll', line=0.75)


def mansard(L, w, y, h, material, odd=None, cap='copper'):
    """a steep skirt of tiles with rooms behind it, and a flat hat"""
    t, i = y - h * 0.78, w * 0.06
    plain = material.split('/')[-1]
    d = f'M-9 {y}Q{i * 0.2} {y - h * 0.2} {i} {t}H{w - i}Q{w - i * 0.2} {y - h * 0.2} {w + 9} {y}Z'
    L.shade(rect(-9, y + 2, w + 14, 8), 3.4, 0.5)
    L.shape(d, plain, 0.24, line=1)
    tiles(L, d, -15, y, w + 30, int(h * 0.78 / 8.4) + 2, 8.4, 11, material, odd, round_=0.35)
    k = L.mask(d)
    L.shade(f'M-9 {y}L{i} {t}H{i + 24}L14 {y}Z', 9, 0.34, clip=k)
    L.glow(f'M{w * 0.6} {t}H{w - i}L{w + 9} {y}H{w * 0.75}Z', 12, 0.16, '#ffe9b0', k)
    e = f'M{i - 7} {t}L{i + h * 0.3} {y - h}H{w - i - h * 0.3}L{w - i + 7} {t}Z'
    L.shape(e, cap, 0.5, reach=26, line=0.9)
    for x in range(int(i + h * 0.3), int(w - i - h * 0.3), 16):
        L.stroke(f'M{x} {y - h + 1}V{t - 1}', cap, 0.1, 0.8, 0.7, False)
        L.stroke(f'M{x + 1} {y - h + 1}V{t - 1}', cap, 0.95, 0.5, 0.5, False)
    plank(L, i - 9, t - 2, w - 2 * i + 18, 5, 'honey', 0.62, veins=False, form='roll', line=0.75)
    plank(L, -12, y - 1, w + 24, 6, 'copper', 0.52, veins=False, form='roll', line=0.85)


def cone(L, w, y, h, material, odd=None):
    """the hat of a round tower, with a ball and a bird that turns in the wind"""
    d = f'M-10 {y + 2}Q{w * 0.3} {y - h * 0.4} {w / 2} {y - h}Q{w * 0.7} {y - h * 0.4} {w + 10} {y + 2}Q{w / 2} {y + 11} -10 {y + 2}Z'
    L.shade(rect(-2, y + 6, w + 2, 9), 3, 0.5)
    L.shape(d, material.split('/')[-1], 0.24, line=1)
    tiles(L, d, -16, y + 7, w + 32, int(h / 8.6) + 2, 8.6, 10, material, odd, round_=0.4)
    k = L.mask(d)
    L.shade(f'M-10 {y + 4}L{w / 2} {y - h}L{w * 0.4} {y + 8}Z', 10, 0.42, clip=k)
    L.glow(f'M{w * 0.62} {y + 8}L{w / 2} {y - h}L{w + 6} {y}Z', 9, 0.22, '#ffe9b0', k)
    L.stroke(d, 'walnut', 0.05, 0.9, 0.8, False)
    c, t = w / 2, y - h
    bent(L, f'M{c} {t + 3}V{t - 22}', 'iron', 1.8)
    L.shape(oval(c, t - 1, 4.4, 4.4), 'brass', 0.56, form='dome', line=0.7)
    L.shape(f'M{c - 13} {t - 20}Q{c - 4} {t - 30} {c + 5} {t - 27}Q{c + 10} {t - 31} {c + 15} {t - 27}L{c + 9} {t - 24}Q{c + 4} {t - 17} {c - 4} {t - 18}Z', 'brass', 0.6, form='dome', line=0.7)  # fmt: skip


def hull(L, w, y, h, material='teal', odd=None):
    """an old fishing boat, turned over and set on the walls: the last voyage of the family that lives below"""
    d = f'M-20 {y + 6}C-22 {y - h * 0.5} {w * 0.1} {y - h} {w * 0.4} {y - h}H{w * 0.62}C{w * 0.92} {y - h} {w + 24} {y - h * 0.62} {w + 30} {y + 6}Z'
    L.shade(rect(-14, y + 6, w + 28, 9), 3.4, 0.55)
    L.shape(d, material, 0.4, line=1)
    k = L.mask(d)
    n = 8
    for i in range(n):  # strakes, bent like the hull
        a, b = i / n, (i + 1) / n
        f = lambda t: y + 6 - (h + 6) * t
        L.shape(f'M-26 {f(a) + 4}Q{w / 2} {f(a) - 7} {w + 34} {f(a) + 4}V{f(b) + 4}Q{w / 2} {f(b) - 7} -26 {f(b) + 4}Z', 'linen' if i == 2 else 'red_cloth' if i < 2 else material, 0.44 + 0.04 * i, reach=30, line=0.7, clip=k)  # fmt: skip
        for q in range(int(w / 34)):
            L.shape(oval(q * 36 + 10 + (i % 2) * 15, f(a + 0.06) - 5, 0.9, 0.9), 'iron', 0.4, line=0, clip=k)
    L.shade(f'M-20 {y + 6}C-22 {y - h * 0.5} {w * 0.1} {y - h} {w * 0.4} {y - h}L{w * 0.2} {y + 6}Z', 12, 0.36, clip=k)
    L.glow(oval(w * 0.78, y - h * 0.6, w * 0.2, h * 0.3), 10, 0.22, '#ffe9b0', k)
    L.stroke(d, 'walnut', 0.05, 1, 0.85, False)
    L.shape(f'M{w * 0.2} {y - h * 0.955}Q{w * 0.3} {y - h - 5} {w * 0.4} {y - h - 5}H{w * 0.62}Q{w * 0.76} {y - h - 5} {w * 0.86} {y - h * 0.93}L{w * 0.84} {y - h * 0.87}Q{w * 0.74} {y - h + 2} {w * 0.6} {y - h + 2}H{w * 0.42}Q{w * 0.3} {y - h + 2} {w * 0.22} {y - h * 0.88}Z', 'oak', 0.56, reach=26, line=0.85)  # the keel
    for i in range(int(w / 30)):
        moss(L, R(L, w * 0.1, w * 0.8), y - h * R(L, 0.4, 0.95), 7, 1.6, clip=k)


def flat(L, w, y, h, material='honey', odd=None):
    """a parapet of stone with a rail of small columns: a terrace on the roof"""
    plank(L, -6, y - 5, w + 12, 8, material, 0.6, veins=False, form='roll', line=0.8)
    for x in range(4, int(w) - 8, 13):
        L.shape(f'M{x} {y - 5}Q{x - 3} {y - h * 0.42} {x + 1} {y - h + 5}H{x + 6}Q{x + 10} {y - h * 0.42} {x + 7} {y - 5}Z', material, 0.56, form='column', line=0.65)
    plank(L, -5, y - h, w + 10, 6, material, 0.68, veins=False, form='roll', line=0.8)


ROOFS = dict(hip=hip, gable=gable, gambrel=gambrel, steps=steps, mansard=mansard, cone=cone, hull=hull, flat=flat)


# ---------- openings ----------
def dusk(L, x, y, w, h, curtain=0.24):
    """behind the glass of a house nobody enters: a dim room, and cloth on both sides"""
    m = L.mask(rect(x - 1, y - 1, w + 2, h + 2)) * (1 - L.a)
    if m.max() <= 0:
        return
    I = np.ix_(m.max(1) > 0, m.max(0) > 0)
    m = m[I]
    n, b = m.shape
    v = np.linspace(0, 1, n, dtype=np.float32)[:, None, None]
    c = np.broadcast_to(rgb('#2f3c5c') * (1 - v) + rgb('#7d7f8c') * v, (n, b, 3)).copy()
    X = np.linspace(0, 1, b, dtype=np.float32)[None, :]
    V = v[..., 0]
    q = np.minimum(X, 1 - X) < curtain * (1 - 0.35 * V)
    fold = 0.78 + 0.16 * np.sin(X * b / 6)
    c[q] = (rgb('#f3dfc0') * np.broadcast_to(fold[..., None], c.shape))[q]
    a = L.a[I]
    o = a + m
    L.c[I] = (L.c[I] * a[..., None] + c * m[..., None]) / np.maximum(o, 1e-5)[..., None]
    L.a[I] = o


def opening(L, q):
    k = q[0]
    if k == 'win':
        _, x, up, w, h = q[:5]
        o = {**dict(shutters=None, box=None, frame='oak', across=2, down=3, curtain=0.24, hood=True), **(q[5] if len(q) > 5 else {})}
        y = -up - h
        lead = o['across'] == 'lattice'
        window(L, x, y, w, h, 1 if lead else o['across'], 1 if lead else o['down'], o['frame'], o['shutters'], hood=o['hood'])
        if lead:
            lattice(L, x, y, w, h)
        dusk(L, x, y, w, h, o['curtain'])
        if o['box']:
            flower_box(L, x - 9, -up + 7, w + 18, o['box'], 3)
    if k == 'round':
        _, x, up, r, frame = q
        round_window(L, x, -up, r, frame)
        dusk(L, x - r, -up - r, 2 * r, 2 * r, 0)
    if k == 'bay':  # a window that steps out of the wall on brackets, under a roof of its own
        _, x, up, w, h, m, roof_ = q
        y, s = -up - h, w * 0.2
        L.shade(rect(x - 20, y - 6, w + 22, h + 34), 6, 0.5)
        L.shape(f'M{x - 6} {-up + 16}H{x + w + 6}L{x + w - 12} {-up + 34}Q{x + w / 2} {-up + 40} {x + 12} {-up + 34}Z', m, 0.42, form='roll', line=0.8)
        L.shape(rect(x - 8, -up, w + 16, 17), m, 0.52, line=0.8)
        for i in range(3):
            a, b = (x - 5, s) if i == 0 else (x + s, w - 2 * s) if i == 1 else (x + w - s + 5, s)
            panel(L, a + 1, -up + 3, b - 2, 11, m, 0.46 + 0.08 * i, 2.2)
        for i, (a, b) in enumerate(((x - 4, s), (x + s + 2, w - 2 * s - 4), (x + w - s + 4, s))):
            glazing(L, rect(a, y, b, h), a, y, b, h)
            bars(L, a, y, b, h, (1, 3, 1)[i], 3, m, 2)
        dusk(L, x - 4, y, w + 8, h, 0.16)
        for a in (x - 8, x + s - 3, x + w - s - 1, x + w + 4):
            plank(L, a, y - 3, 4.6, h + 6, m, 0.4 + 0.24 * (a - x) / w, veins=False, line=0.65)
        plank(L, x - 10, -up - 2, w + 20, 5, m, 0.68, line=0.75)
        d = f'M{x - 14} {y - 2}Q{x + 2} {y - 10} {x + w * 0.24} {y - 26}H{x + w * 0.76}Q{x + w - 2} {y - 10} {x + w + 14} {y - 2}Z'
        L.shape(d, roof_.split('/')[-1], 0.3, line=1)
        tiles(L, d, x - 20, y - 2, w + 40, 4, 6.6, 9, roof_)
        L.stroke(d, 'walnut', 0.05, 0.9, 0.8, False)
        plank(L, x - 15, y - 4, w + 30, 4.4, 'copper', 0.54, veins=False, form='roll', line=0.7)
    if k == 'arch':  # a tall window with a round head
        _, x, up, w, h, frame = q
        y, r = -up - h, w / 2
        d = lambda f: f'M{x - f} {-up + f}V{y + r}C{x - f} {y - r * 0.36 - f * 1.3} {x + w + f} {y - r * 0.36 - f * 1.3} {x + w + f} {y + r}V{-up + f}Z'
        L.shade(shift(d(7).replace('V', 'V').replace('Z', 'Z'), 0, 0), 4, 0.4)
        L.shape(d(8), 'honey', 0.7, line=0.75)
        L.shape(d(3), frame, 0.5, line=0.6)
        glazing(L, d(0), x, y, w, h)
        dusk(L, x, y - 2, w, h + 2, 0)
        bars(L, x, y + 2, w, h - 2, 2, 4, frame, 2)
        plank(L, x - 11, -up + 4, w + 22, 6, 'honey', 0.66, veins=False, line=0.75)
    if k == 'door':
        _, x, w, m, kind = q[:5]
        high = q[5] if len(q) > 5 else 104
        entrance(L, x, x + w, high, (x + w - 7, 50), m, kind, 0, 3)
    if k == 'french':
        _, x, up, w, h, m = q
        with at(L, 0, -up):
            french(L, x, -h, w, h, m=m)
        dusk(L, x, -up - h, w, h, 0.3)
    if k == 'shop':  # a wide window at the ground, with panels below
        _, x, up, w, h, m = q
        L.shade(rect(x - 10, -up - h, w + 12, h + up), 4, 0.4)
        panes = max(2, round(w / 34))
        for i in range(panes):
            panel(L, x - 5 + i * (w + 10) / panes, -up + 3, (w + 10) / panes, up - 3, m, 0.5 + 0.03 * i, 4)
        plank(L, x - 7, -up - h - 7, w + 14, 8, m, 0.62, line=0.8)
        plank(L, x - 6, -up - h, 6, h + 4, m, 0.46, line=0.75)
        plank(L, x + w, -up - h, 6, h + 4, m, 0.6, line=0.75)
        glazing(L, rect(x, -up - h, w, h), x, -up - h, w, h)
        dusk(L, x, -up - h, w, h, 0.08)
        bars(L, x, -up - h, w, h, panes, 1, m)
        plank(L, x - 9, -up - 1, w + 18, 6, 'oak_light', 0.66, line=0.8)


# ---------- what hangs on a house ----------
def turret(L, x, up, r=13):
    """the mark of Lantern Harbor: a little house of glass on the roof, lit every night so that nobody misses the way home"""
    y = -up
    plank(L, x - r - 4, y - 5, 2 * r + 8, 9, 'honey', 0.6, veins=False, line=0.8)
    L.shape(rect(x - r, y - 34, 2 * r, 30), 'lampshade', 0.5, form='dome', line=0.8)
    L.glow(oval(x + 2, y - 18, r * 0.6, 11), 4, 0.6, '#fffbe6')
    for q in (-1, -0.36, 0.36, 1):
        plank(L, x + q * (r - 1.4) - 1.4, y - 34, 2.8, 30, 'teal', 0.5 + 0.12 * q, veins=False, line=0.5)
    plank(L, x - r, y - 20, 2 * r, 2.4, 'teal', 0.55, veins=False, line=0.4)
    L.shade(rect(x - r, y - 34, 2 * r, 5), 2, 0.5)
    L.shape(f'M{x - r - 6} {y - 32}Q{x - r} {y - 50} {x} {y - 58}Q{x + r} {y - 50} {x + r + 6} {y - 32}Q{x} {y - 27} {x - r - 6} {y - 32}Z', 'copper', 0.54, form='dome', line=0.9)  # fmt: skip
    for q in (-0.5, 0, 0.5):
        L.stroke(f'M{x} {y - 57}Q{x + q * r} {y - 48} {x + q * (r + 5) * 1.3} {y - 31}', 'copper', 0.08, 0.7, 0.6, False)
    L.shape(oval(x, y - 60, 3.4, 3.8), 'brass', 0.6, form='dome', line=0.6)


def stack(L, x, up, w=26, h=44):
    chimney(L, x, -up, w, h)


def attic(L, x, up, w=40, h=34, material='teal'):
    dormer(L, x, -up, w, h, material)


def lamp_(L, x, up, arm=1):
    lantern(L, x, -up, arm)


def awning(L, x, up, w, colors=('red_cloth', 'linen'), drop=34, out=9):
    """a striped cloth on an iron frame, with a scalloped edge"""
    y, n = -up, max(4, round(w / 17))
    L.shade(rect(x - 12, y + drop - 6, w + 8, 26), 7, 0.5)
    for i in range(n):
        a, b = x + w * i / n, x + w * (i + 1) / n
        a2, b2 = x - out + (w + 2 * out) * i / n, x - out + (w + 2 * out) * (i + 1) / n
        L.shape(f'M{a} {y}H{b}L{b2} {y + drop}Q{b2 - 0.6} {y + drop + 9} {(a2 + b2) / 2} {y + drop + 9.4}Q{a2 + 0.6} {y + drop + 9} {a2} {y + drop}Z', colors[i % len(colors)], 0.6 + 0.08 * i / n, grain=88, reach=14, line=0.75, folds=[(f'M{a2} {y + drop}H{b2}', 2.4, -0.22)])  # fmt: skip
    L.glow(f'M{x + w * 0.5} {y}H{x + w}L{x + w + out} {y + drop * 0.7}H{x + w * 0.6}Z', 6, 0.16)
    plank(L, x - 3, y - 4, w + 6, 6, 'oak', 0.6, line=0.75)


def balcony(L, x, up, w, wood='oak', pots=True):
    """boards on brackets, with a rail; its floor is at up"""
    y = -up
    L.shade(rect(x - 8, y + 6, w + 4, 15), 5, 0.5)
    for a in (x + 6, x + w - 14):
        L.shape(f'M{a} {y + 5}H{a + 8}V{y + 10}Q{a + 7} {y + 19} {a + 1} {y + 21}Q{a - 1} {y + 12} {a} {y + 5}Z', wood, 0.44, form='dome', line=0.7)
    plank(L, x - 4, y, w + 8, 7, wood, 0.6, line=0.85)
    if pots:
        for a in range(int(x) + 14, int(x + w) - 8, 30):
            pot(L, a, y, 13, 13)
            shrub(L, a, y - 11, 25, 17, 'yellow' if a % 2 else 'radish', 14, 6.5)
    railing(L, x, x + w, y - 34, y + 1, 15)


def name(L, x, up, w, text, size=None):
    """a painted board with the name of the house; x is its middle"""
    y, h = -up, 25
    L.shade(rect(x - w / 2 - 6, y - h / 2 + 4, w, h), 3, 0.5)
    L.shape(f'M{x - w / 2} {y - h / 2 + 3}Q{x} {y - h / 2 - 4} {x + w / 2} {y - h / 2 + 3}V{y + h / 2 - 1}Q{x} {y + h / 2 + 4} {x - w / 2} {y + h / 2 - 1}Z', 'oak_light', 0.7, reach=24, line=0.95)  # fmt: skip
    L.stroke(f'M{x - w / 2 + 3} {y - h / 2 + 5.4}Q{x} {y - h / 2 - 1} {x + w / 2 - 3} {y - h / 2 + 5.4}V{y + h / 2 - 3}Q{x} {y + h / 2 + 1.4} {x - w / 2 + 3} {y + h / 2 - 3}Z', 'walnut', 0.5, 0.7, 0.7, False)  # fmt: skip
    L.write(text, x, y + 4, size or 10.5, 'walnut', 0.1)
    for q in (x - w / 2 + 6, x + w / 2 - 6):
        L.shape(oval(q, y, 1.4, 1.4), 'brass', 0.6, line=0.3)


def vine(L, P, *a, **k):
    ivy(L, [(x, -u) for x, u in P], *a, **k)


def goods(L, x, w, n=3):
    """crates of fruit on a slant before a shop"""
    kinds = ('orange', 'radish', 'lettuce', 'yellow', 'plum')
    s = w / n
    for i in range(n):
        a = x + i * s
        L.shade(rect(a - 6, -30, s, 30), 4, 0.45)
        for q in (a + 3, a + s - 8):
            plank(L, q, -20, 5, 20, 'walnut', 0.46, veins=False, line=0.6)
        m = kinds[int(R(L, 0, 4.99))] if n > len(kinds) else kinds[i % 5]
        for r_ in range(3):
            for c in range(int(s / 7)):
                L.shape(oval(a + 5 + c * 7 + (r_ % 2) * 2.4 + R(L, -0.6, 0.6), -34 + r_ * 5, 3.8, 3.6), m, 0.52 + 0.06 * r_ + R(L, -0.08, 0.08), form='dome', line=0.5)
        plank(L, a, -24, s - 1.5, 11, 'oak_light', 0.56, line=0.75)
        L.shape(rect(a + s / 2 - 7, -22, 13, 7), 'paper', 0.7, line=0.4)
        L.stroke(f'M{a + s / 2 - 4} -18.500H{a + s / 2 + 3}', 'ink', 0.4, 0.6, 0.7)


def steps(L, x, up, w, n=None):
    """an outer stair of stone, rising to the right to a door at up"""
    n = n or round(up / 9)
    for i in range(n):
        a, h = x + w * i / n, up * (i + 1) / n
        L.shape(rect(a, -h, w - w * i / n, h), 'honey', 0.44 + 0.012 * i, line=0.5, texture=0.05)
        plank(L, a - 2, -h - 0.6, w / n + 3, 4, 'honey', 0.72, veins=False, line=0.6)
    L.shade(f'M{x + 6} 0L{x + w} {-up * 0.7}V0Z', 6, 0.3)
    for i in range(0, n + 1, 3):
        a, h = x + w * i / n + 2, up * min(n, i + 1) / n
        bent(L, f'M{a} {-h}V{-h - 32}', 'iron', 1.7)
    bent(L, f'M{x + 1} {-up / n - 33}L{x + w} {-up - 33}', 'iron', 2.4)


def barrels(L, x, n=2):
    for i in range(n):
        barrel(L, x + i * 27, 0, 23, 34 - (i % 2) * 5)


def crates(L, x, n=2):
    crate(L, x, 0, 34, 28)
    if n > 1:
        crate(L, x + 37, 0, 28, 24)
    if n > 2:
        crate(L, x + 12, -28, 30, 24)


def pots(L, x, n=2, flower='radish'):
    for i in range(n):
        s = 1 - 0.14 * (i % 2)
        shrub(L, x + i * 27, -19 * s, 36 * s, 27 * s, flower if i % 2 == 0 else 'yellow', 22, 8)
        pot(L, x + i * 27, 0, 21 * s, 21 * s, 'terracotta' if i % 2 == 0 else 'glaze')


def nets(L, x, up, w):
    """nets hung up to dry, with their corks"""
    h = up * 0.62
    k = L.mask(f'M{x} {-up}Q{x + w * 0.25} {-up + 9} {x + w / 2} {-up}T{x + w} {-up}L{x + w - 7} {-up + h}Q{x + w * 0.6} {-up + h + 10} {x + w * 0.4} {-up + h - 2}T{x + 5} {-up + h}Z')
    L.veil(rect(x, -up, w, h + 14), '#4a6076', 0.2, 1, k)
    for i in range(-int(h / 7) - 2, int(w / 7) + 1):
        for s_ in (1, -1):
            a = x + i * 7 if s_ > 0 else x + w - i * 7
            thread(L, f'M{a} {-up}L{a + s_ * (h + 14)} {-up + h + 14}', k)
    for i in range(int(w / 15) + 1):
        a = x + i * 15
        L.shape(oval(a, -up + 3 + 3 * math.sin(i), 3.6, 2.8), 'orange', 0.55, form='dome', line=0.5)


def thread(L, d, k):
    (I, z) = L._mist(d, 0.12, 0.55)
    if z.size:
        z = np.clip(z * 1.3, 0, 1) * k[I]
        L._over(I[1].start, I[0].start, I[1].stop, I[0].stop, np.broadcast_to(rgb('#dccba4'), (*z.shape, 3)), z * 0.85)


def hoist(L, x, up):
    """a beam with a pulley over a loft door"""
    y = -up
    L.shade(rect(x - 6, y + 6, 40, 6), 3, 0.4)
    plank(L, x - 4, y - 4, 40, 8, 'walnut', 0.55, line=0.8)
    L.shape(oval(x + 30, y + 9, 5.4, 5.4), 'iron', 0.5, form='dome', line=0.7)
    rope(L, f'M{x + 35} {y + 9}V{y + 46}', 2.2)
    bent(L, f'M{x + 35} {y + 46}V{y + 51}Q{x + 35} {y + 58} {x + 29} {y + 56}Q{x + 26} {y + 54} {x + 28} {y + 50}', 'iron', 2)


def clock(L, x, up, r=17):
    y = -up
    L.shade(oval(x - 3, y + 4, r + 3, r + 3), 3, 0.45)
    L.shape(oval(x, y, r + 4, r + 4), 'honey', 0.66, form='dome', line=0.85)
    L.shape(oval(x, y, r, r), 'linen', 0.72, line=0.7)
    for i in range(12):
        a = i * math.pi / 6
        L.stroke(f'M{x + math.cos(a) * r * 0.78} {y + math.sin(a) * r * 0.78}L{x + math.cos(a) * r * 0.92} {y + math.sin(a) * r * 0.92}', 'ink', 0.4, 1, 0.9, False)
    L.stroke(f'M{x} {y}L{x - r * 0.34} {y - r * 0.38}', 'ink', 0.2, 1.7, 1, False)
    L.stroke(f'M{x} {y}L{x + r * 0.5} {y - r * 0.5}', 'ink', 0.2, 1.2, 1, False)
    L.shape(oval(x, y, 1.8, 1.8), 'brass', 0.6, line=0.4)


# ---------- a building from its row ----------
def building(L, q):
    w, F = q['w'], q['floors']
    W = q['wall'] if isinstance(q['wall'][0], tuple) else (q['wall'],) * len(F)
    top = 0
    L.shade(rect(-12, -6, w + 6, 10), 4, 0.5)
    for h, (kind, material, *fill) in zip(F, W):
        wall(L, kind, material, w, -top - h, -top, *fill)
        top += h
    if q.get('base'):
        stones(L, 0, 0, w, q['base'])
    y = 0
    for h in F[:-1]:
        y += h
        if q.get('belt'):
            belt(L, w, -y, q['belt'])
    kind, h, material, *odd = q['roof']
    for a in q.get('behind', ()):
        globals()[a[0]](L, *a[1:])
    ROOFS[kind](L, w, -top, h, material, odd[0] if odd else None, **q.get('roof_', {}))
    for o in q['open']:
        opening(L, o)
    for a in q.get('add', ()):
        PARTS[a[0]](L, *a[1:])


PARTS = {k: f for k, f in list(globals().items()) if callable(f) and getattr(f, '__module__', '') == __name__}
PARTS |= dict(flower_box=flower_box, corner=corner, log_pile=log_pile, life_ring=life_ring, sign=sign)


def part_of_town(f):
    """a part painted for one building alone"""
    PARTS[f.__name__] = f
    return f


# ---------- every building is itself ----------
def features(q):
    """what the eye notices about a building, as a set"""
    W = q['wall'] if isinstance(q['wall'][0], tuple) else (q['wall'],)
    S = {('roof', q['roof'][0]), ('tiles', q['roof'][2]), ('floors', len(q['floors'])), ('wide', round(q['w'] / 60)), ('base', q.get('base', 0))}
    S |= {('wall', *w) for w in W} | {('add', a[0]) for a in q.get('add', ())}
    for o in q['open']:
        S.add(('door', o[3], o[4]) if o[0] == 'door' else (o[0], (o[5] if len(o) > 5 and isinstance(o[5], dict) else {}).get('shutters')))
    return S


def too_alike(rows, most=0.5):
    """pairs of buildings that share more than half of what one notices: [(name, name, share)]"""
    L = [(n, features(q)) for n, q in rows.items()]
    return [(a, b, round(len(p & q) / len(p | q), 2)) for i, (a, p) in enumerate(L) for b, q in L[:i] if len(p & q) / len(p | q) > most]
