"""READY-MADE PARTS: what comes back in many things. Build new things from these."""

from brush import *


def grain(L, x, y, w, h, material, show=1.0, turn=None):
    """how this wood grew (WOODS in style.py): lines that flow round knots, arches where the board was cut, cracks, marks. Its dice are its own,
    so nothing that is painted later falls differently"""
    q = WOODS.get(material)
    long, across = max(w, h), min(w, h)
    if not q or long < 16 or across < 3.4:
        return
    r = np.random.default_rng([int(abs(v) * 16) for v in (x + 400, y + 900, w, h)])
    R = lambda a, b: float(r.uniform(a, b))
    a0 = q['show'] * show

    def at(u, v):  # u along the board, v across it
        X, Y = (x + v, y + u) if h > w else (x + u, y + v)
        if turn:
            t, ox, oy = turn
            c, s = math.cos(math.radians(t)), math.sin(math.radians(t))
            X, Y = ox + (X - ox) * c - (Y - oy) * s, oy + (X - ox) * s + (Y - oy) * c
        return f'{X:.2f} {Y:.2f}'

    line = lambda P, v, width, a, taper=True: L.stroke('M' + 'L'.join(at(*p) for p in P), material, v, width, a, taper)
    knots = [(R(0.1, 0.9) * long, R(0.3, 0.7) * across, min(across * 0.2, R(1.2, 2.5))) for _ in range(int(q['knots'] * long / 100 + R(0, 1)))] if across > 5 else []
    n = max(1, int(across * q['lines'] / 10 + 0.5))
    for i in range(n):
        v0 = across * (i + R(0.25, 0.75)) / n
        a, b = sorted((R(-0.1, 0.75), R(0.25, 1.1)))
        if b - a < 0.25:
            a, b = 0.04, 0.96
        a, b = max(0.015, a) * long, min(0.985, b) * long
        k, f = R(0, 6), R(0.03, 0.055)
        P = []
        m = max(4, int((b - a) / 5))
        for j in range(m + 1):
            u = a + (b - a) * j / m
            v = v0 + q['wave'] * math.sin(u * f + k) * min(1, across / 12)
            for ku, kv, s in knots:  # it gives way to a knot
                d = math.exp(-(((u - ku) / (s * 3.2)) ** 2))
                v += (1 if v >= kv else -1) * d * max(0, s * 1.5 - abs(v - kv) * 0.45)
            P.append((u, min(across - 0.7, max(0.7, v))))
        dark = R(0, 1) < 0.72
        line(P, 0.08 if dark else 0.96, R(0.25, 0.55), a0 * (1 if dark else 0.8))
    if q.get('arch') and across > 8 and long > 40 and R(0, 1) < q['arch']:
        u, s, v, f = R(0.2, 0.8) * long, 1 if R(0, 1) < 0.5 else -1, across * R(0.4, 0.6), across * 0.3
        for i in range(3):
            e = f * (0.35 + 0.32 * i)
            U = u + s * i * 6
            line([(U - s * (26 - 7 * abs(t) ** 2.2 * 0 - 26 * (1 - t * t)), v + e * t) for t in (-1, -0.8, -0.5, 0, 0.5, 0.8, 1)], 0.1, 0.4, a0 * 0.85, False)
    for u, v, s in knots:
        ring = lambda k: 'M' + 'L'.join(at(u + math.cos(t * 0.6283) * s * 1.5 * k, v + math.sin(t * 0.6283) * s * k) for t in range(11))
        L.shape(ring(1) + 'Z', material, 0.2, line=0, form='dome', a=min(1, a0 * 1.9), texture=0.02)
        L.stroke(ring(1.35), material, 0.1, 0.4, a0, False)
        L.shape(ring(0.42) + 'Z', material, 0.02, line=0, a=min(1, a0 * 1.7))
    for _ in range(int(q.get('cracks', 0) * long / 60 + R(0, 1))):
        u, v, t = (0.4 if R(0, 1) < 0.5 else R(0.1, 0.6) * long), R(0.2, 0.8) * across, R(9, 26)
        P = [(min(long - 0.5, u + t * j / 4), min(across - 0.6, max(0.6, v + R(-0.5, 0.5)))) for j in range(5)]
        line(P, 0.0, R(0.5, 0.95), min(1, a0 * 1.7))
        line([(p, z + 0.5) for p, z in P], 0.98, 0.3, a0, True)
    for _ in range(int(q.get('marks', 0) * long / 40)):
        u, v, t = R(0.03, 0.97) * long, R(0.05, 0.7) * across, min(across * 0.45, R(1.4, 4.5))
        line([(u, v), (u + R(-0.4, 0.4), min(across - 0.5, v + t))], 0.02, R(0.45, 1), min(1, a0 * 1.7))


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
        for i in range(max(1, int((w if upright else h) / 3.6))):  # the dice of the old veins: what comes later falls as it always did
            r.uniform(0.2, 0.8)
            a, b = r.uniform(0.05, 0.95, 2)
            if abs(b - a) >= 0.15:
                r.uniform(-1, 1)
        if material in WOODS:
            grain(L, x, y, w, h, material, turn=k.get('turn'))
        else:  # painted boards: the grain shows a little through the paint
            for i in range(max(1, int(min(w, h) / 5))):
                q = np.random.default_rng([int(abs(v) * 16) for v in (x + 400, y + 900, w, i)])
                t, a = float(q.uniform(0.2, 0.8)) * min(w, h), float(q.uniform(0.05, 0.4))
                b = a + float(q.uniform(0.2, 0.5))
                L.stroke(f'M{x + t} {y + h * a}V{y + h * b}' if upright else f'M{x + w * a} {y + t}H{x + w * b}', material, 0.08, 0.32, 0.4)


