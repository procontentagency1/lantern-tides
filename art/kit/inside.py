"""THE SIX ROOMS, EMPTY: wall, panelling, floor, door, and beams from a row in rooms.py.
No ink on walls and floor and little contrast, so that people and things stand out. python3 inside.py out.png name"""

import sys

from masonry import *
from rooms import *

H = 210


def boards(L, W, q):
    """a wall of level boards"""
    y = 8
    while y < 142:
        h = float(L.r.uniform(12, 15))
        x = -float(L.r.uniform(0, 120))
        while x < W:
            w = float(L.r.uniform(110, 190))
            v = q['light'] + float(L.r.uniform(-0.045, 0.045))
            L.shape(
                rect(x, y, w, h), q['wall'], v, grain=0, reach=26, line=0, texture=0.04, edge=0.18, shade=0.26, g=0.05, steps=0.35
            )
            grain(L, max(0, x), y, min(W, x + w) - max(0, x), h, q['wall'], 0.6)
            L.stroke(f'M{x} {y}V{y + h}', q['wall'], 0.04, 0.4, 0.5, False)
            [L.shape(oval(x + 3.4, y + k, 0.6, 0.6), 'iron', 0.4, line=0, a=0.6) for k in (3.4, h - 3.4)]
            x += w
        L.stroke(f'M0 {y + h}H{W}', q['wall'], 0.04, 0.5, 0.55, False)
        y += h


def pieces(L, W, q):
    """a wall of a surface from masonry.py: battens, logs, chalked brick"""
    surface(L, q['wall'], rect(-2, 4, W + 4, 138), -2, 4, W + 4, 138, mix=q.get('mix'), quiet=0.5)


def glass(L, W, q):
    """the greenhouse: the bay behind glass, between white bars"""
    L.shape(rect(-4, 0, W + 8, 150), 'sky', 0.5, g=-0.34, line=0, texture=0.02, mottle=0.04, edge=0, shade=0)
    for x, y, k in ((84, 46, 1.2), (196, 32, 0.8), (318, 50, 1.35), (414, 30, 0.8)):
        L.shape(
            f'M{x - 40 * k} {y + 8 * k}Q{x - 36 * k} {y - 2 * k} {x - 22 * k} {y - 2 * k}Q{x - 14 * k} {y - 15 * k} {x} {y - 10 * k}Q{x + 14 * k} {y - 14 * k} {x + 18 * k} {y - 2 * k}Q{x + 34 * k} {y - 3 * k} {x + 38 * k} {y + 8 * k}Q{x} {y + 13 * k} {x - 40 * k} {y + 8 * k}Z',
            'cloud',
            0.74,
            line=0,
            steps=0.7,
        )
    L.shape(f'M-4 130V104Q50 78 120 100T244 96T360 104T{W + 4} 90V130Z', 'hills', 0.62, line=0)
    L.shape(f'M-4 134V118Q70 100 150 114T300 110T{W + 4} 116V134Z', 'leaf_green', 0.6, line=0, a=0.8)
    L.shape(rect(-4, 126, W + 8, 24), 'sea', 0.5, line=0, grain=0, reach=20, texture=0.12)
    for i in range(16):
        x, y = float(L.r.uniform(0, W)), float(L.r.uniform(129, 142))
        L.stroke(f'M{x:.1f} {y:.1f}H{x + float(L.r.uniform(8, 22)):.1f}', 'sea', 0.98, 0.6, 0.6)
    for x in (120, 300):  # light on the panes
        L.shape(f'M{x} 142L{x + 74} 8H{x + 98}L{x + 24} 142Z', 'cloud', 0.9, line=0, a=0.16)
    L.glass(rect(0, 6, W, 136))
    n = round(W / 55)
    bar = dict(veins=False, line=0.35)
    for i in range(n + 1):
        plank(L, W / n * i - 2, 6, 4, 138, 'panelling', 0.66, **bar)
    for y in (44, 96):
        plank(L, -2, y, W + 4, 3.6, 'panelling', 0.7, **bar)


