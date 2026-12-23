"""WALLS, FLOORS, AND ROOFS OF PIECES: a surface is a layout (how the pieces lie) x a mix of materials x a finish (how a piece is shaped).
A new surface is a row in SURFACES; a new layout is one function that gives outlines. Bricks, stones, tiles, shingles, slabs, and parquet all come from here.

lay       name of a layout in LAY and its numbers;  mix: materials, the first one twice as often;  gap: the joint, in units;  bed: material of the joint
round     how round the corners are, 0 to 1;  form: 'dome' for a stone, None for a flat tile;  v, vary: lightness and how much it varies
wood      the piece is a board: it gets the grain of its wood"""

import cv2

from house import *


# ---------- layouts: outlines over an area w x h, (0, 0) is its upper left corner ----------
def box(x, y, w, h):
    return [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]


def courses(r, w, h, bw=13, bh=6.4, shift=0.5):
    """rows, each shifted: a running bond; shift 0 is a stack"""
    for j in range(int(h / bh) + 2):
        for i in range(-1, int(w / bw) + 2):
            yield box(i * bw + (j * shift % 1) * bw, h - (j + 1) * bh, bw, bh)


def flemish(r, w, h, bw=13, bh=6.4):
    """long and short in turn, the short one over the middle of the long"""
    p = bw * 1.5
    for j in range(int(h / bh) + 2):
        for i in range(-2, int(w / p) + 2):
            x = i * p + (j % 2) * p / 2
            yield box(x, h - (j + 1) * bh, bw, bh)
            yield box(x + bw, h - (j + 1) * bh, bw / 2, bh)


