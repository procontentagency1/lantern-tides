"""THE BEDROOM: one function is one thing. Units are world units; the size must stay what it is in decor-art.js, or saved rooms shift."""

from things import *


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
        hewn('M81.400 43.600L84.600 37L83.600 30L82.600 25.400L89 26.400L96 24L104 23.600L111 25L117.600 23.800L115.600 30L117 37L118.600 44.400L111 43.400L104 45.600L96 45L88 44.200Z', 0.1, 0.3, 4),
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


@thing('books', 19, 15)
def _(L):
    for x, y, w, h, b in ((1, 10, 17, 4.6, 'blue'), (2.6, 5.8, 14.5, 4.2, 'yellow'), (1.6, 1.8, 14, 4, 'red_cloth')):
        L.shape(rect(x, y, w, h), b, 0.5, grain=0, line=0.38)
        L.shape(rect(x + w - 2.6, y + 0.8, 2.5, h - 1.6), 'paper', 0.7, line=0.2)
        L.stroke(f'M{x + 3} {y + .5}V{y + h - .4}', 'brass', 0.8, 0.5, 0.8)
