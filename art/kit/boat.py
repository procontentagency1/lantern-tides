"""THE BOAT FROM OUTSIDE, a trial (docs/PLAN.md, release 1a3): one room front, its roof, the deck, and a piece of hull. Not in the game yet.
python3 art/kit/boat.py out.png [picture of the room from inside]
Light comes from the upper right, so every overhang throws its shadow down and to the left."""

import sys

from things import *

S3 = PIXELS * OVERSAMPLE


def picture(L, img, x, y, w, h, clip, dim=1.0):
    """a finished picture laid into the painting: the real room, seen through its window"""
    X, Y, W, H = (int(round(q * S3)) for q in (x + L.p, y + L.p, w, h))
    z = cv2.resize(img, (W, H), interpolation=cv2.INTER_AREA).astype(np.float32)[..., [2, 1, 0]] / 255 * dim
    L._over(X, Y, X + W, Y + H, z, clip[Y : Y + H, X : X + W])


def shingles(L, x, y, w, rows, high=9, wide=13, material='teal'):
    """rows of rounded shingles, laid from the bottom up, as a roofer does"""
    for j in reversed(range(rows)):
        yy = y + j * high
        off = (j % 2) * wide / 2
        k = L.mask(rect(x - 4, yy - 4, w + 8, high + 12))
        n = int(w / wide) + 2
        for i in range(n):
            a = x + i * wide - off
            b, c = max(x, a), min(x + w, a + wide)
            if c - b < 2:
                continue
            v = 0.5 + 0.1 * float(L.r.uniform(-1, 1)) + 0.05 * j + 0.1 * (i / n)
            L.shape(f'M{b} {yy - 2}H{c}V{yy + high - 3.4}Q{c} {yy + high + 2.4} {(b + c) / 2} {yy + high + 2.4}Q{b} {yy + high + 2.4} {b} {yy + high - 3}Z', material, v, line=0.4, grain=90, reach=12, mottle=0.02, clip=k)  # fmt: skip
        if j:
            L.shade(rect(x, yy - 1, w, 4), 1.4, 0.4)


def lamp(L, x, y):
    """a wall lantern: bracket, iron cap, warm glass"""
    L.glow(oval(x, y + 7, 30, 30), 18, 0.34)
    L.shade(oval(x - 5, y + 13, 6, 9), 2.5, 0.32)
    bent(L, f'M{x + 6} {y - 7}Q{x} {y - 12} {x} {y - 5}', 'iron', 1.5, 0.5)
    L.shape(f'M{x - 6} {y + 0.5}L{x - 2} {y - 5}H{x + 2}L{x + 6} {y + 0.5}Z', 'iron', 0.5)
    L.shape(f'M{x - 4.6} {y + 1}H{x + 4.6}L{x + 3.4} {y + 14}H{x - 3.4}Z', 'fire', 0.86, form='dome')
    L.glow(oval(x, y + 8, 3, 5), 2, 0.7, '#fff6d0')
    for q in (-4.4, 0, 4.4):
        L.stroke(f'M{x + q} {y + 1}L{x + q * 0.76} {y + 14}', 'ink', 0.4, 0.8, 1, False)
    L.shape(f'M{x - 4.6} {y + 13.6}H{x + 4.6}L{x + 2} {y + 17}H{x - 2}Z', 'iron', 0.45)


