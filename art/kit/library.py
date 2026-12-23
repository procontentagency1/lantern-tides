"""THE LIBRARY: armchair, map, globe, clock, books, lamps, and pictures."""

from things import *


@lamp('candle', 15, 20, (7.5, 19.4, 6, 1))
def _(L, on):
    if on:
        L.shape('M7.5 0.8Q10.6 4.4 7.6 7.4Q4.4 5 7.5 0.8Z', 'fire', 0.9, line=0.25, steps=0.8)
    L.stroke('M7.5 6V9', 'ink', 0.3, 0.6, 1, False)
    L.shape('M5 9Q7.5 7.6 10 9V17H5Z', 'linen', 0.62, form='column', grain=90, folds=[('M9 9Q9.4 12 9 13.6', 0.9, 0.3)])
    bent(L, 'M11.6 15.6Q15 14.6 14 17.4', 'brass', 1, 0.55)
    L.shape('M1 16.4Q7.5 18 14 16.4Q13 19.6 7.5 19.6T1 16.4Z', 'brass', 0.54, form='roll')


@thing('map', 76, 46)
def _(L):
    [plank(L, *q, 'walnut', 0.5, veins=False) for q in ((1, 1, 74, 4.6), (1, 40.4, 74, 4.6), (1, 1, 4.6, 44), (70.4, 1, 4.6, 44))]
    k = L.mask(rect(5.4, 5.4, 65.2, 35.2))
    L.shape(
        rect(5.4, 5.4, 65.2, 35.2),
        'paper',
        0.5,
        line=0.3,
        folds=[('M27 5V41', 1, -0.14), ('M49 5V41', 1, -0.14), ('M5 23H71', 1, -0.12)],
    )
    for y in (13, 21, 29, 36):
        L.stroke(f'M8 {y}Q26 {y - 2} 40 {y}T69 {y}', 'sea', 0.4, 0.3, 0.5)
    for d in (
        'M10 13Q14 8 21 10Q28 9 27 15Q29 20 22 22Q14 24 11 19Q8 16 10 13Z',
        'M50 11Q56 7 62 10Q68 12 65 19Q64 26 58 24Q50 24 49 18Q47 14 50 11Z',
        'M31 30Q35 27 39 29Q44 30 42 34Q38 38 33 36Q28 34 31 30Z',
    ):
        L.shade(d, 1.4, 0.3, '#4a9cb0', clip=k)
        L.shape(d, 'leaf_green', 0.62, line=0.35, clip=k, g=0.1)
    L.stroke('M20 17Q26 28 34 32', 'red_cloth', 0.3, 0.9, 0.9, False)
    L.stroke('M39 32Q50 32 56 18', 'red_cloth', 0.3, 0.9, 0.9, False)
    [L.stroke(d, 'red_cloth', 0.2, 1.1, 1, False) for d in ('M54 15L59 20', 'M59 15L54 20')]
    for i in range(8):
        a = i * math.pi / 4
        r = 4.6 if i % 2 == 0 else 2.2
        L.stroke(f'M14 33L{14 + math.sin(a) * r:.2f} {33 - math.cos(a) * r:.2f}', 'walnut', 0.2, 0.7, 0.9)
    L.shade('M5.4 5.4H70.6V40.6H68V8H5.4Z', 1.4, 0.4)


@thing('globe', 23, 25, (11.5, 24.2, 7, 1.2))
def _(L):
    L.shape('M5 24.4Q6 21.6 11.5 21.4T18 24.4Z', 'walnut', 0.5, line=0.4)
    bent(L, 'M11.5 22V20.6', 'brass', 1.6)
    bent(L, 'M17.4 2.4Q22.6 7 21 13.4T11.5 20.6Q5.6 20.4 2.8 16', 'brass', 1.2, 0.6)
    L.shape(oval(11.2, 10.6, 8.4, 8.4), 'sea', 0.52, form='dome', texture=0.02)
    k = L.mask(oval(11.2, 10.6, 8.2, 8.2))
    for d in (
        'M6 5Q10 2.6 13 5Q12 8 14 10Q11 13 8 11Q4 9 6 5Z',
        'M14 12Q18 11 20 13Q18 18 14 18Q12 15 14 12Z',
        'M2 12Q5 12 6 15Q5 17 3 16Z',
    ):
        L.shape(d, 'leaf_green', 0.64, line=0.25, clip=k)
    L.stroke('M13.6 4.6Q16.6 6 17 9', 'cloud', 1, 1, 0.6)


