"""THE KITCHEN: stove, hood, pans, chair, and small things to eat."""

from things import *


@thing('stove', 85, 83, (42, 82, 40, 2.6))
def _(L):
    [plank(L, x, 78, 7, 5, 'ink', 0.4, veins=False) for x in (6, 72)]
    L.shape('M4 29H81V77Q81 80 78 80H7Q4 80 4 77Z', 'iron', 0.4, grain=90, reach=14, mottle=0.08)
    L.shade(rect(4, 29, 77, 5), 2, 0.6)
    L.shape('M9 41H59V77H9Z', 'iron', 0.52, line=0.45, grain=90)  # oven door
    L.shape('M14 47.5H53V72H14Z', 'ink', 0.35, line=0.45)
    k = L.mask(rect(15, 48.5, 37, 22.5))
    L.glow(oval(33, 70, 20, 14), 6, 0.55, '#ff9a4a', clip=k)
    [L.stroke(d, 'walnut', 0.5, 3.2, 1, False) for d in ('M22 69.6L44 67.4', 'M23 67.4L45 70')]
    for d, m, v in (
        ('M20 69Q18 60 24 56Q24 61 27 61Q27 53 34 50Q33 57 38 60Q39 56 42 55Q48 62 45 69Q33 72 20 69Z', 'orange', 0.62),
        ('M25 69Q24 63 28 61Q29 64 31 63Q31 58 35 55Q35 61 39 64Q41 62 41 61Q43 66 41 69Q33 71 25 69Z', 'fire', 0.66),
        ('M30 69Q30 65 34 61Q38 65 37 69Q33 70 30 69Z', 'fire', 0.95),
    ):
        L.shape(d, m, v, line=0, clip=k, steps=0.8, texture=0.02)
    [L.stroke(f'M{x} 48V71', 'ink', 0.3, 0.9, 0.9, False) for x in (23.5, 33.5, 43.5)]
    bent(L, 'M13 44.4H54', 'brass', 1.5, 0.55)
    for y in (45, 56, 67):
        knob(L, 70, y, 3)
        L.stroke(f'M70 {y - 2}V{y}', 'brass', 0.1, 0.6, 0.9, False)
    L.shape('M3 24.5H82L84.5 28H0.5Z', 'iron', 0.72, grain=0, reach=20, line=0.35)
    plank(L, 0.5, 27.6, 84, 4.4, 'iron', 0.5, veins=False)
    L.shade(oval(41, 26, 24, 2), 1.4, 0.6)
    L.shape('M19 6H64L62 23Q61.6 26 58 26H25Q21.4 26 21 23Z', 'red_cloth', 0.5, form='column', grain=90, reach=12)  # the pot
    [bent(L, d, 'ink', 2, 0.6) for d in ('M20 11Q11.5 9 12 13Q12.5 15 20.6 14.6', 'M63 11Q71.5 9 71 13Q70.5 15 62.4 14.6')]
    L.stroke('M22.4 20Q41 22.6 60.6 20', 'cream', 0.7, 1.4, 0.8, False)
    L.shape('M17 6.4Q18 3 41.5 2.6Q65 3 66 6.4Q65 8.4 41.5 8.4T17 6.4Z', 'red_cloth', 0.68, grain=0, reach=16)
    L.shape(oval(41.5, 2.4, 3.4, 2), 'brass', form='dome', v=0.6, line=0.35)


@thing('hood', 76, 30)
def _(L):
    plank(L, 26, 0, 24, 9, 'copper', 0.44, veins=False)
    F = [('M26 8Q22 18 12 25', 2, -0.2), ('M50 8Q54 18 64 25', 2, 0.2)]
    L.shape('M24 7H52Q54 17 70 24H6Q22 17 24 7Z', 'copper', 0.54, form='column', grain=80, reach=12, folds=F, mottle=0.08)
    plank(L, 2, 23, 72, 5.4, 'copper', 0.6, veins=False)
    for i in range(9):
        L.shape(oval(8 + i * 7.5, 25.7, 0.9, 0.9), 'brass', 0.7, line=0.2)
    L.shape(rect(8, 28, 60, 1.4), 'fire', 0.9, line=0.2)
    L.stroke('M46 10Q48 17 56 22', 'copper', 1, 1, 0.6)


@thing('pans', 34, 30)
def _(L):
    plank(L, 0.8, 1, 32.4, 3.4, 'walnut', 0.52, form='roll')
    for x, y, r in ((9, 20, 7.6), (25, 21.4, 6.4)):
        bent(L, f'M{x} 3.4Q{x + 1.4} 5 {x} 6.4V{y - r}', 'iron', 1.3, 0.55)
        L.shape(oval(x, y, r, r), 'copper', 0.46, form='dome')
        L.shape(oval(x, y, r * 0.74, r * 0.74), 'copper', 0.6, line=0.3, g=-0.25)
        L.stroke(f'M{x + r * 0.2} {y - r * 0.86}Q{x + r * 0.8} {y - r * 0.6} {x + r * 0.87} {y}', 'copper', 1, 0.8, 0.8)


