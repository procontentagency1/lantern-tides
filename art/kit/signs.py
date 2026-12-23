"""SIGNS: what the interface is made of, painted with the same brush as the furniture.
ORDER is the order on the sheet img/signs.webp and must match SIGNS in js/interface.js. Things are painted objects (a bag, a book);
actions (undo, turn, close) are one bold glyph each. The panels below are cut in nine by the style sheet (border-image)."""

from things import *

ORDER = 'bag menu book map house chair full help anchor step crate undo turn check cross more cup hull reset sand sound soft mute gear boat sailing swell camera whistle'.split()


def sign(n):
    return thing('u_' + n, 32, 32, None, False, 4, 1.15)


def glyph(L, *D, material='walnut', v=0.34, width=4.2):
    """a mark cut from dark wood: a thick line with round ends and a thin light on its upper edge"""
    for d in D:
        for m, w, q in ((material, width, v), (material, width * 0.62, v + 0.12)):
            L.stroke(d, m, q, w, 1, False)
        L.stroke(shift(d, 0.5, -0.7), material, v + 0.42, 0.7, 0.55)


@sign('bag')
def _(L):
    bent(L, 'M9 14Q8 2.500 16 2.500T23 14', 'walnut', 2.6, 0.45)
    L.shape(
        'M6 12Q16 9.500 26 12Q29.500 20 28.500 26Q28 30 24 30H8Q4 30 3.500 26Q2.500 20 6 12Z',
        'copper',
        0.52,
        form='dome',
        grain=8,
    )
    L.shade('M5 14H27V22Q16 26 5 21Z', 1.4, 0.45)
    L.shape(
        'M5.500 10.500Q16 8 26.500 10.500Q28.500 15 26.500 19.500Q16 24.500 5.500 19.500Q3.500 15 5.500 10.500Z',
        'copper',
        0.66,
        form='roll',
        grain=4,
    )
    L.stroke('M6.600 18.300Q16 22.600 25.400 18.300', 'cream', 0.7, 0.5, 0.7, False)
    L.shape('M13.600 16.500H18.400V25.500Q16 27 13.600 25.500Z', 'walnut', 0.5, line=0.45)
    L.shape('M12.600 19.500H19.400V24H12.600Z', 'brass', 0.66, line=0.45)
    L.shape('M14.600 21H17.400V22.600H14.600Z', 'walnut', 0.3, line=0.2)


@sign('menu')
def _(L):
    for y, m, a in ((3.5, 'oak_light', 0.3), (12.5, 'oak', -0.3), (21.5, 'oak_light', 0.2)):
        L.shape(
            f'M4 {y + a}L27.500 {y - a}Q29 {y} 28.800 {y + 3}L28 {y + 7}L4.500 {y + 7.2}Q3 {y + 6} 3.400 {y + 3}Z',
            m,
            0.6,
            grain=0,
            reach=16,
        )
        for x in (6.6, 25.4):
            L.shape(oval(x, y + 3.5, 0.9, 0.9), 'brass', 0.7, line=0.25)


@sign('book')
def _(L):
    L.shape('M6 6Q7 3 11 3H27V27H10Q6 27 6 30Z', 'paper', 0.62, grain=0)
    L.shape('M4.500 6Q5 2.500 9 2.500H26V25H9Q5.500 25 4.500 28Z', 'teal', 0.5, grain=80)
    L.shape('M4.500 28Q5 25 9 25H27.500V28.600H9Q6 28.600 4.500 28Z', 'paper', 0.8, line=0.35)
    L.stroke('M7 27H27M6.500 28H27', 'walnut', 0.5, 0.25, 0.6)
    L.shape('M8 2.600H10.200V25H8Z', 'brass', 0.6, line=0.3)
    P = [
        (18 + math.sin(i * 0.6283) * (5.6 if i % 2 == 0 else 2.6), 13.4 - math.cos(i * 0.6283) * (5.6 if i % 2 == 0 else 2.6))
        for i in range(10)
    ]
    L.shape('M' + 'L'.join(f'{x:.2f} {y:.2f}' for x, y in P) + 'Z', 'gold', 0.7, line=0.4)
    L.shape('M21 25H24.500V31.500L22.750 30L21 31.500Z', 'red_cloth', 0.55, line=0.4)


