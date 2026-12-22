"""WILD: what lives in the sky and the sea. Every picture is a box of 120 x 70 units and looks to the right.
WILD is their order on img/wild.webp and must match KINDS in js/wild.js."""

from house import lantern_hanging
from things import *

WILD = 'gull_up gull_mid gull_down gull_sit fish dolphin turtle sail leaf_a leaf_b pigeon pigeon_peck pigeon_up pigeon_down buoy buoy_lit'.split()


def wild(n):
    return thing('w_' + n, 120, 70, None, False, 6, 1.1)


# ---------- gulls: the wing is the only difference between the three that fly ----------
WINGS = {
    'up': ('M53 37Q47 22 33 7Q55 11 65 24Q71 31 70 38Z', 'M33 7Q55 11 58 16Q47 15 40 15Z', (5, -1)),
    'mid': ('M53 39Q38 34 14 31Q40 23 61 29Q70 32 70 39Z', 'M14 31Q26 26.500 36 26Q32 30 33 33.500Q24 31.500 14 31Z', (6, -3)),
    'down': ('M54 37Q50 52 38 66Q60 59 68 46Q72 40 70 36Z', 'M38 66Q50 62 56 57Q49 57 46.500 55Q43 61 38 66Z', (6, -1)),
}


def gull(L, wing):
    d, tip, far = WINGS[wing]
    L.shape(shift(d, *far), 'steel', 0.42, line=0.4)
    L.shape('M44 37L27 35.500Q25 38 28 41.500L46 44Z', 'cloud', 0.6)
    L.shape('M40 40Q46 33.500 58 33.500Q71 33 80 36Q82 41 76 43.500Q66 47.500 54 46Q46 45 40 40Z', 'cloud', 0.78, form='dome')
    L.shape('M85.500 35.600L94.500 38.200Q94 40.400 90.500 40.200L85 39.800Z', 'yellow', 0.6, line=0.4)
    L.shape(oval(81, 36.6, 6.4, 5.8), 'cloud', 0.9, form='dome')
    L.shape(oval(83.4, 35.6, 1, 1.2), 'ink', 0.1, line=0)
    L.shape(d, 'steel', 0.72, line=0.45)
    L.shape(tip, 'ink', 0.45, line=0.3)


for w in WINGS:
    wild('gull_' + w)(lambda L, w=w: gull(L, w))


@wild('gull_sit')
def _(L):
    for x in (55, 60):
        L.stroke(f'M{x} 55V68M{x} 68H{x + 5}', 'orange', 0.5, 1.4, 1, False)
    L.shape('M38 51L24 56Q27 58.500 40 57Z', 'ink', 0.4, line=0.4)
    L.shape('M36 53Q40 40 56 37Q63 34 64 27Q74 25 76 33Q78 45 70 53Q60 61 46 58Q39 57 36 53Z', 'cloud', 0.76, form='dome')
    L.shape(oval(69.5, 27, 7, 6.6), 'cloud', 0.92, form='dome', line=0)
    L.shape('M75.600 25.500L84.500 28.500Q84 31 80.500 30.700L75.500 30.200Z', 'yellow', 0.6, line=0.4)
    L.shape(oval(72.4, 25.8, 1.1, 1.3), 'ink', 0.1, line=0)
    L.shape('M36 53Q42 41 56 41Q65 42 66 48Q56 56 36 56Z', 'steel', 0.7, line=0.45)


@wild('fish')
def _(L):
    L.shape('M44 36L29 25Q33 36 29 47Z', 'blue', 0.5)
    L.shape('M60 28Q66 19 76 22L74 29Z', 'blue', 0.45)
    L.shape('M41 36Q54 24.500 73 27.500Q87 31 92 37Q84 46 68 47.500Q52 47 41 36Z', 'blue', 0.66, form='roll')
    L.shape('M46 39Q60 43 88 39.500Q80 46 67 46.800Q54 46 46 39Z', 'cloud', 0.75, line=0)
    L.stroke('M76 30Q72 37 76 44', 'blue', 0.15, 0.8, 0.8)
    L.shape(oval(83.5, 34.6, 2, 2.1), 'cream', 0.95, line=0.3)
    L.shape(oval(84, 34.7, 1, 1.1), 'ink', 0.1, line=0)


