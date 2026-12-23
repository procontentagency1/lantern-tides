"""WILD: what lives in the sky and the sea. Every picture is a box of 120 x 70 units and looks to the right.
WILD is their order on img/wild.webp and must match KINDS in js/wild.js."""

from house import lantern_hanging
from things import *

WILD = 'gull_up gull_mid gull_down gull_sit fish dolphin turtle sail leaf_a leaf_b pigeon pigeon_peck pigeon_up pigeon_down buoy buoy_lit'.split()


def wild(n):
    return thing('w_' + n, 120, 70, None, False, 6, 1.1)


# ---------- gulls: the wing is the only difference between the three that fly ----------
WINGS = {
    'up': ('M54 38L51.600 32.600L46.400 30.400L47 26L41.600 23.600L42 19L36.400 15.600L37.600 12.400L31 6L41 8L51 12.600L60 19.600L66.600 27L71 37.600Z', 'M31 6L41 8L51 12.600L56 16.400L42 19L36.400 15.600L37.600 12.400Z', (5, -1)),
    'mid': ('M54 40L47.600 38.200L44.600 39.400L39 36L35 36.800L30 33.800L25 34L12 30.400L24 27L36 24.800L48 25.600L60 28L68 31.600L71 39Z', 'M12 30.400L24 27L36 24.800L34 29L35 36.800L30 33.800L25 34Z', (6, -3)),
    'down': ('M53.600 36L51.400 44L47.600 47L47.800 51.600L43.600 54L43.800 58.400L40 60.600L36.600 67.400L47 64.600L57 58.600L65 50L70.600 40L70 35.600Z', 'M36.600 67.400L47 64.600L55.600 59.600L50 56.600L43.600 54L43.800 58.400L40 60.600Z', (6, -1)),
}


def gull(L, wing):
    d, tip, far = WINGS[wing]
    d, tip = hewn(d, 0.08, 0.2, 2), hewn(tip, 0.08, 0.2, 2)
    L.shape([q + np.float32(far) for q in d], 'steel', 0.42, line=0.4)
    L.shape(hewn('M45 36.600L33 35.400L25 34L27.400 37L24 38.600L28 40.200L26.600 42.800L36 42.600L46 44.400Z', 0.08, 0.26, 3), 'cloud', 0.6)
    L.shape(hewn('M39 39.600L46 35L56 32.800L66 33.400L74 32L81 34.600L82 39.600L77.600 42.600L74.600 46L68 45.800L60 47.400L50 45.400Z', 0.08, 0.26, 3), 'cloud', 0.78, form='dome')
    L.shape(hewn('M85.500 35.200L92 36.200L95.400 38.600L94.200 41L91.600 40L85 40Z', 0.08, 0.26, 3), 'yellow', 0.6, line=0.4)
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
    L.shape(hewn('M39 50.600L28 53L21 57L27 57L25 59.400L33 58.400L41 57.600Z', 0.08, 0.26, 3), 'ink', 0.4, line=0.4)
    L.shape(hewn('M35.600 53.600L39 46L46 40.600L56 37.400L61 33.600L63.600 27L70 25.600L76 29.600L76.400 36L78.400 38.400L76.200 42L76 47L71 51.600L68.600 56L60 57.800L55 60L46 58.200Z', 0.08, 0.26, 3), 'cloud', 0.76, form='dome')
    L.shape(oval(69.5, 27, 7, 6.6), 'cloud', 0.92, form='dome', line=0)
    L.shape('M75.600 25.500L84.500 28.500Q84 31 80.500 30.700L75.500 30.200Z', 'yellow', 0.6, line=0.4)
    L.shape(oval(72.4, 25.8, 1.1, 1.3), 'ink', 0.1, line=0)
    L.shape(hewn('M31.600 57L37 50L44 43.600L53 40.400L62 41.600L67 46.600L64 51L58.600 52.600L56.600 55L50.600 54.600L47.600 57.200L41 56.200L38 58.200Z', 0.08, 0.26, 3), 'steel', 0.7, line=0.45)


