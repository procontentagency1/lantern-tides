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


# ---------- Wren's cat, seen from the side, looking right: js/cat.js joins the parts ----------
CAT = 'body sit curl head leg tail'.split()
CATS = {  # fur, its value, the pale parts, the marks
    'ginger': ('orange', 0.6, 'cream', 'tabby'),
    'smoke': ('slate', 0.6, 'cloud', 'tabby'),
    'calico': ('cream', 0.9, 'cloud', 'patches'),
    'ink': ('ink', 0.42, 'cloud', 'socks'),
    'shade': ('ink', 0.14, 'ink', ''),  # before he has seen her in the light
}


def fur(L, d, coat, line=0.55, form='dome'):
    """one piece of the cat in her own colour; returns its mask"""
    m, v = coat[:2]
    L.shape(d, m, v, form=form, line=line, mottle=0.03)
    return L.mask(d)


def inside(L, k, d, *how):
    """a stroke that ends where the piece ends"""
    was = {n: v.copy() for n, v in vars(L).items() if isinstance(v, np.ndarray)}
    L.stroke(d, *how)
    for n, v in was.items():
        now = getattr(L, n)
        if now.shape[:2] == k.shape:
            z = k if now.ndim == 2 else k[..., None]
            now[:] = v + (now - v) * z


def marks(L, k, coat, stripes=(), spots=()):
    """what the fur has on it, only inside the piece"""
    if coat[3] == 'tabby':
        for d, w in stripes:
            inside(L, k, d, coat[0], 0.2, w, 0.62)
    if coat[3] == 'patches':
        for i, d in enumerate(spots):
            L.shape(d, 'orange' if i % 2 == 0 else 'ink', 0.58 if i % 2 == 0 else 0.3, line=0, clip=k)


def pale(L, k, coat, d, blur=1.2):
    if coat[3]:
        L.glow(d, blur, 0.95, '#fff6e8', k)


def cat_body(L, *coat):
    """from the shoulder to the hip, walking; the legs hang from 41, 38 and 18, 38, the head sits at 45, 27, the tail at 11, 31"""
    d = 'M10.500 33Q9.500 26 16 24.600Q23 23.600 30 25Q36 23.600 42 22.600Q49 23 49.600 30Q50 37 44 40.600Q36 42.400 28 41.200Q19 43.400 13 40.400Q10.600 37.600 10.500 33Z'
    k = fur(L, d, coat)
    marks(L, k, coat, [('M17 22Q19 28 17.600 33', 1.7), ('M22.500 22Q24.500 28 23 33.500', 1.7), ('M28 23Q30 28 28.600 33.500', 1.7), ('M34 23Q35.600 28 34.400 32.500', 1.6), ('M12 28Q14.500 32 13.600 37', 1.5)],
          ['M12 22Q24 20 26 28Q23 34 15 32Q9 30 12 22Z', 'M31 21Q41 20 40 27Q35 31 30 28Z'])  # fmt: skip
    pale(L, k, coat, 'M20 43Q30 38.500 44 40Q50 36 49 30Q46.500 34 43 37Q32 38 20 43Z')
    L.shade('M10 38Q26 45 48 39V46H9Z', 2.2, 0.26, '#4a3560', clip=k)
    L.glow('M16 26Q28 24.600 40 24.400Q28 27 16 26Z', 1.2, 0.5, '#fff8e4', k)


