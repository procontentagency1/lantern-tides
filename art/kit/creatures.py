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
    L.shape(hewn(p('M6 26.400L8.800 25.800L9.600 22.800L14.600 22L20 21.200L25.400 22L30.400 22.800L31.200 25.800L34 26.400L32.200 28.800L32.800 31L29.600 32.400L26 34.600L20 35.200L14 34.600L10.400 32.400L7.200 31L7.800 28.800Z'), 0.05, 0.26), 'red_cloth', 0.62, form='dome', line=line, mottle=0.06)  # fmt: skip
    L.shape(
        hewn(p('M10.600 30L13.600 28L20 27.400L26.400 28L29.400 30L27.600 32.200L24.600 33.800H15.400L12.400 32.200Z'), 0.05, 0.3),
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
        hewn(p('M7.200 27.600L7.800 24.800L12.600 25L15 23.400L16.600 20.600L20.200 22.800L18.600 26.200L15.600 28.200L9.600 29Z'), 0.05, 0.24), 'red_cloth', 0.46, line=line
    )
    L.shape(hewn(p('M17 23.600L14.600 20.400L14.200 16L16 11.800L19 9.400L22.600 8.400L21.200 11L21.800 12.400L20.600 13.600L21.600 15.800L23.200 14.600L23.600 12.800L25 12.900L27 11.400L28 15L27 19L24.400 22.400L21 24.200Z'), 0.04, 0.2), 'red_cloth', 0.66, form='dome', line=line)  # fmt: skip
    L.stroke(p('M17.400 15.500Q18 12.800 19.600 11.600'), 'red_cloth', 1, 0.9, 0.7)
    L.stroke(p('M21.400 15.500Q21.400 17.500 20.600 18.600'), 'red_cloth', 0.02, 0.6, 0.9)


def leg(L, p, line=LINE):
    """hangs from 10, 14 and points right: a thigh, a knee, a pointed foot"""
    L.shape(hewn(p('M9 15.600L9.400 12.600L14.600 12.200L17.800 11L20.200 14L20.400 18.600L19.400 24L17.600 19.600L16.600 16L13.800 15.200Z'), 0.04, 0.2), 'red_cloth', 0.44, line=line)  # fmt: skip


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


def ragged(x, y, rx, ry, n, deep=0.09, a0=0.0):
    """an outline of n feathers that end in points: long ones and short ones, all leaning back"""
    d = ''
    for i in range(n):
        a = a0 + i / n * 2 * math.pi
        m = a + 2 * math.pi / n * 0.78
        w = (1.5, 0.7, 1.1, 0.5, 1.3, 0.8, 0.6)[i % 7]
        e = 1 - deep * 0.7
        d += f'{"L" if d else "M"}{x + math.cos(a) * rx * e:.2f} {y + math.sin(a) * ry * e:.2f}Q{x + math.cos((a + m) / 2) * rx * (1 + deep * 0.5):.2f} {y + math.sin((a + m) / 2) * ry * (1 + deep * 0.5):.2f} {x + math.cos(m) * rx * (1 + deep * w):.2f} {y + math.sin(m) * ry * (1 + deep * w):.2f}'
    return d + 'Z'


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
            inside(L, k, turn_arc(px, py, size, turn), m, max(0.05, v + lit - 0.17), 0.55, 0.42)
            inside(L, k, turn_arc(px, py - 0.7, size, turn), m, min(1, max(0.05, v + lit + 0.2)), 0.8, 0.5)


def turn_arc(x, y, s, a):
    c, q = math.cos(math.radians(a)), math.sin(math.radians(a))
    f = lambda u, w: (x + u * c - w * q, y + u * q + w * c)
    A, B, C = f(-s * 0.6, 0.4 * s), f(0, -s * 0.75), f(s * 0.6, 0.4 * s)
    return f'M{A[0]:.2f} {A[1]:.2f}Q{B[0]:.2f} {B[1]:.2f} {C[0]:.2f} {C[1]:.2f}'


