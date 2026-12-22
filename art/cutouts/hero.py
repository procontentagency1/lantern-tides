"""Cuts the portrait (art/sources/hero.png) into jointed parts: img/hero.webp and js/hero-art.js."""

import os

HERE = os.path.dirname(os.path.abspath(__file__))
os.makedirs(os.path.join(HERE, 'work'), exist_ok=True)
import numpy as np, cv2, json
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi

SRC = np.array(Image.open(os.path.join(HERE, '..', 'sources', 'hero.png')).convert('RGB'))
H, W = SRC.shape[:2]
F = SRC.astype(float)
LUM = F @ [0.3, 0.59, 0.11]
PX = 9.4
OUT = 8.0
CX = 362
FOOT = 1555
INK = (13, 12, 16)  # picture pixels per game unit, atlas pixels per unit
S4 = 4


def pts(P, ox, oy):
    return np.array([(x / 3 + ox, y / 3 + oy) for x, y in P], float)


A = lambda P: pts(P, 170, 570)
B = lambda P: pts(P, 170, 860)
C = lambda P: pts(P, 210, 1080)


def dense(P, step=3):
    o = []
    n = len(P)
    for i in range(n):
        a, b = P[i], P[(i + 1) % n]
        k = max(1, int(np.hypot(*(b - a)) / step))
        o += [a + (b - a) * j / k for j in range(k)]
    return np.array(o)


def smooth(P, s):
    return np.stack([ndi.gaussian_filter1d(P[:, i], s, mode='wrap') for i in (0, 1)], 1)


def snap(P, r=6, s=1.1):
    """pull a hand-placed contour onto the painted ink line"""
    D = smooth(dense(P), 1.0)
    L = ndi.gaussian_filter(LUM, 0.8)
    T = np.roll(D, -1, 0) - np.roll(D, 1, 0)
    T /= np.hypot(*T.T)[:, None] + 1e-6
    N = np.stack([T[:, 1], -T[:, 0]], 1)
    q = np.arange(-r, r + 0.1, 0.5)
    v = np.stack(
        [
            ndi.map_coordinates(L, [(D[:, 1] + N[:, 1] * k), (D[:, 0] + N[:, 0] * k)], order=1, mode='nearest') + abs(k) * 3
            for k in q
        ],
        1,
    )
    k = q[v.argmin(1)] * (v.min(1) < 95)
    k = ndi.median_filter(k, 5, mode='wrap')
    return smooth(D + N * k[:, None], s)