def window(L, x, y, w, h, inside=None, look=(0, 0, 1, 1), bars=(3, 1)):
    """a deep window: what is behind it, the reveal, reflections, bars, frame, sill"""
    glass = L.mask(rect(x, y, w, h))
    L.shape(rect(x, y, w, h), 'walnut', 0.35, line=0)
    if inside is not None:
        H, W = inside.shape[:2]
        a, b, c, d = look
        picture(L, inside[int(b * H) : int(d * H), int(a * W) : int(c * W)], x, y, w, h, glass, 0.94)
        L.glow(oval(x + w * 0.5, y + h * 0.4, w * 0.5, h * 0.6), 16, 0.2, '#ffd890', glass)
    L.shade(f'M{x} {y}H{x + w}V{y + h}H{x + w - 4}V{y + 5}H{x}Z', 3, 0.7, clip=glass)
    for q, t in ((0.1, 9), (0.2, 3.5), (0.62, 7)):  # the sky on the glass
        L.glow(f'M{x + w * q + h * 0.55} {y}L{x + w * q + h * 0.55 + t} {y}L{x + w * q + t} {y + h}L{x + w * q} {y + h}Z', 1, 0.17, '#cfeaf4', glass)  # fmt: skip
    for i in range(1, bars[0] + 1):
        q = x + w * i / (bars[0] + 1)
        L.shade(rect(q - 2.6, y, 2, h), 1, 0.3, clip=glass)
        plank(L, q - 1.1, y, 2.2, h, 'oak', 0.6, veins=False, line=0.3)
    for i in range(1, bars[1] + 1):
        q = y + h * i / (bars[1] + 1) - h * 0.12
        plank(L, x, q - 1.1, w, 2.2, 'oak', 0.62, veins=False, line=0.3)
    f = 5
    L.shade(rect(x - f - 4, y - f + 3, w + 2 * f, h + 2 * f), 3, 0.34, clip=1 - glass)
    plank(L, x - f, y, f, h, 'oak', 0.46)
    plank(L, x + w, y, f, h, 'oak', 0.6)
    plank(L, x - f - 1.5, y - f - 1, w + 2 * f + 3, f + 1, 'oak', 0.66)
    L.shade(rect(x - f - 7, y + h + 5, w + 2 * f + 8, 5), 3, 0.42)
    plank(L, x - f - 4, y + h, w + 2 * f + 8, 5.4, 'oak_light', 0.62)


def shutter(L, x, y, w, h):
    L.shade(rect(x - 3, y + 3, w, h), 2.4, 0.4)
    panel(L, x, y, w, h, 'teal', 0.52, 2.6)
    for i in range(int((h - 9) / 5)):
        L.shade(rect(x + 3, y + 7.6 + i * 5, w - 6, 1.3), 0.7, 0.6)
        L.stroke(f'M{x + 3.4} {y + 6.4 + i * 5}H{x + w - 3.4}', 'teal', 0.95, 0.7, 0.7, False)


def front_door(L, x, y, w, h, material='oak'):
    """y is the floor. A frame, boards, an arched window with a warm room behind, brass, and a step"""
    t = y - h
    L.shade(rect(x - 9, t - 1, w + 8, h), 3, 0.36)
    plank(L, x - 5, t - 5, 5, h + 5, 'walnut', 0.5)
    plank(L, x + w, t - 5, 5, h + 5, 'walnut', 0.64)
    plank(L, x - 7, t - 9, w + 14, 6, 'walnut', 0.68)
    for i in range(5):
        plank(L, x + i * w / 5, t - 2.6, w / 5, h + 2.6, material, 0.5 + 0.05 * (i % 2) + 0.02 * i)
    L.shade(rect(x, t - 3, w, 5), 2, 0.6)
    L.shade(rect(x + w - 2.4, t, 2.4, h), 1.4, 0.4)
    cx, r, cy = x + w / 2, w * 0.31, t + 27
    arch = f'M{cx - r} {cy + 12}V{cy}C{cx - r} {cy - r * 1.35} {cx + r} {cy - r * 1.35} {cx + r} {cy}V{cy + 12}Z'
    R = r + 3
    L.shape(f'M{cx - R} {cy + 15}V{cy}C{cx - R} {cy - R * 1.35} {cx + R} {cy - R * 1.35} {cx + R} {cy}V{cy + 15}Z', 'walnut', 0.6)
    L.shape(arch, 'fire', 0.7, g=-0.3, line=0.3)
    k = L.mask(arch)
    L.shade(arch, 1, 0.38, '#8a5a50')
    L.glow(oval(cx, cy + 2, r, 10), 5, 0.4, clip=k)
    L.stroke(f'M{cx} {cy - r}V{cy + 12}', 'walnut', 0.45, 1.5, 1, False)
    L.stroke(f'M{cx - r} {cy + 1}H{cx + r}', 'walnut', 0.5, 1.5, 1, False)
    for q in (t + 14, y - 16):
        L.shape(f'M{x + w} {q - 1.5}H{x + w - 15}L{x + w - 18} {q}L{x + w - 15} {q + 1.5}H{x + w}Z', 'iron', 0.5, line=0.3)
    L.shape(oval(x + 6, y - h * 0.42, 2.3, 4), 'brass', 0.5, line=0.35)
    knob(L, x + 6, y - h * 0.42, 2)
    plank(L, x - 6, y - 4, w + 12, 4.6, 'oak_light', 0.7)


