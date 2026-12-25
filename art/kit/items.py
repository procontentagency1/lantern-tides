"""ITEMS: icons of 32 x 32 units (96 px), with the same brush as the furniture and stronger colours, because they are seen small.
Bowls, seed packets, and leafy bunches are families: one row each. ORDER is the order on the sheet and must match ICONS in js/items.js.
"""

import math

from things import *
from crops import tulip_head, pod, coral

ORDER = 'wood kelp scrap glass mushroom clam radish lettuce potato s_radish s_lettuce s_potato broth soup stew salad chowder coin star pip claw heart hollow axe log nut feather posy bottle map glassfin puffcod ribbon mossback eel wrasse sunsnapper ray bream grill pie rod pea tulip s_pea s_tulip peasoup moonbean cauliflower berry s_moonbean s_cauliflower s_berry egg custard dew omelette bake s_mystery goldleaf float flour loaf nutbun tart gratin can hook'.split()


RECIPE = {}  # the drawing alone: art/kit/deep.py paints the same fish larger


def item(n, floor=None, seed=3):
    def g(f):
        RECIPE[n] = f
        return thing('i_' + n, 32, 32, floor, False, seed, 1.22)(f)

    return g


# ---------- the harvest: drawn small on packets too, so these are plain functions ----------
def at(d, x, y, k):
    """a path made for the 32 x 32 icon, moved and scaled"""
    n = [0]

    def f(m):
        n[0] += 1
        return f'{float(m[0]) * k + (x if n[0] % 2 else y):.3f}'

    return re.sub(r'-?\d*\.?\d+', f, d)


def plump(L, d, x, y, r, tint='#ffe9b8', shine=0.6, clip=None):
    """what makes a thing round: a soft shadow that turns with it, a warm rim of light thrown back from below, one soft highlight.
    d: its outline, already painted; x, y, r: its middle and size"""
    k = L.mask(d)
    if clip is not None:
        k = k * clip
    c = LIT_SIDE
    L.shade(f'M{x - c * r * 1.3} {y - r * 0.7}Q{x - c * r * 0.9} {y + r * 0.9} {x + c * r * 0.9} {y + r * 1.12}L{x - c * r * 1.6} {y + r * 1.6}Z', r * 0.3, 0.34, '#5a3560', clip=k)
    L.glow(f'M{x - c * r * 0.72} {y + r * 0.72}Q{x - c * r * 0.1} {y + r * 1.04} {x + c * r * 0.5} {y + r * 0.8}Q{x} {y + r * 0.9} {x - c * r * 0.72} {y + r * 0.72}Z', 0.9, 0.55, tint, k)
    L.glow(oval(x + c * r * 0.34, y - r * 0.42, r * 0.34, r * 0.26), r * 0.22, shine, '#fff8e4', k)
    return k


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
    if k > 0.7:
        body = 'M16 14.5C24 14 26 19 23.5 23.5C21.5 27 18 27.5 16.5 31.5C15 27.5 10.5 27 8.5 23.5C6 19 8 14 16 14.5Z'
        m = L.mask(body)
        L.glow('M12 25Q16 26 20.5 25L17.4 29L16.5 31.5L15 28.4Z', 1.2, 0.85, '#fff0ea', m)  # it is pale where it was in the ground
        plump(L, body, 16, 20.4, 7.6, '#ffc9d0', 0.75)
        L.stroke('M10 22Q12 22.5 13 21.5M14 25Q16 25.5 17 24.8', 'radish', 0.1, 0.35, 0.5)


def lettuce(L, x=0, y=0, k=1.0):
    """leaves that curl over at the edge: every rim is notched, and no two alike"""
    line = LINE if k > 0.7 else 0.35
    for d, v in (
        ('M15 28.600L7 27.600L3 24.400L3.600 22.600L0.800 20L2.400 17.600L1.600 14.600L5 14.200L6 11.400L9.600 12.600L13 15Z', 0.34),
        ('M17 28.600L25 27.800L29 24.800L28.600 22.800L31.200 19.600L29.400 17.400L30 14L26.600 14L25.200 11.600L22 12.600L19 15Z', 0.5),
    ):
        L.shape(hewn(at(d, x, y, k), 0.1, 0.36), 'leaf_green', v, line=line, grain=60)
    for d, v in (
        ('M16 29L8.600 26.400L5.600 21.600L6.600 19.400L4.800 16L6.800 13.800L6.600 10.400L10 10.200L11.600 7.400L14 8.800L17 7Z', 0.42),
        ('M16 29L23.800 26.600L26.800 21.400L25.600 19L27.200 15.600L25.200 13.400L25.600 10L22 9.800L20.600 6.800L18 8.400L15 7Z', 0.56),
    ):
        L.shape(hewn(at(d, x, y, k), 0.1, 0.36), 'lettuce', v, line=line, grain=80)
    L.shape(hewn(at('M15.600 29.400L11 26.600L9 21L10 18.600L8.800 15L11.200 12.800L11.800 9.600L14.600 10.200L16.600 7.600L18.400 10.200L21.400 10L21.600 13.200L23.600 15.400L22.400 18.400L23 22L20.400 26.800Z', x, y, k), 0.1, 0.36), 'lettuce', 0.66, form='dome', line=line, grain=85)  # fmt: skip
    L.stroke(at('M16 28.600L15.600 21L16.600 12.600', x, y, k), 'lettuce', 1, 1.1 * k, 0.9)
    for d in ('M15.800 23.600L12.800 21.400L11.400 17.600', 'M15.800 24L19.400 21.200L20.800 17', 'M15.900 18.600L13.800 16.400L13 13.400', 'M16 18.800L18.600 16.200L19 13'):
        L.stroke(at(d, x, y, k), 'lettuce', 1, 0.6 * k, 0.75)
    if k > 0.7:
        for d in ('M9.600 15.200L11.400 16', 'M22.800 15.600L21 16.400', 'M6 17L8 18.400', 'M26 17L24 18.600'):  # where a leaf folds over
            L.stroke(d, 'leaf_green', 0.08, 0.5, 0.6)


def potato(L, x=0, y=0, k=1.0):
    line = LINE if k > 0.7 else 0.35
    for d, v in (
        ('M2.200 18.400L1.800 13.600L5 9.400L10.400 7.200L13.600 8L17.800 7.800L20.800 12.400L20.200 17.600L16.800 22.400L11 24.800L6 24Z', 0.5),
        ('M13 22.600L13.600 17.400L17.400 13.400L21.400 13.200L25 12.200L29 15L30.800 20.400L28.800 26L23.800 28.900L18.400 28L15.400 26.600Z', 0.58),
    ):
        L.shape(hewn(at(d, x, y, k), 0.1, 0.34, 3 * k), 'potato', v, form='dome', line=line, grain=20, mottle=0.06)
        if k > 0.7:
            plump(L, d, *((11.3, 16, 8.6) if v < 0.55 else (21.8, 20.7, 8.2)), '#ffdca0', 0.3)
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


def moonbean(L, x=0, y=0, k=1.0):
    """two pale pods, one open, and beans like small moons"""
    line = LINE if k > 0.7 else 0.35
    for d, v in (('M2.600 22.600L4 16.400L7.600 13.400L9 9.600L14 7.600L17.200 4.800L22 4.900L28.500 4.600L26.800 9.600L23 12.800L21.600 16.600L17 18.400L14 21.400L8.600 21.800Z', 0.42), ('M4 28.600L6.600 22.400L10.400 19.400L13 15.600L17.600 15L21.600 12.600L25.400 13.800L30.400 13.600L28.600 18.800L25.200 21.400L23.200 25L18.600 26L15 28.600L9.600 27.800Z', 0.62)):
        L.shape(hewn(at(d, x, y, k), 0.05, 0.3), 'wisteria', v + 0.16, form='roll', line=line, texture=0.03)
    L.shape(at('M9 26Q9.600 20.600 16 18Q22.500 15.300 27 16.600Q25.600 21.800 19.400 24.600Q13.600 27.200 9 26Z', x, y, k), 'slate', 0.3, line=line * 0.7)
    for a, b, r in ((13, 23.4, 2.5), (18, 21, 2.7), (23, 18.7, 2.4)):
        L.shape(oval(x + a * k, y + b * k, r * k, r * k), 'moon', 0.9, form='dome', line=line * 0.7, texture=0)
        L.glow(oval(x + (a + 0.6) * k, y + (b - 0.8) * k, 0.9 * k, 0.7 * k), 0.4 * k, 1, '#ffffff')
    L.stroke(at('M28.500 5Q30.800 3.600 30.400 1.600', x, y, k), 'sage', 0.4, 1.4 * k, 1)
    leaf(L, x + 28.4 * k, y + 4.6 * k, 7 * k, -40, 'sage', 0.56, 0.44)


