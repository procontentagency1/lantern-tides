"""ITEMS: icons of 32 x 32 units (96 px), with the same brush as the furniture and stronger colours, because they are seen small.
Bowls, seed packets, and leafy bunches are families: one row each. ORDER is the order on the sheet and must match ICONS in js/day.js.
"""

from things import *
from crops import tulip_head

ORDER = 'wood kelp scrap glass mushroom clam radish lettuce potato s_radish s_lettuce s_potato broth soup stew salad chowder coin star pip claw heart hollow axe log nut feather posy bottle map glassfin puffcod ribbon mossback eel wrasse sunsnapper ray bream grill pie rod pea tulip s_pea s_tulip peasoup'.split()


def item(n, floor=None, seed=3):
    return thing('i_' + n, 32, 32, floor, False, seed, 1.22)


# ---------- the harvest: drawn small on packets too, so these are plain functions ----------
def at(d, x, y, k):
    """a path made for the 32 x 32 icon, moved and scaled"""
    n = [0]

    def f(m):
        n[0] += 1
        return f'{float(m[0]) * k + (x if n[0] % 2 else y):.3f}'

    return re.sub(r'-?\d*\.?\d+', f, d)


def radish(L, x=0, y=0, k=1.0):
    for a, l, v in ((-34, 13, 0.42), (30, 13, 0.4), (-3, 15, 0.6)):
        leaf(L, x + 16 * k, y + 16 * k, l * k, a, 'leaf_green', v, 0.46)
    line = LINE if k > 0.7 else 0.35
    L.shape(
        at('M16 14.5C24 14 26 19 23.5 23.5C21.5 27 18 27.5 16.5 31.5C15 27.5 10.5 27 8.5 23.5C6 19 8 14 16 14.5Z', x, y, k),
        'radish',
        0.56,
        form='dome',
        grain=12,
        line=line,
    )
    L.stroke(at('M19 17.5Q22 17.6 22.6 20.6', x, y, k), 'radish', 1, 1.2 * k, 0.8)
    if k > 0.7:
        L.stroke('M10 22Q12 22.5 13 21.5M14 25Q16 25.5 17 24.8', 'radish', 0.1, 0.35, 0.5)


def lettuce(L, x=0, y=0, k=1.0):
    line = LINE if k > 0.7 else 0.35
    for d, v in (
        ('M15 28Q3 29 1.4 20Q1.6 14 6 15Q7 10 12 13Q15 20 15 28Z', 0.34),
        ('M17 28Q29 29 30.6 20Q30.4 14 26 15Q25 10 20 13Q17 20 17 28Z', 0.5),
    ):
        L.shape(at(d, x, y, k), 'leaf_green', v, line=line, grain=60)
    for d, v in (
        ('M16 29Q4 28 5 16Q6 9 11 9Q13 5 17 7Q18 18 16 29Z', 0.42),
        ('M16 29Q28 28 27 16Q26 9 21 9Q19 5 15 7Q14 18 16 29Z', 0.56),
    ):
        L.shape(at(d, x, y, k), 'lettuce', v, line=line, grain=80)
    L.shape(
        at('M16 29.4Q8.6 28 9 18Q10 9 16 8.6Q22 9 23 18Q23.4 28 16 29.4Z', x, y, k),
        'lettuce',
        0.66,
        form='dome',
        line=line,
        grain=85,
    )
    L.stroke(at('M16 28.6Q15.6 20 16 13', x, y, k), 'lettuce', 1, 1 * k, 0.9)
    for d in ('M16 23Q12.6 21 11.4 17', 'M16 23Q19.6 21 20.8 17', 'M16 18Q14 16.4 13.4 13.6', 'M16 18Q18 16.4 18.8 13.6'):
        L.stroke(at(d, x, y, k), 'lettuce', 1, 0.6 * k, 0.75)


def potato(L, x=0, y=0, k=1.0):
    line = LINE if k > 0.7 else 0.35
    for d, v in (
        ('M2 17Q2 8 11 7.6Q20 7 20.6 15Q20 24 11 24.6Q3 25 2 17Z', 0.5),
        ('M13 21Q13 13 21 12.6Q30 12.6 30.6 20Q30 28.4 21.6 28.8Q13.6 28.6 13 21Z', 0.58),
    ):
        L.shape(at(d, x, y, k), 'potato', v, form='dome', line=line, grain=20, mottle=0.09)
    for a, b in ((7, 14), (12, 19), (19, 20), (25, 17), (23, 24)):
        L.stroke(at(f'M{a} {b}Q{a + 1} {b + 1} {a + 2.4} {b + 0.4}', x, y, k), 'potato', 0.08, 0.7 * k, 0.75)


item('radish', (16, 30.5, 6, 1.2))(radish)
item('lettuce', (16, 29.4, 13, 1.6))(lettuce)
item('potato', (17, 28, 13, 1.6))(potato)

