"""THE BOAT FROM OUTSIDE, built from the parts in house.py: seven room fronts, their roofs, hull, rails, ladder, wheel, flag, and vines.
python3 art/kit/boat.py out.png [name ...] paints some of them on one sheet, with the rooms behind their windows.
Every picture is a row in BOAT: name: (x0, y0, x1, y1), its corners. Rooms, roofs, and vines count from the upper left corner of the wall
(a room is 55 per cell wide and 158 high); hull, porch, and rails count in ship units. Doors stand where ROOMS in js/data.js says.
"""

import os, sys

from house import *

BOAT = {}


def part(n, x0, y0, x1, y1, seed=1, colour=1.2):
    def g(f):
        def paint():
            L = Board(x0, y0, x1, y1, seed)
            f(L)
            return L.done(colour)

        BOAT[n] = ((x0, y0, x1, y1), paint)
        return f

    return g


# ---------- the fronts ----------
@part('front_kitchen', 0, 0, 275, 158, 5)
def _(L):
    plaster(L, 275, 34, 158)
    stones(L, 0, 158, 275)
    corner(L, 275)
    skirt(L, 275)
    window(L, 40, 52, 126, 64, 5, 3)
    entrance(L, 207, 258, 111, (211, 48), 'oak', 'arch')
    lantern(L, 187, 64)
    log_pile(L, 52, 157, 8, 2)
    shrub(L, 146, 126, 40, 13, None, 20, 7.6)  # herbs on the ledge
    plank(L, 126, 122, 40, 8, 'terracotta', 0.56, line=0.7)
    pot(L, 192, 158, 17, 15)
    shrub(L, 192, 145, 24, 21, 'yellow', 22, 7.5)


@part('front_library', 0, 0, 275, 158, 6)
def _(L):
    plaster(L, 275, 34, 158, (246, 126, 24, 16))
    stones(L, 0, 158, 275)
    corner(L, 275)
    skirt(L, 275)
    window(L, 128, 52, 114, 62, 4, 2, 'oak', 'blue')
    entrance(L, 37, 97, 110, (91, 46), 'teal', 'round')
    lantern(L, 18, 66)
    # a bench to read on
    L.shade(rect(126, 143, 80, 14), 3, 0.42)
    for q in (134, 196):
        plank(L, q, 144, 5, 14, 'walnut', 0.5, line=0.6)
    plank(L, 128, 140, 80, 5, 'oak_light', 0.62, line=0.75)
    L.shape('M136 140Q134 134 140 133.6H164Q170 134 168 140Z', 'red_cloth', 0.56, form='roll', line=0.7)
    for i, (m, w) in enumerate((('blue', 17), ('yellow', 14), ('plum', 15))):
        plank(L, 184 - w / 2 + i * 0.7, 136 - i * 4, w, 4, m, 0.56, veins=False, line=0.55)
    pot(L, 238, 158, 24, 19)
    shrub(L, 238, 141, 42, 30, 'radish', 34, 9)


@part('front_bedroom', 0, 0, 275, 158, 7)
def _(L):
    plaster(L, 275, 34, 158, None)
    stones(L, 0, 158, 275)
    corner(L, 275)
    skirt(L, 275)
    window(L, 42, 52, 122, 62, 4, 3, 'oak', 'sage')
    entrance(L, 201, 247, 116, (205, 56), 'oak', 'panel', step=5)
    lantern(L, 262, 68, -1)
    flower_box(L, 50, 124, 106, 'radish', 5)
    pot(L, 186, 158, 14, 13, 'glaze')
    shrub(L, 186, 146, 20, 16, 'linen', 16, 6.5)


@part('front_workshop', 0, 0, 275, 158, 8)
def _(L):
    boards(L, 275, 34, 158, 'sage', 9.6, 0.52)
    stones(L, 0, 158, 275, 1, 9)
    corner(L, 275, 'walnut')
    skirt(L, 275)
    window(L, 36, 52, 118, 62, 4, 3, 'walnut')
    entrance(L, 202, 263, 110, (208, 46), 'red_cloth', 'round')
    lantern(L, 180, 66)
    barrel(L, 14, 157, 25, 33)
    crate(L, 48, 157, 34, 22)
    # a coil of rope on a peg, and boards that lean on the wall
    for i in range(5):
        bent(L, oval(172, 116, 9 - i * 0.7, 13 - i * 0.7), 'rope', 1.5, 0.45 + 0.06 * i)
    plank(L, 170.6, 100, 3, 5, 'walnut', 0.6, veins=False, line=0.6)
    for i in range(3):
        d = [np.float32([(100 + i * 9, 157), (105 + i * 9, 157), (118 + i * 8, 124 + i * 3), (113 + i * 8, 124 + i * 3)])]
        L.shade(f'M{96 + i * 9} 157L{110 + i * 8} 126H{114 + i * 8}L{101 + i * 9} 157Z', 1.6, 0.4)
        L.shape(d, 'oak_light', 0.5 + 0.07 * i, grain=68, reach=14, line=0.7)


@part('front_storeroom', 0, 0, 165, 158, 9)
def _(L):
    plaster(L, 165, 34, 158, None)
    bricks(L, rect(0, 116, 165, 42), 0, 158, 165, 43, 'terracotta', 7, 14, 0.5)
    L.shade(rect(0, 113, 165, 5), 2, 0.3)
    plank(L, 0, 112, 165, 5, 'canvas', 0.6, veins=False, line=0.6)
    corner(L, 165, 'walnut')
    skirt(L, 165)
    round_window(L, 42, 76, 15)
    entrance(L, 95, 145, 110, (99, 48), 'oak', 'arch')
    lantern(L, 76, 64)
    crate(L, 12, 157, 32, 26)
    crate(L, 46, 157, 26, 20)
    crate(L, 20, 131, 25, 19)
    moss(L, 0, 157, 165, 0.7)


