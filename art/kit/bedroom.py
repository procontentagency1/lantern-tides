"""THE BEDROOM: first room painted with the kit. One function is one thing. Units are world units, sizes are those of the furniture in the game."""

from shapes import *
from plants import PLANTS
from rooms import STYLES, wallpaper

THINGS = {}


def foliage(L, x, y, name):
    """the crown of a plant from its row in plants.py"""
    q = dict(PLANTS[name])
    w, h = q.pop('size')
    q.pop('trails', None)
    bush(L, x, y, w, h, **q)


def thing(n, w, h, floor=None, shadow=True, seed=3):
    def g(f):
        def paint(swap={}):
            L = Painting(w, h, seed=seed)
            L.swap = swap
            f(L)
            return L.finish(shadow, floor)

        THINGS[n] = (w, h, paint)
        return f

    return g


@thing('bed', 138, 76, (69, 75, 66, 3))
def _(L):
    plank(L, 5, 28, 6, 26, 'walnut', 0.4)
    plank(L, 113, 4, 7, 54, 'walnut', 0.4)  # far posts
    L.shape('M116 12Q118 6 126 7L128 50H116Z', 'oak', 0.42, grain=90)
    [L.stroke(f'M{q} 12V50', 'oak', 0.08, 0.35, 0.6) for q in (119, 122.5)]
    L.shape('M10 48Q8 36 18 33L112 30Q118 32 119 44V60H10Z', 'linen', 0.5, folds=[('M12 50H118', 3, -0.16)])  # mattress
    plank(L, 8, 58, 116, 10, 'oak', 0.5)
    L.shade('M8 57H124V61H8Z', 1.6, 0.6)
    L.shape(
        'M84 40C80 30 86 25 98 25C110 24 117 28 116 36C116 44 108 46 98 45C90 45 86 45 84 40Z',
        'linen',
        0.72,
        form='dome',
        folds=[
            ('M88 41Q98 36 112 40', 1.6, -0.2),
            ('M92 29Q96 33 95 38', 1.4, -0.16),
            ('M108 28Q105 32 107 36', 1.4, -0.14),
            ('M90 33Q98 28 108 31', 3, 0.12),
        ],
    )
    L.shade('M78 38Q90 48 116 44V49H78Z', 2.4, 0.42)
    q = 'M10 46C9 38 14 33 24 32C44 28 66 29 84 31C92 32 95 38 94 47C95 54 93 60 95 65C90 68 86 63 80 65C72 68 66 64 58 66C48 69 42 64 32 66C24 68 18 64 12 66C10 60 11 52 10 46Z'
    k = L.mask(q)
    folds = [
        ('M26 45Q24 56 27 66', 2, -0.34),
        ('M44 46Q46 57 43 66', 2.4, -0.32),
        ('M62 46Q60 58 63 66', 2, -0.34),
        ('M80 46Q82 56 79 65', 2.2, -0.32),
        ('M34 47Q33 58 36 65', 2, 0.2),
        ('M53 47Q54 58 52 66', 2, 0.2),
        ('M71 47Q70 58 73 65', 2, 0.2),
        ('M12 44Q50 40 93 44', 3.4, 0.26),
        ('M30 37Q48 33 60 38', 3, 0.08),
    ]
    L.shape(q, 'red_cloth', 0.55, folds=folds, grain=80, reach=6)
    for i, (x, w, b) in enumerate([(10, 14, 'cream'), (38, 13, 'blue'), (66, 14, 'yellow')]):  # patches follow the folds
        L.shape(
            f'M{x + 5} 28H{x + w + 5}Q{x + w + 1} 40 {x + w} 45V70H{x}V45Q{x + 1} 40 {x + 5} 28Z',
            b,
            0.55,
            folds=folds,
            grain=80,
            reach=6,
            line=0,
            clip=k,
            a=0.9,
        )
        for z in (x + 0.8, x + w - 0.8):
            L.stroke(f'M{z + 4} 31Q{z} 40 {z} 45V64', b, 0.1, 0.28, 0.5)
    L.stroke('M12 52Q50 49 93 52', 'red_cloth', 0.1, 0.3, 0.5)
    L.stroke('M11 59Q50 57 94 59', 'red_cloth', 0.1, 0.3, 0.5)
    L.glow('M34 32Q60 28 88 32Q92 36 90 42Q66 34 40 38Z', 3, 0.34, clip=k)
    L.shape(
        'M84 34C89 33 94 36 95 43C95 52 94 58 95 65C91 67 88 65 85 65C86 56 83 44 84 34Z',
        'linen',
        0.62,
        grain=90,
        folds=[('M89 38Q90 52 90 64', 1.6, -0.16)],
    )  # turned-down sheet
    plank(L, 2, 34, 7, 41, 'oak', 0.55)
    plank(L, 122, 9, 9, 66, 'oak', 0.55)
    L.shape(oval(5.5, 31.500, 4.2, 4), 'brass', form='dome', v=0.58, mottle=0.03)
    L.shape('M120.500 10Q122 3 126.500 3T132.500 10Z', 'oak', 0.7)
    L.shade('M10 67H122V69H10Z', 1.4, 0.4)


