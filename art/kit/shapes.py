"""READY-MADE PARTS: what comes back in many things. Build new things from these."""

from brush import *


def plank(L, x, y, w, h, material='oak', v=0.55, veins=True, **k):
    """a board: grain follows the long side, corners slightly off, fine veins"""
    r = L.r
    upright = h > w
    j = lambda: float(r.uniform(-0.35, 0.35))
    q = min(1.1, w / 4, h / 4)
    d = f'M{x + q} {y + j() * .5}L{x + w - q + j()} {y + j() * .5}Q{x + w} {y} {x + w + j() * .5} {y + q}L{x + w + j() * .5} {y + h - q}Q{x + w} {y + h} {x + w - q} {y + h + j() * .3}L{x + q} {y + h + j() * .3}Q{x} {y + h} {x + j() * .5} {y + h - q}L{x + j() * .5} {y + q}Q{x} {y} {x + q} {y}Z'
    p = dict(
        v=v + float(r.uniform(-0.04, 0.04)), grain=90 if upright else 0, reach=16, form='column' if upright and w < 10 else None
    )
    p.update(k)
    L.shape(d, material, **p)
    if veins:
        for i in range(max(1, int((w if upright else h) / 3.6))):
            t = (i + float(r.uniform(0.2, 0.8))) / max(1, int((w if upright else h) / 3.6))
            a, b = sorted(r.uniform(0.05, 0.95, 2))
            if b - a < 0.15:
                continue
            c = float(r.uniform(-1, 1)) * 0.6
            L.stroke(
                (
                    f'M{x + w * t} {y + h * a}Q{x + w * t + c} {y + h * (a + b) / 2} {x + w * t} {y + h * b}'
                    if upright
                    else f'M{x + w * a} {y + h * t}Q{x + w * (a + b) / 2} {y + h * t + c} {x + w * b} {y + h * t}'
                ),
                material,
                0.1,
                0.28,
                0.38,
            )


def drawer(L, x, y, w, h, material='oak'):
    plank(L, x, y, w, h, material, 0.5)
    L.shade(rect(x + 1.6, y + 1.4, w - 3.2, 1.4), 0.8, 0.45)
    plank(L, x + 2.2, y + 2.2, w - 4.4, h - 4.2, material, 0.66, line=0.3)
    knob(L, x + w / 2, y + h / 2 + 0.2)


def knob(L, x, y, r=1.5):
    L.shade(oval(x - 0.7 * LIT_SIDE, y + 1.2, r, r), 0.8, 0.5)
    L.shape(oval(x, y, r, r), 'brass', form='dome', v=0.6, texture=0.02, mottle=0.02)


# Leaf outlines for a leaf of length l and half-width w, growing up from (0, 0); b is a slight lean. Add a shape: add a row.
LEAVES = {
    'round': lambda l, w, b: f'M0 0C{w} {-l * 0.22} {w + b} {-l * 0.7} {b} {-l}C{-w + b} {-l * 0.7} {-w} {-l * 0.22} 0 0Z',
    'long': lambda l, w, b: f'M0 0C{w * 0.8} {-l * 0.3} {w * 0.7 + b} {-l * 0.7} {b * 2} {-l}C{-w * 0.6 + b} {-l * 0.7} {-w * 0.8} {-l * 0.3} 0 0Z',
    'heart': lambda l, w, b: f'M0 0C{w * 0.5} {l * 0.12} {w * 1.5} {-l * 0.1} {w * 1.15} {-l * 0.45}Q{w * 0.7 + b} {-l * 0.8} {b} {-l}Q{-w * 0.7 + b} {-l * 0.8} {-w * 1.15} {-l * 0.45}C{-w * 1.5} {-l * 0.1} {-w * 0.5} {l * 0.12} 0 0Z',
    'oak': lambda l, w, b: f'M0 0Q{w * 0.9} {-l * 0.1} {w * 0.5} {-l * 0.3}Q{w * 1.5} {-l * 0.36} {w * 0.6} {-l * 0.58}Q{w * 1.3 + b} {-l * 0.72} {b} {-l}Q{-w * 1.3 + b} {-l * 0.72} {-w * 0.6} {-l * 0.58}Q{-w * 1.5} {-l * 0.36} {-w * 0.5} {-l * 0.3}Q{-w * 0.9} {-l * 0.1} 0 0Z',
}


def leaf(L, x, y, l, a, material='leaf_green', v=0.5, plump=0.34, kind='round'):
    """one leaf: root at (x, y), length l, turned by a degrees (0 is up, positive is right)"""
    d = LEAVES[kind](l, l * plump, l * 0.12 * float(L.r.uniform(-1, 1)))
    L.shape(
        [q + np.float32((x, y)) for q in path(d)],
        material,
        v,
        turn=(a, x, y),
        grain=a + 90,
        reach=5,
        line=0.32,
        g=0.2,
        edge=0.12,
        folds=[],
        steps=0.7,
    )
    q = math.radians(a)
    f = lambda t: (x + math.sin(q) * l * t, y - math.cos(q) * l * t)
    (x1, y1), (x2, y2) = f(0.12), f(0.82)
    L.stroke(f'M{x1} {y1}L{x2} {y2}', material, 0.95, 0.22, 0.55)