def the_door(L, door, material, light):
    """a plank door with a frame, iron nails, and a small window"""
    X = door - 31
    L.shade(rect(X - 13, 66, 66, 124), 7, 0.4)
    plank(L, X - 3, 60, 7, 127, 'walnut', 0.52)
    plank(L, X + 58, 60, 7, 127, 'walnut', 0.46)
    plank(L, X - 6, 54, 74, 8, 'walnut', 0.56)
    for i in range(5):
        plank(L, X + 4 + i * 10.800, 62, 10.800, 125, material, 0.5 + (i % 2) * 0.05, line=0.35)
    L.shade(rect(X + 4, 61, 54, 4), 2.4, 0.55)
    L.shade(rect(X + 55, 61, 3, 126), 2, 0.4)
    if light == 'round':
        L.shape(oval(X + 31, 98, 19.6, 19.6), 'walnut', 0.55)
        o = oval(X + 31, 98, 15, 15)
        k = L.mask(o)
        L.shape(o, 'sky', 0.52, line=0.35)
        L.shape(f'M{X + 14} 105Q{X + 26} 96 {X + 34} 101T{X + 50} 99V122H{X + 14}Z', 'hills', 0.52, line=0, clip=k)
        L.glass(o)
        L.stroke(f'M{X + 31} 83V113M{X + 16} 98H{X + 46}', 'walnut', 0.4, 1.8, 1, False)
    else:
        arc = f'M{X + 16} 118V94Q{X + 16} 77 {X + 31} 77T{X + 46} 94V118Z'
        L.shape(f'M{X + 12.500} 121.500V94Q{X + 12.500} 73.500 {X + 31} 73.500T{X + 49.500} 94V121.500Z', 'walnut', 0.55)
        k = L.mask(arc)
        L.shape(arc, 'sky', 0.52, line=0.35)
        L.shape(f'M{X + 14} 108Q{X + 26} 100 {X + 34} 104T{X + 50} 103V122H{X + 14}Z', 'hills', 0.52, line=0, clip=k)
        L.shade(f'M{X + 46} 118V94Q{X + 46} 77 {X + 31} 77Q{X + 43} 82 {X + 42.500} 96V118Z', 1, 0.5, clip=k)
        L.glass(arc)
        L.stroke(f'M{X + 31} 77V118', 'walnut', 0.4, 1.7, 1, False)
        L.stroke(f'M{X + 16} 98H{X + 46}', 'walnut', 0.4, 1.7, 1, False)
    plank(L, X + 5, 134, 52, 6, 'walnut', 0.5)
    plank(L, X + 5, 170, 52, 6, 'walnut', 0.5)
    [L.shape(oval(X + 9 + i * 10.800, y, 0.9, 0.9), 'iron', 0.6, line=0.2) for i in range(5) for y in (137, 173)]
    L.shape(rect(X + 49, 146, 5, 11), 'brass', 0.4, line=0.35)
    knob(L, X + 51.500, 150, 2.2)
    L.shape(f'M{X + 1} 187H{X + 61}L{X + 65} 193H{X - 3}Z', 'oak', 0.5, grain=0, line=0.35)  # the step


def panelling(L, W, q):
    """the lower wall. below: 'boards'; 'frames', panels in a frame; or a surface from masonry.py, for tiles"""
    kind = q.get('below', 'boards')
    if kind != 'boards':
        if kind == 'frames':
            L.shape(rect(-2, 138, W + 4, 46), q['panel'], 0.5, line=0, grain=0, reach=30, texture=0.04)
            n = round(W / 48)
            for i in range(n):
                x, w = i * W / n + 6, W / n - 12
                L.shade(rect(x - 1.6, 145.4, w + 3.2, 31.2), 0.8, 0.5)
                L.shape(rect(x, 147, w, 28), q['panel'], 0.56, line=0, grain=90, reach=16, edge=0.3, shade=0.34, texture=0.045)
                grain(L, x + 1, 148, w - 2, 26, q['panel'], 0.6)
                L.stroke(f'M{x - 1.4} 176.400H{x + w + 1.2}V146', q['panel'], 0.94, 0.6, 0.6, False)
        else:
            surface(L, kind, rect(-2, 140, W + 4, 43), -2, 140, W + 4, 43, mix=q.get('tiles'), quiet=0.5)
        L.shade(rect(0, 141, W, 5), 2.4, 0.5)
        L.shape(rect(-2, 136.500, W + 4, 5.500), q['panel'], 0.74, line=0, grain=0, reach=20, edge=0.3, shade=0.5)
        if kind == 'frames':
            L.shape(rect(-2, 178, W + 4, 5), q['panel'], 0.62, line=0, grain=0, reach=20, edge=0.3, shade=0.4)
        return
    r = L.r
    x = 0
    while x < W:
        w = float(r.uniform(15, 21))
        L.shape(
            rect(x, 140, w, 42),
            q['panel'],
            0.5 + float(r.uniform(-0.07, 0.07)),
            grain=90,
            reach=16,
            line=0,
            texture=0.05,
            edge=0.3,
            shade=0.4,
        )
        L.stroke(f'M{x} 142V182', q['panel'], 0.02, 0.7, 0.75, False)
        x += w
    for _ in range(26):
        a, b = float(r.uniform(0, W)), float(r.uniform(144, 180))
        L.shape(oval(a, b, float(r.uniform(0.5, 1.8)), float(r.uniform(0.4, 1))), 'oak', 0.5, line=0, a=0.55)  # worn paint
    L.shade(rect(0, 141, W, 5), 2.4, 0.5)
    L.shape(rect(-2, 136.500, W + 4, 5.500), q['panel'], 0.74, line=0, grain=0, reach=20, edge=0.3, shade=0.5)