@thing('nightstand', 58, 44, (29, 43, 27, 2.4))
def _(L):
    plank(L, 5, 8, 48, 33, 'walnut', 0.4)
    [plank(L, x, 36, 5, 8, 'walnut', 0.38, veins=False) for x in (6, 47)]
    drawer(L, 8.5, 10, 41, 13)
    drawer(L, 8.5, 24.5, 41, 13)
    L.shade(rect(5, 7, 48, 4), 1.6, 0.6)
    L.shape('M6 1.500H52L56.500 6H1.500Z', 'oak_light', 0.74, grain=0, reach=18, line=0.35)
    plank(L, 1.2, 5.600, 55.600, 3.4, 'oak', 0.56, veins=False)
    L.shape(
        'M22 4.5L38 3.5L41 6.5V11L36 12.500L25 11.500V6.500Z', 'cream', 0.66, line=0.35, folds=[('M25 6.800H40', 1, 0.16)]
    )  # crochet mat


@thing('tablelamp', 32, 41)
def _(L):
    L.shape('M13 41Q9 34 13 29Q15 26 14.500 23H17.500Q17 26 19 29Q23 34 19 41Z', 'glaze', 0.56, form='column', grain=90)
    L.stroke('M11.6 34Q16 36 20.6 34', 'blue', 0.2, 0.6, 0.7)
    L.shape(
        'M10.500 2H21.500L29 23Q16 27 3 23Z',
        'lampshade',
        0.66,
        form='column',
        grain=90,
        reach=12,
        folds=[('M16 6V24', 7, 0.22), ('M4 22.600Q16 26 28 22.600', 1.4, -0.24)],
    )
    [L.stroke(f'M{16 + q * .5} 3L{16 + q * 1.15} 23.600', 'lampshade', 0.15, 0.25, 0.4) for q in (-8, -4, 0, 4, 8)]


@thing('books', 19, 15)
def _(L):
    for x, y, w, h, b in ((1, 10, 17, 4.6, 'blue'), (2.6, 5.8, 14.5, 4.2, 'yellow'), (1.6, 1.8, 14, 4, 'red_cloth')):
        L.shape(rect(x, y, w, h), b, 0.5, grain=0, line=0.38)
        L.shape(rect(x + w - 2.6, y + 0.8, 2.5, h - 1.6), 'paper', 0.7, line=0.2)
        L.stroke(f'M{x + 3} {y + .5}V{y + h - .4}', 'brass', 0.8, 0.5, 0.8)


@thing('bigplant', 82, 81, (41, 80, 24, 3))
def _(L):
    L.shape('M22 55H60L55 77Q54 80 51 80H31Q28 80 27 77Z', 'terracotta', 0.5, form='column', grain=8, reach=10, mottle=0.1)
    L.shape('M19.500 50Q41 47 62.500 50V56Q41 59 19.500 56Z', 'terracotta', 0.64, form='column', grain=0)
    L.shade('M21 57Q41 60 61 57V60H21Z', 1.4, 0.5)
    L.shape('M22 51Q41 48.500 60 51Q41 53.500 22 51Z', 'soil', 0.4, line=0.25)
    L.shade('M27 51Q41 49.500 55 51Q41 53 27 51Z', 1.2, 0.5)
    foliage(L, 41, 52, 'bigplant')
    L.shape(
        'M20.500 51.600Q41 55.600 61.500 51.600L62.500 52V56Q41 59 19.500 56V52Z',
        'terracotta',
        0.62,
        form='column',
        grain=0,
        line=0.35,
    )  # front of the rim, over the roots
    for k in range(PLANTS['bigplant'].get('trails', 0)):  # vines over the rim, right and left in turn
        trailing(L, 53 if k % 2 == 0 else 31, 52, 1 if k % 2 == 0 else -1, 14 - 4 * k)
    L.stroke('M28 64Q30 72 32 77', 'terracotta', 0.95, 0.8, 0.35)


