"""FURNITURE IN STYLES: ten pieces, each built from parts that every style makes in its own way. A new style is a row in MANNERS and a branch in post, rail,
board, and front; then all ten pieces exist in it. A new piece is one function; then it exists in every style.
driftwood  bleached branches, nothing quite straight, tied with rope: what he makes himself
captain    dark and square, brass at every corner, small drawers
cottage    painted pale, curved legs, scalloped edges, hearts and small flowers"""

from things import *

MANNERS = {
    'driftwood': dict(wood='driftwood', top='driftwood', deep='walnut', cloth='blue', second='canvas'),
    'captain': dict(wood='mahogany', top='cherry', deep='mahogany', cloth='green', second='gold'),
    'cottage': dict(wood='chalk', top='oak_light', deep='chalk', cloth='blossom', second='sage'),
}


def lash(L, x, y, w, h=5):
    """rope wound round a joint, with a loose end"""
    for i in range(3):
        L.stroke(f'M{x - w / 2 - 0.6} {y - h / 2 + i * h / 2.4}L{x + w / 2 + 0.6} {y - h / 2 + i * h / 2.4 + 1.1}', 'ink', 0.4, 2.3, 0.75, False)
    for i in range(3):
        L.stroke(f'M{x - w / 2 - 0.5} {y - h / 2 + i * h / 2.4}L{x + w / 2 + 0.5} {y - h / 2 + i * h / 2.4 + 1.1}', 'rope', 0.62 + 0.1 * i, 1.5, 1, False)


def post(L, S, x, y0, y1, w, v=0.5, way=0, foot=True, knob_=False):
    """an upright from y0 down to y1, x its middle. way: -1 or 1, to which side a leg leans or curls; foot: it stands on the floor"""
    n, m = S['n'], S['wood']
    v += 0.07 * way  # the light comes from the upper right
    if n == 'driftwood':
        U = lambda a, b: float(L.r.uniform(a, b))
        T = np.linspace(0, 1, 6)
        c = [x + way * w * 0.5 * t + U(-0.5, 0.5) for t in T]
        k = [w / 2 * U(0.82, 1.12) * (1 - 0.1 * t) for t in T]
        P = [(c[i] - k[i], y0 + (y1 - y0) * T[i]) for i in range(6)] + [(c[i] + k[i], y0 + (y1 - y0) * T[i]) for i in reversed(range(6))]
        L.shape([np.float32(P)], m, v, form='column', grain=90, reach=16)
        grain(L, x - w / 2, y0, w, y1 - y0, m, 0.9)
        if knob_:
            L.shape(oval(c[0], y0 + 0.4, w * 0.52, 1.5), 'oak_light', 0.62, line=0.35)
        if y1 - y0 > 26:  # where a twig was
            y = y0 + (y1 - y0) * 0.3
            L.shape(oval(x + (way or 1) * w * 0.42, y, 1.3, 1.6), m, 0.72, line=0.35)
    if n == 'captain':
        a, b = w / 2, w / 2 * (0.66 if foot else 1)
        L.shape(f'M{x - a} {y0}H{x + a}L{x + b} {y1}H{x - b}Z', m, v, grain=90, reach=16, form='column')
        L.stroke(f'M{x + a - 1} {y0 + 1}L{x + b - 0.9} {y1 - 5}', m, 0.95, 0.4, 0.6, False)
        if foot:
            L.shape(f'M{x - b - 0.7} {y1 - 4.6}H{x + b + 0.7}L{x + b + 0.2} {y1}H{x - b - 0.2}Z', 'brass', 0.58, form='column', line=0.4)
        if knob_:
            L.shape(rect(x - a - 0.8, y0 - 1, w + 1.6, 2), 'brass', 0.6, line=0.35)
            L.shape(oval(x, y0 - 3, a * 0.86, a * 0.86), 'brass', 0.58, form='dome', line=0.4)
    if n == 'cottage':
        a, d = w / 2, way or 0
        if foot and d and y1 - y0 < 46:  # a curved leg: a knee, a slim ankle, a small toe
            h = y1 - y0
            L.shape(f'M{x - a} {y0}H{x + a}Q{x + a + d * w * 0.7} {y0 + h * 0.3} {x + a * 0.5 + d * w * 0.05} {y0 + h * 0.72}Q{x + a * 0.4 + d * w * 0.1} {y1 - 3} {x + a * 0.9 + d * w * 0.62} {y1 - 1.6}Q{x + a + d * w * 0.5} {y1} {x + d * w * 0.5} {y1}Q{x - a * 0.9 + d * w * 0.1} {y1} {x - a * 0.6 - d * w * 0.05} {y1 - h * 0.2}Q{x - a * 0.7 + d * w * 0.75} {y0 + h * 0.36} {x - a} {y0}Z', m, v + 0.06, grain=90)
        else:
            L.shape(f'M{x - a} {y0}H{x + a}V{y1}H{x - a}Z', m, v + 0.06, grain=90, form='column')
            for y in (y0 + 5, y1 - (9 if foot else 4)):
                L.shape(rect(x - a - 0.7, y, w + 1.4, 2.2), m, v + 0.2, line=0.35, form='roll')
        if knob_:
            L.shape(oval(x, y0 - 1.6, a * 1.15, a * 1.15), m, 0.66, form='dome', line=0.45)