@part('front_greenhouse', -20, -72, 295, 158, 10)
def _(L):
    k = 'panelling'
    L.shape(rect(0, 8, 275, 150), 'walnut', 0.3, line=0)
    plank(L, 0, 0, 275, 24, k, 0.5, line=0.7)
    # tall windows between posts; the third is the door (70 to 111)
    for a, b in ((8, 66), (115, 163), (165, 213), (215, 267)):
        french(L, a, 24, b - a, 134, 3 if b - a > 50 else 2)
    french(L, 70, 49, 41, 109, 2, 3, 'oak')
    plank(L, 66, 40, 49, 9, 'oak', 0.6, line=0.7)
    glazing(L, rect(70, 27, 41, 12), 70, 27, 41, 12)
    knob(L, 73, 106, 2.2)
    for a in (0, 66, 111, 162, 212, 267):
        L.shade(rect(a - 3, 24, 6, 134), 2, 0.4)
        plank(L, a, 22, 8 if a in (0, 267) else 4.4, 136, k, 0.5 if a < 200 else 0.62, line=0.7)
    # the glass roof: rafters, panes with the sky in them, a cresting along the ridge
    roof = 'M-12 2L10 -46H265L287 2Z'
    L.shape(roof, 'teal', 0.6, line=0)
    m = L.mask(roof)
    L.cut(roof)
    L.veil(roof, '#7cc4cc', 0.5)
    for q, t, a in ((-6, 16, 0.4), (30, 6, 0.3), (74, 22, 0.34), (138, 8, 0.4), (172, 18, 0.26), (228, 12, 0.42), (252, 4, 0.3)):
        L.veil(f'M{q + 26} -46H{q + 26 + t}L{q + t} 2H{q}Z', '#f2fcf4', a, 0.8, m)
    L.veil(rect(-12, -46, 300, 10), '#2a6272', 0.3, 5, m)
    for q in (-28,):
        plank(L, -2 - (q + 46) * 0.0, q + 4, 279, 2.6, k, 0.7, veins=False, line=0.5)
    for i in range(8):
        t = i / 7
        a, b = 10 + 255 * t, -12 + 299 * t
        L.shape(f'M{a - 1.7} -46H{a + 1.7}L{b + 2} 2H{b - 2}Z', k, 0.5 + 0.16 * t, line=0.65)
    L.shade(rect(-12, -1, 299, 6), 2, 0.4)
    plank(L, -15, -1, 305, 6.5, k, 0.62, veins=False, form='roll', line=0.8)
    plank(L, 6, -50, 263, 6, k, 0.66, veins=False, form='roll', line=0.8)
    for i in range(22):
        a = 14 + i * 11.7
        L.stroke(f'M{a - 4} -50Q{a} -60 {a + 4} -50', 'ink', 0.4, 1.5, 1, False)
        L.stroke(f'M{a - 4} -50Q{a} -60 {a + 4} -50', k, 0.7, 0.8, 1, False)
    for a in (8, 267):
        plank(L, a - 1.6, -62, 3.2, 14, k, 0.6, veins=False, line=0.6)
        L.shape(oval(a, -64, 3.6, 3.6), 'brass', 0.6, form='dome', line=0.6)
    # the striped awning, with a scalloped edge
    L.shade(rect(2, 30, 262, 14), 5, 0.55)
    n = 16
    for i in range(n):
        a, b = 6 + i * 263 / n, 6 + (i + 1) * 263 / n
        c, d = -2 + i * 279 / n, -2 + (i + 1) * 279 / n
        mat = 'red_cloth' if i % 2 else 'linen'
        L.shape(f'M{a} 5H{b}L{d} 27H{c}Z', mat, 0.6 if i % 2 else 0.68, g=0.34, grain=90, reach=12, line=0.55)
        L.shape(f'M{c} 26H{d}V31Q{d} 36 {(c + d) / 2} 36Q{c} 36 {c} 31Z', mat, 0.44 if i % 2 else 0.5, line=0.65)
    L.shade(rect(-2, 25.4, 279, 2), 1, 0.4)
    L.glow('M150 6H269L276 25H170Z', 6, 0.12)


@part('ladder', 0, -35, 55, 158, 11)
def _(L):
    for i in range(6):
        plank(L, i * 9.2, 34, 9.2, 124, 'teal', 0.32 + 0.03 * (i % 2), line=0.5)
    round_window(L, 27.5, 76, 9, 'oak')
    L.shade(rect(0, 34, 12, 124), 6, 0.5)
    L.shade(rect(40, 34, 15, 124), 6, 0.3)
    skirt(L, 55)
    L.shape('M10 -1H46V7H10Z', 'ink', 0.2, line=0.6)  # the hatch
    L.shade('M4 -20L14 158H0Z', 3, 0.4)
    for i in range(12):
        y = 146 - i * 14.6
        if y < -26:
            break
        t = (158 - y) / 190
        L.shade(rect(9, y + 4, 34, 3), 1.6, 0.5)
        plank(L, 9 + 3 * t, y, 37 - 6 * t, 5, 'oak', 0.6, line=0.7, form='roll')
        for q in (12 + 2 * t, 43 - 2 * t):
            L.shape(oval(q, y + 2.4, 1, 1), 'iron', 0.8, line=0.25)
    for a, b, v in ((6, 10, 0.48), (45, 41, 0.62)):
        L.shape(
            f'M{b} -33Q{b + 2.4} -36 {b + 4.8} -33L{a + 5.4} 158H{a}Z', 'oak', v, form='column', grain=90, reach=18, line=0.85
        )


@part('nook', -6, -22, 61, 98, 12)
def _(L):
    """one cell wide: a little bay with a cushion behind the glass and a copper hood"""
    boards(L, 55, 4, 98, 'teal', 9, 0.42)
    window(L, 11, 20, 33, 46, 2, 3, 'oak', hood=False)
    k = L.mask(rect(11, 20, 33, 46))
    L.shape('M9 66V56Q14 52 20 55Q28 50 36 55Q42 52 46 57V66Z', 'red_cloth', 0.56, line=0.6, clip=k)
    L.shape('M11 20H22Q20 38 11 48Z', 'linen', 0.62, line=0.5, clip=k)
    L.shape('M44 20H34Q36 38 44 48Z', 'linen', 0.72, line=0.5, clip=k)
    bars(L, 11, 20, 33, 46, 2, 3, 'oak')
    panel(L, 7, 78, 41, 18, 'teal', 0.5, 3)
    L.shade(rect(-2, 8, 56, 10), 4, 0.6)
    L.shape('M-5 9Q2 6 8 -8Q16 -18 27.5 -18Q39 -18 47 -8Q53 6 60 9Z', 'copper', 0.5, form='dome', line=0.9)
    for i in range(1, 7):
        a = -5 + i * 65 / 7
        L.stroke(f'M{27.5 + (a - 27.5) * 0.16} -17Q{27.5 + (a - 27.5) * 0.66} -8 {a} 8.6', 'copper', 0.1, 0.8, 0.8, False)
        L.stroke(f'M{28.4 + (a - 27.5) * 0.16} -17Q{28.4 + (a - 27.5) * 0.66} -8 {a + 1} 8.6', 'gem', 0.7, 0.5, 0.5, False)
    plank(L, -6, 7.6, 67, 4.6, 'copper', 0.6, veins=False, form='roll', line=0.75)
    L.shape(oval(27.5, -19, 2.6, 2.6), 'brass', 0.6, form='dome', line=0.6)


# ---------- the roofs: only on top rooms, each with a face of its own ----------
@part('roof_kitchen', -24, -128, 299, 48, 21)
def _(L):
    chimney(L, 186, -38, 34, 56)
    slope(L, 275, -56, 34, 'terracotta', 'red_cloth', 'red_cloth')
    dormer(L, 66, 8, 40, 27, 'terracotta')
    # a skylight that stands open for the steam
    L.shade('M136 -8H176V22H132Z', 3, 0.45)
    L.shape('M140 -16H180L186 14H138Z', 'walnut', 0.4, line=0.8)
    L.shape('M144 -13H177L181 10H142Z', 'glaze', 0.66, g=-0.2, line=0.5)
    L.glow('M158 -13H168L160 10H148Z', 1, 0.4, '#f4fff8')
    L.stroke('M160.5 -13L161.5 10M143 -2H179', 'walnut', 0.4, 1.8, 1, False)


@part('roof_library', -24, -128, 299, 48, 22)
def _(L):
    slope(L, 275, -62, 44, 'teal', 'blue', 'copper')
    dormer(L, 116, 6, 46, 32, 'teal')
    # a weather vane: a small heron in brass
    plank(L, 206.6, -92, 2.4, 32, 'iron', 0.5, veins=False, line=0.5)
    L.stroke('M196 -80H220', 'ink', 0.4, 1.6, 1, False)
    L.shape(oval(207.8, -84, 2.4, 2.4), 'brass', 0.6, form='dome', line=0.5)
    L.shape('M192 -94Q200 -102 210 -98Q216 -104 214 -111Q214 -117 219 -117L228 -114L220 -113Q219 -108 217 -102Q214 -93 204 -92Q198 -92 192 -94Z', 'brass', 0.56, form='dome', line=0.8)  # fmt: skip


