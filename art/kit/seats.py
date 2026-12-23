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


# a string of small lamps for between two posts: js/decor.js hangs the three lamps in turn; the whole string is only its picture in the drawer
LAMPIONS = (('red_cloth', 'round'), ('yellow', 'long'), ('teal', 'wide'))


def lampion(L, x, y, color, cut, on, k=1.0):
    """paper over ribs, a wooden cap and foot, a tassel; it hangs from x, y"""
    p = lambda d: at_(d, x - 6.5 * k, y, k)
    L.stroke(p('M6.500 0L6.500 4'), 'walnut', 0.2, 0.8 * k, 1, False)
    d = {
        'round': 'M4 4.600L9 4.600L11.600 7.600L12 11L10.600 14L8.800 15.600L4.200 15.600L2.400 14L1 11L1.400 7.600Z',
        'long': 'M3.800 4.600L9.200 4.600L10.400 7L10 10L10.600 13.400L9.200 16.600L3.800 16.600L2.400 13.400L3 10L2.600 7Z',
        'wide': 'M4.200 4.600L8.800 4.600L12.400 8.800L11 13L8.600 14.800L4.400 14.800L2 13L0.600 8.800Z',
    }[cut]
    d = hewn(p(d), 0.03, 0.26)
    L.shape(d, color, 0.78 if on else 0.42, form='dome', line=0.45, texture=0.02)
    m = L.mask(d)
    if on:
        L.glow(p('M4.600 8Q6.500 5.600 8.600 8.400Q9 12.600 6.500 14Q4 12.600 4.600 8Z'), 1.5 * k, 0.9, '#fff0b4', m)
    for q in ('M4.600 5L3.600 9.600L4.800 15', 'M8.400 5L9.400 9.600L8.200 15', 'M2.800 9.800L6.500 10.600L10.200 9.800' if cut == 'long' else 'M1.600 9.400L6.500 10.400L11.600 9.400'):
        L.stroke(p(q), color, 0.16, 0.4 * k, 0.6)
    foot = 16.600 if cut == 'long' else 15.400 if cut == 'round' else 14.600
    L.shape(p('M4 3.600L9 3.600L9.400 5.200L3.600 5.200Z'), 'walnut', 0.4, line=0.3)
    L.shape(p(f'M4.200 {foot - 0.6}L8.800 {foot - 0.6}L8.400 {foot + 0.9}L4.600 {foot + 0.9}Z'), 'walnut', 0.4, line=0.3)
    L.stroke(p(f'M6.500 {foot + 0.8}L6.500 {foot + 3.4}'), color, 0.3, 1 * k, 1)


def at_(d, x, y, k):
    from items import at

    return at(d, x, y, k)


for i, (color, cut) in enumerate(LAMPIONS):
    lamp(f'lampion{i + 1}', 13, 21, None, False, 7)(lambda L, on, color=color, cut=cut: lampion(L, 6.5, 0.4, color, cut, on))


@lamp('lampstring', 70, 34, None, False, 7)
def _(L, on):
    L.stroke('M2 3Q35 21 68 3', 'walnut', 0.2, 1.2, 1, False)
    for i, (x, y) in enumerate(((13, 7.6), (35, 11.6), (57, 7.6))):
        lampion(L, x, y, *LAMPIONS[i], on)


# ---------- made of the good logs from Gullrest ----------
@thing('longbench', 146, 52, (73, 51.4, 66, 2.6), seed=12)
def _(L):
    """half a trunk, laid flat: the bark is still on it below"""
    for x in (20, 118):
        L.shape(f'M{x - 3} 51L{x} 33H{x + 9}L{x + 13} 51H{x + 7}L{x + 4.500} 42L{x + 2} 51Z', 'walnut', 0.45, grain=88, line=0.6)
    for x in (30, 73, 116):  # the back
        plank(L, x - 2.500, 4, 5, 28, 'walnut', 0.46)
    L.shape('M9 4.500Q40 1 73 2.500T138 4L137 12.500Q104 10.500 73 12T10 13.500Z', 'oak', 0.6, grain=1, reach=26, line=0.6, texture=0.06)
    L.stroke('M16 8Q46 5.500 74 7T130 8', 'oak', 0.2, 0.5, 0.6)
    L.shape('M3 28Q36 25 73 26T143 27.500L144 32H2Z', 'pine', 0.7, grain=1, reach=26, line=0.5)
    L.shape('M2 31.500H144Q143 40 134 40.500Q110 42 73 41T12 40.500Q3 40 2 31.500Z', 'walnut', 0.46, form='roll', grain=2, reach=18, line=0.6, texture=0.08)
    for i in range(26):
        x = 8 + i * 5 + float(L.r.uniform(-1.5, 1.5))
        L.stroke(f'M{x} {34 + i % 3}q3 {float(L.r.uniform(-0.8, 0.8))} {float(L.r.uniform(4, 9))} 0', 'walnut', 0.16 if i % 2 else 0.8, 0.8, 0.6)
    L.shape(oval(37, 28.600, 3, 0.9), 'oak', 0.4, line=0.2)
    L.shade(rect(20, 41, 108, 3), 1.4, 0.45)


