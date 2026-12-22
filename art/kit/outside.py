"""OUTSIDE: what the game adds to the cut-out boat and harbour. Salma's stall, the tarp over the kitchen, the crate on the quay, and boards over a window."""

from things import *


@thing('o_crate', 52, 40, (26, 39, 24, 2), False, seed=3)
def _(L):
    L.shape(rect(4, 6, 44, 32), 'walnut', 0.16, line=0.3)
    for i in range(3):
        plank(L, 3, 9.4 + i * 9.8, 46, 9.2, 'oak', 0.46 + 0.05 * (i % 2))
    for x in (2, 44):
        plank(L, x, 8, 6, 31, 'oak', 0.6)
        [L.shape(oval(x + 3, 14 + i * 9.8, 0.8, 0.8), 'iron', 0.55, line=0.2) for i in range(3)]
    L.shape('M3 1.6H49L51 6H1Z', 'oak_light', 0.74, grain=0, reach=18, line=0.35)
    plank(L, 1, 5.4, 50, 4, 'oak', 0.6, veins=False)
    note = (-4, 26, 24)
    L.shade(rect(14.6, 17.6, 21, 15), 1, 0.4)
    L.shape(rect(16, 16, 20, 14.4), 'paper', 0.66, line=0.35, turn=note)
    L.shape('M19 25Q23 18.6 28 22Q31.6 21.4 33 18Q34 27 27 27.4Q21.6 28 19 25Z', 'blue', 0.56, line=0.3, turn=note)
    L.shape(oval(26, 17, 0.9, 0.9), 'red_cloth', 0.6, line=0.2)


@thing('o_tarp', 275, 158, None, False, seed=5)
def _(L):
    F = []
    for x in (26, 68, 112, 158, 204, 246):
        F += [(f'M{x} 33Q{x - 7} 90 {x + 2} 150', 7, -0.2), (f'M{x + 13} 34Q{x + 9} 90 {x + 15} 148', 6, 0.2)]
    d = 'M4 30Q70 34 138 30Q206 26 271 30L273 148Q252 157 232 149Q210 143 186 151Q163 158 140 152Q116 145 92 150Q70 157 48 152Q24 145 2 149Z'
    L.shape(d, 'canvas', 0.56, folds=F, grain=88, reach=20, mottle=0.07)
    L.stroke(
        'M4 145Q24 141 48 148Q70 153 92 146Q116 141 140 148Q163 154 186 147Q210 139 232 145Q252 153 271 144',
        'canvas',
        0.1,
        0.5,
        0.5,
        False,
    )
    L.shade(rect(4, 28, 268, 7), 2.4, 0.5)
    for x, y, m in ((196, 96, 'blue'), (40, 112, 'red_cloth')):  # old repairs
        L.shape(rect(x, y, 24, 19), m, 0.52, line=0.4, turn=(-6, x, y), grain=88)
        for i in range(6):
            L.stroke(f'M{x + 1 + i * 4.4} {y - 1.4 - i * 0.4}V{y + 1.6 - i * 0.4}', 'linen', 0.8, 0.6, 0.9, False)
            L.stroke(f'M{x + 3 + i * 4.4} {y + 17.6 - i * 0.4}V{y + 20.4 - i * 0.4}', 'linen', 0.8, 0.6, 0.9, False)
    plank(L, 1, 24, 273, 7, 'walnut', 0.54)
    for x in range(14, 270, 41):
        L.stroke(f'M{x} 23V35', 'rope', 0.05, 4.2, 1, False)
        L.stroke(f'M{x} 23V35', 'rope', 0.66, 3, 1, False)
        L.shape(oval(x, 37, 2.2, 2.2), 'brass', 0.6, line=0.4)
    t = (-3, 138, 92)
    L.shade(rect(108, 74, 58, 40), 2, 0.4)
    L.shape(rect(110, 72, 56, 37), 'paper', 0.64, turn=t, grain=0)
    bent(L, 'M125 101L146 84', 'oak', 3.4, 0.55)
    L.shape('M141.6 77.4L153.6 89.4L157.4 85.4L145.4 73.4Z', 'steel', 0.62, line=0.45)
    L.shape(oval(138, 75.6, 1.8, 1.8), 'red_cloth', 0.6, form='dome', line=0.3)