@part('roof_workshop', -24, -128, 299, 48, 23)
def _(L):
    # a raised lantern with a row of windows, for light on the bench
    L.shape(rect(76, -86, 124, 44), 'sage', 0.46, line=0.8)
    for i in range(5):
        a = 84 + i * 22.4
        pane(L, rect(a, -72, 18, 21), 2, 2, a, -72, 18, 21, 'walnut')
        L.stroke(rect(a, -72, 18, 21), 'walnut', 0.2, 1.6, 1, False)
    slope(L, 275, -48, 26, 'oak', 'walnut', 'walnut')
    d = 'M62 -72L84 -98H192L214 -72Z'
    L.shade(rect(70, -73, 128, 8), 2.6, 0.55)
    L.shape(d, 'oak', 0.3, line=1)
    tiles(L, d, 50, -72, 176, 4, 7.6, 11, 'oak', 'walnut')
    ridge(L, 82, 196, -98, 'walnut')
    plank(L, 60, -74, 156, 4.4, 'walnut', 0.55, veins=False, line=0.75)
    # a hoist: beam, pulley, hook
    plank(L, 226, -34, 56, 7, 'oak_light', 0.6, line=0.85)
    L.shape('M232 -28H240L262 -6L258 -2Z', 'oak', 0.5, line=0.8)
    L.shape(oval(275, -22, 5.4, 5.4), 'iron', 0.5, form='dome', line=0.8)
    L.shape(oval(275, -22, 1.7, 1.7), 'brass', 0.7, line=0.4)
    bent(L, 'M279 -20V12', 'rope', 1.5, 0.6)
    bent(L, 'M279 12V17Q279 23 274 22Q271 21 272 17', 'iron', 1.8, 0.5)


@part('roof_storeroom', -24, -128, 189, 48, 24)
def _(L):
    """a barn roof with a loft door and a pulley"""
    wall = 'M-12 6L-1 -40L36 -88L82.5 -98L129 -88L166 -40L177 6Z'
    L.shape(wall, 'walnut', 0.4, line=0.8)
    k = L.mask(wall)
    for i in range(17):
        L.shape(
            rect(-7 + i * 10.5, -98, 10.5, 104), 'oak', 0.44 + 0.05 * (i % 2) + 0.012 * i, grain=90, reach=16, line=0.5, clip=k
        )
    L.shade('M-6 4L4 -40L38 -86L82.5 -95L127 -86L161 -40L171 4H158L150 -34L122 -72L82.5 -80L43 -72L15 -34L7 4Z', 4, 0.62, clip=k)
    L.shade(rect(48, -52, 64, 56), 3, 0.4)
    for a, b in ((54, 82), (83, 111)):
        panel(L, a, -50, b - a, 50, 'red_cloth', 0.52, 3.4)
        L.shape(f'M{a + 4} -5L{b - 7} -46H{b - 4}V-43L{a + 7} -4H{a + 4}Z', 'red_cloth', 0.66, line=0.6)
    for y in (-44, -10):
        for a, s_ in ((54, 1), (111, -1)):
            L.shape(f'M{a} {y - 1.6}H{a + s_ * 13}L{a + s_ * 16} {y}L{a + s_ * 13} {y + 1.6}H{a}Z', 'iron', 0.45, line=0.45)
    plank(L, 48, -56, 69, 6, 'walnut', 0.62, line=0.8)
    plank(L, 46, -1, 73, 5, 'oak_light', 0.62, line=0.8)
    # the roof itself, seen from the end: four boards of shingle, thick and overhanging
    P = [(-14, 8), (-1, -40), (36, -88), (82.5, -98), (129, -88), (166, -40), (179, 8)]
    for i, ((a, b), (c, d)) in enumerate(zip(P, P[1:])):
        n = max(2, int(math.hypot(c - a, d - b) / 9))
        for j in range(n) if i < 3 else reversed(range(n)):
            x0, y0, x1, y1 = a + (c - a) * j / n, b + (d - b) * j / n, a + (c - a) * (j + 1) / n, b + (d - b) * (j + 1) / n
            u, v = (y1 - y0), -(x1 - x0)
            q = math.hypot(u, v)
            u, v = u / q * 9, v / q * 9
            L.shape([np.float32([(x0 + u * 0.2, y0 + v * 0.2), (x0 + u, y0 + v), (x1 + u * 0.86, y1 + v * 0.86), (x1 - u * 0.3, y1 - v * 0.3), (x0 - u * 0.3, y0 - v * 0.3)])], 'teal', 0.4 + 0.05 * i + R(L, -0.05, 0.05), form='dome', line=0.75)  # fmt: skip
    plank(L, -4, 0, 173, 6, 'oak_light', 0.62, line=0.75)
    plank(L, 78, -112, 9, 34, 'oak', 0.56, line=0.8)
    L.shape(oval(82.5, -74, 5.4, 5.4), 'iron', 0.5, form='dome', line=0.8)
    bent(L, 'M86.6 -73V-60', 'rope', 1.5, 0.6)
    bent(L, 'M86.6 -60V-56Q86 -51 82 -53', 'iron', 1.8, 0.5)


@part('roof_bedroom', -56, -128, 317, 62, 25)
def _(L):
    chimney(L, 168, -40, 32, 48)
    c, top = 137.5, -88
    gable = f'M-6 3L{c} {top}L281 3Z'
    L.shape(gable, 'plaster', 0.6, g=0.14, grain=12, reach=26, mottle=0.07, line=0)
    k = L.mask(gable)
    for i in range(6):
        L.shade(oval(R(L, 20, 250), R(L, -60, 0), 26, 9), 7, 0.14, '#d58f5e', clip=k)
    # timbers
    for d, v in (('M34 -20H241V-14H34Z', 0.52), ('M60 -17L66 -17L104 2H92Z', 0.5), ('M215 -17L209 -17L171 2H183Z', 0.6)):
        L.shade(shift(d, -2, 3), 2, 0.4, clip=k)
        L.shape(d, 'oak', v, reach=18, line=0.7, clip=k)
    round_window(L, c, -40, 15, room=True)
    # tiles along both slopes, thick, each over the next; a fascia board and its shadow below them
    L.shade(f'M-6 14L{c} {top + 16}L281 14V2L{c} {top - 2}L-6 2Z', 4, 0.6, clip=k)
    for s_, v in ((-1, 0.44), (1, 0.62)):
        e = c + s_ * 160
        L.shape(f'M{c} {top + 3}L{e} 14L{e} 20L{c} {top + 11}Z', 'oak', v, reach=20, line=0.8)
        n = 15
        for i in reversed(range(n)):
            a, b = i / n, (i + 1.14) / n
            f = lambda t: (c + (e - c) * t, top - 4 + (14 - top + 4) * t)
            (x0, y0), (x1, y1) = f(a), f(b)
            L.shape(f'M{x0} {y0 - 7}Q{x1 - s_ * 1} {y1 - 13} {x1 + s_ * 1.4} {y1 - 3}L{x1 + s_ * 0.6} {y1 + 4.4}L{x0} {y0 + 5}Z', 'red_cloth', v + R(L, -0.06, 0.08), form='dome', line=0.85)  # fmt: skip
    L.shape(f'M{c - 9} {top + 3}Q{c - 8} {top - 14} {c} {top - 16}Q{c + 8} {top - 14} {c + 9} {top + 3}Q{c} {top - 4} {c - 9} {top + 3}Z', 'red_cloth', 0.62, form='dome', line=0.9)  # fmt: skip
    L.shape(oval(c, top - 17, 3, 3), 'brass', 0.6, form='dome', line=0.6)
    ivy(L, [(-20, 22), (-8, 4), (22, -12), (48, -28)], 9.5, 13, 0.82, 3, 4, drop=(8, 14))
    ivy(L, [(300, 20), (286, 6), (262, -8)], 9.5, 12.5, 0.85, 3, 2, 'yellow', drop=(12, 20))