@sign('map')
def _(L):
    L.shape('M2.500 7L11 4L21 7L29.500 4V25L21 28L11 25L2.500 28Z', 'canvas', 0.72, grain=12)
    L.shape('M11 4L21 7V28L11 25Z', 'canvas', 0.56, grain=12, line=0.35)
    k = L.mask('M2.500 7L11 4L21 7L29.500 4V25L21 28L11 25L2.500 28Z')
    L.shape('M3 9Q8 7 9 11T4 16H2Z', 'leaf_green', 0.62, line=0.3, clip=k)
    L.shape('M21 9Q27 6 31 9V17Q25 19 23 15T21 9Z', 'leaf_green', 0.62, line=0.3, clip=k)
    for x, y in ((7, 21), (10, 19), (13, 18), (16, 18.6), (19, 18)):
        L.shape(oval(x, y, 0.95, 0.95), 'teal', 0.4, line=0)
    L.stroke('M21.500 20.500L26 25', 'red_cloth', 0.4, 2, 1, False)
    L.stroke('M26 20.500L21.500 25', 'red_cloth', 0.4, 2, 1, False)


@sign('house')
def _(L):
    plank(L, 21.5, 3.5, 3.6, 9, 'terracotta', 0.5, veins=False)
    L.shape('M5 14H27V28.500H5Z', 'plaster', 0.62, grain=90)
    L.shade('M5 14H27V17H5Z', 1.2, 0.5)
    L.shape('M16 2.500L30 14.500Q29 17 26.500 16L16 7.500L5.500 16Q3 17 2 14.500Z', 'red_cloth', 0.56, grain=20)
    L.shape('M12.600 28.500V20Q12.600 17 16 17T19.400 20V28.500Z', 'teal', 0.55, grain=90)
    L.shape(oval(18, 23.6, 0.7, 0.7), 'brass', 0.8, line=0.2)
    L.shape('M3.500 28H28.500V30.500H3.500Z', 'oak', 0.6, grain=0)


@sign('chair')
def _(L):
    for x in (6, 23.6):
        plank(L, x, 25.5, 2.6, 5, 'walnut', 0.5, veins=False)
    L.shape('M7 18V9Q7 2.500 16 2.500T25 9V18Z', 'red_cloth', 0.55, form='dome', grain=80)
    for x, y in ((12, 8), (20, 8), (16, 12)):
        L.shape(oval(x, y, 0.8, 0.8), 'red_cloth', 0.24, line=0)
    L.shade('M7 14H25V20H7Z', 1.4, 0.45)
    L.shape('M7 17Q16 14.500 25 17V22H7Z', 'red_cloth', 0.72, form='roll', grain=2)
    L.shape('M6 21.500H26V27H6Z', 'red_cloth', 0.45, grain=0)
    for x in (2.6, 23):
        L.shape(f'M{x} 17Q{x} 12.500 {x + 3.2} 12.500T{x + 6.4} 17V27H{x}Z', 'red_cloth', 0.6, form='column', grain=90)


@sign('full')
def _(L):
    glyph(L, 'M5 12V5H12', 'M20 5H27V12', 'M27 20V27H20', 'M12 27H5V20')


@sign('help')
def _(L):
    glyph(L, 'M9.500 11.500Q9.500 4.500 16.200 4.500T23 10.800Q23 14 19.500 16T16.200 21.200')
    L.shape(oval(16.2, 27.2, 2.5, 2.5), 'walnut', 0.45, form='dome', line=0.3)


@sign('anchor')
def _(L):
    for d, w in (('M16 9V28', 3.4), ('M9 13.500H23', 3), ('M4.500 18.500Q6 28 16 28.400Q26 28 27.500 18.500', 3.4)):
        bent(L, d, 'steel', w, 0.45)
    for q in (-1, 1):
        L.shape(f'M{16 + q * 11.6} 14.500L{16 + q * 15} 21L{16 + q * 8} 20.600Z', 'steel', 0.6, line=0.45)
    L.shape(oval(16, 5.8, 3.8, 3.8), 'steel', 0.6)
    L.shape(oval(16, 5.8, 1.7, 1.7), 'cream', 0.8, line=0.4)