def floor(L, W, q):
    if q['floor'] in SURFACES:  # laid flat, then seen from the side: far pieces are lower and drawn together
        D, c = 62, W / 2

        def lean(z):
            t = np.clip((z[:, 1] + 6) / (D + 12), 0, 1)
            return np.stack([c + (z[:, 0] - c) * (0.84 + 0.16 * t), 180.4 + 26 * t**1.35], 1).astype(np.float32)

        P = L.mask(rect(-2, 181, W + 4, 30))
        x0, w = c - W * 0.62, W * 1.24
        flat(L, q['floor'], x0, w, D, lean, P, q.get('laid'))
        L.shade(rect(0, 180, W, 5), 3, 0.5)
        return
    r = L.r
    for i, (y0, y1, n) in enumerate(
        [(181, 187, 9), (187, 195.500, 7), (195.500, 206, 6)]
    ):  # floor boards widen towards the viewer
        x = -float(r.uniform(0, 40))
        while x < W:
            w = 440 / n * float(r.uniform(0.8, 1.3))
            L.shape(
                rect(x, y0, w, y1 - y0),
                q['floor'],
                0.46 + i * 0.05 + float(r.uniform(-0.06, 0.06)),
                grain=0,
                reach=26,
                line=0,
                texture=0.05,
                edge=0.22,
                shade=0.3,
                g=0.05,
            )
            grain(L, max(0, x), y0, min(W, x + w) - max(0, x), y1 - y0, q['floor'], 0.7)
            L.stroke(f'M{x} {y0}V{y1}', q['floor'], 0.02, 0.5, 0.8, False)
            x += w
        L.stroke(f'M0 {y1}H{W}', q['floor'], 0.02, 0.55, 0.7, False)
    L.shade(rect(0, 180, W, 5), 3, 0.5)


def bare(q):
    """wall, floor, door, and beams, still wet: indoors.py goes on painting on it"""
    W = q['width']
    L = Painting(W, H, 0, q['seed'])
    dict(paper=wallpaper, boards=boards, glass=glass, pieces=pieces)[q['kind']](L, W, q)
    if q['kind'] != 'glass':
        L.shade(rect(-9, 0, W + 18, 18), 9, 0.36)
        L.shade(rect(-9, 0, 14, H), 8, 0.3)
        L.shade(rect(W - 10, 0, 20, H), 12, 0.4)
    panelling(L, W, q)
    floor(L, W, q)
    the_door(L, *q['door'])
    plank(L, -4, -2, W + 8, 12, 'walnut', 0.5, line=0, reach=30)
    L.shade(rect(0, 9.5, W, 3), 2.4, 0.6)
    for x in (70, 214, 318, 452):
        if x < W - 20:
            plank(L, x, 1, 13, 16, 'oak', 0.5, line=0.4)  # ends of the beams
            L.shade(rect(x - 4, 16, 15, 4), 2, 0.4)
    plank(L, -4, 206, W + 8, 6, 'walnut', 0.34, line=0)
    plank(L, -3, 0, 7, H, 'walnut', 0.4, line=0)
    plank(L, W - 4, 0, 7, H, 'walnut', 0.34, line=0)
    return L


def empty_room(name, night=False):
    L = bare(STYLES[name])
    return L.night() if night else L.finish(False)


if __name__ == '__main__':
    cv2.imwrite(sys.argv[1], empty_room(sys.argv[2])[..., [2, 1, 0]])