def cauliflower(L, x=0, y=0, k=1.0):
    for a, l, v in ((-66, 17, 0.36), (66, 17, 0.44), (-38, 20, 0.44), (38, 20, 0.52)):
        leaf(L, x + 16 * k, y + 28 * k, l * k, a, 'leaf_green', v, 0.5)
    coral(L, x + 16 * k, y + 15.5 * k, 11 * k, 10 * k, 'blossom', 34 if k > 0.7 else 18)
    for a, l, v in ((-46, 14, 0.52), (46, 14, 0.62), (-14, 11, 0.6), (18, 11, 0.66)):
        leaf(L, x + (16 + a * 0.05) * k, y + 29.4 * k, l * k, a, 'lettuce' if abs(a) < 20 else 'leaf_green', v, 0.52)


def berry(L, x=0, y=0, k=1.0):
    """a sprig of pearls"""
    L.stroke(at('M16 3Q17 12 13 20M16.500 9Q21 12 22 19M16 7Q11 9 9 13', x, y, k), 'walnut', 0.4, 1.3 * k, 1)
    for a, b, l, t in ((16, 5, 11, 62), (16, 5, 11, -64), (15.6, 3.6, 8, 6)):
        leaf(L, x + a * k, y + b * k, l * k, t, 'deep_leaf', 0.5 + 0.002 * t, 0.42)
    for a, b, r in ((9, 15.5, 4.2), (22, 15, 4.2), (14.6, 18, 4.6), (22.4, 22.6, 4.4), (10, 23.4, 4.2), (16.6, 26, 4.4)):
        w = [(1 + 0.07 * math.cos(q * 3 + a)) * r * k for q in range(8)]
        d = hewn('M' + 'L'.join(f'{x + a * k + math.cos(q * 0.7854 + a) * w[q]:.2f} {y + b * k + math.sin(q * 0.7854 + a) * w[q]:.2f}' for q in range(8)) + 'Z', 0.03, 0.4)
        L.shape(d, 'blossom', 0.86, form='dome', line=LINE if k > 0.7 else 0.3, texture=0, mottle=0.02)
        L.glow(oval(x + (a + r * 0.2) * k, y + (b - r * 0.3) * k, r * 0.62 * k, r * 0.55 * k), r * 0.3 * k, 0.8, '#fffaf0', L.mask(d))
        if k > 0.7:
            plump(L, d, a, b, r, '#cfe4ff', 0.8)
            u, v = a - 0.9, b + r * 0.42
            L.stroke(f'M{u - 0.7} {v}L{u + 0.7} {v + 0.2}M{u} {v - 0.6}L{u + 0.1} {v + 0.7}', 'plum', 0.4, 0.4, 0.6)


item('moonbean', (16, 29.4, 12, 1.5))(lambda L: moonbean(L, 0.6, 2.6, 0.93))
item('cauliflower', (16, 29.6, 11, 1.5))(lambda L: cauliflower(L, 1.9, 2.2, 0.88))
item('berry', (16, 30.4, 8, 1.3))(lambda L: berry(L, 1.3, 3, 0.9))


@item('egg', (16, 29.4, 8, 1.4))
def _(L):
    """a puffhen's: round as a ball at one end, freckled, a little blue"""
    d = 'M16 3.500C21.500 3.500 26 12 26 19C26 25.500 21.800 29.400 16 29.400C10.200 29.400 6 25.500 6 19C6 12 10.500 3.500 16 3.500Z'
    L.shape(d, 'high_cloud', 0.62, form='dome', line=0.55, texture=0.02, mottle=0.02)
    k = L.mask(d)
    for i in range(20):
        a, r = i * 2.399, math.sqrt((i + 0.5) / 20)
        L.shape(oval(16 + math.cos(a) * 9 * r, 17.4 + math.sin(a) * 11 * r, 0.5 + 0.35 * (i % 3), 0.45 + 0.25 * (i % 2)), 'copper', 0.44, line=0, a=0.6, clip=k)
    plump(L, d, 16, 17.6, 11, '#ffe3cc', 0.9)


@item('custard', (16, 30, 9, 1.4))
def _(L):
    """a small glass pot, custard to the brim, burnt sugar on it, and a wooden spoon that cannot wait"""
    L.stroke('M20.500 12Q25 6 27.500 2.500', 'walnut', 0.2, 3, 1, False)
    L.stroke('M20.500 12Q25 6 27.500 2.500', 'oak_light', 0.66, 1.9, 1, False)
    d = hewn('M5 11.600L5.400 15L4.600 18L6 24.400L8.600 29.600H23.400L26 24.400L27.400 18L26.600 15L27 11.600Z', 0.05, 0.22)
    L.shape(d, 'yellow', 0.72, form='column', line=0.6, texture=0.02)
    k = L.mask(d)
    L.shade('M5 10H27V15Q16 18 5 15Z', 1.4, 0.3, '#a8602c', clip=k)
    L.glow('M9 26.800Q16 29 23 26.800Q16 28 9 26.800Z', 0.8, 0.9, '#fffbe0', k)
    L.stroke('M8.300 15.500Q8 22 10 26.500', 'cloud', 1, 1.2, 0.85)
    L.shape(oval(16, 11.6, 11, 3.6), 'glaze', 0.8, line=0.5)
    L.shape(oval(16, 11.8, 9.4, 2.7), 'orange', 0.5, form='dome', line=0.3)
    L.glow('M10 12.400Q15 14.200 21 12.800Q16 13.200 10 12.400Z', 0.5, 0.9, '#fff0b0')
    L.shape('M4.800 19.500Q16 23.500 27 19.500L26.700 22Q16 26 5 22Z', 'red_cloth', 0.6, line=0.4, clip=k)
    L.shape(oval(20.4, 12.2, 2.6, 1.3), 'oak_light', 0.56, line=0.4)


@item('dew', (16, 29.6, 7, 1.3))
def _(L):
    """a drop that lay in a leaf while the moon was full"""
    leaf(L, 4.4, 27.4, 22, 74, 'leaf_green', 0.52, 0.42)
    d = 'M17 2.500C19 9 24.600 13 24.600 19.200C24.600 24 21.200 27.200 17 27.200C12.800 27.200 9.400 24 9.400 19.200C9.400 13 15 9 17 2.500Z'
    L.glow(oval(17, 18, 11, 12), 3, 0.7, '#e8f6ff')
    L.shape(d, 'moon', 0.66, form='dome', line=0.5, texture=0, mottle=0.02)
    k = L.mask(d)
    plump(L, d, 17, 18.6, 8.2, '#dff4ff', 1)
    L.glow(oval(17, 21.6, 4.4, 3.4), 2, 0.9, '#ffffff', k)
    L.stroke('M12.400 18Q12.600 13.800 15.400 10.600', 'cloud', 1, 1.1, 0.9)


@item('omelette', (16, 29, 12, 1.5))
def _(L):
    L.shape(hewn('M1.600 20.400L5 25.400L10.600 28.800H21.400L27 25.400L30.400 20.400Z', 0.1, 0.26), 'teal', 0.44, form='roll', line=0.5)
    L.shape(oval(16, 20.6, 14.2, 5.2), 'glaze', 0.76, line=0.5, form='dome')
    d = hewn('M4 19.600L5.400 14.800L9 12L12 9.800L16.600 10.400L20.400 9L25 12.400L27 15.400L28.400 19.800L23.600 22.600L15.600 23.600L8.600 22.800Z', 0.1, 0.32)
    L.shade(oval(15.4, 22, 12, 3), 1, 0.4)
    L.shape(d, 'yellow', 0.7, form='dome', line=0.6)
    k = L.mask(d)
    plump(L, d, 16, 16.6, 10, '#fff0b0', 0.4)
    for x, y, r in ((11, 14, 2.2), (18.6, 12.8, 1.6), (22.4, 16, 2)):
        L.glow(oval(x, y, r * 1.5, r), 1, 0.0)
        L.shape(oval(x, y, r * 1.3, r * 0.7), 'orange', 0.52, line=0, a=0.45, clip=k)
    L.shape(hewn('M4.400 20L9 18.200L13 18.900L18 17.600L22.400 18.800L28 19.600L23 22.900L15.600 23.600L8.600 22.900Z', 0.1, 0.3), 'orange', 0.6, line=0.4, clip=k)
    for x, y in ((9.4, 21), (15, 21.6), (20.6, 21)):
        L.shape(f'M{x - 2.6} {y}Q{x - 2.400} {y - 3} {x} {y - 3.200}Q{x + 2.400} {y - 3} {x + 2.600} {y}Z', 'linen', 0.72, form='dome', line=0.35)
        L.shape(rect(x - 0.7, y - 0.2, 1.4, 1.9), 'linen', 0.6, line=0.25)
    leaf(L, 14, 12.6, 5, 66, 'leaf_green', 0.56, 0.42), leaf(L, 18, 13, 4.4, -58, 'leaf_green', 0.64, 0.42)
    for x in (12, 19):
        L.stroke(f'M{x} 7.500Q{x - 2} 5.500 {x} 3.800T{x + 0.4} 1', 'cloud', 1, 1.1, 0.6)