@thing('o_boards', 275, 158, None, False, seed=6)
def _(L):
    """over the picture of the kitchen front: a dark window behind three boards, and cracks"""
    k = L.mask(rect(41, 46, 129, 79))
    L.shape(rect(36, 40, 142, 90), 'ink', 0.3, line=0, clip=k, a=0.8)
    for d in ('M44 48L66 78L58 90', 'M66 78L74 82', 'M150 52L134 74L138 84', 'M100 122L108 104'):
        L.stroke(d, 'sky', 1, 0.7, 0.7)
    for x0, y0, x1, y1, v in ((34, 54, 180, 74, 0.52), (33, 116, 181, 98, 0.44), (37, 87, 178, 85, 0.6)):
        a = math.degrees(math.atan2(y1 - y0, x1 - x0))
        w = math.hypot(x1 - x0, y1 - y0)
        turn = (a, x0, y0)
        L.shade(f'M{x0 - 2} {y0 + 3}L{x1 - 2} {y1 + 3}L{x1 - 2} {y1 + 10}L{x0 - 2} {y0 + 10}Z', 2, 0.5)
        L.shape(
            f'M{x0} {y0 - 6}H{x0 + w - 3}L{x0 + w} {y0 - 2}L{x0 + w - 4} {y0 + 1}L{x0 + w} {y0 + 6}H{x0 + 2}L{x0 + 4} {y0 + 1}L{x0} {y0 - 1}Z',
            'oak_light',
            v,
            grain=-a,
            reach=22,
            turn=turn,
        )
        for t in (0.04, 0.95):
            for s in (-2.6, 2.6):
                L.shape(oval(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + s, 1.1, 1.1), 'iron', 0.6, line=0.25)
        L.stroke(
            f'M{x0 + 14} {y0 + (y1 - y0) * 0.1:.2f}L{x0 + w * 0.6:.2f} {y0 + (y1 - y0) * 0.6:.2f}', 'oak_light', 0.08, 0.4, 0.6
        )
    for d in ('M12 72L17 81L13 88L18 96', 'M196 118L191 126L196 133', 'M14 126L20 131L17 139'):
        L.stroke(d, 'walnut', 0.1, 0.8, 0.8)