def hen_body(L, back, belly, crest):
    """a powder puff with a tail like a sea fan; it stands on its legs at 27, 40"""
    for a, l, v in ((-74, 15, 0.4), (-28, 15, 0.5), (-51, 18, 0.62)):
        leaf(L, 15.5, 29, l, a, crest, v, 0.42)
    d = hewn('M10 25L15.600 24.600L20 20.600L25 18.800L30 16.400L36.600 17L41.400 21L44 26.600L43.600 31L45 33L42.600 35.200L42.800 38L39 38.800L37 41.800L33.400 40.800L30.400 43.200L27 41.400L22.600 42.200L20.600 39.400L16.600 38.800L16 35.600L12.800 34L13.400 31L9.600 29.400L12.400 27.400Z', 0.06, 0.24)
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
    d = ragged(28, 28, 20, 19, 22, 0.095)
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
    d = hewn('M16.600 41L17.600 35.600L16.400 33.600L19 31L19.400 25.600L22.200 21L26.600 18.200L32 18.600L36 21.600L37.600 25.800L36.800 30.400L34.800 33.400L36.800 35.600L34.800 37.200L36 40L33.800 43L25 45Z', 0.06, 0.28)
    L.shape(hewn('M35.800 25.200L40.600 26L43.800 28.600L43.400 31L41.400 30.400L38.400 32L35.600 31.600Z', 0.05, 0.24), 'orange', 0.62, form='dome', line=0.5)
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
    d = hewn('M35.400 20.800L35.800 25.400L33 30L28.800 34.800L26.600 33L23 36.400L21.200 33.600L16.600 35.400L16.200 32L10.400 32L12.800 29L8.600 27L15.600 26.400L20.600 24L25 20L30.600 18.400Z', 0.05, 0.2)
    L.shape(d, back, 0.52, form='dome', line=0.55, mottle=0.03)
    k = L.mask(d)
    for q in ('M32 24L29.600 29L26.600 33', 'M29 23.600L25.600 29L21.200 33.600', 'M26 24L21.600 28.400L16.200 32', 'M23 25L18.600 27.600L12.800 29'):
        L.stroke(q, back, 0.12, 0.6, 0.7)
    L.glow('M22 24.500Q28 18.800 34 21.600Q28 21 22 24.500Z', 1, 0.7, '#fff8e4', k)


def hen_leg(L, back, belly, crest):
    """hangs from 28, 20: a short shank and a webbed foot, 12 long"""
    L.stroke('M28 19L27.200 24.600L28.400 30.600', 'copper', 0.1, 2.9, 1, False)
    L.stroke('M28 19L27.200 24.600L28.400 30.600', 'orange', 0.56, 1.9, 1, False)
    L.shape(hewn('M24 32.800L27 29L29.600 29L36 31.400L35.600 33L32.600 32.200L33 34L29.400 32.600L27 33.600Z', 0.04, 0.22), 'orange', 0.6, line=0.45)


for n, q in HENS.items():
    for p, f in dict(body=hen_body, puff=hen_puff, head=hen_head, wing=hen_wing, leg=hen_leg).items():
        thing(f'c_{n}_{p}', 56, 56, None, False, 5, 1.16)(lambda L, f=f, q=q: f(L, *q))


# ---------- Wren's cat, seen from the side, looking right: js/cat.js joins the parts ----------
CAT = 'body sit curl head tail arm fore thigh shank paw'.split()
CAT_LEGS = CAT[5:]  # these five once more in shade, for the two legs on her far side: js/cat.js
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
    d = hewn('M10 32L11.400 27.600L15.400 24.800L21 24.400L27 26.200L33.400 26.400L37.200 23.400L42 21.800L47.400 24L50.200 29L49.400 34.600L46.800 37L45.600 40.600L41 42.400L36.600 40.400L30 38.600L24.600 38.800L21.400 42L16 43L12 40.600L12.200 37Z', 0.06, 0.3)
    k = fur(L, d, coat)
    marks(L, k, coat, [('M17 22Q19 28 17.600 33', 1.7), ('M22.500 22Q24.500 28 23 33.500', 1.7), ('M28 23Q30 28 28.600 33.500', 1.7), ('M34 23Q35.600 28 34.400 32.500', 1.6), ('M12 28Q14.500 32 13.600 37', 1.5)],
          ['M12 22Q24 20 26 28Q23 34 15 32Q9 30 12 22Z', 'M31 21Q41 20 40 27Q35 31 30 28Z'])  # fmt: skip
    pale(L, k, coat, 'M20 43Q30 38.500 44 40Q50 36 49 30Q46.500 34 43 37Q32 38 20 43Z')
    L.shade('M10 38Q26 45 48 39V46H9Z', 2.2, 0.26, '#4a3560', clip=k)
    L.glow('M14 26.500L21 25.600L27 27.400L33.600 27.600L38 24.600L43 23L38 27L33 29L26 28.800L20 27Z', 0.8, 0.5, '#fff8e4', k)
    for q in ('M36.600 27L39.400 30.600L39.200 35.400', 'M15.400 29.600L20.600 31L23 34.600L21.800 39.600'):  # shoulder, thigh
        inside(L, k, q, coat[0], 0.07, 0.65, 0.6)


