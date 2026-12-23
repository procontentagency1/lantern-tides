"""CREATURES: animals that move. Each is painted in parts, seen from the front; js/pip.js joins the parts and moves them.
Parts are boxes of 40 x 40 units. PIP is their order on img/pip.webp; where each part turns is in PARTS of js/pip.js.
"""

from things import *
from brush import S
from items import at, item

PIP = 'dark lit claw leg eye'.split()


def lantern(L, p, on, line=LINE):
    """the lantern he carries as a shell: brass foot, four panes, brass cap, ring"""
    L.stroke(p(oval(20, 3.4, 2.5, 2.3)), 'brass', 0.45, 1.1, 1, False)
    glass = 'M11.6 25Q10 17 13.4 10.6L26.6 10.6Q30 17 28.4 25Z'
    if on:
        L.shape(p(glass), 'lampshade', 0.72, form='dome', line=line)
        L.shape(
            p('M20 23.500Q15.500 21 17.600 16.500Q19.600 14.500 19.800 11.800Q24.600 16 23.600 20Q22.800 22.900 20 23.500Z'),
            'fire',
            0.72,
            line=0,
        )
        L.glow(p(oval(20, 19, 5, 5)), 4, 0.75)
    else:
        L.shape(p(glass), 'glaze', 0.3, form='dome', line=line)
        L.stroke(p('M20 24L20 20.500'), 'ink', 0.5, 0.7, 0.8, False)
        L.stroke(p('M25.800 13Q28 17 27 21.500'), 'glaze', 1, 1.3, 0.7)
    for d in ('M15.800 10.600Q13.800 17 15 25', 'M24.200 10.600Q26.200 17 25 25'):
        L.stroke(p(d), 'brass', 0.3, 1.1, 1, False)
    L.shape(p('M12 11.400Q13 6.200 20 5.400Q27 6.200 28 11.400Q20 13 12 11.400Z'), 'brass', 0.56, form='dome', line=line)
    L.stroke(p('M22.500 7Q25.500 7.600 26.600 9.800'), 'brass', 1, 0.8, 0.8)
    L.shape(p('M10 26Q10 23.200 12 23Q20 25 28 23Q30 23.200 30 26Q20 28.400 10 26Z'), 'brass', 0.5, line=line)


def body(L, p, line=LINE):
    """a round little crab: shell, paler face, cheeks, a small mouth"""
    L.shape(p('M7.600 28.500Q7.400 22.600 13 22Q20 20.800 27 22Q32.600 22.600 32.400 28.500Q31.500 34.800 20 35Q8.500 34.800 7.600 28.500Z'), 'red_cloth', 0.62, form='dome', line=line, mottle=0.06)  # fmt: skip
    L.shape(
        p('M11 30.500Q12.500 27.800 20 27.800Q27.500 27.800 29 30.500Q27 34 20 34.200Q13 34 11 30.500Z'),
        'shell',
        0.72,
        form='dome',
        line=0,
    )
    for x in (12.4, 27.6):
        L.shape(p(oval(x, 29.6, 1.9, 1.2)), 'radish', 0.62, line=0, a=0.65)
    L.stroke(p('M18.200 30.600Q20 32.300 21.800 30.600'), 'red_cloth', 0.02, 0.75, 1)
    for x, y in ((13, 24.6), (16, 23.8), (26.4, 24.4)):
        L.shape(p(oval(x, y, 0.8, 0.6)), 'red_cloth', 0.95, line=0, a=0.6)


def claw(L, p, line=LINE):
    """an arm from the shoulder at 9, 26 to a big round pincer above right"""
    L.shape(
        p('M7.800 27.500Q7.200 24.800 9.800 24.600Q15 25 17 21L20 23Q17.500 28.800 9.600 28.600Z'), 'red_cloth', 0.46, line=line
    )
    L.shape(p('M17.500 23.500Q13.500 19 15.500 13.800Q17.400 9.800 21.800 9.200Q19.800 12.500 21.400 15.500Q23 13 26.400 12.200Q28.600 16.400 26 20.800Q22.600 25 17.500 23.500Z'), 'red_cloth', 0.66, form='dome', line=line)  # fmt: skip
    L.stroke(p('M17.400 15.500Q18 12.800 19.600 11.600'), 'red_cloth', 1, 0.9, 0.7)
    L.stroke(p('M21.400 15.500Q21.400 17.500 20.600 18.600'), 'red_cloth', 0.02, 0.6, 0.9)


