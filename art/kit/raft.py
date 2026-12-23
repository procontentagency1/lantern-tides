"""WREN'S RAFT, towed behind the stern: the wreck, the raft made whole, what has to be cleared off it, and what stands on it.
python3 art/kit/boat.py out.png raft raft_wreck ... looks at them. Wreck and raft are in ship units like the hull; the rest counts from the middle of its foot on the deck."""

from boat import *
from nature import leafage, wildflowers
from shell import shells
from crops import coral

A, B, DECK, KEEL = -440, 336, 591, 687  # left and right end, the boards one walks on, the water
FLOATS = [A + 14 + i * 94.5 for i in range(8)]  # the barrels that carry it


def float_barrel(L, x, y, w, h, m='oak', v=0.5):
    """a barrel that lies in the water, seen from its side"""
    d = f'M{x + 5} {y}H{x + w - 5}Q{x + w + 3} {y + h / 2} {x + w - 5} {y + h}H{x + 5}Q{x - 3} {y + h / 2} {x + 5} {y}Z'
    L.shape(d, m, v, form='roll', line=1, reach=24)
    k = L.mask(d)
    for i in range(1, 6):
        q = y + h * i / 6
        L.stroke(f'M{x + 5} {q}H{x + w - 5}', 'walnut', 0.12, 0.7, 0.6, False)
    for q in (0.12, 0.34, 0.66, 0.88):
        L.shape(rect(x + w * q - 2.4, y - 1, 4.8, h + 2), 'iron', 0.46, form='roll', line=0.5, clip=k)
    L.shade(rect(x - 4, y + h * 0.66, w + 8, h * 0.4), 5, 0.42, '#1d3b48', clip=k)
    return k


def weed_line(L, y, n, high, gone=()):
    """weed grows on the barrels, never on open water"""
    F = [x for i, x in enumerate(FLOATS) if i not in gone]
    for i in range(n):
        q, h = F[i % len(F)] + R(L, 6, 80), R(L, high * 0.3, high) * (0.6 + 0.4 * math.sin(i * 1.7))
        L.shape(f'M{q - 3} {y}Q{q - 3} {y - h} {q} {y - h * 0.7}Q{q + 2} {y - h * 1.1} {q + 4} {y}Z', 'kelp', R(L, 0.2, 0.5), line=0, a=0.75)


def body(L, whole):
    """from the back to the front: shade under the deck, posts, barrels, beams, the deck"""
    L.shape(rect(A + 12, 594, B - A - 22, 60), 'ink', 0.2, line=0, grain=0, a=0.86)
    for i in range(17):  # boards far back, hardly seen
        plank(L, A + 16 + i * 45, 600, 8, 56, 'walnut', 0.16, veins=False, line=0.4)
    gone = () if whole else (2, 5)
    for i, x in enumerate(FLOATS):
        if i in gone:
            continue
        dy = 0 if whole else (0, 4, 0, -3, 5, 0, 2, 6)[i]
        k = float_barrel(L, x, 640 + dy, 86, 56, ('oak', 'driftwood', 'oak', 'walnut')[i % 4] if whole else ('driftwood', 'walnut')[i % 2], 0.52 if whole else 0.36)
        if not whole:
            for _ in range(5):
                L.shape(oval(x + R(L, 8, 78), 650 + R(L, 0, 26), R(L, 3, 9), R(L, 2, 4)), 'leaf_dark', R(L, 0.3, 0.6), line=0, a=0.6, clip=k)
    weed_line(L, KEEL, 60 if whole else 130, 9 if whole else 20, gone)
    # the long beam and its cross timbers
    q = A + 6
    while q < B - 8:
        w = min(188, B - 8 - q)
        sag = 0 if whole else R(L, -2, 4)
        plank(L, q, 607 + sag, w, 15, 'oak' if whole else 'driftwood', 0.5 if whole else 0.34, form='roll', line=0.95)
        q += w
    for i, x in enumerate([A + 8, *[f - 6 for f in FLOATS[1:]], B - 24]):
        if not whole and i in (3, 6):
            continue
        plank(L, x, 594, 13, 52, 'oak' if whole else 'walnut', 0.56 if whole else 0.42, line=0.9)
        if whole:
            for y in (612, 618):
                L.shape(oval(x + 6.5, y, 1.5, 1.5), 'iron', 0.6, line=0.3)
            for y in (628, 632, 636):  # lashings
                rope(L, f'M{x - 2} {y}Q{x + 6} {y + 2.6} {x + 15} {y}', 3.2)
    # the deck
    L.shade(rect(A + 6, 594, B - A - 12, 9), 3, 0.5)
    if not whole:  # the joists show where boards are missing
        plank(L, A + 6, 588, B - A - 12, 7, 'walnut', 0.36, veins=False, line=0.8)
    q, i, on = A, 0, []
    while q < B - 1:
        w = min(R(L, 74, 118), B - q)
        if B - q - w < 30:
            w = B - q
        if whole:
            plank(L, q, 584, w, 12, 'oak_light' if i % 3 else 'pine', 0.58 + R(L, -0.05, 0.05), line=0.95)
        elif i not in (3, 6):
            y = 584 + R(L, 0, 4)
            on.append((q + 6, q + w - 16))
            plank(L, q + R(L, 0, 5), y, w - R(L, 2, 14), 11, 'driftwood', 0.36 + R(L, -0.06, 0.08), line=0.95)
        q += w
        i += 1
    return on