@thing('hookshelf', 96, 44, seed=13)
def _(L):
    """a board with hooks below it, and the bark left on its front edge"""
    for x in (14, 78):
        L.shape(f'M{x} 6H{x + 4.500}V27Q{x + 1} 26 {x} 17Z', 'walnut', 0.42, grain=90, line=0.5)
    L.shape('M4 1H92L95.200 6H0.8Z', 'pine', 0.72, grain=0, reach=20, line=0.4)
    L.shape('M0.6 5.500H95.400Q94 10.500 84 10.200T48 10.800T10 10.200Q2 10 0.6 5.500Z', 'walnut', 0.48, form='roll', grain=2, line=0.5, texture=0.08)
    plank(L, 10, 15, 76, 7, 'pine', 0.56)
    for x in (21, 39, 57, 75):
        bent(L, f'M{x} 19V24Q{x} 28 {x + 4} 27.500T{x + 5.500} 23.500', 'brass', 1.7, 0.6)
    L.shape('M35.500 25Q40 23.500 45.500 25L47 41Q44 43 41 41.500T35 42Q34 33 35.500 25Z', 'red_cloth', 0.55, line=0.5, folds=[('M39 26L38.500 41', 1.2, -0.16), ('M43 26L44 41', 1, 0.14)])
    for y in (29, 33, 37):
        L.stroke(f'M35.200 {y}Q41 {y + 1} 46.500 {y}', 'cream', 0.7, 0.8, 0.8)
    L.shape('M71 28Q78 26.500 83 28.500L84 33Q83 38 77.500 38T71 33Z', 'rope', 0.56, form='dome', line=0.5)  # a small net bag
    for x in (74, 77.500, 81):
        L.stroke(f'M{x} 28.500L{x - 0.6} 37', 'oak', 0.3, 0.5, 0.6)


@thing('pegs', 66, 50, seed=21)
def _(L):
    """a rail with four pegs: a jacket, a straw hat, and a scarf. What he wears is changed here"""
    plank(L, 2, 3, 62, 8, 'oak', 0.54)
    for x in (10, 25, 41, 56):
        L.shape(oval(x, 7.4, 2.6, 2.6), 'walnut', 0.5, form='dome', line=0.6)
    L.shape('M8.500 8.500Q12 6.500 15 9L21 13.500L22.500 30L18 30.500L17.500 21L18 43Q11 46 4.500 43.500L6 21L4.500 29.500L0.800 28.500L3 13Z', 'teal', 0.5, line=0.7, folds=[('M9 16L8 41', 1.4, -0.2), ('M14 15L15 42', 1.2, 0.16)])
    L.stroke('M11.500 11Q12.600 26 11.400 43.500', 'ink', 0.3, 0.6, 0.8)
    for y in (18, 25, 32):
        L.shape(oval(13.2, y, 0.9, 0.9), 'cream', 0.7, line=0.3)
    L.shape(oval(33, 21, 14.500, 5.200), 'rope', 0.72, line=0.7)
    L.shape('M24.500 20Q24 8.500 33 8.200T41.500 20Q33 23.500 24.500 20Z', 'rope', 0.78, form='dome', line=0.6)
    L.shape('M24.300 17.500Q33 21 41.700 17.500L41.600 20.200Q33 23.800 24.400 20.200Z', 'red_cloth', 0.5, line=0.4)
    L.shape('M53 7.500Q56 5.500 59 7.500L61.500 36L57.500 38L56.500 14L55 44L50 43Z', 'red_cloth', 0.56, line=0.6, folds=[('M55 12L52.500 41', 1.2, -0.18)])
    for y in (34, 38):
        L.stroke(f'M51 {y}L55 {y + 0.6}', 'cream', 0.75, 1, 0.9)
    for x in (51, 52.700, 54.400):
        L.stroke(f'M{x} 43L{x - 0.4} 47', 'red_cloth', 0.45, 0.9, 1)


