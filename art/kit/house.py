"""PARTS OF A HOUSE FROM OUTSIDE: walls, roofs, windows, doors, lanterns, climbing plants. boat.py builds the boat from them; houses in town can use them too.
Everything is painted in the coordinates of the wall: (0, 0) is its upper left corner, y grows down, and a floor is 158 high.
Light comes from the upper right, so every overhang throws its shadow down and to the left."""

from things import *

R = lambda L, a, b: float(L.r.uniform(a, b))


class Board(Painting):
    """a painting that begins at (x0, y0) instead of (0, 0), without a margin"""

    def __init__(s, x0, y0, x1, y1, seed=1):
        s.o = (-x0, -y0)
        super().__init__(x1 - x0, y1 - y0, 0, seed)

    def px(s, q, dx=0, dy=0):
        return super().px(q, dx + s.o[0], dy + s.o[1])

    def cut(s, d):
        """a hole: what stands behind shows through"""
        s.a *= 1 - s.mask(d)

    def veil(s, d, color, a, blur=0, clip=None):
        """a thin layer of colour, also over a hole: reflections and dirt on glass"""
        z = s.mask(d)
        if blur:
            z = cv2.GaussianBlur(z, (0, 0), blur * S / 2)
        z = z * a if clip is None else z * a * clip
        s._over(0, 0, s.W, s.H, np.broadcast_to(rgb(color), (s.H, s.W, 3)), z)

    def done(s, colour=1.2):
        return rich(s.finish(False), colour)


# ---------- leaves and flowers ----------
def _ivy(l, w, b):
    """a leaf with five soft points, as vines have"""
    P = [(0, 0), (0.5, 0.16), (1.18, -0.06), (0.74, -0.34), (1.24, -0.68), (0.52, -0.68), (0, -1.06)]
    Q = P + [(-x, y) for x, y in P[-2:0:-1]]
    q = [(x * w + (b if y < -0.6 else 0), y * l) for x, y in Q]
    d = f'M{q[0][0]} {q[0][1]}'
    for i in range(1, len(q) + 1, 2):
        (a, c), (e, f) = q[i % len(q)], q[(i + 1) % len(q)]
        d += f'Q{a} {c} {e} {f}'
    return d + 'Z'


LEAVES['ivy'] = _ivy
LEAVES['grape'] = lambda l, w, b: (
    f'M0 0L{w * 0.55} {l * 0.1}L{w * 1.25} {-l * 0.16}L{w * 0.86} {-l * 0.36}L{w * 1.2} {-l * 0.7}L{w * 0.56} {-l * 0.66}L{b} {-l * 1.05}'
    f'L{-w * 0.56} {-l * 0.66}L{-w * 1.2} {-l * 0.7}L{-w * 0.86} {-l * 0.36}L{-w * 1.25} {-l * 0.16}L{-w * 0.55} {l * 0.1}Z'
)


def bloom(L, x, y, r, material='radish', v=0.62):
    """one open flower: five petals with a dark throat and a yellow heart"""
    a0 = R(L, 0, 1.2)
    L.shade(oval(x - r * 0.4, y + r * 0.6, r * 1.2, r * 1.1), 1.2, 0.45)
    for j in range(5):
        q = a0 + j * 1.2566
        X, Y = x + math.cos(q) * r * 0.62, y + math.sin(q) * r * 0.58
        L.shape(oval(X, Y, r * 0.52, r * 0.5), material, v + 0.12 * (math.cos(q) - math.sin(q)) * 0.7, form='dome', line=0.42)
        L.stroke(f'M{x} {y}L{X} {Y}', material, 0.2, 0.45, 0.6)
    L.shape(oval(x, y, r * 0.26, r * 0.26), 'yellow', 0.85, line=0.25)


def spray(L, x, y, r=5.4, n=3, material='radish'):
    """flowers never come alone, and never in a ball: a large one, and smaller ones a little way off, some still closed"""
    a0 = R(L, 0, 6.28)
    for i in range(1, n):
        q = a0 + i * 2.2 + R(L, -0.4, 0.4)
        d = r * R(L, 1.7, 2.5)
        a, b = x + math.cos(q) * d, y + math.sin(q) * d * 0.75
        if i == n - 1 and n > 3:
            L.shape(oval(a, b, r * 0.34, r * 0.44), material, 0.5, form='dome', line=0.45)
        else:
            bloom(L, a, b, r * R(L, 0.66, 0.86), material, 0.58)
    bloom(L, x, y, r, material, 0.64)


def tail(L, x, y, length, size=8, lean=0, kind='grape', bright=0.0):
    """a young shoot that hangs down, its leaves getting smaller"""
    n = max(3, int(length / (size * 0.52)))
    P = [(x + lean * (t / n) ** 1.5 * length * 0.5 + math.sin(t * 0.9 + x) * 1.6, y + length * t / n) for t in range(n + 1)]
    L.stroke('M' + 'L'.join(f'{a:.1f} {b:.1f}' for a, b in P), 'walnut', 0.3, 1.1, 1)
    for i, (a, b) in enumerate(P[1:]):
        t = i / n
        w = 1 if i % 2 else -1
        leaf(L, a, b, size * (1.05 - 0.45 * t) * R(L, 0.9, 1.1), 180 - w * R(L, 38, 66), 'leaf_green' if (i % 3 and t < 0.75) else 'lettuce', 0.42 + 0.16 * t + bright + 0.06 * w, 0.46, kind)  # fmt: skip


def ivy(L, P, width=13, size=11, dense=1.0, tails=5, sprays=3, flower='radish', wall_shadow=True, drop=(12, 30)):
    """A climbing plant along the points P. Three layers: dark and cool behind, middle, and sunny leaves on the side of the light.
    Every leaf hangs the way leaves hang, from a woody stem that can be followed with the eye."""
    Q = []
    for (a, b), (c, d) in zip(P, P[1:]):
        n = max(2, int(math.hypot(c - a, d - b) / 3))
        Q += [(a + (c - a) * i / n, b + (d - b) * i / n) for i in range(n)]
    Q.append(P[-1])
    path_ = 'M' + 'L'.join(f'{a + math.sin(i * 0.55) * 1.7:.1f} {b + math.cos(i * 0.47) * 1.7:.1f}' for i, (a, b) in enumerate(Q))
    if wall_shadow:
        L.shade(shift(path_, -4, 5), 5, 0.42, width=width * 1.3)
    bent(L, path_, 'walnut', 2.2, 0.42)
    at = lambda: Q[int(L.r.integers(len(Q)))]
    long = len(Q) * 3
    spot = lambda k: L.r.normal(0, width * k, 2)
    for i in range(tails):
        a, b = Q[int((i + 0.5) * len(Q) / tails)]
        tail(L, a + R(L, -width, width) * 0.5, b + width * 0.3, R(L, *drop), size * 0.8, R(L, -0.4, 0.4))
    for m, count, k, v, up, big in (('leaf_dark', 0.36, 0.52, 0.3, 1.5, 1.1), ('leaf_green', 0.34, 0.46, 0.46, 0, 1.0), ('lettuce', 0.27, 0.42, 0.56, -3.4, 0.94)):  # fmt: skip
        Z = []
        for i in range(int(long * count * dense * width / 13)):
            a, b = at()
            dx, dy = spot(k)
            Z.append((b + dy + up, a + dx - up * 0.6, dx, dy))
        for y, x, dx, dy in sorted(Z):  # from the top down: each covers the root of the next, like tiles
            face = (dx * LIGHT[0] + dy * LIGHT[1]) / width
            turn = 180 - max(-75, min(75, dx * 4 + R(L, -34, 34)))
            leaf(L, x, y, size * big * R(L, 0.82, 1.12), turn, m, min(0.86, max(0.12, v + 0.2 * face + R(L, -0.06, 0.08))), 0.5, 'grape')  # fmt: skip
        if m == 'leaf_dark':
            for a, b in Q[::4]:
                L.shade(oval(a - 2, b + 3, width * 0.6, width * 0.5), 3, 0.2)
    for i in range(sprays):
        a, b = Q[int((i + 0.4 + R(L, 0, 0.3)) * len(Q) / sprays)]
        spray(L, a + R(L, -width, width) * 0.4, b + R(L, -0.2, 0.5) * width, size * R(L, 0.46, 0.56), 2 + i % 3, flower)