def cat_sit(L, *coat):
    """upright on her haunches, front paws together; the head sits at 36, 22, the tail is painted along"""
    t = hewn('M15.600 51.600L8.600 50.400L4.800 46.600L5.200 42.200L8.600 39.600L11 41.200L9.400 44L11 46L17 46.400L24 48.400L28 51L25.600 53.600H19Z', 0.06, 0.32)
    k = fur(L, t, coat, 0.5)
    marks(L, k, coat, [('M12 45L11 50', 1.4), ('M17 45.500L16 52', 1.4), ('M21 46L20.500 53', 1.4)], ['M5 40H13V48H5Z'])
    d = hewn('M33 21L38.600 23L40.400 27L43 29.400L40.800 30.800L42.200 33.600L39.800 34.600L40.200 41L39.600 48L42.400 50.800L42 53.600H33.600L31.600 51.800L30.600 53.800H18L14 51L12.200 45.600L13.200 39.600L17 34L22 29.600L25.600 24.400Z', 0.06, 0.28)
    k = fur(L, d, coat)
    marks(L, k, coat, [('M20 30Q25 32 26.500 36.500', 1.6), ('M16.500 35Q22 36.500 23 41', 1.6), ('M14 41Q19 42 20.500 46', 1.6), ('M25 25Q29.500 27 31 31', 1.5)],
          ['M20 26Q30 24 28 34Q22 40 14 37Z', 'M12 44Q22 40 25 48Q22 56 12 54Z'])  # fmt: skip
    pale(L, k, coat, 'M34 25Q40 28 39.600 36Q37 42 34.500 36Q32 30 34 25Z', 1.6)
    if coat[3] in ('socks', 'patches', 'tabby'):
        pale(L, k, coat, 'M32.500 50.500H42V54H32.500Z', 0.8)
    L.stroke('M34.200 40L35.600 45L34.800 53', coat[0], 0.06, 0.7, 0.65)  # between the front legs
    L.stroke('M17 46.500L19 41.400L23.600 39.400L28.600 41.200L30.600 45.600L29 50.600L31.600 52', coat[0], 0.08, 0.7, 0.62)  # the thigh, with a knee
    L.stroke('M26 26.600L28.600 30.600L28.200 35', coat[0], 0.08, 0.6, 0.5)  # the shoulder blade
    L.stroke('M37.600 51.600V53.200M39.400 51.600V53.200', coat[0], 0.05, 0.4, 0.6)
    L.glow('M22 31Q27 24.600 33 24Q27 28 22 31Z', 1.3, 0.5, '#fff8e4', k)


def cat_ear(L, coat, d, inner):
    L.shape(d, coat[0], max(0.05, coat[1] - 0.08), line=0.5)
    if coat[3]:
        L.shape(inner, 'radish', 0.72, line=0, a=0.75)