@thing('crock', 23, 29, (11.5, 28, 9, 1.8))
def _(L):
    bent(L, 'M7 15L4.6 6', 'oak', 1.6, 0.55)
    L.shape(oval(4.2, 4.6, 2.8, 3.8), 'oak', 0.6, form='dome', turn=(-14, 4.2, 4.6))
    bent(L, 'M12 15L12.4 7', 'oak_light', 1.6, 0.55)
    L.shape('M9.6 1.4Q12.6 0.4 15.4 1.4L14.8 7.6Q12.4 8.8 10.2 7.6Z', 'oak_light', 0.62, line=0.4)
    [L.stroke(f'M{x} 2.6V6.4', 'oak', 0.1, 0.6, 0.9) for x in (11.6, 13.4)]
    bent(L, 'M16 15L18.6 7', 'steel', 1.3, 0.55)
    L.shape(oval(19.2, 4.8, 2.6, 3.6), 'steel', 0.6, form='dome', turn=(16, 19.2, 4.8))
    L.shape('M3 14H20L18.6 26Q18.4 28 16 28H7Q4.6 28 4.4 26Z', 'glaze', 0.54, form='column', grain=0, reach=8)
    L.stroke('M4 20Q11.5 22 19 20', 'blue', 0.2, 1, 0.8, False)
    L.stroke('M4.3 22.6Q11.5 24.4 18.7 22.6', 'blue', 0.2, 0.5, 0.8, False)
    plank(L, 2, 12.6, 19, 3, 'glaze', 0.68, veins=False)


@thing('bread', 30, 10, (15, 9.4, 13, 1.4))
def _(L):
    L.shape(
        'M1 7Q0.6 2 7 1.4Q15 -0.4 23 1.4Q29.4 2 29 7Q29 9.4 26 9.4H4Q1 9.4 1 7Z', 'potato', 0.5, form='dome', grain=0, mottle=0.1
    )
    for x in (7, 13, 19):
        L.shape(f'M{x} 2.6Q{x + 3} 1.4 {x + 5} 2L{x + 3} 6.4Q{x} 6.6 {x - 1} 6Z', 'cream', 0.72, line=0.2)


@thing('fruit', 28, 21, (14, 20.4, 9, 1.4))
def _(L):
    for x, y, r, m in (
        (8, 8.6, 4.8, 'red_cloth'),
        (20, 8.8, 4.8, 'yellow'),
        (14, 6.4, 5.2, 'orange'),
        (16.6, 10, 4.4, 'lettuce'),
    ):
        L.shape(oval(x, y, r, r * 0.96), m, 0.58, form='dome', line=0.4)
    L.stroke('M14 2.4Q14.2 1.2 15 0.6', 'walnut', 0.3, 0.8, 1)
    leaf(L, 14.4, 2.2, 5, 66, 'leaf_green', 0.6, 0.4)
    L.shape('M1 10.6H27Q26 20 18 20.4H10Q2 20 1 10.6Z', 'blue', 0.5, form='column', grain=0, reach=10)
    L.stroke('M2.6 14Q14 17 25.4 14', 'cream', 0.8, 1, 0.85, False)
    plank(L, 0.6, 9.6, 26.8, 2.6, 'blue', 0.66, veins=False)


@thing('kettle', 26, 25, (12, 24.2, 9, 1.4))
def _(L):
    bent(L, 'M5 11Q4 1.6 12 1.6T19 11', 'ink', 1.4, 0.7)
    L.shape('M18 14Q23 13 23.6 7.6L25.6 8.2Q25.6 17 18 20Z', 'teal', 0.52, line=0.4)
    L.shape('M2 17Q2 9 12 9T21.6 17Q21.6 24 17 24H6.600Q2 24 2 17Z', 'teal', 0.52, form='dome', grain=0)
    L.shape(oval(12, 9.4, 5.4, 1.7), 'teal', 0.7, line=0.35)
    L.shape(oval(12, 7.4, 1.6, 1.5), 'brass', 0.6, form='dome', line=0.3)
    L.stroke('M15.4 11.6Q18.6 13 18.8 16', 'cloud', 1, 1, 0.75)


@thing('herbs', 38, 27)
def _(L):
    plank(L, 0.8, 1, 36.4, 3, 'oak', 0.55, form='roll')
    for x, m, f, k in ((7, 'leaf_green', None, 20), (19, 'leaf_dark', 'plum', 22), (31, 'green', 'yellow', 19)):
        L.stroke(f'M{x} 3V8', 'rope', 0.4, 0.7, 1, False)
        for i in range(7):
            a = 180 + (i - 3) * 9
            q = math.radians(a)
            r = k * (1 - 0.05 * abs(i - 3)) - 3
            ex, ey = x + math.sin(q) * r, 6 - math.cos(q) * r
            L.stroke(f'M{x} 6L{ex:.2f} {ey:.2f}', 'leaf_dark', 0.5, 0.6, 1)
            for t in (0.45, 0.65, 0.85):
                for s in (-1, 1):
                    leaf(L, x + (ex - x) * t, 6 + (ey - 6) * t, 4.4, a + s * 38, m, 0.42 + 0.05 * i, 0.36)
            if f:
                L.shape(oval(ex, ey, 1.3, 1.3), f, 0.66, form='dome', line=0.2)
        L.shape(rect(x - 1.8, 7.4, 3.6, 2.4), 'rope', 0.6, line=0.3)