@sign('sailing')
def _(L):
    plank(L, 6.4, 2, 3, 28, 'oak', 0.52, veins=False)
    L.shape('M9.600 3Q22 11 28.500 26Q19 29 9.600 26.500Z', 'linen', 0.74, grain=80, folds=[('M12 8Q19 16 21 26', 3, 0.14)])
    L.shape('M9.600 14Q16 16.500 23.300 15.700L26.200 20.700Q17 22.500 9.600 20Z', 'red_cloth', 0.56, line=0.3)


@sign('swell')
def _(L):
    L.shape('M2 27Q9 25 11.500 16Q14.500 5 23 5Q29.500 6 30 13Q26 9.500 22.500 12Q19 15.500 22.500 20Q25.500 24.500 30 27Q16 30.500 2 27Z', 'teal', 0.5, form='roll', grain=20)
    L.stroke('M12.500 16Q15 6.800 22.600 6.400Q27 6.800 29 10.600', 'cream', 0.9, 2.4, 0.95)
    L.stroke('M8 25.500Q15 21.500 16.500 15', 'cream', 0.8, 1, 0.6)


@sign('camera')
def _(L):
    L.shape('M10.500 8L12.500 4H19.500L21.500 8Z', 'walnut', 0.42)
    L.shape('M4.500 8H27.500Q29.500 8 29.500 10.500V25.500Q29.500 28 27.500 28H4.500Q2.500 28 2.500 25.500V10.500Q2.500 8 4.500 8Z', 'copper', 0.5, form='dome', grain=0)
    L.shape('M2.500 12.500H29.500V15.500H2.500Z', 'cream', 0.72, line=0.3)
    L.shape(oval(16, 18.6, 7, 7), 'brass', 0.62, form='dome')
    L.shape(oval(16, 18.6, 4.8, 4.8), 'ink', 0.3, line=0.4)
    L.stroke('M13.400 17.400Q14.200 15.600 16 15.200', 'cream', 0.95, 1.2, 0.95)
    L.shape(oval(25.4, 10.6, 1.3, 1.3), 'red_cloth', 0.6, line=0.3)


@sign('whistle')
def _(L):
    """the brass horn of the boat, and what comes out of it"""
    L.shape('M3 14.500H8.500Q15 14 20.500 7.500V26.500Q15 20 8.500 19.500H3Z', 'brass', 0.58, form='roll', grain=0)
    L.shape(oval(20.5, 17, 2.6, 9.6), 'brass', 0.4, line=0.6)
    L.shape('M7 19.500H11.500V26H7Z', 'walnut', 0.5, line=0.5)
    for d in ('M25.500 12.500Q27.200 17 25.500 21.500', 'M28.800 9.500Q31.400 17 28.800 24.500'):
        L.stroke(d, 'walnut', 0.4, 2, 1, False)


@sign('step')
def _(L):
    """a pair of boots walking off: leave the helm"""
    for x, y, m in ((13.5, 1.5, 0.44), (3, 5, 0.6)):
        L.shape(f'M{x} {y}H{x + 9}V{y + 13}Q{x + 15} {y + 14} {x + 15} {y + 20}H{x}Z', 'oak', m, grain=80)
        L.shape(f'M{x - 0.4} {y}H{x + 9.4}V{y + 4}H{x - 0.4}Z', 'cream', 0.6, line=0.4)
        L.shape(f'M{x - 0.4} {y + 19.4}H{x + 15.6}V{y + 22.6}H{x - 0.4}Z', 'walnut', 0.36, line=0.4)
        L.stroke(f'M{x + 9.5} {y + 14}Q{x + 7} {y + 15} {x + 6.5} {y + 18}', 'walnut', 0.3, 0.6, 0.7)


@sign('crate')
def _(L):
    L.shape('M3 9L7 4H25L29 9Z', 'soil', 0.3, line=0.4)
    for i in range(3):
        plank(L, 3, 9 + i * 7, 26, 6.6, 'oak', 0.52 + 0.05 * (i % 2))
    for x in (3.4, 25):
        plank(L, x, 8.4, 3.8, 22, 'walnut', 0.55, veins=False)
    L.shape('M16 12L21.500 18.500H18V25H14V18.500H10.500Z', 'cream', 0.8, line=0.35)


@sign('undo')
def _(L):
    glyph(L, 'M7 12H19.500Q26.500 12 26.500 18.800T19.500 25.500H11')
    glyph(L, 'M12.500 5.500L6 12L12.500 18.500')