@thing('rugR', 98, 15, shadow=False)
def _(L):
    for i, (b, v) in enumerate(
        [('red_cloth', 0.42), ('cream', 0.55), ('red_cloth', 0.56), ('blue', 0.55), ('cream', 0.66), ('red_cloth', 0.6)]
    ):
        k = 1 - i * 0.155
        L.shape(oval(49, 7.500, 48 * k, 6.8 * k), b, v, line=0.3 if i == 0 else 0.16, grain=0, reach=4, texture=0.12, edge=0.06)
        for t in range(int(44 * k)):
            a = t / int(44 * k) * 6.283
            X, Y = 49 + math.cos(a) * 48 * (k - 0.07), 7.5 + math.sin(a) * 6.8 * (k - 0.07)
            L.stroke(f'M{X - 1} {Y - .3}L{X + 1} {Y + .4}', b, 0.12, 0.24, 0.38)


@thing('painting', 43, 34)
def _(L):
    [plank(L, *q, 'walnut', 0.5, veins=False) for q in ((1, 1, 41, 5), (1, 28, 41, 5), (1, 1, 5, 32), (37, 1, 5, 32))]
    k = L.mask(rect(6, 6, 31, 22))
    L.shape(rect(6, 6, 31, 22), 'sky', 0.62, line=0.3)
    L.shape('M8 12Q14 7 20 11Q26 9 28 13Q18 15 8 12Z', 'cloud', 0.7, line=0, clip=k)
    L.shape('M4 22Q12 12 17 14Q22 9 27 15Q33 15 40 22V30H4Z', 'hills', 0.5, line=0, clip=k)
    L.shape('M15.500 15Q18 11.600 22 10.600Q25 12 26 14.500Q23 13.600 21 15Q18 14 15.500 15Z', 'cloud', 0.85, line=0, clip=k)
    L.shape('M4 21Q20 17 40 23V30H4Z', 'leaf_green', 0.6, line=0, clip=k)
    L.shade('M6 6H37V28H34.500V8.500H6Z', 1.4, 0.5)


@thing('hanglamp', 23, 52)
def _(L):
    L.stroke('M11.500 0V34', 'iron', 0.1, 0.8, 1, False)
    L.glow(oval(11.5, 45, 8, 6), 3, 0.1)
    L.shape('M9.500 32H13.500V36H9.500Z', 'brass', 0.5)
    L.shape('M1 44Q2 36 11.500 35Q21 36 22 44Q11.500 47.500 1 44Z', 'panelling', 0.5, form='dome')
    L.shape(oval(11.5, 44.200, 10, 1.7), 'lampshade', 0.92, line=0.25)
    L.shape(oval(11.500, 46.200, 3.6, 3.8), 'lampshade', 0.97, line=0.25, texture=0.01, mottle=0.01)


