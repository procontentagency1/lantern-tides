"""PICTURES: small paintings to hang. One picture is a scene, a subject in front of it, and a frame; each can be changed alone.
Simple shapes and few colours: a picture must read at a glance from across the room. python3 pictures.py out.png shows them all.
"""

import sys

from shapes import *

W, H = 60, 46  # the picture itself, without the frame


def flat(L, d, material, v=0.55, **k):
    """a calm area inside a picture: no outline"""
    L.shape(d, material, v, **{'line': 0, 'edge': 0.06, 'shade': 0.04, 'steps': 0.75, 'texture': 0.03, 'clip': L.inside, **k})


def ink(L, d, material, v=0.55, **k):
    """a thing in a picture: thin outline"""
    L.shape(d, material, v, **{'line': 0.42, 'edge': 0.16, 'shade': 0.1, 'clip': L.inside, **k})


# ---------- scenes ----------
def cloud(L, x, y, k=1, v=0.75):
    flat(
        L,
        f'M{x - 9 * k} {y}Q{x - 9 * k} {y - 4 * k} {x - 5 * k} {y - 4 * k}Q{x - 3 * k} {y - 8 * k} {x + k} {y - 6 * k}Q{x + 5 * k} {y - 7 * k} {x + 6 * k} {y - 3 * k}Q{x + 10 * k} {y - 3 * k} {x + 10 * k} {y}Z',
        'cloud',
        v,
    )


def sea_day(L):
    flat(L, rect(0, 0, W, H), 'sky', 0.62, g=-0.2)
    cloud(L, 15, 16)
    cloud(L, 47, 11, 0.7)
    flat(L, 'M0 25Q12 17 24 22Q36 15 46 21Q54 19 60 23V30H0Z', 'hills', 0.6)
    flat(L, rect(0, 27, W, 20), 'sea', 0.6, grain=0, reach=12, texture=0.1)


def sunset(L):
    flat(L, rect(0, 0, W, 30), 'shell', 0.62, g=-0.5)
    flat(L, oval(43, 24, 7, 7), 'yellow', 0.85)
    cloud(L, 16, 14, 0.9, 0.62)
    flat(L, rect(0, 26, W, 20), 'terracotta', 0.56, grain=0, reach=12, texture=0.12)
    for i in range(6):
        flat(L, rect(43 - 7 + i * 0.9, 28 + i * 3, 14 - i * 1.8, 1.1), 'yellow', 0.85)


def night(L):
    flat(L, rect(0, 0, W, H), 'blue', 0.28, g=-0.12)
    for x, y, r in ((8, 8, 0.8), (17, 15, 0.5), (27, 6, 0.6), (38, 13, 0.5), (55, 19, 0.7), (33, 20, 0.4), (5, 22, 0.5)):
        flat(L, oval(x, y, r, r), 'yellow', 0.95)
    flat(L, 'M47 4.500Q53.500 6 53 11.500Q51.500 16.500 45 15Q50.500 12.500 47 4.500Z', 'yellow', 0.92)
    flat(L, rect(0, 31, W, 16), 'blue', 0.16, grain=0, reach=12, texture=0.1)
    for i in range(4):
        flat(L, rect(44 + i, 33 + i * 3, 9 - i * 2, 0.8), 'yellow', 0.8, a=0.7)


def meadow(L):
    flat(L, rect(0, 0, W, H), 'sky', 0.7, g=-0.2)
    cloud(L, 44, 14, 0.9)
    flat(L, 'M0 27Q18 16 34 25Q48 18 60 24V46H0Z', 'green', 0.68)
    flat(L, 'M0 33Q22 25 60 33V46H0Z', 'leaf_green', 0.7)
    for i in range(16):
        x, y = 3 + i * 3.7, 38 + (i * 5 % 7)
        flat(L, oval(x, y, 0.8, 0.8), ('linen', 'yellow', 'red_cloth')[i % 3], 0.75)


def plain(L):
    flat(L, rect(0, 0, W, H), 'cream', 0.62, g=0.1, mottle=0.06)
    flat(L, rect(0, 34, W, 12), 'terracotta', 0.62)


SCENES = dict(sea_day=sea_day, sunset=sunset, night=night, meadow=meadow, plain=plain)


# ---------- subjects ----------
def eye(L, x, y, r=0.75):
    L.shape(oval(x, y, r, r * 1.15), 'iron', 0.1, line=0)