# ---------- edges ----------
@part('eave_l', -14, -3, 1, 158, 31)
def _(L):
    """where a floor ends in the air: the shingles turn the corner, and a pipe brings the rain down"""
    d = 'M1 5H-6L-12 31H1Z'
    L.shape(d, 'teal', 0.3, line=0.8)
    tiles(L, d, -22, 31, 24, 3, 9, 11, lit=0, v=0.42)
    plank(L, -8, -0.4, 9, 6, 'oak_light', 0.55, line=0.65)
    plank(L, -13.4, 30.6, 14.4, 5, 'copper', 0.46, veins=False, form='roll', line=0.7)
    bent(L, 'M-9 36V42Q-9 47 -3 48V152Q-3 156 -8 156', 'copper', 3, 0.44)
    for y in (70, 120):
        L.shape(rect(-6, y, 7, 3), 'iron', 0.5, line=0.5)


@part('eave_r', -1, -3, 14, 60, 32)
def _(L):
    d = 'M-1 5H6L12 31H-1Z'
    L.shape(d, 'teal', 0.5, line=0.8)
    tiles(L, d, -11, 31, 24, 3, 9, 11, lit=0, v=0.62)
    plank(L, -1, -0.4, 9, 6, 'oak_light', 0.68, line=0.65)
    plank(L, -1, 30.6, 14.4, 5, 'copper', 0.62, veins=False, form='roll', line=0.7)


@part('terrace', -3, -36, 58, 3, 33)
def _(L):
    """a railing for one cell of a flat roof; the cells join"""
    for i in range(5):
        L.shape(rect(4.4 + i * 11, -25, 2.4, 24), 'oak', 0.46, form='column', line=0.55)
    plank(L, -3, -6, 61, 3.4, 'oak', 0.52, line=0.6)
    plank(L, -3, -29, 61, 5, 'oak_light', 0.62, line=0.75, form='roll')
    plank(L, -2.6, -33, 5.2, 35, 'oak', 0.56, line=0.75)
    L.shape(oval(0, -33.4, 3, 2.2), 'oak_light', 0.7, form='dome', line=0.6)


@part('terrace_pots', -4, -44, 59, 3, 34)
def _(L):
    """something that grows on the flat roof, in front of the railing"""
    pot(L, 14, 2, 20, 16)
    shrub(L, 14, -12, 32, 24, 'yellow', 30, 8)
    pot(L, 40, 2, 15, 12, 'glaze')
    shrub(L, 40, -8, 24, 26, 'radish', 24, 7.6)


# ---------- plants that grow on the house ----------
@part('vine', -34, -36, 122, 150, 41)
def _(L):
    """on the corner by the stern: it climbs the post and spreads along the shingles"""
    ivy(L, [(14, 12), (40, 13), (74, 7)], 8, 12.5, 0.8, 2, 3, drop=(5, 9))


@part('vine_side', -36, -12, 34, 184, 42)
def _(L):
    """up the free end of a room on an upper floor"""
    ivy(L, [(-5, 74), (-7, 48), (-4, 22)], 6.5, 12, 0.75, 2, 2, drop=(8, 14))


@part('vine_drape', -52, -26, 44, 90, 43)
def _(L):
    """falls over the free right end of an eave"""
    ivy(L, [(-28, 4), (-8, 5), (6, 10), (14, 22)], 9.5, 13, 0.85, 4, 2, 'yellow', drop=(12, 22))


# The two boxes at the stern, in ship units. They are put together and moved by js/porch.js, from back to front as they stand here:
# lid, inside, goods (the icons of the bag), chest, shut lid; flag, mailbox, its little door
CHEST = (391, 66, 588, 42)  # left, width, foot, height


def coin(L, c, d, r=9):
    """the coin of the game, with its anchor: here things turn into money"""
    k = r / 9
    L.shape(oval(c, d, r * 1.16, r * 1.16), 'walnut', 0.4, line=0.7)
    L.shape(oval(c, d, r, r), 'gold', 0.78, form='dome', line=0.7)
    L.stroke(f'M{c} {d - 2.6 * k}V{d + 5 * k}M{c - 2 * k} {d - 1.6 * k}H{c + 2 * k}M{c - 5.4 * k} {d + 0.4 * k}Q{c - 4.4 * k} {d + 5 * k} {c} {d + 5 * k}Q{c + 4.4 * k} {d + 5 * k} {c + 5.4 * k} {d + 0.4 * k}', 'walnut', 0.25, 1.5 * k, 0.95, False)
    L.stroke(f'M{c} {d - 6.4 * k}Q{c - 2.6 * k} {d - 6.2 * k} {c - 2.2 * k} {d - 4 * k}Q{c} {d - 1.8 * k} {c + 2.2 * k} {d - 4 * k}Q{c + 2.6 * k} {d - 6.2 * k} {c} {d - 6.4 * k}', 'walnut', 0.25, 1.2 * k, 0.95, False)


@part('salebox_lid', 386, 500, 462, 546, 61)
def _(L):
    """the lid, wide open and seen from inside: striped cloth in a carved frame, with a wave along the top"""
    x, w, y, h = CHEST
    t = y - h
    top = t - 36
    L.shape(f'M{x + 1} {t - 3}V{top + 12}Q{x + 2} {top + 4} {x + 14} {top + 4}Q{x + w / 2 - 12} {top + 3} {x + w / 2} {top - 3}Q{x + w / 2 + 12} {top + 3} {x + w - 14} {top + 4}Q{x + w - 2} {top + 4} {x + w - 1} {top + 12}V{t - 3}Z', 'walnut', 0.55, line=1)
    k = L.mask(f'M{x + 5} {t - 4}V{top + 14}Q{x + 6} {top + 8} {x + 15} {top + 8}Q{x + w / 2 - 10} {top + 7} {x + w / 2} {top + 2}Q{x + w / 2 + 10} {top + 7} {x + w - 15} {top + 8}Q{x + w - 6} {top + 8} {x + w - 5} {top + 14}V{t - 4}Z')
    for i in range(8):
        L.shape(rect(x + 5 + i * 7, top, 7, 40), 'linen' if i % 2 else 'teal', 0.72 if i % 2 else 0.6, line=0.3, clip=k)
    L.shade(rect(x, t - 16, w, 14), 4, 0.4, clip=k)
    coin(L, x + w / 2, top + 14)