@part('raft', A - 8, 500, B + 8, 690, 71)
def _(L):
    # a low rope rail at the back
    P = [A + 26, -330, -210, -90, 30, 150, 262]
    for a, b in zip(P, P[1:]):
        for y in (552, 568):
            rope(L, f'M{a} {y}Q{(a + b) / 2} {y + 9} {b} {y}', 2.6)
    for x in P:
        plank(L, x - 3.4, 546, 7, 42, 'oak', 0.5, line=0.8)
        L.shape(oval(x, 545, 4.8, 3), 'oak_light', 0.66, form='dome', line=0.7)
    body(L, True)
    # what hangs on its side: rope fenders, a net with shells, flowers
    for x in (-296, -12, 178):
        L.shade(oval(x - 4, 622, 9, 14), 3, 0.4)
        rope(L, f'M{x} 592V606', 2.6)
        for i in range(5):
            L.shape(oval(x, 608 + i * 5.6, 8.4 - abs(i - 2) * 0.8, 3.8), 'rope', 0.5 + 0.05 * (i % 2), form='roll', line=0.6)
    for x, f in ((-190, 'radish'), (90, 'yellow'), (290, 'blossom')):
        plank(L, x - 32, 598, 64, 13, 'walnut', 0.54, line=0.85)
        shrub(L, x, 602, 66, 15, f, 34, 7.6)
        for i in range(6):
            tail(L, x - 25 + i * 10, 606, R(L, 12, 26), 6, 0)
    # a post with a lantern at the far end
    L.shade(rect(A + 6, 522, 7, 66), 2, 0.3)
    plank(L, A + 10, 514, 8, 76, 'oak', 0.54, line=0.9)
    L.shape(oval(A + 14, 513, 6, 3.6), 'brass', 0.56, form='dome', line=0.7)
    bent(L, f'M{A + 17} 520Q{A + 30} 518 {A + 32} 526', 'iron', 2.2, 0.5)
    lantern_hanging(L, A + 32, 540)
    # ropes that tie it to the stern
    for y in (600, 612):
        rope(L, f'M{B - 18} {y}Q{B - 4} {y + 8} {B + 6} {y - 6}', 3.4)