def leg(L, p, line=LINE):
    """hangs from 10, 14 and points right: a thigh, a knee, a pointed foot"""
    L.shape(p('M9.200 15.400Q9 12.600 11 12.500Q17 11.600 19.200 14.800Q20.600 18.500 19.600 23.400Q17.600 19.500 16.800 16.600Q14.500 14.900 9.200 15.400Z'), 'red_cloth', 0.44, line=line)  # fmt: skip


def eye(L, p, line=LINE):
    """a stalk and a white ball; the pupil and the lid are drawn by the game"""
    L.shape(p('M18.700 18.400L18.900 14L21.100 14L21.300 18.400Q20 19.200 18.700 18.400Z'), 'red_cloth', 0.56, line=line)
    L.shape(p(oval(20, 12, 3.4, 3.7)), 'cream', 0.95, form='dome', line=line)


as_is = lambda d: d
for n, f in dict(
    dark=lambda L: (lantern(L, as_is, False), body(L, as_is)),
    lit=lambda L: (lantern(L, as_is, True), body(L, as_is)),
    claw=lambda L: claw(L, as_is),
    leg=lambda L: leg(L, as_is),
    eye=lambda L: eye(L, as_is),
).items():
    thing('c_' + n, 40, 40, None, False, 5, 1.16)(f)


# ---------- the puffhen, seen from the side, looking right: js/hen.js joins the parts ----------
HEN = 'body puff head wing leg'.split()
HENS = {  # colours: back, belly, crest and tail
    'dandelion': ('cream', 'cloud', 'yellow'),
    'biscuit': ('copper', 'cream', 'red_cloth'),
    'fog': ('slate', 'cloud', 'wisteria'),
}


def fluffy(x, y, rx, ry, n, deep=0.09, a0=0.0):
    """a round outline of n soft tufts"""
    P = []
    for i in range(n):
        a, b = a0 + i / n * 2 * math.pi, a0 + (i + 1) / n * 2 * math.pi
        m = (a + b) / 2 + 0.12  # each tuft leans the same way
        w = 0.75 + 0.5 * abs(math.sin(i * 2.4 + n))
        P.append((x + math.cos(a) * rx * (1 - deep), y + math.sin(a) * ry * (1 - deep), x + math.cos(m) * rx * (1 + deep * 1.3 * w), y + math.sin(m) * ry * (1 + deep * 1.3 * w)))
    d = f'M{P[0][0]:.2f} {P[0][1]:.2f}'
    for i, q in enumerate(P):
        r = P[(i + 1) % n]
        d += f'Q{q[2]:.2f} {q[3]:.2f} {r[0]:.2f} {r[1]:.2f}'
    return d + 'Z'


def tufts(L, k, x, y, rx, ry, m, v, n=46, size=3.4, way=None):
    """small soft feathers over a round body, in rows like shingles, lighter towards the light"""
    rows = max(2, int(math.sqrt(n * ry / rx)))
    for j in range(rows):
        q = -1 + 2 * (j + 0.7) / rows
        half = math.sqrt(max(0, 1 - q * q)) * 0.92
        c = max(1, round(n / rows * half * 1.2))
        for i in range(c):
            u = half * (-1 + 2 * (i + 0.5 + 0.25 * (j % 2)) / c) + 0.05 * math.sin(i * 5 + j * 3)
            px, py = x + u * rx, y + (q + 0.05 * math.sin(i * 7 + j)) * ry
            lit = u * 0.10 * LIT_SIDE - q * 0.16
            turn = way if way is not None else 196 + 34 * u  # they hang, and lean to the sides
            L.stroke(turn_arc(px, py, size, turn), m, max(0.05, v + lit - 0.17), 0.55, 0.42)
            L.stroke(turn_arc(px, py - 0.7, size, turn), m, min(1, max(0.05, v + lit + 0.2)), 0.8, 0.5)


def turn_arc(x, y, s, a):
    c, q = math.cos(math.radians(a)), math.sin(math.radians(a))
    f = lambda u, w: (x + u * c - w * q, y + u * q + w * c)
    A, B, C = f(-s * 0.6, 0.4 * s), f(0, -s * 0.75), f(s * 0.6, 0.4 * s)
    return f'M{A[0]:.2f} {A[1]:.2f}Q{B[0]:.2f} {B[1]:.2f} {C[0]:.2f} {C[1]:.2f}'