def rail(L, S, x, y, w, h, v=0.55, bow=0):
    """a level piece between two posts; bow: its middle is that much higher"""
    n, m = S['n'], S['wood']
    if n == 'driftwood':
        a, b = (float(L.r.uniform(-0.8, 0.8)) for _ in 'ab')
        L.shape(f'M{x} {y + 0.6 + a}Q{x + w * 0.4} {y - bow + b} {x + w} {y + 0.4}V{y + h - 0.4}Q{x + w * 0.6} {y + h - bow - b * 0.6} {x} {y + h + a}Z', m, v, form='roll', reach=18)
        grain(L, x, y - bow * 0.5, w, h, m, 0.8)
    elif n == 'captain':
        L.shape(rect(x, y, w, h), m, v, reach=20, grain=0)
        L.stroke(f'M{x + 0.8} {y + h / 2}H{x + w - 0.8}', 'gold', 0.6, 0.5, 0.75, False)
    else:
        L.shape(f'M{x} {y + 1}Q{x + w / 2} {y - bow * 1.6 + 1} {x + w} {y + 1}V{y + h}' + ''.join(f'Q{x + w - (i + 0.5) * w / 3} {y + h - 2.6 - bow * 0.8} {x + w - (i + 1) * w / 3} {y + h - (0 if i == 2 else bow * 0.6)}' for i in range(3)) + 'Z', m, v + 0.05, grain=0)


def board(L, S, x, y, w, h=5, v=0.62):
    """the top of a table, a seat, a shelf: its upper face and its edge"""
    n, m = S['n'], S['top']
    if n == 'driftwood':
        k = 3
        for i in range(k):  # three old planks, their ends uneven
            a, b = (float(L.r.uniform(-1.4, 1.2)) for _ in 'ab')
            t = [0, 0.32, 0.58, 1][i : i + 2]
            plank(L, x + a + (1.6 - i * 0.8), y + h * t[0], w + b - a - 3.2 + i * 1.6, h * (t[1] - t[0]) + 0.3, m, v + 0.1 - 0.13 * i, line=0.4)
        return
    L.shape(f'M{x + 3} {y}H{x + w - 3}L{x + w} {y + h * 0.46}H{x}Z', m, v + 0.14, grain=0, reach=20, line=0.35)
    if n == 'captain':
        plank(L, x, y + h * 0.42, w, h * 0.58, m, v - 0.06, line=0.45)
        for q in (x - 0.5, x + w - 5):
            L.shape(rect(q, y + h * 0.36, 5.5, h * 0.7), 'brass', 0.58, line=0.35)
            L.shape(oval(q + 2.7, y + h * 0.7, 0.6, 0.6), 'brass', 0.95, line=0.2)
    else:
        L.shape(f'M{x} {y + h * 0.42}H{x + w}V{y + h * 0.8}Q{x + w} {y + h} {x + w - 2} {y + h}H{x + 2}Q{x} {y + h} {x} {y + h * 0.8}Z', m, v - 0.05, grain=0, form='roll', line=0.45)


def heart(L, x, y, k, m='red_cloth', v=0.56):
    L.shape(f'M{x} {y + 3 * k}C{x - 4 * k} {y} {x - 3 * k} {y - 3.4 * k} {x} {y - 1.2 * k}C{x + 3 * k} {y - 3.4 * k} {x + 4 * k} {y} {x} {y + 3 * k}Z', m, v, line=0.25)


def posy(L, x, y, k=1.0, m='radish'):
    """a small painted flower with two leaves"""
    for s in (-1, 1):
        L.stroke(f'M{x} {y + 1}Q{x + s * 3 * k} {y + 2.6 * k} {x + s * 6 * k} {y + 1.4 * k}', 'leaf_green', 0.45, 0.7 * k, 0.9)
        leaf(L, x + s * 3 * k, y + 1.9 * k, 3.4 * k, s * 60, 'leaf_green', 0.5, 0.4)
    for i in range(5):
        L.shape(oval(x + math.cos(i * 1.257 - 1.57) * 1.7 * k, y + math.sin(i * 1.257 - 1.57) * 1.7 * k, 1.4 * k, 1.4 * k), m, 0.6, line=0.2)
    L.shape(oval(x, y, 1.1 * k, 1.1 * k), 'yellow', 0.7, line=0.15)