@item('bake', (16, 30, 12, 1.5))
def _(L):
    """coral cauliflower under a golden crust, in the dish it was baked in"""
    coral(L, 11, 13, 6, 5.4, 'blossom', 14), coral(L, 21, 13, 6, 5.4, 'blossom', 14), coral(L, 16, 11.4, 6.6, 5.8, 'blossom', 16)
    d = 'M3.600 17Q6 11.800 9.600 14Q12.400 11.200 16 14Q20 11 23 14Q26.600 12.200 28.400 17Q22 20.600 16 20.400Q9 20.600 3.600 17Z'
    L.shape(d, 'yellow', 0.62, form='dome', line=0.45)
    k = L.mask(d)
    for x, y, r in ((9, 16, 2), (15, 17.4, 2.4), (22, 16.2, 2.2)):
        L.shape(oval(x, y, r * 1.4, r * 0.6), 'copper', 0.5, line=0, a=0.5, clip=k)
    L.shape('M2.600 17H29.400L27 27.500Q26.400 29.400 24 29.400H8Q5.600 29.400 5 27.500Z', 'red_cloth', 0.54, form='column', line=0.65)
    b = L.mask('M2.600 17H29.400L27 27.500Q26.400 29.400 24 29.400H8Q5.600 29.400 5 27.500Z')
    L.shape(oval(16, 17.2, 13.6, 2.4), 'red_cloth', 0.7, line=0.45, a=0)
    L.shape(rect(0.8, 17, 5, 3.6), 'red_cloth', 0.6, line=0.5), L.shape(rect(26.2, 17, 5, 3.6), 'red_cloth', 0.6, line=0.5)
    L.stroke('M6 23.500Q16 26 26 23.500', 'cream', 0.9, 1.1, 0.9)
    L.stroke('M25 20Q25 24 23.600 27', 'cloud', 1, 0.9, 0.7)
    leaf(L, 15.6, 15, 4.6, -62, 'leaf_green', 0.56, 0.42), leaf(L, 16, 15, 4.6, 58, 'leaf_green', 0.64, 0.42)
    for x in (11, 20):
        L.stroke(f'M{x} 6.500Q{x - 2} 4.500 {x} 3T{x + 0.4} 0.600', 'cloud', 1, 1, 0.6)


@item('s_mystery')
def _(L):
    """a seed with a sail of down, as the wind carries it"""
    rays = []
    for a, b in ((4, 11), (8, 7.4), (12.2, 5.8), (16.6, 5.2), (21, 6), (25, 8), (28.2, 11.6)):
        rays.append(f'M16 19.600Q{(16 + a) / 2 + (a - 16) * 0.16:.2f} {(19 + b) / 2 + 1.4:.2f} {a} {b}')
        for t in (-34, 0, 34):
            r = math.radians(t)
            x, y = (a - 16) * math.cos(r) - (b - 19.6) * math.sin(r), (a - 16) * math.sin(r) + (b - 19.6) * math.cos(r)
            k = 2.8 / (x * x + y * y) ** 0.5
            rays.append(f'M{a} {b}L{a + x * k:.2f} {b + y * k:.2f}')
    L.stroke(''.join(rays), 'wisteria', 0.34, 2.3, 0.9, False)  # so the down shows on paper too
    L.stroke(''.join(rays), 'cloud', 1, 1, 1, False)
    L.stroke('M16 18.600V23', 'bark', 0.4, 1, 1, False)
    L.shape(hewn('M16 21.600L19 23.400L19.600 26.400L17.800 29.400L16 30.800L14 29L12.600 26L13.400 23.200Z', 0.06, 0.3), 'wisteria', 0.5, form='dome', line=0.6)
    L.glow('M14.400 24L15.600 23L15.400 27L14.400 26.600Z', 0.9, 0.3, '#fff0d8')


@item('goldleaf')
def _(L):
    """a leaf that has turned before its time"""
    d = hewn('M16 2.400L18.600 8L23.600 5.800L22.800 11.400L29.400 11L26.200 15.600L30 19.400L23.400 20.200L22.600 24.600L17.200 22.600L16 26L14.800 22.600L9.400 24.600L8.600 20.200L2 19.400L5.800 15.600L2.600 11L9.200 11.400L8.400 5.800L13.400 8Z', 0.05, 0.28)
    L.shape(d, 'yellow', 0.66, form='dome', line=0.6, mottle=0.08)
    k = L.mask(d)
    L.shape('M16 3L30 12L29 20L16 26Z', 'orange', 0.6, line=0, a=0.4, clip=k)
    L.stroke('M16 6V30.600', 'copper', 0.5, 1.1, 0.95)
    for q in ('M16 19L8 13.400M16 15L10.400 8.600M16 19L24 13.400M16 15L21.600 8.600M16 22L8.600 18.600M16 22L23.400 18.600',):
        L.stroke(q, 'copper', 0.5, 0.7, 0.8, False)


@item('float')
def _(L):
    """a cork float: red above, cork below, a quill through the middle"""
    L.stroke('M20.400 1.600L11.200 30.400', 'walnut', 0.24, 2.5, 1, False)
    L.stroke('M20.400 1.600L11.200 30.400', 'cream', 0.78, 1.3, 1, False)
    d = hewn('M18.800 6.200L23.400 9L24.200 14.200L21 20.400L14.600 25.200L11.600 24.200L9.600 18.200L11.400 11.600Z', 0.08, 0.4)
    L.shape(d, 'oak_light', 0.64, form='dome', line=0.7, mottle=0.1)
    k = L.mask(d)
    L.shape('M10 1H28V18.500L22.500 17.600L9 13.200Z', 'red_cloth', 0.6, form='dome', line=0.4, clip=k)
    L.stroke('M10 13.300L23.200 17.700', 'cream', 0.86, 1.7, 1, False)
    for x, y in ((13, 20), (16, 22), (15.600, 18.400), (12.400, 17.400)):
        L.shape(oval(x, y, 0.7, 0.5), 'oak', 0.3, line=0)
    L.glow('M20.600 8.600Q22.400 10.600 21.600 13.400L20.200 12.800Q20.800 10.600 19.600 9.200Z', 0.7, 0.7, '#fff2dc')
    L.stroke('M11.200 30.400Q15 31.600 19 29.400', 'slate', 0.4, 0.7, 0.9, False)


@item('flour')
def _(L):
    """a sack of flour, open, with an ear of wheat on it"""
    d = hewn('M7.400 9.600L5 17L4.600 25.400L7.600 29.800H24.600L27.600 25L26.800 16.600L24.400 9.600Z', 0.05, 0.4)
    L.shape(d, 'linen', 0.72, form='column', line=0.7, texture=0.08, folds=[('M11 11Q9.600 19 11 28', 1.4, -0.16), ('M21.600 11Q23 19 21.600 28', 1.4, -0.16)])
    L.shape('M6.600 10.600L8.600 5.400L12.400 7L16 4.600L20 7L23.600 5.200L25.400 10.600Q16 13.400 6.600 10.600Z', 'linen', 0.62, line=0.6)
    L.shape(hewn('M9 9.400Q12 4.400 16.400 4.200Q21 4.600 23 9.400Q16 11.400 9 9.400Z', 0.06, 0.3), 'cloud', 0.95, form='dome', line=0.35)
    L.stroke('M16 27V16.600', 'oak', 0.44, 1, 1, False)
    for y in (18, 20.600, 23.200):
        for e in (-1, 1):
            L.shape(f'M16 {y + 1.600}Q{16 + e * 1.200} {y - 1.600} {16 + e * 4.200} {y - 2}Q{16 + e * 4} {y + 1} 16 {y + 1.600}Z', 'yellow', 0.56, line=0.3)


def path_of(P):
    """hewn corners as a path again"""
    return ''.join('M' + 'L'.join(f'{x:.2f} {y:.2f}' for x, y in q) + 'Z' for q in P)


def crust(L, d, v=0.6, m='oak_light'):
    L.shade(shift(d if isinstance(d, str) else path_of(d), 0, 1), 1, 0.3)
    L.shape(d, m, v, form='dome', line=0.7, mottle=0.12, texture=0.06)