@wild('dolphin')
def _(L):
    L.shape('M20 48Q11 47 5 38Q17 37 25 44Q22 54 11 61Q22 63 30 52Z', 'steel', 0.4)
    L.shape('M52 20Q50 9 40 4Q58 5 69 18Z', 'steel', 0.42)
    L.shape(
        'M19 49Q32 25 58 18Q84 13 98 27Q104 29.500 113 34Q114.500 37 109 38.500Q98 42 84 41Q56 38 26 52Z',
        'steel',
        0.6,
        form='dome',
    )
    L.shape('M40 42.500Q62 33 88 34.500Q100 36.500 111 36.200Q104 41 86 41Q62 38.500 40 42.500Z', 'cloud', 0.7, line=0)
    L.shape('M80 38Q75 51 62 57Q64 46 69 37Z', 'steel', 0.42)
    L.stroke('M112 36Q104 36.800 98 33.500', 'steel', 0.05, 0.6, 0.9)
    L.shape(oval(92.5, 29.6, 1.5, 1.6), 'ink', 0.08, line=0)
    L.stroke('M46 25Q62 18.500 82 18.500', 'steel', 1, 1.4, 0.6)


@wild('turtle')
def _(L):
    L.shape('M36 44Q26 52 17 53Q20 43 32 39Z', 'sage', 0.4)
    L.shape('M85 40Q94 27 104 30Q111 34 107 40Q99 46 86 45Z', 'sage', 0.6, form='dome')
    L.shape(oval(101.5, 34.4, 1.4, 1.6), 'ink', 0.1, line=0)
    L.stroke('M108 38.500Q104 40.500 101 40', 'sage', 0.05, 0.5, 0.8)
    L.shape('M28 44Q34 20 60 18Q86 20 92 44Q60 53 28 44Z', 'green', 0.55, form='dome')
    for d in ('M50 27L70 27L76 37L60 43L44 37Z', 'M50 27L42 24M70 27L78 24.500M76 37L90 41M44 37L30 41M60 43V48.500'):
        L.stroke(d, 'green', 0.1, 1, 0.75, False)
    L.shape('M27.500 43.500Q60 52.500 92.500 43.500L91 47.500Q60 55.500 30 47.500Z', 'yellow', 0.5, line=0.4)
    L.shape('M74 47Q80 61 95 66Q95 53 86 45Z', 'sage', 0.52)


@wild('sail')
def _(L):
    """a small boat seen from far away: little detail, clear shape"""
    L.stroke('M59 5V56', 'walnut', 0.4, 1.8, 1, False)
    L.shape('M57 8V50H31Q46 32 57 8Z', 'linen', 0.72, line=0.4, folds=[('M36 44Q46 41 56 43', 2, -0.18)])
    L.shape('M61.500 13Q77 30 82 50H61.500Z', 'red_cloth', 0.72, line=0.4)
    L.shape('M59 5L70 7.500L59 10.500Z', 'teal', 0.6, line=0.3)
    L.shape('M27 55H91Q88 65 81 67H40Q31 65 27 55Z', 'cream', 0.62, form='roll', line=0.45)
    L.shape('M29.500 60H89.500Q86 66 81 67H40Q33 66 29.500 60Z', 'teal', 0.5, line=0.3)
    L.shape(oval(33, 48.5, 2.8, 3.6), 'lampshade', 0.8, line=0.4)
    L.stroke('M33 52V56', 'ink', 0.4, 0.9, 1, False)


# ---------- pigeons: on the squares of the towns ----------
def pigeon(L, head, wing=None):
    hx, hy = head
    if not wing:
        for x in (56, 63):
            L.stroke(f'M{x} 56V67M{x} 67H{x + 5}M{x} 67H{x - 3}', 'radish', 0.5, 1.5, 1, False)
    L.shape('M40 50L20 57Q22 61 42 57Z', 'slate', 0.4, line=0.45)
    L.shape(f'M36 53Q40 40 56 39Q{hx - 6} 38 {hx - 6} {hy + 1}L{hx + 6} {hy + 3}Q{hx + 8} 48 70 54Q60 62 46 59Q38 58 36 53Z', 'slate', 0.7, form='dome')
    L.shape(f'M{hx - 6} {hy + 5}Q{hx} {hy + 9} {hx + 6.4} {hy + 5}Q{hx + 8} 44 {hx + 3} 47Q{hx - 5} 46 {hx - 7} 41Z', 'gem', 0.5, line=0, a=0.8)
    L.shape(f'M{hx + 5} {hy - 0.6}L{hx + 12} {hy + 2.4}L{hx + 5} {hy + 3.400}Z', 'ink', 0.6, line=0.4)
    L.shape(oval(hx, hy, 6.4, 6), 'slate', 0.56, form='dome')
    L.shape(oval(hx + 2.4, hy - 0.8, 1.7, 1.7), 'orange', 0.6, line=0.3)
    L.shape(oval(hx + 2.4, hy - 0.8, 0.8, 0.8), 'ink', 0.1, line=0)
    if wing:
        L.shape(wing, 'slate', 0.8, line=0.5)
    else:
        L.shape('M35 53Q42 42 56 43Q65 45 65 50Q55 58 35 57Z', 'slate', 0.82, line=0.45)
        for x in (44, 51):
            L.stroke(f'M{x} 46Q{x - 1} 52 {x - 5} 56', 'ink', 0.3, 2, 0.8)