def front(L, S, x, y, w, h, kind='drawer', side=1):
    """a drawer or a door"""
    n, m = S['n'], S['wood']
    if n == 'driftwood':
        k = max(1, round((h if kind == 'drawer' else w) / 7))
        for i in range(k):
            a = (x, y + i * h / k, w, h / k) if kind == 'drawer' else (x + i * w / k, y, w / k, h)
            plank(L, *a, m, 0.52 + 0.06 * (i % 2), line=0.4)
        if kind == 'door':
            for q in (y + 4, y + h - 7):
                plank(L, x + 1, q, w - 2, 3, m, 0.66, line=0.35)
        X, Y = (x + w / 2, y + h / 2) if kind == 'drawer' else (x + w / 2 + side * (w / 2 - 3.4), y + h * 0.48)
        L.shade(oval(X - 0.6, Y + 1.4, 2.6, 1.6), 0.8, 0.5)
        L.stroke(f'M{X - 2.6} {Y - 0.6}Q{X} {Y + 3.4} {X + 2.6} {Y - 0.6}', 'ink', 0.4, 2, 0.8, False)
        L.stroke(f'M{X - 2.6} {Y - 0.6}Q{X} {Y + 3.4} {X + 2.6} {Y - 0.6}', 'rope', 0.7, 1.3, 1, False)
    if n == 'captain':
        plank(L, x, y, w, h, m, 0.5, veins=False, line=0.4)
        plank(L, x + 1.8, y + 1.8, w - 3.6, h - 3.6, S['top'], 0.5, line=0.3)
        for a in (x + 0.3, x + w - 3.1):
            for b in (y + 0.3, y + h - 3.1):
                L.shape(rect(a, b, 2.8, 2.8), 'brass', 0.58, line=0.25)
        X, Y = (x + w / 2, y + h / 2) if kind == 'drawer' else (x + w / 2 + side * (w / 2 - 5), y + h * 0.46)
        L.shape(rect(X - 3.2, Y - 1.9, 6.4, 3.8), 'brass', 0.46, line=0.35)
        L.stroke(f'M{X - 2} {Y}Q{X} {Y + 2.8} {X + 2} {Y}', 'brass', 0.98, 0.9, 1, False)
    if n == 'cottage':
        L.shape(rect(x, y, w, h), m, 0.58, grain=0, line=0.4)
        i = 2
        L.shape(f'M{x + i} {y + i + 1.6}Q{x + i + 1.6} {y + i + 1.6} {x + i + 1.6} {y + i}H{x + w - i - 1.6}Q{x + w - i - 1.6} {y + i + 1.6} {x + w - i} {y + i + 1.6}V{y + h - i - 1.6}Q{x + w - i - 1.6} {y + h - i - 1.6} {x + w - i - 1.6} {y + h - i}H{x + i + 1.6}Q{x + i + 1.6} {y + h - i - 1.6} {x + i} {y + h - i - 1.6}Z', S['second'], 0.72, line=0.3, a=0.5)
        if kind == 'door' and h > 16:
            posy(L, x + w / 2, y + h * 0.42, min(1.3, w / 17))
        X, Y = (x + w / 2, y + h / 2) if kind == 'drawer' else (x + w / 2 + side * (w / 2 - 3.6), y + h * 0.62)
        L.shade(oval(X - 0.7, Y + 1.1, 1.6, 1.5), 0.7, 0.45)
        L.shape(oval(X, Y, 1.6, 1.6), 'red_cloth', 0.6, form='dome', line=0.3)


def cloth(L, S, d, x, w, y, v=0.6, folds=()):
    """a cushion or a cover in the stuff of the style: striped canvas, buttoned leather, flowered cotton"""
    n = S['n']
    L.shape(d, S['cloth'], v, grain=0, folds=list(folds))
    k = L.mask(d)
    if n == 'driftwood':
        for q in np.arange(x + 3, x + w, 7):
            L.shape(rect(q, y - 30, 2.2, 60), S['second'], 0.66, line=0, clip=k, a=0.9)
    if n == 'captain':
        for q in np.arange(x + 3.4, x + w - 1, 5):
            L.shape(oval(q, y, 0.8, 0.8), 'brass', 0.7, line=0.25)
    if n == 'cottage':
        r = np.random.default_rng(4)
        for i, q in enumerate(np.arange(x + 3, x + w - 1, 6)):
            z = y + (1.4 if i % 2 else -1.2)
            for t in range(5):
                L.shape(oval(q + math.cos(t * 1.257) * 1, z + math.sin(t * 1.257) * 0.9, 0.8, 0.8), 'chalk', 0.8, line=0, clip=k)
            L.shape(oval(q, z, 0.6, 0.6), 'red_cloth', 0.6, line=0, clip=k)


# ---------- the pieces: the same size and the same height of seat as the first ones ----------
PIECES = {}


def piece(n, w, h, floor=None, seed=3):
    def g(f):
        PIECES[n] = (w, h, floor, seed, f)
        return f

    return g


@piece('chair', 39, 64, (19.5, 63.5, 17, 2))
def _(L, S):
    n = S['n']
    for x in (9, 30):
        post(L, S, x, 40, 60, 4, 0.36)  # far legs
    for x, s in ((5.5, -1), (33.5, 1)):
        post(L, S, x, 5, 42, 4.6, 0.5, 0, False, True)
        post(L, S, x, 41, 63.5, 4.8, 0.54, s)
    if n == 'driftwood':
        rail(L, S, 6, 8, 27, 5, bow=1.6)
        for i, x in enumerate((11.5, 19.5, 27.5)):
            post(L, S, x, 12, 38, 3.2, 0.52, 0, False)
        for x in (5.5, 33.5):
            lash(L, x, 11, 5.4)
        rail(L, S, 6, 52, 27, 3)
    if n == 'captain':
        rail(L, S, 7.5, 7, 24, 5)
        rail(L, S, 7.5, 29, 24, 3.6)
        for x in (12, 19.5, 27):  # slats like the spokes of a wheel
            L.shape(rect(x - 1.2, 12, 2.4, 17), S['wood'], 0.56, form='column', line=0.35)
        L.shape(oval(19.5, 20.5, 4.6, 4.6), 'brass', 0.56, form='dome', line=0.4)
        L.shape(oval(19.5, 20.5, 2.9, 2.9), S['wood'], 0.4, line=0.3)
        L.shape(oval(19.5, 20.5, 1, 1), 'brass', 0.8, line=0.2)
        rail(L, S, 7, 53, 25, 2.6)
    if n == 'cottage':
        L.shape('M7.500 34V11Q8 6 13 7Q19.500 -1 26 7Q31 6 31.500 11V34Z', S['wood'], 0.56)
        L.shade('M9 32V13Q19.500 3 30 13V32Z', 2, 0.16)
        heart(L, 19.500, 13, 1.25, 'soil', 0.3)
        posy(L, 19.500, 24, 1.25)
    L.shape('M2 40H37V44H2Z', S['wood'], 0.5, grain=0)
    cloth(L, S, 'M2.500 40Q1 35.800 6 35.800H33Q38 35.800 36.500 40Q19.500 42.500 2.500 40Z', 2, 35, 38.4, folds=[('M5 39.500Q19 41 34 39.500', 1.4, -0.2)])
    if n == 'cottage':
        L.shape('M2 42.500H37V45Q32.600 49 28.200 45.500Q23.900 49 19.500 45.500Q15.100 49 10.800 45.500Q6.400 49 2 45Z', S['wood'], 0.62, line=0.4)
    L.shade('M4 44H35V47H4Z', 1.2, 0.4)