@item('loaf')
def _(L):
    """a round loaf with three cuts, flour still in them"""
    d = hewn('M3.400 20.600L5.400 14.200L11 9.800L18 8.600L25 11L28.800 16.400L28.600 22.400L25 26.200L16 27.600L7 26.400Z', 0.08, 0.4)
    crust(L, d, 0.52, 'copper')
    k = L.mask(d)
    L.shape('M3 24Q16 29 29 23.600L28 29H4Z', 'oak', 0.4, line=0, a=0.5, clip=k)
    for x, r in ((9.600, 0), (15.800, 0.4), (22, 0.2)):
        c = f'M{x - 2} 20.600Q{x - 1.600} 14.600 {x + 3} {11 + r}Q{x + 3.200} 16 {x + 0.800} 21Z'
        L.shape(c, 'cream', 0.66, line=0.45, clip=k)
        L.stroke(f'M{x - 0.600} 19.400Q{x} 15.400 {x + 2.200} 12.800', 'cloud', 0.96, 0.8, 0.8, False)
    L.glow('M7 14.600Q12 10 18 10.200Q12 11.600 8.600 16Z', 0.9, 0.5, '#fff0cc', k)


@item('nutbun')
def _(L):
    """two buns, a beech nut on each"""
    for x, y, s in ((21, 13.600, 0.86), (11.600, 20, 1)):
        q = lambda a, b: f'{x + a * s:.2f} {y + b * s:.2f}'
        d = hewn(f'M{q(-9, 3)}L{q(-7.6, -3.4)}L{q(-2.4, -7)}L{q(4, -6.6)}L{q(8.6, -2)}L{q(9, 4)}L{q(6, 7.4)}L{q(-6, 7.6)}Z', 0.08, 0.4)
        crust(L, d, 0.54, 'copper')
        k = L.mask(d)
        L.shape(f'M{q(-9, 5)}Q{q(0, 8)} {q(9, 5)}L{q(8, 9)}H{x - 8 * s}Z', 'cream', 0.6, line=0, a=0.7, clip=k)
        L.shape(f'M{q(-2.6, -2.4)}L{q(0.4, -6.2)}L{q(3.2, -2)}L{q(0.4, 1.4)}Z', 'walnut', 0.5, form='dome', line=0.5)
        L.stroke(f'M{q(0.4, -5.4)}L{q(0.2, 0.6)}', 'oak_light', 0.7, 0.6, 0.8, False)
        L.glow(f'M{q(-6, -1)}Q{q(-4.6, -5)} {q(-1, -6)}Q{q(-4, -3)} {q(-4.6, 0)}Z', 0.7, 0.5, '#fff0cc', k)


@item('tart')
def _(L):
    """a tart with pearlberries, one slice taken in thought"""
    d = 'M2.600 16L5 26.400Q16 31.400 27 26.400L29.400 16Z'
    crust(L, d, 0.56, 'copper')
    k = L.mask(d)
    for i in range(9):
        x = 4 + i * 3
        L.stroke(f'M{x} 17L{x + (16 - x) * 0.14:.2f} {27.6 - ((x - 16) / 12) ** 2 * 2.4:.2f}', 'oak', 0.34, 0.8, 0.8, False)
    L.shape(oval(16, 15.600, 14, 6.200), 'oak_light', 0.7, form='dome', line=0.7)
    L.shape(oval(16, 15.200, 11.400, 4.600), 'plum', 0.42, line=0.45)
    for x, y in ((8.400, 14.600), (12.600, 12.600), (17, 12), (21.400, 13), (24, 15.200), (20, 16.800), (15, 16.200), (10.800, 17.400), (16.800, 18.600)):
        L.shape(oval(x, y, 2.300, 2.200), 'blossom' if int(x) % 2 else 'cloud', 0.66, form='dome', line=0.45)
        L.shape(oval(x - 0.700, y - 0.800, 0.600, 0.500), 'cloud', 1, line=0)


@item('gratin')
def _(L):
    """fish and potato under a brown crust, in a dish of glazed clay"""
    L.shape(rect(0.800, 17.400, 5, 3.400), 'teal', 0.46, line=0.5), L.shape(rect(26.200, 17.400, 5, 3.400), 'teal', 0.46, line=0.5)
    d = 'M3 16.600H29L26.800 26.600Q26.200 28.800 23.600 28.800H8.400Q5.800 28.800 5.200 26.600Z'
    L.shape(d, 'teal', 0.52, form='column', line=0.7)
    L.stroke('M5.600 21.600Q16 24 26.400 21.600', 'cream', 0.86, 1.1, 0.9)
    top = hewn('M3.400 16.800L6 12.600L11 11.200L17 10.200L23 11.400L27 13.400L28.600 16.800Q16 20.400 3.400 16.800Z', 0.08, 0.4)
    L.shape(top, 'yellow', 0.56, form='dome', line=0.6, mottle=0.14)
    k = L.mask(top)
    for x, y in ((8.600, 14), (13.600, 15.800), (18.400, 13), (23.600, 15.200)):
        L.shape(oval(x, y, 3, 1.500), 'cream', 0.72, line=0.4, clip=k), L.shape(oval(x + 0.600, y + 0.400, 1.700, 0.700), 'copper', 0.5, line=0, clip=k)
    L.shape('M20 11L24.600 5.600L25.600 9.400L28.600 10.200L23 13.200Z', 'sage', 0.44, line=0.6)
    for x in (11, 17):
        L.stroke(f'M{x} 7.500Q{x - 2} 5.500 {x} 4T{x + 0.4} 1.400', 'cloud', 1, 1, 0.6)


# ---------- seed packets ----------
PACKETS = {
    's_moonbean': ('blue', moonbean),
    's_cauliflower': ('blossom', cauliflower),
    's_berry': ('plum', berry),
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
        cut='mug',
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
        cut='wide',
        soup='lettuce',
        bits=[(9.8, 13.6, 1.7, 'lettuce'), (13.4, 15.8, 1.7, 'lettuce'), (21.6, 13.8, 1.7, 'lettuce'), (17.6, 13, 1.9, 'cream')],
        leaves=[(20, 16, 60)],
    ),
    'stew': dict(
        bowl='blue',
        cut='pot',
        soup='copper',
        bits=[(10, 13.6, 2.2, 'cream'), (16, 15.6, 2.2, 'red_cloth'), (21.6, 13.6, 2.2, 'potato')],
        leaves=[(13.4, 16, 60), (18.4, 13, -60)],
    ),
    'chowder': dict(
        bowl='plum', cut='pot', soup='cream', bits=[(20.6, 13.8, 2, 'potato'), (16, 16, 2, 'potato')], leaves=[(23, 15.8, -60)], shell=True
    ),
}


VESSELS = {  # outline, foot, and what sticks out behind it
    'round': ('M2 14L3.200 19.400L6.600 25L11.600 28.600H20.400L25.400 25L28.800 19.400L30 14Z', 'M10 27.800H22L21 30.600H11Z', ()),
    'pot': ('M2.400 14L4.200 17.600L3.400 21.600L6.400 26.800L10 29H22L25.600 26.800L28.600 21.600L27.800 17.600L29.600 14Z', 'M8.600 28.400H12.400L11.600 30.800H9.200ZM19.600 28.400H23.400L22.800 30.800H20.400Z', ('M4 16.600L0.600 17L0.300 20.800L4.200 21.600', 'M28 16.600L31.400 17L31.700 20.800L27.800 21.600')),
    'mug': ('M2.400 14L3 20.600L5.400 26L9.400 29.200H22.600L26.600 26L29 20.600L29.600 14Z', 'M9 28.400H23L22 30.800H10Z', ('M28 17L31.500 18.200L31.300 22.600L26.400 25.200',)),
    'wide': ('M1.400 14L5 20.200L10.400 24.400L12 28.200H20L21.600 24.400L27 20.200L30.600 14Z', 'M9.600 27.600H22.400L23.400 30.600H8.600Z', ()),
    'staves': ('M2.200 14L5.800 28.400L9 29.600H23L26.200 28.400L29.800 14Z', 'M10 29H22L21.400 30.800H10.600Z', ()),
}