wild('pigeon')(lambda L: pigeon(L, (71, 30)))
wild('pigeon_peck')(lambda L: pigeon(L, (78, 52)))
wild('pigeon_up')(lambda L: pigeon(L, (74, 34), 'M50 46Q42 26 30 8Q52 14 62 30Q68 38 66 46Z'))
wild('pigeon_down')(lambda L: pigeon(L, (74, 34), 'M50 44Q42 58 28 68Q54 68 64 56Q69 49 66 43Z'))


# ---------- a leaf that lies on the water; drawn small, so it is painted large ----------
for n, m, v in (('leaf_a', 'leaf_green', 0.66), ('leaf_b', 'orange', 0.6)):

    def _(L, m=m, v=v):
        L.shape('M20 40Q40 14 74 18Q98 22 108 36Q92 54 64 56Q36 56 20 40Z', m, v, form='dome', line=0.9)
        L.stroke('M8 44Q46 36 102 36', m, 0.12, 2, 0.8)
        for x in (44, 60, 76):
            L.stroke(f'M{x} 38Q{x + 8} 30 {x + 14} 26M{x} 38Q{x + 8} 44 {x + 14} 48', m, 0.2, 1.1, 0.6)
        L.glow('M40 28Q62 20 84 26Q66 28 40 34Z', 3, 0.4)

    wild(n)(_)


# ---------- the lantern buoy: where the boat will come to rest. Its lamp burns when that is at a quay ----------
def buoy(L, lit):
    x = 60
    for q in (-1, 1):  # three iron legs carry the lamp
        bent(L, f'M{x + q * 10} 45Q{x + q * 7} 36 {x + q * 5.4} 27', 'iron', 2, 0.5)
    bent(L, f'M{x - 7.4} 36H{x + 7.4}', 'iron', 1.5, 0.55)
    bent(L, f'M{x} 7Q{x - 4} 3 {x} 1.600Q{x + 4} 3 {x} 7', 'iron', 1.3, 0.55)
    lantern_hanging(L, x, 19)
    if not lit:  # empty glass: the sky shows in it
        L.shape(f'M{x - 5.6} 12.600H{x + 5.6}Q{x + 7.4} 20.500 {x + 4} 27H{x - 4}Q{x - 7.4} 20.500 {x - 5.6} 12.600Z', 'steel', 0.86, form='dome', line=0)
        L.glow(oval(x + 2.4, 17.4, 1.4, 3.6), 0.8, 0.7, '#ffffff')
        for q in (-3, 3):
            L.stroke(f'M{x + q} 12Q{x + q * 1.4} 21 {x + q * 0.8} 28', 'ink', 0.3, 0.8, 1, False)
    if lit:
        L.shape(f'M{x - 4.6} 13H{x + 4.6}Q{x + 6} 20 {x + 3.2} 26H{x - 3.2}Q{x - 6} 20 {x - 4.6} 13Z', 'yellow', 0.95, form='dome', line=0)
        L.glow(oval(x, 20, 3, 5), 1.4, 0.95, '#fffbe6')
    d = f'M{x - 15} 47Q{x - 15} 43.500 {x - 11} 43.500H{x + 11}Q{x + 15} 43.500 {x + 15} 47L{x + 11} 63Q{x} 69 {x - 11} 63Z'
    L.shape(d, 'red_cloth', 0.6, form='column', line=0.8)
    k = L.mask(d)
    L.shape(f'M{x - 16} 50Q{x} 54 {x + 16} 50V56.500Q{x} 60.500 {x - 16} 56.500Z', 'cloud', 0.86, form='column', line=0.45, clip=k)
    L.glow(f'M{x + 6} 45H{x + 10}L{x + 7.6} 62H{x + 4.4}Z', 1.2, 0.35, clip=k)
    plank(L, x - 13, 42, 26, 4, 'oak', 0.62, veins=False, line=0.6)


wild('buoy')(lambda L: buoy(L, False))
wild('buoy_lit')(lambda L: buoy(L, True))