@piece('stool', 34, 30, (17, 29.5, 14, 2))
def _(L, S):
    n = S['n']
    for x in (12, 22):
        post(L, S, x, 6, 26, 3.4, 0.34)
    for x, s in ((6.500, -1), (27.500, 1)):
        post(L, S, x, 6, 29.6, 4.4, 0.52, s)
    if n != 'cottage':
        rail(L, S, 7, 18, 20, 2.8)
    if n == 'driftwood':
        [lash(L, x, 19.4, 5) for x in (6.6, 27.6)]
        L.shape('M1 4Q0 1.200 9 0.900Q20 0 31 1.200Q34.500 2 33 5.500Q32 8.400 17 8.400Q2 8.600 1 4Z', 'driftwood', 0.52, form='roll')
        for i in range(3):  # a slice of a trunk: its rings
            L.stroke(oval(16.500, 3.600, 13 - i * 4, 2.3 - i * 0.65), 'walnut', 0.45, 0.4, 0.6, False)
    elif n == 'captain':
        cloth(L, S, 'M1 6Q0 1 6 0.900H28Q34 1 33 6Q17 8 1 6Z', 1, 32, 5.6, 0.56)
        L.shape(rect(1.4, 6.2, 31.2, 2.8), S['wood'], 0.5, line=0.4)
    else:
        board(L, S, 1, 0.6, 32, 5.6)
        L.shape('M3 6H31V8Q26.300 12 21.700 8.600Q17 12 12.300 8.600Q7.700 12 3 8Z', S['wood'], 0.62, line=0.4)


@piece('table', 90, 46, (45, 45.5, 36, 2.4))
def _(L, S):
    n = S['n']
    if n == 'driftwood':  # crossed branches
        for a, b, v in ((22, 34, 0.42), (68, 56, 0.42), (12, 30, 0.54), (78, 60, 0.54)):
            s = 1 if b > a else -1
            L.shape(f'M{b + s * 6} 7L{b + s * 11} 7L{a + 3} 45.500H{a - 3}Z', 'driftwood', v, grain=66 * -s, reach=16, form='column')
        rail(L, S, 20, 31, 50, 4)
        [lash(L, x, 32, 7) for x in (24, 66)]
    elif n == 'captain':
        for x in (20, 70):
            post(L, S, x, 8, 42, 4.6, 0.34)
        rail(L, S, 13, 36, 64, 3)
        for x, s in ((10, -1), (80, 1)):
            post(L, S, x, 8, 45.6, 6.6, 0.52, s)
        plank(L, 7, 7, 76, 8.6, S['wood'], 0.46, veins=False)
        front(L, S, 32, 7.8, 26, 7)
    else:
        for x, s in ((20, -1), (70, 1)):
            post(L, S, x, 8, 41, 4.4, 0.4, s)
        for x, s in ((10, -1), (80, 1)):
            post(L, S, x, 8, 45.6, 6.4, 0.54, s)
        L.shape('M6 6H84V12' + ''.join(f'Q{84 - (i + 0.5) * 13} {18} {84 - (i + 1) * 13} 12' for i in range(6)) + 'Z', S['wood'], 0.62)
        posy(L, 45, 10.500, 1)
    L.shade(rect(6, 7, 78, 3), 1.4, 0.5)
    board(L, S, 1, 0.6, 88, 7)


@piece('desk', 78, 38, (39, 37.4, 35, 2.4))
def _(L, S):
    n = S['n']
    for x in (13, 65):
        post(L, S, x, 8, 34, 4, 0.34)
    for x, s in ((6, -1), (72, 1)):
        post(L, S, x, 7, 37.4, 5.6, 0.52, s)
    if n == 'captain':  # drawers on both sides, down to the knee
        for x in (4.500, 53.500):
            plank(L, x, 7, 20, 24, S['wood'], 0.44, veins=False)
            for i in range(3):
                front(L, S, x + 1, 8.2 + i * 7.4, 18, 7)
        front(L, S, 26, 8, 26, 7)
    else:
        plank(L, 5, 7, 68, 10.6, S['wood'], 0.46, veins=False)
        for i in range(3):
            front(L, S, 7.4 + i * 21.4, 8, 20.4, 8.8)
        if n == 'cottage':
            L.shape('M5 17H73V18' + ''.join(f'Q{73 - (i + 0.5) * 13.6} 23 {73 - (i + 1) * 13.6} 18' for i in range(5)) + 'Z', S['wood'], 0.6, line=0.4)
        else:
            [lash(L, x, 19.500, 6) for x in (6, 72)]
    L.shade(rect(4, 7, 70, 3), 1.4, 0.5)
    board(L, S, 1, 0.6, 76, 6.6)