def herringbone(r, w, h, a=5, n=3):
    """boards or bricks in a zigzag: n times as long as wide"""
    c = math.sqrt(0.5)
    k = int((w + h) / a) + 2 * n
    for i in range(-k, k):
        for j in range(-k // (2 * n) - 1, k // (2 * n) + 2):
            x, y = (i + 2 * n * j) * a, i * a
            for q in (box(x, y, n * a, a), box(x + n * a, y - (n - 1) * a, a, n * a)):
                P = [((u - v) * c + w / 2, (u + v) * c) for u, v in q]
                if max(p[0] for p in P) > 0 and min(p[0] for p in P) < w and max(p[1] for p in P) > 0 and min(p[1] for p in P) < h:
                    yield P


def basket(r, w, h, a=6, n=3):
    """n beside each other, n over each other, like a woven basket"""
    s = a * n
    for i in range(int(w / s) + 1):
        for j in range(int(h / s) + 1):
            for t in range(n):
                yield box(i * s + t * a, j * s, a, s) if (i + j) % 2 else box(i * s, j * s + t * a, s, a)


def octagons(r, w, h, a=14, c=0.3):
    """eight corners, and a small square where four meet"""
    k = a * c
    for i in range(-1, int(w / a) + 2):
        for j in range(-1, int(h / a) + 2):
            x, y = i * a, j * a
            yield [(x + k, y), (x + a - k, y), (x + a, y + k), (x + a, y + a - k), (x + a - k, y + a), (x + k, y + a), (x, y + a - k), (x, y + k)]
            yield [(x, y - k), (x + k, y), (x, y + k), (x - k, y)]


def hexagons(r, w, h, a=7):
    for i in range(-1, int(w / (a * 1.5)) + 2):
        for j in range(-1, int(h / (a * 1.732)) + 2):
            x, y = i * a * 1.5, (j + (i % 2) / 2) * a * 1.732
            yield [(x + a * math.cos(q * math.pi / 3), y + a * math.sin(q * math.pi / 3)) for q in range(6)]


def lozenges(r, w, h, a=9, b=15):
    for i in range(-1, int(w / a * 2) + 3):
        for j in range(-1, int(h / b) + 2):
            x, y = i * a / 2, (j + (i % 2) / 2) * b
            yield [(x, y - b / 2), (x + a / 2, y), (x, y + b / 2), (x - a / 2, y)]


def laps(r, w, h, bw=11, bh=9, kind='scale'):
    """shingles from the foot up, each course hangs over the one below. kind: scale, point, step, thatch"""
    for j in range(int(h / bh) + 2):
        y = h - (j + 1) * bh
        for i in range(-1, int(w / bw) + 2):
            x, e = i * bw + (j % 2) * bw / 2, float(r.uniform(-0.5, 0.5))
            if kind == 'scale':
                yield [(x, y - 3), (x + bw, y - 3)] + [(x + bw / 2 + bw / 2 * math.cos(q * math.pi / 8), y + bh * 0.42 + bh * 0.76 * math.sin(q * math.pi / 8)) for q in range(9)]
            elif kind == 'point':
                yield [(x, y - 3), (x + bw, y - 3), (x + bw, y + bh * 0.5), (x + bw / 2, y + bh * 1.24), (x, y + bh * 0.5)]
            else:
                e = e * 3 if kind == 'step' else e
                yield box(x, y - 3, bw, bh + 4 + e)


def ledge(r, w, h, high=(3.4, 7), long=(14, 38)):
    """thin slabs piled dry, no two alike"""
    y = h
    while y > 0:
        b = float(r.uniform(*high))
        x = -float(r.uniform(0, 20))
        while x < w:
            t = float(r.uniform(*long))
            yield box(x, y - b, t, b)
            x += t
        y -= b


def blocks(r, w, h, a=17):
    """cut stones of three sizes, fitted together"""
    for j in range(int(h / a) + 1):
        x, y = -float(r.uniform(0, 24)), h - (j + 1) * a
        while x < w:
            t = float(r.uniform(1.1, 2.3)) * a
            if r.random() < 0.3:
                k = float(r.uniform(0.42, 0.58)) * a
                yield box(x, y, t, k)
                yield box(x, y + k, t, a - k)
            else:
                yield box(x, y, t, a)
            x += t


def field(r, w, h, a=12, flat=0.72, order=0.34):
    """stones as the field gives them: cells round scattered points. flat: how low they lie; order: 0 is a grid"""
    b = a * flat
    P = [
        ((i + 0.5 * (j % 2) + float(r.uniform(-order, order))) * a, (j + float(r.uniform(-order, order))) * b)
        for i in range(-2, int(w / a) + 3)
        for j in range(-2, int(h / b) + 3)
    ]
    x0, y0, x1, y1 = -3 * a, -3 * a, w + 4 * a, h + 4 * a
    s = cv2.Subdiv2D((0, 0, int(x1 - x0) + 1, int(y1 - y0) + 1))
    for x, y in P:
        s.insert((float(np.clip(x - x0, 0.1, x1 - x0 - 0.1)), float(np.clip(y - y0, 0.1, y1 - y0 - 0.1))))
    F, C = s.getVoronoiFacetList([])
    for f in F:
        q = [(float(u) + x0, float(v) + y0) for u, v in f]
        if max(p[0] for p in q) > 0 and min(p[0] for p in q) < w and max(p[1] for p in q) > 0 and min(p[1] for p in q) < h and max(p[0] for p in q) - min(p[0] for p in q) < 4 * a:
            yield q


def widths(r, w, h, bw=(18, 28), joint=0):
    """upright boards of uneven width"""
    x = -float(r.uniform(0, 8))
    while x < w:
        t = float(r.uniform(*bw))
        yield box(x, 0, t, h)
        x += t


def strips(r, w, h, bh=(9, 12), long=(60, 130)):
    """level boards with their joints here and there"""
    y = h
    while y > 0:
        b = float(r.uniform(*bh))
        x = -float(r.uniform(0, 60))
        while x < w:
            t = float(r.uniform(*long))
            yield box(x, y - b, t, b)
            x += t
        y -= b


LAY = {f.__name__: f for f in (courses, flemish, herringbone, basket, octagons, hexagons, lozenges, laps, ledge, blocks, field, widths, strips)}

SURFACES = {
    # brick
    'brick': dict(lay=('courses', dict(bw=13, bh=6.4)), mix=('terracotta',), bed='canvas', v=0.52, vary=0.14, round=0.12, gap=1),
    'brick_flemish': dict(lay=('flemish', dict(bw=12, bh=6)), mix=('terracotta', 'terracotta', 'copper'), bed='chalk', v=0.5, vary=0.12, round=0.12, gap=1, short=('plum', 0.35)),
    'brick_herring': dict(lay=('herringbone', dict(a=5.4, n=2)), mix=('terracotta', 'rose'), bed='canvas', v=0.52, vary=0.13, round=0.12, gap=0.9),
    'brick_basket': dict(lay=('basket', dict(a=6.4, n=2)), mix=('honey', 'terracotta'), bed='canvas', v=0.54, vary=0.1, round=0.12, gap=0.9),
    'brick_chalk': dict(lay=('courses', dict(bw=14, bh=6.8)), mix=('chalk', 'chalk', 'chalk', 'rose'), bed='chalk', v=0.58, vary=0.08, round=0.2, gap=0.8, line=0.2),
    # stone
    'rubble': dict(lay=('field', dict(a=17, flat=0.66, order=0.36)), mix=('stone', 'stone', 'canvas', 'driftwood'), bed='canvas', v=0.52, vary=0.12, round=0.55, gap=1.5, form='dome'),
    'cobble': dict(lay=('field', dict(a=9.5, flat=0.8, order=0.24)), mix=('driftwood', 'stone', 'chalk', 'slate'), bed='soil', v=0.55, vary=0.13, round=0.9, gap=1.1, form='dome'),
    'ledge': dict(lay=('ledge', {}), mix=('slate', 'driftwood', 'stone'), bed='ink', v=0.5, vary=0.14, round=0.3, gap=0.7, form='roll'),
    'blocks': dict(lay=('blocks', dict(a=17)), mix=('honey',), bed='canvas', v=0.56, vary=0.1, round=0.16, gap=1, form='dome'),
    'chalkstone': dict(lay=('field', dict(a=19, flat=0.6, order=0.3)), mix=('chalk', 'chalk', 'honey'), bed='chalk', v=0.62, vary=0.09, round=0.5, gap=1.2, form='dome', line=0.24),
    # shingles and roofs
    'scales': dict(lay=('laps', dict(bw=11, bh=9, kind='scale')), mix=('teal', 'teal', 'green'), bed='ink', v=0.5, vary=0.11, laps=9),
    'slates': dict(lay=('laps', dict(bw=12, bh=9, kind='step')), mix=('slate', 'slate', 'steel'), bed='ink', v=0.5, vary=0.12, laps=9),
    'darts': dict(lay=('laps', dict(bw=11, bh=10, kind='point')), mix=('red_cloth', 'red_cloth', 'orange'), bed='ink', v=0.52, vary=0.11, laps=10),
    'shakes': dict(lay=('laps', dict(bw=8, bh=12, kind='step')), mix=('driftwood', 'driftwood', 'oak_light'), bed='walnut', v=0.48, vary=0.13, laps=12, wood=1),
    # boards
    'weatherboards': dict(lay=('strips', dict(bh=(9.4, 9.4), long=(58, 110))), mix=('sage',), bed='walnut', v=0.5, vary=0.07, form='roll', gap=0.3, wood=1),
    'batten': dict(lay=('widths', dict(bw=(17, 21))), mix=('linen',), bed='walnut', v=0.52, vary=0.05, gap=0.3, wood=1, batten=3.4),
    'logs': dict(lay=('strips', dict(bh=(11, 13.5), long=(400, 500))), mix=('oak',), bed='walnut', v=0.5, vary=0.08, form='roll', gap=0.6, wood=1),
    # floors and tiles
    'planks': dict(lay=('strips', dict(bh=(8, 9), long=(50, 90))), mix=('floorboards',), bed='walnut', v=0.5, vary=0.07, gap=0.5, wood=1, line=0),
    'parquet': dict(lay=('herringbone', dict(a=8, n=4)), mix=('oak', 'oak_light', 'walnut'), bed='walnut', v=0.5, vary=0.06, gap=0.4, wood=1, line=0),
    'weave': dict(lay=('basket', dict(a=6, n=4)), mix=('oak_light', 'oak'), bed='walnut', v=0.52, vary=0.07, gap=0.4, wood=1, line=0),
    'checker': dict(lay=('courses', dict(bw=17, bh=17, shift=0)), mix=('cream', 'teal'), turns=True, bed='canvas', v=0.58, vary=0.05, gap=0.7, line=0.2),
    'lozenge': dict(lay=('lozenges', dict(a=11, b=14)), mix=('glaze', 'glaze', 'teal'), bed='chalk', v=0.54, vary=0.08, gap=0.7, line=0.2),
    'octagon': dict(lay=('octagons', dict(a=17)), mix=('chalk',), short=('blue', 1), bed='canvas', v=0.58, vary=0.05, gap=0.8, line=0.2),
    'honeycomb': dict(lay=('hexagons', dict(a=8.4)), mix=('terracotta', 'copper', 'rose'), bed='canvas', v=0.54, vary=0.09, gap=0.8, line=0.2),
    'flagstones': dict(lay=('field', dict(a=26, flat=0.9, order=0.36)), mix=('stone', 'driftwood', 'canvas'), bed='soil', v=0.56, vary=0.08, gap=1.1, round=0.3, line=0.2),
}  # fmt: skip


def outline(P, gap, rnd, r):
    """a piece within its joint, its corners cut round"""
    P = np.float32(P)
    c = P.mean(0)
    d = P - c
    n = np.linalg.norm(d, axis=1, keepdims=True)
    P = c + d * np.maximum(0.2, 1 - gap * 0.7 / np.maximum(n, 0.5))
    if rnd:
        k = 0.12 + 0.2 * rnd
        for _ in range(2 if rnd > 0.25 else 1):
            Q = np.roll(P, -1, 0)
            P = np.stack([P + (Q - P) * k, Q + (P - Q) * k], 1).reshape(-1, 2)
            k *= 0.9
    return P


def surface(L, name, d, x, y, w, h, mix=None, warp=None, quiet=1.0, clip=None, **more):
    """paint a surface into the outline d; (x, y) is the upper left corner of the area. mix: other materials for the same surface.
    warp: a function that bends points, for a floor seen from the side. quiet: below 1 the joints step back (rooms)"""
    q = {**SURFACES[name], **more}
    lay, k = q['lay']
    M = mix or q['mix']
    clip = L.mask(d) if clip is None else clip
    line = q.get('line', 0.35) * quiet
    L.shape(d, q['bed'], 0.34, line=0, texture=0.08, clip=clip)
    r = np.random.default_rng(int(abs(x) * 7 + abs(y) * 13 + w * 17 + h))
    P = list(LAY[lay](r, w, h, **k))
    whole = max((abs(cv2.contourArea(np.float32(p))) for p in P), default=1)
    row = {}
    for n, p in enumerate(P):
        small = abs(cv2.contourArea(np.float32(p))) < whole * 0.6
        if q.get('turns'):
            m = M[int(round(p[0][0] / k['bw'])) + int(round(p[0][1] / k['bh'])) & 1]
        elif small and q.get('short') and r.random() < q['short'][1] and lay != 'field':
            m = q['short'][0]
        else:
            m = M[int(r.integers(len(M)))] if r.random() > 0.3 else M[0]
        z = outline(p, q.get('gap', 0), q.get('round', 0), r) + np.float32((x, y))
        if warp:
            z = warp(z)
        c = z.mean(0)
        if not warp and (z.max(0)[0] < x or z.min(0)[0] > x + w or z.max(0)[1] < y or z.min(0)[1] > y + h):
            continue
        a = z.max(0) - z.min(0)
        level = a[0] >= a[1]
        e = p[1][0] - p[0][0], p[1][1] - p[0][1]
        lean = math.degrees(math.atan2(e[1], e[0]))
        g = lean if q.get('wood') and lay == 'herringbone' else (0 if level else 90)
        if lay == 'herringbone' and math.hypot(*e) < math.dist(p[1], p[2]):
            g += 90
        light = q['v'] + float(r.uniform(-1, 1)) * q['vary'] * (0.5 + 0.5 * quiet) + 0.05 * (c[0] - x - w / 2) / w
        L.shape([z], m, light, form=q.get('form'), line=line, clip=clip, grain=g, reach=16 if q.get('wood') else 6, texture=0.05, edge=0.22 * quiet, shade=0.18 * quiet if q.get('wood') else 0.16, steps=0.5)
        if q.get('wood') and lay in ('strips', 'widths', 'laps', 'courses') and not warp:
            u, v = np.maximum(z.min(0), (x, y)), np.minimum(z.max(0), (x + w, y + h))
            m_ = L.mask(rect(*u, *(v - u)))
            if min(v - u) > 3 and (clip is None or (m_ * (1 - clip)).sum() < 0.02 * m_.sum()):  # a piece cut by an edge gets no grain: it would run out over it
                grain(L, *u, *(v - u), m, 0.9 * quiet)
        if q.get('batten'):
            b = q['batten']
            X = float(z.min(0)[0])
            L.shade(rect(X - b / 2 - 1.6, y, b, h), 1, 0.35 * quiet, clip=clip)
            L.shape(rect(X - b / 2, y, b, h), m, light + 0.08, form='column', line=line, clip=clip, grain=90)
        if q.get('laps'):
            j = round((y + h - float(z.max(0)[1])) / q['laps'])
            if j not in row:  # each course throws its shadow on the one below; courses come from the foot up
                row[j] = 1
                if j > 0:
                    Y = y + h - j * q['laps']
                    L.shade(rect(x - 4, Y - 1, w + 8, 4), 1.4, 0.3 * quiet, clip=clip)


def flat(L, name, x, w, deep, lean, clip, mix=None):
    """a floor: the surface lies flat, and lean() bends it into the picture"""
    surface(L, name, rect(x, 178, w, 34), x, 0, w, deep, mix, lean, 0.55, clip)


# ---------- roofs that are not made of tiles ----------
def straw(L, d, x, y, w, h, material='thatch'):
    """thatch, or grass that grows on a roof: long strands in thick courses, cut in a wavy edge"""
    k = L.mask(d)
    r = np.random.default_rng(int(abs(x) * 7 + abs(y) * 5 + w))
    U = lambda a, b: float(r.uniform(a, b))
    grass = material == 'turf'
    n = max(3, round(h / 17))
    for j in range(n):
        a, b = y - h * j / n, y - h * (j + 1) / n
        edge = f'M{x - 4} {b - 6}V{a}' + ''.join(f'Q{x + i * 15 + 7.5} {a + (6 if i % 2 else 2.4) + U(-1, 1)} {x + (i + 1) * 15} {a + U(-0.8, 0.8)}' for i in range(int(w / 15) + 1)) + f'V{b - 6}Z'
        L.shape(edge, material, 0.46 + 0.05 * j, grain=88, reach=18, texture=0.12, mottle=0.08, line=0.6, clip=k, edge=0.3, shade=0.4)
        for i in range(int(w / (2.6 if grass else 2))):
            q, t = x + U(0, w), U(5, 14)
            z = a - U(-1, h / n)
            L.shape(f'M{q - 0.5} {z}L{q + U(-2, 2)} {z - t}L{q + 0.6} {z}Z', material, U(0.1, 0.95), line=0, clip=k, a=0.75, texture=0, mottle=0, edge=0, shade=0)
        if j:
            L.shade(rect(x - 4, a + 1, w + 8, 5), 2.4, 0.36, clip=k)
        if grass:
            for i in range(int(w / 26)):
                q, z = x + U(0, w), a - U(0, h / n)
                for t in range(5):
                    L.shape(oval(q + math.cos(t * 1.257) * 1.5, z + math.sin(t * 1.257) * 1.4, 1.2, 1.1), ('chalk', 'yellow', 'blossom')[i % 3], 0.7, line=0, clip=k)
                L.shape(oval(q, z, 0.9, 0.9), 'yellow', 0.7, line=0, clip=k)


def seams(L, d, x, y, w, h, material='copper'):
    """sheets of metal from ridge to gutter, folded together along standing seams"""
    k = L.mask(d)
    r = np.random.default_rng(int(abs(x) * 7 + abs(y) * 5 + w))
    q = x
    while q < x + w:
        L.shape(rect(q, y - h - 8, 15, h + 14), material, 0.52 + float(r.uniform(-0.07, 0.07)), grain=90, reach=34, line=0, clip=k, mottle=0.08)
        L.shade(rect(q - 2, y - h - 8, 2, h + 14), 0.8, 0.5, clip=k)
        L.shape(rect(q - 0.4, y - h - 8, 1.8, h + 14), material, 0.74, line=0.3, clip=k)
        if r.random() < 0.7:
            z = y - float(r.uniform(0.15, 0.85)) * h
            L.shape(rect(q + 1.4, z, 13, 1.1), material, 0.3, line=0, clip=k)
        q += 15


def cover(L, d, x, y, w, h, kind, material, odd=None):
    """what lies on a roof: 'scales/teal', 'slates/slate', 'darts/red_cloth', 'shakes/driftwood', 'seams/copper', or thatch and turf"""
    if material in ('thatch', 'turf'):
        return straw(L, d, x, y, w, h, material)
    if kind == 'seams':
        return seams(L, d, x, y, w, h, material)
    surface(L, kind, d, x, y - h, w, h + 6, mix=(material, material, odd or material))