@thing('winB', 133, 120)
def _(L):
    x, y, w, h = 40, 18, 54, 44
    plank(L, x - 7, y - 7, w + 14, h + 14, 'oak_light', 0.5)
    k = L.mask(rect(x, y, w, h))
    L.shape(rect(x, y, w, h), 'sky', 0.55, g=-0.3, line=0.3)
    for d, v in (
        ('M44 34Q46 26 54 27Q58 19 66 23Q74 20 76 28Q84 28 86 35Q64 38 44 34Z', 0.62),
        ('M50 33Q56 27 62 30Q68 25 74 31Q78 31 80 34Q64 36 50 33Z', 0.92),
    ):
        L.shape(d, 'cloud', v, line=0, clip=k, steps=0.7)
    L.shape('M38 50Q48 40 58 45Q70 38 80 44Q88 41 98 46V60H38Z', 'hills', 0.52, line=0, clip=k)
    L.shape('M38 50.500H98V64H38Z', 'sea', 0.45, line=0, clip=k, grain=0, reach=14, texture=0.14)
    [
        L.stroke(f'M{a} {b}H{a + c}', 'sea', 0.98, 0.5, 0.7)
        for a, b, c in ((46, 54, 9), (66, 56.500, 12), (54, 59, 7), (78, 53, 8))
    ]
    L.shade('M40 18H94V62H90V22H40Z', 2, 0.5, clip=k)
    plank(L, 65.500, y, 3.2, h, 'oak_light', 0.56, veins=False)
    plank(L, x, 37, w, 2.8, 'oak_light', 0.6, veins=False)
    L.shape('M33 66H101L106 70H28Z', 'oak_light', 0.82, line=0.35)
    plank(L, 28, 69.500, 78, 4.600, 'oak', 0.56, veins=False)
    L.shade('M30 74H104V76H30Z', 1.4, 0.4)
    left_side = 'M10 10H52C54 30 47 48 26 62C24 78 28 98 27 117Q22 119.500 17 117.500T7 117C9 84 6 44 10 10Z'
    right_side = 'M123 10H81C79 30 86 48 107 62C109 78 105 98 106 117Q111 119.500 116 117.500T126 117C124 84 127 44 123 10Z'
    F = [
        ('M18 12Q20 42 16 60', 2.4, -0.38),
        ('M28 12Q32 38 21 60', 2.6, -0.4),
        ('M39 12Q41 34 26 58', 2.4, -0.38),
        ('M23 12Q27 40 19 58', 2.6, 0.2),
        ('M34 12Q37 36 24 58', 2.6, 0.2),
        ('M46 12Q47 30 32 54', 2.6, 0.2),
        ('M14 70Q17 94 13 117', 2.2, -0.38),
        ('M21 70Q23 92 21 117', 2.4, -0.34),
        ('M17 72Q20 94 17 116', 2, 0.2),
    ]
    mirrored = lambda d: re.sub(r'([MQ ])(\d+\.?\d*) (\d+\.?\d*)', lambda m: f'{m[1]}{133 - float(m[2])} {m[3]}', d)
    L.shape(left_side, 'linen', 0.58, folds=F, grain=86, reach=14, g=0.12)
    L.shape(right_side, 'linen', 0.66, folds=[(mirrored(a), b, c) for a, b, c in F], grain=94, reach=14, g=0.12)
    L.glow('M38 12H52C54 30 47 46 32 56Q44 34 38 12Z', 2.4, 0.4, clip=L.mask(left_side))
    L.glow('M81 12H92Q90 32 100 54Q86 44 81 26Z', 2.4, 0.3, clip=L.mask(right_side))
    for q in ('M8 60Q17 65 28 58L29 62Q18 69 8 64Z', 'M125 60Q116 65 105 58L104 62Q115 69 125 64Z'):
        L.shape(q, 'red_cloth', 0.62, line=0.4)
    plank(L, 4, 5.500, 125, 4, 'walnut', 0.56, form='roll')
    [L.shape(oval(q, 7.500, 3.6, 3.6), 'brass', form='dome', v=0.6, mottle=0.02) for q in (4, 129)]
    [L.shape(oval(q, 9.500, 1.5, 2.2), 'brass', 0.5, line=0.3) for q in (14, 23, 32, 42, 50, 84, 92, 102, 111, 119)]