@thing('lostshelf', 74, 62, seed=31)
def _(L):
    """a printer's tray on the wall, with the nine things Wren lost: button, pencil, spoon, sock, thimble, float, marble, spectacles, bell"""
    L.shape('M2 3H72V60H2Z', 'walnut', 0.24, line=0.7, texture=0.05)
    for x in (4.5, 27.5, 50.5):
        for y in (5.5, 23.5, 41.5):
            L.shape(f'M{x} {y}H{x + 19}V{y + 15}H{x}Z', 'pine', 0.4, line=0.3, texture=0.05)
            L.stroke(f'M{x + 0.6} {y + 0.9}H{x + 18.400}', 'walnut', 0.16, 1.8, 0.7)
    # the button
    L.shape(oval(14, 14, 5, 5), 'oak', 0.66, form='dome', line=0.6)
    for x, y in ((12.4, 12.4), (15.6, 12.4), (12.4, 15.6), (15.6, 15.6)):
        L.shape(oval(x, y, 0.75, 0.75), 'ink', 0.2, line=0.1)
    # half a pencil
    L.shape('M30.500 15.500L40.500 9.500L42.500 12.800L32.500 18.800L30 18.600Z', 'honey', 0.62, line=0.5)
    L.shape('M40.500 9.500L45 8.800L42.500 12.800Z', 'cream', 0.7, line=0.4)
    L.stroke('M44.200 9.200L45.100 8.700', 'ink', 0.2, 1.2, 1)
    # the tea spoon
    L.shape('M54.500 17.500L63.500 10.800L64.500 12.200L55.800 18.900Q54.300 18.900 54.500 17.500Z', 'steel', 0.62, line=0.45)
    L.shape('M62.500 9.500Q65.500 6.700 67.800 8.400T65.800 13.200Q62.800 13.700 62.500 9.500Z', 'steel', 0.7, form='dome', line=0.5)
    # the grey sock
    L.shape('M10.500 25.500H16.500L16.200 31.500Q21 33 20.500 36Q19 38.200 12.500 37.700Q10 36.500 10.400 32.500Z', 'stone', 0.56, line=0.55, folds=[('M13 27L12.800 34', 1, -0.14)])
    L.stroke('M10.600 27.400H16.400', 'red_cloth', 0.5, 1.2, 0.9)
    # the thimble
    L.shape('M33.500 37.600L34.800 28.500Q37 26 39.200 28.500L40.500 37.600Q37 38.900 33.500 37.600Z', 'brass', 0.6, form='column', grain=90, line=0.55)
    for y in (30, 32, 34):
        for x in (35.6, 37.2, 38.8):
            L.stroke(f'M{x} {y}l0.300 0.200', 'walnut', 0.3, 0.7, 0.7)
    # the float
    L.shape(oval(60, 32.500, 4.200, 4.800), 'cream', 0.72, form='dome', line=0.55)
    L.shape('M55.900 32Q56 27.700 60 27.700T64.100 32Q60 33.800 55.900 32Z', 'red_cloth', 0.56, line=0.4)
    L.stroke('M60 27.500V25.200M60 37.400V38.300', 'walnut', 0.4, 1, 1)
    # the marble
    L.shape(oval(14, 51.500, 4.200, 4.200), 'teal', 0.6, form='dome', line=0.55)
    L.stroke('M11.500 53Q14 49.500 16.800 51.200', 'cream', 0.8, 1.1, 0.9)
    L.stroke('M12.200 49.300l0.900 -0.500', 'cream', 0.95, 1, 1)
    # the spectacles
    bent(L, 'M36.400 48.600L37.400 48.500', 'walnut', 0.6, 0.3)
    for x in (32.4, 41.6):
        bent(L, oval(x, 49.800, 3.600, 3.400), 'walnut', 0.7, 0.4)
    bent(L, 'M35.900 49.200Q37 48 38.100 49.200', 'walnut', 0.7, 0.4)
    # the bell
    L.shape('M55.500 53.500Q56.500 52.500 56.700 49.500Q57 45.500 60 45.500T63.300 49.500Q63.500 52.500 64.500 53.500Q60 55.300 55.500 53.500Z', 'brass', 0.62, form='dome', line=0.55)
    L.shape(oval(60, 55, 1.200, 1.200), 'walnut', 0.4, line=0.4)
    L.stroke('M58.800 45.300Q60 43.200 61.200 45.300', 'red_cloth', 0.5, 1.2, 1)