def cat_sit(L, *coat):
    """upright on her haunches, front paws together; the head sits at 36, 22, the tail is painted along"""
    t = 'M15 50Q7 50.500 6.500 45.500Q7 41.500 10.500 42Q10 45.600 14 46Q20 46.500 27 48.500Q29 51 26.500 53Q20 53.600 15 50Z'
    k = fur(L, t, coat, 0.5)
    marks(L, k, coat, [('M12 45L11 50', 1.4), ('M17 45.500L16 52', 1.4), ('M21 46L20.500 53', 1.4)], ['M5 40H13V48H5Z'])
    d = 'M34 22Q41.500 25 41 34Q40.600 42 41 53.400H33Q30 53.800 24 53.600Q12.500 53 13 43Q14 33.500 22 28Q26 21 34 22Z'
    k = fur(L, d, coat)
    marks(L, k, coat, [('M20 30Q25 32 26.500 36.500', 1.6), ('M16.500 35Q22 36.500 23 41', 1.6), ('M14 41Q19 42 20.500 46', 1.6), ('M25 25Q29.500 27 31 31', 1.5)],
          ['M20 26Q30 24 28 34Q22 40 14 37Z', 'M12 44Q22 40 25 48Q22 56 12 54Z'])  # fmt: skip
    pale(L, k, coat, 'M34 25Q40 28 39.600 36Q37 42 34.500 36Q32 30 34 25Z', 1.6)
    if coat[3] in ('socks', 'patches', 'tabby'):
        pale(L, k, coat, 'M32.500 50.500H42V54H32.500Z', 0.8)
    L.stroke('M34.500 41Q35.400 47 35 53', coat[0], 0.06, 0.6, 0.6)  # between the front legs
    L.stroke('M17.500 47Q19.500 39 26.500 40.500Q31.500 43 30 50.500', coat[0], 0.08, 0.6, 0.55)  # the thigh
    L.stroke('M37.600 51.600V53.200M39.400 51.600V53.200', coat[0], 0.05, 0.4, 0.6)
    L.glow('M22 31Q27 24.600 33 24Q27 28 22 31Z', 1.3, 0.5, '#fff8e4', k)


def cat_ear(L, coat, d, inner):
    L.shape(d, coat[0], max(0.05, coat[1] - 0.08), line=0.5)
    if coat[3]:
        L.shape(inner, 'radish', 0.72, line=0, a=0.75)


def cat_curl(L, *coat):
    """asleep: a round loaf, the nose under the tail"""
    d = 'M7.500 46Q8 35.500 19 32.500Q31 30 42 34.500Q51 39 51 46.500Q49.500 53.400 38 53.800H18Q8 53.400 7.500 46Z'
    k = fur(L, d, coat)
    marks(L, k, coat, [('M17 31Q21 36 20 42', 1.7), ('M23.500 30Q27.500 35 26.500 41', 1.7), ('M30 30Q34 35 33 40', 1.7), ('M11 36Q15 40 14.500 46', 1.6)],
          ['M10 32Q24 28 25 38Q20 46 8 43Z', 'M30 29Q41 30 38 37Q32 40 28 36Z'])  # fmt: skip
    L.glow('M17 35.500Q28 32 38 35Q28 35.500 17 35.500Z', 1.4, 0.55, '#fff8e4', k)
    cat_ear(L, coat, 'M34.500 39.500L34.800 31.600L41 36Z', 'M35.800 38L36 34L39 36.600Z')
    cat_ear(L, coat, 'M43 36L48.600 32.400L49.400 40Z', 'M45 36.400L47.800 34.600L48.200 38.600Z')
    h = 'M32.500 44Q32.600 36.600 41.500 36Q50.500 36.400 51 43.600Q50.500 50.600 41.600 51Q33 50.600 32.500 44Z'
    k = fur(L, h, coat, 0.5)
    marks(L, k, coat, [('M39 35V39', 1.2), ('M41.800 35V39.600', 1.2), ('M44.600 35V39', 1.2)], ['M31 34H41V43H31Z', 'M44 34H53V42H44Z'])
    if coat[3]:
        pale(L, k, coat, oval(42, 47.6, 4.6, 3), 1)
        L.stroke('M35.600 43.600Q37.200 45.200 39 43.800M44.800 43.800Q46.600 45.200 48.200 43.600', 'ink', 0.1, 0.75, 1)
        L.shape('M40.900 45.400H43.100L42 46.800Z', 'radish', 0.6, line=0.2)
    t = 'M9 48Q12 55 25 54.600Q36 54.400 41.500 50.800Q44 48.400 41.800 47Q34 49.600 25 49Q15 48.400 12 44Q8.600 44 9 48Z'
    k = fur(L, t, coat, 0.5)
    marks(L, k, coat, [('M16 46L14.500 53', 1.5), ('M22 47L21 55', 1.5), ('M28.500 47L28 55', 1.5), ('M35 46.500L35.500 54', 1.5)], ['M30 45H45V56H30Z'])