def cat(L):
    ink(L, oval(30, 39.5, 20, 4.6), 'red_cloth', 0.6)  # cushion
    ink(L, 'M12 37Q11 24 26 22Q42 20 47 31Q49 38 43 39H17Q12 39 12 37Z', 'terracotta', 0.72, form='dome')
    for x in (27, 32.5, 38):
        L.stroke(f'M{x} 22.6Q{x + 2} 26 {x + 1} 29', 'terracotta', 0.3, 1.5, 0.8)
    ink(L, 'M45 33Q52 39 41 40Q29 41.5 24 39.4Q22 37 25 36.6Q36 38.6 42 35Z', 'terracotta', 0.66)
    ink(
        L,
        'M10.500 30L11 21.500L16.500 25Q19 24.300 21.500 25L27 21.500L27.500 30Q28 37.500 19 37.500T10.500 30Z',
        'terracotta',
        0.76,
        form='dome',
    )
    flat(L, oval(19, 34.4, 4, 2.4), 'linen', 0.75)
    for s in (-1, 1):
        L.stroke(f'M{19 + s * 5.6} 31Q{19 + s * 3.9} 32.800 {19 + s * 2.2} 31', 'iron', 0.1, 0.75, 1, False)
    L.shape('M18.200 33H19.800L19 34Z', 'radish', 0.5, line=0)


def whale(L):
    ink(
        L,
        'M9 34Q8 20 25 19Q40 18.500 46 29Q50 30 51.500 24Q47 21 47.500 17Q52 17 53.500 20.500Q56 17.500 59 19Q58.500 24 55 25.500Q55 36 44 39.500Q12 43 9 34Z',
        'blue',
        0.6,
        form='dome',
    )
    flat(L, 'M9.600 34.500Q17 37 26 36.500Q36 37 43 38.800Q14 43 9.600 34.500Z', 'linen', 0.72)
    for x in (15, 20, 25, 30):
        L.stroke(f'M{x} 37.200Q{x + 1} 39 {x + 3} 40', 'glaze', 0.4, 0.45, 0.8)
    ink(L, 'M27 34Q31 42 36 41.500Q35.500 36 32 33Z', 'blue', 0.48)
    eye(L, 16.5, 31)
    L.stroke('M11 34Q15 35.500 18 34', 'iron', 0.2, 0.5, 0.9)
    for q in ('M24 18Q24 11 19 10', 'M25 18Q26 11 31 10'):
        L.stroke(q, 'sky', 0.95, 1.5, 0.95)


def girl(L):
    """seen from behind, looking out: no face needed, and it could be anyone"""
    flat(L, rect(0, 40, W, 6), 'oak', 0.5)
    ink(L, 'M23.500 46Q22 33 26.500 28.500H33.500Q38 33 36.500 46Z', 'linen', 0.68, folds=[('M30 30Q29 38 30.500 46', 2, -0.14)])
    ink(L, 'M24.600 19Q23 30 25.500 33.500Q30 35.500 34.500 33.500Q37 30 35.400 19Z', 'walnut', 0.4, grain=90)
    ink(L, oval(30, 20, 13, 3.6), 'yellow', 0.72, grain=0)
    ink(L, 'M23.500 19.500Q23.500 11.500 30 11.500T36.500 19.500Q30 21.800 23.500 19.500Z', 'yellow', 0.78, form='dome')
    flat(L, 'M23.500 17.600Q30 20 36.500 17.600V19.600Q30 22 23.500 19.600Z', 'red_cloth', 0.5)
    ink(L, 'M35.500 19.500Q41 24 39 29Q36.500 26 34.500 20.500Z', 'red_cloth', 0.6)
    ink(L, rect(-2, 38.5, W + 4, 2.4), 'oak_light', 0.6)
    for s in (-1, 1):  # arms resting on the rail
        ink(
            L,
            f'M{30 + s * 4.6} 30Q{30 + s * 11} 32 {30 + s * 11.5} 38L{30 + s * 8.6} 38.600Q{30 + s * 8} 35 {30 + s * 4.6} 34.500Z',
            'linen',
            0.62,
        )
        ink(L, oval(30 + s * 10, 38.700, 1.9, 1.3), 'shell', 0.7, line=0.3)


def boat(L):
    ink(L, 'M31 8V33', 'oak', 0.4, line=0.9)
    ink(L, 'M32 8Q46 18 47 31H32Z', 'linen', 0.75, folds=[('M34 20Q40 22 45 28', 2.4, -0.12)])
    ink(L, 'M30 12Q20 21 18 31H30Z', 'red_cloth', 0.62)
    ink(L, 'M13 33H49Q47 41 41 41.500H21Q15 41 13 33Z', 'oak', 0.6, grain=0)
    ink(L, 'M31 8L37 6L31 4.200Z', 'red_cloth', 0.6)
    for x in (4, 22, 44):
        L.stroke(f'M{x} 43.500Q{x + 5} 42 {x + 11} 43.500', 'cloud', 0.8, 0.9, 0.7)