def cat_curl(L, *coat):
    """asleep: a round loaf, the nose under the tail"""
    d = hewn('M6.800 47L8 41L12 35.800L18.400 32.200L25 31.400L30 33.400L36.600 32.600L44 36L50 41L51.600 47L48 52L40 54H17L10 52Z', 0.06, 0.3)
    k = fur(L, d, coat)
    marks(L, k, coat, [('M17 31Q21 36 20 42', 1.7), ('M23.500 30Q27.500 35 26.500 41', 1.7), ('M30 30Q34 35 33 40', 1.7), ('M11 36Q15 40 14.500 46', 1.6)],
          ['M10 32Q24 28 25 38Q20 46 8 43Z', 'M30 29Q41 30 38 37Q32 40 28 36Z'])  # fmt: skip
    L.glow('M14 36.600L19 33.800L25 32.800L30 34.800L36 34L30 36.600L24 35Z', 0.9, 0.55, '#fff8e4', k)
    for q in ('M12.600 45L15.400 39.400L21 37.400L27 39.800L29.600 45', 'M29.600 34.600L32 37.600L31.600 40.600'):  # thigh and shoulder
        inside(L, k, q, coat[0], 0.07, 0.7, 0.6)
    cat_ear(L, coat, 'M34.500 39.500L34.800 31.600L41 36Z', 'M35.800 38L36 34L39 36.600Z')
    cat_ear(L, coat, 'M43 36L48.600 32.400L49.400 40Z', 'M45 36.400L47.800 34.600L48.200 38.600Z')
    h = hewn('M31.800 45.600L33 40.600L36.600 37L41.600 35.800L47 36.800L50.400 40.400L52 45.600L50 47L49.800 49.600L46 50.600L42 51.600L37.600 50.600L34 49.600L33.800 47Z', 0.06, 0.3)
    k = fur(L, h, coat, 0.5)
    marks(L, k, coat, [('M39 35V39', 1.2), ('M41.800 35V39.600', 1.2), ('M44.600 35V39', 1.2)], ['M31 34H41V43H31Z', 'M44 34H53V42H44Z'])
    if coat[3]:
        pale(L, k, coat, oval(42, 47.6, 4.6, 3), 1)
        L.stroke('M35.600 43.600Q37.200 45.200 39 43.800M44.800 43.800Q46.600 45.200 48.200 43.600', 'ink', 0.1, 0.75, 1)
        L.shape('M40.900 45.400H43.100L42 46.800Z', 'radish', 0.6, line=0.2)
    t = hewn('M8.400 47L11 51.600L17 54.400L26 55L35 53.800L41 51.600L44.400 48.600L40.600 46.800L33 49L25 49.200L17.400 47.600L12.600 43.400L9 43.800Z', 0.06, 0.32)
    k = fur(L, t, coat, 0.5)
    marks(L, k, coat, [('M16 46L14.500 53', 1.5), ('M22 47L21 55', 1.5), ('M28.500 47L28 55', 1.5), ('M35 46.500L35.500 54', 1.5)], ['M30 45H45V56H30Z'])


def cat_head(L, *coat):
    """turned a little towards us; it turns at 26, 34. Eyes are drawn by the game at 22, 26.6 and 34, 26.6"""
    cat_ear(L, coat, 'M14 25L12.200 9L13.400 8.200L20 11.600L25.600 17.200Z', 'M16.600 21L16.400 13.200Q20 14.600 22.400 17.600Z')
    cat_ear(L, coat, 'M31 17.200L36.400 11.600L42.800 8.200L44 9L42.400 25Z', 'M33.800 17.600Q36.400 14.600 39.800 13.400L39.600 21Z')
    d = hewn('M12.400 26.600L14.200 21L19 17.200L24.600 15.800L28 16.800L31.600 15.800L37.200 17.200L42 21L44 26.600L43.200 29.400L46.400 31L43.400 32.400L45.600 35L41 35.600L36.600 38L32 38.400L28.200 39.800L24.400 38.400L19.800 38L15.400 35.600L10.800 35L13 32.400L10 31L13.200 29.400Z', 0.06, 0.3)
    k = fur(L, d, coat)
    marks(L, k, coat, [('M24 14.500V20.500', 1.5), ('M28.200 14.500V21.500', 1.5), ('M32.400 14.500V20.500', 1.5), ('M11 29L16 29.600', 1.2), ('M11 33L16.500 32.400', 1.2), ('M45.500 29L40.600 29.600', 1.2), ('M45.500 33L40 32.400', 1.2)],
          ['M10 12H25Q26 22 21 27Q15 30 10 26Z', 'M33 12H47V26Q39 29 34 23Z'])  # fmt: skip
    if coat[3]:
        pale(L, k, coat, 'M28.200 24Q30 30 36 32Q35 38 28.200 38.200Q21.500 38 20.500 32Q26.500 30 28.200 24Z', 1)
        L.stroke('M17.600 24L20.600 22.400L24 23.200M38.800 24L35.800 22.400L32.400 23.200', coat[0], 0.08, 0.65, 0.5)  # the brow
        for q in ('M20 32.600L12.500 31.800M20.400 34L13.500 35.600', 'M36.400 32.600L44 31.800M36 34L43 35.600'):
            L.stroke(q, 'cloud', 1, 0.4, 0.8)
        L.shape('M26.600 30.400H29.900Q29.600 32.200 28.200 32.800Q26.900 32.200 26.600 30.400Z', 'radish', 0.6, line=0.3)
        L.stroke('M28.200 32.800V34M28.200 34Q26.600 36 24.600 34.800M28.200 34Q29.800 36 31.800 34.800', 'plum', 0.12, 0.6, 0.95)
        for x in (18.4, 38):
            L.shape(oval(x, 32.2, 2, 1.2), 'radish', 0.7, line=0, a=0.4, clip=k)
    L.glow(oval(28, 19, 8, 2), 1.5, 0.45, '#fff8e4', k)