@sign('turn')
def _(L):
    glyph(L, 'M5 10H26', 'M20.500 4.500L26.500 10L20.500 15.500')
    glyph(L, 'M27 22H6', 'M11.500 16.500L5.500 22L11.500 27.500')


@sign('check')
def _(L):
    glyph(L, 'M5.500 17.500L12.500 24.500L26.500 7.500', material='cream', v=0.5, width=5)


@sign('cross')
def _(L):
    glyph(L, 'M8 8L24 24', 'M24 8L8 24', width=4.6)


@sign('more')
def _(L):
    for x in (6.5, 16, 25.5):
        L.shape(oval(x, 16, 3.2, 3.2), 'walnut', 0.45, form='dome', line=0.35)


@sign('cup')
def _(L):
    for x in (11, 17):
        L.stroke(f'M{x} 10Q{x - 3} 7.500 {x} 5T{x} 1', 'cream', 0.9, 1.7, 0.9)
    bent(L, 'M22 15.500Q29.500 14.500 29 20T20.500 25', 'glaze', 2.4, 0.5)
    L.shape('M3.500 13H23.500Q23.500 28 16.500 28H10.500Q3.500 28 3.500 13Z', 'glaze', 0.55, form='column', grain=90)
    L.shape(oval(13.5, 13, 10, 2.8), 'glaze', 0.8, line=0.45)
    L.shape(oval(13.5, 13.4, 8.2, 1.9), 'orange', 0.5, line=0.25)
    L.shape(oval(13.5, 29, 11, 1.7), 'glaze', 0.7, line=0.4)


@sign('hull')
def _(L):
    L.shape('M2 9H30L26 19Q25 21 22 21H9Q6 21 5 19Z', 'cream', 0.62, grain=0)
    L.shape('M3.800 14.500H28.200L26.200 19.500Q25 21.500 22 21.500H9Q6 21.500 5 19.500Z', 'red_cloth', 0.55, grain=0, line=0.4)
    glyph(L, 'M5 27H27', 'M8.500 23.800L5 27L8.500 30.200', 'M23.500 23.800L27 27L23.500 30.200', width=2.6)


@sign('boat')
def _(L):
    """home: the houseboat, small"""
    L.shape('M2.5 19.5H29.5L26.5 27Q25.5 29 22.5 29H9.5Q6.500 29 5.5 27Z', 'cream', 0.62, grain=0)
    L.shape('M4.2 23.8H27.800L26.500 27Q25.5 29 22.5 29H9.5Q6.500 29 5.5 27Z', 'red_cloth', 0.55, grain=0, line=0.4)
    L.shape('M8 11H24V19.500H8Z', 'plaster', 0.62)
    L.shape('M5.5 12L9.500 5H22.500L26.5 12Z', 'teal', 0.55)
    L.shape('M18 19.500V14.500Q18 12.800 20 12.800T22 14.500V19.500Z', 'oak', 0.5, line=0.4)
    L.shape('M10.500 13.500H15.500V17.200H10.500Z', 'lampshade', 0.7, line=0.4)


@sign('reset')
def _(L):
    glyph(L, 'M25.500 20.500Q22 27 15.500 27Q5.500 26.500 5.500 16.500T15.500 6Q19 6 22 8.500')
    glyph(L, 'M23.600 2.600V9.600H16.600')


@sign('sand')
def _(L):
    """a pail and a spade: the sandbox"""
    L.stroke('M25.500 3L21 19', 'oak', 0.6, 2.6, 0.8)
    L.shape('M22.300 1.800L28.600 3.600L28 6L21.700 4.200Z', 'walnut', 0.5, line=0.4)
    L.stroke('M5 13Q12 1 20.500 13', 'steel', 0.6, 1.5, 0.8)
    L.shape('M4.500 14Q8 8.500 12.500 10.500Q17 8.500 21 14Z', 'cream', 0.72, line=0.4)
    L.shape('M3 13.500H22.500L20 29H5.500Z', 'red_cloth', 0.55, form='column', grain=0)
    L.shape('M2.400 12.500H23V15.800H2.400Z', 'red_cloth', 0.75, grain=0, line=0.4)


