"""WALLPAPER: a layout, a motif, and a pair of colours. Small pictures strewn about look alike however different they are; another layout is another room.
MOTIFS: fn(L, x, y, size, alpha, main material, accent). LAYOUTS: fn(L, W, row), painted from y 14 to 140. PAPERS: papers that are ready, by name."""

from shapes import *

MOTIFS = {}
TOP, FOOT = 14, 140
FLAT = dict(line=0, edge=0, shade=0, steps=0.2, texture=0.02)


def motif(f):
    MOTIFS[f.__name__] = f
    return f


def blob(L, x, y, rx, ry, m, v, a, turn=0):
    L.shape(oval(x, y, rx, ry), m, v, line=0, a=a, turn=(turn, x, y))


def petal(L, x, y, l, w, deg, m, v, a, kind='round'):
    L.shape([q + np.float32((x, y)) for q in path(LEAVES[kind](l, w, 0))], m, v, turn=(deg, x, y), line=0, a=a)


@motif
def daisy(L, x, y, k, a, c, d):
    for i in range(8):
        petal(L, x, y, 4.4 * k, 1.1 * k, i * 45, c, 0.6, a)
    blob(L, x, y, 1.5 * k, 1.5 * k, d, 0.6, a)


@motif
def tulip(L, x, y, k, a, c, d):
    L.stroke(f'M{x} {y + 6 * k}V{y - k}', c, 0.35, 0.6 * k, a, False)
    petal(L, x, y + 6 * k, 6 * k, 1.1 * k, 28, c, 0.45, a, 'long')
    petal(L, x, y + 6 * k, 6 * k, 1.1 * k, -28, c, 0.45, a, 'long')
    L.shape(f'M{x - 2.4 * k} {y - 5.4 * k}L{x - 0.9 * k} {y - 3.6 * k}L{x} {y - 6 * k}L{x + 0.9 * k} {y - 3.6 * k}L{x + 2.4 * k} {y - 5.4 * k}Q{x + 2.8 * k} {y - k} {x} {y - 0.4 * k}T{x - 2.4 * k} {y - 5.4 * k}Z', d, 0.55, line=0, a=a)


@motif
def lemon(L, x, y, k, a, c, d):
    petal(L, x, y - 3 * k, 6.5 * k, 1.7 * k, 62, c, 0.5, a)
    petal(L, x, y - 3 * k, 5.5 * k, 1.5 * k, -48, c, 0.4, a)
    L.shape(f'M{x} {y - 3.4 * k}Q{x + 4 * k} {y - 2.6 * k} {x + 3 * k} {y + 2 * k}Q{x + 1.4 * k} {y + 4 * k} {x} {y + 5.4 * k}Q{x - 1.4 * k} {y + 4 * k} {x - 3 * k} {y + 2 * k}Q{x - 4 * k} {y - 2.6 * k} {x} {y - 3.4 * k}Z', d, 0.6, line=0, a=a, form='dome')


@motif
def cherry(L, x, y, k, a, c, d):
    for s in (-1, 1):
        L.stroke(f'M{x} {y - 5 * k}Q{x + s * 1.4 * k} {y - 2 * k} {x + s * 2.6 * k} {y + 1.4 * k}', c, 0.35, 0.5 * k, a, False)
        blob(L, x + s * 2.7 * k, y + 3 * k, 2 * k, 2 * k, d, 0.55, a)
    petal(L, x, y - 5 * k, 5 * k, 1.5 * k, 70, c, 0.5, a)


@motif
def fern(L, x, y, k, a, c, d):
    L.stroke(f'M{x} {y + 8 * k}Q{x + 2 * k} {y} {x - k} {y - 8 * k}', c, 0.35, 0.5 * k, a)
    for i in range(7):
        t = i / 6
        px, py = x + k * (0.9 - 4 * (t - 0.45) ** 2), y + k * (6.4 - 13 * t)
        for s in (-1, 1):
            petal(L, px, py, (5.4 - 3.6 * t) * k, 0.8 * k, s * 62, c, 0.45 + 0.25 * t, a, 'long')