def cat_arm(L, *coat):
    """a front leg from the shoulder at 28, 18 to the elbow at 28, 27"""
    k = fur(L, hewn('M22.800 17.400L25 13.800L30.600 13.600L33.400 17.400L32.600 22L31.400 27L29.800 30.200H26.400L25 27L23.600 22Z', 0.05, 0.3), coat, 0.2, 'column')
    marks(L, k, coat, [('M22.500 20.500L30 22', 1.3)], ['M22 12H30V24H22Z'])


def cat_fore(L, *coat):
    """from the elbow at 28, 18 to the wrist at 28, 27.5"""
    k = fur(L, hewn('M24.800 17.600L26.400 15L30 15.200L31.400 17.800L30.800 23L30.800 28L29.200 30L26.400 29.800L25.200 28L25.400 23Z', 0.05, 0.3), coat, 0.45, 'column')
    marks(L, k, coat, [('M24 20L29 21', 1.2), ('M24 24L29 25', 1.2)], [])
    if coat[3]:
        pale(L, k, coat, 'M24 26.500H32V31H24Z', 1)


def cat_thigh(L, *coat):
    """a hind leg from the hip at 28, 18 to the knee at 28, 27"""
    k = fur(L, hewn('M20.400 17.600L22.600 13L28 11.200L33 13.400L34.800 18L33.200 23.400L31.200 28L29.600 30.400H26.400L24.200 27.200L21.600 23Z', 0.05, 0.3), coat, 0.2)
    marks(L, k, coat, [('M20 18.500L28 20.500', 1.4), ('M21.500 23L28.500 24.500', 1.3)], ['M19 10H29V22H19Z'])


def cat_shank(L, *coat):
    """from the knee at 28, 18 to the hock at 28, 27.5"""
    k = fur(L, hewn('M24.200 17.800L26 14.600L30.200 14.600L32 17.800L30.800 23L30.400 28L29 30L26.200 29.600L25.200 27.400L25 22.600Z', 0.05, 0.3), coat, 0.45, 'column')
    marks(L, k, coat, [('M24 20L29.500 21', 1.2), ('M24 24L29 25', 1.2)], [])
    if coat[3]:
        pale(L, k, coat, 'M24 27H32V31H24Z', 1)


def cat_paw(L, *coat):
    """it turns at 28, 18 and stands on y = 22, the toes to the right"""
    k = fur(L, hewn('M24.800 17.800L26.400 15.600L30 15.600L32.600 16.800L35 19L35.200 21L33.400 22.200H26.200L24.800 20.600Z', 0.05, 0.3), coat, 0.45)
    if coat[3]:
        pale(L, k, coat, 'M23 14H37V24H23Z', 0.9)
        L.stroke('M31.400 19.400L31.800 21.600M33.400 19.400L33.700 21.400', coat[0], 0.05, 0.45, 0.7)


