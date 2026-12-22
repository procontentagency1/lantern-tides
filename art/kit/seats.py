"""SEATS AND LAMPS. The height of a seat is in THINGS (js/decor.js): 27.6 units for chair and stool, 25 armchair, 22 bench and deck chair."""

from things import *


@thing('chair', 39, 64, (19.5, 63.5, 17, 2), seed=4)
def _(L):
    for x in (6, 28):
        plank(L, x, 36, 4.4, 24, 'walnut', 0.34, veins=False)  # far legs
    plank(L, 8, 50, 23, 2.6, 'walnut', 0.4, veins=False)
    for x in (3.5, 30.5):
        plank(L, x, 1, 5, 63, 'oak', 0.52)
        L.shape(oval(x + 2.5, 2.2, 3, 2.2), 'oak', 0.66, form='dome')
    for y, h in ((7, 6), (16, 5), (24.500, 5)):
        L.shape(f'M7 {y + 1}Q19.500 {y - 1.4} 32 {y + 1}V{y + h}Q19.500 {y + h - 2.4} 7 {y + h}Z', 'oak', 0.58, grain=0)
    plank(L, 6, 55, 27, 3, 'oak', 0.5, veins=False)
    L.shape('M2 40H37V43.500H2Z', 'oak', 0.5, grain=0)
    L.shape(
        'M2.500 40Q1 35.800 6 35.800H33Q38 35.800 36.500 40Q19.500 42.500 2.500 40Z',
        'red_cloth',
        0.62,
        grain=0,
        folds=[('M5 39.500Q19 41 34 39.500', 1.4, -0.2)],
    )
    L.shade('M4 43H35V46H4Z', 1.2, 0.5)


@thing('stool', 34, 30, (17, 29.5, 14, 2), seed=3)
def _(L):
    L.shape('M12 6H15L13.500 26H11Z', 'walnut', 0.32)
    L.shape('M19 6H22L23 26H20.500Z', 'walnut', 0.32)
    L.shape('M6 6H11L7 30H2.500Z', 'oak', 0.5, grain=100)
    L.shape('M23 6H28L31.500 30H27Z', 'oak', 0.56, grain=80)
    plank(L, 5.6, 17.6, 23, 3, 'oak', 0.5, veins=False)
    L.shade('M4 6H30V9.500H4Z', 1.4, 0.55)
    L.shape('M1 3.500Q1 0.800 17 0.800T33 3.500V5.500Q33 8 17 8T1 5.500Z', 'oak', 0.5, grain=0, reach=16)
    L.shape(oval(17, 3.500, 15.8, 2.6), 'oak_light', 0.72, grain=0, reach=16, line=0.3)


@thing('armchair', 71, 69, (35, 68.3, 31, 2.6), seed=6)
def _(L):
    [L.shape(f'M{x} 62H{x + 7}L{x + 5.500} 69H{x + 1.500}Z', 'walnut', 0.42, form='column') for x in (7, 57)]
    F = [('M35.500 8V42', 5, 0.06), ('M22 14Q19 28 21 42', 2.4, -0.24), ('M49 14Q52 28 50 42', 2.4, -0.2)]
    L.shape('M12 46V20Q12 2 35.500 1.500T59 20V46Z', 'teal', 0.5, folds=F, grain=88, reach=8)
    L.shape('M17 45V21Q18 7.500 35.500 7T54 21V45Z', 'teal', 0.6, line=0.3, grain=88, reach=8, folds=F)
    for x, y in ((26, 18), (35.500, 16.500), (45, 18), (30.500, 28), (40.500, 28)):
        for a in (35, 145, 215, 325):
            q = math.radians(a)
            L.stroke(f'M{x} {y}L{x + math.cos(q) * 4.5:.2f} {y + math.sin(q) * 4:.2f}', 'teal', 0.12, 0.5, 0.5)
        L.shape(oval(x, y, 1.1, 1.1), 'brass', 0.6, line=0.25)
    L.shade('M14 38H57V45H14Z', 2, 0.45)
    L.shape('M12 52H59V65H12Z', 'teal', 0.38, grain=88)
    L.shape(
        'M13 46Q13 43 18 43H53Q58 43 58 46V51.500Q58 54.500 53 54.500H18Q13 54.500 13 51.500Z',
        'teal',
        0.66,
        grain=0,
        folds=[('M16 52Q35 54 55 52', 2, -0.26)],
    )
    L.shade('M14 54H57V57H14Z', 1.4, 0.5)
    for x, s in ((1.500, 1), (56.500, -1)):  # arms
        d = f'M{x} 65V37Q{x} 28.500 {x + 6.5} 28.500T{x + 13} 37V65Z'
        L.shape(d, 'teal', 0.55 if s < 0 else 0.48, form='column', grain=88)
        L.stroke(f'M{x + 2.5} 63V37.500Q{x + 2.5} 31.500 {x + 6.5} 31.500T{x + 10.500} 37.500V63', 'teal', 0.12, 0.45, 0.6, False)
    L.shape(
        'M40 27Q48 28.500 55 26Q54 34 56.500 43Q48 42 40 44.500Q42 36 40 27Z',
        'yellow',
        0.6,
        form='dome',
        turn=(9, 48, 36),
        folds=[('M42 29Q46 32 47 35M54 41Q51 38 50 37', 1, -0.16)],
    )  # cushion