def pea(L, x=0, y=0, k=1.0):
    """two closed pods and an open one"""
    line = LINE if k > 0.7 else 0.35
    for d, v in (('M3 9Q12 3 22 9Q28 13 29.6 19Q20 20 12 15.6Q5 13 3 9Z', 0.42), ('M2 17Q8 12.6 17 16Q25 20 28 28Q18 29.4 10 25Q3.600 21 2 17Z', 0.56)):
        L.shape(at(d, x, y, k), 'lettuce', v, form='roll', line=line, grain=24)
    L.shape(at('M4.600 17.600Q10 15.600 16.400 18.400Q22.600 21.600 25.600 26.400Q18 26.400 11.400 23Q6.600 20.600 4.600 17.600Z', x, y, k), 'leaf_green', 0.4, line=0.2)
    for a, b, r in ((8.6, 18.8, 2), (12.8, 20.2, 2.5), (17.2, 22.4, 2.5), (21.2, 24.4, 2)):
        L.shape(oval(x + a * k, y + b * k, r * k, r * k), 'lettuce', 0.74, form='dome', line=line * 0.6)
    for d in ('M3 9Q1.600 6.600 3.600 4.600', 'M2 17Q0.800 14.600 2.600 12.800'):
        L.stroke(at(d, x, y, k), 'leaf_green', 0.45, 1.4 * k)


def tulip(L, x=0, y=0, k=1.0):
    """three in a bunch"""
    for a, b, q in ((8.6, 13, -1), (23.4, 12, 1), (16, 10, 0)):
        L.stroke(at(f'M{a} {b}Q{16 + q * 4} 22 {16 + q * 0.9} 30', x, y, k), 'leaf_green', 0.45, 1.5 * k)
    for a, l, v in ((-34, 15, 0.42), (32, 15, 0.52), (-8, 13, 0.6)):
        leaf(L, x + 16 * k, y + 30 * k, l * k, a, 'sage', v, 0.3, 'long')
    for a, b, q in ((8.6, 14, -14), (23.4, 13, 14), (16, 11.6, 0)):
        tulip_head(L, x + a * k, y + b * k, 5.4 * k, 'wisteria', q)


item('pea', (16, 29.4, 12, 1.5))(pea)
item('tulip', (16, 30.6, 7, 1.3))(tulip)


# ---------- seed packets ----------
PACKETS = {
    's_pea': ('sage', pea),
    's_tulip': ('wisteria', tulip),
    's_radish': ('red_cloth', radish), 's_lettuce': ('leaf_green', lettuce), 's_potato': ('yellow', potato)}


def packet(L, band, what):
    teeth = 'M6 4' + ''.join(f'L{6 + i * 1.25 + 0.6:.2f} 2.6L{6 + (i + 1) * 1.25:.2f} 4' for i in range(16)) + 'V30.6H6Z'
    L.shape(teeth, 'paper', 0.5, grain=90)
    L.shape(rect(6, 4.4, 20, 5), band, 0.58, line=0.3, grain=0)
    L.stroke('M9 6.9H23', 'cream', 0.9, 0.9, 0.85)
    L.shape(oval(16, 19.6, 8, 8), 'cream', 0.8, line=0.35)
    what(L, 8.2, 11.6, 0.49)
    L.stroke('M7 5V29.6', 'paper', 0.2, 0.5, 0.5, False)


for n, (band, what) in PACKETS.items():
    item(n, (16, 30.4, 10, 1.2))(lambda L, band=band, what=what: packet(L, band, what))

# ---------- bowls of soup ----------
# soup: the material of what is in the bowl;  bits: (x, y, size, material);  leaves: (x, y, turn)
BOWLS = {
    'broth': dict(
        bowl='teal',
        soup='lettuce',
        bits=[(21, 13.6, 1.8, 'cream'), (10, 13.4, 1.6, 'cream')],
        leaves=[(12, 15.6, 70), (17, 13.4, -66), (20, 16, 60)],
    ),
    'soup': dict(
        bowl='blue',
        soup='orange',
        bits=[(9.6, 13.8, 2.1, 'radish'), (15.6, 15.8, 2.2, 'radish'), (21, 13.4, 2.1, 'radish')],
        leaves=[(13, 13.4, 60), (18, 13.6, -50)],
    ),
    'peasoup': dict(
        bowl='yellow',
        soup='lettuce',
        bits=[(9.8, 13.6, 1.7, 'lettuce'), (13.4, 15.8, 1.7, 'lettuce'), (21.6, 13.8, 1.7, 'lettuce'), (17.6, 13, 1.9, 'cream')],
        leaves=[(20, 16, 60)],
    ),
    'stew': dict(
        bowl='blue',
        soup='copper',
        bits=[(10, 13.6, 2.2, 'cream'), (16, 15.6, 2.2, 'red_cloth'), (21.6, 13.6, 2.2, 'potato')],
        leaves=[(13.4, 16, 60), (18.4, 13, -60)],
    ),
    'chowder': dict(
        bowl='plum', soup='cream', bits=[(20.6, 13.8, 2, 'potato'), (16, 16, 2, 'potato')], leaves=[(23, 15.8, -60)], shell=True
    ),
}


def bowl(L, bowl, soup, bits, leaves, shell=False):
    L.shape('M2 14Q3 28 12 28.6H20Q29 28 30 14Z', bowl, 0.5, form='dome', grain=6)
    L.shape('M10.4 28H21.6L20.6 30.4H11.4Z', bowl, 0.4, line=0.4)
    L.stroke('M3.8 19.6Q16 25 28.2 19.6', 'cream', 0.9, 1.2, 0.9)
    L.shape(oval(16, 14, 14, 4.8), 'glaze', 0.78, line=0.4)
    L.shape(oval(16, 14.4, 12, 3.6), soup, 0.56, line=0.2, grain=0)
    for x, y, a in leaves:
        leaf(L, x, y, 4.4, a, 'leaf_green', 0.56, 0.4)
    for x, y, r, b in bits:
        L.shape(oval(x, y, r, r * 0.6), b, 0.66, form='dome', line=0.22)
    if shell:
        L.shape(
            'M9 15Q5 12.6 6.6 9.6Q9 6.4 12.6 8Q16 9.6 14 13.4Q12.4 15.6 9 15Z',
            'shell',
            0.6,
            form='dome',
            line=0.35,
            folds=[('M10.6 14.4L8 9.4M10.8 14.4L11 8.6M11 14.4L13.6 10.6', 0.6, -0.24)],
        )
    for d in ('M11 8Q9 5.6 11.5 3.8T11 0.6', 'M17 7.6Q15 5 17.5 3T17 0.4', 'M22.4 8.4Q21 6 22.8 4.4'):
        L.stroke(d, 'cloud', 1, 1, 0.65)