def cat_tail(L, *coat):
    """from its root at 40, 44 up to a soft tip; it swings there"""
    d = hewn('M42.600 45.600L36 47.600L30 45.600L25.400 40.400L23 33L23.400 25.600L22.400 20.600L18.800 16.800L19.400 12.600L23.600 11.400L28 15L30 21L29.600 28L31.200 34.600L35 39.600L41 41.400Z', 0.05, 0.34)
    k = fur(L, d, coat)
    marks(L, k, coat, [('M22 30L31 28', 1.6), ('M23 36.500L32 33', 1.6), ('M27 43L34 38', 1.6), ('M22 23.500L30 22', 1.6)], ['M18 10H31V24H18Z'])
    if coat[3] == 'socks':
        pale(L, k, coat, oval(22, 14.6, 3.6, 3), 0.8)


for n, q in CATS.items():
    for p, f in dict(body=cat_body, sit=cat_sit, curl=cat_curl, head=cat_head, tail=cat_tail, arm=cat_arm, fore=cat_fore, thigh=cat_thigh, shank=cat_shank, paw=cat_paw).items():
        thing(f'c_cat_{n}_{p}', 56, 56, None, False, 5, 1.16)(lambda L, f=f, q=q: f(L, *q))
        if p in CAT_LEGS:
            thing(f'c_cat_{n}_far_{p}', 56, 56, None, False, 5, 1.16)(lambda L, f=f, q=q: f(L, q[0], max(0.05, q[1] - 0.13), *q[2:]))


# ---------- a scarf for a small friend: js/company.js ties it ----------
SCARF = 'cat pip end'.split()
SCARVES = {  # the cloths of js/looks.js, in the same order: material, its value, the stripes
    'linen': ('cream', 0.9, 'red_cloth'),
    'straw': ('yellow', 0.7, 'cream'),
    'rust': ('copper', 0.6, 'cream'),
    'rose': ('radish', 0.72, 'cream'),
    'sage': ('sage', 0.62, 'cream'),
    'sky': ('blue', 0.74, 'cream'),
    'teal': ('teal', 0.46, 'yellow'),
    'plum': ('wisteria', 0.42, 'cream'),
}


def scarf_cat(L, m, v, stripe):
    """round the neck, seen from the side and a little from the front: fuller below the chin"""
    d = hewn('M8.600 13.600L12 15.800L17 18L22 18.200L27.400 16.400L31.400 13.200L33 16.600L32 20.400L28 23.600L22.400 25.400L16.400 24.800L11 22L7.600 18Z', 0.05, 0.3)
    L.shape(d, m, v, form='dome', line=0.5, mottle=0.04)
    k = L.mask(d)
    for q in ('M10.400 15L10 21', 'M29.800 14.600L30.800 21.600', 'M18.400 18L17.600 25'):
        inside(L, k, q, stripe, 0.8, 1.1, 0.85)
    L.shape(hewn('M11.400 21.600L14.600 20.400L17 22.400L16 25.800L12.800 26.600L10.600 24.400Z', 0.05, 0.3), m, v - 0.08, form='dome', line=0.5)  # the knot
    L.glow('M12 16.800L17 19L22 19.200L28 17.200L22 20.800L16 20.400Z', 0.8, 0.4, '#fff8e4', k)


def scarf_pip(L, m, v, stripe):
    """wound round the foot of the lantern, on top of the shell"""
    d = hewn('M9.400 18.400L14 19.800L20 20.200L26 19.800L30.600 18.400L31.800 21L30 23.400L25 24.800L20 25.200L15 24.800L10 23.400L8.200 21Z', 0.05, 0.3)
    L.shape(d, m, v, form='dome', line=0.5, mottle=0.04)
    k = L.mask(d)
    for q in ('M12.400 18.600L11.800 24.400', 'M20.200 19.600L20 25.600', 'M25 19.600L25.400 25.200'):
        inside(L, k, q, stripe, 0.8, 1.1, 0.85)
    L.shape(hewn('M27 20L30 18.800L32 20.800L31.200 23.800L28.400 24.400L26.400 22.600Z', 0.05, 0.3), m, v - 0.08, form='dome', line=0.5)