def shrub(L, x, y, w, h, flower=None, n=26, size=9, seed_dark=True):
    """a round cushion of leaves that stands on y"""
    for m, k, v, s_ in (('leaf_dark', 1.0, 0.28, 1.1), ('leaf_green', 0.9, 0.46, 1), ('lettuce', 0.72, 0.52, 0.86)):
        Z = []
        for i in range(n if m != 'lettuce' else int(n * 0.7)):
            q, d = R(L, math.pi, 2 * math.pi), math.sqrt(R(L, 0, 1))
            Z.append((y - 1 + math.sin(q) * h * d * k - (2 if m == 'lettuce' else 0), x + math.cos(q) * w / 2 * d * k + (1.6 if m == 'lettuce' else 0), math.cos(q) * d))  # fmt: skip
        for b, a, side in sorted(Z, reverse=True):
            up = (y - b) / h
            leaf(
                L,
                a,
                b + 3,
                size * s_ * R(L, 0.8, 1.15),
                side * 72 + R(L, -22, 22),
                m,
                min(0.85, v + 0.14 * side + 0.12 * up),
                0.42,
                'round',
            )
    if flower:
        n = max(3, int(w / 11))
        for i in range(n):
            q = math.pi * (1.1 + 0.8 * (i + 0.5) / n)
            bloom(
                L,
                x + math.cos(q) * w * 0.42 * R(L, 0.7, 1),
                y + math.sin(q) * h * R(L, 0.5, 0.98),
                size * R(L, 0.4, 0.54),
                flower,
                0.6,
            )


def pot(L, x, y, w, h, material='terracotta'):
    """a flower pot that stands on y"""
    L.shade(oval(x - w * 0.25, y, w * 0.7, 2.4), 1.6, 0.5)
    L.shape(f'M{x - w / 2} {y - h + 3}H{x + w / 2}L{x + w * 0.36} {y}H{x - w * 0.36}Z', material, 0.54, form='column', line=0.7)
    L.shade(rect(x - w / 2, y - h + 4, w, 2.4), 1, 0.45)
    plank(L, x - w / 2 - 1.6, y - h, w + 3.2, 5, material, 0.66, veins=False, line=0.6, form='column')


# ---------- walls ----------
def moss(L, x, y, w, k=1.0, material='leaf_green', clip=None):
    """green that creeps along a foot or a ledge"""
    for i in range(int(w / 5 * k)):
        a = x + R(L, 0, w)
        r = R(L, 1.4, 4)
        L.shape(oval(a, y + R(L, -0.8, 0.8), r, r * 0.45), material, R(L, 0.3, 0.7), line=0, a=0.8, clip=clip)


def bricks(L, d, x, y, w, h, material='terracotta', high=6.4, wide=13, v=0.5):
    """a brick bond, only inside the outline d; y is the foot"""
    k = L.mask(d)
    L.shape(d, 'canvas', 0.3, line=0, texture=0.08)
    j = 0
    while j * high < h:
        yy = y - (j + 1) * high
        a = x - (j % 2) * wide / 2
        while a < x + w:
            L.shape(rect(a + 0.5, yy + 0.5, wide - 1, high - 1), material, v + R(L, -0.14, 0.14), line=0.35, clip=k, texture=0.06)
            a += wide
        j += 1


def stones(L, x, y, w, rows=2, high=8.6):
    """the foot of a wall: rough stones, y is the ground"""
    for j in range(rows):
        yy, q = y - (j + 1) * high, x - (j % 2) * 9
        while q < x + w:
            t = R(L, 13, 24)
            a, b = max(x, q), min(x + w, q + t)
            if b - a > 3:
                m = 'stone' if L.r.random() < 0.62 else 'canvas'
                e = [R(L, -0.7, 0.7) for _ in range(4)]
                L.shape(f'M{a + 2} {yy + 0.4 + e[0]}L{b - 2} {yy + 0.4 + e[1]}Q{b - 0.3} {yy + 0.6} {b - 0.3} {yy + 2.4}V{yy + high - 2}Q{b - 0.4} {yy + high - 0.3} {b - 2} {yy + high - 0.3 + e[2] * 0.4}H{a + 2}Q{a + 0.3} {yy + high - 0.3} {a + 0.3} {yy + high - 2}V{yy + 2.4}Q{a + 0.3} {yy + 0.4} {a + 2} {yy + 0.4 + e[0]}Z', m, R(L, 0.38, 0.6), line=0.6, form='dome', texture=0.06)  # fmt: skip
            q += t
    L.shade(rect(x, y - 1.5, w, 2), 1.4, 0.5)
    moss(L, x, y - 0.6, w, 0.7)