@thing('clock', 39, 39)
def _(L):
    c = 19.5
    L.shape(oval(c, c, 18.6, 18.6), 'walnut', 0.52, form='dome', grain=0)
    L.shape(oval(c, c, 15.4, 15.4), 'brass', 0.62, line=0.4)
    L.shape(oval(c, c, 14, 14), 'linen', 0.6, line=0.35, g=0.1)
    for i in range(12):
        a = i * math.pi / 6
        r = 10.4 if i % 3 == 0 else 11.6
        p = [f'{c + math.sin(a) * k:.2f} {c - math.cos(a) * k:.2f}' for k in (r, 13)]
        L.stroke(f'M{p[0]}L{p[1]}', 'walnut', 0.2, 1.2 if i % 3 == 0 else 0.6, 0.95, False)
    L.shape(oval(c, c, 1.6, 1.6), 'brass', 0.6, form='dome', line=0.3)


@thing('openbook', 30, 12, (15, 11.4, 13, 1.2))
def _(L):
    L.shape('M1 4L15 6L29 4V10Q21 9 15 11.4Q9 9 1 10Z', 'red_cloth', 0.44, line=0.4)
    L.shape('M2.4 2Q9 -0.2 15 3.4V10Q9 7 2.4 8.6Z', 'paper', 0.6, line=0.35, grain=90)
    L.shape('M27.6 2Q21 -0.2 15 3.4V10Q21 7 27.6 8.6Z', 'paper', 0.72, line=0.35, grain=90)
    for i in range(3):
        L.stroke(f'M4.4 {3.4 + i * 1.5}Q9 {2 + i * 1.5} 13 {4.2 + i * 1.5}', 'ink', 0.6, 0.35, 0.6)
        L.stroke(f'M17 {4.2 + i * 1.5}Q21 {2 + i * 1.5} 25.6 {3.4 + i * 1.5}', 'ink', 0.6, 0.35, 0.6)
    L.stroke('M16 4V11.6', 'yellow', 0.6, 1, 0.95, False)


@thing('rosette', 28, 44)
def _(L):
    """first prize: a rosette of blue cloth, two tails, and a brass fish in the middle"""
    for d, v in (('M11 18L5 41.500L9.600 38.600L12.600 42.800L16 20Z', 0.46), ('M13 20L16 42.800L18.800 38.600L23.400 41.500L17.400 18Z', 0.56)):
        L.shape(d, 'blue', v, line=0.5, grain=80)
    import math as m
    for r, n, v in ((13, 15, 0.48), (9.6, 13, 0.62)):
        for i in range(n):
            a, b = 2 * m.pi * i / n, 2 * m.pi * (i + 1) / n
            c = (a + b) / 2
            L.shape(f'M14 14L{14 + m.cos(a) * r * 0.93:.2f} {14 + m.sin(a) * r * 0.93:.2f}Q{14 + m.cos(c) * r * 1.1:.2f} {14 + m.sin(c) * r * 1.1:.2f} {14 + m.cos(b) * r * 0.93:.2f} {14 + m.sin(b) * r * 0.93:.2f}Z', 'blue', v + 0.05 * (i % 2), line=0.4)
    L.shape(oval(14, 14, 6.4, 6.4), 'cream', 0.8, form='dome', line=0.5)
    L.shape('M9.600 14Q13 10.600 16.600 13.200L19 11.400L18.400 14.200L19 17L16.600 15.200Q13 17.600 9.600 14Z', 'brass', 0.6, form='dome', line=0.4)


@thing('photoframe', 64, 46)
def _(L):
    """a frame with a clean mount; the game lays the photograph in it, 54 by 36 at (5, 5)"""
    L.shape('M1 1H63V45H1Z', 'paper', 0.72, line=0.3)
    [plank(L, *q, 'walnut', 0.52, veins=False) for q in ((1, 1, 62, 4), (1, 41, 62, 4), (1, 1, 4, 44), (59, 1, 4, 44))]
    for x, y in ((3, 3), (61, 3), (3, 43), (61, 43)):
        L.shape(oval(x, y, 1.1, 1.1), 'brass', 0.7, line=0.25)


@thing('painting', 37, 30)
def _(L):
    [plank(L, *q, 'walnut', 0.5, veins=False) for q in ((1, 1, 35, 4.4), (1, 24.6, 35, 4.4), (1, 1, 4.4, 28), (31.6, 1, 4.4, 28))]
    k = L.mask(rect(5.4, 5.4, 26.2, 19.2))
    L.shape(rect(5.4, 5.4, 26.2, 19.2), 'sky', 0.62, line=0.3)
    L.shape('M7 10Q12 7 17 9Q22 7 24 11Q16 13 7 10Z', 'cloud', 0.7, line=0, clip=k)
    L.shape('M3 20Q10 11 15 12Q19 8 23 13Q28 13 34 19V26H3Z', 'hills', 0.5, line=0, clip=k)
    L.shape('M13.6 13Q16 10 19 9.4Q21.6 10.6 22.6 12.6Q20 12 18.4 13Q16 12.4 13.6 13Z', 'cloud', 0.85, line=0, clip=k)
    L.shape('M3 19Q17 15 34 20.6V26H3Z', 'leaf_green', 0.6, line=0, clip=k)
    L.shade('M5.4 5.4H31.6V24.6H29.4V7.8H5.4Z', 1.3, 0.5)