def stall(L, open_):
    for x, v in ((12, 0.46), (153, 0.4)):
        plank(L, x, 46, 7, 119, 'walnut', v)
    if open_:
        L.shape(rect(19, 52, 134, 72), 'cream', 0.42, line=0.3, grain=0, reach=20)
        L.shade(rect(19, 50, 134, 14), 5, 0.5)
        L.glow(oval(86, 84, 60, 34), 14, 0.35)
        for i in range(4):
            L.shade(rect(28 + i * 13, 89, 11, 2), 1, 0.4)
        plank(L, 25, 90, 58, 4.4, 'oak', 0.56, veins=False)
        for i, (m, c) in enumerate((('red_cloth', None), ('yellow', 'blue'), ('leaf_green', None), ('cream', 'red_cloth'))):
            jar(L, 29 + i * 13, 90, 10, 14 - (i % 2) * 2, m, c)
        [plank(L, x, 94, 3, 6, 'walnut', 0.4, veins=False) for x in (32, 74)]
        L.shape('M95 104H135L133 118Q132 122 128 122H102Q98 122 97 118Z', 'iron', 0.5, form='column', grain=90)
        [
            bent(L, d, 'ink', 1.8, 0.6)
            for d in ('M96 108Q90 106 91 110Q91.6 113 97 112.4', 'M134 108Q140 106 139 110Q138.4 113 133 112.4')
        ]
        L.shape(oval(115, 103.6, 21, 3.4), 'iron', 0.72, line=0.45)
        L.shape(oval(115, 104, 18, 2.4), 'orange', 0.56, line=0.25)
        for x, y, m in ((106, 104, 'leaf_green'), (114, 104.8, 'cream'), (123, 103.8, 'radish')):
            L.shape(oval(x, y, 2.6, 1.1), m, 0.66, line=0.2)
        for d in ('M106 98Q102 93 106 88T106 79', 'M116 98Q112 92 116 86T116 77', 'M126 98Q122 93 126 89'):
            L.stroke(d, 'cloud', 1, 2, 0.5)
        for x in (43, 63):
            L.shape(
                f'M{x - 9} 115H{x + 9}Q{x + 8} 121 {x + 4} 121.600H{x - 4}Q{x - 8} 121 {x - 9} 115Z',
                'blue',
                0.52,
                form='column',
                line=0.4,
            )
            L.shape(oval(x, 115, 9, 2), 'glaze', 0.76, line=0.35)
            L.shape(oval(x, 115.2, 7.2, 1.4), 'orange' if x < 50 else 'lettuce', 0.6, line=0.15)
        for i in range(9):
            plank(L, 11 + i * 16.7, 127, 16.7, 38, 'panelling', 0.46 + 0.05 * (i % 2))
        L.shade(rect(11, 127, 150, 6), 2, 0.55)
        L.shape('M9 119.600H163L166 124H6Z', 'oak_light', 0.76, grain=0, reach=24, line=0.35)
        plank(L, 6, 123.4, 160, 5.4, 'oak', 0.58)
        sign = 144
        for x in (40, 86, 132):
            L.stroke(f'M{x} 54V63', 'ink', 0.4, 0.9, 1, False)
            L.glow(oval(x, 71, 14, 14), 7, 0.35)
            L.shape(oval(x, 71, 6.4, 7.6), 'lampshade', 0.86, line=0.45, form='dome')
            [
                L.stroke(f'M{x - q} {y}Q{x} {y + 1.6} {x + q} {y}', 'orange', 0.4, 0.5, 0.7, False)
                for y, q in ((67, 5), (71, 6), (75, 5))
            ]
            [plank(L, x - 2.6, y, 5.2, 1.8, 'walnut', 0.5, veins=False, line=0.3) for y in (62.6, 77.6)]
    else:
        for i in range(10):
            plank(L, 16, 60 + i * 10.4, 140, 10, 'oak', 0.4 + 0.05 * (i % 2))
        L.shade(rect(16, 56, 140, 12), 4, 0.55)
        for x0, y0, x1, y1 in ((24, 74, 148, 154), (24, 154, 148, 74)):
            a = math.degrees(math.atan2(y1 - y0, x1 - x0))
            w = math.hypot(x1 - x0, y1 - y0)
            L.shade(f'M{x0 - 2} {y0 + 3}L{x1 - 2} {y1 + 3}V{y1 + 9}L{x0 - 2} {y0 + 9}Z', 2, 0.4)
            L.shape(rect(x0, y0 - 5, w, 10), 'walnut', 0.52, grain=-a, reach=20, turn=(a, x0, y0))
        sign = 113
    L.shade(rect(56, sign - 11, 56, 23), 1.6, 0.45)
    L.shape(
        f'M59 {sign - 13}H113L115 {sign - 10}V{sign + 8}L113 {sign + 11}H59L57 {sign + 8}V{sign - 10}Z',
        'oak_light',
        0.7,
        grain=0,
        reach=20,
    )
    L.write("Salma's", 86, sign + 3, 8.6, 'walnut', 0.1)
    [L.shape(oval(x, sign - 1, 1.1, 1.1), 'brass', 0.6, line=0.25) for x in (61, 111)]
    for i in range(8):
        x, m = 5 + i * 20.2, 'teal' if i % 2 else 'linen'
        a, b = x + (86 - x) * 0.1, x + 20.2 + (86 - x - 20.2) * 0.1
        L.shape(
            f'M{a:.2f} 22H{b:.2f}L{x + 20.2:.2f} 52Q{x + 19:.2f} 60 {x + 10.1:.2f} 60Q{x + 1.2:.2f} 60 {x:.2f} 52Z',
            m,
            0.6 if open_ else 0.5,
            grain=88,
            reach=12,
            folds=[(f'M{x + 1:.2f} 51Q{x + 10:.2f} 54 {x + 19:.2f} 51', 2.4, -0.2)],
        )
    L.glow('M60 24H150L160 44H62Z', 6, 0.16)
    plank(L, 9, 16, 154, 7.4, 'oak', 0.56)
    [L.shape(oval(x, 19.6, 4.6, 4.6), 'oak', 0.6, form='dome') for x in (9, 163)]


for o in (True, False):
    thing('o_stall_open' if o else 'o_stall_shut', 172, 168, (86, 165.6, 80, 3), False, seed=7)(lambda L, o=o: stall(L, o))