def mask(P):
    m = Image.new('L', (W * S4 // 2, H * S4 // 2))
    ImageDraw.Draw(m).polygon([(float(x + 0.5) * 2, float(y + 0.5) * 2) for x, y in P], fill=255)
    return np.array(m.resize((W, H), Image.BOX)).astype(float) / 255


def ink(img, P, w=4.6, closed=True):
    """redraw the contour in the picture's own line weight, so no background is left on the edge"""
    k = 4
    x0, y0 = np.floor(P.min(0) - 8).astype(int)
    x1, y1 = np.ceil(P.max(0) + 8).astype(int)
    x0, y0 = max(0, x0), max(0, y0)
    m = Image.new('L', ((x1 - x0) * k, (y1 - y0) * k))
    d = ImageDraw.Draw(m)
    Q = [((x + 0.5 - x0) * k, (y + 0.5 - y0) * k) for x, y in P]
    if closed:
        Q = Q + Q[:2]
    d.line(Q, fill=255, width=int(w * k), joint='curve')
    a = np.array(m.resize((x1 - x0, y1 - y0), Image.BOX)).astype(float) / 255
    a = a[: H - y0, : W - x0]
    R = img[y0 : y0 + a.shape[0], x0 : x0 + a.shape[1]]
    al = R[..., 3]
    na = a + al * (1 - a)
    R[..., :3] = (np.array(INK) * a[..., None] + R[..., :3] * (al * (1 - a))[..., None]) / np.maximum(na, 1e-6)[..., None]
    R[..., 3] = na


def layer(rgb, al):
    return np.dstack([rgb.astype(float), al])


def grow(rgb, ok, n=12):
    """spread good colours outward so soft edges never pick up the background"""
    i = ndi.distance_transform_edt(~ok, return_distances=False, return_indices=True)
    return rgb[i[0], i[1]]


def inner(P, rgb=F, shrink=5):
    m = mask(P) > 0.5
    ok = ndi.binary_erosion(m, iterations=shrink)
    return grow(rgb, ok)


PART = {}


def keep(name, im, pivot):
    a = im[..., 3] > 0.02
    ys, xs = np.where(a)
    x0, x1, y0, y1 = xs.min() - 3, xs.max() + 4, ys.min() - 3, ys.max() + 4
    x0, y0 = max(0, x0), max(0, y0)
    c = im[y0:y1, x0:x1].copy()
    c[..., :3] *= c[..., 3:]
    w, h = max(1, round(c.shape[1] * OUT / PX)), max(1, round(c.shape[0] * OUT / PX))
    c = cv2.resize(c, (w, h), interpolation=cv2.INTER_AREA)
    c[..., :3] /= np.maximum(c[..., 3:], 1e-4)
    PART[name] = (
        Image.fromarray(
            np.dstack([np.clip(c[..., :3], 0, 255), np.clip(c[..., 3] * 255, 0, 255)]).round().astype('uint8'), 'RGBA'
        ),
        (x0 - pivot[0]) / PX,
        (y0 - pivot[1]) / PX,
        (x1 - x0) / PX,
        (y1 - y0) / PX,
    )


rect = lambda x0, y0, x1, y1: (lambda m: (m.__setitem__((slice(y0, y1), slice(x0, x1)), True), m)[1])(np.zeros((H, W), bool))
EYE = (CX + 9, 792)  # head pivot: between the eyes
# ---- hat
hat = snap(
    A(
        [
            (200, 385),
            (203, 300),
            (240, 215),
            (300, 140),
            (390, 75),
            (490, 45),
            (580, 38),
            (680, 50),
            (780, 90),
            (860, 155),
            (915, 235),
            (945, 320),
            (952, 385),
            (1010, 420),
            (1050, 470),
            (1075, 530),
            (1075, 580),
            (1058, 630),
            (1010, 680),
            (950, 720),
            (890, 748),
            (800, 760),
            (600, 770),
            (400, 768),
            (262, 760),
            (190, 730),
            (130, 690),
            (90, 640),
            (74, 580),
            (82, 520),
            (105, 470),
            (150, 420),
        ]
    )
)
hm = mask(hat)
hair_zone = (
    mask(
        A(
            [
                (600, 395),
                (500, 403),
                (400, 428),
                (310, 462),
                (240, 500),
                (150, 640),
                (205, 700),
                (250, 790),
                (420, 900),
                (780, 900),
                (900, 800),
                (905, 680),
                (975, 700),
                (960, 560),
                (938, 492),
                (860, 450),
                (760, 415),
                (680, 400),
            ]
        )
    )
    > 0.5
)
under = F.copy()
wing = (hm > 0.5) & ~ndi.binary_dilation(hair_zone, iterations=9)
under = np.where(wing[..., None], F, np.array([214, 166, 92.0]))
under = grow(under, ndi.binary_erosion(hm > 0.5, iterations=5))
hb = layer(under, hm)
ink(hb, hat)
hb[:, :, 3] *= 1
keep('hatBack', hb, EYE)
front = A(
    [
        (0, 0),
        (1140, 0),
        (1140, 520),
        (985, 520),
        (938, 494),
        (900, 468),
        (860, 449),
        (760, 416),
        (680, 402),
        (600, 398),
        (500, 406),
        (400, 432),
        (310, 466),
        (243, 502),
        (200, 520),
        (0, 520),
    ]
)
fm = mask(front)
hf = layer(under, hm)
hf[..., :3] = np.where((hair_zone | wing)[..., None], hf[..., :3], grow(F, ndi.binary_erosion((hm > 0.5), iterations=5)))
ink(hf, hat)
hf[..., 3] *= fm
arc = A([(243, 502), (310, 466), (400, 432), (500, 406), (600, 398), (680, 402), (760, 416), (860, 449), (900, 468), (938, 494)])
ink(hf, smooth(dense(np.vstack([arc, arc[::-1]])), 1.2), 4.6, False)
keep('hatFront', hf, EYE)
# ---- hair in front of the face
z = (
    mask(
        A(
            [
                (243, 496),
                (310, 460),
                (400, 426),
                (500, 400),
                (600, 392),
                (680, 396),
                (760, 410),
                (860, 443),
                (938, 488),
                (975, 600),
                (965, 700),
                (900, 690),
                (850, 668),
                (828, 725),
                (812, 620),
                (780, 600),
                (640, 600),
                (560, 580),
                (400, 600),
                (362, 725),
                (335, 672),
                (290, 645),
                (250, 690),
                (200, 692),
                (180, 630),
            ]
        )
    )
    > 0.5
)
d = (LUM < 92) & z & ((F[..., 0] - F[..., 2]) < 60)
lab, n = ndi.label(ndi.binary_erosion(d, iterations=2))
core = lab == np.argmax(ndi.sum(lab > 0, lab, range(n + 1)))
core |= np.isin(lab, [i for i in range(1, n + 1) if (lab == i).sum() > 400])
hm2 = ndi.binary_dilation(core, iterations=3) & d
hm2 = ndi.binary_fill_holes(ndi.binary_closing(hm2, iterations=1))
ha = np.clip(ndi.gaussian_filter(hm2.astype(float), 0.9) * 1.25, 0, 1)
keep('hair', layer(grow(F, ndi.binary_erosion(hm2, iterations=1)), ha), EYE)
HAIRC = np.median(F[ndi.binary_erosion(hm2, iterations=5)], 0)
# ---- ears
for nme, P in (
    (
        'earL',
        [(256, 700), (272, 664), (300, 649), (330, 664), (350, 700), (362, 740), (366, 790), (342, 809), (305, 797), (272, 762)],
    ),
    ('earR', [(893, 700), (874, 672), (846, 686), (830, 722), (820, 780), (822, 811), (850, 806), (880, 772), (893, 732)]),
):
    e = snap(A(P), 4)
    l = layer(inner(e, F, 3), mask(e))
    ink(l, e, 4.2)
    c = e.mean(0)
    keep(nme, l, c)
# ---- features, lifted off the flat skin
SK = np.median(F[782:800, 366:372].reshape(-1, 3), 0)
diff = np.abs(F - SK).sum(-1)


def feat(name, box, lo=26, hi=85, piv=None, ell=None):
    x0, y0, x1, y1 = [box[0] / 3 + 170, box[1] / 3 + 570, box[2] / 3 + 170, box[3] / 3 + 570]
    m = rect(int(x0), int(y0), int(x1), int(y1))
    al = np.clip((diff - lo) / (hi - lo), 0, 1) * m
    if ell:
        yy, xx = np.mgrid[:H, :W]
        al = (
            np.clip(
                (1.12 - np.hypot((xx - (x0 + x1) / 2) / ((x1 - x0) / 2), (yy - (y0 + y1) / 2) / ((y1 - y0) / 2))) / 0.14, 0, 1
            )
            * m
        )
    al = al * (~ndi.binary_dilation(hm2, iterations=3) if not ell else 1)
    keep(name, layer(F, al), piv or ((x0 + x1) / 2, (y0 + y1) / 2))
    return ((x0 + x1) / 2 - EYE[0]) / PX, ((y0 + y1) / 2 - EYE[1]) / PX


POS = {}
POS['eyeL'] = feat('eyeL', (418, 592, 528, 720), ell=1)
POS['eyeR'] = feat('eyeR', (692, 596, 792, 722), ell=1)
POS['browL'] = feat('browL', (462, 528, 532, 562))
POS['browR'] = feat('browR', (696, 536, 766, 566))
POS['blushL'] = feat('blushL', (415, 735, 490, 772), 12, 60)
POS['blushR'] = feat('blushR', (725, 740, 780, 775), 12, 60)
POS['nose'] = feat('nose', (612, 730, 640, 756))
POS['mouth'] = feat('mouth', (578, 818, 634, 856))
# ---- collar with the neck and the open front
col = snap(
    B(
        [
            (480, 40),
            (440, 42),
            (408, 72),
            (396, 108),
            (418, 160),
            (450, 212),
            (484, 176),
            (525, 184),
            (568, 205),
            (601, 326),
            (626, 205),
            (662, 184),
            (676, 168),
            (702, 218),
            (728, 150),
            (728, 110),
            (706, 76),
            (664, 60),
            (650, 60),
            (640, 30),
            (482, 30),
        ]
    ),
    3,
    0.8,
)
l = layer(inner(col, F, 2), mask(col))
ink(l, col, 3.6)
nk = mask(B([(478, 36), (650, 50), (655, 120), (662, 190), (601, 330), (560, 200), (526, 170), (470, 95)])) > 0.5
l[..., :3] = np.where((nk & (l[..., 3] > 0.9))[..., None], F, l[..., :3])
l[: int(860 + 58 / 3)] *= 1
keep('collar', l, (EYE[0], 925))
# ---- shirt front as a flat cloth: sleeves and side lines taken away, ready to be wrapped round the body
SHC = np.array([248, 234, 210.0])
y0, y1 = 886, 1107
cloth = F.copy()
X = np.arange(W)
for y in range(y0, y1):
    t = y * 3 - 860 * 3
    xl = np.interp(t, [80, 130, 200, 320, 450, 560, 650, 750], [330, 330, 330, 335, 345, 345, 340, 330]) / 3 + 170
    xr = np.interp(t, [80, 130, 200, 320, 450, 560, 650, 750], [780, 780, 805, 822, 818, 815, 822, 830]) / 3 + 170
    cloth[y, : int(xl)] = SHC
    cloth[y, int(xr) :] = SHC
cm = ndi.binary_dilation(mask(col) > 0.05, iterations=3)
cloth[cm] = SHC
for x0, x1, ya, yb in ((398, 455, 60, 215),):
    pass


def strapfix(yt, xs):  # straps carry on under the collar and over the shoulder
    row = cloth[yt].copy()
    return row


top = int(860 + 225 / 3)
for y in range(y0, top):
    for a, b, slope in ((332, 455, -0.12), (708, 808, 0.10)):
        a0, b0 = int(a / 3 + 170), int(b / 3 + 170)
        sh = int(round((top - y) * slope))
        seg = cloth[top, a0:b0].copy()
        cloth[y, a0:b0] = SHC
        cloth[y, a0 + sh : b0 + sh] = seg
al = np.zeros((H, W))
al[y0:y1, int(270 / 3 + 170) : int(850 / 3 + 170)] = 1
keep('shirt', layer(cloth, al), (EYE[0], 1112))


# ---- arms: sleeve, rolled cuff, forearm with hand. Pivots are the joints
def solid(name, P, piv, w=4.4, r=5, sh=3, src=F):
    e = snap(P, r)
    l = layer(inner(e, src, sh), mask(e))
    ink(l, e, w)
    keep(name, l, piv)


for sfx, SL, CU, HA, sho, elb in (
    (
        'L',
        [
            (250, 188),
            (214, 200),
            (170, 262),
            (120, 362),
            (76, 470),
            (52, 520),
            (48, 575),
            (110, 600),
            (200, 600),
            (270, 590),
            (290, 535),
            (315, 455),
            (305, 360),
            (285, 270),
        ],
        [
            (48, 572),
            (90, 554),
            (150, 546),
            (215, 562),
            (262, 592),
            (282, 625),
            (270, 700),
            (240, 738),
            (216, 728),
            (214, 690),
            (190, 664),
            (150, 655),
            (105, 662),
            (74, 686),
            (72, 728),
            (40, 712),
            (22, 668),
            (24, 606),
        ],
        [
            (82, 670),
            (78, 745),
            (50, 785),
            (48, 840),
            (72, 880),
            (112, 892),
            (152, 906),
            (190, 900),
            (208, 870),
            (218, 806),
            (252, 838),
            (276, 828),
            (262, 792),
            (212, 746),
            (216, 690),
            (190, 650),
            (120, 640),
        ],
        (268, 238),
        (152, 610),
    ),
    (
        'R',
        [
            (800, 165),
            (850, 196),
            (892, 260),
            (935, 372),
            (975, 482),
            (1006, 520),
            (1012, 570),
            (960, 600),
            (870, 610),
            (832, 590),
            (832, 470),
            (834, 330),
            (815, 250),
        ],
        [
            (836, 640),
            (870, 594),
            (930, 566),
            (985, 562),
            (1030, 590),
            (1040, 626),
            (1054, 668),
            (1038, 706),
            (1018, 706),
            (1012, 672),
            (985, 662),
            (940, 670),
            (905, 696),
            (880, 722),
            (888, 752),
            (860, 748),
            (845, 716),
        ],
        [
            (890, 690),
            (912, 744),
            (880, 785),
            (862, 812),
            (870, 836),
            (900, 834),
            (930, 820),
            (938, 880),
            (968, 904),
            (1000, 902),
            (1034, 880),
            (1072, 868),
            (1080, 826),
            (1062, 780),
            (1016, 744),
            (1014, 680),
            (980, 650),
            (920, 655),
        ],
        (822, 232),
        (948, 616),
    ),
):
    s_, e_ = B([sho])[0], B([elb])[0]
    solid('sleeve' + sfx, B(SL), s_, 2.8)
    solid('cuff' + sfx, B(CU), e_, 2.8, 4, 2)
    solid('hand' + sfx, B(HA), e_, 2.7, 4, 2)
    POS['arm' + sfx] = ((e_[0] - s_[0]) / PX, (e_[1] - s_[1]) / PX)
    h_ = B([(150, 835) if sfx == 'L' else (972, 838)])[0]
    POS['fore' + sfx] = ((h_[0] - e_[0]) / PX, (h_[1] - e_[1]) / PX)


# ---- trouser legs, straightened to a strip: the part behind the rails is rebuilt from the rows beside it
def leg(name, outer, inner_, cx):
    G = F.copy()
    rows = np.arange(1132, 1516)
    L = ndi.gaussian_filter(LUM, 0.6)
    xo, xi = [], []
    for y in rows:
        t = (y - 1080) * 3
        o = np.interp(t, *outer) / 3 + 210
        i = np.interp(t, *inner_) / 3 + 210
        r = []
        for q in (o, i):
            c = int(round(q))
            w = L[y, c - 4 : c + 5]
            r.append(c - 4 + w.argmin() if w.min() < 70 and t > 560 else q)
        xo.append(r[0])
        xi.append(r[1])
    xo = ndi.gaussian_filter1d(ndi.median_filter(np.array(xo, float), 7), 2.5)
    xi = ndi.gaussian_filter1d(ndi.median_filter(np.array(xi, float), 7), 2.5)
    n = len(rows)
    wd = 104
    U = np.zeros((n, wd, 3))
    a, b = np.minimum(xo, xi), np.maximum(xo, xi)
    for k, y in enumerate(rows):
        q = np.linspace(a[k] + 3.2, b[k] - 3.2, wd)
        yy = max(y, 1080 + 462 // 3)
        bad = False
        U[k] = np.stack([np.interp(q, X, G[yy, :, c]) for c in range(3)], 1)
    # anything that is not trouser blue or ink (rail seen between the legs) goes
    wrong = (U[..., 0] > U[..., 2] + 4) | ((U[..., 1] > U[..., 2] + 2) & (U.sum(-1) > 90))
    wrong = ndi.binary_dilation(wrong, iterations=2)
    ok = ~wrong
    ix = ndi.distance_transform_edt(~ok, return_distances=False, return_indices=True)
    U = U[ix[0], ix[1]]
    U[-10:] = U[-11]  # the last rows held bits of shoe
    if name == 'legL':
        U[int(n * 0.46) : int(n * 0.56), -6:] = U[int(n * 0.46) : int(n * 0.56), -7:-6]  # and a blot at the inner knee
    h = round(n * OUT / PX)
    w = round(wd * 0.96 * OUT / PX)
    PART[name] = (
        Image.fromarray(
            np.dstack([cv2.resize(U, (w, h), interpolation=cv2.INTER_AREA).clip(0, 255), np.full((h, w), 255.0)])
            .round()
            .astype('uint8'),
            'RGBA',
        ),
        0,
        0,
        (b - a).mean() / PX,
        n / PX,
    )
    POS[name] = [round(float(v), 2) for v in np.interp(np.linspace(0, n - 1, 15), np.arange(n), (b - a) / PX)]


leg(
    'legL',
    ([0, 355, 560, 900, 1150, 1200, 1235, 1300, 1330], [122, 121, 106, 98, 104, 103, 93, 94, 120]),
    ([0, 545, 700, 900, 1100, 1195, 1230, 1290, 1330], [446, 446, 430, 410, 388, 366, 370, 362, 340]),
    235,
)
leg(
    'legR',
    ([0, 355, 560, 900, 1150, 1200, 1235, 1300, 1330], [738, 738, 744, 740, 724, 722, 734, 728, 705]),
    ([0, 545, 700, 900, 1100, 1195, 1230, 1290, 1330], [446, 446, 436, 452, 466, 472, 460, 468, 495]),
    600,
)
# ---- shoe
sh = snap(
    C(
        [
            (140, 1312),
            (180, 1298),
            (260, 1300),
            (326, 1318),
            (334, 1370),
            (328, 1412),
            (270, 1424),
            (180, 1424),
            (84, 1422),
            (70, 1398),
            (82, 1366),
            (116, 1340),
        ]
    ),
    4,
)
l = layer(inner(sh, F, 3), mask(sh))
ink(l, sh, 4.2)
keep('shoe', l, C([(262, 1318)])[0])
# ---- brass button
bt = snap(B([(410, 768), (416, 748), (434, 740), (452, 748), (458, 768), (450, 790), (434, 797), (417, 789)]), 3)
l = layer(inner(bt, F, 2), mask(bt))
ink(l, bt, 3)
keep('button', l, bt.mean(0))
# ---- sleeve cloth as a straight strip from shoulder to elbow, so an arm can bend without being squashed
for sfx, SL, sho, elb in (
    (
        'L',
        [
            (250, 188),
            (214, 200),
            (170, 262),
            (120, 362),
            (76, 470),
            (52, 520),
            (48, 575),
            (110, 600),
            (200, 600),
            (270, 590),
            (290, 535),
            (315, 455),
            (305, 360),
            (285, 270),
        ],
        (268, 238),
        (152, 610),
    ),
    (
        'R',
        [
            (800, 165),
            (850, 196),
            (892, 260),
            (935, 372),
            (975, 482),
            (1006, 520),
            (1012, 570),
            (960, 600),
            (870, 610),
            (832, 590),
            (832, 470),
            (834, 330),
            (815, 250),
        ],
        (822, 232),
        (948, 616),
    ),
):
    e = snap(B(SL), 5)
    m = mask(e) > 0.5
    src = inner(e, F, 3)
    a_, b_ = B([sho])[0], B([elb])[0]
    d = (b_ - a_) / np.hypot(*(b_ - a_))
    nn = np.array([-d[1] * -1, -d[0]])
    U = []
    LO = []
    HI = []
    n = 96
    q = np.arange(-90, 90, 0.5)
    for k in np.linspace(0, 1, n):
        p = a_ + (b_ - a_) * k
        c = p + nn * q[:, None]
        on = m[c[:, 1].round().astype(int), c[:, 0].round().astype(int)]
        LO.append(q[on].min() if on.any() else LO[-1])
        HI.append(q[on].max() if on.any() else HI[-1])
    LO = ndi.gaussian_filter1d(np.array(LO), 2.5)
    HI = ndi.gaussian_filter1d(np.array(HI), 2.5)
    for k, lo, hi in zip(np.linspace(0, 1, n), LO, HI):
        z = a_ + (b_ - a_) * k + nn * np.linspace(lo + (3 if sfx == 'L' else 6), hi - (6 if sfx == 'L' else 3), 72)[:, None]
        U.append(np.stack([ndi.map_coordinates(src[..., i], [z[:, 1], z[:, 0]], order=1) for i in range(3)], 1))
    U = np.array(U)
    al = np.repeat(np.clip(np.arange(n) / 14, 0, 1)[:, None] * 255, 72, 1)
    PART['arm' + sfx] = (Image.fromarray(np.dstack([U.clip(0, 255), al]).round().astype('uint8'), 'RGBA'), 0, 0, 1, 1)
    ix = np.linspace(0, n - 1, 13).round().astype(int)
    POS['armLo' + sfx] = LO[ix] / PX
    POS['armHi' + sfx] = HI[ix] / PX
for k in ('sleeveL', 'sleeveR'):
    PART.pop(k)
# ---- the collar cut still held a slice of the chin and its jaw line: that part becomes plain neck, open at the top
im, *rest = PART['collar']
A = np.array(im).astype(float)
h_, w_ = A.shape[:2]
lum = A[..., :3].mean(-1)
x0, x1 = int(w_ * 0.29), int(w_ * 0.735)
shade = np.median(A[int(h_ * 0.2) : int(h_ * 0.26), int(w_ * 0.42) : int(w_ * 0.6), :3], axis=(0, 1))
for x in range(x0, x1):
    d = [y for y in range(int(h_ * 0.21)) if lum[y, x] < 120 and A[y, x, 3] > 40]
    e = max(d) + 3 if d else int(h_ * 0.12)
    A[:e, x, :3] = shade
    A[:e, x, 3] = 255
print('neck shade', shade)
PART['collar'] = (Image.fromarray(A.clip(0, 255).round().astype('uint8'), 'RGBA'), *rest)
# ---- atlas
x = y = rowh = 0
pos = {}
AW = 1024
for k in sorted(PART, key=lambda k: -PART[k][0].height):
    im = PART[k][0]
    if x + im.width + 2 > AW:
        x = 0
        y += rowh + 2
        rowh = 0
    pos[k] = (x, y)
    x += im.width + 2
    rowh = max(rowh, im.height)
atlas = Image.new('RGBA', (AW, y + rowh))
meta = {}
for k, (im, ox, oy, w, h) in PART.items():
    atlas.paste(im, pos[k])
    meta[k] = [*pos[k], im.width, im.height, *[round(float(v), 3) for v in (ox, oy, w, h)]]
atlas.save(os.path.join(HERE, '..', '..', 'img', 'hero.webp'), quality=92, method=6, exact=True)
r = lambda v: [round(float(q), 3) for q in v]
open(os.path.join(HERE, '..', '..', 'js', 'hero-art.js'), 'w').write(
    '/* made by art/cutouts/hero.py: [atlas x, y, w, h, offset x, y from the joint, width, height in game units] */\nconst HERO_ART = '
    + json.dumps({'part': meta, 'pos': {k: r(v) for k, v in POS.items()}}, separators=(',', ':'))
    + ';\n'
)
v = Image.new('RGB', atlas.size, (200, 60, 160))
v.paste(atlas, (0, 0), atlas)
v.resize((v.width * 2, v.height * 2), 3).save(os.path.join(HERE, 'work', 'hero-parts.png'))
print(atlas.size, 'kulit', SK, 'rambut', HAIRC)
print({k: r(v) for k, v in POS.items()})