def bell(waves, crossed=False):
    """a ship's bell, and how loud it rings"""

    def f(L):
        L.stroke(oval(14, 5.200, 2.6, 2.4), 'brass', 0.4, 1.3, 1, False)
        L.shape(oval(14, 26, 2.6, 2.6), 'brass', 0.34, line=0.4)
        L.shape(
            'M14 6.500Q20.500 7 21 14Q21.300 20 24.500 24.500H3.500Q6.700 20 7 14Q7.500 7 14 6.500Z', 'brass', 0.56, form='column'
        )
        L.stroke('M6 21.600Q14 23.400 22 21.600', 'brass', 0.1, 0.6, 0.8, False)
        for i in range(waves):
            x = 24.5 + i * 3.4
            L.stroke(f'M{x} {11.5 - i * 1.8}Q{x + 2.6} 15 {x} {18.5 + i * 1.8}', 'walnut', 0.34, 1.9, 1, False)
        if crossed:
            L.stroke('M4 28L27 4', 'cream', 0.8, 5, 1, False)
            L.stroke('M4 28L27 4', 'red_cloth', 0.35, 2.8, 1, False)

    return f


sign('sound')(bell(2))
sign('soft')(bell(1))
sign('mute')(bell(0, True))


# ---------- the panels: corners stay, edges and middle stretch ----------
@thing('n_sign', 48, 48, None, False, 7, 1.05)
def _(L):
    """a parchment in a wooden frame with brass corners"""
    L.shape(
        'M5 1.500H43Q46.500 1.500 46.500 5V43Q46.500 46.500 43 46.500H5Q1.500 46.500 1.500 43V5Q1.500 1.500 5 1.500Z',
        'walnut',
        0.5,
        g=0.12,
        grain=0,
        reach=18,
        line=0.7,
    )
    L.shape('M7 4H41Q44 4 44 7V41Q44 44 41 44H7Q4 44 4 41V7Q4 4 7 4Z', 'oak', 0.62, g=0.1, grain=0, reach=18, line=0.3)
    L.shape(
        'M8 5.600H40Q42.400 5.600 42.400 8V40Q42.400 42.400 40 42.400H8Q5.600 42.400 5.600 40V8Q5.600 5.600 8 5.600Z',
        'cream',
        0.8,
        g=0,
        edge=0,
        shade=0.03,
        texture=0.012,
        mottle=0.016,
        line=0.4,
        steps=0,
    )
    for x, y in ((0, 0), (1, 0), (0, 1), (1, 1)):
        a = lambda q: 48 - q if x else q
        b = lambda q: 48 - q if y else q
        L.shape(
            f'M{a(0.8)} {b(5)}Q{a(0.8)} {b(0.8)} {a(5)} {b(0.8)}H{a(11)}Q{a(10.6)} {b(5.6)} {a(7.4)} {b(7.4)}Q{a(5.6)} {b(10.6)} {a(0.8)} {b(11)}Z',
            'brass',
            0.6,
            line=0.5,
        )
        L.shape(oval(a(4.6), b(4.6), 0.9, 0.9), 'walnut', 0.5, line=0.2)


@thing('n_disc', 32, 32, None, False, 7, 1.05)
def _(L):
    """a round button: a parchment in a brass ring"""
    L.shape(oval(16, 16, 15.2, 15.2), 'walnut', 0.4, line=0.6)
    L.shape(oval(16, 15.8, 14.2, 14.2), 'brass', 0.56, line=0.2)
    L.shape(oval(16, 16, 12.4, 12.4), 'cream', 0.78, g=0.1, edge=0, shade=0.06, line=0.5, texture=0.012, mottle=0.016, steps=0)


@thing('n_watch', 40, 40, None, False, 7, 1.05)
def _(L):
    """the case of Grandpa Wren's pocket watch; the game draws the sky and the ring of energy behind its open middle"""
    L.shape(oval(20, 3.4, 3.4, 2.6), 'brass', 0.5, line=0.5)
    L.shape(oval(20, 21, 18, 18), 'walnut', 0.4, line=0.6)
    L.shape(oval(20, 20.8, 17, 17), 'brass', 0.58, form='dome', line=0.25)
    L.a *= 1 - L.mask(oval(20, 21, 14.4, 14.4))