@part('raft_wreck', A - 8, 534, B + 8, 690, 72)
def _(L):
    for x, t in ((A + 26, -9), (-210, 5), (30, 14), (262, -4)):
        h = 30 + R(L, 0, 14)
        a = math.tan(math.radians(t)) * h
        L.shape(f'M{x - 3.4} 590L{x - 3.4 + a} {590 - h}L{x + a} {586 - h}L{x + 3.6 + a} {591 - h}L{x + 3.6} 590Z', 'driftwood', 0.38, line=0.8)
    rope(L, 'M34 556Q90 598 140 582', 2.6)
    on = body(L, False)
    # moss on the boards that are left, and weed that hangs from them
    for a, b in on:
        for _ in range(2):
            w = R(L, 14, 30)
            moss(L, R(L, a, max(a + 1, b - w)), 586, w, 0.8)
        for i in range(3):
            trailing(L, R(L, a + 4, b - 4), 592, 1 if i % 2 else -1, R(L, 18, 40), 7, 5, 'round', 0.34, 'leaf_green')
    for i in (0, 1, 4, 6, 7):  # shells that settled on the barrels
        for _ in range(3):
            shells(L, FLOATS[i] + R(L, 16, 70), 656 + R(L, 0, 12), 1.4)
    # sea peas that sowed themselves
    for x, h in ((104, 24), (122, 34), (140, 26)):
        shrub(L, x, 590, 30, h, 'blossom', 24, 6.4)
    for y in (600, 612):
        rope(L, f'M{B - 18} {y}Q{B - 4} {y + 8} {B + 6} {y - 6}', 3.2)


@part('raft_field', -118, -34, 118, 4, 73)
def _(L):
    """one long bed: eight plants. The soil lies at y = -23"""
    L.shade(rect(-120, -22, 234, 24), 3, 0.4)
    L.shape(rect(-113, -26, 226, 8), 'soil', 0.36, line=0.4, grain=0, reach=5, texture=0.12, mottle=0.12)
    for i in range(110):
        L.shape(oval(R(L, -110, 110), R(L, -25, -21.6), R(L, 0.7, 1.9), 0.7), 'soil', R(L, 0.3, 0.75), line=0)
    for i, y in enumerate((-20, -10.4)):
        for x, w in ((-114, 96), (-18, 74), (56, 58)) if i else ((-114, 62), (-52, 92), (40, 74)):
            plank(L, x, y, w, 9.6, 'pine' if i else 'oak', 0.5 + R(L, -0.04, 0.05), line=0.75)
    for x in (-114, -40, 32, 105):
        plank(L, x, -22, 9, 23, 'oak', 0.58, veins=False, line=0.75)
        [L.shape(oval(x + 4.5, y, 1.1, 1.1), 'iron', 0.55, line=0.2) for y in (-15, -5)]
    plank(L, -117, -23, 234, 4.6, 'oak_light', 0.62, line=0.8)
    L.shade(rect(-114, -18.4, 228, 3), 1.2, 0.4)


@part('raft_spot', -112, -42, 112, 4, 74)
def _(L):
    """a free place: four pegs, a string, and a board without a word on it"""
    for x in (-104, -36, 36, 104):
        plank(L, x - 2.4, -17, 5, 18, 'oak_light', 0.56, line=0.7)
    for a, b in ((-104, -36), (-36, 36), (36, 104)):
        rope(L, f'M{a} -13Q{(a + b) / 2} -7 {b} -13', 1.6)
    plank(L, -2.6, -22, 5.2, 23, 'walnut', 0.5, line=0.7)
    L.shape('M-19 -39L19 -40L20 -21L-18 -20Z', 'oak_light', 0.62, grain=0, reach=18, line=0.85)
    L.stroke('M-12 -25V-31L0 -36L12 -31V-25Z', 'walnut', 0.2, 1.1, 0.8)