@lamp('cutlamp', 34, 42, seed=32)
def _(L, on):
    """a paper drum on a wooden foot, with little pictures cut out of it"""
    L.shape('M9 41.500Q9.500 37.800 14.500 37.500H19.500Q24.500 37.800 25 41.500Z', 'walnut', 0.5, form='dome', line=0.6)
    L.shape('M15.600 38V34H18.400V38Z', 'walnut', 0.42, line=0.4)
    L.shape('M4.500 8.500Q17 5.800 29.500 8.500L30.500 33Q17 36.200 3.500 33Z', 'lampshade', 0.62 if on else 0.5, form='column', grain=90, line=0.6)
    L.stroke('M4.600 12Q17 9.400 29.400 12', 'red_cloth', 0.5, 1.1, 1)
    L.stroke('M4.200 30.200Q17 33.300 29.800 30.200', 'red_cloth', 0.45, 1.1, 1)
    k, v = ('cream', 0.98) if on else ('walnut', 0.34)
    L.shape('M8.500 24.500Q13 28 18 24.500L19 22.300H7.500Z', k, v, line=0.3)  # a boat
    L.shape('M12.800 21.300V14.500L17 21.300Z', k, v, line=0.3)
    L.shape('M24.800 11Q19.300 11.800 19.200 16T24.600 21.200Q26.800 21 27.900 19.200Q23.200 19 22.900 15.400T24.800 11Z', k, v, line=0.3)  # the moon
    for x, y in ((8, 14), (20.500, 28.600), (26.500, 26)):
        L.shape(f'M{x} {y - 1.700}L{x + 0.600} {y - 0.500}L{x + 1.800} {y}L{x + 0.600} {y + 0.500}L{x} {y + 1.700}L{x - 0.600} {y + 0.500}L{x - 1.800} {y}L{x - 0.600} {y - 0.500}Z', k, v, line=0.1)


@thing('birdhouse', 40, 112, (20, 111.4, 11, 2), seed=14)
def _(L):
    """a house for birds on a birch pole, with a landing board and a roof of shingles"""
    L.shape('M16.500 44H23L24 111H15.500Z', 'birch', 0.6, form='column', grain=90, line=0.6)
    for y in (56, 66, 79, 90, 101):
        L.stroke(f'M{17 + y % 3} {y}h0', 'ink', 0.4, 1, 0.7) if False else L.stroke(f'M{17 + y % 3} {y}L{21 + y % 2} {y + 0.4}', 'ink', 0.4, 1.2, 0.7)
    L.shape('M11 111Q15 104 16 97L23.500 97Q24.500 104 29 111Z', 'birch', 0.5, line=0.5)
    plank(L, 5, 44, 30, 4, 'oak', 0.6)
    L.shape('M8 18H32V45H8Z', 'cream', 0.62, form='column', grain=90, line=0.6, texture=0.05)
    for x in (14, 20, 26):
        L.stroke(f'M{x} 19V44', 'oak', 0.4, 0.5, 0.5)
    L.shape('M8 19L20 5L32 19Z', 'cream', 0.56, line=0.5)
    L.shape(oval(20, 28, 5, 5.400), 'ink', 0.24, line=0.7)
    L.stroke('M15.200 28.800Q15.600 33 20 33.300T24.800 28.800', 'oak', 0.8, 1, 0.8)
    plank(L, 18.700, 36, 2.600, 9, 'walnut', 0.5, veins=False)
    L.shape('M20 0.800L1.500 20.500L5.500 24L20 8.500L34.500 24L38.500 20.500Z', 'teal', 0.5, line=0.7)
    for i in range(5):
        t = i / 5
        for s_ in (-1, 1):
            x, y = 20 + s_ * (2 + 15.500 * t), 4.500 + 16 * t
            L.stroke(f'M{x} {y}L{x + s_ * 2.400} {y + 4.400}', 'teal', 0.15 if s_ < 0 else 0.8, 0.7, 0.7)
    leaf(L, 9, 45, 6, 120, 'leaf_green', 0.5), leaf(L, 11, 45, 6, 160, 'leaf_green', 0.6)