# heaps of puffs (x, y, radius), from the back to the front: 'w' white, 's' in shade. Flat like the clouds of the painted sky.
# The foot melts into the sky, so a cloud never ends in an edge
CLOUDS = {
    'cl4': dict(
        size=(214, 138),
        heaps=[
            ('w', [(126, 34, 17), (106, 50, 17), (146, 50, 18), (90, 70, 17), (126, 66, 28), (160, 74, 19), (64, 92, 14), (110, 92, 28), (150, 94, 26), (182, 98, 14)]),
            ('s', [(120, 60, 11), (136, 58, 9), (104, 72, 10), (152, 74, 10), (128, 78, 17), (88, 90, 12), (144, 92, 16), (108, 96, 18), (170, 98, 12), (128, 108, 26)]),
            ('w', [(46, 106, 12), (70, 104, 14), (96, 106, 13), (60, 118, 16), (88, 118, 15), (152, 108, 13), (172, 112, 12), (194, 112, 10), (160, 120, 15)]),
            ('s', [(28, 118, 9), (44, 120, 10), (64, 120, 11), (84, 122, 11), (108, 120, 14), (134, 120, 14), (156, 124, 11), (178, 122, 11), (198, 122, 8), (110, 130, 26), (60, 130, 16), (160, 132, 18)]),
        ],
    ),
    # near and large, for the lowest and fastest layer
    'cl6': dict(
        size=(380, 150),
        heaps=[
            ('w', [(150, 48, 26), (186, 40, 30), (222, 54, 27), (120, 70, 24), (256, 76, 24), (184, 76, 44), (92, 92, 20), (290, 96, 19), (228, 88, 34), (140, 92, 34)]),
            ('s', [(196, 60, 18), (166, 70, 17), (226, 78, 18), (190, 92, 28), (130, 96, 20), (256, 98, 19), (160, 112, 30), (222, 112, 30), (100, 108, 16), (286, 112, 14)]),
            ('w', [(60, 112, 17), (92, 116, 19), (124, 122, 19), (238, 120, 20), (268, 118, 19), (300, 118, 17), (326, 124, 13), (40, 124, 12)]),
            ('s', [(24, 136, 13), (48, 134, 19), (80, 134, 23), (116, 134, 26), (156, 134, 30), (200, 134, 30), (244, 134, 27), (284, 134, 23), (318, 136, 18), (346, 138, 13)]),
        ],
    ),
    # thin and high: drawn-out puffs
    'cl7': dict(
        size=(300, 44),
        flat=0.34,
        heaps=[
            ('w', [(40, 26, 22), (74, 22, 26), (108, 20, 24), (150, 24, 28), (190, 18, 24), (226, 22, 26), (262, 26, 20)]),
            ('s', [(60, 31, 18), (96, 29, 20), (140, 32, 24), (186, 28, 20), (222, 31, 20)]),
        ],
    ),
}  # fmt: skip


def cloud(L, heaps, flat=0.9):
    for kind, puffs in heaps:
        for x, y, r in puffs:
            L.shape(
                oval(x, y, r, r * flat),
                'high_cloud',
                0.98 if kind == 'w' else 0.08,
                g=0,
                line=0,
                texture=0.02,
                mottle=0.03,
                edge=0,
                shade=0,
            )
    foot = np.clip((L.h - 6 - (np.arange(L.H) / S - L.p)) / min(30, L.h * 0.22), 0, 1)
    L.a *= foot[:, None]


def bank():
    """a long bank of heaped clouds that stands on the horizon; its foot is hidden by the hills"""
    g, back, front = np.random.default_rng(5), [], []
    for i in range(46):
        x = 40 + i * 18
        top = 74 + 34 * np.sin(i * 0.41) + 16 * np.sin(i * 0.97 + 2)
        r = g.uniform(17, 31)
        back.append((x, top + r, r))
        front.append((x + 9, top + r + g.uniform(26, 44), r * 0.95))
    low = [(30 + i * 21, 150, 26) for i in range(41)]
    return dict(
        size=(900, 170),
        heaps=[
            ('w', back),
            ('s', [(x - 7, y + 9, r * 0.8) for x, y, r in back]),
            ('w', front),
            ('s', [(x - 5, y + 9, r * 0.84) for x, y, r in front] + low),
        ],
    )


CLOUDS['cl8'] = bank()