@part('salebox_in', 386, 532, 462, 556, 63)
def _(L):
    """what one sees of its inside from the deck: the back wall, the two sides, and a floor of pale straw in the shade"""
    x, w, y, h = CHEST
    t = y - h
    L.shape(f'M{x + 1} {t - 10}H{x + w - 1}V{t + 5}H{x + 1}Z', 'walnut', 0.3, line=0.8)
    for i in range(6):
        plank(L, x + 6 + i * 9, t - 9, 9, 7, 'walnut', 0.36 + 0.03 * (i % 2), veins=False, line=0.4)
    L.shape(f'M{x + 6} {t - 3.4}H{x + w - 6}L{x + w - 2} {t + 5}H{x + 2}Z', 'rope', 0.36, line=0.4)
    for i in range(16):
        u = x + 7 + i * 3.4
        L.stroke(f'M{u} {t - 0.6 - (i % 3) * 0.8}l{R(L, 3, 6)} {R(L, -1.6, 1.2)}', 'rope', 0.8, 0.8, 0.9, False)
    for a, b in ((x + 1, x + 6), (x + w - 1, x + w - 6)):
        L.shape(f'M{a} {t - 10}L{b} {t - 9}V{t - 3}L{a} {t + 5}Z', 'walnut', 0.46 if a < b else 0.4, line=0.5)
    L.shade(rect(x + 2, t - 10, w - 4, 5), 2.4, 0.4)
    plank(L, x - 1, t - 11.6, w + 2, 2.6, 'oak_light', 0.62, form='roll', line=0.6)


@part('salebox', 380, 536, 474, 594, 61)
def _(L):
    """what one wants to sell goes in here: a painted market chest, yellow boards, a sunk panel, teal posts with brass corners"""
    x, w, y, h = CHEST
    t, c = y - h, x + w / 2
    for i in range(3):
        plank(L, x, t + i * h / 3, w, h / 3, 'gold', 0.6 + 0.04 * i, line=0.6)
    L.shape(rect(x + 12, t + 9, w - 24, h - 19), 'yellow', 0.76, line=0.7)
    L.shade(rect(x + 12, t + 9, w - 24, 3), 1.4, 0.4)
    # painted on by hand: a flower between two sprigs
    for a in (-1, 1):
        L.stroke(f'M{c + a * 5} {t + 20}Q{c + a * 11} {t + 15} {c + a * 18} {t + 20}', 'teal', 0.4, 1.4, 0.95, False)
        for u, q in ((9, 30), (13, 150), (17, 60)):
            leaf(L, c + a * u, t + 18.5, 6, a * q, 'teal', 0.5, 0.5)
    for q in range(5):
        leaf(L, c, t + 20, 7, q * 72, 'radish', 0.66, 0.7)
    L.shape(oval(c, t + 20, 2.4, 2.4), 'linen', 0.85, line=0.4)
    for q in (x - 2, x + w - 6):
        plank(L, q, t - 2, 8, h + 2, 'teal', 0.58, veins=False, line=0.8)
        for u in (t, y - 8):
            L.shape(rect(q - 0.6, u, 9.2, 6), 'brass', 0.66, form='roll', line=0.6)
    plank(L, x - 4, t - 1, w + 8, 5, 'oak_light', 0.7, form='roll', line=0.8)
    plank(L, x - 3, y - 2, w + 6, 4.6, 'walnut', 0.5, line=0.7)


@part('salebox_shut', 380, 516, 468, 554, 64)
def _(L):
    """the lid from outside, shut: the same stripes over a round back, and the coin as its clasp"""
    x, w, y, h = CHEST
    t, c = y - h, CHEST[0] + CHEST[1] / 2
    d = f'M{x - 3} {t}V{t - 9}Q{x - 2} {t - 20} {x + 11} {t - 21}H{x + w - 11}Q{x + w + 2} {t - 20} {x + w + 3} {t - 9}V{t}Z'
    L.shape(d, 'walnut', 0.5, line=1)
    k = L.mask(f'M{x} {t - 1}V{t - 9}Q{x + 1} {t - 18} {x + 12} {t - 18.6}H{x + w - 12}Q{x + w - 1} {t - 18} {x + w} {t - 9}V{t - 1}Z')
    for i in range(10):
        L.shape(rect(x - 2 + i * 7, t - 21, 7, 22), 'linen' if i % 2 else 'teal', 0.76 if i % 2 else 0.62, form='roll', line=0.3, clip=k)
    L.shade(rect(x - 3, t - 5, w + 6, 5), 2.4, 0.35, clip=k)
    for q in (x + 7, x + w - 13):  # brass bands over the round back
        L.shape(f'M{q} {t}V{t - 19}H{q + 6}V{t}Z', 'brass', 0.62, form='roll', line=0.6)
        L.shape(oval(q + 3, t - 13, 1.2, 1.2), 'brass', 0.9, line=0.3)
    plank(L, x - 4, t - 4, w + 8, 5, 'oak_light', 0.72, form='roll', line=0.8)
    coin(L, c, t - 8, 9.4)


MAIL = (356, 591)  # its middle, and its foot


@part('mail_flag', -22, -48, 6, 6, 65)
def _(L):
    """the flag of the mailbox, up; it turns round (0, 0), where the arm is screwed to the box"""
    L.shape('M0 -42.500Q-7 -46 -17 -42.500L-14.500 -36.500L-17 -30Q-7 -33 0 -29.500Z', 'gold', 0.82, line=0.95)
    L.shape(oval(-6.4, -37, 2.5, 2.5), 'red_cloth', 0.6, line=0.5)
    plank(L, -1.6, -43, 3.4, 45, 'brass', 0.68, veins=False, line=0.6)
    L.shape(oval(0, -43.4, 2.4, 2.4), 'brass', 0.8, form='dome', line=0.6)
    L.shape(oval(0, 0, 3, 3), 'brass', 0.6, form='dome', line=0.7)


@part('mail', 320, 484, 388, 594, 62)
def _(L):
    """letters: a small red house on a turned post. Behind its little door it is dark"""
    c, y = MAIL
    # the post, and what grows round its foot
    plank(L, c - 3.6, y - 44, 7.2, 44, 'linen', 0.62, veins=False, form='column', line=0.8)
    for u in (y - 14, y - 38):
        L.shape(rect(c - 5.4, u, 10.8, 3.6), 'linen', 0.76, form='roll', line=0.6)
    L.shape(f'M{c - 4} {y - 32}Q{c - 6} {y - 41} {c - 15} {y - 43}H{c - 4}Z', 'linen', 0.6, line=0.6)
    L.shape(f'M{c + 4} {y - 32}Q{c + 6} {y - 41} {c + 15} {y - 43}H{c + 4}Z', 'linen', 0.68, line=0.6)
    shrub(L, c, y + 1, 26, 11, 'radish', 14, 5.4)
    # the box
    L.shape(f'M{c - 17} {y - 43}V{y - 71}L{c} {y - 86}L{c + 17} {y - 71}V{y - 43}Z', 'red_cloth', 0.6, line=1)
    L.shape(f'M{c - 17} {y - 43}V{y - 71}L{c} {y - 86}L{c + 17} {y - 71}V{y - 43}Z', 'radish', 0.6, a=0.55, line=0)
    L.shape(rect(c - 11.5, y - 65, 23, 16), 'walnut', 0.2, line=0.8)
    L.shade(rect(c - 11.5, y - 65, 23, 6), 2, 0.5)
    L.shape(rect(c - 8, y - 71.500, 16, 3.6), 'brass', 0.7, line=0.5)
    L.shape(rect(c - 6.4, y - 70.4, 12.8, 1.5), 'ink', 0.1, line=0)
    plank(L, c - 19.500, y - 45, 39, 4.6, 'linen', 0.72, veins=False, form='roll', line=0.7)
    # its roof, in the shingles of the house
    for a, b in ((-1, 0.5), (1, 0.7)):
        L.shape(f'M{c} {y - 93}L{c + a * 23.500} {y - 72}L{c + a * 20.500} {y - 66.500}L{c} {y - 85}Z', 'teal', b, line=0.9)
        for f in (0.28, 0.52, 0.76):
            q = c + a * 23.5 * f
            L.stroke(f'M{q} {y - 93 + 21 * f}l{-a * 1.4} 7', 'teal', 0.15, 0.7, 0.8, False)
    L.shape(oval(c, y - 93, 3, 3), 'brass', 0.72, form='dome', line=0.6)