@motif
def shell(L, x, y, k, a, c, d):
    P = [(x + math.sin(q) * 5 * k, y + 2.6 * k - math.cos(q) * 6.4 * k) for q in np.linspace(-1.15, 1.15, 9)]
    L.shape('M' + f'{x - 1.2 * k} {y + 4 * k}' + ''.join(f'L{p[0]} {p[1]}' for p in P) + f'L{x + 1.2 * k} {y + 4 * k}Z', c, 0.55, line=0, a=a)
    for p in P[1:-1:2]:
        L.stroke(f'M{x} {y + 3.6 * k}L{p[0]} {p[1]}', d, 0.4, 0.45 * k, a, False)


@motif
def fish(L, x, y, k, a, c, d):
    L.shape(f'M{x - 6 * k} {y}Q{x - 2 * k} {y - 4 * k} {x + 2.6 * k} {y}L{x + 6 * k} {y - 2.6 * k}Q{x + 5 * k} {y} {x + 6 * k} {y + 2.6 * k}L{x + 2.6 * k} {y}Q{x - 2 * k} {y + 4 * k} {x - 6 * k} {y}Z', c, 0.55, line=0, a=a)
    L.stroke(f'M{x - 2.6 * k} {y - 2 * k}Q{x - 1.4 * k} {y} {x - 2.6 * k} {y + 2 * k}', d, 0.5, 0.5 * k, a, False)
    blob(L, x - 4 * k, y - 0.6 * k, 0.5 * k, 0.5 * k, d, 0.3, a)


@motif
def gull(L, x, y, k, a, c, d):
    L.stroke(f'M{x - 6 * k} {y - 1.6 * k}Q{x - 3 * k} {y - 3.4 * k} {x} {y + k}Q{x + 3 * k} {y - 3.4 * k} {x + 6 * k} {y - 1.6 * k}', c, 0.45, 1.1 * k, a)


@motif
def boat(L, x, y, k, a, c, d):
    L.shape(f'M{x - 5 * k} {y + 2.6 * k}H{x + 5 * k}Q{x + 3.6 * k} {y + 5.4 * k} {x + 2.4 * k} {y + 5.4 * k}H{x - 2.6 * k}Q{x - 4 * k} {y + 5 * k} {x - 5 * k} {y + 2.6 * k}Z', c, 0.45, line=0, a=a)
    L.shape(f'M{x + 0.4 * k} {y - 6 * k}Q{x + 4.6 * k} {y - k} {x + 4 * k} {y + 1.8 * k}H{x + 0.4 * k}Z', d, 0.6, line=0, a=a)
    L.shape(f'M{x - 0.6 * k} {y - 4 * k}Q{x - 3.4 * k} {y - k} {x - 3.6 * k} {y + 1.8 * k}H{x - 0.6 * k}Z', d, 0.75, line=0, a=a)


@motif
def moon(L, x, y, k, a, c, d):
    L.shape(f'M{x + 1.6 * k} {y - 5 * k}Q{x - 5.6 * k} {y - 4.6 * k} {x - 5 * k} {y + 0.6 * k}Q{x - 4 * k} {y + 5.6 * k} {x + 2.4 * k} {y + 4.6 * k}Q{x - 2.4 * k} {y + 2.6 * k} {x - 2.2 * k} {y - 0.4 * k}Q{x - 2 * k} {y - 3.4 * k} {x + 1.6 * k} {y - 5 * k}Z', d, 0.65, line=0, a=a)
    for u, v in ((4, -2), (6, 3)):
        blob(L, x + u * k, y + v * k, 0.8 * k, 0.8 * k, c, 0.7, a)