for n, q in BOWLS.items():
    item(n, (16, 30.4, 9, 1.4))(lambda L, q=q: bowl(L, **q))


@item('salad', (16, 30.4, 9, 1.4))
def _(L):
    for i, a in enumerate((-66, 62, -40, 38, -16, 14)):
        leaf(L, 16 + a * 0.09, 18, 13.6 - abs(a) * 0.02, a, 'leaf_green' if i % 2 else 'lettuce', 0.42 + i * 0.05, 0.46)
    for x, y in ((9.4, 13.4), (22, 12.6), (16, 10.8)):
        L.shape(oval(x, y, 2.8, 2.5), 'radish', 0.6, form='dome', line=0.35)
        L.shape(oval(x + 0.3, y - 0.2, 1.8, 1.5), 'linen', 0.7, line=0)
    L.shape('M2 16H30Q29 28 20 29H12Q3 28 2 16Z', 'oak', 0.52, form='dome', grain=4)
    L.shape('M10.4 28.6H21.6L20.6 30.6H11.4Z', 'oak', 0.42, line=0.4)
    plank(L, 1.4, 14.6, 29.2, 3.2, 'oak_light', 0.64, veins=False)


# ---------- finds ----------
@item('wood', (16, 28, 13, 1.8))
def _(L):
    for d, c, v in (
        ('M9 12L28 22Q30.6 24 29 26.600Q27.400 28.800 25 27.600L6 17.600Z', (7, 14.8, 3.1, 3.4), 0.42),
        ('M4 21L25 9Q29 8 30 12Q30.5 15 28 16.5L8 27Q3 27 4 21Z', (6.6, 23.8, 3.4, 3.8), 0.52),
    ):
        L.shape(d, 'oak', v, form='roll', grain=-28 if v > 0.5 else 28, reach=12)
        x, y, a, b = c
        L.shape(oval(x, y, a, b), 'oak_light', 0.72, line=0.35)
        L.stroke(oval(x, y, a * 0.55, b * 0.55), 'oak', 0.3, 0.45, 0.75, False)
    [L.stroke(d, 'oak', 0.06, 0.45, 0.65) for d in ('M10 21L20 15.5', 'M13 23.4L25 16.6', 'M19 18L23 20')]
    L.stroke('M20.6 12.4Q20 10.6 21 8.6', 'oak', 0.3, 1.4, 1)
    leaf(L, 21, 9, 6.6, 34, 'leaf_green', 0.62, 0.42)


@item('kelp', (16, 30.6, 9, 1.4))
def _(L):
    for x, a, b, m, v in ((10, 4, 6, 'leaf_dark', 0.4), (22, 27, 4, 'leaf_dark', 0.46), (16, 17, 1.4, 'kelp', 0.56)):
        p0, p1, p2 = (x, 30.4), (x + (x - 16) * 0.5 + (5 if m == 'kelp' else 0), 18), (a, b)
        stem(L, p0, p1, p2, 2.4, m, v)
        for k in range(7):
            t = 0.12 + k * 0.13
            px, py, q = curve(p0, p1, p2, t)
            leaf(L, px, py, 7.4 - t * 2.4, q + (46 if k % 2 else -46), m, v + 0.05 * (k % 3), 0.32, 'long')
        px, py, q = curve(p0, p1, p2, 1)
        leaf(L, px, py + 1, 5, q, m, v + 0.12, 0.3, 'long')
    for x, y in ((13.6, 17), (19.4, 22), (18.8, 11)):
        L.shape(oval(x, y, 1.6, 1.6), 'yellow', 0.52, form='dome', line=0.3)


@item('scrap', (16, 28.6, 12, 1.6))
def _(L):
    L.shape('M2 13L13 3L23 11.600L12 23Z', 'steel', 0.6, grain=40, reach=12)
    [L.shape(oval(x, y, 0.9, 0.9), 'iron', 0.5, line=0.2) for x, y in ((5, 13), (13, 6), (12, 19.6))]
    X, Y, P = 20, 19.6, []
    for i in range(32):
        a = i / 32 * 6.2832
        r = 9.8 if i % 4 < 2 else 7.4
        P.append((X + math.sin(a) * r, Y - math.cos(a) * r))
    L.shade([f'M{X - 9} {Y}H{X + 7}V{Y + 9}H{X - 9}Z'][0], 2, 0.35)
    L.shape('M' + 'L'.join(f'{x:.2f} {y:.2f}' for x, y in P) + 'Z', 'copper', 0.54, form='dome')
    L.stroke(oval(X, Y, 5.4, 5.4), 'copper', 0.12, 0.6, 0.7, False)
    L.shape(oval(X, Y, 3, 3), 'ink', 0.3, line=0.35)