@part('mail_letter', 342, 522, 370, 546, 66)
def _(L):
    """what waits inside: two letters leaning in the dark, one with a seal"""
    c, y = MAIL
    L.shape(rect(c - 9, y - 62, 15, 13), 'yellow', 0.8, turn=(-7, c, y - 50), line=0.6)
    L.shape(rect(c - 5, y - 61, 15, 12), 'linen', 0.9, turn=(5, c, y - 50), line=0.6)
    L.shape(oval(c + 2.6, y - 55, 2.4, 2.4), 'red_cloth', 0.56, form='dome', line=0.4)


@part('mail_door', 342, 524, 370, 544, 67)
def _(L):
    """its door, painted as an envelope; the hinge is below"""
    c, y = MAIL
    L.shape(rect(c - 11.5, y - 65, 23, 16), 'linen', 0.86, line=0.8)
    L.stroke(f'M{c - 11} {y - 64.500}L{c} {y - 55.500}L{c + 11} {y - 64.500}', 'walnut', 0.4, 0.9, 0.9, False)
    L.shape(oval(c, y - 56, 2.8, 2.8), 'red_cloth', 0.56, form='dome', line=0.5)


# ---------- hull, rails, wheel, mast: in ship units ----------
HULL = (328, 568, 1178, 690)


def hull(L):
    x0, y0, x1, y1 = 333, 590, 1173, 687
    body = f'M{x0} {y0}H{x1}Q{x1 - 14} 640 {x1 - 46} {y1}H{x0 + 47}Q{x0 + 18} 646 {x0} {y0}Z'
    k = L.mask(body)
    L.shape(body, 'cream', 0.58, g=0.1, grain=0, reach=34, mottle=0.05, line=1)
    a, b = 646, 672  # the red band, and the dark foot
    for i in range(6):
        yy = 600 + i * 8.6
        q = x0 - 60 + (i * 71) % 110
        while q < x1:
            t = 110 + (i * 37 + int(q)) % 55
            z = 0.56 + R(L, -0.07, 0.07)
            L.shape(rect(q, yy - 5, t, 8.6), 'cream', z, g=0.24, form='roll', grain=0, reach=26, texture=0.05, line=0.55, clip=k)
            for n in (q + 3, q + t - 3):
                L.shape(oval(n, yy - 1, 0.8, 0.8), 'canvas', 0.2, line=0, clip=k)
            q += t
    for i in range(3):
        yy = a + i * 8.8
        q = x0 - 130 + (i * 83) % 120
        while q < x1:
            t = 120 + (i * 41 + int(q)) % 50
            L.shape(rect(q, yy, t, 8.8), 'red_cloth', 0.5 + R(L, -0.05, 0.05), g=0.24, form='roll', grain=0, reach=26, texture=0.05, line=0.55, clip=k)  # fmt: skip
            q += t
    L.shape(rect(x0, b, x1 - x0, 20), 'teal', 0.24, g=0.05, grain=0, reach=30, line=0.7, clip=k)
    L.shade(rect(x0, y1 - 8, x1 - x0, 12), 6, 0.45, clip=k)
    for i in range(110):  # weed and wear along the water
        q = x0 + 30 + i * 7.6 + R(L, -3, 3)
        h = R(L, 1.5, 7) * (1 + 0.6 * math.sin(i * 0.31))
        L.shape(f'M{q - 4} {y1}Q{q - 3} {y1 - h} {q} {y1 - h * 0.6}Q{q + 2} {y1 - h * 1.2} {q + 5} {y1}Z', 'kelp', R(L, 0.16, 0.42), line=0, a=0.6, clip=k)  # fmt: skip
    for i in range(26):  # rust and rain
        q = R(L, x0 + 40, x1 - 40)
        L.shade(f'M{q} 598L{q + 3} 598L{q + 1.4} {598 + R(L, 14, 40)}Z', 1.4, 0.24, '#a5694a', clip=k)
    L.glow(rect(x0, a + 1, x1 - x0, 5), 2.4, 0.16, clip=k)
    # shadow at the stern, sun at the bow
    L.shade(f'M{x0} {y0}H{x0 + 46}L{x0 + 100} {y1}H{x0 + 40}Z', 16, 0.5, clip=k)
    L.glow(f'M{x1} {y0}H{x1 - 120}L{x1 - 150} {y1}H{x1 - 46}Z', 22, 0.2, clip=k)
    L.shade(rect(x0, 592, x1 - x0, 12), 4, 0.55, clip=k)
    # a rubbing strake between cream and red
    L.shade(rect(x0 + 12, a + 2, x1 - x0 - 24, 5), 2, 0.5, clip=k)
    q = x0
    while q < x1:
        m = L.mask(rect(q, 630, min(140, x1 - q), 30)) * k
        L.shape(
            rect(q, a - 4.4, min(140, x1 - q), 6.6),
            'oak',
            0.56 + R(L, -0.04, 0.04),
            form='roll',
            grain=0,
            reach=24,
            line=0.8,
            clip=m,
        )
        q += 140
    L.stroke(f'M{x0 + 26} {a - 3}H{x1 - 24}', 'oak', 0.98, 0.7, 0.6, False)
    # the cap that carries the rail
    q = x0 - 3
    while q < x1 + 3:
        plank(L, q, 584, min(122, x1 + 3 - q), 11, 'oak_light', 0.58 + R(L, -0.05, 0.05), line=0.9)
        q += 122
    L.shade(rect(x0, 593.6, x1 - x0, 3), 1.6, 0.5)
    for i in range(7):  # half a hull section apart, so that a longer hull runs on
        porthole(L, 484 + i * 82.5, 621)
    life_ring(L, 416, 616)
    # a carved wave at the bow, in worn gold
    L.stroke('M1070 612Q1090 604 1104 612T1132 610Q1144 604 1150 610', 'brass', 0.15, 3, 0.8)
    L.stroke('M1070 611.4Q1090 603.4 1104 611.4T1132 609.4Q1144 603.4 1150 609.4', 'brass', 0.82, 1.7, 1)
    # rope at the stern and at the bow
    for d in ('M362 588Q376 600 364 630Q356 648 344 640', 'M1126 590Q1112 612 1118 636Q1128 650 1137 630Q1142 606 1134 588'):
        L.shade(shift(d, -4, 5), 2, 0.4, width=3.4, clip=k)
        rope(L, d)
    for x in (366, 1130):
        L.shape(f'M{x - 7} 586V576Q{x} 572 {x + 7} 576V586Z', 'iron', 0.5, form='column', line=0.9)
        L.shape(rect(x - 9, 574, 18, 4), 'iron', 0.62, line=0.7)
    # the anchor
    L.shade(oval(1086, 630, 9, 12), 3, 0.4)
    bent(L, 'M1090 596V640', 'iron', 3, 0.5)
    bent(L, 'M1080 630Q1080 642 1090 643Q1100 642 1100 630', 'iron', 3, 0.52)
    bent(L, 'M1083 606H1097', 'iron', 2.4, 0.55)
    for s_ in (-1, 1):
        L.shape(f'M{1090 + s_ * 10} 624L{1090 + s_ * 15} 634H{1090 + s_ * 6}Z', 'iron', 0.56, line=0.7)