@thing('n_slot', 24, 24, None, False, 7, 1)
def _(L):
    """one place in the bag"""
    L.shape('M4 1H20Q23 1 23 4V20Q23 23 20 23H4Q1 23 1 20V4Q1 1 4 1Z', 'oak', 0.72, g=0.1, line=0.5, grain=0, reach=12)
    L.shape(
        'M5 2.600H19Q21.400 2.600 21.400 5V19Q21.400 21.400 19 21.400H5Q2.600 21.400 2.600 19V5Q2.600 2.600 5 2.600Z',
        'cream',
        0.52,
        g=-0.04,
        edge=0,
        shade=0,
        line=0.35,
        texture=0.012,
        mottle=0.016,
        steps=0,
    )
    L.shade('M3 3H21V6H3Z', 1.6, 0.28)


def button(n, material, v):
    @thing('n_' + n, 32, 24, None, False, 7, 1.08)
    def _(L):
        L.shape('M4 1.500H28Q31 1.500 31 5V19Q31 22.800 28 22.800H4Q1 22.800 1 19V5Q1 1.500 4 1.500Z', 'walnut', 0.34, line=0.5)
        L.shape(
            'M4.600 2.200H27.400Q30 2.200 30 5V17.200Q30 20 27.400 20H4.600Q2 20 2 17.200V5Q2 2.200 4.600 2.200Z',
            material,
            v,
            g=0.14,
            grain=0,
            reach=16,
            line=0.25,
            texture=0.02,
            mottle=0.02,
        )


button('button', 'oak_light', 0.86)
button('go', 'teal', 0.52)
PANELS = 'sign disc watch slot button go chart'.split()


# ---------- the sea chart: islands stand at x of ISLANDS in js/interface.js (per cent of the width) ----------
def house(L, x, y, k=1, roof='red_cloth', wall='plaster'):
    L.shape(f'M{x - 5 * k} {y}V{y - 7 * k}H{x + 5 * k}V{y}Z', wall, 0.62, grain=90, line=0.4)
    L.shape(f'M{x - 6.6 * k} {y - 6.6 * k}L{x} {y - 13 * k}L{x + 6.6 * k} {y - 6.6 * k}Z', roof, 0.56, line=0.4)
    L.shape(f'M{x - 1.4 * k} {y}V{y - 4 * k}H{x + 1.4 * k}V{y}Z', 'walnut', 0.5, line=0.2)


def tree(L, x, y, k=1, m='leaf_green'):
    plank(L, x - 0.9 * k, y - 6 * k, 1.8 * k, 6 * k, 'walnut', 0.5, veins=False, line=0.3)
    L.shape(oval(x, y - 10 * k, 5.6 * k, 6 * k), m, 0.55, form='dome', line=0.4)
    L.shape(oval(x + 1.6 * k, y - 12 * k, 3 * k, 2.6 * k), m, 0.75, line=0)


def land(L, x, y, w, h):
    for q, a in ((9, 0.25), (5, 0.4)):
        L.shape(oval(x, y, w + q, h + q * 0.7), 'gem', 0.75, line=0, a=a, edge=0, shade=0)
    L.shape(oval(x, y, w, h), 'canvas', 0.75, line=0.5)
    L.shape(oval(x, y - 1.6, w - 3, h - 2.2), 'leaf_green', 0.6, line=0.3)