@wild('fish')
def _(L):
    L.shape(hewn('M45 36L36 28.600L27 23.600L30 30L33.600 36L30 41.600L26.600 48.600L36 43.600Z', 0.08, 0.26, 3), 'blue', 0.5)
    L.shape(hewn('M58 28.600L62 22.600L66.600 19L68 21.400L72.600 20.600L73 23L77.600 24L75 29.600Z', 0.08, 0.26, 3), 'blue', 0.45)
    L.shape(hewn('M40 36L49 30.600L59 27L70 26.600L80 29.600L87 32.600L93 36.600L89.600 38.600L90.600 40.600L83 44.400L74 47.600L63 47.200L52 42.400Z', 0.08, 0.26, 3), 'blue', 0.66, form='roll')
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
    L.shape(hewn('M37 44L28.600 48.600L25 52.600L15.600 54.600L18.600 47.600L24 42L32 38.600Z', 0.08, 0.26, 3), 'sage', 0.4)
    L.shape(hewn('M84 40L89 33.600L95.600 30.600L99 28L105 29.400L109 33L110.400 37L107 39L107.600 41.600L101 43.600L94 44L86 46Z', 0.08, 0.26, 3), 'sage', 0.6, form='dome')
    L.shape(oval(101.5, 34.4, 1.4, 1.6), 'ink', 0.1, line=0)
    L.stroke('M108 38.500Q104 40.500 101 40', 'sage', 0.05, 0.5, 0.8)
    L.shape(hewn('M27 44.600L31 34L38 26.600L43.600 21.600L53 19.400L60 16.600L68 19L77 21.600L82.600 27L88.600 34L93 44.600L78 47.600L60 48.800L42 47.600Z', 0.08, 0.2, 3), 'green', 0.55, form='dome')
    for d in ('M50 27L70 27L76 37L60 43L44 37Z', 'M50 27L42 24M70 27L78 24.500M76 37L90 41M44 37L30 41M60 43V48.500'):
        L.stroke(d, 'green', 0.1, 1, 0.75, False)
    L.shape('M27.500 43.500Q60 52.500 92.500 43.500L91 47.500Q60 55.500 30 47.500Z', 'yellow', 0.5, line=0.4)
    L.shape(hewn('M73 47L76.600 55L83.600 61L87.600 65.600L97 67.600L95.600 60.600L92.600 53L86 45Z', 0.08, 0.26, 3), 'sage', 0.52)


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
    L.shape(hewn('M41 49.600L29 53L17.600 57L24 58L20.600 60.600L31 60L43 57.600Z', 0.08, 0.26, 3), 'slate', 0.4, line=0.45)
    d = hewn(f'M35.600 53.600L40 45.600L47 40.600L56 38.800Q{hx - 6} 38 {hx - 6} {hy + 1}L{hx + 6} {hy + 3}Q{hx + 9} 46 72 52L68.600 57L60 59L54 61L46 59.200Z', 0.12, 0.26, 3)
    L.shape(d, 'slate', 0.7, form='dome')
    L.shape(f'M{hx - 6} {hy + 5}Q{hx} {hy + 9} {hx + 6.4} {hy + 5}Q{hx + 8} 44 {hx + 3} 47Q{hx - 5} 46 {hx - 7} 41Z', 'gem', 0.5, line=0, a=0.8, clip=L.mask(d))
    L.shape(f'M{hx + 5} {hy - 0.6}L{hx + 12} {hy + 2.4}L{hx + 5} {hy + 3.400}Z', 'ink', 0.6, line=0.4)
    L.shape(oval(hx, hy, 6.4, 6), 'slate', 0.56, form='dome')
    L.shape(oval(hx + 2.4, hy - 0.8, 1.7, 1.7), 'orange', 0.6, line=0.3)
    L.shape(oval(hx + 2.4, hy - 0.8, 0.8, 0.8), 'ink', 0.1, line=0)
    if wing:
        L.shape(wing, 'slate', 0.8, line=0.5)
    else:
        L.shape(hewn('M29.600 58L36 51.600L43 44.600L54 42.400L62 44.600L66 49.600L61.600 53L57 53.600L54 56.600L48 56L44 58.600L38 57.400Z', 0.08, 0.26, 3), 'slate', 0.82, line=0.45)
        for x in (44, 51):
            L.stroke(f'M{x} 46Q{x - 1} 52 {x - 5} 56', 'ink', 0.3, 2, 0.8)


wild('pigeon')(lambda L: pigeon(L, (71, 30)))
wild('pigeon_peck')(lambda L: pigeon(L, (78, 52)))
wild('pigeon_up')(lambda L: pigeon(L, (74, 34), hewn('M51 47L48.600 39L43.600 35.600L43.600 30L38.600 26.600L38 20L33 16L28.600 6.600L41 10.600L52 18L61 28L66.600 37L67 46Z', 0.08, 0.2, 2)))
wild('pigeon_down')(lambda L: pigeon(L, (74, 34), hewn('M50 43L47.600 50.600L42.600 53.600L41.600 58L36 60.600L34 64.600L25.600 68.600L39 68.400L52 65.600L62 58L67.600 48.600L66 42Z', 0.08, 0.2, 2)))


# ---------- a leaf that lies on the water; drawn small, so it is painted large ----------
for n, m, v in (('leaf_a', 'leaf_green', 0.66), ('leaf_b', 'orange', 0.6)):

    def _(L, m=m, v=v):
        L.shape(hewn('M19 41L27 34L31 27L42 23.600L48 18.600L60 19.600L71 15.600L80 20L92 22L97 28L109 36L99 41L94 48L82 48.600L75 54.600L63 53.600L51 57L43 51.600L31 50Z', 0.1, 0.3, 3), m, v, form='dome', line=0.9)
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