@item('glass', (16, 29.4, 9, 1.4))
def _(L):
    L.shape('M8 9L19 2.6L26.6 11L23.6 27L11 29.4L5.4 19Z', 'gem', 0.5, line=0.5)
    for d, v in (
        ('M8 9L19 2.6L17 13Z', 0.72),
        ('M19 2.6L26.6 11L17 13Z', 0.9),
        ('M26.6 11L23.6 27L17 13Z', 0.56),
        ('M17 13L23.6 27L11 29.4Z', 0.36),
        ('M8 9L17 13L11 29.4L5.4 19Z', 0.48),
    ):
        L.shape(d, 'gem', v, line=0.2, g=0.1)
    L.stroke('M20.6 6L24 10', 'cloud', 1, 1.1, 0.9)


@item('mushroom', (16, 30, 8, 1.6))
def _(L):
    L.shape(
        'M12.5 17Q13.5 24 11 28Q11 31 16 31T21.5 28Q18.5 24 20 17Z',
        'linen',
        0.56,
        form='column',
        grain=86,
        folds=[('M15 20Q15 26 14.5 30', 1, -0.14)],
    )
    L.shade('M8 16Q16 22 25 16V20H8Z', 1.4, 0.5)
    cap = 'M2 17Q2 4 16 3Q30 4 30.5 17Q24 21 16 21T2 17Z'
    k = L.mask(cap)
    L.shape(cap, 'red_cloth', 0.6, form='dome', grain=10)
    for x, y, a, b in (
        (10, 9.5, 2.6, 2),
        (19, 6.5, 2, 1.4),
        (22, 13, 2.8, 2.2),
        (6, 15.5, 1.8, 1.5),
        (14.5, 16, 2, 1.5),
        (28, 15, 1.4, 1.6),
    ):
        L.shape(oval(x, y, a, b), 'cream', 0.75, line=0.2, clip=k)


@item('clam', (16, 28, 12, 1.6))
def _(L):
    F = [(f'M16 27Q{16 + q * 0.7} 18 {16 + q} {7 + abs(q) * 0.32}', 1.3, -0.24) for q in (-10, -6, -2, 2, 6, 10)]
    L.shape(
        'M12.5 27C4 25 0.5 17 4 11Q6 7 9 8Q11 4.5 14 6Q16 3.5 18 6Q21 4.5 23 8Q27 7 28.5 11C31.5 17 28 25 19.5 27Q16 30 12.5 27Z',
        'shell',
        0.58,
        form='dome',
        grain=90,
        folds=F,
    )
    L.stroke('M4.5 14Q16 7.5 27.5 14', 'shell', 0.98, 0.8, 0.5)


@item('coin', (16, 30, 10, 1.4))
def _(L):
    L.shape(oval(15.4, 16.8, 13.4, 13.4), 'gold', 0.3)
    L.shape(oval(16.6, 15.6, 13.4, 13.4), 'gold', 0.58, form='dome', grain=20)
    L.stroke(oval(16.6, 15.6, 10.4, 10.4), 'gold', 0.14, 0.8, 0.8, False)
    for d in ('M16.6 9.6V22', 'M13 12.4H20.2', 'M10.4 17.4Q11 21.8 16.6 22Q22.2 21.8 22.8 17.4'):  # an anchor
        L.stroke(d, 'gold', 0.08, 1.7, 0.95, False)
        L.stroke(shift(d, 0.4, -0.4), 'gold', 1, 0.5, 0.6, False)
    L.stroke('M20 4.600Q26 6.600 27.600 12.400', 'gold', 1, 1.2, 0.9)


@item('star')
def _(L):
    P = [
        (16 + math.sin(i * 0.6283) * (15 if i % 2 == 0 else 7), 17 - math.cos(i * 0.6283) * (15 if i % 2 == 0 else 7))
        for i in range(10)
    ]
    L.shape('M' + 'L'.join(f'{x:.2f} {y:.2f}' for x, y in P) + 'Z', 'gold', 0.66, form='dome', line=0.6)
    for i in range(0, 10, 2):
        L.stroke(f'M16 17L{16 + (P[i][0] - 16) * 0.8:.2f} {17 + (P[i][1] - 17) * 0.8:.2f}', 'gold', 1, 0.7, 0.6)
        j = i + 1
        L.stroke(f'M16 17L{16 + (P[j][0] - 16) * 0.8:.2f} {17 + (P[j][1] - 17) * 0.8:.2f}', 'gold', 0.12, 0.45, 0.5)


# ---------- friendship, and the forest ----------
def turned(d, a, x, y):
    """a path of M, L, Q, and C only, turned a degrees round x, y"""
    c, s, n = math.cos(math.radians(a)), math.sin(math.radians(a)), []

    def f(m):
        n.append(float(m[0]))
        if len(n) % 2:
            return ''
        p, q = n[-2] - x, n[-1] - y
        return f'{x + p * c - q * s:.2f} {y + p * s + q * c:.2f} '

    return re.sub(r'-?\d*\.?\d+', f, d)


HEART = 'M16 28.500C10 23.500 3 18.500 3 11.500C3 6.500 6.800 3.800 10.400 3.800C13 3.800 15 5.300 16 7.600C17 5.300 19 3.800 21.600 3.800C25.200 3.800 29 6.500 29 11.500C29 18.500 22 23.500 16 28.500Z'