def flower_box(L, x, y, w):
    n = int(w / 16)
    L.shade(rect(x - 5, y + 9, w, 6), 3, 0.4)
    for i in range(n):
        bush(L, x + 8 + i * (w - 16) / max(1, n - 1), y + 3, 25, 17 + 3 * (i % 2), stems=5, leaves=5, length=8, colors=FRESH, blossom='radish' if i % 2 else 'red_cloth', blossoms=3)  # fmt: skip
    plank(L, x, y, w, 10, 'walnut', 0.62)
    for i in range(1, n, 1):
        trailing(L, x + i * w / n, y + 2, 1 if i % 2 else -1, 13, 6, 4)


FRESH = ('leaf_green', 'lettuce', 'lettuce')  # the sunny leaves of the reference picture


def vine(L, P, length=13, every=9, drop=0.5, blossoms=6):
    """a climbing plant: a woody stem through the points P, big sunny leaves on both sides, short tails that hang, and pink flowers"""
    r = L.r
    R = lambda a, b: float(r.uniform(a, b))
    Q = []
    for (a, b), (c, d) in zip(P, P[1:]):
        n = max(2, int(math.hypot(c - a, d - b) / every))
        Q += [(a + (c - a) * i / n, b + (d - b) * i / n) for i in range(n)]
    Q.append(P[-1])
    bent(L, 'M' + 'L'.join(f'{a:.1f} {b:.1f}' for a, b in Q), 'walnut', 2, 0.5)
    for layer, (m, v) in enumerate((('leaf_dark', 0.4), ('leaf_green', 0.5), ('lettuce', 0.5))):
        for i, (a, b) in enumerate(Q):
            if R(0, 1) < drop and layer == 1:
                trailing(L, a, b, 1 if i % 2 else -1, R(9, 24), length * 0.75, 5, material='leaf_green')
            for w in (-1, 1):
                q = R(35, 120) * w
                leaf(L, a + R(-4, 4), b + R(-4, 4), length * R(0.8, 1.1), q, m, v + R(-0.05, 0.12), 0.42, 'heart')
    for i in range(blossoms):
        a, b = Q[int((i + 0.5) * len(Q) / blossoms)]
        a, b = a + R(-6, 6), b + R(-6, 6)
        L.shade(oval(a - 1.5, b + 2, 5, 5), 1.5, 0.4)
        for j in range(5):
            q = j * 1.257 + i
            L.shape(oval(a + math.cos(q) * 3.3, b + math.sin(q) * 3.2, 2.9, 2.7), 'radish', 0.74, form='dome', line=0.35)
        L.shape(oval(a, b, 1.6, 1.6), 'yellow', 0.8, line=0.25)


def wall(L, x, y, w, h):
    """plaster over stone feet: y is the top"""
    L.shape(rect(x, y, w, h), 'plaster', 0.62, g=0.1, grain=8, reach=30, mottle=0.075, line=0)
    r = L.r
    row = 0
    for yy in (y + h - 17, y + h - 8.5):
        q = x - (row % 2) * 9
        while q < x + w:
            t = float(r.uniform(15, 25))
            a, b = max(x, q), min(x + w, q + t)
            if b - a > 3:
                L.shape(f'M{a + 1.5} {yy}H{b - 1}Q{b} {yy} {b} {yy + 1.5}V{yy + 7}Q{b} {yy + 8} {b - 1.5} {yy + 8}H{a + 1}Q{a} {yy + 8} {a} {yy + 6.5}V{yy + 1.5}Z', 'canvas', 0.5 + float(r.uniform(-0.1, 0.12)), line=0.35)  # fmt: skip
            q += t + 0.6
        row += 1
    for q, u in ((0.52, 0.3), (0.95, 0.5), (0.07, 0.55), (0.55, 0.62)):
        a, b = x + w * q, y + h * u
        L.stroke(f'M{a} {b}L{a + 5} {b + 1}L{a + 7} {b + 5}', 'plaster', 0.05, 0.5, 0.45)


