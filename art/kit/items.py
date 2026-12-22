"""ITEMS: icons of 32 x 32 units (96 px), painted with the same brush as the furniture."""

from bedroom import thing, THINGS
from shapes import *


@thing('i_mushroom', 32, 32, (16, 30, 8, 1.6), False)
def _(L):
    L.shape(
        'M12.500 17Q13.500 24 11 28Q11 31 16 31T21.500 28Q18.500 24 20 17Z',
        'linen',
        0.56,
        form='column',
        grain=86,
        folds=[('M15 20Q15 26 14.500 30', 1, -0.14)],
    )
    L.shade('M8 16Q16 22 25 16V20H8Z', 1.4, 0.5)
    k = L.mask('M2 17Q2 4 16 3Q30 4 30.500 17Q24 21 16 21T2 17Z')
    L.shape('M2 17Q2 4 16 3Q30 4 30.500 17Q24 21 16 21T2 17Z', 'red_cloth', 0.6, form='dome', grain=10)
    [
        L.shape(oval(x, y, a, b), 'cream', 0.75, line=0.2, clip=k)
        for x, y, a, b in (
            (10, 9.500, 2.6, 2),
            (19, 6.500, 2, 1.4),
            (22, 13, 2.8, 2.2),
            (6, 15.500, 1.8, 1.5),
            (14.500, 16, 2, 1.500),
            (28, 15, 1.4, 1.6),
        )
    ]


@thing('i_clam', 32, 32, (16, 28, 12, 1.6), False)
def _(L):
    F = [(f'M16 27Q{16 + q * .7} 18 {16 + q} {7 + abs(q) * .32}', 1.3, -0.24) for q in (-10, -6, -2, 2, 6, 10)]
    L.shape(
        'M12.500 27C4 25 0.500 17 4 11Q6 7 9 8Q11 4.500 14 6Q16 3.500 18 6Q21 4.500 23 8Q27 7 28.500 11C31.500 17 28 25 19.500 27Q16 30 12.500 27Z',
        'shell',
        0.58,
        form='dome',
        grain=90,
        folds=F,
    )
    L.stroke('M4.500 14Q16 7.500 27.500 14', 'shell', 0.98, 0.8, 0.5)


@thing('i_radish', 32, 32, (16, 30.500, 6, 1.2), False)
def _(L):
    for a, l, v in ((-34, 13, 0.42), (30, 13, 0.4), (-3, 15, 0.6)):
        leaf(L, 16, 16, l, a, 'leaf_green', v, 0.46)
    L.shape(
        'M16 14.500C24 14 26 19 23.500 23.500C21.500 27 18 27.500 16.500 31.500C15 27.500 10.500 27 8.500 23.500C6 19 8 14 16 14.500Z',
        'radish',
        0.56,
        form='dome',
        grain=12,
    )
    L.stroke('M11 18.500Q12 16.800 14 16.600', 'radish', 1, 1.2, 0.8)
    L.stroke('M20 21Q22 21.500 23 20.500M18 24Q20 24.500 21 23.800', 'radish', 0.1, 0.35, 0.5)


@thing('i_wood', 32, 32, (16, 27, 13, 1.8), False)
def _(L):
    L.shape(
        'M4 21L25 9Q29 8 30 12Q30.500 15 28 16.500L8 27Q3 27 4 21Z',
        'oak',
        0.5,
        form='roll',
        grain=-28,
        reach=12,
        folds=[('M8 22L26 12', 1, -0.14)],
    )
    [L.stroke(d, 'oak', 0.06, 0.4, 0.6) for d in ('M10 21L20 15.500', 'M13 23L25 16')]
    L.shape('M15 14Q13 9 16 6L19 7Q17.500 10 19.500 13Z', 'oak', 0.48, grain=90)
    L.shape(oval(6.6, 23.8, 3.4, 3.8), 'oak_light', 0.7, line=0.35)
    L.stroke('M4.800 24Q5 21.600 7 21.800T8.500 24.500T6 25.800', 'oak', 0.3, 0.4, 0.7)
    leaf(L, 16, 6.500, 6, 38, 'leaf_green', 0.6, 0.5)


@thing('i_stew', 32, 32, (16, 29, 11, 1.8), False)
def _(L):
    L.shape('M2 14Q3 28 16 29T30 14Z', 'blue', 0.46, form='dome', grain=6)
    L.stroke('M4.500 20Q16 25 27.500 20', 'cream', 0.85, 1, 0.8)
    L.shape(oval(16, 14, 14, 4.8), 'glaze', 0.72, line=0.4)
    L.shape(oval(16, 14.400, 12, 3.6), 'terracotta', 0.46, line=0.2, grain=0)
    for x, y, b in (
        (10, 13.6, 'cream'),
        (16, 15.4, 'radish'),
        (21, 13.4, 'cream'),
        (13.500, 15.800, 'leaf_green'),
        (18.500, 12.800, 'leaf_green'),
    ):
        L.shape(oval(x, y, 2.1, 1.2), b, 0.68, form='dome', line=0.22)
    [
        L.stroke(d, 'cloud', 1, 0.9, 0.5)
        for d in ('M11 9Q9 6 11.500 4T11 0', 'M17 8Q15 5 17.500 3T17 0', 'M22 9Q20.500 6 22.500 4.500')
    ]