@item('heart')
def _(L):
    """a friend: how many of them, his card says"""
    L.shape(HEART, 'radish', 0.5, form='dome', line=0.6, mottle=0.08)
    L.shade('M4 15Q12 24 28 14Q24 24 16 28.500Q7 22 4 15Z', 2, 0.28, clip=L.mask(HEART))
    L.stroke('M7 12.500Q6.800 8.200 10.200 7.200', 'cream', 1, 1.9, 0.85)


@item('hollow')
def _(L):
    """a heart still to win: an empty mould of it"""
    L.shape(HEART, 'canvas', 0.5, line=0.6, mottle=0.06)
    L.shape(at(HEART, 3.2, 3.2, 0.8), 'canvas', 0.3, line=0.3)
    L.shade(at(HEART, 3.2, 3.2, 0.8), 1.6, 0.34)


@item('axe', (9, 30.4, 7, 1.4))
def _(L):
    """Wren's: a handle worn smooth, a head that has been sharpened for forty years, and a strip of blue cloth so that it is found again"""
    haft = 'M6 30.500Q4.400 29.600 5.200 27.800Q12.500 17 21.200 3.200Q22.600 1.800 24 2.900Q24.900 4 24.100 5.400Q16 19 8.400 29.900Q7.200 31.200 6 30.500Z'
    L.shape(haft, 'cherry', 0.6, grain=57, line=0.6)
    L.stroke('M7.500 27.500Q14.500 17.500 21.500 5.500', 'cherry', 0.95, 0.8, 0.6)
    for i in range(3):
        L.stroke(f'M{8.2 + i * 1.3} {23.6 - i * 2.1}L{11.6 + i * 1.3} {25.2 - i * 2.1}', 'blue', 0.62 - 0.1 * (i % 2), 1.9, 1)
    L.shape('M17.500 4.500L25.500 9.200L22.200 14.200L18.200 11.800Q11.500 13.800 5.600 10.600Q9.200 4.600 17.500 4.500Z', 'steel', 0.5, form='roll', line=0.65)
    L.shape('M9.600 6.600Q7.200 8 5.600 10.600Q7.600 11.900 10.400 12.300Q8.800 9.600 9.600 6.600Z', 'steel', 0.88, line=0.35)
    L.stroke('M12 6.600Q16 5.600 19 6.900', 'steel', 1, 0.7, 0.8)


@item('log', (18, 26.2, 12, 1.8))
def _(L):
    """a piece of a tree: bark round it, rings at the end"""
    L.shape('M8.500 9.500L25 5.500Q30.500 6 30.500 14Q30.500 20.500 27 22L10.500 27Z', 'walnut', 0.5, form='roll', grain=-14, line=0.65, mottle=0.12)
    for d in ('M14 11.500L20 10M23 9L27.500 8M13.500 16.500L18 15.300M20.500 14.700L28.500 12.700M14 21.500L22 19.200M24.500 18.500L28 17.500',):
        L.stroke(d, 'walnut', 0.08, 0.6, 0.7)
    L.shape(oval(9.6, 18.2, 6.6, 9), 'pine', 0.62, line=0.6)
    for a, b in ((4.6, 6.4), (2.8, 4), (1.1, 1.6)):
        L.stroke(oval(9.8, 18.3, a, b), 'oak', 0.4, 0.55, 0.75)
    L.stroke('M9.800 18.300L14 13.500', 'oak', 0.2, 0.5, 0.7)
    L.shape('M22 6.200Q22.400 2.800 25.600 2.400Q26 4.800 24.400 6Z', 'walnut', 0.62, line=0.5)
    leaf(L, 25, 3.4, 7, 58, 'leaf_green', 0.6, 0.5)


@item('nut', (16, 29.6, 9, 1.5))
def _(L):
    """a beech nut in its opened husk. Whoever plants it has a tree in four days"""
    for a in (-52, 52, -24, 24):
        L.shape(turned('M16 30Q9.500 22 12.500 12Q16 16 19.500 12Q22.500 22 16 30Z', a, 16, 28), 'oak', 0.44 + 0.002 * a, line=0.55, mottle=0.1)
    L.shape('M16 5Q24.500 13 22.600 22.500Q19 27 16 27Q13 27 9.400 22.500Q7.500 13 16 5Z', 'cherry', 0.55, form='column', line=0.65)
    L.stroke('M16 6.500Q14.600 16 16 26', 'cherry', 0.12, 0.6, 0.7)
    L.stroke('M12.400 20Q11.500 14.500 14.200 10.500', 'cherry', 1, 1.1, 0.7)
    leaf(L, 16.4, 5.6, 9, 48, 'leaf_green', 0.62, 0.5)