@part('hull', *HULL, 51)
def _(L):
    hull(L)


def hull_section(z):
    """one more length of hull, cut from the painted one. It goes in at x = 841. It begins as the hull goes on there, and ends as the hull is just before,
    so any number of them join"""
    at = lambda x: int(round((x - HULL[0]) * PIXELS))
    m, before = z[:, at(841) : at(841 + 165)].copy(), z[:, at(825) : at(841)]
    k = np.linspace(0, 1, before.shape[1])[None, :, None]
    n = before.shape[1]
    m[:, -n:] = (m[:, -n:] * (1 - k) + before * k + 0.5).astype(np.uint8)
    return m


@part('porch', 336, 408, 470, 594, 52)
def _(L):
    """the little roof over the stern, and its lamp. No rail: it would stand before the mailbox"""
    plank(L, 379, 448, 7, 144, 'oak', 0.54, line=0.85)
    L.shape('M386 470L404 446H411L386 480Z', 'oak', 0.6, line=0.75)
    # rafters and red tiles that lean out over the water
    L.shape('M344 462L456 432V442L346 472Z', 'walnut', 0.4, line=0.8)
    n = 12
    for i in range(n):
        a, b = i / n, (i + 1.15) / n
        f = lambda t: (456 - 116 * t, 424 + 31 * t)
        (x0, y0), (x1, y1) = f(a), f(b)
        L.shape(f'M{x0} {y0 - 4}Q{x1 + 1} {y1 - 11} {x1 - 1} {y1 - 1}L{x1 + 0.4} {y1 + 8}L{x0} {y0 + 9}Z', 'red_cloth', 0.62 - 0.18 * a + R(L, -0.05, 0.05), form='dome', line=0.85)  # fmt: skip
    bent(L, 'M399 452V480', 'iron', 1.2, 0.5)
    lantern_hanging(L, 399, 493)


@part('gangplank', -16, -72, 112, 18, 58)
def _(L):
    """from the deck to a quay, seen from the side; the boat lies on the left, the quay on the right. A gate with a small lantern says: here one goes ashore"""
    for x in (-4, 92):
        L.shade(rect(x - 4, -52, 8, 54), 2, 0.3)
        plank(L, x, -56, 7, 58, 'linen', 0.62, veins=False, form='column', line=0.8)
        L.shape(rect(x - 1.6, -12, 10.2, 3.6), 'red_cloth', 0.6, form='roll', line=0.6)
        L.shape(rect(x - 1.6, -48, 10.2, 3.6), 'red_cloth', 0.6, form='roll', line=0.6)
        L.shape(oval(x + 3.5, -60, 5.4, 5.4), 'gold', 0.72, form='dome', line=0.8)
    rope(L, 'M0 -45Q48 -26 95 -45', 3.8)
    rope(L, 'M0 -24Q48 -9 95 -24', 3)
    L.shade(rect(-10, 6, 116, 7), 2.4, 0.45)
    plank(L, -13, -2, 121, 9, 'oak_light', 0.74, line=1)
    for i in range(9):
        plank(L, 6 + i * 10, -4.6, 3.4, 3.8, 'walnut', 0.55, veins=False, line=0.5)
    for x in (-13, 98):
        L.shape(f'M{x} -3.5H{x + 10}V14H{x + 5}V2H{x}Z', 'iron', 0.5, line=0.7)


@part('landing', -46, -62, 46, 66, 59)
def _(L):
    """the same plank from the quay: it comes toward us, down to the boat that is out of the picture"""
    L.shade('M-24 0H22L20 64H-34Z', 4, 0.4)
    n = 9
    for i in range(n):  # boards across, wider the nearer they are
        a, b = i / n, (i + 1) / n
        y0, y1, w0, w1 = -1 + 62 * a**1.15, -1 + 62 * b**1.15, 17 + 9 * a, 17 + 9 * b
        L.shape(f'M{-w0} {y0}H{w0}L{w1} {y1}H{-w1}Z', 'oak_light', 0.6 + R(L, -0.06, 0.06), grain=0, reach=16, line=0.7)
    L.shade('M-17 -1H17V5H-17Z', 2, 0.35)
    for s_ in (-1, 1):
        L.shape(f'M{s_ * 16} -1H{s_ * 19}L{s_ * 29} 62H{s_ * 24.6}Z', 'oak', 0.5 + 0.08 * s_, line=0.8)
        rope(L, f'M{s_ * 21} -28Q{s_ * 23} 14 {s_ * 31} 34', 3)
        plank(L, s_ * 21 - 3, -35, 6, 38, 'oak', 0.52 + 0.08 * s_, line=0.85)
        L.shape(oval(s_ * 21, -36, 4.6, 3.4), 'brass', 0.55, form='dome', line=0.7)
        plank(L, s_ * 31 - 3.4, 27, 7, 37, 'oak', 0.52 + 0.08 * s_, line=0.85)
        L.shape(oval(s_ * 31, 26, 5.2, 3.8), 'brass', 0.55, form='dome', line=0.7)
    # a board on the right post: this way to the boat
    L.shade(rect(3, -55, 34, 19), 2, 0.3)
    plank(L, 19, -54, 4, 22, 'walnut', 0.5, line=0.7)
    L.shape('M3 -58H36L42 -48.500L36 -39H3Z', 'oak_light', 0.64, grain=0, reach=20, line=0.85)
    L.shape('M9 -48.500H33L30.500 -43.500Q30 -42.500 28 -42.500H14Q12 -42.500 11.500 -43.500Z', 'red_cloth', 0.55, line=0.5)
    L.shape('M14 -53.500H28L30 -51H12Z', 'teal', 0.5, line=0.45)
    L.shape(rect(14.5, -51, 13, 3), 'plaster', 0.7, line=0.4)


@part('rail_bow', 1014, 534, 1160, 592, 53)
def _(L):
    railing(L, 1018, 1156, 545, 591)


def rail_of_glass(L, left, boxes):
    railing(L, left, 292, 114, 158, 40)
    for x, m, f in ((168, 'terracotta', 'radish'), (196, 'glaze', None)):
        pot(L, x, 158, 19, 17, m)
        shrub(L, x, 143, 34, 27 if f else 34, f, 30, 9)
    for x in boxes:
        plank(L, x - 20, 112, 40, 9, 'walnut', 0.56, line=0.75)
        shrub(L, x, 114, 42, 9, 'yellow' if x < 99 else 'radish', 20, 6.6)
        for i in range(4):
            tail(L, x - 15 + i * 10, 117, R(L, 10, 20), 6, 0)


