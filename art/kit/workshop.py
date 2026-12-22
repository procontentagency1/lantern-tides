"""THE WORKSHOP, THE STOREROOM, AND THE DECK: tools, barrels, and what the sea needs."""

from things import *


@thing('toolboard', 101, 56, seed=4)
def _(L):
    for i in range(5):
        plank(L, 2, 2 + i * 10.4, 97, 10.2, 'oak', 0.5 + 0.04 * (i % 2))
    for q in ((0.6, 0.6, 99.800, 4), (0.6, 51.400, 99.800, 4), (0.6, 0.6, 4, 54.800), (96.4, 0.6, 4, 54.800)):
        plank(L, *q, 'walnut', 0.5, veins=False)
    peg = lambda x, y: (
        L.shade(oval(x - 1, y + 1.4, 1.6, 1.6), 0.8, 0.5),
        L.shape(oval(x, y, 1.4, 1.4), 'brass', 0.6, form='dome', line=0.35),
    )
    drop = lambda d: L.shade(shift(d, -1.8, 1.8), 1.4, 0.5)
    drop('M12 7.500L28 7.500L30 10.500L28 14.500L12 14.500Z')
    drop('M18 14L23 14L23 42L18 42Z')
    L.shape('M18.500 13H22.500L23 40Q20.500 43 18 40Z', 'oak_light', 0.62, form='column', grain=90)
    L.shape('M12 7H26Q30 8 32 12.500Q28 11.500 26 14H12Z', 'steel', 0.55, form='roll', grain=0)
    peg(17, 17.500)
    peg(24, 17.500)
    drop('M38 12L72 9L72 27L62 27L38 17Z')
    teeth = ''.join(f'L{38 + i * 1.6:.1f} {17.5 + i * 0.66 + (1.5 if i % 2 else 0):.2f}' for i in range(1, 16))
    L.shape(
        f'M38 12.500L66 9V28L62.500 27.500{"".join(reversed(re.findall("L[^L]+", teeth)))}L38 17.500Z',
        'steel',
        0.66,
        grain=10,
        reach=20,
    )
    L.shape(
        'M63 7.500Q72 6 75.500 12Q77 20 73 28Q68 31 63 28.500Q66.500 18 63 7.500ZM68 13Q66.800 18 67.500 23Q71 24 71.800 18Q72 12.500 68 13Z',
        'red_cloth',
        0.56,
        grain=90,
    )
    peg(69.5, 14.500)
    drop('M84 14L89 14L89 43L84 43Z')
    L.shape('M84.500 18H89V40Q89 44 86.700 44T84.500 40Z', 'steel', 0.6, form='column', grain=90)
    L.shape(
        'M81 6.500Q79 13 83.500 17.500Q86.700 20 90 17.500Q94.500 13 92.500 6.500L89.500 9.500V12.500L86.700 14.500L84 12.500V9.500Z',
        'steel',
        0.6,
    )
    L.shape(oval(86.7, 40.5, 1.2, 1.6), 'ink', 0.3, line=0.25)
    peg(86.7, 21.5)
    # chisels in a rack, and a coil of rope on a peg
    plank(L, 36, 39, 26, 3.4, 'walnut', 0.55, veins=False)
    for x, m in ((40, 'red_cloth'), (47, 'yellow'), (54, 'teal')):
        L.shape(f'M{x} 42H{x + 3}V48.500L{x} 50Z', 'steel', 0.66, line=0.4)
        L.shape(f'M{x - 0.4} 33Q{x + 1.5} 31.500 {x + 3.4} 33V39.500H{x - 0.4}Z', m, 0.55, form='column', line=0.4)
    for r in (6.4, 5.2, 4):
        L.stroke(oval(73, 41, r, r * 1.05), 'rope', 0.1, 1.7, 1, False)
        L.stroke(oval(73, 41, r, r * 1.05), 'rope', 0.6, 1.1, 1, False)
    peg(73, 35.5)


@thing('toolbox', 23, 20, seed=2)
def _(L):
    bent(L, 'M7 8V3.500Q7 1.500 9 1.500H14Q16 1.500 16 3.500V8', 'steel', 1.5, 0.5)
    L.shape(rect(1, 10, 21, 9.5), 'red_cloth', 0.5, grain=0)
    L.shape('M2.500 5.600H20.500L22.300 10.400H0.700Z', 'red_cloth', 0.66, grain=0)
    L.shade(rect(1.500, 10.400, 20, 1.8), 0.8, 0.5)
    [L.shape(rect(x, 5.600, 2, 14), 'iron', 0.5, line=0.25) for x in (3.6, 17.4)]
    L.shape(rect(9.4, 8.6, 4.2, 4.6), 'brass', 0.62, line=0.35)
    L.shape(oval(11.5, 11.2, 0.7, 0.9), 'ink', 0.2, line=0)