@item('posy', (16, 30, 7, 1.4))
def _(L):
    """cut from everybody's bed: a lupin, two daisies, a poppy, tied with a ribbon"""
    for x, y, b in ((11, 9, 1), (16, 5, 0), (21.5, 9.5, -1), (15, 13, 0), (19, 14, -0.5)):
        L.stroke(f'M{x} {y}Q{x + b * 3} 18 {16 - b * 1.4} 29.500', 'leaf_green', 0.4, 1.5)
    for x, y, a in ((7.5, 19, -52), (24.5, 19, 52), (10, 22, -38), (22, 22, 38)):
        leaf(L, 16, 23.5, 11, a, 'leaf_green', 0.5 + 0.004 * a, 0.42)
    for i in range(7):
        t = i / 6
        for s in (-1, 0, 1):
            L.shape(oval(16.5 + s * (0.5 + 1.8 * t), 2.6 + t * 9.5, 1.3 + 0.5 * t, 1.3 + 0.3 * t), 'wisteria', 0.5 + 0.16 * s + 0.12 * (1 - t), line=0.3, texture=0, mottle=0)
    for x, y, r, m, v in ((8.6, 10, 4.4, 'cloud', 0.95), (23.6, 11, 4.2, 'radish', 0.62), (13, 15.4, 4.2, 'blossom', 0.7), (20.4, 16.6, 4, 'cloud', 0.95)):
        for k in range(6):
            a = k * 60 + 10 * r
            L.shape(turned(f'M{x} {y}Q{x - r * 0.62} {y - r * 0.7} {x} {y - r}Q{x + r * 0.62} {y - r * 0.7} {x} {y}Z', a, x, y), m, v - 0.05 * (k % 2), line=0.4, texture=0, mottle=0)
        L.shape(oval(x, y, r * 0.32, r * 0.32), 'yellow', 0.7, form='dome', line=0.3)
    L.shape('M12.800 23.500Q16 22 19.200 23.500L18.800 26Q16 25 13.200 26Z', 'red_cloth', 0.6, line=0.5)
    L.stroke('M17 25L20.500 29.500M15.500 25L12.500 29', 'red_cloth', 0.55, 1.4)


@item('feather', (9, 29.6, 6, 1.2))
def _(L):
    """left behind by somebody who knocks on trees"""
    vane = 'M7 27Q3.500 15 13 7Q19.500 2 27.500 2.500Q29.500 12 23.500 19Q17 26 7 27Z'
    L.shape(vane, 'ink', 0.62, line=0.6, grain=40)
    k = L.mask(vane)
    for x, y in ((9, 19), (14, 13), (20, 7)):
        L.shape(turned(f'M{x - 6} {y - 1.8}L{x + 16} {y - 1.8}L{x + 16} {y + 1.8}L{x - 6} {y + 1.8}Z', 42, x + 5, y), 'cream', 0.72, line=0, clip=k)
    L.shape('M20 3.400Q24 2.300 27.500 2.500Q28.400 6.500 27.300 10.500Q22.500 8.500 20 3.400Z', 'red_cloth', 0.6, line=0, clip=k)
    L.stroke('M4 30Q12 18 26 4', 'cream', 0.9, 1, 1)


@item('bottle', (17, 28.5, 9, 1.8))
def _(L):
    """green glass from the sea, a rolled letter in it, corked"""
    body = 'M11.500 13Q12.800 11.500 12.900 8L19.100 8Q19.200 11.500 20.500 13Q24 15.500 24 20L24 25Q24 29 20 29L12 29Q8 29 8 25L8 20Q8 15.500 11.500 13Z'
    L.shape(body, 'leaf_green', 0.62, form='column', line=0.7, texture=0, mottle=0.05)
    k = L.mask(body)
    L.shape('M11.500 16.500L20 14.600L21.500 25L13 27Z', 'cream', 0.9, line=0.5, clip=k)
    L.stroke('M13.400 18.800L19.200 17.500M13.800 21L19.600 19.700M14.200 23.200L18.200 22.300', 'oak', 0.3, 0.6, 0.7)
    L.stroke('M20.700 15.800L21.900 24', 'red_cloth', 0.55, 1.2)
    L.stroke('M10.200 25.500Q9.600 20 11.800 15.800', 'cloud', 1, 1.2, 0.8)
    L.shape('M12.200 5.800L19.800 5.800L19.800 8.600L12.200 8.600Z', 'leaf_green', 0.75, line=0.55, texture=0)
    L.shape('M13.600 1.800L18.400 1.800L18.100 6L13.900 6Z', 'pine', 0.55, line=0.55)


@item('map', (16, 29, 11, 1.4))
def _(L):
    """half of a map in Wren's hand, torn down the middle; a key hangs from it"""
    paper = 'M3.500 6Q9 3.800 14 5.200Q19 6.400 23 4.600L21.200 8.500L23.600 12L20.600 16L23 20.500L20.400 24.500L21.800 27.500Q16 28.800 11.500 27.300Q7 26.200 3.800 27.800Q4.900 17 3.500 6Z'
    L.shape(paper, 'cream', 0.74, form='roll', line=0.65, mottle=0.1)
    k = L.mask(paper)
    L.shape('M3 14Q8 10.500 11 13.500Q13.500 16 10.500 19Q7 21.500 3 20Z', 'leaf_green', 0.66, line=0.4, clip=k)
    L.stroke('M10 17Q13 21 15.500 18.500T21 21', 'red_cloth', 0.5, 1, 0.9)
    L.stroke('M13 8.500L16 7.800M14 10.500L17 9.900', 'oak', 0.3, 0.6, 0.6)
    L.stroke('M8.500 5.200Q8 1.800 11 1.600', 'red_cloth', 0.5, 0.9)
    L.shape(oval(24.8, 20, 3.4, 3.4), 'yellow', 0.62, form='dome', line=0.6)
    L.shape(oval(24.8, 20, 1.4, 1.4), 'cream', 0.6, line=0.45)
    L.shape('M24 23L25.700 23L25.700 30L28 30L28 28.600L26.600 28.600L26.600 27L24 27Z', 'yellow', 0.55, line=0.5)