@thing('n_chart', 320, 128, None, False, 7, 1.05)
def _(L):
    """Grandpa Wren's chart of the five islands"""
    r = L.r
    L.shape(rect(0.5, 0.5, 319, 127), 'canvas', 0.76, grain=0, reach=30, line=0.6, steps=0)
    L.shape(
        'M6 8Q80 4 160 6T314 7Q316 60 314 121Q240 124 160 122T6 121Q3 60 6 8Z',
        'sea',
        0.66,
        g=0.1,
        grain=0,
        reach=30,
        texture=0.05,
        line=0.5,
    )
    for i in range(46):
        x, y = float(r.uniform(14, 306)), float(r.uniform(14, 116))
        L.stroke(f'M{x} {y}Q{x + 3} {y - 1.8} {x + 6} {y}T{x + 12} {y}', 'sea', 0.96, 0.6, 0.45)
    P = [(32, 66), (85, 84), (161, 62), (217, 82), (288, 62)]
    for (x0, y0), (x1, y1) in zip(P, P[1:]):
        n = int(math.hypot(x1 - x0, y1 - y0) / 6)
        for i in range(1, n):
            t = i / n
            e = t * t * (3 - 2 * t)
            L.shape(oval(x0 + (x1 - x0) * t, y0 + (y1 - y0) * e + 12, 1.1, 1.1), 'cream', 0.8, line=0.2)
    land(L, 32, 68, 23, 10)  # Fernwick: tea hills under a big tree
    L.shape('M12 66Q18 50 27 56Q36 44 45 58Q51 60 52 66Z', 'leaf_dark', 0.72, line=0.4)
    for i in range(3):
        L.stroke(f'M{17 + i * 4} {62 - i * 2}Q{30 + i * 2} {57 - i * 3} {44 - i} {62 - i * 2}', 'leaf_green', 0.9, 0.7, 0.7)
    tree(L, 24, 67, 1.5)
    house(L, 41, 69, 0.75, 'orange')
    land(L, 85, 86, 12, 6)  # Gullrest: a clump of trees
    tree(L, 81, 86, 0.9)
    tree(L, 89, 87, 1.1, 'lettuce')
    land(L, 161, 65, 28, 11)  # Lantern Harbor: roofs and a lit tower
    tree(L, 139, 65, 1.2)
    house(L, 150, 66, 1)
    house(L, 175, 67, 0.95, 'blue')
    L.glow(oval(163, 43, 9, 9), 5, 0.5)
    L.shape('M159.500 66L160.500 47H165.500L166.500 66Z', 'plaster', 0.66, grain=90, line=0.4)
    L.shape(rect(160.4, 41, 5.2, 6), 'fire', 0.9, line=0.4)
    L.shape('M158.600 41.500L163 35L167.400 41.500Z', 'teal', 0.5, line=0.4)
    house(L, 184, 69, 0.7)
    land(L, 217, 84, 12, 6)  # Shell Islet
    L.shape(
        'M210 84C206 78 209 72 217 72C225 72 228 78 224 84Q217 87 210 84Z',
        'shell',
        0.62,
        form='dome',
        folds=[(f'M217 85Q{217 + q * 0.6} 79 {217 + q} 73', 0.9, -0.22) for q in (-5, -2, 2, 5)],
        line=0.45,
    )
    land(L, 288, 65, 20, 9)  # The Breakwater: a sea wall and a dark beacon
    for i in range(7):
        plank(L, 266 + i * 5.4, 66 + (i % 2) * 0.6, 5.2, 5, 'steel', 0.55, veins=False, line=0.35)
    L.shape('M284 66L285.500 38H293.500L295 66Z', 'linen', 0.6, form='column', grain=90, line=0.45)
    for y in (45, 56):
        L.shape(
            f'M{285.300 - (y - 45) * 0.05} {y}H{293.700 + (y - 45) * 0.05}V{y + 5}H{285 - (y - 45) * 0.05}Z',
            'red_cloth',
            0.55,
            line=0.3,
        )
    L.shape(rect(286, 31, 7, 7), 'ink', 0.6, line=0.4)
    L.shape('M284 31.500L289.500 25L295 31.500Z', 'walnut', 0.5, line=0.4)
    house(L, 275, 66, 0.75, 'plum')
    L.shape(oval(18, 108, 7.4, 7.4), 'canvas', 0.8, line=0.4)  # a compass
    for a, m in ((0, 'red_cloth'), (90, 'walnut'), (180, 'walnut'), (270, 'walnut')):
        L.shape('M16.600 106.600L18 99L19.400 106.600Z', m, 0.5, line=0.2, turn=(a, 18, 108))


@sign('gear')
def _(L):
    D = 'M'
    for i in range(8):
        for r, a in ((9.6, -0.27), (13.6, -0.2), (13.6, 0.2), (9.6, 0.27)):
            t = i * np.pi / 4 + a + 0.2
            D += f'{16 + r * np.cos(t):.2f} {16 + r * np.sin(t):.2f}L'
    L.shape(D[:-1] + 'Z', 'brass', 0.6, form='dome')
    L.shape(oval(16, 16, 6.6, 6.6), 'brass', 0.44, line=0.3)
    L.shape(oval(16, 16, 3.6, 3.6), 'walnut', 0.24, line=0.4)