@thing('blueprint', 55, 13, seed=3)
def _(L):
    L.shape('M9 1.500H53L46.500 12H2Z', 'blue', 0.46, line=0.4, grain=0, reach=12)
    for d in ('M13 4H31L28 9.500H9.500Z', 'M35 4H48M34 6.500H46M33 9H44', 'M19 4L16 9.500M25 4L22 9.500'):
        L.stroke(d, 'cloud', 0.9, 0.55, 0.85, False)
    L.shape(
        'M9 0.500Q11 2 9.500 3.500L3.500 12.600Q1 13 0.600 11.200L6.500 1.500Q7.500 0.200 9 0.500Z',
        'blue',
        0.66,
        form='column',
        line=0.4,
    )
    L.shape(oval(49, 3.2, 2.2, 1.2), 'brass', 0.6, form='dome', line=0.3)
    L.stroke('M37 11.500L50.500 7.800', 'yellow', 0.1, 1.9, 1, False)
    L.stroke('M37 11.500L50.500 7.800', 'yellow', 0.6, 1.2, 1, False)
    L.shape('M37.800 10.600L35 12.200L38.200 12Z', 'oak_light', 0.6, line=0.2)


@thing('barrel', 37, 46, (18, 45.4, 15, 2.2), seed=4)
def _(L):
    body = 'M5.500 4Q1 23 5.500 44Q18.500 47.500 31.500 44Q36 23 31.500 4Z'
    L.shape(body, 'oak', 0.5, form='column', grain=90, reach=18)
    k = L.mask(body)
    for i in range(1, 6):
        t = i / 6 * 2 - 1
        L.stroke(f'M{18.5 + t * 13:.2f} 4Q{18.5 + t * 17.4:.2f} 23 {18.5 + t * 13:.2f} 44', 'oak', 0.04, 0.5, 0.8, False)
    for y, w in ((9.5, 14.6), (35, 14.8)):
        d = f'M{18.5 - w} {y}Q18.500 {y + 3.4} {18.5 + w} {y}V{y + 4}Q18.500 {y + 7.4} {18.5 - w} {y + 4}Z'
        L.shade(
            shift(
                'M'
                + ' L'.join(
                    (
                        f'{18.5 - w} {y + 3}',
                        f'18.500 {y + 6}',
                        f'{18.5 + w} {y + 3}',
                        f'{18.5 + w} {y + 6}',
                        f'18.500 {y + 9}',
                        f'{18.5 - w} {y + 6}',
                    )
                )
                + ' Z',
                0,
                0,
            ),
            1,
            0.35,
            clip=k,
        )
        L.shape(d, 'iron', 0.55, form='column', grain=0, line=0.4)
        [L.shape(oval(x, y + 4, 0.8, 0.8), 'steel', 0.75, line=0.15) for x in (12, 25)]
    L.shape(oval(18.5, 4, 13.4, 3), 'oak_light', 0.68, line=0.45)
    L.shape(oval(18.5, 4.4, 11, 2), 'sea', 0.4, line=0.35, grain=0)  # rain water
    L.stroke('M14 4.200H20M21 5H25', 'sea', 1, 0.45, 0.8)


@thing('ring', 69, 67, seed=5)
def _(L):
    X, Y = 34.5, 33.5
    outer = oval(X, Y, 31.5, 31.5) + oval(X, Y, 15.5, 15.5)
    k = L.mask(oval(X, Y, 31.5, 31.5)) - L.mask(oval(X, Y, 15.5, 15.5))
    L.shape(outer, 'red_cloth', 0.56, grain=20, line=0.5)
    for a in (0, 90, 180, 270):
        q = [math.radians(a + d) for d in (-17, 17)]
        P = [
            (X + math.sin(q[0]) * 12, Y - math.cos(q[0]) * 12),
            (X + math.sin(q[0]) * 38, Y - math.cos(q[0]) * 38),
            (X + math.sin(q[1]) * 38, Y - math.cos(q[1]) * 38),
            (X + math.sin(q[1]) * 12, Y - math.cos(q[1]) * 12),
        ]
        L.shape('M' + 'L'.join(f'{x:.2f} {y:.2f}' for x, y in P) + 'Z', 'linen', 0.62, clip=k, line=0.35, mottle=0.06)
    L.glow('M38 5Q60 8 63 32Q56 14 38 9Z', 2.4, 0.5, clip=k)
    L.shade('M4 36Q8 60 34 65Q48 65 56 58Q36 62 20 50Q10 44 4 36Z', 3, 0.4, clip=k)
    L.shade('M34 49Q48 48 50 34Q53 50 36 53Q24 52 19 42Q26 49 34 49Z', 1.6, 0.35, clip=k)
    L.stroke(outer, 'red_cloth', 0, 0.5, 0.5, False)
    # the line, held by the white bands
    for a in (45, 135, 225, 315):
        q = [math.radians(a + d) for d in (-36, 36)]
        x0, y0, x1, y1 = X + math.sin(q[0]) * 31, Y - math.cos(q[0]) * 31, X + math.sin(q[1]) * 31, Y - math.cos(q[1]) * 31
        m = math.radians(a)
        d = f'M{x0:.2f} {y0:.2f}Q{X + math.sin(m) * 38:.2f} {Y - math.cos(m) * 36:.2f} {x1:.2f} {y1:.2f}'
        L.stroke(d, 'rope', 0.05, 2, 1, False)
        L.stroke(d, 'rope', 0.62, 1.3, 1, False)
    for a in (9, 81, 99, 171, 189, 261, 279, 351):
        q = math.radians(a)
        L.shape(oval(X + math.sin(q) * 31, Y - math.cos(q) * 31, 1.7, 1.7), 'rope', 0.6, form='dome', line=0.35)