# ---------- fish: one row each. how they are built, their colours (back, belly, fins), and what only they have ----------
def slim(L, a, b, c, deep=5.6, long=1.0):
    d = f'M2.600 17Q9 {17 - deep * 1.25} 17 {17 - deep}Q22 {16.500 - deep * 0.5} 24 15.600L29.600 {17 - deep * 1.15}Q27.600 17 29.800 {17 + deep * 1.1}L24 18.600Q18 {17 + deep * 1.2} 10 {17 + deep * 0.9}Q5 {17 + deep * 0.6} 2.600 17Z'
    L.shape(f'M12 {17.500 - deep}Q15 {11 - deep} 21 {13.500 - deep * 0.7}L19 {17.500 - deep * 0.8}Z', c, 0.56, line=0.55)
    L.shape(f'M13 {16 + deep}Q15 {21 + deep * 0.8} 18.500 {20 + deep * 0.6}L17 {16 + deep * 0.8}Z', c, 0.5, line=0.55)
    L.shape(d, a, 0.58, form='dome', line=0.7, texture=0.04)
    k = L.mask(d)
    L.shape(f'M2 18Q12 {18.500 + deep * 0.3} 24 17.600V30H2Z', b, 0.82, line=0, clip=k)
    return k


def eye(L, x, y, r=1.7):
    L.shape(oval(x, y, r, r), 'cloud', 0.95, line=0.45)
    L.shape(oval(x - 0.2, y + 0.1, r * 0.55, r * 0.6), 'ink', 0.1, line=0)
    L.glow(oval(x - 0.6, y - 0.5, 0.45, 0.45), 0.2, 1, '#ffffff')


def scales(L, k, m, v=0.4, x0=11, x1=22, y0=12, y1=20):
    for j in range(int((y1 - y0) / 2.6)):
        for i in range(int((x1 - x0) / 3)):
            x, y = x0 + i * 3 + (j % 2) * 1.5, y0 + j * 2.6
            L.stroke(f'M{x} {y}Q{x + 1.8} {y + 1.3} {x} {y + 2.6}', m, v, 0.6, 0.55)


@item('glassfin')
def _(L):
    k = slim(L, 'sea', 'cloud', 'sea', 4.4)
    L.glow('M6 16Q14 13 22 16L20 17.500Q12 15.500 6 16Z', 0.8, 0.8, '#f2ffff', k)
    L.stroke('M9 18Q16 19 23 17.200', 'blue', 0.5, 0.7, 0.8)
    eye(L, 7, 15.6)


@item('puffcod')
def _(L):
    k = slim(L, 'orange', 'cream', 'yellow', 8.2)
    for x, y, r in ((13, 11, 1.5), (18, 13, 1.7), (15.500, 15.500, 1.2), (10, 13.500, 1), (21, 16, 1)):
        L.shape(oval(x, y, r, r * 0.8), 'terracotta', 0.46, line=0, clip=k)
    L.stroke('M4 19.500Q5.500 20.600 7.600 20', 'terracotta', 0.24, 0.8, 1)
    eye(L, 7.4, 14.6, 2)


@item('ribbon')
def _(L):
    k = slim(L, 'blossom', 'cloud', 'radish', 3.6)
    L.stroke('M29 12Q31 9 28 6M29.500 21.500Q31.500 25 28.500 27.500', 'radish', 0.6, 1.3, 1)
    L.stroke('M8 16.500Q16 14.600 24 16.600', 'radish', 0.6, 1.5, 0.95)
    eye(L, 6.6, 16.2, 1.4)


@item('mossback')
def _(L):
    k = slim(L, 'leaf_green', 'cream', 'deep_leaf', 7.2)
    scales(L, k, 'deep_leaf', 0.3)
    for i in range(9):  # it carries its own little meadow
        x = 9.500 + i * 1.4
        L.stroke(f'M{x} {11.6 - 1.6 * math.sin(i * 0.38)}l{-0.6 + (i % 3) * 0.6} {-2.6 - (i % 2)}', 'leaf_green', 0.72, 1, 1)
    eye(L, 7, 15, 1.8)


@item('eel')
def _(L):
    d = 'M4 24Q2.500 20.500 6 19Q12 17.500 13 12Q14 5 21 5Q28 5.500 28.500 13Q29 22 22 27Q26 19 23.500 13.500Q22 10.500 20 13Q19.500 22 11 25.500Q6.500 27 4 24Z'
    L.shape(d, 'blue', 0.44, form='dome', line=0.7)
    k = L.mask(d)
    for x, y in ((10.500, 21), (14.500, 17.500), (16.500, 12.500), (20, 8.4), (25, 10), (26, 16), (24.500, 21)):
        L.glow(oval(x, y, 2.6, 2.6), 1, 0.6, '#ffe48a')
        L.shape(oval(x, y, 1, 1), 'yellow', 0.85, line=0.2)
    eye(L, 6.8, 21.6, 1.5)


@item('wrasse')
def _(L):
    k = slim(L, 'orange', 'blossom', 'teal', 5.6)
    for x in (10.500, 14.500, 18.500):
        L.shape(f'M{x} 8L{x + 2.2} 8L{x + 1.6} 26L{x - 0.6} 26Z', 'teal', 0.6, line=0, clip=k)
    eye(L, 6.8, 15.6)


@item('sunsnapper')
def _(L):
    k = slim(L, 'yellow', 'cream', 'red_cloth', 7.6)
    L.shape('M2 16Q8 9 9.500 8L12 9Q11 17 12 25L8 24Q3 20 2 16Z', 'orange', 0.62, line=0, clip=k)
    scales(L, k, 'orange', 0.46, 13)
    for i in range(5):
        L.stroke(f'M{13 + i * 1.8} {9.600 + i * 0.3}L{13.600 + i * 2} {6.4 + i * 0.7}', 'red_cloth', 0.5, 1.1, 1)
    eye(L, 7.4, 14.8, 1.9)