@motif
def lampion(L, x, y, k, a, c, d):
    L.stroke(f'M{x} {y - 7 * k}V{y - 4 * k}M{x} {y + 4 * k}V{y + 6.4 * k}', c, 0.35, 0.5 * k, a, False)
    blob(L, x, y, 3.6 * k, 4.2 * k, d, 0.6, a)
    for e in (-1.6, 0, 1.6):
        L.stroke(f'M{x} {y - 4 * k}Q{x + e * 2 * k} {y} {x} {y + 4 * k}', c, 0.4, 0.35 * k, a, False)


@motif
def wheat(L, x, y, k, a, c, d):
    L.stroke(f'M{x} {y + 8 * k}V{y - 6 * k}', c, 0.4, 0.5 * k, a)
    for i in range(5):
        for s in (-1, 1):
            petal(L, x, y + (2 - i * 2.3) * k, 3.4 * k, 0.9 * k, s * 34, d, 0.55, a)


@motif
def feather(L, x, y, k, a, c, d):
    L.shape([q + np.float32((x, y + 7 * k)) for q in path(LEAVES['round'](14 * k, 2.4 * k, 2 * k))], c, 0.55, turn=(24, x, y), line=0, a=a)
    L.stroke(f'M{x - 3.6 * k} {y + 7.4 * k}L{x + 3 * k} {y - 6 * k}', d, 0.6, 0.45 * k, a)


@motif
def mushroom(L, x, y, k, a, c, d):
    L.shape(f'M{x - 1.4 * k} {y}H{x + 1.4 * k}L{x + 1.8 * k} {y + 5 * k}H{x - 1.8 * k}Z', c, 0.7, line=0, a=a)
    L.shape(f'M{x - 5 * k} {y + 0.6 * k}Q{x - 4 * k} {y - 5 * k} {x} {y - 5 * k}T{x + 5 * k} {y + 0.6 * k}Q{x} {y + 1.6 * k} {x - 5 * k} {y + 0.6 * k}Z', d, 0.55, line=0, a=a)
    [blob(L, x + u * k, y + v * k, 0.8 * k, 0.7 * k, c, 0.8, a) for u, v in ((-2.2, -1.6), (1, -3), (2.6, -0.8))]


@motif
def teapot(L, x, y, k, a, c, d):
    blob(L, x, y + k, 4 * k, 3.6 * k, c, 0.5, a)
    L.stroke(f'M{x + 3.4 * k} {y + 1.6 * k}Q{x + 6 * k} {y + k} {x + 6.4 * k} {y - 1.6 * k}', c, 0.5, 1.2 * k, a)
    L.stroke(f'M{x - 3.4 * k} {y - k}Q{x - 7 * k} {y - k} {x - 3.6 * k} {y + 2.6 * k}', c, 0.5, 0.8 * k, a, False)
    L.shape(f'M{x - 2.4 * k} {y - 2 * k}Q{x} {y - 4.4 * k} {x + 2.4 * k} {y - 2 * k}Z', d, 0.55, line=0, a=a)
    blob(L, x, y - 3.8 * k, 0.8 * k, 0.8 * k, d, 0.6, a)