def bowl(L, bowl, soup, bits, leaves, shell=False, cut='round'):
    d, foot, ears = VESSELS[cut]
    for q in ears:
        L.stroke(q, bowl, 0.05, 2.7, 1, False)
        L.stroke(q, bowl, 0.52, 1.5, 1, False)
    L.shape(foot, bowl, 0.4, line=0.4)
    d = hewn(d, 0.1, 0.24)
    L.shape(d, bowl, 0.5, form='dome', grain=6)
    k = L.mask(d)
    if cut == 'staves':
        for x, q in ((8, 1.6), (12.6, 0.6), (19.400, -0.6), (24, -1.6)):
            L.stroke(f'M{x} 17L{x + q} 29', bowl, 0.08, 0.55, 0.8)
        for y in (21, 26.400):
            L.shape(f'M0 {y - 1}L16 {y + 0.8}L32 {y - 1}V{y + 0.8}L16 {y + 2.600}L0 {y + 0.8}Z', 'brass', 0.5, line=0.3, clip=k)
    elif cut == 'pot':
        L.shape('M0 17.200L16 20.400L32 17.200V15L16 18.800L0 15Z', 'cream', 0.85, line=0, clip=k)
        for x in range(5, 29, 4):
            L.stroke(f'M{x - 1.6} {23 + 1.2 * math.sin(x * 0.2)}L{x} {25 + 1.2 * math.sin(x * 0.2)}L{x + 1.8} {23.200 + 1.2 * math.sin(x * 0.2)}', 'cream', 0.9, 0.7, 0.85)
    else:
        L.stroke('M3.800 19L9 21.800L16 22.900L23 21.800L28.200 19', 'cream', 0.9, 1.2, 0.9)
        if cut == 'mug':
            L.stroke('M5.400 23.600L10 25.800L16 26.500L22 25.800L26.600 23.600', 'cream', 0.9, 0.7, 0.8)
    plump(L, d, 16, 18.4, 11, '#d8f0ea', 0)
    L.glow('M25.400 18L24.800 20.600L22.800 23.800L23.800 20.400L24.200 18Z' if LIT_SIDE > 0 else 'M6.600 18L7.200 20.600L9.200 23.800L8.200 20.400L7.800 18Z', 0.6, 0.85, '#ffffff', k)  # the glaze
    L.shape(oval(16, 14, 14, 4.8), 'glaze', 0.78, line=0.4)
    L.shape(oval(16, 14.4, 12, 3.6), soup, 0.5, line=0.2, grain=0)
    k = L.mask(oval(16, 14.4, 12, 3.6))
    L.shade('M4 10.6H28V12.2Q16 10.8 4 13.4Z', 1.2, 0.5, clip=k)  # the rim throws a shadow on it
    L.glow('M8 16.6Q16 19 25 16.2Q16 17.6 8 16.6Z', 0.9, 0.7, '#fff2c4', k)
    for x, y, a in leaves:
        leaf(L, x, y, 4.4, a, 'leaf_green', 0.56, 0.4)
    for x, y, r, b in bits:
        L.shade(oval(x - 0.3 * LIT_SIDE, y + 0.7, r * 1.15, r * 0.7), 0.6, 0.4, clip=k)
        L.shape(oval(x, y, r, r * 0.68), b, 0.62, form='dome', line=0.26)
        L.glow(oval(x + r * 0.3 * LIT_SIDE, y - r * 0.24, r * 0.4, r * 0.18), 0.4, 0.8, '#fff8e4')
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
    d = hewn('M2 16H30L28.400 21.600L25 26.400L20.600 29H11.400L7 26.400L3.600 21.600Z', 0.1, 0.24)
    L.shape(d, 'oak', 0.52, form='dome', grain=4)
    k = L.mask(d)
    for q in ('M4 21L10 22.600L16 22L22 23L28 21.600', 'M6 25L12 25.800L18 25.200L26 25.600', 'M10 18.600L12.600 27.600'):
        L.stroke(q, 'oak', 0.1, 0.5, 0.7)
    L.shade('M2 16H30V18.400L16 19.600L2 18.400Z', 0.8, 0.45, clip=k)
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
    cap = hewn('M1.600 17.400L3 11.600L7.200 6.600L12.600 3.200L17 4L21.800 3.400L27 7.600L29.600 12.400L30.800 17.200L26.400 19.200L21.600 20.800L15.600 20.200L9.800 21L5.600 19.200Z', 0.1, 0.32)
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
        L.shape(hewn(f'M{x - a} {y + b * 0.3}L{x - a * 0.5} {y - b * 0.9}L{x + a * 0.6} {y - b}L{x + a} {y + b * 0.1}L{x + a * 0.4} {y + b}L{x - a * 0.6} {y + b * 0.9}Z', 0.05, 0.34), 'cream', 0.75, line=0.2, clip=k)
    plump(L, cap, 16, 12, 13, '#ffb8a0', 0.4)


@item('clam', (16, 28, 12, 1.6))
def _(L):
    F = [(f'M16 27Q{16 + q * 0.7} 18 {16 + q} {7 + abs(q) * 0.32}', 1.3, -0.24) for q in (-10, -6, -2, 2, 6, 10)]
    L.shape(
        hewn('M12.400 26.400L7 23.600L3 18.800L1.600 14L4 13L4.200 9.400L7.800 9L9 5.800L12 6.400L14 3.900L16 5.400L18.200 3.900L20 6.400L23.200 5.800L24.400 9L28 9.600L28 13L30.400 14.200L29 19L25 23.600L19.600 26.400L21.600 28.600L16 29.400L10.400 28.600Z', 0.05, 0.3),
        'shell',
        0.58,
        form='dome',
        grain=90,
        folds=F,
    )
    L.stroke('M5 15.600L10 12.200L16 10.800L22 12.200L27 15.600', 'shell', 0.98, 0.8, 0.5)
    L.stroke('M8 20L12 17.400L16 16.600L20 17.400L24 20', 'shell', 0.2, 0.5, 0.45)


@item('coin', (16, 30, 10, 1.4))
def _(L):
    L.shape(oval(15.4, 16.8, 13.4, 13.4), 'gold', 0.3)
    L.shape(oval(16.6, 15.6, 13.4, 13.4), 'gold', 0.58, form='dome', grain=20)
    plump(L, oval(16.6, 15.6, 13.4, 13.4), 16.6, 15.6, 13, '#fff0a0', 0.35)
    L.stroke(oval(16.6, 15.6, 10.4, 10.4), 'gold', 0.14, 0.7, 0.75, False)
    L.stroke(oval(16.3, 16, 10.4, 10.4), 'gold', 1, 0.35, 0.6, False)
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
    head = 'M24.600 8.600L21.400 13.800L18 11.800Q14.600 11.600 12.200 16.600Q6.200 13.400 5.200 6.200Q11 7.400 15.400 5.400Q17.800 4.400 19.600 5.400Z'  # narrow at the handle, wide at the edge
    L.shape(head, 'steel', 0.46, form='roll', line=0.55)
    k = L.mask(head)
    L.shape('M5.200 6.200Q6.200 13.400 12.200 16.600L13.800 14Q9 11.400 8.200 6.800Z', 'steel', 0.92, line=0.2, clip=k)
    L.stroke('M10.800 8.200Q15.600 7.800 19.200 6.600', 'steel', 1, 0.8, 0.9)
    L.shade('M18.600 4L25 8L21.600 14L17.600 12Z', 0.9, 0.35, clip=k)


@item('can', (16, 29.6, 11, 1.6))
def _(L):
    """the watering can: copper, a long spout with a brass rose, one handle over the top"""
    L.stroke('M9 13Q10 3.500 17.500 5Q22 6.500 21.500 13', 'walnut', 0.3, 2.8, 1, False)
    L.stroke('M9 13Q10 3.500 17.500 5Q22 6.500 21.500 13', 'copper', 0.7, 1.4, 1, False)
    L.shape('M18.500 22L27.500 8.500L30 10.200L22.500 24.500Z', 'copper', 0.5, form='roll', line=0.55)
    L.shape('M26 7.500L30.800 6.200L31.600 11.600Z', 'brass', 0.66, line=0.55)
    body = 'M5.500 13H22.500L21 28Q14 30.800 7 28Z'
    L.shape(body, 'copper', 0.56, form='roll', line=0.65)
    L.shape(oval(14, 13, 8.6, 2.4), 'copper', 0.3, line=0.5)
    L.stroke('M6.500 18.500Q14 21 21.800 18.500', 'brass', 0.75, 1.1, 0.9)
    L.stroke('M9 16V26', 'copper', 0.95, 1.3, 0.6, False)