@piece('nightstand', 57, 44, (28.5, 43.4, 26, 2.4))
def _(L, S):
    n = S['n']
    foot = 8 if n == 'cottage' else 6
    for x, s in ((7, -1), (50, 1)):
        post(L, S, x, 34, 43.6, 5, 0.46, s)
    plank(L, 3, 5, 51, 38 - foot, S['wood'], 0.44, veins=False)
    k = (35 - foot) / 2
    if n == 'driftwood':
        L.shape(rect(6.500, 8, 44, k), 'walnut', 0.2, line=0.35)
        book_row(L, 9, 7.4 + k, 24, k - 2, 1)
        L.shape(f'M37 {7.4 + k}Q35 {k - 1} 41 {k - 1.6}T46 {7.4 + k}Z', 'shell', 0.6, form='dome', line=0.4)
        for t in (38.500, 41, 43.500):
            L.stroke(f'M41.500 {7 + k}L{t} {k - 0.4}', 'shell', 0.2, 0.4, 0.8)
        front(L, S, 6, 8.6 + k, 45, k)
        [lash(L, x, 9.5, 4) for x in (4.8, 52.2)]
    else:
        for i in range(2):
            front(L, S, 6, 7.2 + i * k, 45, k - 0.8)
    if n == 'cottage':
        L.shape('M4 35H53V37' + ''.join(f'Q{53 - (i + 0.5) * 12.250} 42 {53 - (i + 1) * 12.250} 37' for i in range(4)) + 'Z', S['wood'], 0.62, line=0.4)
    L.shade(rect(4, 6, 49, 3), 1.4, 0.5)
    board(L, S, 0.6, 0.6, 55.8, 6)


@piece('bookcase', 70, 121, (35, 120.4, 33, 2.4), seed=12)
def _(L, S):
    n, m = S['n'], S['wood']
    top = 13 if n != 'driftwood' else 8
    for x, s in ((8, -1), (62, 1)):
        post(L, S, x, 108, 120.4, 6, 0.46, s)
    plank(L, 3, top, 64, 103 - (top - 8), m, 0.42, veins=False)
    L.shape(rect(7, top + 3, 56, 72), 'walnut' if n == 'driftwood' else S['second'] if n == 'cottage' else m, 0.2 if n != 'cottage' else 0.42, line=0.35, grain=90)
    L.shade(f'M7 {top + 3}H63V{top + 75}H60V{top + 9}H7Z', 2.4, 0.55)
    for i in range(3):
        y = top + 26 + i * 24
        if n == 'driftwood' and i == 1:  # a ship in a bottle between the books
            book_row(L, 9, y, 18, 17, 1)
            L.shape(f'M31 {y - 1}V{y - 9}Q31 {y - 12} 35 {y - 12}H50Q54 {y - 11} 55 {y - 8}H60V{y - 4}H55Q54 {y - 1} 50 {y - 0.4}H33Q31 {y - 0.4} 31 {y - 1}Z', 'glaze', 0.7, form='roll', line=0.45, a=0.8)
            L.shape(f'M37 {y - 3.4}H48L46 {y - 1.4}H39Z', 'red_cloth', 0.5, line=0.3)
            L.shape(f'M42.500 {y - 10.4}L47 {y - 4.4}H42.500Z', 'chalk', 0.8, line=0.25)
        elif n == 'captain' and i == 0:
            book_row(L, 9, y, 22, 17, 1)
            L.shape(oval(47, y - 9, 7, 7), 'brass', 0.54, form='dome', line=0.45)
            L.shape(oval(47, y - 9, 5, 5), 'paper', 0.72, line=0.3)
            L.shape(f'M47 {y - 13.400}L48.400 {y - 9}L47 {y - 4.600}L45.600 {y - 9}Z', 'red_cloth', 0.55, line=0.25)
            plank(L, 41, y - 2.4, 12, 2.4, m, 0.6, veins=False, line=0.35)
        elif n == 'cottage' and i == 0:
            for j, (q, c) in enumerate(((9, 'red_cloth'), (22, 'blue'), (35, 'yellow'), (48, 'glaze'))):  # plates on their edge
                L.shape(oval(q + 6, y - 6.500, 6, 6.500), 'chalk', 0.7, form='dome', line=0.4)
                L.stroke(oval(q + 6, y - 6.500, 4.2, 4.6), c, 0.5, 1.1, 0.9, False)
        else:
            book_row(L, 9, y, 52, 17, (0.95, 0.8, 0.92)[i])
        if n == 'cottage':  # a scalloped edge on every shelf
            L.shape(f'M6 {y}H64V{y + 3}' + ''.join(f'Q{64 - (j + 0.5) * 9.667} {y + 7} {64 - (j + 1) * 9.667} {y + 3}' for j in range(6)) + 'Z', m, 0.66, line=0.4)
        else:
            rail(L, S, 5, y, 60, 3.6, 0.6)
    y = top + 79
    for i in range(2):
        front(L, S, 6 + i * 29.2, y, 28.6, 107 - y, 'door', 1 if i == 0 else -1)
    for x in (4.500, 65.500):
        if n == 'driftwood':
            post(L, S, x, 8, 111, 5, 0.46 if x < 9 else 0.62, 0, False)
            [lash(L, x, q, 5.4) for q in (15, 104)]
        elif n == 'captain':
            L.shape(rect(x - 2.4, top, 4.8, 96), m, 0.54, form='column', grain=90)
            [L.shape(rect(x - 2.9, q, 5.8, 3), 'brass', 0.58, line=0.35) for q in (top + 3, top + 48, top + 90)]
    if n == 'captain':
        L.shape('M4 12Q18 11 24 5Q35 -3 46 5Q52 11 66 12Z', m, 0.56)
        L.shape(oval(35, 6.600, 3, 3), 'brass', 0.6, form='dome', line=0.4)
    if n == 'cottage':
        L.shape('M4 12Q8 4 16 7Q24 -3 35 1Q46 -3 54 7Q62 4 66 12Z', m, 0.6)
        heart(L, 35, 7, 1.2)
        for s in (-1, 1):
            leaf(L, 35 + s * 5, 8, 7, s * 74, 'leaf_green', 0.5)
    L.shade(rect(4, top, 62, 4), 1.6, 0.55)
    board(L, S, 0.8, top - 5, 68.4, 6)