@item('ray')
def _(L):
    L.stroke('M20 20Q25 25 29.500 28', 'wisteria', 0.4, 1.8, 1, False)
    d = 'M5.500 5.500Q12 3.500 17 6.500Q25 7.500 29 3.500Q28 13 23 18.500Q19.500 23 14 23Q5 24.500 2.500 28.500Q3 20 6 14.500Q4.500 9.500 5.500 5.500Z'
    L.shape(d, 'wisteria', 0.5, form='dome', line=0.7, texture=0.04)
    k = L.mask(d)
    for x, y, r in ((14, 14, 1.4), (18.500, 12, 1.1), (12, 18, 1), (22, 13.500, 0.9), (17, 17.500, 0.9)):
        L.shape(oval(x, y, r, r), 'blossom', 0.85, line=0, clip=k)
    L.stroke('M8 9Q13 13 19 19', 'wisteria', 0.8, 1, 0.7)
    eye(L, 7.6, 9.6, 1.3), eye(L, 10.8, 7.8, 1.3)


@item('bream')
def _(L):
    k = slim(L, 'slate', 'cloud', 'blue', 7.4)
    L.shape('M20 9Q14 11 14 17Q14 23 19.500 25Q10 25.500 9.600 17Q10 9.500 20 9Z', 'cream', 0.9, line=0, clip=k)
    L.glow('M20 9Q14 11 14 17Q14 23 19.500 25Q10 25.500 9.600 17Q10 9.500 20 9Z', 1.4, 0.5, '#e6f4ff', k)
    scales(L, k, 'blue', 0.4, 16, 24)
    eye(L, 6.8, 15, 1.8)


@item('grill')
def _(L):
    """a fish from the pan, a leaf, a slice of something sour"""
    L.shape(oval(16, 22, 14, 5.6), 'cream', 0.72, line=0.7, form='dome')
    L.shape(oval(16, 21.4, 11, 3.8), 'cream', 0.9, line=0.35)
    leaf(L, 23, 21, 9, -40, 'leaf_green', 0.55), leaf(L, 25, 22, 7, -5, 'leaf_green', 0.48)
    d = 'M4 18.500Q8 12.500 15 13Q20 13.500 22 16L27 12.500Q26 17 27.500 21.500L22 19.500Q18 23 11 22.500Q6 22 4 18.500Z'
    L.shape(d, 'orange', 0.42, form='dome', line=0.7)
    k = L.mask(d)
    for x in (9, 12.500, 16, 19.500):
        L.stroke(f'M{x + 1.6} 13.500L{x - 0.8} 22', 'walnut', 0.24, 1.3, 0.8)
    L.shape(oval(7, 17.4, 0.9, 0.9), 'cream', 0.9, line=0.3)
    L.shape(oval(20.500, 23.600, 3, 1.9), 'yellow', 0.74, line=0.5)
    for x in (13, 19):
        L.stroke(f'M{x} 10Q{x - 2} 7.500 {x} 5.500T{x + 0.6} 1.800', 'cloud', 1, 1.2, 0.6)


@item('pie')
def _(L):
    """a crust with a fish cut into it"""
    L.shape('M3.500 17H28.500L26 26Q16 29.500 6 26Z', 'teal', 0.56, line=0.7, form='column')
    L.shape('M2 17.500Q3 9 16 8.500Q29 9 30 17.500Q23 21 16 20.500Q9 21 2 17.500Z', 'oak_light', 0.66, form='dome', line=0.7)
    for i in range(9):
        L.shape(oval(4 + i * 3, 18.200 + 1.4 * math.sin(i * 0.39), 1.9, 1.5), 'oak_light', 0.78, form='dome', line=0.45)
    L.shape('M9 13.500Q13 10.500 18 12.600L22.500 10.800L21.800 16L18 14.400Q13 16.600 9 13.500Z', 'cream', 0.9, line=0.55)
    L.shape(oval(11.4, 13.200, 0.6, 0.6), 'walnut', 0.2, line=0)
    for x in (12, 18):
        L.stroke(f'M{x} 7Q{x - 2} 5 {x} 3.400T{x + 0.4} 0.800', 'cloud', 1, 1.1, 0.6)


@item('rod')
def _(L):
    """Wren's old rod: cork, a brass reel, a red float"""
    L.stroke('M4 29L25 5Q27 3 28 3.500', 'walnut', 0.2, 3.4, 1, False)
    L.stroke('M4 29L25 5Q27 3 28 3.500', 'oak', 0.6, 2, 1, False)
    L.stroke('M3.500 29.500L9.500 22.600', 'oak_light', 0.7, 4, 1, False)
    L.shape(oval(12.500, 23, 3.4, 3.4), 'brass', 0.6, form='dome', line=0.7)
    L.shape(oval(12.500, 23, 1.2, 1.2), 'walnut', 0.3, line=0.3)
    L.stroke('M28 3.500Q28.500 12 26 17', 'cloud', 0.95, 0.7, 0.95, False)
    L.shape(oval(25.800, 19.500, 2.7, 3.1), 'red_cloth', 0.6, form='dome', line=0.6)
    L.shape('M23.200 19.500H28.400Q28.200 22.600 25.800 22.700Q23.400 22.600 23.200 19.500Z', 'cloud', 0.92, line=0.45)