def plaster(L, w, y0, y1, seed_patch=None, material='plaster'):
    """an old wall in the sun: warm patches, hairline cracks, streaks where rain ran down, and one place where bricks show"""
    L.shape(rect(0, y0, w, y1 - y0), material, 0.6, g=0.16, grain=12, reach=26, texture=0.03, mottle=0.07, line=0)
    k = L.mask(rect(0, y0, w, y1 - y0))
    for i in range(int(w / 26)):
        x, y, r = R(L, 0, w), R(L, y0, y1), R(L, 12, 30)
        if i % 2:
            L.glow(oval(x, y, r, r * 0.6), 9, 0.13, '#fff2c4', k)
        else:
            L.shade(oval(x, y, r, r * 0.55), 9, 0.15, '#d58f5e', clip=k)
    for i in range(int(w / 20)):  # rain
        x, n = R(L, 4, w - 4), R(L, 12, 40)
        L.shade(f'M{x} {y0}L{x + R(L, 2, 5)} {y0}L{x + 1.6} {y0 + n}Z', 1.6, 0.2, '#9a7a68', clip=k)
    for i in range(int(w / 40)):
        x, y = R(L, 10, w - 10), R(L, y0 + 24, y1 - 26)
        L.stroke(f'M{x} {y}L{x + 4} {y + 2}L{x + 5} {y + 7}L{x + 10} {y + 9}', material, 0.02, 0.55, 0.55)
        L.stroke(f'M{x + 0.6} {y + 0.8}L{x + 4.6} {y + 2.8}L{x + 5.6} {y + 7.6}', material, 1, 0.4, 0.6)
    if seed_patch:
        x, y, a, b = seed_patch
        d = f'M{x} {y + b * 0.4}Q{x + a * 0.1} {y} {x + a * 0.4} {y + b * 0.08}Q{x + a * 0.8} {y - b * 0.1} {x + a} {y + b * 0.35}Q{x + a * 0.94} {y + b * 0.8} {x + a * 0.6} {y + b}Q{x + a * 0.3} {y + b * 0.86} {x + a * 0.12} {y + b * 0.84}Z'
        bricks(L, d, x - 4, y + b, a + 8, b + 7, v=0.56, high=5.6, wide=12)
        L.shade(f'M{x} {y}H{x + a}V{y + 2}H{x}Z', 2, 0.4, clip=L.mask(d))
        L.shape(d, material, 0.9, line=0.45, a=0)
        L.stroke(d, material, 0.0, 0.7, 0.7, False)


def boards(L, w, y0, y1, material='sage', high=9.4, v=0.5):
    """weatherboards: each overlaps the one below"""
    y = y1 - high
    while y > y0 - high:
        q = -R(L, 0, 60)
        while q < w:
            t = R(L, 58, 110)
            a, b = max(0, q), min(w, q + t)
            if b - a > 2:
                plank(L, a, max(y0, y), b - a, y + high - max(y0, y), material, v + R(L, -0.07, 0.07), line=0.45, form='roll')
                for n in (a + 2, b - 2):
                    L.shape(oval(n, y + high - 2.6, 0.6, 0.6), 'iron', 0.3, line=0)
            q += t
        if y > y0:
            L.shade(rect(0, y - 0.6, w, 2.4), 1, 0.5)
        y -= high


# ---------- roofs ----------
def tiles(L, d, x, y, w, rows, high=9, wide=11, material='teal', odd=None, v=0.5, round_=0.55, lit=0.1):
    """courses of tiles inside the outline d, laid from the gutter up as a roofer does. y is the lower edge, odd: the material of a stray tile.
    With x a multiple of the tile, roofs of neighbouring rooms run on into each other. 'scales/teal' and the like: another cover, from masonry.py"""
    if d and ('/' in material or material in ('thatch', 'turf')):
        from masonry import cover

        return cover(L, d, x, y, w, rows * high, *(material.split('/') if '/' in material else ('', material)), odd)
    k = L.mask(d) if d else None
    n = int(math.ceil(w / wide)) + 1
    for j in range(rows):
        yy = y - (j + 1) * high
        off = (j % 2) * wide / 2
        for i in range(-1, n):
            a, b = x + i * wide + off, x + (i + 1) * wide + off
            if not d:
                a, b = max(x, a), min(x + w, b)
            if b - a < 1.5:
                continue
            m = odd if odd and L.r.random() < 0.1 else material
            e = R(L, -0.5, 0.5)
            t = v + R(L, -0.1, 0.1) + lit * (i / n - 0.4) + 0.035 * j
            L.shape(f'M{a + 0.2} {yy - 3}H{b - 0.2}V{yy + high * (1 - round_) + e}Q{b - 0.4} {yy + high + 1.6 + e} {(a + b) / 2} {yy + high + 1.8 + e}Q{a + 0.4} {yy + high + 1.6 + e} {a + 0.2} {yy + high * (1 - round_) + e}Z', m, t, g=0.3, grain=90, reach=8, texture=0.05, line=0.5, clip=k)  # fmt: skip
        L.shade(rect(x - 4, yy - 2.2, w + 8, 4.6), 1.5, 0.34, clip=k)