@piece('bench', 97, 48, (48, 47.4, 43, 2.4))
def _(L, S):
    n = S['n']
    for x in (18, 79):
        post(L, S, x, 28, 44, 4.4, 0.36)
    for x, s in ((8, -1), (89, 1)):
        post(L, S, x, 4, 30, 5, 0.5, 0, False, True)
        post(L, S, x, 28, 47.6, 5.4, 0.54, s)
    if n == 'driftwood':
        rail(L, S, 6, 5, 85, 5, bow=2)
        rail(L, S, 6, 14, 85, 5, bow=-1)
        [lash(L, x, y, 6) for x in (8, 89) for y in (8, 17)]
    if n == 'captain':
        rail(L, S, 10, 4, 77, 4)
        rail(L, S, 10, 18, 77, 3)
        for i in range(6):  # crossed slats
            x = 11 + i * 12.500
            L.stroke(f'M{x} 9L{x + 12} 18M{x + 12} 9L{x} 18', 'ink', 0.3, 2.6, 0.8, False)
            L.stroke(f'M{x} 9L{x + 12} 18M{x + 12} 9L{x} 18', S['wood'], 0.62, 1.8, 1, False)
            L.shape(oval(x + 6, 13.500, 1.2, 1.2), 'brass', 0.7, line=0.25)
    if n == 'cottage':
        L.shape('M9 25V9' + ''.join(f'Q{9 + (i + 0.5) * 19.750} -4 {9 + (i + 1) * 19.750} 9' for i in range(4)) + 'V25Z', S['wood'], 0.57)
        for i in range(4):
            x = 9 + (i + 0.5) * 19.750
            heart(L, x, 9.500, 1, 'soil', 0.3) if i % 2 else posy(L, x, 10.500, 1.1)
            L.stroke(f'M{x + 9.900} 11V24', S['wood'], 0.1, 0.6, 0.7, False) if i < 3 else None
    cloth(L, S, 'M4 28Q2 23.400 7 23.400H90Q95 23.400 93 28Q48 30 4 28Z', 3, 91, 26, folds=[('M8 27Q48 28.500 89 27', 1.4, -0.16)])
    board(L, S, 1, 26.6, 95, 5.6)
    if n == 'cottage':
        L.shape('M4 32H93V33.500' + ''.join(f'Q{93 - (i + 0.5) * 12.714} 39 {93 - (i + 1) * 12.714} 33.500' for i in range(7)) + 'Z', S['wood'], 0.6, line=0.4)
    else:
        rail(L, S, 10, 38, 77, 3)
    L.shade(rect(6, 32, 85, 3), 1.2, 0.45)