@item('hook', (16, 29.6, 10, 1.4))
def _(L):
    """the drift hook: a coil of rope and a three-pronged iron at its end"""
    for d, w in (('M4 9Q3 3 10 3Q17 3.500 16 9Q14.500 14 8.500 13Q4 12 4.500 8Q6 5 11 5.500Q14 7 13 10', 2.6),):
        L.stroke(d, 'walnut', 0.25, w, 1, False)
        L.stroke(d, 'oak_light', 0.7, w - 1.2, 1, False)
    L.stroke('M13 10L20 17', 'walnut', 0.25, 2.6, 1, False)
    L.stroke('M13 10L20 17', 'oak_light', 0.7, 1.4, 1, False)
    L.shape(oval(21, 18, 2.2, 2.2), 'brass', 0.6, form='dome', line=0.55)
    for d in ('M22 19.500L25.500 27Q23 31 18.500 28.500', 'M22.500 19L29 23.500Q30.500 19 27.500 16.500', 'M22 19.500L26.500 25.500'):
        L.stroke(d, 'iron', 0.25, 2.9, 1, False)
        L.stroke(d, 'steel', 0.7, 1.4, 1, False)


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
    """left behind by somebody who knocks on trees: a bent quill, barbs that lie side by side, two places where the wind has parted them"""
    vane = 'M7.600 25.800Q4.800 23 6.200 18.800L8.400 19.400L7 16.400Q8.600 10.600 14 6.400Q20.400 1.800 28.400 2.200Q28.800 8.800 25.400 14L22.400 13.800L24 16Q20.400 21.200 14.800 23.600L13 22.200L13.200 24.200Q10 25.600 7.600 25.800Z'
    L.shape(vane, 'ink', 0.55, line=0.45, grain=20)
    k = L.mask(vane)
    for q in (0.24, 0.46, 0.68):  # pale bands, bent like the barbs
        x, y = 7.6 + 20 * q, 25.8 - 23 * q
        L.shape(f'M{x - 8} {y - 7.4}Q{x - 3} {y - 4.600} {x} {y}Q{x + 4.600} {y + 2.400} {x + 9} {y + 5}L{x + 10.600} {y + 2.600}Q{x + 6} {y + 0.400} {x + 2} {y - 2.400}Q{x - 1.400} {y - 6.400} {x - 6} {y - 10}Z', 'cream', 0.8, line=0, clip=k)
    L.shape('M20.600 2.400L29.400 1L28.800 11.200Q24.600 9.400 20.600 2.400Z', 'red_cloth', 0.6, line=0, clip=k)
    for i in range(13):
        t = 0.06 + i * 0.07
        x, y = 7.6 + 20 * t, 25.8 - 23 * t - 1.6 * math.sin(math.pi * t)
        n = min(1, 1.5 * (1 - t))  # shorter towards the tip
        L.stroke(f'M{x:.2f} {y:.2f}Q{x - n:.2f} {y - 4 * n:.2f} {x + 0.6 * n:.2f} {y - 7 * n:.2f}', 'slate', 0.2 if i % 2 else 0.8, 0.35, 0.5)
        L.stroke(f'M{x:.2f} {y:.2f}Q{x + 4 * n:.2f} {y + 0.8 * n:.2f} {x + 7 * n:.2f} {y - 0.4 * n:.2f}', 'slate', 0.2 if i % 2 else 0.8, 0.35, 0.5)
    L.shade('M7 26Q18 22 28 3L28 14L14 27Z', 1.6, 0.25, '#38305e', clip=k)
    L.stroke('M3.800 30.200Q12 19.600 27 3.400', 'ink', 0.2, 1.5, 0.9)
    L.stroke('M3.800 30.200Q12 19.600 27 3.400', 'cream', 0.95, 0.9, 1)


@item('bottle', (17, 28.5, 9, 1.8))
def _(L):
    """sea-green glass, a rolled letter in it, corked. Glass: light in the middle, dark at the walls, and the light falls through to the far side"""
    body = 'M11.500 13Q12.800 11.500 12.900 8L19.100 8Q19.200 11.500 20.500 13Q24 15.500 24 20L24 25Q24 29 20 29L12 29Q8 29 8 25L8 20Q8 15.500 11.500 13Z'
    L.shape(body, 'gem', 0.56, line=0.6, texture=0, mottle=0.03, edge=0, shade=0)
    k = L.mask(body)
    L.glow(oval(16, 21, 5.4, 6), 2.4, 0.5, '#e8ffd8', k)
    L.shape('M11.400 17.400Q15 15.600 19.600 15.800Q21 20 20.800 25.400Q16.400 25.400 12.600 27Q11 22 11.400 17.400Z', 'cream', 0.84, form='column', line=0.35, clip=k)
    L.stroke('M13.200 19.200Q16 18 19 18M13.400 21.400Q16.200 20.200 19.200 20.200M13.800 23.600Q16 22.600 18 22.500', 'oak', 0.3, 0.5, 0.6)
    L.stroke('M16.200 15.800Q17.300 20.500 16.900 25.900', 'red_cloth', 0.55, 1.1)
    L.glow(body, 0.6, 0.16, '#6fd8b0', k)  # the glass lies before the letter
    for q, b in ((-1, 0.5), (1, 0.32)):
        L.shade(f'M{16 + q * 8} 12L{16 + q * 6.6} 17Q{16 + q * 6} 24 {16 + q * 4.6} 28L{16 + q * 9} 31Z', 0.9, b, '#1f6a5a', clip=k)
    L.shade('M8 27.200Q16 28.600 24 27.200V31H8Z', 0.8, 0.55, '#1f6a5a', clip=k)
    L.glow('M11 27.300Q16 28.300 21 27.300Q16 27.200 11 27.300Z', 0.6, 0.9, '#e8ffd0', k)
    L.stroke('M10 24.800Q9.400 19.600 11.900 16.200', 'cloud', 1, 1.1, 0.9)
    L.stroke('M22.300 18.600Q22.800 21 22.500 24.600', 'cloud', 1, 0.6, 0.7)
    L.stroke('M14.200 9.200V11.600', 'cloud', 1, 0.7, 0.8)
    L.shape('M12.200 5.800Q16 5.300 19.800 5.800L19.800 8.600Q16 9.200 12.200 8.600Z', 'gem', 0.6, form='column', line=0.5, texture=0)
    L.shape('M13.600 1.800Q16 1.300 18.400 1.800L18.100 6L13.900 6Z', 'oak_light', 0.6, form='column', line=0.5)


@item('map', (16, 29, 11, 1.4))
def _(L):
    """half of a map in Wren's hand, torn down the middle; a key hangs from it"""
    paper = 'M2.800 6.600Q9 3.400 15 5Q19 6 22.400 4.400L20.800 7.600L23 10.400L20.400 13.600L22.600 17.200L20 20.600L21.800 24L20.400 27.200Q15 28.400 10.800 27Q6.600 26 3.400 27.600Q4.600 17 2.800 6.600Z'
    L.shape(paper, 'cream', 0.78, form='roll', line=0.5, mottle=0.08, folds=[('M9.400 4.500Q10.600 16 9.200 26.600', 1.2, -0.16), ('M15.600 5.200Q16.600 16 15.400 27.600', 1.2, -0.14)])
    k = L.mask(paper)
    L.shade('M2 4H5Q6.400 16 5.200 29H2Z', 1.2, 0.22, '#8a5a3c', clip=k)
    L.shape('M2 8Q10 6.800 13 10.400Q14.400 14 10.600 15.800Q9 19.800 5.600 19Q4 21 2 20.400Z', 'sage', 0.6, line=0.35, clip=k)  # a coast
    L.shape('M14.400 20.600Q16.600 18.600 19 20.400Q19.800 23.400 16.600 24Q13.600 23.400 14.400 20.600Z', 'sage', 0.6, line=0.35, clip=k)
    for q in ('M14.600 12.400Q16 11.600 17.400 12.400T20 12.400', 'M6.400 23.600Q7.800 22.800 9.200 23.600T11.800 23.600'):
        L.stroke(q, 'sea', 0.4, 0.6, 0.7)
    for x, y in ((8.6, 13.8), (10.8, 15.6), (13, 17), (14.8, 18.8)):
        L.stroke(f'M{x} {y}l1.100 0.800', 'red_cloth', 0.45, 0.9, 1, False)
    L.stroke('M15.600 20.800L18 23M18 20.700L15.500 23', 'red_cloth', 0.4, 1, 1, False)
    L.stroke('M22.200 5.200Q27.500 8 25.200 15.600', 'rope', 0.4, 0.8, 1, False)
    L.shape('M24.300 20.600H26.300V29.600L25.300 30.600L24.300 29.600ZM26.200 24.400H28.800V26H27.900V25.600H27.200V26H26.200ZM26.200 27H29.200V28.800H28.200V28.300H27.300V28.800H26.200Z', 'brass', 0.6, line=0.45)
    ring = 'M25.300 14.400C22.800 14.400 21.300 16 21.300 18.200C21.300 20.400 22.800 22 25.300 22C27.800 22 29.300 20.400 29.300 18.200C29.300 16 27.800 14.400 25.300 14.400ZM25.300 16.500C26.500 16.500 27.200 17.200 27.200 18.200C27.200 19.200 26.500 19.900 25.300 19.900C24.100 19.900 23.400 19.200 23.400 18.200C23.400 17.200 24.100 16.500 25.300 16.500Z'
    L.shape(ring, 'brass', 0.66, form='dome', line=0.45)
    L.stroke('M26.600 15.400Q28.200 16.200 28.400 18', 'brass', 1, 0.7, 0.9)