def skirt(L, w, y=0):
    """the edge of a floor, 36 high: deck boards on top, two courses and a half of teal shingles, a copper gutter, and its shadow on the wall"""
    L.shade(rect(-4, y + 34, w + 8, 9), 3, 0.62)
    L.shade(rect(-4, y + 40, w + 8, 12), 7, 0.4)
    L.shape(rect(0, y + 4, w, 28), 'teal', 0.2, line=0)
    tiles(L, None, 0, y + 31, w, 3, 9, 11, odd='green')
    L.glow(rect(0, y + 8, w, 9), 5, 0.1, '#dff5d0')
    plank(L, 0, y + 30.6, w, 5, 'copper', 0.5, veins=False, form='roll', line=0.7)
    L.stroke(f'M0 {y + 31.8}H{w}', 'copper', 0.98, 0.6, 0.55, False)
    for a in range(27, int(w), 55):
        plank(L, a - 1.4, y + 30, 2.8, 6.4, 'copper', 0.62, veins=False, line=0.45)
    q = 0
    while q < w:
        plank(L, q, y - 0.4, min(55, w - q), 6, 'oak_light', 0.6 + 0.05 * ((q // 55) % 2), line=0.65)
        q += 55
    L.shade(rect(0, y + 5.4, w, 2.6), 1.2, 0.5)


def ridge(L, a, b, y, material='red_cloth', wide=10):
    """round tiles along the top"""
    for i in range(int((b - a) / wide)):
        x = a + i * wide
        L.shape(f'M{x} {y + 4}V{y}Q{x + wide / 2} {y - 5} {x + wide + 1} {y}V{y + 4}Z', material, 0.55 + R(L, -0.06, 0.06), form='dome', line=0.6)  # fmt: skip


def chimney(L, x, y, w=30, h=58, cap=True):
    """y is where it leaves the roof"""
    t = y - h
    bricks(L, rect(x, t, w, h), x, y, w, h, high=6.2, wide=11.5, v=0.52)
    L.shade(rect(x, t, w * 0.3, h), 4, 0.42)
    L.glow(rect(x + w * 0.72, t, w * 0.28, h), 3, 0.18)
    L.stroke(rect(x, t, w, h), 'walnut', 0.02, 0.9, 0.9, False)
    plank(L, x - 3, t - 1, w + 6, 6.5, 'canvas', 0.52, veins=False, line=0.8)
    L.shade(rect(x, t + 5.5, w, 4), 1.6, 0.5)
    if cap:
        for q in (x + 5, x + w - 8):
            plank(L, q, t - 10, 3, 10, 'iron', 0.4, veins=False)
        L.shade(rect(x + 6, t - 9, w - 12, 8), 1, 0.6)
        L.shape(f'M{x - 3} {t - 9}L{x + 1} {t - 19}H{x + w - 1}L{x + w + 3} {t - 9}Z', 'steel', 0.5, form='column', line=0.8)
        L.stroke(f'M{x - 1} {t - 11.4}H{x + w + 1}', 'steel', 0.95, 0.7, 0.7, False)


# ---------- openings ----------
def glazing(L, d, x, y, w, h):
    """the hole of a window with what lies on its glass: depth, dust, and the sky. The game puts the real room behind it"""
    L.cut(d)
    k = L.mask(d)
    L.veil(d, '#2b3350', 0.16)
    L.veil(f'M{x} {y}H{x + w}V{y + h}H{x + w - 5}V{y + 6}H{x}Z', '#22182a', 0.62, 4, k)
    L.veil(rect(x, y, w, 10), '#22182a', 0.4, 5, k)
    for q, t, a in ((0.05, 12, 0.2), (0.2, 4, 0.24), (0.58, 9, 0.18), (0.7, 3, 0.22)):
        s = h * 0.5
        L.veil(f'M{x + w * q + s} {y}H{x + w * q + s + t}L{x + w * q + t} {y + h}H{x + w * q}Z', '#d6f0f2', a, 0.8, k)


def bars(L, x, y, w, h, across, down, m='walnut', t=2.4):
    for i in range(1, across):
        q = x + w * i / across
        plank(L, q - t / 2, y, t, h, m, 0.52, veins=False, line=0.5)
    for i in range(1, down):
        q = y + h * i / down
        plank(L, x, q - t / 2, w, t, m, 0.62, veins=False, line=0.5)


def window(L, x, y, w, h, across=4, down=3, frame='oak', shutters=None, sill=True, hood=True):
    """x, y, w, h: the glass. A deep frame, bars, a ledge on brackets"""
    f = 6
    side = 17 if shutters else 0
    L.shade(rect(x - f - 5 - side, y - f + 5, w + 2 * f + side * 2, h + 2 * f + 2), 4, 0.42)
    if shutters:
        for a, lit in ((x - f - side, 0.44), (x + w + f, 0.56)):
            panel(L, a, y - 3, side, h + 6, shutters, lit, 2.6)
            for i in range(int((h - 4) / 4.6)):
                yy = y + 2.4 + i * 4.6
                if abs(yy - y - h / 2) < 3:
                    continue
                L.shade(rect(a + 3, yy + 1.6, side - 6, 1.4), 0.6, 0.65)
                L.stroke(f'M{a + 3.2} {yy + 0.8}H{a + side - 3.2}', shutters, 0.95, 0.9, 0.7, False)
            for yy in (y + 5, y + h - 7):
                L.shape(rect(a + (side - 5 if a < x else 0), yy, 5, 2.2), 'iron', 0.4, line=0.35)
    plank(L, x - f, y - f, f + 1, h + 2 * f, frame, 0.44, line=0.7)
    plank(L, x + w - 1, y - f, f + 1, h + 2 * f, frame, 0.58, line=0.7)
    plank(L, x - f, y - f, w + 2 * f, f + 1, frame, 0.62, line=0.7)
    plank(L, x - f, y + h - 1, w + 2 * f, f, frame, 0.5, line=0.7)
    glazing(L, rect(x, y, w, h), x, y, w, h)
    bars(L, x, y, w, h, across, down, frame)
    L.stroke(rect(x, y, w, h), 'walnut', 0.0, 0.9, 0.9, False)
    if hood:
        L.shade(rect(x - f - 3, y - f + 2, w + 2 * f + 4, 4), 1.8, 0.5)
        plank(L, x - f - 4, y - f - 4, w + 2 * f + 8, 5.4, frame, 0.66, line=0.7)
    if sill:
        b = y + h + f - 1.6
        L.shade(rect(x - f - 8, b + 6, w + 2 * f + 8, 6), 3.4, 0.5)
        for a in (x + 6, x + w - 12):
            L.shape(
                f'M{a} {b + 5}H{a + 7}V{b + 9}Q{a + 6} {b + 14} {a + 1} {b + 14.6}Q{a - 0.6} {b + 10} {a} {b + 5}Z',
                frame,
                0.46,
                form='dome',
                line=0.7,
            )
        plank(L, x - f - 5, b, w + 2 * f + 10, 6, 'oak_light', 0.62, line=0.75)


def lattice(L, x, y, w, h, m='iron', a=8, b=11):
    """small diamonds of glass in lead"""
    k = L.mask(rect(x, y, w, h))
    for s in (-1, 1):
        for i in range(-int(h / b) - 2, int(w / a) + int(h / b) + 3):
            q = x + i * a
            z = L.mask(f'M{q - 0.55} {y}L{q + s * h * a / b - 0.55} {y + h}H{q + s * h * a / b + 0.55}L{q + 0.55} {y}Z') * k
            L.shape(rect(x, y, w, h), m, 0.45, line=0, clip=z, texture=0)


def round_window(L, x, y, r, frame='teal', room=False):
    """room: nothing stands behind it in the game, so a dim attic is painted in"""
    L.shade(oval(x - 3, y + 4, r + 2, r + 2), 3, 0.45)
    L.shape(oval(x, y, r + 4, r + 4), frame, 0.52, form='dome', line=0.8)
    L.shape(oval(x, y, r + 1, r + 1), frame, 0.32, line=0.4)
    if room:
        pane(L, oval(x, y, r, r), 1, 1, x - r, y - r, 2 * r, 2 * r)
    else:
        glazing(L, oval(x, y, r, r), x - r, y - r, 2 * r, 2 * r)
    plank(L, x - 1.3, y - r, 2.6, 2 * r, frame, 0.5, veins=False, line=0.45)
    plank(L, x - r, y - 1.3, 2 * r, 2.6, frame, 0.6, veins=False, line=0.45)
    L.stroke(oval(x, y, r, r), 'ink', 0.2, 0.8, 0.9, False)


def pane(L, d, across, down, x, y, w, h, frame='walnut', curtain=False):
    """the little window in a door. Its glass is painted: a warm room, a lace curtain"""
    k = L.mask(d)
    L.shape(d, 'lampshade', 0.36, g=-0.24, line=0.6)
    L.shade(d, 2, 0.32, '#7e6a7e')
    if curtain:
        for i in range(7):
            a = x + w * i / 7
            L.shape(f'M{a} {y}H{a + w / 7}Q{a + w / 7 - 0.6} {y + h * 0.6} {a + w / 7} {y + h}H{a}Q{a + 0.8} {y + h * 0.5} {a} {y}Z', 'linen', 0.6 + 0.08 * (i % 2), form='column', line=0, clip=k)  # fmt: skip
    L.shade(f'M{x} {y}H{x + w}V{y + h}H{x + w - 3}V{y + 4}H{x}Z', 1.8, 0.55, clip=k)
    L.glow(f'M{x + w * 0.4} {y}H{x + w * 0.62}L{x + w * 0.24} {y + h}H{x}Z', 1, 0.2, '#dff2f2', k)
    for i in range(1, across):
        L.shape(rect(x + w * i / across - 0.9, y, 1.8, h), frame, 0.5, line=0.35, clip=k)
    for i in range(1, down):
        L.shape(rect(x, y + h * i / down - 0.9, w, 1.8), frame, 0.6, line=0.35, clip=k)


def entrance(L, a, b, high, knob_at, material='oak', kind='arch', ground=158, step=0):
    """a door exactly where the game opens it: from a to b, high, with its knob at knob_at (across, up)"""
    w, t, foot = b - a, ground - high, ground - step
    L.shade(rect(a - 12, t - 4, w + 14, foot - t + 4), 3.6, 0.45)
    plank(L, a - 6, t - 5, 6.4, foot - t + 5, 'walnut', 0.42, line=0.75)
    plank(L, b - 0.4, t - 5, 6.4, foot - t + 5, 'walnut', 0.6, line=0.75)
    plank(L, a - 9, t - 10, w + 18, 6.6, 'walnut', 0.64, line=0.8)
    n = 5 if kind != 'panel' else 1
    if kind == 'fan':  # above the door a window like an open fan
        r, cy = w / 2 + 3, t - 8
        o = lambda e: f'M{a - 3 - e} {cy + 1}C{a - 3 - e} {cy - r * 1.3 - e * 1.3} {b + 3 + e} {cy - r * 1.3 - e * 1.3} {b + 3 + e} {cy + 1}Z'
        L.shade(o(7), 3, 0.4)
        L.shape(o(6), 'walnut', 0.6, line=0.75)
        pane(L, o(0), 1, 1, a, cy - r, w, r)
        m_ = L.mask(o(0))
        for q in range(1, 6):
            e = math.pi * q / 6
            L.stroke(f'M{(a + b) / 2} {cy}L{(a + b) / 2 - math.cos(e) * r * 1.2} {cy - math.sin(e) * r}', 'walnut', 0.55, 1.5, 1, False)
        L.shape(f'M{(a + b) / 2 - 9} {cy + 1}Q{(a + b) / 2} {cy - 13} {(a + b) / 2 + 9} {cy + 1}Z', 'walnut', 0.62, line=0.5, clip=m_)
    if kind == 'panel':
        plank(L, a, t, w, foot - t, material, 0.5)
    for i in range(n if kind != 'panel' else 0):
        plank(L, a + i * w / n, t, w / n, foot - t, material, 0.48 + 0.05 * (i % 2) + 0.03 * i, line=0.55)
    cx = (a + b) / 2
    if kind == 'arch':
        r, cy = w * 0.32, t + 28
        o = lambda r, f: f'M{cx - r} {cy + f}V{cy}C{cx - r} {cy - r * 1.36} {cx + r} {cy - r * 1.36} {cx + r} {cy}V{cy + f}Z'
        L.shape(o(r + 3.4, 17), 'walnut', 0.62, line=0.6)
        pane(L, o(r, 13), 3, 2, cx - r, cy - r, 2 * r, r + 13)
        for q in (0, 1):
            panel(L, a + 5 + q * (w / 2 - 4), foot - 50, w / 2 - 7, 40, material, 0.54, 2.6)
    if kind == 'fan':  # six fields
        for i in range(3):
            for q in (0, 1):
                panel(L, a + 4.6 + q * (w / 2 - 3.2), t + 6 + i * (foot - t - 9) / 3, w / 2 - 6, (foot - t - 9) / 3 - 4, material, 0.54, 2.6)
    if kind == 'dutch':  # two halves: the upper one can stay open to talk
        m = t + (foot - t) * 0.5
        pane(L, rect(a + 7, t + 8, w - 14, m - t - 17), 3, 2, a + 7, t + 8, w - 14, m - t - 17, material, True)
        L.stroke(rect(a + 7, t + 8, w - 14, m - t - 17), 'walnut', 0.1, 0.9, 0.9, False)
        L.shade(rect(a, m, w, 3), 1, 0.6)
        plank(L, a - 1, m - 4, w + 2, 4.4, material, 0.72, line=0.6)
        L.shape(f'M{a + 5} {foot - 9}L{b - 9} {m + 6}H{b - 4}V{m + 9}L{a + 9} {foot - 5}H{a + 5}Z', material, 0.7, line=0.6)
        for yy in (m + 6, foot - 8):
            plank(L, a + 2, yy, w - 4, 4.4, material, 0.66, line=0.55)
    if kind == 'glazed':  # small panes from top to bottom, for a shop
        pane(L, rect(a + 6, t + 7, w - 12, foot - t - 34), 3, 5, a + 6, t + 7, w - 12, foot - t - 34, material, False)
        L.stroke(rect(a + 6, t + 7, w - 12, foot - t - 34), 'walnut', 0.1, 0.9, 0.9, False)
        panel(L, a + 5, foot - 23, w - 10, 18, material, 0.56, 2.6)
    if kind == 'round':
        r, cy = w * 0.29, t + 30
        L.shade(oval(cx - 2, cy + 2.6, r + 4, r + 4), 2, 0.5)
        L.shape(oval(cx, cy, r + 4, r + 4), 'oak', 0.6, form='dome', line=0.75)
        pane(L, oval(cx, cy, r, r), 2, 2, cx - r, cy - r, 2 * r, 2 * r, 'oak')
        for yy in (t + 11, foot - 16):  # long iron hinges on the side without a knob
            s, o = (-1, b) if knob_at[0] < cx else (1, a)
            L.shade(f'M{o} {yy}H{o + s * w * 0.62}V{yy + 3}H{o}Z', 1, 0.4)
            L.shape(
                f'M{o} {yy - 1.7}H{o + s * w * 0.5}L{o + s * w * 0.64} {yy}L{o + s * w * 0.5} {yy + 1.7}H{o}Z',
                'iron',
                0.45,
                line=0.5,
            )
            for q in (0.1, 0.32):
                L.shape(oval(o + s * w * q, yy, 0.8, 0.8), 'iron', 0.95, line=0.2)
    if kind == 'panel':
        pane(L, rect(a + 6, t + 9, w - 12, 42), 2, 2, a + 6, t + 9, w - 12, 42, 'oak', True)
        L.stroke(rect(a + 6, t + 9, w - 12, 42), 'walnut', 0.1, 0.8, 0.9, False)
        for q in (0, 1):
            panel(L, a + 5 + q * (w / 2 - 3.5), foot - 52, w / 2 - 6.6, 43, material, 0.55, 2.8)
    L.shade(rect(a, t - 1, w, 5), 2.2, 0.62)
    L.shade(rect(b - 3, t, 3, foot - t), 1.6, 0.45)
    L.shade(rect(a, foot - 7, w, 7), 3, 0.3)
    k, y = knob_at[0], ground - knob_at[1]
    L.shape(oval(k, y, 2.7, 4.8), 'brass', 0.42, line=0.5)
    knob(L, k, y - 0.6, 2.3)
    if step:
        L.shade(rect(a - 12, ground - step, w + 20, step), 2, 0.4)
    plank(L, a - 8, foot - 2.4, w + 16, max(3.6, step + 2.2), 'canvas', 0.62, veins=False, line=0.7)


def lantern(L, x, y, arm=1):
    """a wall lantern by day: iron and clear glass, not lit. (x, y): the middle of its glass. At night the game lights it"""
    L.shade(f'M{x - 8} {y - 4}H{x + 2}V{y + 14}H{x - 6}Z', 2.6, 0.45)
    L.shape(rect(x - 2.6, y - 25, 5.2, 11), 'iron', 0.42, line=0.6)
    bent(
        L,
        f'M{x} {y - 22}Q{x + arm * 5.4} {y - 24} {x + arm * 5} {y - 18.6}Q{x + arm * 4} {y - 15.6} {x} {y - 14}',
        'iron',
        1.5,
        0.5,
    )
    L.shape(f'M{x - 7.4} {y - 7}Q{x - 5} {y - 9} {x - 2.6} {y - 13.4}H{x + 2.6}Q{x + 5} {y - 9} {x + 7.4} {y - 7}Z', 'iron', 0.5, form='column', line=0.6)  # fmt: skip
    L.shape(f'M{x - 5.4} {y - 7}H{x + 5.4}L{x + 4} {y + 8.6}H{x - 4}Z', 'lampshade', 0.52, form='dome', line=0.6)
    L.glow(f'M{x + 0.6} {y - 6}H{x + 3.4}L{x + 2.4} {y + 7}H{x + 0.8}Z', 0.8, 0.5, '#fffbe6')
    L.shape(f'M{x - 1} {y + 8}V{y + 3}Q{x} {y + 0.6} {x + 1} {y + 3}V{y + 8}Z', 'linen', 0.7, line=0.25)
    for q in (-5, -1.7, 1.7, 5):
        L.stroke(f'M{x + q} {y - 7}L{x + q * 0.76} {y + 8.6}', 'ink', 0.3, 0.8, 1, False)
    L.shape(
        f'M{x - 5.4} {y + 8}H{x + 5.4}L{x + 2.4} {y + 12}Q{x} {y + 14.6} {x - 2.4} {y + 12}Z',
        'iron',
        0.42,
        form='column',
        line=0.55,
    )


def flower_box(L, x, y, w, flower='radish', tails=3):
    """a wooden trough full of flowers; y is its rim"""
    L.shade(rect(x - 6, y + 10, w, 8), 4, 0.5)
    shrub(L, x + w / 2, y + 3, w * 1.02, 15, flower, int(w * 0.5), 8)
    plank(L, x, y, w, 11, 'walnut', 0.58, line=0.75)
    L.stroke(f'M{x + 2} {y + 1.8}H{x + w - 2}', 'walnut', 0.98, 0.8, 0.6, False)
    for q in (x + 3, x + w - 6):
        L.shape(rect(q, y - 0.5, 3, 12), 'iron', 0.42, line=0.4)
    for i in range(tails):
        tail(L, x + w * (i + 0.5) / tails + R(L, -5, 5), y + 1, R(L, 11, 21), 6.6, R(L, -0.5, 0.5))


def sign(L, x, y, what):
    """a board on an iron arm that says without words what is inside; (x, y): where the arm meets the wall"""
    bent(L, f'M{x} {y}H{x + 24}', 'iron', 1.8, 0.4)
    bent(L, f'M{x} {y + 9}Q{x + 7} {y + 8} {x + 10} {y}', 'iron', 1.1, 0.4)
    L.shade(rect(x, y + 6, 21, 17), 3, 0.4)
    for q in (x + 6, x + 20):
        L.stroke(f'M{q} {y}V{y + 4}', 'ink', 0.4, 0.9, 1, False)
    plank(L, x + 2, y + 4, 22, 16, 'oak', 0.56, line=0.8)
    L.stroke(rect(x + 4, y + 6, 18, 12), 'oak', 0.98, 0.6, 0.6, False)
    a, b = x + 13, y + 12
    if what == 'book':
        for s_ in (-1, 1):
            L.shape(
                f'M{a} {b - 3}Q{a + s_ * 4} {b - 6} {a + s_ * 7} {b - 3.6}V{b + 3}Q{a + s_ * 4} {b + 0.8} {a} {b + 3.6}Z',
                'paper',
                0.72,
                line=0.5,
            )
            for i in range(2):
                L.stroke(f'M{a + s_ * 1.6} {b - 1.8 + i * 2}L{a + s_ * 5.4} {b - 2.4 + i * 2}', 'ink', 0.5, 0.45, 0.8, False)
    if what == 'pan':
        L.shape(oval(a - 1.6, b, 4.6, 4.2), 'copper', 0.5, form='dome', line=0.5)
        L.shape(oval(a - 1.6, b, 3, 2.7), 'copper', 0.24, line=0.3)
        plank(L, a + 2.6, b - 1, 6, 2, 'iron', 0.5, veins=False, line=0.4)
    if what == 'saw':
        L.shape(f'M{a - 7} {b + 1}L{a + 3} {b - 3}V{b + 3}L{a - 7} {b + 2.4}Z', 'steel', 0.7, line=0.5)
        L.shape(oval(a + 5, b, 3, 3.6), 'red_cloth', 0.55, form='dome', line=0.5)
        L.shape(oval(a + 5, b, 1.1, 1.6), 'oak', 0.3, line=0.3)


# ---------- on and around the house ----------
def corner(L, w, material='oak'):
    """the posts at both ends of a wall"""
    L.shade(rect(5, 36, 5, 122), 2.4, 0.3)
    plank(L, 0, 35, 6.5, 123, material, 0.42, line=0.7)
    plank(L, w - 6.5, 35, 6.5, 123, material, 0.6, line=0.7)


def log_pile(L, x, y, n, rows):
    """firewood, stacked; y is the ground"""
    L.shade(rect(x - 6, y - rows * 8, n * 9.4, rows * 8 + 2), 3, 0.45)
    for j in range(rows):
        for i in range(n - j % 2):
            a, b, r = x + 5 + i * 9.4 + (j % 2) * 4.7, y - 5 - j * 8, R(L, 4.2, 5.2)
            L.shape(oval(a, b, r, r), 'walnut', 0.42, form='dome', line=0.7)
            L.shape(oval(a + 0.2, b - 0.2, r * 0.76, r * 0.76), 'oak_light', 0.62 + R(L, -0.08, 0.08), line=0.25)
            for k in (0.5, 0.26):
                L.stroke(oval(a, b, r * k, r * k), 'oak', 0.4, 0.45, 0.7, False)
            L.stroke(f'M{a} {b}L{a + r * 0.6} {b - r * 0.3}', 'walnut', 0.3, 0.4, 0.8)


def crate(L, x, y, w, h):
    L.shade(rect(x - 5, y - h + 4, w, h - 2), 3, 0.45)
    for i in range(3):
        plank(L, x, y - h + i * h / 3, w, h / 3, 'oak_light', 0.5 + 0.04 * i, line=0.6)
    for q in (x, x + w - 4):
        plank(L, q, y - h, 4, h, 'oak', 0.5, veins=False, line=0.6)
    L.shape(f'M{x + 4} {y - 3}L{x + w - 7} {y - h + 1}H{x + w - 4}V{y - h + 4}L{x + 7} {y - 1}H{x + 4}Z', 'oak', 0.6, line=0.5)


def barrel(L, x, y, w, h):
    L.shade(rect(x - 5, y - h + 5, w, h - 4), 3, 0.45)
    L.shape(f'M{x + 2} {y - h}H{x + w - 2}Q{x + w + 2.4} {y - h / 2} {x + w - 2} {y}H{x + 2}Q{x - 2.4} {y - h / 2} {x + 2} {y - h}Z', 'oak', 0.52, form='column', line=0.8)  # fmt: skip
    for q in (0.25, 0.5, 0.75):
        L.stroke(f'M{x + w * q} {y - h + 1}V{y - 1}', 'walnut', 0.2, 0.5, 0.7, False)
    for q in (0.14, 0.42, 0.78):
        L.shape(rect(x - 0.4 - (1 if q == 0.42 else 0), y - h + h * q, w + 0.8 + (2 if q == 0.42 else 0), 2.6), 'iron', 0.5, form='column', line=0.4)  # fmt: skip
    L.shape(oval(x + w / 2, y - h, w / 2 - 1.6, 2.4), 'sea', 0.5, line=0.7)
    L.stroke(f'M{x + w * 0.4} {y - h - 0.4}H{x + w * 0.72}', 'sea', 1, 0.6, 0.9)


def french(L, x, y, w, h, across=2, down=4, m='oak'):
    """a tall glazed door or window, down to the floor"""
    plank(L, x, y, 4, h, m, 0.44, line=0.6)
    plank(L, x + w - 4, y, 4, h, m, 0.58, line=0.6)
    plank(L, x, y, w, 4, m, 0.62, line=0.6)
    panel(L, x + 3, y + h - 27, w - 6, 27, m, 0.52, 3)
    glazing(L, rect(x + 4, y + 4, w - 8, h - 32), x + 4, y + 4, w - 8, h - 32)
    bars(L, x + 4, y + 4, w - 8, h - 32, across, down, m, 1.9)
    L.stroke(rect(x + 4, y + 4, w - 8, h - 32), 'walnut', 0.0, 0.8, 0.9, False)


def slope(L, w, top, inset, material, odd, hip='red_cloth', rows=11, out=13):
    """a roof that leans back: tiles, hips, ridge, gutter. The eave lies at y = 31"""
    d = f'M{-out} 31L{inset} {top}H{w - inset}L{w + out} 31Z'
    L.shade(rect(-out, 33, w + 2 * out - 6, 8), 3.4, 0.5)
    L.shape(d, material.split('/')[-1], 0.24, line=1)
    soft = material in ('thatch', 'turf')
    high = (31 - top) / rows
    tiles(L, d, -out - 11, 31, w + 2 * out + 22, rows + 1, high, 11, material, odd)
    k = L.mask(d)
    L.glow(f'M{w * 0.45} {top}H{w - inset}L{w + out} 31H{w * 0.7}Z', 16, 0.16, '#ffe9b0', k)
    L.shade(f'M{-out} 31L{inset} {top}H{inset + 30}L{12} 31Z', 12, 0.34, clip=k)
    for i in range(0 if soft else int(w / 34)):
        x, y = R(L, 0, w), R(L, top + 34, 28)
        for _ in range(3):
            moss(L, x + R(L, -7, 7), y + R(L, -3, 3), 6, 1, 'leaf_green', k)  # only on the roof
    if soft:
        return thick(L, w, top, inset, material, out)
    for a, b, v in ((-out, inset, 0.4), (w + out, w - inset, 0.62)):
        n = 9
        for i in range(n):
            t, u = i / n, (i + 1) / n
            x0, y0, x1, y1 = a + (b - a) * t, 31 + (top - 31) * t, a + (b - a) * u, 31 + (top - 31) * u
            s_ = 1 if a < b else -1
            L.shape(f'M{x0 - s_ * 3} {y0 - 1}Q{(x0 + x1) / 2 - s_ * 6} {(y0 + y1) / 2 - 3} {x1 - s_ * 2} {y1 - 1}L{x1 + s_ * 4} {y1 + 1}Q{(x0 + x1) / 2 + s_ * 4} {(y0 + y1) / 2 + 3} {x0 + s_ * 4.4} {y0 + 1}Z', hip, v + R(L, -0.05, 0.05), form='dome', line=0.7)  # fmt: skip
    ridge(L, inset - 3, w - inset + 4, top, hip)
    plank(L, -out - 2, 30, w + 2 * out + 4, 6, 'copper', 0.52, veins=False, form='roll', line=0.85)
    L.stroke(f'M{-out} 31.4H{w + out}', 'copper', 0.98, 0.7, 0.6, False)


def thick(L, w, top, inset, material, out):
    """the edges of a roof of straw or grass: a soft rim below, a stitched ridge above"""
    L.shade(rect(-out, 36, w + 2 * out - 6, 8), 3, 0.5)
    edge = f'M{-out - 3} 27Q{w / 2} 22 {w + out + 3} 27Q{w + out + 6} 33 {w + out} 37Q{w / 2} 32 {-out} 37Q{-out - 6} 33 {-out - 3} 27Z'
    L.shape(edge, material, 0.5, grain=88, reach=8, texture=0.12, form='roll', line=0.8)
    for x in np.arange(-out, w + out, 2.6):
        L.stroke(f'M{x} {28 + R(L, -1, 1)}L{x + R(L, -1, 1)} {35 + R(L, -1, 1)}', material, 0.1 if R(L, 0, 1) < 0.6 else 0.95, 0.6, 0.55)
    a, b = inset - 5, w - inset + 5
    L.shade(rect(a, top + 9, b - a, 5), 2, 0.4)
    L.shape(f'M{a} {top + 10}Q{a - 3} {top - 5} {a + 8} {top - 6}H{b - 8}Q{b + 3} {top - 5} {b} {top + 10}' + ''.join(f'Q{b - (i + 0.5) * (b - a) / 7} {top + 15} {b - (i + 1) * (b - a) / 7} {top + 9.6}' for i in range(7)) + 'Z', material, 0.64, form='roll', grain=0, reach=20, texture=0.09, line=0.8)
    n = int((b - a) / 9)
    for i in range(n):  # the stitches
        x = a + (i + 0.5) * (b - a) / n
        L.stroke(f'M{x - 4} {top + 7}L{x} {top + 1}L{x + 4} {top + 7}', 'walnut', 0.35, 0.9, 0.85, False)


def dormer(L, x, y, w, h, material='teal'):
    """a small house on the roof with a lit window; y is its foot"""
    material = material.split('/')[-1]
    L.shade(f'M{x - 14} {y + 4}L{x - 4} {y - h}H{x + w}V{y + 4}Z', 5, 0.55)
    L.shape(rect(x, y - h, w, h), 'plaster', 0.6, line=0.8)
    c = x + w / 2
    L.shape(f'M{x} {y - h + 1}L{c} {y - h - w * 0.5}L{x + w} {y - h + 1}Z', 'plaster', 0.64, line=0.5)
    r = w * 0.27
    d = f'M{c - r} {y - 5}V{y - h + 6}Q{c - r} {y - h - 3} {c} {y - h - 3}Q{c + r} {y - h - 3} {c + r} {y - h + 6}V{y - 5}Z'
    L.shape(shift(d, 0, 0), 'oak', 0.5, line=2.4)
    pane(L, d, 2, 2, c - r, y - h - 3, 2 * r, h - 2, 'oak')
    L.shade(
        f'M{x - 2} {y - h + 5}L{c} {y - h - w * 0.5 + 5}L{x + w + 2} {y - h + 5}V{y - h}L{c} {y - h - w * 0.5 - 4}L{x - 2} {y - h}Z',
        2,
        0.4,
    )
    for s_, v in ((-1, 0.42), (1, 0.64)):
        e = c + s_ * (w / 2 + 6)
        L.shape(
            f'M{c} {y - h - w * 0.5 - 6}L{e} {y - h + 1}L{e - s_ * 1} {y - h + 6}L{c} {y - h - w * 0.5 + 1}Z',
            material,
            v,
            line=0.85,
        )
        for i in range(1, 5):
            t = i / 5
            a, b = c + (e - c) * t, y - h - w * 0.5 - 6 + (w * 0.5 + 7) * t
            L.stroke(f'M{a} {b}L{a - s_ * 0.6} {b + 6}', material, 0.05, 0.7, 0.8, False)
    L.shape(oval(c, y - h - w * 0.5 - 6, 3, 2.8), 'brass', 0.56, form='dome', line=0.6)
    plank(L, x - 3, y - 4, w + 6, 4.4, 'oak_light', 0.62, veins=False, line=0.7)


def lantern_hanging(L, x, y):
    L.shape(
        f'M{x - 8} {y - 7}Q{x - 6} {y - 13} {x} {y - 14}Q{x + 6} {y - 13} {x + 8} {y - 7}Z', 'iron', 0.52, form='dome', line=0.7
    )
    L.shape(f'M{x - 6} {y - 7}H{x + 6}Q{x + 8.4} {y + 2} {x + 4.4} {y + 9}H{x - 4.4}Q{x - 8.4} {y + 2} {x - 6} {y - 7}Z', 'lampshade', 0.54, form='dome', line=0.7)  # fmt: skip
    L.glow(oval(x + 2.4, y - 1.6, 1.6, 4), 0.8, 0.6, '#fffbe6')
    for q in (-3, 3):
        L.stroke(f'M{x + q} {y - 7}Q{x + q * 1.4} {y + 2} {x + q * 0.8} {y + 9}', 'ink', 0.3, 0.8, 1, False)
    L.shape(rect(x - 5, y + 8.4, 10, 3.6), 'iron', 0.46, line=0.6)


def railing(L, x0, x1, top, foot, step=27):
    for y, h in ((top, 5.4), (top + (foot - top) * 0.5, 4)):
        L.shade(rect(x0, y + h, x1 - x0, 2.6), 1.4, 0.4)
        plank(L, x0, y, x1 - x0, h, 'oak', 0.6, form='roll', line=0.75)
    n = max(1, round((x1 - x0 - 6) / step))
    for i in range(n + 1):
        x = x0 + 1 + (x1 - x0 - 7) * i / n
        plank(L, x, top - 2, 5, foot - top + 2, 'oak', 0.52 + 0.1 * i / n, line=0.75)
        L.shape(oval(x + 2.5, top - 2.4, 3.4, 2.3), 'oak_light', 0.7, form='dome', line=0.6)


def porthole(L, x, y, r=11):
    L.shade(oval(x - 3.4, y + 4, r + 1.4, r + 1.4), 2.6, 0.5)
    L.shape(oval(x, y, r, r), 'brass', 0.5, form='dome', line=0.9)
    d = oval(x, y, r - 3.4, r - 3.4)
    k = L.mask(d)
    L.shape(d, 'sea', 0.24, g=-0.2, line=0.8)
    L.glow(f'M{x - 7} {y + 3}L{x + 2} {y - 9}H{x + 6}L{x - 5} {y + 7}Z', 0.8, 0.5, '#d8f6f4', k)
    L.shade(f'M{x - r} {y - r}H{x + r}V{y - r + 7}H{x - r}Z', 2, 0.65, clip=k)
    for i in range(8):
        q = math.radians(i * 45 + 22)
        L.shape(oval(x + math.cos(q) * (r - 1.7), y + math.sin(q) * (r - 1.7), 0.8, 0.8), 'brass', 0.95, line=0.25)


def life_ring(L, x, y, r=27):
    L.shade(oval(x - 6, y + 6, r * 0.8, r * 0.8), 3, 0.5, width=r * 0.42)
    L.stroke(f'M{x} {y - r - 6}L{x - 13} {y - r + 6}M{x} {y - r - 6}L{x + 13} {y - r + 6}', 'rope', 0.5, 2, 1, False)
    for i in range(4):
        for m, a0, a1 in (('red_cloth', 14, 76), ('linen', -14, 14)):
            P = [math.radians(i * 90 + a0 + (a1 - a0) * t / 8) for t in range(9)]
            at = lambda t, k: f'{x + math.cos(t) * r * k:.2f} {y + math.sin(t) * r * k:.2f}'
            q = 'M' + 'L'.join(at(t, 1) for t in P) + 'L' + 'L'.join(at(t, 0.6) for t in P[::-1]) + 'Z'
            mid = math.radians(i * 90 + (a0 + a1) / 2)
            L.shape(q, m, 0.58 + 0.18 * (math.cos(mid) * LIGHT[0] + math.sin(mid) * LIGHT[1]), form='dome', line=0.85)
    L.glow(f'M{x + r * 0.3} {y - r * 0.92}Q{x + r * 0.86} {y - r * 0.7} {x + r * 0.92} {y - r * 0.2}L{x + r * 0.8} {y - r * 0.2}Q{x + r * 0.74} {y - r * 0.6} {x + r * 0.26} {y - r * 0.8}Z', 1.4, 0.5)  # fmt: skip
    for i in range(4):  # the grab line, tied at the white bands
        a, b = math.radians(i * 90), math.radians(i * 90 + 90)
        m = (a + b) / 2
        bent(L, f'M{x + math.cos(a) * r * 1.02} {y + math.sin(a) * r * 1.02}Q{x + math.cos(m) * r * 1.34} {y + math.sin(m) * r * 1.34} {x + math.cos(b) * r * 1.02} {y + math.sin(b) * r * 1.02}', 'rope', 1.4, 0.6)  # fmt: skip


def rope(L, d, width=3.4):
    """twisted: a round cord with slanting strands"""
    bent(L, d, 'rope', width, 0.5)
    P = path(d, 40)[0]
    acc = 0
    for p, q in zip(P, P[1:]):
        acc += float(np.hypot(*(q - p)))
        if acc > 2.3:
            acc = 0
            u = (q - p) / max(1e-3, float(np.hypot(*(q - p))))
            n = np.array([-u[1], u[0]])
            a, b = p - n * width * 0.42 - u * 0.9, p + n * width * 0.42 + u * 0.9
            L.stroke(f'M{a[0]} {a[1]}L{b[0]} {b[1]}', 'rope', 0.0, 0.55, 0.75, False)