@part('raft_coop', -116, -146, 116, 4, 80)
def _(L):
    """a house for one hen and her opinions: boards, thatch, a round door with a ramp, a nest box, and the churn beside it"""
    x0, x1, top, foot = -86, 14, -70, -17  # the walls
    L.shade(rect(-94, -24, 118, 26), 4, 0.42)
    for x in (-80, -4):  # it stands on legs, out of the spray
        plank(L, x, -20, 7, 21, 'walnut', 0.46, line=0.8)
    L.shape(f'M-76 -15L-8 -2V-6L-68 -17Z', 'walnut', 0.36, line=0.6)
    wall = f'M{x0} {foot}V{top}L{(x0 + x1) / 2} -104L{x1} {top}V{foot}Z'
    L.shape(wall, 'sage', 0.5, line=0.9)
    k = L.mask(wall)
    for i in range(12):
        y = foot - 8 - i * 7.6
        L.shape(rect(x0 - 2, y, x1 - x0 + 4, 8), 'sage', 0.52 + R(L, -0.05, 0.05), grain=0, reach=30, line=0, clip=k)
        half = min(50, (y + 7.8 + 104) / 34 * 50) - 1  # the gable gets narrower
        if half > 2:
            L.stroke(f'M{-36 - half} {y + 7.8}H{-36 + half}', 'sage', 0.06, 0.8, 0.6, False)
    for x in (x0 - 1, x1 - 6):
        plank(L, x, top + 2, 7, foot - top - 1, 'oak', 0.54, line=0.75)
    plank(L, x0 - 4, foot - 3, x1 - x0 + 8, 7, 'oak', 0.5, line=0.8)
    L.shade(f'M{x0} {top + 12}L{(x0 + x1) / 2} -88L{x1} {top + 12}V{top + 2}L{(x0 + x1) / 2} -104L{x0} {top + 2}Z', 3, 0.5, clip=k)
    # the door: round above, dark inside, straw on its sill
    d = 'M-62 -20V-42Q-61 -58 -47 -58Q-33 -58 -32 -42V-20Z'
    L.shade('M-66 -18V-42Q-64 -62 -47 -62Q-34 -62 -32 -50V-18Z', 2, 0.4)
    L.shape(d, 'walnut', 0.12, line=1.6)
    q = L.mask(d)
    L.glow(oval(-45, -26, 14, 9), 6, 0.45, '#ffb35e', q)
    for i in range(26):
        x = R(L, -61, -33)
        L.stroke(f'M{x} -19Q{x + R(L, -3, 3)} -23 {x + R(L, -6, 6)} {R(L, -28, -23)}', 'yellow', R(L, 0.4, 0.9), 0.9, 0.95)
    bent(L, 'M-63.500 -19V-42Q-62 -60 -47 -60Q-32 -60 -30.500 -42V-19', 'oak_light', 3.6, 0.6)
    # the nest box with its small window; the game lays the eggs there
    L.shade(rect(-24, -46, 27, 24), 2.4, 0.4)
    plank(L, -22, -44, 28, 22, 'oak', 0.44, veins=False, line=0.8)
    L.shape(rect(-19, -40, 22, 12), 'walnut', 0.14, line=0.5)
    for i in range(20):
        x = R(L, -18, 2)
        L.stroke(f'M{x} -28Q{x + 2} -31 {x + R(L, -5, 5)} {R(L, -34, -30)}', 'yellow', R(L, 0.4, 0.85), 0.8, 0.95)
    plank(L, -24, -30, 32, 9, 'oak_light', 0.58, line=0.75)
    L.shape('M-26 -45L-22 -51H6L10 -45Z', 'red_cloth', 0.52, line=0.75)
    # the ramp
    L.shape('M-60 -20H-36L-62 1H-92Z', 'oak_light', 0.54, line=0.9)
    for i in range(4):
        t = 0.14 + i * 0.22
        L.stroke(f'M{-60 - 32 * t} {-20 + 21 * t}L{-36 - 26 * t} {-20 + 21 * t}', 'walnut', 0.24, 1.8, 0.95, False)
    # thatch, thick and combed, with a ridge of turf where flowers have settled
    L.shade(f'M-94 -62L-36 -100L22 -62V-56L-36 -93L-94 -56Z', 3, 0.4)
    roof = 'M-102 -60Q-98 -68 -92 -73L-46 -112Q-36 -120 -26 -112L20 -73Q27 -68 30 -60Q22 -56 14 -61L-36 -101L-86 -61Q-94 -56 -102 -60Z'
    L.shape(roof, 'canvas', 0.5, line=1)
    r = L.mask(roof)
    for i in range(110):
        t = R(L, 0, 1)
        side = -1 if i % 2 else 1
        x, y = -36 + side * t * 60, -113 + t * 48 + R(L, -4, 9)
        L.stroke(f'M{x} {y}l{side * R(L, 5, 10):.1f} {R(L, 4, 8):.1f}', 'yellow' if i % 3 else 'canvas', R(L, 0.2, 0.85), 1, 0.75)
    for side in (-1, 1):
        for i in range(9):
            t = i / 8
            x, y = -36 + side * (8 + t * 54), -101 + t * 42
            L.stroke(f'M{x} {y}l{side * 3} 5', 'canvas', 0.1, 1.2, 0.7)
    for i in range(7):
        moss(L, -54 + i * 4.4, -107 - 7 * math.sin(i / 6 * math.pi), 8, 0.9)
    for x, y, m in ((-50, -113, 'blossom'), (-39, -118, 'yellow'), (-28, -115, 'blossom')):
        bloom(L, x, y, 3.4, m)
    # a small vane: a fish that always knows the wind
    L.stroke('M-36 -117V-133', 'iron', 0.3, 1.8, 1, False)
    L.shape('M-52 -139L-45 -134Q-37 -141 -26 -135Q-22 -133 -20 -132Q-28 -126 -37 -127.500Q-42 -128.500 -45 -131L-52 -126Q-50 -132.500 -52 -139Z', 'brass', 0.56, form='dome', line=0.8)
    L.shape(oval(-26.4, -133, 1, 1), 'walnut', 0.1, line=0)
    # the churn: a barrel on a stand, a crank with a wooden grip, and a pan for what comes out
    L.shade(oval(62, 0, 34, 3.4), 2.4, 0.4)
    for x in (40, 80):
        L.shape(f'M{x - 4} 1L{x + 1} -26H{x + 7}L{x + 11} 1H{x + 5}L{x + 4} -18L{x + 2} 1Z', 'walnut', 0.5, line=0.8)
    plank(L, 40, -10, 50, 5, 'walnut', 0.44, line=0.7)
    b = 'M42 -46Q40 -34 42 -22H88Q90 -34 88 -46Q86 -54 78 -55H52Q44 -54 42 -46Z'
    L.shade('M36 -46H80V-16H38Z', 3, 0.35)
    L.shape(b, 'pine', 0.58, form='roll', line=0.95)
    k = L.mask(b)
    for y in (-48, -41.500, -34.500, -28):
        L.stroke(f'M43 {y}H87', 'walnut', 0.2, 0.7, 0.55, False)
    for x in (47, 79):
        L.shape(rect(x, -58, 5, 40), 'brass', 0.52, form='roll', line=0.55, clip=k)
    L.shape(rect(57, -59, 16, 7), 'oak', 0.6, line=0.75)
    L.shape(oval(65, -61, 3, 2.4), 'brass', 0.66, form='dome', line=0.5)
    L.shape(oval(65, -36, 7, 7), 'brass', 0.5, form='dome', line=0.7)