def hull(L, x, y, w, h, stern=True):
    """planked: seams run with the sheer, paint in three bands, a rubbing strake, portholes, and the tide line"""
    s = 26 if stern else 0
    body = f'M{x} {y}H{x + w}V{y + h}H{x + s}Q{x + s * 0.5} {y + h * 0.55} {x} {y}Z'
    k = L.mask(body)
    L.shape(body, 'cream', 0.56, g=0.24, grain=0, reach=34, mottle=0.06)
    n = 7
    for i in range(n):
        yy = y + i * h * 0.6 / n + 6
        c = yy + 1.5
        L.shade(f'M{x} {yy}Q{x + w * 0.4} {c} {x + w} {yy}V{yy + 1.4}Q{x + w * 0.4} {c + 1.4} {x} {yy + 1.4}Z', 0.6, 0.42, clip=k)
        L.stroke(f'M{x + 6 + i * s * 0.05} {yy + 1.9}Q{x + w * 0.4} {c + 1.9} {x + w} {yy + 1.9}', 'cream', 1, 0.6, 0.55, False)
        for q in range(3):
            a = x + 20 + ((q * 118 + i * 53) % (w - 30))
            L.stroke(f'M{a} {yy - 6.4}V{yy + 0.4}', 'cream', 0.05, 0.5, 0.5, False)
            for z in (-3, 3):
                L.shape(oval(a + z, yy - 3, 0.7, 0.7), 'canvas', 0.25, line=0)
    a, b = y + h * 0.63, y + h * 0.88
    L.shape(f'M{x} {a}H{x + w}V{b}H{x}Z', 'red_cloth', 0.52, g=0.14, grain=0, reach=30, line=0.5, clip=k)
    for i in range(1, 3):
        yy = a + (b - a) * i / 3
        L.shade(rect(x, yy, w, 1.1), 0.6, 0.4, clip=k)
        L.stroke(f'M{x + 18} {yy + 1.6}H{x + w}', 'red_cloth', 0.86, 0.5, 0.45, False)
    L.shape(f'M{x} {b}H{x + w}V{y + h}H{x}Z', 'blue', 0.2, g=0, grain=0, reach=30, line=0.4, clip=k)
    for i in range(26):  # weed and wear along the water
        q = x + 22 + i * (w - 26) / 26 + float(L.r.uniform(-3, 3))
        L.shape(f'M{q - 5} {y + h}Q{q - 3} {y + h - 5 - float(L.r.uniform(0, 5))} {q} {y + h - 3}Q{q + 3} {y + h - 6} {q + 6} {y + h}Z', 'kelp', 0.4, line=0, a=0.75, clip=k)  # fmt: skip
    L.shade(f'M{x} {y}L{x + s + 12} {y + h}H{x + s}L{x} {y}Z', 8, 0.5, clip=k)
    L.shade(rect(x, y - 2, w, 9), 3.5, 0.5, clip=k)
    plank(L, x + s * 0.36, a - 4.6, w - s * 0.36, 5, 'oak', 0.58)


def porthole(L, x, y, r=8.5):
    L.shade(oval(x - 2.6, y + 3, r + 1, r + 1), 2.2, 0.45)
    L.shape(oval(x, y, r, r), 'brass', 0.52, form='dome')
    L.shape(oval(x, y, r - 2.8, r - 2.8), 'sea', 0.2, g=-0.2, line=0.4)
    k = L.mask(oval(x, y, r - 2.8, r - 2.8))
    L.glow(f'M{x - 5} {y + 1}L{x + 1} {y - 6}L{x + 4} {y - 6}L{x - 4} {y + 5}Z', 0.8, 0.45, '#d8f2f4', k)
    L.shade(f'M{x - r} {y - r}H{x + r}V{y - r + 5}H{x - r}Z', 1.6, 0.6, clip=k)
    for i in range(6):
        q = math.radians(i * 60 + 30)
        L.shape(oval(x + math.cos(q) * (r - 1.4), y + math.sin(q) * (r - 1.4), 0.6, 0.6), 'brass', 0.95, line=0.2)