def scarf_end(L, m, v, stripe):
    """hangs from the knot at 20, 8, with a fringe"""
    d = hewn('M17.600 8L22 7.600L23.200 13L24 19.600L17.600 20.200L17.200 14Z', 0.05, 0.3)
    L.shape(d, m, v - 0.03, form='column', line=0.5, mottle=0.04)
    k = L.mask(d)
    for q in ('M16.600 12.400L24 11.800', 'M16.600 16.800L24.600 16.200'):
        inside(L, k, q, stripe, 0.8, 1.2, 0.85)
    L.stroke('M18.400 20L18.200 22.400M20.200 20L20.300 22.600M22 19.800L22.400 22.200M23.400 19.600L24.200 21.800', m, max(0.05, v - 0.2), 0.8, 1)


for n, q in SCARVES.items():
    for p, f in dict(cat=scarf_cat, pip=scarf_pip, end=scarf_end).items():
        thing(f'c_scarf_{n}_{p}', 40, 40, None, False, 5, 1.16)(lambda L, f=f, q=q: f(L, *q))


# ---------- the sea parrot, seen from the side, looking right: js/bird.js joins the parts ----------
BIRD = 'perch fly head tail wing far'.split()


def bird(n):
    return thing('c_bird_' + n, 40, 40, None, False, 5, 1.16)


@bird('perch')
def _(L):
    """sits upright on 20, 37; the neck is at 23, 12, the tail hangs from 13, 28"""
    for x in (18, 22.4):
        L.stroke(f'M{x} 32.400L{x + 0.8} 36.400M{x - 1.4} 37H{x + 3.4}', 'orange', 0.42, 1.5, 1, False)
    d = hewn('M23 8.600L28 11.400L30 16.400L29.400 23L26.400 29.400L21.400 33.200L15.600 32.400L12.600 28.400L12.800 21.600L15.400 14.400L18.800 10Z', 0.05, 0.3)
    L.shape(d, 'red_cloth', 0.6, form='dome', line=0.7, mottle=0.05)
    k = L.mask(d)
    tufts(L, k, 26.4, 22, 4.4, 8.6, 'yellow', 0.76, 16, 3)
    w = hewn('M17.400 13L21.600 14.400L23.400 19L22.200 25L18 30.400L12.200 34.400L8.800 35.200L11 29.400L12.400 22L14.400 16.400Z', 0.05, 0.3)
    L.shape(w, 'teal', 0.52, form='dome', line=0.65)
    q = L.mask(w)
    inside(L, q, 'M13.600 19Q18 22.400 23.400 20', 'yellow', 0.7, 2, 0.95)
    L.shape('M8 36L12.400 24Q17 27 22 25.400L18 31Z', 'blue', 0.44, line=0, a=0.85, clip=q)
    for e in ('M14.600 26L11 33.400', 'M17.600 26.600L13.400 32.600', 'M20.200 26.200L17 30.600'):
        inside(L, q, e, 'blue', 0.18, 0.7, 0.8)


@bird('fly')
def _(L):
    """the body stretched out in the air: neck at 31, 17, tail from 9, 21, the wings at 21, 17"""
    L.stroke('M15 25L11.600 27.600M18 25.600L14.800 28.400', 'orange', 0.42, 1.4, 1, False)
    d = hewn('M8 20.400L13 16.400L20 13.800L27.600 13L33 15L33.400 19.600L29.400 24L22.400 26.600L14.600 25.600L9.600 23.200Z', 0.05, 0.3)
    L.shape(d, 'red_cloth', 0.6, form='dome', line=0.7, mottle=0.05)
    tufts(L, L.mask(d), 23.6, 23.4, 8, 3, 'yellow', 0.76, 14, 3)


@bird('head')
def _(L):
    """turns about 18, 26"""
    L.shape(hewn('M26.600 15.400L30.600 16L32.800 19L32.400 23.400L30.600 26.200L29.400 23L26 22.400Z', 0.04, 0.24), 'orange', 0.62, form='dome', line=0.6)
    L.shape(hewn('M25 22.600L29 23L28.600 25.200L25.600 25.400Z', 0.04, 0.24), 'orange', 0.36, line=0.5)
    d = hewn('M12.600 27.600L11.200 21.600L12.800 15.600L17 11.800L22.600 11.400L26.800 14.400L28.200 19L26.600 23.400L24.400 27.800L18.400 29.400Z', 0.05, 0.3)
    L.shape(d, 'red_cloth', 0.66, form='dome', line=0.7)
    k = L.mask(d)
    L.shape('M9 9H29V13.600Q21 13.400 17.400 17.600Q14.600 20 10 19.600Z', 'blue', 0.5, line=0, a=0.95, clip=k)
    L.shape(oval(23, 18.6, 3.7, 3.5), 'cream', 0.9, line=0.3)
    L.shape(hewn('M13.400 15L9.400 11.600L14.600 12L13.400 7.800L18 11.400Z', 0.05, 0.24), 'blue', 0.62, line=0.5)