def hen_body(L, back, belly, crest):
    """a powder puff with a tail like a sea fan; it stands on its legs at 27, 40"""
    for a, l, v in ((-74, 15, 0.4), (-28, 15, 0.5), (-51, 18, 0.62)):
        leaf(L, 15.5, 29, l, a, crest, v, 0.42)
    d = fluffy(27, 29, 16, 13.6, 17, 0.075)
    L.shape(d, back, 0.6, form='dome', line=0.55, mottle=0.03)
    k = L.mask(d)
    L.shade('M10 34Q22 46 42 38V48H8Z', 3, 0.3, '#5a3560', clip=k)
    L.glow(oval(33, 35, 9, 7), 5, 0.85, '#fff6e6', k)
    tufts(L, k, 26, 28.5, 14, 11.5, back, 0.6)
    tufts(L, k, 33, 35, 7, 5, belly, 0.8, 12, 3)
    L.glow(oval(30, 20.5, 8, 3), 2.4, 0.5, '#fff8e4', k)


def hen_puff(L, back, belly, crest):
    """the same hen when she is happy: a ball, and nothing but a ball"""
    for a, l, v in ((-66, 11, 0.42), (-30, 11, 0.5), (-48, 13, 0.62)):
        leaf(L, 13.5, 24, l, a, crest, v, 0.42)
    d = fluffy(28, 28, 20.5, 19.5, 26, 0.085)
    L.shape(d, back, 0.62, form='dome', line=0.55, mottle=0.03)
    k = L.mask(d)
    L.shade('M6 34Q20 54 48 40V56H4Z', 4, 0.3, '#5a3560', clip=k)
    L.glow(oval(34, 36, 12, 9), 6, 0.8, '#fff6e6', k)
    tufts(L, k, 28, 27, 18.5, 17.5, back, 0.62, 84, 3.4)
    tufts(L, k, 34, 36, 9, 7, belly, 0.82, 18, 3)
    L.glow(oval(33, 14.5, 9, 3.4), 2.6, 0.55, '#fff8e4', k)


def hen_head(L, back, belly, crest):
    """on a short neck that turns at 26, 42. The eye is painted by the game, at 31.5, 27"""
    for a, l, v in ((-46, 10, 0.44), (22, 9, 0.54), (-12, 12.5, 0.62)):  # three curls
        leaf(L, 27.4, 20.5, l, a, crest, v, 0.4)
    d = 'M17.500 41Q15.600 33 19.400 27Q20.600 18.600 28.400 18.200Q36.600 18.600 37 27Q37 32.600 34.600 35.400Q35.400 39.600 33.800 42.600Q25 46.600 17.500 41Z'
    L.shape('M35.400 25.600Q41.600 25.800 43.400 29.200Q40.600 31.800 35.400 31Z', 'orange', 0.62, form='dome', line=0.5)
    L.stroke('M36 28.800Q39.600 28.600 43 29.300', 'orange', 0.08, 0.5, 0.9)
    L.shape(d, back, 0.62, form='dome', line=0.5, mottle=0.03)
    k = L.mask(d)
    L.glow(oval(29, 38, 7, 5), 4, 0.6, '#fff6e6', k)
    tufts(L, k, 26, 36, 7.6, 5, back, 0.62, 14, 3, 0)
    L.shape(oval(33.2, 31.6, 2.5, 1.6), 'radish', 0.7, line=0, a=0.5, clip=k)
    L.glow(oval(29.4, 20.8, 4, 1.7), 1.2, 0.6, '#fff8e4', k)
    y = np.arange(L.H, dtype=np.float32) / S - L.p
    L.a *= np.clip((42.6 - y) / 6, 0, 1)[:, None]  # the neck runs out into the feathers of the body


def hen_wing(L, back, belly, crest):
    """hangs from 34, 22 and points to the tail"""
    d = 'M35 20.500Q37.500 28 30.500 32.500Q27.500 34.600 25.200 32.800Q22.600 35 20.400 32.600Q17.200 34 15.600 31Q13 31 11.600 28.200Q19 28 23.400 22.600Q28.400 16.600 35 20.500Z'
    L.shape(d, back, 0.52, form='dome', line=0.55, mottle=0.03)
    k = L.mask(d)
    for q in ('M31 24Q27 30 25 32.800', 'M28 23.600Q23.500 30 20.400 32.600', 'M25 24.400Q20 29.600 15.600 31'):
        L.stroke(q, back, 0.12, 0.6, 0.7)
    L.glow('M22 24.500Q28 18.800 34 21.600Q28 21 22 24.500Z', 1, 0.7, '#fff8e4', k)


def hen_leg(L, back, belly, crest):
    """hangs from 28, 20: a short shank and a webbed foot, 12 long"""
    L.stroke('M28 19Q28.600 25 28 30.600', 'copper', 0.1, 2.9, 1, False)
    L.stroke('M28 19Q28.600 25 28 30.600', 'orange', 0.56, 1.9, 1, False)
    L.shape('M25.800 32.200Q26.600 29.400 28.600 29.200Q32.400 30 35 32.200Q33 33.200 31.600 32.600Q29.800 33.400 28.400 32.600Q26.800 33.200 25.800 32.200Z', 'orange', 0.6, line=0.45)