@piece('bed', 138, 76, (69, 75, 66, 3))
def _(L, S):
    n, m = S['n'], S['wood']
    post(L, S, 9, 30, 72, 5, 0.38)
    # headboard, seen from the side it leans on
    if n == 'driftwood':
        for i, y in enumerate((10, 20, 30, 40)):
            rail(L, S, 108, y, 17, 7, 0.44)
    elif n == 'captain':
        L.shape('M110 11H125V58H110Z', m, 0.42, grain=90)
        L.shape('M112.500 15H122.500V40H112.500Z', S['cloth'], 0.42, line=0.35)
        [L.shape(oval(x, y, 0.8, 0.8), 'brass', 0.7, line=0.2) for x in (115, 120) for y in (20, 27, 34)]
    else:
        L.shape('M109 58V16Q110 5 117 9Q121 3 126 8V58Z', m, 0.46, grain=90)
        heart(L, 117, 18, 1.1)
    L.shape('M10 48Q8 36 18 33L112 30Q118 32 119 44V60H10Z', 'linen', 0.5, folds=[('M12 50H118', 3, -0.16)])
    rail(L, S, 8, 58, 116, 9, 0.52)
    L.shade('M8 57H124V61H8Z', 1.6, 0.6)
    L.shape(hewn('M81.400 43.600L84.600 37L83.600 30L82.600 25.400L89 26.400L96 24L104 23.600L111 25L117.600 23.800L115.600 30L117 37L118.600 44.400L111 43.400L104 45.600L96 45L88 44.200Z', 0.1, 0.3, 4), 'linen', 0.72, form='dome', folds=[('M88 41Q98 36 112 40', 1.6, -0.2), ('M92 29Q96 33 95 38', 1.4, -0.16), ('M90 33Q98 28 108 31', 3, 0.12)])
    if n == 'cottage':  # a second, small cushion
        L.shape('M80 42Q78 33 84 32Q92 29 97 33Q99 40 96 44Q88 47 80 42Z', 'red_cloth', 0.6, form='dome')
        posy(L, 88, 37.500, 0.8, 'chalk')
    L.shade('M78 38Q90 48 116 44V49H78Z', 2.4, 0.42)
    q = 'M10 46C9 38 14 33 24 32C44 28 66 29 84 31C92 32 95 38 94 47C95 54 93 60 95 65C90 68 86 63 80 65C72 68 66 64 58 66C48 69 42 64 32 66C24 68 18 64 12 66C10 60 11 52 10 46Z'
    k = L.mask(q)
    F = [('M26 45Q24 56 27 66', 2, -0.32), ('M44 46Q46 57 43 66', 2.4, -0.3), ('M62 46Q60 58 63 66', 2, -0.32), ('M80 46Q82 56 79 65', 2.2, -0.3), ('M34 47Q33 58 36 65', 2, 0.2), ('M53 47Q54 58 52 66', 2, 0.2), ('M71 47Q70 58 73 65', 2, 0.2), ('M12 44Q50 40 93 44', 3.4, 0.26)]
    L.shape(q, S['cloth'], 0.55, folds=F, grain=80, reach=6)
    if n == 'driftwood':  # a knitted blanket: bands across
        for i, (y, h, c) in enumerate(((36, 3, 'canvas'), (41, 2, 'chalk'), (50, 4, 'canvas'), (57, 2, 'chalk'))):
            L.shape(f'M8 {y + 2}Q50 {y - 3} 97 {y + 1}V{y + h + 1}Q50 {y + h - 3} 8 {y + h + 2}Z', c, 0.6, folds=F, line=0, clip=k, a=0.92)
        for x in range(12, 95, 3):
            L.stroke(f'M{x} 64V69', 'canvas', 0.7, 0.8, 0.9)
    if n == 'captain':  # a smooth cover with a gold hem and a compass rose
        L.stroke('M12 61Q50 60 94 60.500', 'gold', 0.6, 1.8, 0.95, False)
        L.stroke('M12 57.600Q50 56.600 94 57', 'gold', 0.6, 0.7, 0.9, False)
        for i in range(8):
            a, r = i * math.pi / 4, 8.6 if i % 2 == 0 else 5
            P = [(46 + math.cos(a) * r, 46 + math.sin(a) * r * 0.8), (46 + math.cos(a + 0.35) * 2, 46 + math.sin(a + 0.35) * 1.7), (46, 46), (46 + math.cos(a - 0.35) * 2, 46 + math.sin(a - 0.35) * 1.7)]
            L.shape([np.float32(P)], 'gold', 0.66, line=0.25)
    if n == 'cottage':  # patchwork
        C = ('chalk', 'blossom', 'sage', 'cream', 'blossom', 'chalk', 'glaze')  # five pale colours that already live in the set
        for i in range(8):
            for j in range(4):
                x, y = 9 + i * 11, 29 + j * 10
                L.shape(f'M{x + (3 - j)} {y}H{x + 11 + (3 - j)}L{x + 11 + (2 - j)} {y + 10}H{x + (2 - j)}Z', C[(i * 3 + j * 5) % 7], 0.72, folds=F, line=0.2, clip=k)
    L.glow('M34 32Q60 28 88 32Q92 36 90 42Q66 34 40 38Z', 3, 0.3, clip=k)
    L.shape('M84 34C89 33 94 36 95 43C95 52 94 58 95 65C91 67 88 65 85 65C86 56 83 44 84 34Z', 'linen', 0.62, grain=90, folds=[('M89 38Q90 52 90 64', 1.6, -0.16)])
    post(L, S, 5.500, 33, 75, 6.6, 0.55, 0, True, True)
    post(L, S, 126.500, 8, 75, 7.6, 0.56, 0, True, True)
    if n == 'driftwood':
        [lash(L, x, 62, w) for x, w in ((5.500, 7.4), (126.500, 8.4))]
    L.shade('M10 67H122V69H10Z', 1.4, 0.4)


@piece('tablelamp', 28, 32)
def _(L, S, on=True):
    n = S['n']
    if n == 'driftwood':  # a glass float in a net, on a piece of wood
        plank(L, 6, 27.500, 16, 4, 'driftwood', 0.52)
        L.shape(oval(14, 17, 10, 10.600), 'gem' if on else 'glaze', 0.62, form='dome', line=0.5)
        if on:
            L.glow(oval(14.500, 18, 5.5, 6), 3, 0.95, '#fff0b0')
        k = L.mask(oval(14, 17, 10, 10.6))
        for s in (-1, 1):
            for i in range(-4, 5):
                z = L.mask(f'M{14 + i * 5 - 0.4} 5L{14 + i * 5 + s * 14 - 0.4} 29H{14 + i * 5 + s * 14 + 0.4}L{14 + i * 5 + 0.4} 5Z') * k
                L.shape(rect(3, 5, 22, 24), 'rope', 0.6, line=0, clip=z)
        L.stroke('M11 7Q14 1 17 7', 'rope', 0.6, 1.4, 1, False)
        lash(L, 14, 7, 5, 3)
    if n == 'captain':  # a ship's lamp: brass, with a guard round the glass
        L.shape('M5 31.500V28.500Q14 25.500 23 28.500V31.500Z', 'brass', 0.5, form='column', line=0.45)
        L.shape(rect(7, 10, 14, 18), 'lampshade', 0.56 if on else 0.4, form='column', line=0.45)
        if on:
            L.shape('M14 14Q17.500 20 14 24.500Q10.500 20 14 14Z', 'fire', 0.7, line=0.2)
        for x in (7, 11.5, 16.500, 21):
            L.shape(rect(x - 0.6, 9, 1.2, 19.500), 'brass', 0.6, line=0.25)
        L.shape(rect(6, 18, 16, 1.4), 'brass', 0.66, line=0.25)
        L.shape('M4 10Q6 4 14 3.500T24 10Z', 'brass', 0.56, form='dome', line=0.45)
        L.stroke('M9 5Q14 -3 19 5', 'brass', 0.4, 1.3, 1, False)
    if n == 'cottage':  # a teapot with a flowered shade
        L.shape('M8 24Q7 18 14 18T20 24Q20 30.500 14 31T8 24Z', 'glaze', 0.62, form='dome')
        bent(L, 'M20 23Q24 23 25 19.500', 'glaze', 1.7, 0.6)
        bent(L, 'M8 21.500Q3.500 21 4.500 25T8.500 27.500', 'glaze', 1.4, 0.6)
        posy(L, 14, 24.500, 0.8)
        L.shape(rect(13, 14, 2, 5), 'brass', 0.5, line=0.3)
        L.shape('M9 2H19L25 14' + ''.join(f'Q{25 - (i + 0.5) * 4.4} 17.400 {25 - (i + 1) * 4.4} 14' for i in range(5)) + 'Z', 'lampshade', 0.6, form='column', line=0.45)
        for x, y in ((11, 7), (16.500, 5), (20, 10), (9, 12), (15, 12)):
            for t in range(5):
                L.shape(oval(x + math.cos(t * 1.257) * 0.9, y + math.sin(t * 1.257) * 0.9, 0.7, 0.7), 'radish', 0.6, line=0)