@bird('tail')
def _(L):
    """hangs from 20, 5"""
    for d, m, v in (
        ('M17.600 5L20.400 5L18.600 20L15.400 31L13.400 20Z', 'blue', 0.4),
        ('M20.200 5L23 5L25.400 19L23.600 29L20.600 20Z', 'teal', 0.5),
        ('M18 4.400L22.400 4.400L22.600 22L19.600 37L17 22Z', 'red_cloth', 0.6),
    ):
        L.shape(hewn(d, 0.05, 0.3), m, v, form='column', line=0.6)


def wing(L, dark):
    """open and lifted: the shoulder is at 24, 33, and js/bird.js folds it down through the middle"""
    d = hewn('M20 34.600L28.400 33.400L30 27.600L28 19.600L23 12.600L16 7.400L6.400 3.600L9.200 8.400L6.600 9.600L10.600 13.600L8.600 15.400L12.800 18.800L11.200 21.200L15 24L14.600 27L17.200 29.800Z', 0.05, 0.26)
    L.shape(d, 'teal', 0.52 - dark, form='dome', line=0.7)
    k = L.mask(d)
    L.shape('M4 2L24 12Q17 13.600 17.400 20Q17 26 20 31L15 32L4 14Z', 'blue', 0.46 - dark, line=0, a=0.9, clip=k)
    for q in ('M9.200 8.400L21.400 17.400', 'M10.600 13.600L21.400 21.600', 'M12.800 18.800L21.600 25.400', 'M15 24L22 28.600'):
        inside(L, k, q, 'blue', 0.16, 0.8, 0.8)
    inside(L, k, 'M20.400 11Q27.400 20 26 32', 'yellow', 0.72 - dark, 2, 0.95)


bird('wing')(lambda L: wing(L, 0))
bird('far')(lambda L: wing(L, 0.16))


# ---------- wind bells of glass: they hang in the plane tree, and js/leap.js swings them from 13, 0 ----------
WINDBELLS = 'blue radish yellow'.split()


def windbell(L, m):
    L.stroke('M13 0V9', 'bark', 0.34, 1, 1, False)
    d = hewn('M13 7.600L17.600 8.800L21 12L22.600 16.400L21.600 20.800L18.400 23.200L7.600 23.200L4.400 20.800L3.400 16.400L5 12L8.400 8.800Z', 0.05, 0.3)
    L.shape(d, m, 0.68, form='dome', line=0.6)
    k = L.mask(d)
    L.shape('M2 17.600Q13 21 24 17.600V24H2Z', m, 0.46, line=0, a=0.55, clip=k)
    L.stroke('M4 18Q13 21 22 18', 'cream', 0.95, 1, 0.9, False)
    L.glow('M7.400 12.400L10 10L9.200 16.400L6.600 17Z', 1, 0.3)
    L.shape(oval(13, 23.4, 6, 1.3), m, 0.3, line=0.4, a=0)
    L.stroke('M13 19V30', 'linen', 0.5, 0.8, 1, False)
    L.shape(oval(13, 25.4, 1.7, 1.7), 'brass', 0.66, line=0.4)
    p = hewn('M9.800 29.600L16 29.200L16.600 42L10.200 42.600Z', 0.05, 0.3)
    L.shape(p, 'paper', 0.82, form='roll', line=0.5)
    q = L.mask(p)
    inside(L, q, 'M9 38.800L18 38.400', m, 0.56, 1.8, 0.9)


for n in WINDBELLS:
    thing('c_windbell_' + n, 26, 44, None, False, 5, 1.1)(lambda L, n=n: windbell(L, n))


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