for n, q in HENS.items():
    for p, f in dict(body=hen_body, puff=hen_puff, head=hen_head, wing=hen_wing, leg=hen_leg).items():
        thing(f'c_{n}_{p}', 56, 56, None, False, 5, 1.16)(lambda L, f=f, q=q: f(L, *q))


# ---------- the same crab as an icon, and the print of his claw ----------
def flip(p):
    """the same path in a mirror that stands at x = 20"""

    def g(d):
        n = [0]

        def f(m):
            n[0] += 1
            return f'{40 - float(m[0]):.3f}' if n[0] % 2 else m[0]

        return p(re.sub(r'-?\d*\.?\d+', f, d))

    return g


def moved(p, dx, dy):
    return lambda d: p(at(d, dx, dy, 1))


@item('pip', (16, 30, 9, 1.4))
def _(L):
    p = lambda d: at(d, 2.6, 5.4, 0.67)
    for q in (p, flip(p)):
        for dx, dy in ((17, 14), (14, 15.5)):
            leg(L, moved(q, dx, dy), 0.4)
        claw(L, moved(q, 17.5, 3.5), 0.4)
    lantern(L, p, True, 0.45)
    body(L, p, 0.45)
    for q in (p, flip(p)):
        eye(L, moved(q, 4.2, 7), 0.4)
        L.shape(moved(q, 4.2, 7)(oval(19.6, 12.4, 1.7, 2)), 'ink', 0.1, line=0)


@item('claw')
def _(L):
    """stamped in ink, a little crooked"""
    for d in (
        'M15 29Q6 25 5.500 16Q5.500 7 13 3Q11.500 9 14.500 14Q13 20 17.500 27Q17 29.500 15 29Z',
        'M19 27Q15.500 20 17.500 15.500Q20 10 26 8.500Q29 15 25.500 21Q23 25.500 19 27Z',
    ):
        L.shape(d, 'plum', 0.3, line=0, grain=60, texture=0.16, mottle=0.14, a=0.85)


# ---------- the pot he sleeps under ----------
@thing('pippot', 35, 29, (17.5, 28.6, 16, 1.8), seed=8)
def _(L):
    """upside down: the rim is on the floor"""
    L.shape('M7 2.500Q17.500 0.600 28 2.500L31.500 23H3.500Z', 'terracotta', 0.52, form='column', grain=8, reach=10, mottle=0.1)
    L.shape(oval(17.5, 2.7, 10.4, 1.7), 'terracotta', 0.74, line=0.4)
    L.shape(oval(17.5, 2.8, 2.4, 0.6), 'ink', 0.4, line=0.2)
    L.shade('M3 24Q17.500 26 32 24V21H3.500Z', 1.3, 0.45)
    L.shape('M1.500 23.400Q17.500 26 33.500 23.400L34 28Q17.500 30.400 1 28Z', 'terracotta', 0.62, form='column')
    L.stroke('M9 8Q11 12 10 16L12.500 19M10.500 13L7.500 15', 'terracotta', 0.05, 0.45, 0.7)
    L.stroke('M21 15L26 11', 'cream', 0.9, 0.9, 0.55)


@thing('pippot_off', 35, 29, (17.5, 28.4, 15, 1.8), seed=8)
def _(L):
    """on its side, the mouth to the left, straw inside: his bed"""
    L.shape(
        'M9 4.500Q22 5 31.500 9.500Q34.600 17 31.500 25Q22 28.400 9 28.400Z', 'terracotta', 0.5, form='roll', grain=80, mottle=0.1
    )
    L.shape(oval(9, 16.4, 8, 12.2), 'terracotta', 0.66)
    L.shape(oval(8.6, 16.6, 6.2, 10), 'ink', 0.45, line=0.3)
    L.shape('M3.600 21Q8.600 17.500 13.800 21.500Q13 26.500 8.600 26.500Q4.600 26 3.600 21Z', 'rope', 0.6, line=0.3)
    for a, b, c, d in ((4, 21, 1.5, 23.5), (7, 19.6, 5.6, 17), (10, 19.8, 12, 17.4), (12, 23, 15.5, 25)):
        L.stroke(f'M{a} {b}L{c} {d}', 'rope', 0.9, 0.7, 0.9)
    L.stroke('M20 10.500Q26 11 29 13', 'terracotta', 1, 1, 0.5)