@thing('bench', 97, 48, (48, 47.4, 43, 2.4), seed=8)
def _(L):
    for x in (9, 82):
        plank(L, x, 1, 6, 47, 'walnut', 0.42)
        L.shape(f'M{x - 1} 30H{x + 7}V34H{x - 1}Z', 'walnut', 0.5)
    for y, h in ((2, 7.6), (12, 7.6)):
        plank(L, 2.500, y, 92, h, 'oak', 0.56)
        [L.shape(oval(x, y + h / 2, 0.9, 0.9), 'iron', 0.6, line=0.2) for x in (12, 85)]
    plank(L, 12, 37, 73, 3.4, 'walnut', 0.42, veins=False)
    L.shape('M4 23.500H93L96 28H1Z', 'oak_light', 0.74, grain=0, reach=20, line=0.35)
    L.stroke('M2.500 25.800H94.500', 'oak', 0.12, 0.4, 0.7, False)
    plank(L, 0.600, 27.600, 95.800, 4.6, 'oak', 0.54)
    L.shade(rect(8, 32, 81, 3), 1.2, 0.5)


@thing('deckchair', 60, 55, (30, 54.4, 25, 2.2), seed=4)
def _(L):
    bent(L, 'M49 25L13 52', 'walnut', 3, 0.42)
    k = L.shape
    k(
        'M4 5Q14 24 23 31Q33 37 55 27L57 30.500Q36 42 22 35.500Q10 28 1 7Z',
        'linen',
        0.62,
        grain=40,
        line=0.45,
        folds=[('M6 10Q18 30 30 35Q42 36 55 30', 1.4, -0.14)],
    )
    for a, b, c in (
        ((8, 12.500), (12, 18.500), (4.5, 14)),
        ((17, 25.500), (23, 31), (13.5, 28.800)),
        ((31, 33.700), (39, 32.700), (31, 37.700)),
        ((47, 30), (52, 28), (49, 34.200)),
    ):
        d = (c[0] + b[0] - a[0], c[1] + b[1] - a[1])
        L.shape('M' + 'L'.join(f'{x:.2f} {y:.2f}' for x, y in (a, b, d, c)) + 'Z', 'teal', 0.55, line=0.2)
    bent(L, 'M5 3L44 52.500', 'oak', 3.2, 0.55)
    bent(L, 'M2 6L8 1.800', 'oak', 2.4, 0.6)
    bent(L, 'M54 25L57.500 31.500', 'oak', 2.4, 0.6)
    L.shape(oval(28.6, 32.600, 1.3, 1.3), 'brass', 0.6, line=0.3)


def shade_folds(L, x, top, bottom, a, b, n=5):
    """seams of a cloth lampshade: a and b are half its width above and below"""
    for i in range(n):
        q = (i / (n - 1) - 0.5) * 1.7
        L.stroke(f'M{x + q * a:.2f} {top + 0.8}L{x + q * b:.2f} {bottom}', 'lampshade', 0.15, 0.3, 0.45)