@part('raft_crank', -6, -20, 20, 6, 81)
def _(L):
    """turns at 0, 0"""
    L.shape('M-2.600 2.600L-2.400 -2.400L11 -13.500L14.400 -10.500Z', 'iron', 0.54, form='roll', line=0.7)
    L.shape(oval(0, 0, 3.8, 3.8), 'brass', 0.62, form='dome', line=0.6)
    L.shape(oval(13, -13, 4.4, 4.4), 'red_cloth', 0.6, form='dome', line=0.7)


@part('giant', -62, -80, 62, 14, 82)
def _(L):
    """three cauliflowers that decided to be one"""
    L.shade(oval(-3, 0, 40, 4), 3, 0.45)

    def big(x, l, a, m, v, plump):
        """a cabbage leaf of this size has ribs one can see, a pale edge, and shade at its foot"""
        leaf(L, x, -1, l, a, m, v, plump)
        if abs(a) > 50:
            return  # behind the others, only its edge is seen
        c, q = math.cos(math.radians(a)), math.sin(math.radians(a))
        at = lambda u, w: (x + w * c + u * q, -1 - u * c + w * q)
        A, B = at(l * 0.06, 0), at(l * 0.9, 0)
        L.stroke(f'M{A[0]:.1f} {A[1]:.1f}L{B[0]:.1f} {B[1]:.1f}', 'lettuce', 0.72, 1.6, 0.8)
        for i in range(4):
            u = l * (0.2 + 0.15 * i)
            for side in (-1, 1):
                P, Q, E = at(u, 0), at(u + l * 0.1, side * l * plump * 0.3), at(u + l * 0.2, side * l * plump * (0.62 - 0.09 * i))
                L.stroke(f'M{P[0]:.1f} {P[1]:.1f}Q{Q[0]:.1f} {Q[1]:.1f} {E[0]:.1f} {E[1]:.1f}', 'lettuce', 0.66, 0.9, 0.65)

    for i in sorted(range(11), key=lambda i: -abs(i - 5)):
        q = (i - 5) / 5
        big(q * 9, 60 - 12 * abs(q), q * 74, 'deep_leaf' if i % 2 else 'leaf_green', 0.4 + 0.12 * (1 - abs(q)), 0.42)
    L.shade(oval(0, -26, 31, 28), 4, 0.4)
    coral(L, 0, -30, 30, 27, 'blossom', 70)
    for q, l in ((-1, 36), (1, 36), (-0.45, 26), (0.5, 27)):
        big(q * 15, l, q * 46, 'leaf_green', 0.54 + 0.05 * q, 0.46)