def empty_room(W=440, H=210, door=380, seed=9, style='bedroom'):
    """an empty room from its row in rooms.py: no ink on walls and floor and little contrast, so people and things stand out"""
    q = STYLES[style]
    L = Painting(W, H, 0, seed)
    r = L.r
    wallpaper(L, W, q)
    L.shade(rect(-9, 0, W + 18, 18), 9, 0.36)
    L.shade(rect(-9, 0, 14, H), 8, 0.3)
    L.shade(rect(W - 10, 0, 20, H), 12, 0.4)
    x = 0
    while x < W:
        w = float(r.uniform(15, 21))
        L.shape(
            rect(x, 140, w, 42),
            q['panel'],
            0.5 + float(r.uniform(-0.07, 0.07)),
            grain=90,
            reach=16,
            line=0,
            texture=0.05,
            edge=0.3,
            shade=0.4,
        )
        L.stroke(f'M{x} 142V182', q['panel'], 0.02, 0.7, 0.75, False)
        x += w
    for _ in range(26):
        a, b = float(r.uniform(0, W)), float(r.uniform(144, 180))
        L.shape(oval(a, b, float(r.uniform(0.5, 1.8)), float(r.uniform(0.4, 1))), 'oak', 0.5, line=0, a=0.55)  # worn paint
    L.shade(rect(0, 141, W, 5), 2.4, 0.5)
    L.shape(rect(-2, 136.500, W + 4, 5.500), q['panel'], 0.74, line=0, grain=0, reach=20, edge=0.3, shade=0.5)
    for i, (y0, y1, n) in enumerate(
        [(181, 187, 9), (187, 195.500, 7), (195.500, 206, 6)]
    ):  # floor boards widen towards the viewer
        x = -float(r.uniform(0, 40))
        while x < W:
            w = W / n * float(r.uniform(0.8, 1.3))
            L.shape(
                rect(x, y0, w, y1 - y0),
                q['floor'],
                0.46 + i * 0.05 + float(r.uniform(-0.06, 0.06)),
                grain=0,
                reach=26,
                line=0,
                texture=0.05,
                edge=0.22,
                shade=0.3,
                g=0.05,
            )
            L.stroke(f'M{x} {y0}V{y1}', q['floor'], 0.02, 0.5, 0.8, False)
            x += w
        L.stroke(f'M0 {y1}H{W}', q['floor'], 0.02, 0.55, 0.7, False)
    L.shade(rect(0, 180, W, 5), 3, 0.5)
    X = door - 31  # plank door: frame, leaf, arched glass
    L.shade(rect(X - 13, 66, 66, 124), 7, 0.4)
    plank(L, X - 3, 60, 7, 127, 'walnut', 0.52)
    plank(L, X + 58, 60, 7, 127, 'walnut', 0.46)
    plank(L, X - 6, 54, 74, 8, 'walnut', 0.56)
    for i in range(5):
        plank(L, X + 4 + i * 10.800, 62, 10.800, 125, 'oak', 0.5 + (i % 2) * 0.05, line=0.35)
    L.shade(rect(X + 4, 61, 54, 4), 2.4, 0.55)
    L.shade(rect(X + 55, 61, 3, 126), 2, 0.4)
    arc = f'M{X + 16} 118V94Q{X + 16} 77 {X + 31} 77T{X + 46} 94V118Z'
    L.shape(f'M{X + 12.500} 121.500V94Q{X + 12.500} 73.500 {X + 31} 73.500T{X + 49.500} 94V121.500Z', 'walnut', 0.55)
    k = L.mask(arc)
    L.shape(arc, 'sky', 0.52, line=0.35)
    L.shape(f'M{X + 14} 108Q{X + 26} 100 {X + 34} 104T{X + 50} 103V122H{X + 14}Z', 'hills', 0.52, line=0, clip=k)
    L.shade(f'M{X + 46} 118V94Q{X + 46} 77 {X + 31} 77Q{X + 43} 82 {X + 42.500} 96V118Z', 1, 0.5, clip=k)
    L.stroke(f'M{X + 31} 77V118', 'walnut', 0.4, 1.7, 1, False)
    L.stroke(f'M{X + 16} 98H{X + 46}', 'walnut', 0.4, 1.7, 1, False)
    plank(L, X + 5, 134, 52, 6, 'walnut', 0.5)
    plank(L, X + 5, 170, 52, 6, 'walnut', 0.5)
    [L.shape(oval(X + 9 + i * 10.800, y, 0.9, 0.9), 'iron', 0.6, line=0.2) for i in range(5) for y in (137, 173)]
    L.shape(rect(X + 49, 146, 5, 11), 'brass', 0.4, line=0.35)
    knob(L, X + 51.500, 150, 2.2)
    plank(L, -4, -2, W + 8, 12, 'walnut', 0.5, line=0, reach=30)
    L.shade(rect(0, 9.500, W, 3), 2.4, 0.6)
    for q in (70, 214, 318):
        plank(L, q, 1, 13, 16, 'oak', 0.5, line=0.4)
        L.shade(rect(q - 4, 16, 15, 4), 2, 0.4)  # beam ends
    plank(L, -4, 206, W + 8, 6, 'walnut', 0.34, line=0)
    plank(L, -3, 0, 7, H, 'walnut', 0.4, line=0)
    plank(L, W - 4, 0, 7, H, 'walnut', 0.34, line=0)
    return L.finish(False)