@lamp('tablelamp', 28, 32, seed=3)
def _(L, on):
    L.shape(
        'M11 32Q7.500 27 11.500 23.500Q13 21.500 12.800 18.500H15.200Q15 21.500 16.500 23.500Q20.500 27 17 32Z',
        'glaze',
        0.56,
        form='column',
        grain=90,
    )
    L.stroke('M10 27.500Q14 29.200 18 27.500', 'blue', 0.2, 0.6, 0.7)
    L.shape(
        'M9.500 1H18.500L26 18.500Q14 22 2 18.500Z',
        'lampshade',
        0.7 if on else 0.5,
        form='column',
        grain=90,
        reach=10,
        folds=[('M14 4V19', 6, 0.2), ('M3 18.400Q14 21 25 18.400', 1.2, -0.24)],
    )
    shade_folds(L, 14, 1, 19, 4.5, 11.5)


@lamp('floorlamp', 37, 113, (18.5, 112.4, 13, 2), seed=4)
def _(L, on):
    L.shape('M7 111Q8 107 18.500 106.500T30 111Q18.500 114.500 7 111Z', 'walnut', 0.5, form='dome')
    L.shape('M16.600 28H20.400L21 60L19.900 64V108H17.100V64L16 60Z', 'oak', 0.54, form='column', grain=90)
    [L.shape(oval(18.5, y, 3, 1.7), 'brass', 0.58, form='dome', line=0.4) for y in (36, 64, 104.500)]
    L.stroke('M27 30V40', 'rope', 0.4, 0.5, 1, False)
    L.shape(oval(27, 41.4, 1.4, 1.8), 'brass', 0.62, form='dome', line=0.35)
    L.shape(
        'M11 2H26L36 30Q18.500 34.500 1 30Z',
        'lampshade',
        0.7 if on else 0.5,
        form='column',
        grain=90,
        reach=14,
        folds=[('M18.500 6V30', 8, 0.2), ('M2 30Q18.500 34 35 30', 1.6, -0.26)],
    )
    shade_folds(L, 18.5, 2, 31, 7.5, 16.500, 7)
    L.shape('M1.500 28.800Q18.500 33 35.500 28.800L36 30.500Q18.500 35 1 30.500Z', 'red_cloth', 0.6, line=0.3)


@lamp('hanglamp', 23, 39, seed=3)
def _(L, on):
    L.stroke('M11.500 0V20', 'iron', 0.1, 0.9, 1, False)
    if on:
        L.glow(oval(11.5, 32, 8, 5), 3, 0.1)
    L.shape(oval(11.5, 33, 3.7, 4), 'lampshade', 0.97 if on else 0.4, line=0.3, texture=0.01, mottle=0.01)
    L.shape('M9.500 17H13.500V22H9.500Z', 'brass', 0.5)
    L.shape('M1 30.500Q2 22 11.500 21Q21 22 22 30.500Q11.500 34 1 30.500Z', 'panelling', 0.5, form='dome')
    L.stroke('M2 29.800Q11.500 32.600 21 29.800', 'cream', 0.8, 0.6, 0.8)


@lamp('lantern', 30, 106, (15, 105.4, 10, 2), seed=5)
def _(L, on):
    L.shape('M5 106L8.500 99H21.500L25 106Z', 'walnut', 0.44)
    plank(L, 11, 27, 8, 74, 'walnut', 0.5)
    [L.shape(rect(10, y, 10, 2.6), 'iron', 0.5, line=0.35) for y in (34, 94)]
    L.shape('M9 26H21L19 30H11Z', 'iron', 0.45)
    L.shape(rect(5.500, 8, 19, 17), 'lampshade', 0.86 if on else 0.42, line=0.4, texture=0.02)
    if on:
        L.shape('M15 23Q10.500 19.500 15.300 11.500Q19.500 19.500 15 23Z', 'fire', 0.8, line=0.15, steps=0.8)
    else:
        L.shape(rect(13, 16, 4, 9), 'linen', 0.6, line=0.3)
        L.stroke('M20 10V22', 'cloud', 1, 1, 0.6)
    (
        [L.shape(rect(x, 7.500, 1.8, 18), 'iron', 0.45, line=0.3) for x in (4.600, 14.1, 23.600)]
        if not on
        else [L.shape(rect(x, 7.500, 1.8, 18), 'iron', 0.45, line=0.3) for x in (4.600, 23.600)]
    )
    L.shape(rect(3, 24, 24, 3), 'iron', 0.5, line=0.4)
    L.shape('M2 8.500Q8 6 10 2H20Q22 6 28 8.500Z', 'iron', 0.5, form='dome')
    L.stroke('M12 2.500Q12 0.600 15 0.600T18 2.500', 'iron', 0.5, 1, 1, False)