@piece('rug', 106, 14)
def _(L, S):
    n, U = S['n'], lambda a, b: float(L.r.uniform(a, b))
    if n == 'driftwood':  # braided from rope: an oval, coil in coil
        for i in range(6):
            a, b = 52 - i * 8.2, 6.4 - i * 1.02
            L.shape(oval(53, 7, a, b), ('rope', 'blue')[i % 3 == 1], 0.56 + 0.05 * (i % 2), line=0.35, grain=0, reach=4, texture=0.1)
            for t in np.arange(0, 6.28, 0.13 + i * 0.02):
                L.stroke(f'M{53 + math.cos(t) * a * 0.985} {7 + math.sin(t) * b * 0.97}L{53 + math.cos(t + 0.05) * (a - 6)} {7 + math.sin(t + 0.05) * (b - 0.8)}', 'rope', 0.15, 0.4, 0.5, False)
    if n == 'captain':  # a long runner with a compass
        L.shape('M9 1H97L105 13H1Z', 'red_cloth', 0.42, line=0.45, grain=0)
        L.shape('M13 2.400H93L99.500 11.600H6.500Z', 'gold', 0.6, line=0.2)
        L.shape('M15 3.200H91L96.700 10.800H9.300Z', 'blue', 0.36, line=0.2)
        for x in (24, 38, 68, 82):
            L.shape(f'M{x} 4.200L{x + 5} 7L{x} 9.800L{x - 5} 7Z', 'gold', 0.62, line=0.2)
            L.shape(f'M{x} 5.600L{x + 2.4} 7L{x} 8.400L{x - 2.4} 7Z', 'red_cloth', 0.5, line=0)
        for i in range(8):
            a, r = i * math.pi / 4, (9, 3.6) if i % 2 == 0 else (5, 2)
            L.shape([np.float32([(53 + math.cos(a) * r[0], 7 + math.sin(a) * r[1]), (53 + math.cos(a + 0.4) * 2.4, 7 + math.sin(a + 0.4)), (53, 7), (53 + math.cos(a - 0.4) * 2.4, 7 + math.sin(a - 0.4))])], 'cream', 0.7, line=0.15)
        for x in range(2, 105, 3):
            L.stroke(f'M{x} 12.800V14', 'gold', 0.7, 0.8, 1, False)
    if n == 'cottage':  # a meadow: scalloped, with flowers in it
        d = 'M9 2.600' + ''.join(f'Q{9 + (i + 0.5) * 8.8} -0.800 {9 + (i + 1) * 8.8} 2.600' for i in range(10)) + 'L104 11' + ''.join(f'Q{104 - (i + 0.5) * 10.2} 15.600 {104 - (i + 1) * 10.2} 11' for i in range(10)) + 'Z'
        L.shape(d, 'chalk', 0.62, line=0.45)
        L.shape('M12 3.400H94L100.500 10.600H5.500Z', 'sage', 0.6, line=0.25)
        for i in range(9):
            x, y, c = 13 + i * 10, 5.4 + (i % 2) * 3, ('radish', 'chalk', 'yellow')[i % 3]
            for s in (-1, 1):
                L.shape(oval(x + s * 3.4, y + 0.5, 2, 0.6), 'green', 0.42, line=0, turn=(s * 14, x, y))
            for t in range(5):
                L.shape(oval(x + math.cos(t * 1.257) * 1.7, y + math.sin(t * 1.257) * 0.9, 1.3, 0.75), c, 0.62, line=0.15)
            L.shape(oval(x, y, 0.9, 0.5), 'yellow' if c != 'yellow' else 'red_cloth', 0.7, line=0)


def lit(f, S, w, h):
    """a large piece is a little lighter towards the light, as a whole"""

    def g(L):
        f(L, S)
        if w > 50 and h > 30:
            k = (L.a > 0.5).astype(np.float32)
            L.glow(f'M{w * 0.6} {-2}H{w + 4}V{h * 0.7}Z', w * 0.14, 0.17, '#ffe9b0', k)
            L.shade(f'M-4 {h * 0.3}L{w * 0.4} {h + 2}H-4Z', w * 0.14, 0.17, clip=k)

    return g


for style, q in MANNERS.items():
    S_ = {**q, 'n': style}
    for n, (w, h, floor, seed, f) in PIECES.items():
        name = f'{n}_{style}'
        if n == 'tablelamp':
            lamp(name, w, h, None, True, seed)(lambda L, on, f=f, S=S_: f(L, S, on))
        else:
            thing(name, w, h, floor, n != 'rug', seed)(lit(f, S_, w, h))