# ---------- layouts ----------
def strew(L, q, W, x0, x1, y0, y1):
    gx, gy = q['gap']
    for i, x in enumerate(range(x0, x1, gx)):
        for y in range(y0 + (i % 2) * (gy // 2), y1, gy):
            MOTIFS[q['motif']](L, x, y, q['size'], q['strength'] * float(L.r.uniform(0.55, 1)), *q['colors'])


def scatter(L, W, q):
    """small pictures strewn about, on plain paper or thin stripes"""
    if q['stripe']:
        for x in range(14, W, 22):
            L.shape(rect(x, TOP, 10, 126), q['stripe'][0], 0.5, grain=88, reach=18, a=q['stripe'][1], mottle=0.03, **FLAT)
    if q['motif']:
        strew(L, q, W, 8, W, 26, 134)


def stripe(L, W, q):
    """wide awning stripes with thin lines at their edges; the motif climbs in every second one"""
    c, a = q['stripe']
    b = q.get('wide', 26)
    for i, x in enumerate(range(-b // 2, W, 2 * b)):
        L.shape(rect(x, TOP, b, 126), c, 0.52, grain=88, reach=18, a=a, mottle=0.03, **FLAT)
        for e in (x - 2.4, x + b + 1.8):
            L.shape(rect(e, TOP, 0.9, 126), q['colors'][0], 0.45, a=a * 0.9, **FLAT)
        for y in range(28 + (i % 2) * 13, 136, 26) if q['motif'] else ():
            MOTIFS[q['motif']](L, x + b * 1.5, y, q['size'], q['strength'], *q['colors'])


def vine(L, W, q):
    """stems that climb from the panel to the beam, a leaf at every turn, a flower in every bow"""
    c, d = q['colors']
    s, k = q['strength'], q['size']
    for n, x in enumerate(range(16, W + 20, q['gap'][0])):
        b, f = 5.4 * k, 0.105 / k
        X = lambda y: x + b * math.sin(y * f + n * 1.7)
        L.stroke('M' + 'L'.join(f'{X(y):.2f} {y}' for y in range(TOP, FOOT + 1, 3)), c, 0.38, 0.9 * k, s, False)
        for j, y in enumerate(np.arange(FOOT - 5, TOP + 2, -7.4 * k)):
            side = 1 if j % 2 else -1
            petal(L, X(y), y, 7.2 * k, 1.9 * k, side * 58, c, 0.5 + 0.1 * (j % 3), s, q.get('leaf', 'round'))
            if j % 4 == 1:
                w = -1 if X(y) > x else 1
                fx, fy = X(y) + w * 6 * k, y - 5 * k
                L.stroke(f'M{X(y)} {y}Q{X(y) + w * 3 * k} {y - k} {fx} {fy}', c, 0.38, 0.6 * k, s, False)
                MOTIFS[q['motif'] or 'daisy'](L, fx, fy - 1.5 * k, 0.72 * k, s, *(q.get('flower') or (d, 'yellow')))


def net(L, W, q):
    """one line pattern without gaps: ogee, scales, trellis, or tiles; a small motif in every mesh"""
    c, d = q['colors']
    s, k = q['strength'], q['size']
    kind = q.get('net', 'ogee')
    gx, gy = q['gap']
    if kind == 'trellis':
        for i in range(-8, W // gx + 9):
            for t in (-1, 1):
                L.stroke(f'M{i * gx} {FOOT}L{i * gx + t * 126 * gx / gy} {TOP}', c, 0.55, 1.5 * k, s * 0.8, False)
    for i in range(-1, W // gx + 2):
        for j in range(0, 126 // gy + 2):
            x, y = i * gx, TOP + (j + (i % 2) / 2) * gy
            if kind == 'ogee':
                a, b = gx, gy / 2
                L.stroke(f'M{x} {y - b}C{x + a * 0.16} {y - b * 0.5} {x + a} {y - b * 0.62} {x + a} {y}C{x + a} {y + b * 0.62} {x + a * 0.16} {y + b * 0.5} {x} {y + b}', c, 0.5, 1.3 * k, s, False)
                L.stroke(f'M{x} {y - b}C{x - a * 0.16} {y - b * 0.5} {x - a} {y - b * 0.62} {x - a} {y}C{x - a} {y + b * 0.62} {x - a * 0.16} {y + b * 0.5} {x} {y + b}', c, 0.5, 1.3 * k, s, False)
            if kind == 'scales':
                for r, m in ((1, c), (0.68, d), (0.36, c)):
                    P = [(x + gx * r * math.cos(t), y - gx * r * math.sin(t)) for t in np.linspace(0, math.pi, 11)]
                    L.stroke('M' + 'L'.join(f'{u:.2f} {v:.2f}' for u, v in P), m, 0.52, 1 * k, s, False)
            if kind == 'tiles':
                L.shape(f'M{x} {y - gy / 2 + 1}Q{x + gx * 0.3} {y - gy * 0.2} {x + gx - 1} {y}Q{x + gx * 0.3} {y + gy * 0.2} {x} {y + gy / 2 - 1}Q{x - gx * 0.3} {y + gy * 0.2} {x - gx + 1} {y}Q{x - gx * 0.3} {y - gy * 0.2} {x} {y - gy / 2 + 1}Z', c, 0.55, line=0, a=s * 0.8)
            if q['motif'] and kind != 'scales':
                MOTIFS[q['motif']](L, x, y, 0.62 * k * min(gx, gy) / 16, s, d, q.get('heart', 'yellow'))


def band(L, W, q):
    """a quiet wall with one frieze under the beam, and a thin line above the panel"""
    c, d = q['colors']
    s, k = q['strength'], q['size']
    for y, t, m in ((30, 1.4, c), (33, 0.6, d), (60, 0.6, d), (62.4, 1.4, c), (131, 1.2, c), (134, 0.6, d)):
        L.shape(rect(-2, y, W + 4, t), m, 0.52, a=s, **FLAT)
    L.shape(rect(-2, 33.6, W + 4, 26.4), c, 0.62, a=s * 0.26, **FLAT)
    if q.get('waves'):
        for j in range(2):
            P = f'M-8 {54 - j * 4}' + ''.join(f'Q{-8 + i * 14 + 3.5} {49 - j * 4} {-8 + i * 14 + 7} {54 - j * 4}T{-8 + (i + 1) * 14} {54 - j * 4}' for i in range(W // 14 + 2))
            L.stroke(P, d, 0.5, 1 * k, s * (0.9 - 0.3 * j), False)
    for i, x in enumerate(range(12, W, q['gap'][0])):
        MOTIFS[q['motif']](L, x, 45 + (i % 2) * 1.6, q['size'], s * 1.15, c, d)


def mural(L, W, q):
    """one large picture round the room: birches, bamboo, seabed, hills. Pale, for people stand before it"""
    s, r = q['strength'], L.r
    c, d = q['colors']
    U = lambda a, b: float(r.uniform(a, b))
    k = L.mask(rect(0, TOP - 6, W, 134))
    kind = q.get('scene', 'birches')
    if kind == 'birches':
        for i in range(3):
            y = 104 + i * 10
            L.shape(f'M-4 {FOOT}V{y}' + ''.join(f'Q{x + 28} {y - U(4, 16)} {x + 56} {y + U(-3, 3)}' for x in range(-4, W, 56)) + f'V{FOOT}Z', c, 0.72 - 0.1 * i, line=0, a=s * 0.6, clip=k)
        for n in (0, 1):  # far and thin, then near
            for x in np.arange(6, W, 38 if n else 24):
                x, t = x + U(-6, 6), (3.6 if n else 1.8) * U(0.8, 1.2)
                L.shape(f'M{x - t} {FOOT}L{x - t * 0.6 + 2} {TOP - 8}H{x + t * 0.6 + 2}L{x + t} {FOOT}Z', 'chalk', 0.62, line=0, a=s * (1.3 if n else 0.7), form='column', clip=k)
                for y in 20 + np.cumsum(r.uniform(4, 14, 13)) if n else ():
                    L.stroke(f'M{x - t * 0.8} {y}L{x + t * U(-0.4, 0.5)} {y + U(-0.6, 0.6)}', 'walnut', 0.3, 0.7, s)
                for w in (-1, 1, -1, 1) if n else (-1, 1):  # leaves hang on twigs, twigs on the trunk
                    y0, l, u = U(18, 66), U(12, 21), U(6, 16)
                    at = lambda t: (x + w * l * t, y0 - u * t * (1.5 - 0.5 * t))
                    L.stroke('M' + 'L'.join('{:.2f} {:.2f}'.format(*at(t)) for t in (0, 0.3, 0.6, 1)), 'walnut', 0.45, 0.75 if n else 0.45, s * (0.9 if n else 0.5))
                    for t in (0.3, 0.45, 0.6, 0.75, 0.88, 1):
                        petal(L, *at(t), U(3.8, 5.8), 1.4, U(105, 255), (c, d, d)[int(r.integers(3))], U(0.42, 0.7), s * (0.95 if n else 0.5))
    if kind == 'bamboo':
        for n in (0, 1):
            for x in np.arange(4, W, 30 if n else 19):
                x, t, e = x + U(-7, 7), (2.7 if n else 1.5) * U(0.85, 1.15), U(-5, 5)
                y = FOOT
                while y > 6:
                    h = U(17, 24)
                    f = lambda v: x + e * (1 - v / FOOT)
                    L.shape(f'M{f(y) - t} {y}L{f(y - h) - t} {y - h + 0.8}H{f(y - h) + t}L{f(y) + t} {y}Z', c, 0.55 if n else 0.72, form='column', line=0, a=s * (1 if n else 0.55), clip=k)
                    L.stroke(f'M{f(y) - t * 1.2} {y}H{f(y) + t * 1.2}', c, 0.25, 0.8, s * (0.9 if n else 0.4), False)
                    if U(0, 1) < 0.6 and y < 110:
                        w = 1 if U(0, 1) < 0.5 else -1
                        for z in (52, 80, 108):
                            petal(L, f(y) + w * t, y, U(9, 13), 1.4, w * z, d, U(0.4, 0.65), s * (0.95 if n else 0.45), 'long')
                    y -= h
    if kind == 'seabed':
        for i in range(8):
            L.shape(f'M{i * 62 - 20} {TOP}H{i * 62 + 2}L{i * 62 - 34} {FOOT}H{i * 62 - 76}Z', 'cloud', 0.8, line=0, a=s * 0.24, clip=k)
        for x in np.arange(4, W, 15):
            h, b = U(24, 92), U(-6, 6)
            x += U(-4, 4)
            X = lambda t: x + b * math.sin(t * 5 + x)
            L.stroke('M' + 'L'.join(f'{X(t):.1f} {FOOT - h * t:.1f}' for t in np.linspace(0, 1, 9)), c, 0.4, 1.1, s)
            for t in np.linspace(0.12, 0.98, max(3, int(h / 8))):
                w = 1 if int(t * h) % 2 else -1
                petal(L, X(t), FOOT - h * t, U(5, 8), 1.5, w * 48, c, 0.4 + 0.3 * t, s * 0.9, 'long')
        for i in range(W // 34):
            fish(L, i * 34 + U(0, 20), U(24, 92), U(0.5, 0.95), s, d, 'cream')
        for _ in range(W // 10):
            blob(L, U(0, W), U(18, 120), 1, 1, 'cloud', 0.8, s * U(0.4, 0.9))
    if kind == 'hills':
        L.shape(oval(W * 0.24, 50, 15, 15), d, 0.75, line=0, a=s * 0.9)
        for i in range(4):
            y = 74 + i * 15
            L.shape(f'M-4 {FOOT}V{y}' + ''.join(f'Q{x + 35} {y - U(8, 30) + i * 4} {x + 70} {y + U(-5, 5)}' for x in range(-4, W, 70)) + f'V{FOOT}Z', c, 0.82 - 0.13 * i, line=0, a=s * 0.75, clip=k)
        for i in range(W // 24):
            x, y, h = U(0, W), U(112, 136), U(9, 17)  # firs, each with its foot in the hill
            L.stroke(f'M{x} {y + 2}V{y - 3}', 'walnut', 0.3, 1.1, s, False)
            for t in (0, 0.3, 0.58):
                L.shape(f'M{x - h * 0.3 * (1 - t)} {y - 2 - h * t}L{x} {y - 2 - h * (t + 0.5)}L{x + h * 0.3 * (1 - t)} {y - 2 - h * t}Z', c, 0.16 + 0.1 * t, line=0, a=s * 1.2)
        for i in range(W // 70):
            gull(L, U(0, W), U(28, 62), U(0.5, 0.9), s, c, d)


LAYOUTS = dict(scatter=scatter, stripe=stripe, vine=vine, net=net, band=band, mural=mural)

row = lambda layout, wall, motif_, colors, size=1.0, gap=(26, 30), strength=0.5, stripe=None, **k: dict(
    layout=layout, wall=wall, motif=motif_, colors=colors, size=size, gap=gap, strength=strength, stripe=stripe, **k
)
PAPERS = {
    'Cottage daisies': row('scatter', 'blossom', 'daisy', ('chalk', 'yellow'), 0.9, (24, 26), 0.8),
    'Lemon grove': row('scatter', 'chalk', 'lemon', ('leaf_green', 'yellow'), 1, (27, 32), 0.7),
    'Cherry kitchen': row('scatter', 'cream', 'cherry', ('leaf_green', 'red_cloth'), 0.9, (23, 26), 0.62),
    'Forest floor': row('scatter', 'sage', 'mushroom', ('chalk', 'red_cloth'), 0.9, (30, 30), 0.62),
    'Sunday awning': row('stripe', 'chalk', None, ('red_cloth', 'red_cloth'), stripe=('red_cloth', 0.4)),
    'Tulip rows': row('stripe', 'cream', 'tulip', ('green', 'red_cloth'), 1, strength=0.7, stripe=('green', 0.24)),
    'Harbor stripes': row('stripe', 'glaze', 'boat', ('blue', 'chalk'), 0.9, strength=0.72, stripe=('blue', 0.26)),
    'Climbing roses': row('vine', 'plaster', 'daisy', ('green', 'radish'), 1, (36, 0), 0.62),
    'Night garden': row('vine', 'blue', 'daisy', ('panelling', 'cream'), 1.05, (38, 0), 0.62, flower=('cream', 'yellow')),
    'Old ivy': row('vine', 'linen', 'lampion', ('leaf_green', 'orange'), 0.9, (34, 0), 0.6, leaf='heart', flower=('green', 'orange')),
    'Captain’s ogee': row('net', 'teal', 'shell', ('glaze', 'cream'), 1, (22, 44), 0.5, heart='teal'),
    'Fish scales': row('net', 'glaze', None, ('teal', 'chalk'), 1, (13, 13), 0.5, net='scales'),
    'Garden trellis': row('net', 'cream', 'daisy', ('green', 'red_cloth'), 0.9, (17, 26), 0.5, net='trellis'),
    'Blue tiles': row('net', 'chalk', 'daisy', ('blue', 'chalk'), 1, (13, 26), 0.72, net='tiles', heart='yellow'),
    'Gull frieze': row('band', 'glaze', 'gull', ('blue', 'chalk'), 1.1, (22, 0), 0.75, waves=True),
    'Baker’s wheat': row('band', 'cream', 'wheat', ('terracotta', 'orange'), 0.95, (15, 0), 0.62),
    'Tea time': row('band', 'sage', 'teapot', ('green', 'cream'), 1.15, (24, 0), 0.72),
    'Birch wood': row('mural', 'sage', None, ('green', 'yellow'), strength=0.52, scene='birches'),
    'Bamboo': row('mural', 'cream', None, ('green', 'leaf_green'), strength=0.55, scene='bamboo'),
    'Under the kelp': row('mural', 'glaze', None, ('teal', 'orange'), strength=0.6, scene='seabed'),
    'Moonrise': row('mural', 'plum', None, ('blue', 'cream'), strength=0.6, scene='hills'),
}  # fmt: skip
