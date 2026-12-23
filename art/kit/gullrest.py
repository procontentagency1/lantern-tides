"""GULLREST. An island where nobody lives: a beach, Wren's hut, a creek with a broken bridge, and a wood of beeches, birches, and pines.
Its own, that no other place has: THE WHITE CLIFF behind the wood, where the gulls rest. Walls of driftwood, a roof of turf, much pale green and chalk.
python3 art/kit/gullrest.py out.png [name ...]   some of it, or all of the island as it stands

Trees that can be felled are pictures of their own, painted round (0, 0) at their foot: js/isle.js places them, fells them, and lets them grow again."""

import sys

import town
from town import *

X0 = -8400  # world x of u = 0; everything here is written in u
ENDS = -8420, -6720
ISLE = {}  # filled below: the pictures of this place, from back to front
WOODY = ('leaf_dark', 'leaf_green', 'lettuce')
PALE = ('wood_mid', 'leaf_green', 'lettuce')

TREES |= {
    'beech': dict(size=(186, 158), trunk=(112, 25), lean=4, puffs=17, leaf=('round', 8), colors=WOODY, bare=0.1),
    'birch': dict(size=(138, 178), trunk=(96, 15), lean=-7, puffs=15, leaf=('round', 6), colors=('leaf_green', 'lettuce', 'lettuce'), bare=0.3),
    'oldoak': dict(size=(330, 190), trunk=(168, 46), lean=-12, puffs=26, leaf=('grape', 10), colors=WOODY, bare=0.1),
}  # fmt: skip


def isle(n, u0, y0, u1, y1, seed=1, size=1.0):
    ISLE[n] = 1
    return piece('gull_' + n, X0 + u0, y0, X0 + u1, y1, seed, size=size)


def blade(L, x, y, h, bend, m='leaf_green', v=0.5, w=1.5):
    L.stroke(f'M{x} {y}Q{x + bend * 0.25} {y - h * 0.62} {x + bend} {y - h}', m, v, w, 0.95)


def tuft(L, x, y, h=16, n=9, m='leaf_green', v=0.5):
    """grass that leans away from the sea wind"""
    L.shade(oval(x - 1, y, n * 1.1, 1.8), 1.4, 0.35)
    for i in sorted(range(n), key=lambda i: R(L, 0, 1)):
        q = (i + 0.5) / n * 2 - 1
        blade(L, x + q * n * 0.5, y + R(L, -0.6, 0.6), h * R(L, 0.65, 1.1) * (1 - 0.3 * abs(q)), q * h * 0.5 + R(L, 1, 6), m, min(0.95, v + R(L, -0.2, 0.3)), R(L, 1.2, 2))