def cat_head(L, *coat):
    """turned a little towards us; it turns at 26, 34. Eyes are drawn by the game at 22, 26.6 and 34, 26.6"""
    cat_ear(L, coat, 'M14.600 24L13.800 9.600Q20.500 11 25.500 17Z', 'M16.600 21L16.400 13.200Q20 14.600 22.400 17.600Z')
    cat_ear(L, coat, 'M31 17Q35.500 11 42.200 9.800L41.600 24Z', 'M33.800 17.600Q36.400 14.600 39.800 13.400L39.600 21Z')
    d = 'M12.600 27.500Q12.800 16.600 28 16.200Q43.400 16.600 43.800 27.500Q43 33 45 34.400Q40 38.600 28.200 39Q16.500 38.600 11.400 34.400Q13.400 33 12.600 27.500Z'
    k = fur(L, d, coat)
    marks(L, k, coat, [('M24 14.500V20.500', 1.5), ('M28.200 14.500V21.500', 1.5), ('M32.400 14.500V20.500', 1.5), ('M11 29L16 29.600', 1.2), ('M11 33L16.500 32.400', 1.2), ('M45.500 29L40.600 29.600', 1.2), ('M45.500 33L40 32.400', 1.2)],
          ['M10 12H25Q26 22 21 27Q15 30 10 26Z', 'M33 12H47V26Q39 29 34 23Z'])  # fmt: skip
    if coat[3]:
        pale(L, k, coat, 'M28.200 24Q30 30 36 32Q35 38 28.200 38.200Q21.500 38 20.500 32Q26.500 30 28.200 24Z', 1)
        L.shape('M26.600 30.400H29.900Q29.600 32.200 28.200 32.800Q26.900 32.200 26.600 30.400Z', 'radish', 0.6, line=0.3)
        L.stroke('M28.200 32.800V34M28.200 34Q26.600 36 24.600 34.800M28.200 34Q29.800 36 31.800 34.800', 'plum', 0.12, 0.6, 0.95)
        for x in (18.4, 38):
            L.shape(oval(x, 32.2, 2, 1.2), 'radish', 0.7, line=0, a=0.4, clip=k)
    L.glow(oval(28, 19, 8, 2), 1.5, 0.45, '#fff8e4', k)


def cat_leg(L, *coat):
    """hangs from 28, 18: 17 long, a soft paw that points right"""
    d = 'M23.800 17Q24 14 28 14Q32.200 14 32 18Q31.600 24 31 28.600Q35 28.800 35.200 32Q35 34 32 34H26Q24.600 33.800 24.800 31Q25 24 23.800 17Z'
    k = fur(L, d, coat, 0.5, 'column')
    marks(L, k, coat, [('M23 20L29 21', 1.4), ('M23 24.500L29 25.500', 1.3)], [])
    if coat[3]:
        pale(L, k, coat, 'M23 29.500H36.500V35H23Z', 0.9)
        L.stroke('M31.800 32V33.600M33.400 32V33.600', coat[0], 0.05, 0.4, 0.6)


def cat_tail(L, *coat):
    """from its root at 40, 44 up to a soft tip; it swings there"""
    d = 'M42.600 46Q34 49.600 27.600 43Q22 36 23.500 26Q24 19.600 20.600 16.600Q19 13.800 22 12.400Q27.600 13.400 28.800 20Q29.600 28 30.400 33.600Q33 41 41 41.200Z'
    k = fur(L, d, coat)
    marks(L, k, coat, [('M22 30L31 28', 1.6), ('M23 36.500L32 33', 1.6), ('M27 43L34 38', 1.6), ('M22 23.500L30 22', 1.6)], ['M18 10H31V24H18Z'])
    if coat[3] == 'socks':
        pale(L, k, coat, oval(22, 14.6, 3.6, 3), 0.8)


for n, q in CATS.items():
    for p, f in dict(body=cat_body, sit=cat_sit, curl=cat_curl, head=cat_head, leg=cat_leg, tail=cat_tail).items():
        thing(f'c_cat_{n}_{p}', 56, 56, None, False, 5, 1.16)(lambda L, f=f, q=q: f(L, *q))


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