@part('lump_weed', -30, -32, 30, 4, 75)
def _(L):
    L.shade(oval(-2, 0, 25, 3), 2, 0.4)
    for i in range(3):
        L.shape(oval(-10 + i * 10, -5, 14, 8), 'kelp', 0.24 + 0.06 * i, form='dome', line=0.6)
    for i in range(24):
        a = -236 + i * 7.4 + R(L, -4, 4)
        x = R(L, -13, 13)
        leaf(L, x, -3 - R(L, 0, 7), R(L, 12, 19), a + 90, 'kelp', R(L, 0.36, 0.66), 0.26, 'long')
    for i in range(7):
        L.shape(oval(R(L, -16, 16), R(L, -16, -4), 2.1, 2), 'lettuce', 0.6, form='dome', line=0.4)


@part('lump_plank', -34, -30, 34, 4, 76)
def _(L):
    L.shade(oval(-2, 0, 29, 3), 2, 0.4)
    for x, y, w, a, m, v in ((0, -4, 56, -2, 'walnut', 0.36), (-2, -10, 50, 7, 'driftwood', 0.42), (3, -16, 44, -13, 'driftwood', 0.52)):
        t = math.radians(a)
        u, z = (math.cos(t) * w / 2, math.sin(t) * w / 2), 4.3
        L.shape(f'M{x - u[0]} {y - u[1] - z}L{x + u[0] - 4} {y + u[1] - z}L{x + u[0]} {y + u[1] - 1}L{x + u[0] - 5} {y + u[1] + z}L{x - u[0] + 3} {y - u[1] + z}L{x - u[0] - 3} {y - u[1]}Z', m, v, form='roll', line=0.85)
        L.stroke(f'M{x - u[0] * 0.8} {y - u[1] * 0.8}L{x + u[0] * 0.7} {y + u[1] * 0.7}', 'walnut', 0.1, 0.6, 0.6, False)
        L.shape(oval(x - u[0] * 0.7, y - u[1] * 0.7 - 1, 1.3, 1.3), 'copper', 0.4, line=0.3)
    moss(L, -20, -13, 26, 0.7)