def wet(L, k, deep=5.6):
    """what every fish has in common: a darker back, a belly that glows, wet light along the side, a gill"""
    y = 17 - deep
    L.shade(f'M4 {y - 3}H27L24 {y + deep * 0.7}Q15 {y + 1.8} 5 {y + deep * 0.75}Z', deep * 0.28, 0.4, '#38305e', clip=k)
    L.glow(f'M7 {17 + deep * 0.62}Q15 {17 + deep * 1.2} 23 {17 + deep * 0.3}Q15 {17 + deep * 0.8} 7 {17 + deep * 0.62}Z', 0.9, 0.5, '#ffe9d8', k)
    L.glow(f'M9 {17 - deep * 0.42}Q15 {17 - deep * 0.74} 21.500 {17 - deep * 0.26}Q15 {17 - deep * 0.48} 9 {17 - deep * 0.42}Z', 0.7, 0.95, '#ffffff', k)
    L.stroke(f'M10.600 {17 - deep * 0.5}Q12.400 17 10.400 {17 + deep * 0.56}', 'ink', 0.3, 0.55, 0.5)


def rays(L, *Q):
    """the thin bones in a fin or a tail"""
    for d in Q:
        L.stroke(d, 'cloud', 1, 0.4, 0.5)


# ---------- fish: one row each. how they are built, their colours (back, belly, fins), and what only they have ----------
def slim(L, a, b, c, deep=5.6, long=1.0):
    t = 17 - deep
    d = f'M2 {17.4 - deep * 0.06}L4.600 {17 - deep * 0.42}L8.400 {17 - deep * 0.84}L12 {t - 0.3}L16.600 {t}L21 {17 - deep * 0.66}L24.200 {17 - deep * 0.24}L26.400 {17 - deep * 0.62}L30.200 {17 - deep * 1.2}L29 {17 - deep * 0.5}L27.600 17.100L29.200 {17 + deep * 0.5}L30.200 {17 + deep * 1.12}L26.200 {17 + deep * 0.6}L24 {17 + deep * 0.3}L20 {17 + deep * 0.8}L14.600 {17 + deep * 1.04}L9.600 {17 + deep * 0.92}L5.400 {17 + deep * 0.6}L3.200 {17.600 + deep * 0.22}L4 {17.600 + deep * 0.08}Z'
    d = hewn(d, 0.03, 0.3)
    L.shape(hewn(f'M11 {17.500 - deep}L13.400 {13.600 - deep}L16 {11.800 - deep}L16.800 {13.200 - deep}L19.400 {12.600 - deep * 0.9}L19.600 {14.200 - deep * 0.8}L22 {14.400 - deep * 0.7}L20 {17.500 - deep * 0.8}Z', 0.03, 0.22), c, 0.56, line=0.55)
    L.shape(hewn(f'M12.600 {16 + deep}L14 {19.600 + deep * 0.8}L16 {19 + deep * 0.8}L18.800 {20.400 + deep * 0.6}L17.600 {16 + deep * 0.8}Z', 0.03, 0.22), c, 0.5, line=0.55)
    L.shape(d, a, 0.58, form='dome', line=0.7, texture=0.04)
    k = L.mask(d)
    L.shape(f'M2 18Q12 {18.500 + deep * 0.3} 24 17.600V30H2Z', b, 0.82, line=0, clip=k)
    rays(L, f'M25 16.200L28.600 {17.600 - deep}M25.400 17L28.200 17M25 17.800L28.600 {16.600 + deep}', f'M14.600 {17 - deep}L17.600 {13 - deep * 0.9}M16.600 {17.200 - deep}L19.200 {13.600 - deep * 0.8}')
    wet(L, k, deep)
    L.stroke(f'M3.600 {17.600 + deep * 0.14}L6 {17.800 + deep * 0.2}', 'ink', 0.3, 0.5, 0.6)  # the mouth
    L.shape(hewn(f'M12.400 {17.600 + deep * 0.1}L17 {18.200 + deep * 0.1}L16 {19.400 + deep * 0.16}L17 {20.400 + deep * 0.24}L13.400 {20 + deep * 0.14}Z', 0.03, 0.22), c, 0.62, line=0.4)  # the small fin at its side
    return k


def eye(L, x, y, r=1.7):
    r *= 0.86
    L.shape(oval(x, y, r, r), 'yellow', 0.86, line=0.4, texture=0, mottle=0)
    L.shape(oval(x - 0.1, y + 0.05, r * 0.66, r * 0.7), 'ink', 0.1, line=0)
    L.glow(oval(x + 0.35 * r * LIT_SIDE, y - 0.36 * r, 0.42, 0.42), 0.15, 1, '#ffffff')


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
    """long and thin as a hair ribbon, and it swims like one"""
    d = 'M2.400 12.400Q5 8.600 10 9.600C15 10.800 15.400 16.400 19.400 17.200C22.600 17.800 24 14.800 27 15.400Q28.400 16 30.400 13.600Q30 17.400 28.600 18.800Q30.200 21.600 29.400 24.400Q27.200 21 25 20.600C22.400 21.400 20.400 22.600 16.800 21.200C12.200 19.400 12 15.400 8.600 14.800Q4.800 14.800 2.400 12.400Z'
    L.shape('M6 9.800C10 4.600 15.600 8 18 12.400C20 15.600 22.600 14 25.400 12.600Q25 16.600 21.600 18Q17 17.600 14.400 13.400Q11 10 6 9.800Z', 'blossom', 0.74, line=0.4)
    rays(L, 'M9.600 9.600L10.400 7.400M12.400 10.600L13.600 8M14.800 12.800L16.400 10.400M17 15.600L18.600 13.600M20 17L21.200 15')
    L.shape(d, 'radish', 0.62, form='dome', line=0.6, texture=0.03)
    k = L.mask(d)
    L.shape('M2 13Q8 13 11 16.400Q14 20.400 19 20.600Q23 20.400 26 19L25 24H12L6 17Z', 'cloud', 0.88, line=0, clip=k)
    L.glow('M6 10.900Q11.600 10.600 14 14.400Q17 18.600 21 18.200Q16.400 17.600 13.800 13.400Q11 10.400 6 10.900Z', 0.6, 0.9, '#ffffff', k)
    L.stroke('M8.400 10.600Q9.600 12.600 8 14.400', 'radish', 0.1, 0.5, 0.6)
    eye(L, 5.6, 11.8, 1.35)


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
    """lanterns along its side; the body grows thinner to the tail, and a fin runs all the way"""
    d = 'M3.400 22.600Q3.600 18.800 8 18.200C13.400 17.600 11.600 11.600 14 7.800C16.600 3.600 23.600 3.200 26.600 7.400C30 12.400 28.800 21.400 20.800 28.800C24.200 21.800 25 15.200 22.800 11.400C21.200 9 18.600 10 18.200 13.200C17.600 19.600 15 24.600 8.400 25.400Q3.800 25.800 3.400 22.600Z'
    fin = 'M12.400 13.400C11.600 6.400 16.600 1.600 22.600 2.600C30.400 4.200 32 14 27.400 21.600Q24.800 26 20.800 28.800L25 20L25.600 9L20 6L14.600 9Z'
    L.shape(fin, 'teal', 0.62, line=0.4)
    rays(L, 'M13.600 9L12.700 8M16.400 5.600L15.800 4M20.400 4.300L20.500 2.900M24.600 5.500L25.400 4M27.400 9L29 8.200M28.300 13.400L30 13.300M27.400 18L29 18.400')
    L.shape(d, 'blue', 0.42, form='dome', line=0.6, texture=0.03)
    k = L.mask(d)
    L.glow('M7 25Q15 24.600 17 13.600Q17.600 8.800 20.800 8.800Q17 10 16.600 14Q15 22.600 7 25Z', 1, 0.5, '#bfe8e4', k)
    L.shade('M3 18Q11 17 11.600 11L9 10L2 16Z', 1.2, 0.4, '#38305e', clip=k)
    L.glow('M13.800 10.600Q15.400 6 20 5.400Q15.800 7 14.600 12Z', 0.6, 0.9, '#ffffff', k)
    for x, y, r in ((11.4, 21.6, 1), (14.6, 17.4, 1), (15.6, 12, 1), (18.4, 7.8, 1), (23.4, 7.6, 1), (26, 12.2, 0.95), (25.8, 17.4, 0.8), (23.8, 22.4, 0.65)):
        L.glow(oval(x, y, 2.4 * r, 2.4 * r), 1, 0.65, '#ffe48a')
        L.shape(oval(x, y, 0.9 * r, 0.9 * r), 'yellow', 0.95, line=0)
    L.stroke('M4.400 23.400Q5.800 24 7.200 23.400', 'ink', 0.2, 0.5, 0.7)
    eye(L, 6.8, 20.9, 1.4)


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
    L.shade('M2 14Q8 7 13 7.400V10.600Q7 11 3 16.400Z', 1.2, 0.36, '#6a2f4a', clip=k)
    L.glow('M4.600 15Q7 11.800 10.600 11.200Q7.400 12.800 4.600 15Z', 0.6, 0.9, '#ffffff', k)
    scales(L, k, 'orange', 0.46, 13)
    for i in range(5):
        L.stroke(f'M{13 + i * 1.8} {9.600 + i * 0.3}L{13.600 + i * 2} {6.4 + i * 0.7}', 'red_cloth', 0.5, 1.1, 1)
    eye(L, 7.4, 14.8, 1.9)