@thing('basket', 44, 33, (22, 32.4, 19, 2), seed=4)
def _(L):
    bent(L, 'M7 13Q7 1.500 22 1.500T37 13', 'rope', 2.2, 0.5)
    L.shape('M9 13Q14 7 22 10Q29 6.500 35 13Z', 'linen', 0.64, folds=[('M15 9L17 13M27 9L26 13', 1.2, -0.2)])
    body = 'M3.500 13H40.500L36.500 31Q22 34 7.500 31Z'
    L.shape(body, 'rope', 0.42, form='column', grain=0)
    k = L.mask(body)
    for j in range(6):
        y = 15.5 + j * 2.9
        for i in range(10):
            x = 5 + i * 3.7 + (1.85 if j % 2 else 0)
            L.shape(
                oval(x, y + 0.6 * math.sin(math.pi * x / 44), 2.1, 1.25),
                'rope',
                0.56 + 0.12 * (x - 22) / 22,
                form='dome',
                line=0.22,
                clip=k,
            )
    L.shape('M2 11.500Q22 14.500 42 11.500V15Q22 18 2 15Z', 'rope', 0.66, form='column', grain=0, line=0.4)
    for i in range(12):
        x = 4 + i * 3.3
        L.stroke(f'M{x} 12.600L{x + 1.8} 15.800', 'rope', 0.1, 0.5, 0.7, False)


@thing('telescope', 52, 76, (24, 75.4, 19, 2.2), seed=5)
def _(L):
    for d, v in (('M25 33L25 72', 0.36), ('M24 33L8 75', 0.5), ('M27 33L43 75', 0.58)):
        bent(L, d, 'oak', 2.8, v)
    bent(L, 'M15.500 56L35.500 56', 'brass', 1.1, 0.5)
    L.shape('M21 27H30L29 36H22Z', 'brass', 0.55, form='column')
    t = (-27, 25.5, 25)
    L.shape(rect(1, 22, 7, 6), 'ink', 0.5, form='roll', turn=t, line=0.45)
    L.shape(rect(7, 21, 13, 8), 'brass', 0.58, form='roll', turn=t)
    L.shape(rect(19, 19, 25, 12), 'teal', 0.52, form='roll', turn=t)
    L.shape(rect(43, 17.500, 8, 15), 'brass', 0.6, form='roll', turn=t)
    for x, a, b in ((18, 19.500, 11), (30, 18.600, 12.800)):
        L.shape(rect(x, a, 2, b), 'brass', 0.66, form='roll', turn=t, line=0.35)


@thing('wreck', 145, 53, (70, 52, 66, 2.4), seed=6)
def _(L):
    def board(x, y, w, a, v, k=9):
        q = f'M{x} {y}L{x + w - 3} {y}L{x + w} {y + k * 0.35}L{x + w - 4} {y + k * 0.55}L{x + w} {y + k}L{x + 2} {y + k}L{x + 4} {y + k * 0.6}L{x} {y + k * 0.4}Z'
        L.shape(q, 'oak', v, grain=-a, reach=18, turn=(a, x, y))
        L.shape(oval(x + 8, y + k / 2, 1, 1), 'iron', 0.5, line=0.2, turn=(a, x, y))

    board(8, 5, 92, 27, 0.4)
    board(14, 43, 118, -2, 0.52)
    board(78, 30, 60, 13, 0.6, 8)
    board(44, 41, 40, -14, 0.46, 7)
    for x, y, w in ((26, 49, 9), (108, 50, 7), (62, 50, 6)):
        L.shape(f'M{x} {y + 3}L{x + 2} {y}L{x + w} {y + 1}L{x + w - 1} {y + 3.4}Z', 'plaster', 0.6)


@thing('cobweb', 57, 53, shadow=False, seed=2)
def _(L):
    ends = [(56, 2), (52, 18), (41, 32), (27, 44), (9, 52), (1, 50)]
    for x, y in ends[:-1]:
        L.stroke(f'M1 1L{x} {y}', 'cloud', 0.9, 0.4, 0.8, False)
    for t in (0.3, 0.48, 0.66, 0.84):
        for (a, b), (c, d) in zip(ends[:-1], ends[1:-1]):
            L.stroke(
                f'M{1 + (a - 1) * t:.2f} {1 + (b - 1) * t:.2f}Q{1 + ((a + c) / 2 - 1) * t * 0.84:.2f} {1 + ((b + d) / 2 - 1) * t * 0.84:.2f} {1 + (c - 1) * t:.2f} {1 + (d - 1) * t:.2f}',
                'cloud',
                0.9,
                0.36,
                0.75,
                False,
            )