def ring(L, x, y, r=17):
    L.shade(oval(x - 4, y + 4, r * 0.8, r * 0.8), 2, 0.5, width=r * 0.42)
    L.stroke(f'M{x - 5} {y - r - 9}L{x - 7} {y - r + 2}M{x + 5} {y - r - 9}L{x + 7} {y - r + 2}', 'rope', 0.6, 1.4, 1, False)
    for i in range(4):
        for m, a0, a1 in (('red_cloth', 14, 76), ('linen', -14, 14)):
            P = [math.radians(i * 90 + a0 + (a1 - a0) * t / 8) for t in range(9)]
            q = 'M' + 'L'.join(f'{x + math.cos(t) * r:.2f} {y + math.sin(t) * r:.2f}' for t in P) + 'L' + 'L'.join(f'{x + math.cos(t) * r * 0.58:.2f} {y + math.sin(t) * r * 0.58:.2f}' for t in P[::-1]) + 'Z'  # fmt: skip
            mid = math.radians(i * 90 + (a0 + a1) / 2)
            L.shape(q, m, 0.6 + 0.14 * (math.cos(mid) * LIGHT[0] + math.sin(mid) * LIGHT[1]), form='dome')
    L.stroke(oval(x, y, r * 1.06, r * 1.06), 'rope', 0.7, 1, 0.9, False)


def trial(inside=None):
    L = Painting(330, 300, seed=11)
    x, w, floor, top = 36, 275, 196, 40  # the room: left, width, deck, ceiling
    wall(L, x, top, w, floor - top)
    for q, v in ((x - 1, 0.42), (x + w - 7, 0.62)):  # corner posts
        plank(L, q, top, 8, floor - top, 'oak', v)
    shutter(L, 52, 74, 15, 66)
    window(L, 74, 74, 104, 64, inside, (0.06, 0.12, 0.66, 0.9))
    shutter(L, 185, 74, 15, 66)
    front_door(L, 243, floor, 46, 106)
    lamp(L, 222, 88)
    flower_box(L, 78, 140, 96)
    # the eave: rafters, their shadow on the wall, shingles, and a gutter
    L.shade(rect(x - 6, top + 6, w + 4, 19), 6, 0.62)
    for i in range(12):
        plank(L, x + 2 + i * 24.4, top + 2, 6, 9, 'walnut', 0.46, veins=False)
    shingles(L, x - 12, top - 27, w + 22, 3)
    plank(L, x - 14, top - 1, w + 26, 6, 'oak', 0.62)
    plank(L, x - 9, top - 33, w + 17, 6, 'oak_light', 0.66)
    vine(L, [(24, 100), (25, 66), (30, 40), (52, 26), (84, 32), (116, 38)])
    # deck, hull
    hull(L, 8, floor + 8, 322, 88)
    for i in range(6):
        plank(L, 2 + i * 55, floor, 55, 9, 'oak_light', 0.62 + 0.04 * (i % 2))
    L.shade(rect(2, floor - 0.5, 328, 2.4), 1.2, 0.4)
    ring(L, 62, floor + 31)
    for i in range(4):
        porthole(L, 118 + i * 58, floor + 32)
    bush(L, 310, floor - 14, 26, 34, stems=6, leaves=6, length=11, colors=FRESH)
    L.shade(oval(308, floor + 1, 12, 2), 1.5, 0.5)
    L.shape(f'M300 {floor - 15}H321L318 {floor}H303Z', 'terracotta', 0.56, form='column')
    plank(L, 298.6, floor - 18, 24, 4.6, 'terracotta', 0.68, veins=False)
    return rich(L.finish(False), 1.24)


if __name__ == '__main__':
    inside = cv2.imread(sys.argv[2])[..., :3] if len(sys.argv) > 2 else None
    cv2.imwrite(sys.argv[1], trial(inside)[..., [2, 1, 0, 3]])