for n, q in CLOUDS.items():
    thing('o_' + n, *q['size'], None, False)(lambda L, q=q: cloud(L, q['heaps'], q.get('flat', 0.9)))


@thing('o_moon', 160, 160, None, False, seed=9)
def _(L):
    """large and quiet, with a shaded side; the glow around it comes from the game"""
    L.shape(oval(80, 80, 74, 74), 'moon', 0.74, g=0, line=0, edge=0.2, shade=0, grain=0, mottle=0.16, texture=0.1)
    for x, y, r in [
        (56, 52, 14),
        (96, 40, 9),
        (104, 78, 18),
        (64, 92, 11),
        (84, 118, 13),
        (118, 110, 7),
        (40, 78, 7),
        (76, 70, 5),
        (124, 58, 6),
        (52, 122, 8),
        (88, 16, 6),
    ]:
        L.shape(oval(x, y, r, r * 0.94), 'moon', 0.3, g=0, line=0, edge=0, shade=0, grain=0, mottle=0.1)
        L.shape(
            oval(x + r * 0.14, y + r * 0.16, r * 0.8, r * 0.74), 'moon', 0.44, g=0, line=0, edge=0, shade=0, grain=0, mottle=0.1
        )
    L.shade('M42 16Q4 40 6 84Q12 132 62 152Q24 118 24 78Q24 40 42 16Z', 7, 0.3, '#3b5aa8', clip=L.mask(oval(80, 80, 74, 74)))


def reeds(L, leaves, tails, white):
    """water plants near a shore. The foot melts into the water"""
    for x, h, lean, m, v in leaves:
        y = 146
        L.shape(
            f'M{x - 3.6} {y}Q{x - 2 + lean * 0.2} {y - h * 0.6} {x + lean} {y - h}Q{x + 3.4 + lean * 0.35} {y - h * 0.5} {x + 3.8} {y}Z',
            m,
            v,
            line=0.4,
            form='roll',
        )
    for x, h, lean in tails:
        a, b = x + lean, 146 - h
        L.stroke(f'M{x} 146Q{x + lean * 0.2} {146 - h * 0.6} {a} {b}', 'leaf_green', 0.5, 1.7, 1, False)
        if white:
            L.shape(
                f'M{a - 3.4} {b + 4}Q{a - 4.4} {b - 13} {a + 0.4} {b - 19}Q{a + 4.6} {b - 12} {a + 3.4} {b + 4}Z',
                'cloud',
                0.82,
                form='roll',
                line=0.4,
            )
        else:
            L.stroke(f'M{a} {b - 14}V{b - 27}', 'leaf_green', 0.6, 1.1, 1, False)
            L.shape(
                f'M{a - 3.7} {b + 2}V{b - 11}Q{a} {b - 18} {a + 3.7} {b - 11}V{b + 2}Q{a} {b + 7} {a - 3.7} {b + 2}Z',
                'terracotta',
                0.5,
                form='roll',
                line=0.45,
            )
    L.a *= np.clip((144 - (np.arange(L.H) / S - L.p)) / 22, 0, 1)[:, None]


thing('o_reeds1', 130, 150, None, False, seed=4)(
    lambda L: reeds(
        L,
        [
            (26, 66, -20, 'leaf_dark', 0.5),
            (104, 72, 20, 'leaf_dark', 0.5),
            (42, 98, -16, 'leaf_green', 0.4),
            (86, 92, 22, 'leaf_green', 0.45),
            (58, 82, -10, 'kelp', 0.6),
            (72, 104, 9, 'leaf_green', 0.6),
            (50, 54, -26, 'leaf_green', 0.62),
            (94, 50, 28, 'kelp', 0.66),
            (64, 60, 3, 'leaf_green', 0.7),
        ],
        [(48, 96, -6), (68, 118, 2), (84, 82, 9)],
        False,
    )
)
thing('o_reeds2', 130, 150, None, False, seed=5)(
    lambda L: reeds(
        L,
        [
            (34, 40, -22, 'leaf_green', 0.55),
            (96, 44, 24, 'leaf_green', 0.5),
            (52, 54, -13, 'leaf_dark', 0.6),
            (80, 58, 14, 'kelp', 0.6),
            (66, 46, 2, 'leaf_green', 0.7),
        ],
        [(46, 62, -5), (62, 88, -1), (76, 70, 5), (90, 48, 9)],
        True,
    )
)