def lighthouse(L):
    flat(L, 'M9 46Q12 34 22 33Q38 31 45 46Z', 'leaf_dark', 0.4)
    L.glow('M29 13L-4 4V20Z', 2, 0.5, clip=L.inside)
    ink(L, 'M23.500 36L25.500 16H32.500L34.500 36Z', 'linen', 0.62, form='column')
    for y, w in ((20, 7.9), (28, 9.4)):
        flat(L, f'M{29 - w / 2} {y}H{29 + w / 2}L{29 + w / 2 + 0.4} {y + 4}H{29 - w / 2 - 0.4}Z', 'red_cloth', 0.5)
    ink(L, rect(25.5, 10.5, 7, 5.5), 'yellow', 0.95)
    ink(L, 'M24 10.500L29 5.500L34 10.500Z', 'red_cloth', 0.55)
    ink(L, rect(23.6, 15.4, 10.8, 1.5), 'iron', 0.5)


def jar(L):
    for x, y, m in ((21, 13, 'red_cloth'), (30, 8.5, 'yellow'), (39, 13.5, 'radish'), (25.5, 19, 'linen'), (35, 19, 'blue')):
        L.stroke(f'M30 34Q{(x + 30) / 2 + (x - 30) * 0.2} 25 {x} {y}', 'leaf_dark', 0.6, 0.9, 1, False)
        for i in range(6):
            q = i * 1.047
            ink(L, oval(x + math.cos(q) * 2.5, y + math.sin(q) * 2.5, 1.9, 1.9), m, 0.68, line=0.26)
        ink(L, oval(x, y, 1.5, 1.5), 'brass', 0.7, line=0.2)
    leaf(L, 27, 27, 8, 205, 'leaf_green', 0.6)
    leaf(L, 33, 27, 8, -25, 'leaf_green', 0.6)
    ink(L, 'M23.500 27H36.500Q35 30 37 34Q38 41 30 41T23 34Q25 30 23.500 27Z', 'glaze', 0.62, form='column')


def gull(L):
    ink(L, rect(26, 33, 7, 14), 'oak', 0.5, grain=90)
    ink(L, 'M28.500 28V33.500M31.500 28V33.500', 'terracotta', 0.5, line=0.8)
    ink(L, 'M17 25Q22 15 33 17Q34 11 39.500 11.500Q44.500 12 44 17Q43 27 34 29.500Q24 31 13 27.500Z', 'linen', 0.78, form='dome')
    ink(L, 'M14 26.500Q20 18 31 19.500Q35 22 31 25Q24 28.500 11 27.500Z', 'glaze', 0.6)
    ink(L, 'M44 15L50 17.200L43.800 18.200Z', 'yellow', 0.55)
    eye(L, 41, 15.2, 0.85)


SUBJECTS = dict(cat=cat, whale=whale, girl=girl, boat=boat, lighthouse=lighthouse, jar=jar, gull=gull)

# name: scene, subject, frame material
PICTURES = {
    'nap': ('plain', 'cat', 'walnut'),
    'far_away': ('sea_day', 'girl', 'oak_light'),
    'big_blue': ('night', 'whale', 'brass'),
    'red_sail': ('sunset', 'boat', 'cream'),
    'on_duty': ('night', 'lighthouse', 'blue'),
    'for_the_table': ('plain', 'jar', 'green'),
    'good_morning': ('sea_day', 'gull', 'red_cloth'),
    'meadow_nap': ('meadow', 'cat', 'linen'),
}


def picture(scene, subject, frame, swap=None, border=4.5):
    L = Painting(W + border * 2, H + border * 2, seed=5)
    L.swap = swap or {}
    b = border
    L.shape(rect(0, 0, W + 2 * b, H + 2 * b), frame, 0.55, grain=0)
    move = L.px  # everything inside is drawn from the corner of the picture
    L.px = lambda q, dx=0, dy=0: move(q, dx + b, dy + b)
    L.inside = L.mask(rect(0, 0, W, H))
    SCENES[scene](L)
    if subject:
        SUBJECTS[subject](L)
    L.shade(rect(-0.5, -0.5, W + 1, 1.6), 1.2, 0.3)
    L.px = move
    return L.finish()


if __name__ == '__main__':
    import cv2

    A = [picture(*q) for q in PICTURES.values()]
    h, w = A[0].shape[:2]
    out = np.full((h * 2, w * 4, 3), (178, 214, 238), np.float32)
    for i, a in enumerate(A):
        y, x = i // 4 * h, i % 4 * w
        t = a[..., 3:].astype(np.float32) / 255
        out[y : y + h, x : x + w] += (a[..., [2, 1, 0]] - out[y : y + h, x : x + w]) * t
    cv2.imwrite(sys.argv[1], out.astype(np.uint8))