@part('lump_shell', -28, -36, 28, 4, 77)
def _(L):
    L.shade(oval(-2, 0, 21, 3), 2, 0.4)
    L.shape('M-17 1Q-15 -14 -13 -24Q-2 -30 11 -25Q14 -12 18 1Z', 'driftwood', 0.38, form='column', line=0.95)
    L.shape(oval(-1, -25, 12, 3.6), 'driftwood', 0.62, line=0.7)
    for i in range(15):
        x, y = R(L, -13, 13), R(L, -20, -3)
        r = R(L, 3, 4.8)
        L.shape(f'M{x - r} {y + r * 0.7}Q{x - r * 0.6} {y - r * 0.6} {x - r * 0.35} {y - r * 0.8}H{x + r * 0.35}Q{x + r * 0.6} {y - r * 0.6} {x + r} {y + r * 0.7}Z', 'chalk', R(L, 0.4, 0.66), form='dome', line=0.55)
        L.shape(oval(x, y - r * 0.7, r * 0.38, r * 0.2), 'ink', 0.3, line=0)
    for x in (-15, 12, 19):
        shells(L, x, -1.6, 1.8)


@part('lump_net', -34, -28, 34, 4, 78)
def _(L):
    L.shade(oval(-2, 0, 29, 3), 2, 0.4)
    d = 'M-29 1Q-25 -12 -13 -15Q-6 -25 5 -20Q17 -20 21 -10Q29 -7 29 1Z'
    L.shape(d, 'rope', 0.3, form='dome', line=0.9)
    k = L.mask(d)
    for i in range(16):
        x = -40 + i * 5.4
        L.shape(f'M{x} 2Q{x + 9} -12 {x + 23} -26H{x + 24.2}Q{x + 10.4} -12 {x + 1.3} 2Z', 'rope', 0.84, line=0, grain=0, clip=k)
        L.shape(f'M{x + 22} 2Q{x + 12} -12 {x} -26H{x + 1.2}Q{x + 13.3} -12 {x + 23.2} 2Z', 'rope', 0.08, line=0, grain=0, clip=k)
    for x, y, m in ((-16, -11, 'red_cloth'), (4, -18, 'cream'), (20, -8, 'red_cloth')):
        L.shape(oval(x, y, 5, 4.3), m, 0.56, form='dome', line=0.75)
    bent(L, 'M-4 -4Q3 2 10 -5L14 -9', 'iron', 2.4, 0.5)


@part('lump_chest', -30, -40, 30, 4, 79)
def _(L):
    L.shade(rect(-27, -20, 48, 21), 3, 0.45)
    for i in range(2):
        plank(L, -24, -19 + i * 9.6, 48, 9.8, 'walnut', 0.42 + 0.05 * i, veins=False, line=0.8)
    L.shape('M-26 -18Q-26 -33 -14 -33H14Q26 -33 26 -18Z', 'oak', 0.44, form='dome', line=0.95)
    for x in (-20, 14):
        L.shape(rect(x, -33, 6, 34), 'iron', 0.46, form='column', line=0.6)
    L.shape(rect(-5, -21, 10, 10), 'brass', 0.52, form='dome', line=0.7)
    L.shape(oval(0, -16.4, 1.4, 1.8), 'ink', 0.2, line=0)
    for x in (-18, -9, 0):
        moss(L, x, -31, 15, 0.8)
    shells(L, 20, -2, 1.8)


if __name__ == '__main__':
    n = sys.argv[2:] or [k for k in BOAT if k.startswith(('raft', 'lump', 'giant'))]
    y = 0
    P = [BOAT[k][1]() for k in n]
    o = np.full((sum(p.shape[0] for p in P), max(p.shape[1] for p in P), 3), (226, 205, 168), np.float32)
    for p in P:
        t = p[..., 3:].astype(np.float32) / 255
        q = o[y : y + p.shape[0], : p.shape[1]]
        q += (p[..., [2, 1, 0]] - q) * t
        y += p.shape[0]
    cv2.imwrite(sys.argv[1], np.clip(o, 0, 255).astype(np.uint8))