def drawer(L, x, y, w, h, material='oak'):
    plank(L, x, y, w, h, material, 0.5)
    L.shade(rect(x + 1.6, y + 1.4, w - 3.2, 1.4), 0.8, 0.45)
    plank(L, x + 2.2, y + 2.2, w - 4.4, h - 4.2, material, 0.66, line=0.3)
    knob(L, x + w / 2, y + h / 2 + 0.2)


def knob(L, x, y, r=1.5):
    L.shade(oval(x - 0.7 * LIT_SIDE, y + 1.2, r, r), 0.8, 0.5)
    L.shape(oval(x, y, r, r), 'brass', form='dome', v=0.6, texture=0.02, mottle=0.02)


def hewn(d, e=0.7, soft=0.3, most=2.2):
    """an outline as a hand cuts it: nearly straight runs that meet in soft corners, like the hero's sleeves and hat, instead of the even curve of a
    compass. e: how far a run may leave the curve (more: fewer, longer planes); soft: how round a corner is. Docs: docs/ART.md, "Not everything is round"."""
    out = []
    for P in path(d) if isinstance(d, str) else d:
        A = cv2.approxPolyDP(np.float32(P).reshape(-1, 1, 2), e, True)[:, 0]
        if len(A) < 3:
            out.append(P)
            continue
        Q = []
        for i, p in enumerate(A):
            a, b = A[i - 1] - p, A[(i + 1) % len(A)] - p
            u, v = (q * min(soft, most / max(0.01, float(np.hypot(*q)))) for q in (a, b))
            for t in np.linspace(0, 1, 6):
                Q.append(p + u * (1 - t) ** 2 + v * t**2)
        out.append(np.float32(Q))
    return out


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
    gather=0.14,
):
    """Foliage that grows: stems rise from (x, y), every leaf sits on its stem by a short stalk, and flowers sit on the tips.
    w and h: size of the crown. gather: how far apart the stems leave the soil, as a share of w. Dark and cool behind, light and warm in front, brightest on the lit side.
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
        root = (x + side * w * gather + R(-0.8, 0.8) * min(1, gather / 0.14), y)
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


def panel(L, x, y, w, h, material='oak', v=0.52, inset=3):
    """a framed board: door, drawer front, chest side. The inner field lies deeper, so its upper right edge is dark and its lower left is lit"""
    plank(L, x, y, w, h, material, v, veins=False)
    a, b, c, d = x + inset, y + inset, w - 2 * inset, h - 2 * inset
    plank(L, a, b, c, d, material, v + 0.04, line=0.28)
    L.shade(f'M{a} {b}H{a + c}V{b + d}H{a + c - 1.2}V{b + 1.4}H{a}Z', 0.8, 0.5)
    L.stroke(f'M{a + 1} {b + d + 0.5}H{a + c - 0.5}', material, 0.95, 0.5, 0.5)


def door(L, x, y, w, h, material='oak', v=0.52, handle=1):
    """a cupboard door; handle: 1 at the right edge, -1 at the left"""
    panel(L, x, y, w, h, material, v)
    knob(L, x + (w - 3 if handle > 0 else 3), y + h * 0.42, 1.4)


def jar(L, x, y, w, h, material, cloth=None):
    """a glass jar standing on y: contents, glass, and a wooden lid or a cloth cap"""
    L.shape(
        f'M{x + 0.8} {y - h + 3}Q{x} {y - h + 4} {x} {y - h + 6}V{y - 1.4}Q{x} {y} {x + 1.4} {y}H{x + w - 1.4}Q{x + w} {y} {x + w} {y - 1.4}V{y - h + 6}Q{x + w} {y - h + 4} {x + w - 0.8} {y - h + 3}Z',
        material,
        0.54,
        form='column',
        grain=80,
        mottle=0.1,
        line=0.4,
    )
    L.shape(rect(x + 0.7, y - h + 3.2, w - 1.4, 2.2), 'glaze', 0.8, line=0, a=0.55)
    L.stroke(f'M{x + w * 0.78} {y - h + 5}V{y - 2.4}', 'cloud', 1, 0.8, 0.75)
    L.shape(rect(x + w * 0.16, y - h * 0.42, w * 0.56, h * 0.24), 'paper', 0.7, line=0.2, a=0.92)
    if cloth:
        L.shape(
            f'M{x - 0.8} {y - h + 4.4}Q{x + 0.6} {y - h + 1.8} {x + 0.8} {y - h + 0.6}Q{x + w / 2} {y - h - 0.6} {x + w - 0.8} {y - h + 0.6}Q{x + w - 0.6} {y - h + 1.8} {x + w + 0.8} {y - h + 4.4}Q{x + w / 2} {y - h + 2.8} {x - 0.8} {y - h + 4.4}Z',
            cloth,
            0.62,
            line=0.35,
        )
    else:
        plank(L, x + 0.4, y - h, w - 0.8, 3.4, 'oak_light', 0.6, veins=False, line=0.35)


BOOKS = ('red_cloth', 'blue', 'yellow', 'green', 'plum', 'linen', 'teal', 'orange')


def book_row(L, x, y, w, h, fill=1.0):
    """books standing on y, some leaning, between x and x + w. fill: share of the shelf that is taken"""
    r = L.r
    end, last = x + w * fill, None
    while True:
        t = float(r.uniform(3, 5.2))
        if x + t > end:
            return
        k = h * float(r.uniform(0.7, 0.96))
        b = BOOKS[int(r.integers(len(BOOKS)))]
        b = b if b != last else BOOKS[(BOOKS.index(b) + 3) % len(BOOKS)]
        last = b
        lean = 0
        if r.random() < 0.13 and x + t + 4 < end:
            lean = float(r.uniform(9, 14))
            x += 0.6
        turn = (-lean, x, y) if lean else None
        L.shape(rect(x, y - k, t, k), b, 0.5, form='column', grain=90, line=0.35, turn=turn)
        if not lean:
            for q in (0.2, 0.74):
                L.stroke(f'M{x + 0.5} {y - k * (1 - q)}H{x + t - 0.5}', 'brass', 0.8, 0.45, 0.75, False)
        else:
            x += k * math.sin(math.radians(lean)) * 0.2 + 1.5
        x += t + 0.15


def view(L, x, y, w, h):
    """what is seen through a window: sky, clouds, far hills, sea"""
    k = L.mask(rect(x, y, w, h))
    L.shape(rect(x, y, w, h), 'sky', 0.55, g=-0.3, line=0.3)
    X, Y = lambda t: x + w * t, lambda t: y + h * t
    L.shape(
        f'M{X(0.06)} {Y(0.4)}Q{X(0.12)} {Y(0.2)} {X(0.27)} {Y(0.22)}Q{X(0.35)} {Y(0.02)} {X(0.5)} {Y(0.12)}Q{X(0.66)} {Y(0.05)} {X(0.68)} {Y(0.24)}Q{X(0.84)} {Y(0.22)} {X(0.88)} {Y(0.4)}Q{X(0.5)} {Y(0.46)} {X(0.06)} {Y(0.4)}Z',
        'cloud',
        0.78,
        line=0,
        clip=k,
        steps=0.7,
    )
    L.shape(
        f'M{X(-0.02)} {Y(0.74)}Q{X(0.14)} {Y(0.5)} {X(0.34)} {Y(0.62)}Q{X(0.56)} {Y(0.44)} {X(0.74)} {Y(0.6)}Q{X(0.9)} {Y(0.52)} {X(1.04)} {Y(0.64)}V{Y(0.9)}H{X(-0.02)}Z',
        'hills',
        0.52,
        line=0,
        clip=k,
    )
    L.shape(rect(x - 1, Y(0.73), w + 2, h * 0.3), 'sea', 0.45, line=0, clip=k, grain=0, reach=14, texture=0.14)
    for a, b, c in ((0.12, 0.81, 0.16), (0.5, 0.87, 0.22), (0.24, 0.93, 0.14), (0.7, 0.8, 0.14)):
        L.stroke(f'M{X(a)} {Y(b)}H{X(a + c)}', 'sea', 0.98, 0.5, 0.7)
    L.shade(f'M{x} {y}H{X(1)}V{Y(1)}H{X(1) - 3}V{y + 3}H{x}Z', 2, 0.5, clip=k)
    L.glass(rect(x, y, w, h))


def casement(L, x, y, w, h, bars=(1, 1), frame='oak_light', rim=5, sill=5):
    """a window: frame, view, glazing bars (upright, level), and a sill. x, y, w, h: the glass"""
    plank(L, x - rim, y - rim, w + 2 * rim, h + 2 * rim, frame, 0.5)
    view(L, x, y, w, h)
    for i in range(bars[0]):
        plank(L, x + w * (i + 1) / (bars[0] + 1) - 1.5, y, 3, h, frame, 0.56, veins=False)
    for i in range(bars[1]):
        plank(L, x, y + h * (i + 1) / (bars[1] + 1) - 1.4, w, 2.8, frame, 0.6, veins=False)
    if sill:
        b = y + h + rim - 1
        L.shape(
            f'M{x - rim - sill * 0.6} {b}H{x + w + rim + sill * 0.6}L{x + w + rim + sill} {b + 3}H{x - rim - sill}Z',
            frame,
            0.82,
            line=0.35,
        )
        plank(L, x - rim - sill, b + 2.7, w + 2 * rim + 2 * sill, 4, 'oak', 0.56, veins=False)


def bent(L, d, material, width, v=0.5):
    """a round bar along a path: dark outline, colour, light on the upper right"""
    L.stroke(d, 'ink', 0.3, width + 0.9, 0.95, False)
    L.stroke(d, material, v, width, 1, False)
    L.stroke(shift(d, 0.22 * width, -0.22 * width), material, 0.95, width * 0.3, 0.6, False)


def shift(d, dx, dy):
    """move a path made of M, L, C, Q, and T"""
    n = [0]

    def f(m):
        n[0] += 1
        return f'{float(m[0]) + (dx if n[0] % 2 else dy):.3f}'

    return re.sub(r'-?\d*\.?\d+(?:e-?\d+)?', f, d)