def fern(L, x, y, h=22, m='leaf_green', v=0.5):
    """fronds that rise together and bend over with their own weight; each narrows to its tip"""
    L.shade(oval(x, y, h * 0.7, 2), 2, 0.3)
    n = 7
    for i in sorted(range(n), key=lambda i: -abs(i - n // 2)):
        s_ = (i - n // 2) / (n // 2) + R(L, -0.1, 0.1)
        l = h * R(L, 0.86, 1.12)
        p0, p1, p2 = (x + s_ * 1.5, y), (x + s_ * l * 0.42, y - l * (1.12 - 0.12 * abs(s_))), (x + s_ * l * 1.12, y - l * (0.98 - 0.52 * abs(s_)))
        light = v + 0.16 * s_ + 0.08 * (1 - abs(s_))
        for t in [k / 12 for k in range(2, 13)]:
            a, b, q = curve(p0, p1, p2, t)
            w = l * 0.23 * math.sin(math.pi * min(1, 0.2 + 0.8 * t)) ** 0.8 + 0.8
            q = math.radians(q)
            fx, fy = math.sin(q), -math.cos(q)  # forward along the frond
            for e in (-1, 1):
                ex, ey = -fy * e, fx * e
                L.stroke(f'M{a} {b}Q{a + ex * w * 0.6 + fx * w * 0.1} {b + ey * w * 0.6 + fy * w * 0.1} {a + ex * w + fx * w * 0.5} {b + ey * w + fy * w * 0.5 + w * 0.1}', m, min(0.95, max(0.08, light + (0.12 if ey < 0 else -0.12))), 1.7, 0.95)
        L.stroke(f'M{p0[0]} {p0[1]}Q{p1[0]} {p1[1]} {p2[0]} {p2[1]}', m, min(0.95, light + 0.24), 0.6, 0.8)


def mushroom(L, x, y, k=1.0, m='red_cloth'):
    L.shape(f'M{x - 1.6 * k} {y}Q{x - 0.8 * k} {y - 4 * k} {x - 1.2 * k} {y - 7 * k}H{x + 1.2 * k}Q{x + 0.8 * k} {y - 4 * k} {x + 1.8 * k} {y}Z', 'cream', 0.66, line=0.45)
    L.shape(f'M{x - 5 * k} {y - 6 * k}Q{x - 4 * k} {y - 12 * k} {x} {y - 12 * k}T{x + 5 * k} {y - 6 * k}Q{x} {y - 4.6 * k} {x - 5 * k} {y - 6 * k}Z', m, 0.56, form='dome', line=0.5)


# ---------- far behind ----------
def knots(P, u):
    """a height between fixed points, without a corner"""
    for (a, h), (b, g) in zip(P, P[1:]):
        if u <= b:
            t = max(0, (u - a) / (b - a))
            return h + (g - h) * t * t * (3 - 2 * t)
    return P[-1][1]


rise = lambda u: knots([(-10, 0), (130, 58), (300, 112), (470, 104), (640, 128), (860, 176), (1010, 214), (1150, 196), (1330, 168), (1480, 118), (1618, 0)], u)
# the headland: it climbs from the wood to its highest point, breaks off, and steps down to the sea
CREST = [(800, 120), (900, 176), (980, 220), (1060, 268), (1150, 322), (1232, 372), (1290, 384), (1340, 372), (1372, 340), (1420, 326), (1462, 288), (1496, 240), (1530, 170)]


@isle('hill', -10, 176, 1650, 596, 41, size=2)
def _(L):
    """a wooded slope that climbs to a headland of chalk. Far away: pale, few contrasts, the gulls no more than specks"""
    L.o = (L.o[0] + X0 / 2, L.o[1])
    B = lambda u, up: (u / 2, -up / 2)
    crest = lambda u: knots(CREST, u)
    # the down: a meadow on its back that one sees a little from above
    back = 'M' + 'L'.join('{:.1f} {:.1f}'.format(*B(u, crest(u))) for u in range(800, 1531, 6)) + 'L{} {}L{} {}Z'.format(*B(1530, 60), *B(800, 60))
    L.shape(back, 'wood_far', 0.62, g=0.2, line=0, texture=0.03, mottle=0.06)
    kb = L.mask(back)
    L.glow('M' + 'L'.join('{:.1f} {:.1f}'.format(*B(u, crest(u) + 2)) for u in range(1060, 1400, 10)) + 'L{} {}L{} {}Z'.format(*B(1400, 300), *B(1060, 240)), 5, 0.4, '#e6f3a8', kb)
    # the broken face: buttresses side by side, each with a lit plane to the right and a cool one to the left
    lip = lambda u: crest(u) - knots([(1120, 40), (1200, 26), (1290, 15), (1400, 13), (1500, 10)], u)
    # below, a slope of fallen chalk that the down has grown over; on the left it reaches the edge, and there the face ends in a point
    foot = lambda u: min(lip(u) - 1, knots([(1120, 262), (1200, 214), (1300, 168), (1420, 128), (1530, 80)], u))
    xs = range(1124, 1528, 4)
    face_ = 'M' + 'L'.join('{:.1f} {:.1f}'.format(*B(a, lip(a))) for a in xs) + 'L' + 'L'.join('{:.1f} {:.1f}'.format(*B(a, foot(a))) for a in xs[::-1]) + 'Z'
    kf = L.mask(face_)
    L.shape(face_, 'chalk', 0.86, g=0.05, line=0, texture=0.03, mottle=0.04)
    P = lambda Q: 'M' + 'L'.join('{:.1f} {:.1f}'.format(*B(*q)) for q in Q) + 'Z'
    down = lambda a, t: (a, lip(a) + (foot(a) - lip(a)) * t)
    u = 1140
    while u < 1520:  # buttresses: broad at the foot, their left side turned away from the light
        w = R(L, 24, 74) * (1 if u < 1430 else 0.6)
        tip = u + w * R(L, 0.4, 0.6)
        ridge, gully, k_ = [], [], 0
        for n in range(15):
            t = 1.04 * n / 14
            k_ = 0.55 * k_ + R(L, -4.6, 4.6) * min(1, w / 50)  # it steps in and out where a layer broke away
            ridge.append(down(tip + w * 0.14 * t + k_, t))
            gully.append(down(tip - w * (0.2 + 0.4 * t ** 0.8) + k_ * 0.5 + R(L, -1.4, 1.4), t))
        dark = R(L, 0.3, 0.46)
        L.shade(P(ridge + gully[::-1]), 0.3, dark, '#8b97bd', clip=kf)
        half = [((a + c) / 2, (b + d) / 2) for (a, b), (c, d) in zip(ridge, gully)]
        L.shade(P(half + gully[::-1]), 3.4, 0.4, '#7688b8', clip=kf)
        L.glow(P(ridge + [(a + w * 0.12, b) for a, b in ridge[::-1]]), 0.8, 0.5, '#fffaf0', kf)  # the edge that catches the sun
        for _ in range(2):  # a smaller edge within the lit side
            a, t = tip + w * R(L, 0.2, 0.42), R(L, 0.05, 0.5)
            z = R(L, 0.2, 0.4)
            L.shade(P([down(a, t), down(a + 2, t + z * 0.4), down(a + 0.6, t + z), down(a - w * 0.1, t + z), down(a - w * 0.09, t + 0.02)]), 0.8, 0.16, '#8b97bd', clip=kf)
        u += w * R(L, 0.62, 0.95)
    for t in (0.16, 0.31, 0.44, 0.6, 0.77):  # layers laid down in quiet water run through all of them
        L.shade(P([down(a, t + 0.012 * math.sin(a * 0.05)) for a in xs] + [(a, b - 2.2) for a, b in [down(a, t + 0.012 * math.sin(a * 0.05)) for a in xs[::-1]]]), 0.5, 0.13, '#8a8fb0', clip=kf)
    L.glow(P([(a, lip(a)) for a in xs] + [(a, lip(a) - 34) for a in xs[::-1]]), 4, 0.3, '#fff6dc', kf)
    for i in range(120):  # the grown-over slope begins in tongues
        a = R(L, 1118, 1520)
        x, y = B(a, foot(a) + R(L, -3, 8) + 7 * max(0, math.sin(a * 0.09)))
        mass(L, x, y, R(L, 1.6, 4), R(L, 1, 2), 'wood_far', R(L, -0.08, 0.14))
    hang = lambda a: 1.5 + 2.6 * max(0, math.sin(a * 0.043) + 0.7 * math.sin(a * 0.117)) + 1.1 * math.sin(a * 0.41) + 0.7 * math.sin(a * 0.83 + 1)
    zs = range(1118, 1524, 2)  # turf hangs over the edge, here more, there less
    turf = 'M' + 'L'.join('{:.1f} {:.1f}'.format(*B(a, lip(a) + 3)) for a in zs) + 'L' + 'L'.join('{:.1f} {:.1f}'.format(*B(a, lip(a) - 2 * max(0.4, hang(a)))) for a in zs[::-1]) + 'Z'
    L.shade(shift(turf, -1, 2.4), 1, 0.3, '#5d6fa0', clip=kf)
    L.shape(turf, 'wood_far', 0.42, g=0.1, line=0, texture=0.05, mottle=0.12)
    L.veil(back, '#bfe0ee', 0.2, 2) if hasattr(L, 'veil') else None  # the air between
    for i in range(13):  # who rests there: specks of white against the shade, in small companies
        a = (1198, 1285, 1392)[i % 3] + R(L, -13, 13)
        x, y = B(*down(a, (0.42, 0.24, 0.5)[i % 3] + R(L, -0.02, 0.02)))
        L.shape(oval(x, y, 0.8, 0.55), 'cloud', 0.98, line=0, texture=0, mottle=0)
    for a, h, s_ in ((1180, 398, 3), (1206, 414, 2.4), (1250, 432, 3.2), (1400, 380, 2.6), (1436, 400, 2.2)):  # and those in the air
        x, y = B(a, h)
        L.stroke(f'M{x - s_} {y - s_ * 0.3}Q{x - s_ * 0.5} {y - s_ * 0.7} {x} {y}Q{x + s_ * 0.5} {y - s_ * 0.7} {x + s_} {y - s_ * 0.2}', 'cloud', 0.96, 0.9, 1)
    # the woods before it
    Z = []
    for depth, m, v in ((1.0, 'wood_far', 0.1), (0.8, 'wood_far', 0.0), (0.58, 'wood_mid', 0.06), (0.36, 'wood_mid', -0.03), (0.16, 'leaf_green', 0.02)):
        u = 0
        while u < 1610:
            r = R(L, 7, 19)
            g = rise(u) / 2
            u += r * 2.1
            if g < 9:
                continue
            Z.append((-g * depth * R(L, 0.9, 1.06) + r * 0.6, u / 2, r, m, v))
    for i in range(30):  # pines, in groups
        c = (90, 610, 700, 905, 1120, 1450)[i % 6] + R(L, -46, 46)
        s_ = R(L, 0.3, 1)
        Z.append((-rise(c) / 2 * s_, c / 2, -R(L, 11, 20), 'wood_far' if s_ > 0.6 else 'wood_mid', -0.16))
    for c, n in ((930, 7), (985, 5), (1064, 6), (1100, 3)):  # thickets on the down, low, pressed together by the wind
        for q in range(n):
            a = c + q * 8 + R(L, -3, 3)
            t = R(L, 2.6, 4.6) * (1 - 0.4 * q / n)
            Z.append((-crest(a) / 2 + 3 + R(L, -1, 3), a / 2, t, 'wood_far', R(L, -0.1, 0.02)))
    L.shape('M0 6' + ''.join(f'L{u / 2} {-rise(u) / 2 + 12}' for u in range(0, 1620, 20)) + 'L808 6Z', 'wood_mid', 0.36, line=0, mottle=0.1)
    for y, x, r, m, v in sorted(Z, key=lambda z: z[0]):
        if r < 0:  # a pine: one dark shape with a ragged edge, light on its right
            h, n = -r * 2.1, 9
            half = [(-r * 0.36 * ((k + 1) / n) ** 0.85, -h * (1 - (k + 0.9) / n)) for k in range(n)]
            pts = [(0, -h)]
            for a, b in half:
                pts += [(a * R(L, 0.9, 1.1), b), (a * 0.55, b - 0.4)]
            left = [(x - a, y + b) for a, b in pts]
            right = [(x + a, y + b) for a, b in pts]
            q = 'M' + 'L'.join(f'{a:.1f} {b:.1f}' for a, b in left + right[::-1]) + 'Z'
            L.shape(q, m, 0.34 + v * 0.5, g=0.2, form='column', line=0, texture=0.05, mottle=0.08)
        else:
            mass(L, x, y, r, r * R(L, 0.66, 0.92), m, v)


CREEK = 742, 846  # where the water comes through, at the front edge


@isle('ground', 0, 552, 1640, 666, 42)
def _(L):
    """sand on the left, the floor of the wood on the right. Between them nothing: there one sees the living sea"""
    with at(L, X0, 0):
        a, b = CREEK
        def beach(x0, x1, out):
            """from the grass at the back down into the water; out: which end slopes into the sea"""
            top = f'M{x0} {-6 if out > 0 else 74}'
            if out > 0:
                d = f'M{x0} -16H{x1 - 6}Q{x1 + 4} 6 {x1 - 4} 30T{x1 + 8} 78L{x1 - 26} 84'
            d += f'Q{(x0 + x1) / 2 + 90} 70 {(x0 + x1) / 2} 76T{x0 + 40} 70Q{x0 + 6} 40 {x0} 20Z'
            return d

        sand = beach(6, a, 1)
        # wet sand, then dry
        L.shape(sand, 'canvas', 0.36, line=0, reach=30, texture=0.05)
        dry = f'M10 -16H{a - 8}Q{a - 2} 4 {a - 12} 22Q{a - 60} 40 {a - 130} 42T{a - 330} 50T{a - 560} 44Q60 44 24 12Z'
        L.shape(dry, 'plaster', 0.56, line=0, g=0.3, reach=34, texture=0.045, mottle=0.08)
        k = L.mask(dry)
        for i in range(60):  # ripples left by the wind
            x, y = R(L, 20, a - 60), R(L, -4, 40)
            w = R(L, 16, 46)
            L.stroke(f'M{x} {y}q{w / 2} {R(L, -2.6, -1)} {w} {R(L, -0.6, 0.6)}', 'canvas', R(L, 0.55, 0.85), R(L, 0.8, 1.3), 0.45)
        for i in range(90):  # grains, bits of shell
            x, y = R(L, 24, a - 20), R(L, -2, 58)
            L.shape(oval(x, y, R(L, 0.7, 1.7), R(L, 0.5, 1)), ('shell', 'cream', 'stone', 'chalk')[i % 4], R(L, 0.4, 0.8), line=0)
        L.stroke(f'M24 58Q160 72 {a - 440} 66T{a - 190} 62T{a - 30} 66', 'cloud', 0.95, 3.6, 0.85)  # the last wave
        L.stroke(f'M40 66Q180 80 {a - 420} 74T{a - 160} 70T{a - 24} 74', 'cloud', 0.9, 2, 0.6)
        # the wood: earth, leaves, moss, and a bank of roots and stones at the water
        x1 = 1632
        bank = f'M{b - 2} -6H{x1 - 44}Q{x1 - 14} 2 {x1 - 12} 30Q{x1 - 40} 52 {x1 - 90} 62H{b + 16}Q{b - 8} 40 {b + 2} 18Q{b + 6} 4 {b - 2} -18Z'
        L.shape(bank, 'soil', 0.5, line=0.8, reach=22, texture=0.08)
        kb = L.mask(bank)
        for i in range(46):  # roots and small stones in the earth
            x, y = R(L, b + 8, x1 - 40), R(L, 22, 46)
            if i % 3:
                L.stroke(f'M{x} {y}Q{x + R(L, -6, 6)} {y + 7} {x + R(L, -12, 12)} {y + R(L, 9, 17)}', 'walnut', R(L, 0.4, 0.75), R(L, 1, 2), 0.8)
            else:
                L.shape(oval(x, y, R(L, 1.6, 4), R(L, 1.2, 2.6)), 'stone', R(L, 0.4, 0.6), line=0.3, clip=kb)
        # rocks in heaps, large ones with small ones about them, and earth showing between the heaps
        x = b + 4
        Z = []
        while x < x1 - 50:
            big = R(L, 34, 62)
            h = big * R(L, 0.56, 0.8)
            foot = R(L, 60, 72)
            Z.append((foot, x + big / 2, big, h))
            for _ in range(int(R(L, 2, 5))):
                w = R(L, 11, 27)
                Z.append((foot + R(L, -6, 9), x + big * R(L, -0.15, 1.2), w, w * R(L, 0.55, 0.85)))
            if R(L, 0, 1) < 0.6:
                w = R(L, 24, 40)
                Z.append((foot - R(L, 14, 24), x + big * R(L, 0.2, 0.9), w, w * R(L, 0.6, 0.8)))
            x += big * R(L, 0.95, 1.5)
        for foot, x, w, h in sorted(Z):
            boulder(L, x, foot, w, h, 'chalk' if R(L, 0, 1) < 0.22 else 'stone', 0.44 + R(L, -0.06, 0.06), wet=max(0, foot - 56), line=0.5)
            if w > 30 and R(L, 0, 1) < 0.5:
                moss(L, x - w * 0.24, foot - h * 0.86, w * 0.5, 1.6)
            if foot > 62:
                L.stroke(f'M{x - w * 0.62} {foot + 0.6}Q{x} {foot + 2.6} {x + w * 0.62} {foot + 0.2}', 'cloud', 0.92, 1.3, 0.7)
        grass = f'M{b - 4} -18H{x1 - 90}Q{x1 - 30} -10 {x1 - 18} 10Q1400 24 1300 19T1100 23T{b + 60} 20Q{b + 10} 24 {b + 2} 10Z'
        L.shape(grass, 'leaf_green', 0.4, line=0, g=0.3, reach=20, texture=0.06, mottle=0.12)
        kg = L.mask(grass)
        SUN = [X_ * 1.0 for X_ in (838 + 802 * 0.2 - 14, 838 + 802 * 0.47 - 18, 838 + 802 * 0.79 - 14)]
        L.shade(rect(b - 10, -20, x1 - b, 50), 1, 0.3, '#12404a', clip=kg)
        L.shape(f'M{b - 2} 3Q1000 -3 1180 5T1600 1V11Q1400 17 1200 12T{b} 14Z', 'soil', 0.5, line=0, texture=0.07, mottle=0.1, a=0.55, clip=kg)  # where people walk
        for x in SUN:
            L.glow(oval(x, 3, 66, 11), 7, 0.6, '#e9ee86', kg)
        lit = lambda x: max(0, 1 - min(abs(x - q) for q in SUN) / 88)
        for i in range(1500):  # short grass, brushed to the right
            x, y = R(L, b, x1 - 24), R(L, -17, 21)
            if -1 < y < 11 and R(L, 0, 1) < 0.66:
                continue
            g_ = lit(x) + R(L, -0.25, 0.25)
            h = R(L, 3, 7)
            L.stroke(f'M{x} {y}Q{x + 0.6} {y - h * 0.6} {x + R(L, 0.5, 4)} {y - h}', 'sun_leaf' if g_ > 0.36 else 'deep_leaf', min(0.95, max(0.1, 0.42 + 0.5 * g_ + R(L, -0.1, 0.1))) if g_ > 0.36 else R(L, 0.3, 0.6), R(L, 0.9, 1.5), 0.9)
        for i in range(120):  # old leaves
            x, y = R(L, b + 6, x1 - 40), R(L, -6, 16)
            m, v = (('honey', 0.55), ('orange', 0.5), ('oak', 0.6))[i % 3]
            L.shape(oval(x, y, R(L, 1.2, 2.6), R(L, 0.6, 1.1)), m, v + R(L, -0.1, 0.1) - 0.1 * (1 - lit(x)), line=0, a=0.8, turn=(R(L, -30, 30), x, y), clip=kg)
        x = b + 4
        while x < x1 - 26:  # the edge hangs over the bank, long and soft
            for q in range(9):
                e, z = x + R(L, -6, 8), R(L, 8, 17)
                g_ = lit(e)
                m = 'sun_leaf' if g_ > R(L, 0.2, 0.6) else 'deep_leaf'
                if q % 3:
                    L.stroke(f'M{e} {R(L, 19, 24)}Q{e + 1} {24 - z * 0.8} {e + R(L, 2, 8)} {22 - z}', m, R(L, 0.4, 0.72) + 0.14 * g_, R(L, 1.1, 1.9), 0.95)
                else:
                    L.stroke(f'M{e} 19Q{e + 1} 25 {e + R(L, -3, 4)} {23 + z * 0.6}', m, R(L, 0.3, 0.6), R(L, 1.1, 1.8), 0.95)
            x += R(L, 6, 10)
        wildflowers(L, b + 20, x1 - 40, 23, (8, 17), 120, r=2.1)
        # sand thins out into grass before the creek and at the back
        for i in range(34):
            tuft(L, R(L, 560, a - 10), R(L, -13, -6), R(L, 7, 13), 7, 'sage' if i % 3 else 'leaf_green', 0.45)


@isle('dune', 8, 460, 420, 588, 43)
def _(L):
    """behind the beach: a dune with grass that whistles, and an old fence the sand is climbing over"""
    with at(L, X0, 0):
        L.shape('M10 6Q40 -22 92 -40Q150 -62 214 -46T330 -30Q386 -20 418 6Z', 'plaster', 0.52, g=0.4, form='dome', line=0, texture=0.05, mottle=0.08, reach=30)
        for i in range(18):
            x = R(L, 60, 350)
            y = -8 - 30 * math.exp(-(((x - 180) / 110) ** 2)) * R(L, 0.2, 1)
            L.stroke(f'M{x} {y}q12 -3 {R(L, 22, 40)} 0', 'canvas', 0.6, 1.2, 0.5)
        for i in range(13):
            x = 74 + i * 19 + R(L, -2, 2)
            y = -10 - 30 * math.exp(-(((x - 190) / 110) ** 2))
            h = 34 + R(L, -5, 5)
            t = R(L, -4, 5)
            if i == 6:
                t = 15
            d = f'M{x} {y}L{x + t} {y - h}L{x + t + 5.6} {y - h - 2}L{x + 6} {y}Z'
            L.shade(shift(d, -2, 2), 1.5, 0.3)
            L.shape(d, 'driftwood', 0.5 + R(L, -0.08, 0.1), grain=88, line=0.6)
        L.stroke('M76 -30Q190 -78 306 -36', 'rope', 0.6, 2, 1, False)
        L.stroke('M76 -21Q190 -66 306 -27', 'rope', 0.45, 1.8, 1, False)
        hill_ = lambda x: 44 * math.exp(-(((x - 190) / 120) ** 2)) + 4
        for i in range(70):  # tussocks, brushed over by the sea wind
            c = R(L, 16, 408)
            y = 4 - hill_(c) * R(L, 0, 0.92)
            L.shade(oval(c, y, 9, 2), 1.6, 0.3)
            g_ = R(L, 0, 1)
            for q in range(13):
                e, z = c + R(L, -7, 7), R(L, 9, 24)
                L.stroke(f'M{e} {y + R(L, -0.6, 0.8)}Q{e + z * 0.12} {y - z * 0.66} {e + z * R(L, 0.2, 0.62)} {y - z * R(L, 0.8, 1)}', ('sage', 'sun_leaf', 'lettuce')[int(g_ * 2.99)], min(0.95, R(L, 0.3, 0.6) + 0.2 * (q > 8)), R(L, 1, 1.7), 0.95)
        wildflowers(L, 24, 396, -2, (9, 18), 46, [('blossom', 0.56), ('blossom', 0.7), ('cloud', 0.95), ('yellow', 0.7)], 1.9)


# ---------- Wren's hut ----------
HUT = dict(
    w=196, floors=(112,), wall=('logs', 'driftwood'), base=2, roof=('gable', 86, 'turf'), roof_=dict(at_=0.42, fill=('shakes', 'driftwood')),
    behind=[('stack', 142, 166, 28, 46)],
    open=[('door', 84, 50, 'cherry', 'dutch'), ('win', 22, 46, 42, 38, dict(frame='linen', across='lattice', shutters='blue')), ('win', 146, 46, 34, 38, dict(frame='linen', across='lattice'))],
    add=[('barrels', 178, 1), ('shutout', 146, 46, 34, 38), ('padlock', 84), ('gulls_board', 109, 122), ('lamp_', 76, 88), ('oars', 8), ('vine', [(198, 0), (192, 60), (198, 104)], 10, 9, 0.8, 4, 4, 'yellow')],
)  # fmt: skip


@part_of_town
def shutout(L, x, up, w, h):
    """boards nailed over a window: closed for a long time"""
    for i, a in enumerate((-5, 3, -2)):
        y = -up - h + 5 + i * 12
        L.shade(rect(x - 4, y + 2, w + 7, 8), 1.6, 0.4)
        L.shape(rect(x - 5, y, w + 10, 8), 'driftwood', 0.52 + 0.06 * i, line=0.7, grain=2, turn=(a, x + w / 2, y))
        for q in (x - 1, x + w):
            L.shape(oval(q, y + 4, 1, 1), 'iron', 0.4, line=0.2)


@part_of_town
def padlock(L, x):
    bent(L, f'M{x + 36} -47V-52Q{x + 40} -58 {x + 44} -52V-47', 'steel', 2)
    L.shape(rect(x + 34, -48, 12, 10), 'brass', 0.6, form='dome', line=0.6)
    L.shape(oval(x + 40, -43.4, 1.4, 1.8), 'ink', 0.2, line=0.2)


@part_of_town
def gulls_board(L, c, up):
    """over the door, carved by himself: a gull, asleep"""
    plank(L, c - 27, -up - 8, 54, 17, 'cherry', 0.6, line=0.8)
    L.shape(f'M{c - 13} {-up + 3}Q{c - 6} {-up - 6} {c + 4} {-up - 3}Q{c + 8} {-up - 7} {c + 12} {-up - 3}Q{c + 13} {-up + 1} {c + 6} {-up + 4}Z', 'cream', 0.7, line=0.5)
    L.stroke(f'M{c - 8} {-up + 1}Q{c - 2} {-up - 3} {c + 4} {-up}', 'slate', 0.5, 1.2, 0.8)


@isle('hut', 408, 330, 668, 592, 44)
def _(L):
    with at(L, X0 + 440, 0):
        building(L, HUT)
        for x, h in ((-20, 17), (-8, 13), (44, 12), (62, 10), (152, 13), (170, 16), (206, 18), (218, 13)):
            for q in range(12):
                e, z = x + R(L, -8, 8), h * R(L, 0.6, 1.3)
                L.stroke(f'M{e} 3Q{e + 1} {3 - z * 0.6} {e + z * R(L, 0, 0.5)} {3 - z}', 'sun_leaf' if q % 3 else 'deep_leaf', R(L, 0.3, 0.7), R(L, 1, 1.7), 0.95)
        wildflowers(L, 150, 226, 3, (9, 17), 12, r=1.9), wildflowers(L, -20, 74, 3, (8, 14), 12, r=1.9)


# ---------- the bridge ----------
def bridge(L, whole):
    """posts of beech in the creek, planks across. Whole or not, seen from the side"""
    a, b = CREEK[0] - 16, CREEK[1] + 16
    n = 13
    for x in (a + 22, (a + b) / 2 - 4, b - 30):  # legs, in the water
        L.shape(f'M{x} 62V4H{x + 8}V62Q{x + 4} 65 {x} 62Z', 'walnut', 0.42, form='column', grain=90, line=0.8)
        L.stroke(f'M{x - 5} 60q9 3 18 0', 'cloud', 0.9, 1.5, 0.8)
    if whole:
        plank(L, a + 4, 10, b - a - 8, 6, 'walnut', 0.4, line=0.8)
    else:
        L.shape(f'M{a + 4} 10H{a + 52}L{a + 47} 13L{a + 54} 16H{a + 4}Z', 'walnut', 0.4, line=0.8)
        L.shape(f'M{b - 4} 10H{b - 40}L{b - 34} 13L{b - 42} 16H{b - 4}Z', 'walnut', 0.4, line=0.8)
    for i in range(n):
        x = a + (b - a) * i / n
        w = (b - a) / n
        if whole:
            new = i in (4, 5, 6, 7, 8)
            L.shape(f'M{x + 0.6} -5L{x + w - 0.6} -5L{x + w + 0.4} 11L{x + 0.2} 11Z', 'pine' if new else 'driftwood', 0.56 + R(L, -0.06, 0.06), grain=90, line=0.7)
            for y in (-2, 7):
                L.shape(oval(x + w / 2, y, 0.9, 0.7), 'iron', 0.4, line=0)
        elif i < 4 or i > 9:
            t = {3: 14, 10: -9}.get(i, R(L, -2, 2))
            L.shape(f'M{x + 0.6} -5L{x + w - 0.6} -5L{x + w + 0.4} 11L{x + 0.2} 11Z', 'driftwood', 0.46 + R(L, -0.08, 0.08), grain=90, line=0.7, turn=(t, x + w / 2, 11))
    if not whole:
        L.shape(f'M{a + 62} 40L{a + 90} 30L{a + 93} 36L{a + 65} 47Z', 'driftwood', 0.44, line=0.7, grain=-20)  # one that fell
        L.stroke(f'M{a + 56} 44q16 4 42 -1', 'cloud', 0.9, 1.5, 0.7)
    P = [a + 4, a + (b - a) * 0.34, a + (b - a) * 0.66, b - 12] if whole else [a + 4, a + 40, b - 12]
    for x in P:
        lean = -9 if (not whole and x == a + 40) else 0
        L.shape(rect(x, -40, 7, 44), 'driftwood' if not whole or x in (P[0], P[-1]) else 'pine', 0.54, form='column', grain=90, line=0.75, turn=(lean, x + 3, 0))
        L.shape(oval(x + 3.5 + math.tan(math.radians(lean)) * 40, -40, 4.6, 2.2), 'driftwood', 0.7, line=0.6)
    rope_ = lambda x, z, y, sag: rope(L, f'M{x + 4} {y}Q{(x + z) / 2 + 4} {y + sag} {z + 4} {y}', 3)
    if whole:
        for x, z in zip(P, P[1:]):
            rope_(x, z, -34, 9)
    else:
        rope_(P[0], P[1] - 6, -34, 6)
        L.stroke(f'M{P[1] - 3} -34Q{P[1] + 10} -12 {P[1] + 8} 8T{P[1] + 14} 26', 'rope', 0.55, 2.4, 1, False)


for n_, whole_ in (('bridge_broken', False), ('bridge', True)):

    def one(L, whole=whole_):
        with at(L, X0, 0):
            bridge(L, whole)

    isle(n_, CREEK[0] - 40, 520, CREEK[1] + 40, 652, 45)(one)


# ---------- the wood ----------
@isle('woods', 792, 290, 1690, 596, 46, size=1.35)
def _(L):
    """the wood behind the trees one can fell. Deep and blue inside; light comes in at a few places only, and there everything is awake"""
    k_ = 1.35
    with at(L, (X0 + 838) / k_, 0):
        W = 802 / k_
        edge = lambda x: min(1, max(0, (x + 6) / 74)) ** 0.7 * min(1, max(0.1, (W - 30 - x) / 100)) ** 0.7
        up = lambda x: edge(x) * (132 + 15 * math.sin(x * 0.021 + 1) + 9 * math.sin(x * 0.053))  # how high the leaves close
        body = 'M2 5' + ''.join(f'L{x} {-up(x) - 6:.1f}' for x in range(6, int(W) - 30, 8)) + f'L{W - 24} 5Z'
        L.shape(body, 'deep', 0.3, line=0, g=0.1, texture=0.03, mottle=0.08, edge=0, shade=0)
        kb = L.mask(body)
        SUN = ((W * 0.2, 34), (W * 0.47, 56), (W * 0.79, 36))  # where light comes in
        for x, r in SUN:
            L.glow(oval(x, -54, r * 1.1, 50), 17, 0.42, '#5fb3a4', kb)
            L.glow(oval(x + 4, -58, r * 0.46, 30), 9, 0.6, '#b4e6cc', kb)
        lit = lambda x: max(0, 1 - min(abs(x - a) / (r * 1.25) for a, r in SUN))

        def pole(x, t, foot, m, v, a=1.0, bark=0, forked=False):
            h = up(x) + 12
            b = R(L, -8, 8)
            d = lambda s_: x + b * math.sin(s_ * 2.6) - b * 0.2
            pts = [k / 11 for k in range(12)]
            wide = lambda s_: t * (1 - 0.35 * s_) * (1 + 0.9 * max(0, 1 - s_ * 9) ** 2) + R(L, -0.05, 0.05) * t
            l = [(d(s_) - wide(s_), foot - h * s_) for s_ in pts]
            r = [(d(s_) + wide(s_), foot - h * s_) for s_ in pts]
            if forked:
                z, way = R(L, 0.44, 0.62), 1 if R(L, 0, 1) < 0.5 else -1
                L.shape(limb_shape((d(z), foot - h * z + 5), (d(z) + way * 9, foot - h * (z + 0.13)), (d(z) + way * R(L, 16, 28), foot - h * (z + 0.42)), t * 1.2, t * 0.6), m, v, line=0, clip=kb, a=a, texture=0.03)
            L.shape([np.float32(l + r[::-1])], m, v, form='column', line=0, clip=kb, a=a, texture=0.05, grain=90, reach=16)
            for i in range(int(bark * h * t / 9)):  # bark in short upright dabs; light lies on its right side in patches
                q, s_ = R(L, -0.9, 0.9), R(L, 0.01, 0.92)
                X, Y = d(s_) + q * t * (1 - 0.35 * s_), foot - h * s_
                spot = math.sin(s_ * 17 + x) + math.sin(s_ * 7 + x * 2) + 1.1 * q
                w = v + 0.12 * q + (0.36 + 0.24 * lit(x) if spot > 1.15 else R(L, -0.1, 0.08))
                L.stroke(f'M{X} {Y}L{X + R(L, -0.7, 0.7)} {Y - R(L, 3, 8)}', m, min(0.95, max(0.02, w)), R(L, 0.8, 1.7), 0.8)

        for i in range(26):  # far: only a little lighter or darker than the air
            x = R(L, 14, W - 40)
            pole(x, R(L, 1.2, 3), -15 + R(L, -4, 4), 'deep', 0.3 + 0.2 * lit(x) + R(L, -0.08, 0.04), 0.75)
        for i in range(70):  # leaves of light between them, very small
            x, y = R(L, 14, W - 44), -R(L, 30, 104)
            if lit(x) > R(L, 0, 1.4):
                L.glow(oval(x, y, R(L, 1, 2.6), R(L, 0.8, 2)), 0.8, 0.6, '#d5f7e0', kb)
        for i in range(24):
            x = R(L, 8, W - 40)
            leafage(L, x, -15 + R(L, -5, 2), R(L, 13, 24), R(L, 7, 14), 'deep', 0.32 + 0.24 * lit(x), 3, 0.8, 0.3 + 0.4 * lit(x))
        x = 26
        while x < W - 50:  # the middle: stout trunks, sometimes two together, never at the same distance
            t = R(L, 4, 7.4)
            pole(x, t, -7 + R(L, -2, 3), 'bark_deep', 0.2 + 0.08 * lit(x), 1, 0.8, R(L, 0, 1) < 0.5)
            if R(L, 0, 1) < 0.4:
                pole(x + t * 2.6, t * 0.6, -8, 'bark_deep', 0.16, 1, 0.6)
            x += R(L, 40, 88)
        for x, w in ((W * 0.17, 10), (W * 0.24, 5), (W * 0.42, 17), (W * 0.5, 8), (W * 0.77, 12)):  # light that falls in from the upper right
            L.glow(f'M{x + 56} -150H{x + 56 + w}L{x + w * 1.9} -3H{x - w * 0.7}Z', 4.5, 0.2, '#d9ffe0', kb)
        for i in range(26):  # the undergrowth climbs and falls; in the light it turns yellow
            x = 8 + (W - 46) * (i + R(L, 0, 0.9)) / 26
            h = 13 + 9 * math.sin(x * 0.034 + 2) + R(L, -3, 4)
            leafage(L, x, -h * 0.5, R(L, 14, 23), h * 0.74, 'deep_leaf', 0.3 + 0.16 * lit(x), 3.3, 1, 0.22 + 0.6 * lit(x))
        # the crowns: dark below, light on their shoulders, leaves hanging into the dark
        Z = []
        x = 6
        while x < W - 28:
            r = R(L, 19, 33) * (0.6 + 0.4 * edge(x))
            Z.append((x + r * 0.3, -up(x) - R(L, -6, 10), r, r * R(L, 0.5, 0.68), 0.38 + R(L, -0.05, 0.05), 0.62))
            if R(L, 0, 1) < 0.7:
                q = R(L, 12, 21)
                Z.append((x + R(L, -8, 8), -up(x) + R(L, 12, 26), q * 1.35, q * 0.5, 0.26, 0.3 + 0.4 * lit(x)))
            x += r * R(L, 0.62, 0.95)
        for x, y, a, b, v, sun in sorted(Z, key=lambda z: -z[1]):
            leafage(L, x, y, a, b, 'deep_leaf', v, 3.7, 1, sun, droop=0.3)
        for i in range(12):  # before all this, close to us
            x = 14 + (W - 62) * (i + R(L, 0, 0.8)) / 12
            if i % 2:
                fern(L, x, 2 + R(L, 0, 2), R(L, 17, 25), 'sun_leaf' if lit(x) > 0.3 else 'deep_leaf', 0.44)
            else:
                leafage(L, x, -4, R(L, 10, 16), R(L, 7, 10), 'sun_leaf' if lit(x) > 0.3 else 'deep_leaf', 0.36, 3.2, 1, 0.5)
        wildflowers(L, 20, W - 60, 1, (7, 15), 44, [('cloud', 0.95), ('blossom', 0.6), ('yellow', 0.75)], 1.4)


@isle('oak', 1368, 176, 1676, 598, 47)
def _(L):
    """the oldest tree: nobody fells it. A swing hangs from its long branch, and somebody nests in the fork"""
    with at(L, X0 + 1520, 0):
        q = TREES['oldoak']
        cx, up = -12, 168
        spots = [(-86, -196, 46, 32), (-44, -178, 44, 28), (82, -188, 34, 30), (-92, -238, 34, 34), (92, -240, 28, 34), (-54, -276, 50, 38), (46, -282, 54, 38), (-8, -318, 58, 38), (60, -330, 36, 28), (-70, -318, 38, 28), (4, -254, 62, 40)]  # fmt: skip
        limbs = [((-40, -190), (-84, -200), 20), ((50, -186), (80, -196), 17), ((-30, -230), (-60, -280), 18), ((34, -230), (50, -288), 18), ((4, -230), (-2, -262), 20), ((-64, -150), (-116, -164), 15)]
        for a, b, rx, ry in spots:
            leafage(L, a * 0.92, b + 14, rx, ry * 0.8, 'crown', 0.12, 5, 0.5, 0.06)
        roots = 'M-52 2Q-30 -8 -25 -46Q-22 -110 -20 -196H24Q20 -110 25 -46Q30 -8 58 2Q34 -2 22 5Q8 -1 -4 6Q-20 -1 -52 2Z'
        wood = grown(L, [roots, *(limb_shape((2 + t[0] * 0.05, -150), b, t, k * 1.2, k * 0.5) for b, t, k in limbs)], 'bark', 0.45)
        for x0_, y0_, x1_, y1_ in ((-54, -196, 60, 4), (-116, -200, 96, -150)):
            for i in range(int((x1_ - x0_) * (y1_ - y0_) / 9)):
                X, Y = R(L, x0_, x1_), R(L, y0_, y1_)
                if not wood[min(L.H - 1, max(0, int((Y - 3 + L.o[1]) * S))), min(L.W - 1, max(0, int((X + L.o[0]) * S)))]:
                    continue
                q_ = max(-1, min(1, X / 26))
                spot = math.sin(Y * 0.06 + X * 0.04) + math.sin(Y * 0.027 + 0.6) + 1.2 * q_
                L.stroke(f'M{X} {Y}q{R(L, -1, 1)} {-R(L, 2, 5)} {R(L, -0.6, 0.6)} {-R(L, 5, 11)}', 'bark', min(0.95, max(0.03, 0.44 + 0.12 * q_ + (R(L, 0.18, 0.4) if spot > 1.05 else R(L, -0.22, 0.06)))), R(L, 1.2, 2.6), 0.8)
        L.shade(rect(-60, -200, 48, 206), 9, 0.4, '#2c3a5c', clip=wood)
        L.shape(oval(3, -96, 8, 11), 'ink', 0.2, line=0.8)  # an old hole
        L.shape(oval(3, -96, 8, 11), 'walnut', 0.62, line=0, a=0)
        L.stroke('M-5 -100Q-3 -109 4 -108.500T11 -99', 'walnut', 0.9, 1.6, 0.8)
        for i in range(30):
            L.shape(oval(R(L, -34, 10), R(L, -60, 0), R(L, 2, 4.4), R(L, 1, 2)), 'leaf_green', R(L, 0.35, 0.65), line=0, a=0.75, clip=wood)
        for a, b, rx, ry in sorted(spots, key=lambda q: -q[1]):
            for e, z in ((-0.42, 0.3), (0.4, 0.22), (0, -0.3)):  # each crown is three shelves
                leafage(L, a + e * rx, b + z * ry, rx * 0.74, ry * 0.56, 'crown', 0.42 + 0.0006 * -b + 0.0006 * a - 0.1 * z, 5, 1.15, 0.8 - 0.2 * z, droop=0.25)
            L.shade(oval(a - rx * 0.2, b + ry * 0.9, rx * 0.8, ry * 0.3), 7, 0.24, '#123a48')
        for x, h in ((-48, 12), (-34, 9), (40, 10), (56, 13), (68, 9)):
            tuft(L, x, 5, h, 8)
        mushroom(L, 33, 5, 0.9), mushroom(L, 41, 6, 0.66)


@isle('shore', -20, 520, 90, 664, 48)
def _(L):
    """rocks where the beach begins"""
    with at(L, X0, 0):
        for x, y, w, h, m in ((26, 22, 40, 27, 'stone'), (62, 30, 26, 16, 'chalk'), (2, 46, 38, 30, 'chalk'), (44, 52, 46, 30, 'stone'), (76, 58, 22, 13, 'stone'), (16, 74, 44, 26, 'stone'), (56, 76, 30, 17, 'chalk'), (-6, 78, 18, 10, 'stone')):
            boulder(L, x, y, w, h, m, 0.46, wet=max(0, y - 56), line=0.5)
            if w > 36:
                moss(L, x - w * 0.24, y - h * 0.86, w * 0.5, 1.6)
        tuft(L, 24, 2, 18, 9), tuft(L, 52, 8, 13, 8, 'sage')


# ---------- pictures of their own, round their own foot ----------
def alone(n, x0, y0, x1, y1, seed=1):
    """(0, 0) is where it stands; the game puts it anywhere"""
    ISLE[n] = 0

    def g(f):
        def paint():
            L = Board(x0, y0, x1, y1, seed)
            f(L)
            return L.done()

        TOWN['gull_' + n] = ((x0, y0, x1, y1), paint)
        return f

    return g


def pine(L, x, y, h=262, w=104):
    """tiers of drooping boughs, dark, with light on their right shoulders"""
    L.shade(oval(x - 6, y, 34, 4), 3, 0.5)
    trunk(L, x, y, x + 2, y - h * 0.86, 17)
    for i in range(8):
        t = i / 7
        a, b = x + 2 * t, y - h * (0.27 + 0.68 * t)
        r = w * 0.52 * (1 - 0.86 * t) + 5
        d = f'M{a} {b - 34 * (1 - 0.35 * t)}'
        n = 7 if t < 0.6 else 5
        P = [(a + r * (2 * j / n - 1) * -1, b + 13 * (1 - (2 * j / n - 1) ** 2) * (1 - 0.5 * t) + 3) for j in range(n + 1)]
        d += f'Q{a + r * 0.42} {b - 9} {P[0][0]} {P[0][1]}'
        for (p, q), (p2, q2) in zip(P, P[1:]):
            d += f'Q{(p + p2) / 2 + 1} {max(q, q2) + 7 * (1 - 0.4 * t)} {p2} {q2}'
        d += f'Q{a - r * 0.42} {b - 9} {a} {b - 34 * (1 - 0.35 * t)}Z'
        L.shade(shift(d, -2, 7), 4, 0.4)
        L.shape(d, 'kelp', 0.4 + 0.06 * t, form='column', line=0.7, grain=70, texture=0.06, mottle=0.1)
        k = L.mask(d)
        for _ in range(int(r * 3.4)):  # needles in short strokes, downward and outward
            q = R(L, -0.96, 0.96)
            e = R(L, 0, 1)
            X, Y = a + q * r * (0.25 + 0.75 * e), b - 26 * (1 - 0.35 * t) + 38 * e * (1 - 0.3 * t)
            L.stroke(f'M{X} {Y}q{q * 2} 3 {q * 5 + R(L, -1, 1)} {R(L, 5, 8)}', 'kelp', min(0.95, max(0.1, 0.42 + 0.3 * q + R(L, -0.16, 0.2))), R(L, 1.1, 1.8), 0.85)
        L.glow(f'M{a} {b - 34}Q{a + r * 0.42} {b - 9} {a + r} {b + 3}L{a + r * 0.6} {b + 6}Z', 4, 0.22, '#e2f59a', k)
    for q in (-0.5, 0.35, 0.72):  # cones
        L.shape(oval(x + w * 0.4 * q, y - h * 0.3, 2.6, 5), 'oak', 0.5, form='dome', line=0.5)


@alone('beech', -126, -312, 130, 10, 51)
def _(L):
    grown_tree(L, 0, 0, 212, 176, 108, 24, lean=5, v=0.47, sun=0.86)
    tuft(L, -26, 3, 9, 7), tuft(L, 24, 3, 11, 7)


@alone('birch', -98, -312, 90, 10, 52)
def _(L):
    """white bark: the kit's birch, with its marks"""
    grown_tree(L, 0, 0, 158, 196, 90, 14, lean=-7, m='crown_light', wood='birch', size=3.4, layers=5, v=0.46, sun=0.66, plump=0.52)
    for i in range(11):
        y = -10 - i * 9 + R(L, -2, 2)
        x = -5.4 * (-y / 110) - 1 + R(L, -4, 3)
        L.stroke(f'M{x} {y}q3 {R(L, -1, 1)} {R(L, 3, 7)} 0', 'ink', 0.4, R(L, 1.2, 2.2), 0.8)
    tuft(L, -16, 3, 11, 7, 'lettuce', 0.4), tuft(L, 17, 3, 8, 7)


@alone('pine', -72, -290, 74, 10, 53)
def _(L):
    pine(L, 0, 0)
    fern(L, 21, 3, 11), tuft(L, -22, 3, 8, 6)


def stump(L, m, r=15):
    L.shade(oval(-2, 1, r * 2, 3.6), 2.4, 0.45)
    L.shape(f'M{-r * 1.7} 3Q{-r * 1.1} -1 {-r} -14H{r}Q{r * 1.1} -1 {r * 1.8} 3Q{r * 0.7} 0 {r * 0.3} 5Q{-r * 0.4} 1 {-r * 1.7} 3Z', m, 0.46, form='column', grain=90, line=0.8, texture=0.07)
    for i in range(6):
        x = -r * 0.8 + i * r * 0.32
        L.stroke(f'M{x} -12Q{x - 1} -6 {x + R(L, -2, 2)} 0', m, 0.12, 0.7, 0.6)
    L.shape(oval(0, -14, r, 4.6), 'pine', 0.64, line=0.7)
    for k in (0.72, 0.46, 0.2):
        L.stroke(oval(0.6, -14, r * k, 4.6 * k), 'oak', 0.42, 0.5, 0.7)
    moss(L, -r * 1.2, 2, r, 1.4)
    tuft(L, r * 1.4, 4, 7, 6)


@alone('stump', -32, -26, 34, 10, 54)
def _(L):
    stump(L, 'walnut')


@alone('stump_birch', -26, -24, 28, 10, 55)
def _(L):
    stump(L, 'birch', 11)


@alone('sprout', -14, -26, 14, 6, 56)
def _(L):
    """two days old"""
    L.shape(oval(0, 1.6, 9, 2.4), 'soil', 0.5, line=0.4)
    L.stroke('M0 1Q-1 -8 1 -16', 'leaf_green', 0.4, 1.6, 1)
    for a, y, l in ((-58, -9, 9), (54, -11, 10), (-14, -15, 9), (22, -15, 8)):
        leaf(L, 0.5, y, l, a, 'lettuce', 0.56, 0.46)


@alone('sapling', -40, -128, 40, 8, 57)
def _(L):
    """tomorrow it is a tree"""
    grown_tree(L, 0, 0, 66, 76, 38, 6, lean=2, m='crown_light', size=3.2, layers=3, v=0.48, sun=0.7)
    tuft(L, -9, 3, 8, 6), tuft(L, 10, 3, 9, 6)


@alone('axestump', -34, -30, 36, 10, 58)
def _(L):
    """before the hut: here he split his wood"""
    stump(L, 'walnut', 17)
    for x, y, a in ((-26, 5, 12), (22, 6, -20), (29, 2, 30)):  # chips
        L.shape(rect(x, y, 7, 2.6), 'pine', 0.66, line=0.4, turn=(a, x, y))


@alone('axe', -16, -58, 26, 6, 59)
def _(L):
    """its head is in the wood at (0, 0), the handle stands out to the right. js/isle.js rocks it"""
    haft = 'M-1 -7Q10 -27 19 -49Q20 -52 22.400 -51.400Q24.600 -50 23.600 -47.500Q14 -23 4 -4Z'
    L.shape(haft, 'cherry', 0.6, grain=62, line=0.7)
    L.stroke('M4 -10Q14 -30 21 -48', 'cherry', 0.95, 0.9, 0.6)
    for i in range(3):
        L.stroke(f'M{12 + i * 1.7} {-33 - i * 4}L{17 + i * 1.7} {-31 - i * 4}', 'blue', 0.62 - 0.1 * (i % 2), 2.6, 1)
    L.shape('M-6 -13L4 -8Q6 -4 4 0L1 3Q-7 4 -10 2Q-11 -6 -6 -13Z', 'steel', 0.5, form='roll', line=0.75)
    L.shape('M-10 2Q-7 4 1 3L2 1Q-6 1 -9.600 -2Z', 'steel', 0.9, line=0.3)


@alone('fire', -46, -30, 48, 14, 60)
def _(L):
    """a ring of stones, and wood laid ready; js/isle.js lights it"""
    L.shape(oval(0, 2, 27, 6), 'ink', 0.4, line=0)
    for a, b, c, d in ((-14, 2, 9, -14), (14, 3, -8, -13), (-3, 5, 2, -17), (-17, -1, 15, -5)):
        L.shape([q for q in limb_shape((a, b), ((a + c) / 2, (b + d) / 2), (c, d), 5.4, 4.4)], 'walnut', 0.44, line=0.7, grain=60)
    for i in range(11):
        q = 6.2832 * i / 11
        x, y, r = math.cos(q) * 27, 3 + math.sin(q) * 6.4, 5.4 + (i % 3)
        if math.sin(q) < -0.5:
            continue
        L.shape(oval(x, y, r, r * 0.8), 'stone' if i % 3 else 'chalk', 0.54, form='dome', line=0.7, texture=0.05)


@alone('seatlog', -34, -20, 36, 8, 61)
def _(L):
    """to sit on, by the fire"""
    L.shade(oval(0, 2, 32, 4), 2.4, 0.45)
    L.shape('M-26 -14H26Q31 -7 26 1H-26Z', 'driftwood', 0.5, form='roll', grain=0, line=0.8)
    for x in (-14, 2, 15):
        L.stroke(f'M{x} -11Q{x + 5} -10 {x + 10} -11.500', 'driftwood', 0.1, 0.7, 0.7)
    L.shape(oval(-26, -6.5, 5.4, 7.6), 'pine', 0.62, line=0.7)
    L.stroke(oval(-26, -6.5, 3, 4.4), 'oak', 0.4, 0.5, 0.7)
    tuft(L, 27, 4, 8, 6, 'sage')


@alone('nest', -16, -14, 16, 8, 62)
def _(L):
    """in the fork of the old oak"""
    for i in range(46):
        q = R(L, -1, 1)
        x, y = q * 12, R(L, -3, 5) * (1 - abs(q) * 0.5)
        L.stroke(f'M{x - 5} {y}q5 {R(L, -3, 3)} {R(L, 8, 11)} {R(L, -2, 2)}', ('oak', 'rope', 'walnut')[i % 3], R(L, 0.3, 0.8), 1.2, 1)
    for x, v in ((-4, 0.7), (1, 0.8), (5.4, 0.66)):
        L.shape(oval(x, -3, 2.8, 3.6), 'glaze', v, form='dome', line=0.4)
    L.stroke('M-13 0q13 4 26 0', 'rope', 0.7, 1.6, 1)
    L.stroke('M-12 2.500q12 4 24 0', 'oak', 0.6, 1.5, 1)


@alone('axe_hand', -4, -10, 60, 20, 63)
def _(L):
    """the same axe as he swings it: his hand at (0, 0), the head to the right, its edge down"""
    L.shape('M-2 -2.200Q22 -4 52 -2.400L53 2Q24 0.600 -2 2.600Q-3.600 0 -2 -2.200Z', 'cherry', 0.6, grain=2, line=0.7)
    L.stroke('M2 -1.200Q24 -2.600 42 -1.600', 'cherry', 0.95, 0.8, 0.6)
    for i in range(3):
        L.stroke(f'M{17 + i * 4} -3.600L{18 + i * 4} 1.800', 'blue', 0.62 - 0.1 * (i % 2), 2.8, 1)
    L.shape('M44 -5.600H54Q55 -2 54.400 1.600Q55.400 9 57.600 13.600Q50 17 41.600 13.400Q44.400 7 44 -5.600Z', 'steel', 0.5, form='column', line=0.75)
    L.shape('M41.600 13.400Q50 17 57.600 13.600L56.400 11Q49.600 13.800 42.600 11Z', 'steel', 0.92, line=0.3)


@alone('pecker', -14, -20, 16, 16, 64)
def _(L):
    """a woodpecker on a trunk to its right"""
    L.shape('M-3 4L-7 14L-4 13.600L-2.400 15L1 5Z', 'ink', 0.4, line=0.5)
    L.shape('M-3 5Q-8 -3 -4 -10Q0 -16 5 -14Q9 -12 7 -8Q6 -1 2 5Z', 'cloud', 0.8, form='column', line=0.6)
    L.shape('M-3 5Q-8 -3 -4 -10Q-2 -12 0 -11Q-1 -3 0 5Z', 'ink', 0.42, line=0.4)
    for i in range(3):
        L.stroke(f'M-5.400 {-5 + i * 3.4}L-1.600 {-4 + i * 3.4}', 'cloud', 0.9, 1.1, 0.95)
    L.shape('M-2.600 -11Q0 -17.500 6 -15.400Q4 -13 1 -12.400Z', 'red_cloth', 0.6, line=0.5)
    L.shape('M0 3Q3 4 3 7L-1.600 6.400Z', 'red_cloth', 0.6, line=0.4)
    L.shape('M7 -13L14 -11.400L7 -10Z', 'slate', 0.4, line=0.5)
    L.shape(oval(4.6, -12.2, 1, 1.1), 'ink', 0.1, line=0)
    L.stroke('M2 -9.600L6.400 -8.400', 'ink', 0.3, 1.2, 0.9)


ORDER_ = ['hill', 'ground', 'shore', 'dune', 'hut', 'woods', 'oak']
SHARP |= {'gull_hill': 1.33, 'gull_ground': 1.5, 'gull_woods': 1.4}


def gull_game():
    """what js/town-art.js says about Gullrest"""
    L = []
    for n in ORDER_:
        x0, y0, x1, y1 = TOWN['gull_' + n][0]
        L.append(['town_gull_' + n, x0, y0, x1 - x0, y1 - y0])
    parts = {n: list(TOWN['gull_' + n][0]) for n, back in ISLE.items() if n not in ORDER_}
    return dict(ends=list(ENDS), order=L, parts=parts, lamps=[[X0 + 440 + 76, GROUND - 88]], windows=[], creek=[X0 + CREEK[0], X0 + CREEK[1]], u0=X0)


if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor

    k = float(next((a[2:] for a in sys.argv if a.startswith('k=')), 1))
    names = [a for a in sys.argv[2:] if '=' not in a] or list(ISLE)
    with ProcessPoolExecutor(4) as E:
        P = dict(E.map(paint_one, ['gull_' + n for n in names]))
    o = Image.new('RGB', (int(1680 * k), int(690 * k)), (120, 190, 226))

    def put(n, u=None, y=None, z=1.0):
        if 'gull_' + n not in P:
            return
        a, b, c, d = TOWN['gull_' + n][0]
        im = Image.fromarray(P['gull_' + n]).resize((round((c - a) * k * z), round((d - b) * k * z)), Image.LANCZOS)
        x, y = (a - X0, b) if u is None else (u + a * z, y + b * z)
        o.paste(im, (int((x + 20) * k), int(y * k)), im)

    for n in ORDER_:
        put(n)
    put('bridge_broken' if 'bridge' not in names or 'whole=1' not in sys.argv else 'bridge')
    for i, (n, u) in enumerate((('beech', 930), ('birch', 1040), ('pine', 1130), ('beech', 1240), ('stump', 1330), ('sapling', 1390))):
        put(n, u, 584)
    put('fire', 250, 590), put('seatlog', 190, 588), put('seatlog', 322, 588)
    put('axe_hand', 60, 480), put('pecker', 100, 440)
    put('axestump', 690, 590), put('axe', 690, 575), put('sprout', 1440, 588), put('nest', 1503, 412), put('stump_birch', 880, 588)
    o.save(sys.argv[1])