def curve(p0, p1, p2, t):
    """a point on a bent line from p0 over p1 to p2, and the direction there in degrees (0 is up)"""
    u = 1 - t
    x, y = (u * u * a + 2 * u * t * b + t * t * c for a, b, c in zip(p0, p1, p2))
    dx, dy = (u * (b - a) + t * (c - b) for a, b, c in zip(p0, p1, p2))
    return x, y, math.degrees(math.atan2(dx, -dy))


def stem(L, p0, p1, p2, thick, material='oak', v=0.5):
    """a stem from p0 over p1 to p2: thick at the root, thin at the tip"""
    T = [k / 12 for k in range(13)]
    P = [curve(p0, p1, p2, t) for t in T]
    side = lambda k: [
        (
            x + k * math.cos(math.radians(a)) * thick * (1 - 0.68 * t) / 2,
            y + k * math.sin(math.radians(a)) * thick * (1 - 0.68 * t) / 2,
        )
        for t, (x, y, a) in zip(T, P)
    ]
    L.shape([np.float32(side(-1) + side(1)[::-1])], material, v, grain=90, reach=6, line=0.28, edge=0.3)


def bush(
    L,
    x,
    y,
    w,
    h,
    stems=7,
    leaves=7,
    length=10,
    kind='round',
    plump=0.34,
    spread=55,
    bare=0.25,
    wood='oak',
    thick=2,
    colors=('leaf_dark', 'leaf_green', 'leaf_green'),
    blossom=None,
    blossoms=0,
):
    """Foliage that grows: stems rise from (x, y), every leaf sits on its stem by a short stalk, and flowers sit on the tips.
    w and h: size of the crown. Dark and cool behind, light and warm in front, brightest on the lit side.
    Every number is a choice: a plant is a row in plants.py, not new code."""
    r = L.r
    R = lambda a, b: float(r.uniform(a, b))
    tips = []
    order = sorted(
        range(stems), key=lambda i: -abs(i - (stems - 1) / 2) + R(0, 1.2)
    )  # outer stems first, so the middle ends up in front
    for n, i in enumerate(order):
        side = (i - (stems - 1) / 2) / max(1, (stems - 1) / 2)  # -1 far left, 1 far right
        depth = n / max(1, stems - 1)  # 0 at the back, 1 in front
        high = h * (1 - 0.42 * abs(side) ** 1.6) * (1.05 - 0.3 * depth * R(0.6, 1.2))
        root = (x + side * w * 0.14 + R(-0.8, 0.8), y)
        tip = (x + side * w * 0.5 + R(-2.5, 2.5), y - high * R(0.9, 1.06))
        bend = (x + side * w * R(0.1, 0.3) + R(-3, 3), y - high * R(0.5, 0.7))
        material = colors[min(2, int(depth * 3))]
        light = 0.32 + 0.26 * depth + 0.2 * side * LIT_SIDE
        stem(L, root, bend, tip, thick * R(0.8, 1.15), wood, 0.26 + 0.24 * depth)
        spots = [bare + (1 - bare) * (k + 0.5 * (k % 2) * 0.4) / leaves for k in range(leaves)]
        for k, t in enumerate(spots):  # from the bottom up, left and right in turn
            px, py, a = curve(root, bend, tip, min(0.97, t))
            way = 1 if (k + i) % 2 else -1
            size = length * (1.08 - 0.42 * t) * R(0.88, 1.1)
            turn = a + way * spread * (1.1 - 0.45 * t) + R(-9, 9)
            q = math.radians(turn)
            stalk = size * 0.22
            sx, sy = px + math.sin(q) * stalk, py - math.cos(q) * stalk
            L.stroke(f'M{px} {py}L{sx + math.sin(q) * 0.8} {sy - math.cos(q) * 0.8}', wood, 0.2, 0.75, 1, False)
            leaf(L, sx, sy, size, turn, material, min(0.8, light + 0.16 * t + R(-0.05, 0.05)), plump, kind)
        a = curve(root, bend, tip, 1)[2]
        leaf(L, tip[0], tip[1] + 0.6, length * 0.78, a + R(-8, 8), material, min(0.86, light + 0.22), plump, kind)
        tips += [(*curve(root, bend, tip, t)[:2], side) for t in (1, 0.8, 0.62)]
    for i in range(blossoms):
        px, py, side = tips[(i * 3 + i // stems) % len(tips)]
        px, py = px + R(-1.5, 1.5), py + R(-1, 2)
        for j in range(5):
            q = j * 1.257 + side
            L.shape(
                oval(px + math.cos(q) * 1.9, py + math.sin(q) * 1.8, 1.7, 1.6), blossom, 0.66 + 0.1 * side, form='dome', line=0.22
            )
        L.shape(oval(px, py, 1, 1), 'yellow', 0.75, line=0.15)


def trailing(L, x, y, way, drop, length=8, leaves=4, kind='round', plump=0.34, material='leaf_green'):
    """a stem that hangs over the rim of a pot: way is -1 for left, 1 for right"""
    p0, p1, p2 = (x, y), (x + way * 7, y - 5), (x + way * 8.5, y + drop)
    stem(L, p0, p1, p2, 1.1, 'leaf_dark', 0.5)
    for k in range(leaves):
        t = 0.3 + 0.7 * k / max(1, leaves - 1)
        px, py, a = curve(p0, p1, p2, t)
        leaf(
            L,
            px,
            py,
            length * (1.05 - 0.25 * t),
            a + (1 if k % 2 else -1) * (46 if k < leaves - 1 else 6),
            material,
            0.46 + 0.1 * k / leaves,
            plump,
            kind,
        )