@item('ray')
def _(L):
    """seen from above and a little from the side: two wide wings, one of them just rising, and a long thin tail"""
    L.stroke('M20 21Q23 27.600 29.600 29.400', 'ink', 0.3, 1.9, 1)
    L.stroke('M20 21Q23 27.600 29.600 29.400', 'wisteria', 0.5, 1.1, 1)
    d = 'M9.200 6.800Q11.400 5 13.400 6.400Q21 3.400 30.200 7.800C27.400 10.400 27.800 15.200 23.600 18.600Q22.800 21.600 20.600 22.600Q18 22.200 16.600 22.800C11.400 23.400 9.600 27.800 6.400 29.600Q3.400 20.400 7.400 12.800Q7 8.800 9.200 6.800Z'
    L.shape(d, 'wisteria', 0.52, form='dome', line=0.6, texture=0.03)
    k = L.mask(d)
    L.shade('M7 13Q3 21 6 30L11 24Q8.600 19 10.400 13.600Z', 1.6, 0.4, '#38305e', clip=k)
    L.shade('M30 7Q26 11 25.600 16L23 19Q22.600 12 26 7.600Z', 1.4, 0.28, '#38305e', clip=k)
    L.glow('M11.600 9.200Q16.600 11 20 19.600Q14.800 14.600 11.600 9.200Z', 1.6, 0.6, '#f3e4ff', k)
    L.glow('M15 7Q22 5.400 28 8Q21.600 7.400 16 8.600Z', 0.6, 0.85, '#ffffff', k)
    for x, y, r in ((18.6, 10.6, 1.2), (22.4, 10, 0.9), (21.4, 13.8, 1), (12, 16.4, 1.2), (10.2, 20.4, 0.9), (14.4, 19.6, 1), (25.4, 9.2, 0.7)):
        L.shape(oval(x, y, r, r * 0.86), 'blossom', 0.9, line=0, clip=k)
    L.stroke('M12 12.600Q13.400 12.400 14.400 11', 'ink', 0.4, 0.4, 0.4)
    eye(L, 9.6, 9.2, 1.15), eye(L, 13, 7.9, 1.15)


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
    L.shape(hewn('M1.800 21.400L5.400 26L10.800 28.800H21.200L26.800 26L30.200 21.400Z', 0.1, 0.26), 'blue', 0.42, form='roll', line=0.5)
    L.shape(oval(16, 21.6, 14, 5.2), 'glaze', 0.74, line=0.5, form='dome')
    L.shape(oval(16, 21.6, 11, 3.7), 'cloud', 0.9, line=0.25)
    L.shade(oval(15.4, 22.8, 10.6, 2.6), 1, 0.4)
    leaf(L, 23, 21, 9, -40, 'leaf_green', 0.55), leaf(L, 25, 22, 7, -5, 'leaf_green', 0.48)
    d = 'M4 18.500Q8 12.500 15 13Q20 13.500 22 16L27 12.500Q26 17 27.500 21.500L22 19.500Q18 23 11 22.500Q6 22 4 18.500Z'
    L.shape(d, 'orange', 0.42, form='dome', line=0.7)
    k = L.mask(d)
    for x in (9, 12.500, 16, 19.500):
        L.stroke(f'M{x + 1.6} 13.500L{x - 0.8} 22', 'walnut', 0.24, 1.1, 0.8)
    L.glow('M7 15.800Q12 13.600 18.600 15.200Q12 14.900 7 15.800Z', 0.5, 0.95, '#fff4d0', k)
    L.glow('M7 20.600Q12 22.800 18 21Q12 21.800 7 20.600Z', 0.8, 0.6, '#ffd890', k)
    L.shape(oval(7, 17.4, 0.9, 0.9), 'cream', 0.9, line=0.3)
    L.shape(oval(20.500, 23.600, 3, 1.9), 'yellow', 0.74, line=0.5)
    for x in (13, 19):
        L.stroke(f'M{x} 10Q{x - 2} 7.500 {x} 5.500T{x + 0.6} 1.800', 'cloud', 1, 1.2, 0.6)


@item('pie')
def _(L):
    """a crust with a fish cut into it"""
    L.shape(hewn('M3 18L29 18L26.400 26.800L20 28.600H12L5.600 26.800Z', 0.1, 0.2), 'teal', 0.56, line=0.7, form='column')
    for x, q in ((8, 0.8), (12, 0.4), (16, 0), (20, -0.4), (24, -0.8)):
        L.stroke(f'M{x} 20.500L{x + q} 27.600', 'teal', 0.12, 0.6, 0.7)
    L.shape(hewn('M2 18L4.400 13L9 10L13.400 9.600L16.400 8L21 9.400L26.400 11.600L30 17.600L23 20.800H9Z', 0.1, 0.3), 'oak_light', 0.66, form='dome', line=0.7)
    for i in range(9):
        a, b = 4 + i * 3, 18.200 + 1.4 * math.sin(i * 0.39)
        L.shape(hewn(f'M{a - 2} {b - 0.8}L{a - 0.2} {b - 1.8}L{a + 2} {b - 0.9}L{a + 1.4} {b + 1.3}L{a - 1.3} {b + 1.5}Z', 0.05, 0.3), 'oak_light', 0.78 - 0.1 * (i % 2), form='dome', line=0.45)
    L.shape('M9 13.500Q13 10.500 18 12.600L22.500 10.800L21.800 16L18 14.400Q13 16.600 9 13.500Z', 'cream', 0.9, line=0.55)
    L.shape(oval(11.4, 13.200, 0.6, 0.6), 'walnut', 0.2, line=0)
    for x in (12, 18):
        L.stroke(f'M{x} 9.400Q{x - 2} 5 {x} 3.400T{x + 0.4} 0.800', 'cloud', 1, 1.1, 0.6)


@item('rod')
def _(L):
    """Wren's old rod: cork, a brass reel, a red float"""
    L.stroke('M4 29L25 5Q27 3 28 3.500', 'walnut', 0.2, 3.4, 1, False)
    L.stroke('M4 29L25 5Q27 3 28 3.500', 'oak', 0.6, 2, 1, False)
    cork = 'M2.200 28.200L8.600 20.800Q10.400 20.200 11.400 22.200L5.400 30.400Q3 31 2.200 28.200Z'
    L.shape(cork, 'oak_light', 0.66, form='roll', line=0.5)
    L.stroke('M4.600 25.800L7.400 28M6.800 23.200L9.400 25.200', 'oak', 0.3, 0.5, 0.7)
    for x, y in ((14.800, 16.700), (18.800, 12.100), (22.800, 7.500)):  # rings that lead the line
        L.stroke(f'M{x - 1} {y - 0.900}L{x + 1} {y + 0.900}', 'brass', 0.8, 1.1, 1, False)
    L.shape(oval(12.500, 23, 3.4, 3.4), 'brass', 0.6, form='dome', line=0.7)
    L.shape(oval(12.500, 23, 1.2, 1.2), 'walnut', 0.3, line=0.3)
    L.stroke('M28 3.500Q28.500 12 26 17', 'cloud', 0.95, 0.7, 0.95, False)
    L.shape(oval(25.800, 19.500, 2.7, 3.1), 'red_cloth', 0.6, form='dome', line=0.6)
    L.shape('M23.200 19.500H28.400Q28.200 22.600 25.800 22.700Q23.400 22.600 23.200 19.500Z', 'cloud', 0.92, line=0.45)