@part('rail_greenhouse', -34, 104, 296, 160, 54)
def _(L):
    rail_of_glass(L, -30, (18, 246))


@part('rail_greenhouse_stern', 22, 104, 296, 160, 54)
def _(L):
    """down at the stern it begins beyond the chest, which would stand behind bars otherwise"""
    rail_of_glass(L, 28, (246,))


@part('helm', -10, -72, 60, 2, 55)
def _(L):
    """the wheel, seen from the side of the hero; its middle is (25, -43)"""
    L.shape('M18 1L21 -44H30L33 1Z', 'walnut', 0.5, form='column', line=0.85)
    plank(L, 13, -4, 25, 6, 'oak', 0.56, line=0.8)
    x, y, r = 25, -43, 19
    L.shade(oval(x - 3, y + 4, r, r), 2, 0.4, width=5)
    for i in range(8):
        q = math.radians(i * 45 + 12)
        u, v = math.cos(q), math.sin(q)
        bent(L, f'M{x + u * 3} {y + v * 3}L{x + u * (r + 3)} {y + v * (r + 3)}', 'oak', 2.4, 0.56)
        bent(L, f'M{x + u * (r + 2)} {y + v * (r + 2)}L{x + u * (r + 7)} {y + v * (r + 7)}', 'oak_light', 3.4, 0.62)
    for d, w, v in ((oval(x, y, r - 1, r - 1), 5.4, 0.55),):
        bent(L, d, 'oak', w, v)
        L.stroke(oval(x, y, r - 1, r - 1), 'walnut', 0.2, 0.6, 0.7, False)
    for i in range(8):
        q = math.radians(i * 45 + 34)
        L.shape(oval(x + math.cos(q) * (r - 1), y + math.sin(q) * (r - 1), 1.1, 1.1), 'brass', 0.9, line=0.3)
    L.shape(oval(x, y, 5.6, 5.6), 'brass', 0.54, form='dome', line=0.8)
    L.shape(oval(x, y, 2, 2), 'brass', 0.9, form='dome', line=0.4)


@part('pole', 1026, 152, 1062, 592, 56)
def _(L):
    plank(L, 1040, 172, 7.6, 420, 'oak', 0.56, line=0.9)
    L.shape(oval(1043.8, 166, 8, 8), 'brass', 0.56, form='dome', line=0.95)
    L.shape(rect(1039, 173, 9.6, 5), 'brass', 0.5, form='column', line=0.7)
    for y in (232, 330, 470):
        L.shape(rect(1039.2, y, 9.2, 5), 'iron', 0.5, form='column', line=0.7)
    L.stroke('M1037.4 180Q1034 380 1038 540', 'rope', 0.5, 1, 0.95, False)
    L.shape('M1034 536H1043V540H1034Z', 'iron', 0.5, line=0.6)
    bent(L, oval(1037, 547, 3, 7), 'rope', 1.6, 0.55)
    for y in (186, 226):
        bent(L, f'M1040 {y}L1034 {y + 1}', 'rope', 1.6, 0.6)


@part('flag', 0, 0, 115, 53, 57)
def _(L):
    """red cloth with folds; the right edge is tied to the mast"""
    d = 'M114 3Q92 0 74 6Q48 15 26 17Q12 18 2 22Q12 25 22 31Q16 33 8 38Q34 43 56 41Q86 38 114 48Z'
    L.shape(d, 'red_cloth', 0.52, g=0.2, grain=8, reach=22, line=1, folds=[('M92 2Q84 22 92 44', 12, 0.2), ('M66 10Q58 26 64 40', 12, -0.2), ('M40 16Q34 28 40 40', 10, 0.18)])  # fmt: skip
    k = L.mask(d)
    L.shade('M108 3H115V48H108Z', 2, 0.4, clip=k)
    L.stroke('M110 5V46', 'linen', 0.5, 0.6, 0.8, False)
    x, y = 84, 24
    P = [(x + math.sin(i * math.pi / 5) * (9 if i % 2 == 0 else 3.9), y - math.cos(i * math.pi / 5) * (9 if i % 2 == 0 else 3.9)) for i in range(10)]  # fmt: skip
    L.shape([np.float32(P)], 'gold', 0.72, line=0.7)
    L.stroke('M106 6Q80 4 60 13Q36 20 14 21.6', 'red_cloth', 0.98, 0.8, 0.5)


@part('sail', 0, 0, 128, 356, 58)
def _(L):
    """the sail on the mast at the bow: its long edge at x 4 is laced to the mast, the wind stands in its belly"""
    d = 'M5 5Q34 78 78 172Q112 246 124 331Q112 342 90 344Q48 348 6 338Q9 170 5 5Z'
    L.shape(d, 'linen', 0.72, g=0.16, grain=80, reach=40, line=1, folds=[('M14 40Q44 170 62 334', 22, 0.12), ('M10 120Q26 240 30 338', 12, -0.12), ('M66 178Q92 250 100 336', 14, -0.13)])
    k = L.mask(d)
    for y, h in ((118, 25), (226, 27)):
        L.shape(f'M0 {y}Q40 {y + 15} 128 {y + 3}V{y + 3 + h}Q40 {y + h + 16} 0 {y + h}Z', 'red_cloth', 0.56, g=0.16, grain=8, reach=30, line=0.3, clip=k)
    for q in ('M6 62Q22 69 32 66', 'M6 180Q42 193 82 182', 'M6 292Q60 306 114 292'):
        L.stroke(q, 'walnut', 0.42, 0.8, 0.45)
    L.shade('M4 4H13V340H4Z', 3, 0.3, clip=k)
    L.stroke('M8 333Q50 343 92 339Q110 337 120 329', 'rope', 0.5, 1.6, 0.9)
    for y in range(24, 334, 30):
        bent(L, f'M9 {y}L1 {y + 2}', 'rope', 1.7, 0.6)
    for x, y in ((6, 9), (119, 328), (9, 334)):
        L.shape(oval(x, y, 2.6, 2.6), 'brass', 0.66, form='dome', line=0.5)


def sheet(names, out):
    """a look at them, at three pixels a unit, with the sky and the rooms behind"""
    from PIL import Image

    here = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'img')
    Z = []
    for n in names:
        (x0, y0, x1, y1), f = BOAT[n]
        im = Image.fromarray(f())
        bg = Image.new('RGBA', im.size, (108, 178, 214, 255))
        t = n[6:]
        p = os.path.join(here, f'inside_{t}.webp')
        if n.startswith('front_') and os.path.exists(p):
            w = 165 if t == 'storeroom' else 275
            r = Image.open(p).convert('RGBA').resize((int(w * 3), 126 * 3))
            bg.paste(r, (-x0 * 3, (32 - y0) * 3))
        bg.alpha_composite(im)
        Z.append(bg)
    W = 2100
    x = y = row = 0
    at = []
    for z in Z:
        if x + z.width > W and x:
            x, y, row = 0, y + row + 12, 0
        at.append((x, y))
        x, row = x + z.width + 12, max(row, z.height)
    o = Image.new('RGB', (W if len(Z) > 1 else Z[0].width, y + row), (108, 178, 214))
    for z, q in zip(Z, at):
        o.paste(z.convert('RGB'), q)
    o.save(out)


if __name__ == '__main__':
    sheet(sys.argv[2:] or list(BOAT), sys.argv[1])
