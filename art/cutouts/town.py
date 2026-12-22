from lib import *

S = SRC.astype('uint8')
R_ = np.load(OUT + 'Rimg.npy')
Rm = np.load(OUT + 'Rm.npy')


def scal(w, h, line, seed=1, rmin=7, rmax=15, step=9):
    """scalloped canopy mask: everything below line(x)"""
    rng = np.random.RandomState(seed)
    m = np.zeros((h // 2 + 2, w // 2 + 2), 'uint8')
    x = -10
    while x < w + 20:
        r = rng.randint(rmin, rmax)
        y = line(x) + rng.randint(-5, 6)
        cv2.circle(m, (int(x / 2), int((y + r) / 2)), max(2, r // 2), 1, -1)
        x += step + rng.randint(-3, 4)
    ys = np.array([line(xx * 2) + 12 for xx in range(m.shape[1])]) / 2
    m |= (np.arange(m.shape[0])[:, None] >= ys[None]).astype('uint8')
    return np.repeat(np.repeat(m, 2, 0), 2, 1)[:h, :w] > 0


def img(a, m):
    return Image.fromarray(np.dstack([a, m.astype('uint8') * 255]).astype('uint8'), 'RGBA')


def paste_blob(a, m, src, sm, dst, seed):
    """copy patch src(x0,y0,x1,y1) to dst with scalloped edge on all sides"""
    x0, y0, x1, y1 = src
    w, h = x1 - x0, y1 - y0
    k = (
        scal(w, h, lambda x: 10, seed)
        & scal(w, h, lambda x: 10, seed + 1)[::-1]
        & scal(h, w, lambda x: 8, seed + 2).T
        & scal(h, w, lambda x: 8, seed + 3).T[:, ::-1]
    )
    k &= sm[y0:y1, x0:x1]
    dx, dy = dst
    H2, W2 = m.shape
    X0, Y0, X1, Y1 = max(0, dx), max(0, dy), min(W2, dx + w), min(H2, dy + h)
    if X1 <= X0 or Y1 <= Y0:
        return
    kk = k[Y0 - dy : Y1 - dy, X0 - dx : X1 - dx]
    pa = S_[y0:y1, x0:x1][Y0 - dy : Y1 - dy, X0 - dx : X1 - dx]
    a[Y0:Y1, X0:X1][kk] = pa[kk]
    m[Y0:Y1, X0:X1] |= kk


S_ = R_
# ---------- clean hill (no guild, no tower) ----------
R_ = R_.copy()
Rm = Rm.copy()
R_[60:480, 1016:1056] = R_[60:480, 1056:1096][:, ::-1]
Rm[60:480, 1016:1056] = Rm[60:480, 1056:1096][:, ::-1]
Rm[:480] = comps(Rm[:480], 3000)
S_ = R_
a = R_.copy()
m = Rm.copy()
m[650:] = 0
pt = R_[236:326, 1292:1364]
pt = np.concatenate([pt, pt[:, ::-1]], 1)
pt = np.concatenate([pt, pt[::-1]], 0)
pt = np.tile(pt, (4, 6, 1))
a[440:640, 1016:1590] = pt[:200, :574]
a[330:640, 1290:1590] = np.where((np.arange(330, 640)[:, None] > 400)[..., None], pt[:310, :300], a[330:640, 1290:1590])
a[262:640, 1190:1292] = pt[:378, :102]
rng = np.random.RandomState(4)
cl = [(1290, 232, 1366, 330), (1296, 238, 1372, 318), (1500, 340, 1560, 400)]
m[60:262, 1200:1290] &= False if False else m[60:262, 1200:1290]
m[205:265, 1222:1268] = 0  # cross + cap
for y in range(221, 470, 36):
    for x in range(1182, 1300, 48):
        s = cl[rng.randint(2)]
        paste_blob(a, m, s, np.ones_like(m), (x + rng.randint(-8, 8), y + rng.randint(-6, 6)), rng.randint(99))
for y in range(318, 600, 40):
    for x in range(1040 if y > 440 else 1262, 1590, 46):
        if y < 400 and x > 1470:
            continue
        s = cl[rng.randint(2)]
        paste_blob(a, m, s, np.ones_like(m), (x + rng.randint(-8, 8), y + rng.randint(-6, 6)), rng.randint(99))
m[60:480] = m[60:480]
for x in range(1016, 1600):
    pass
lab, n = ndi.label(m)
m = lab == np.argmax(np.bincount(lab.ravel())[1:]) + 1
HA, HM = a[60:600, 1016:1586], m[60:600, 1016:1586]
hill = np.concatenate([HA, HA[:, ::-1]], 1)
hillm = np.concatenate([HM, HM[:, ::-1]], 1)
hw = hill.shape[1]
hill0, hillm0 = hill, hillm.copy()
hs_ = lambda x: 540 * max(0, 1 - max(x, 0) / 230) ** 1.5
hillm &= scal(hw, 540, lambda x: max(hs_(x), hs_(hw - x)), 7)
hillr = hillm0 & scal(hw, 540, lambda x: hs_(hw - x), 7)
HILL = img(hill, hillm)
save(HILL, 'hill')
# ---------- stamps ----------
R, G, B = SRC[..., 0], SRC[..., 1], SRC[..., 2]
gm = ((G > R + 8) & (G > B - 6)) & poly(
    [
        (1183, 470),
        (1190, 425),
        (1235, 405),
        (1265, 392),
        (1300, 392),
        (1335, 415),
        (1356, 460),
        (1352, 520),
        (1300, 545),
        (1250, 560),
        (1200, 545),
    ]
)
gm = comps(gm, 60)
gm = ndi.binary_fill_holes(ndi.binary_closing(gm, iterations=2))
trunk = poly([(1274, 515), (1291, 515), (1292, 560), (1296, 590), (1270, 590), (1276, 560)])
tm = gm | trunk
TREE = cut(tm, (1180, 388, 1362, 591))
tc = np.array(TREE)


def rep(sprite):
    return sprite


save(TREE, 'tree')
BUSH = TREE.crop((0, 0, 182, 96))
QT = S[587:650, 1176:1290].copy()
QT[:4] = (250, 226, 176)
QT[0] = (120, 150, 90)


def quay(w, cl=0, cr=0):
    q = np.concatenate([QT] * (w // 114 + 2), 1)[:, :w]
    im = Image.fromarray(q, 'RGB').convert('RGBA')
    d = ImageDraw.Draw(im)
    cl and d.rectangle([0, 2, 2, 62], fill=(44, 40, 48, 255))
    cr and d.rectangle([w - 3, 2, w - 1, 62], fill=(44, 40, 48, 255))
    return im


def fl(i):
    return i.transpose(0)


TR = (1180, 388)


class Strip:
    def __init__(s, x0, x1):
        s.x0 = x0
        s.im = Image.new('RGBA', (x1 - x0, 605))

    def put(s, i, x, y):
        X = x - s.x0
        l = max(0, -X)
        if X < 0:
            i = i.crop((l, 0, i.width, i.height))
            X = 0
        s.im.alpha_composite(i, (X, y - 60))

    def tree(s, x, flip=False, dy=0, sc=1):
        t = fl(TREE) if flip else TREE
        if sc != 1:
            t = t.resize((int(t.width * sc), int(t.height * sc)), 0)
        s.put(t, x, 591 - t.height + dy)

    def bushes(s, x0, x1, seed=3):
        r = np.random.RandomState(seed)
        x = x0
        while x < x1:
            c = 0.5 + 0.3 * r.rand()
            b = BUSH.resize((int(182 * c), int(96 * c)), 0)
            s.put(b if r.rand() < 0.5 else fl(b), x - 30, 593 - int(b.height * (0.82 + 0.1 * r.rand())))
            x += r.randint(40, 66)


# pavilion symmetrical
pv = poly([(1473, 462), (1552, 404), (1600, 404), (1600, 591), (1490, 591), (1497, 500), (1486, 476)])
PV = cut(pv, (1470, 400, 1586, 591))
PAV = Image.new('RGBA', (232, 191))
PAV.paste(PV, (0, 0))
PAV.paste(fl(PV), (116, 0))
# ---------- HARBOUR ----------
T = Strip(-760, 2190)
# hill: right half original, then mirrored continuation
T.put(img(hill0, hillr), 1016, 60)
w = 440
mid = hill[:, :w][:, ::-1]
mm = hillm[:, :w][:, ::-1]
xs = [0, 130, 260, 330, 440]
ys = [430, 330, 196, 150, 196]
ln = lambda x: float(np.interp(x, xs, ys))
full = np.concatenate([HA[:, :w]], 1)[:, ::-1]
fm = HM[:, :w][:, ::-1]
T.put(img(full, fm & scal(w, 540, ln, 11)), 1016 - w, 60)
# real right block on top
k = Rm.copy()
k[480:, 1016:1174] = 0
k[:, 1016:1056] = 0
k[:, 1587:] = 0
k[652:] = 0
k[480:584, 1138:1174] = 1
R_[480:584, 1138:1153] = R_[480:584, 1153:1168][:, ::-1]
T.put(cut(k, (1016, 60, 1600, 665), R_), 1016, 60)
# left block
lb = np.zeros((H, W), bool)
a = SRC[298:480, 0:372]
r, g, b = a[..., 0], a[..., 1], a[..., 2]
sky = ((b > 195) & (b >= g - 6) & (b > r - 14) & (g > 125)) | ((r > 205) & (g > 215) & (b > 205))
lab, n = ndi.label(sky)
kp = np.unique(lab[0])
kp = kp[kp > 0]
lb[298:480, 0:372] = ~np.isin(lab, kp)
lb[404:591, 0:424] = 1
lb[480:652, 0:328] = 1
lb[591:652, 313:] = 0
lb &= ~(
    (np.arange(H)[:, None] < 330) & (SRC[..., 1] > SRC[..., 2] + 5) & (np.arange(W)[None] < 75) & (np.arange(H)[:, None] < 300)
)
PL = S.copy()
for x in range(372, 424):
    PL[404:436, x] = S[404:436, 371 - (x - 372) % 30]

for x in range(352, 424):
    PL[404:464, x] = S[404:464, 340 + abs((x - 352) % 22 - 11)]
for x in range(356, 384):
    PL[464:488, x] = S[464:488, 344 + (x % 6)]
# PL[425:462,356:424]=S[425:462,330:398][:, :] if False else S[430:431,345:346]
PL[464:536, 380:424] = PL[464:536, 379:335:-1]
T.put(cut(lb, (0, 60, 424, 665), PL), 0, 60)
# far-left & middle dressing
kq = scal(300, 300, lambda x: float(np.interp(x, [0, 45, 150, 300], [62, 44, 110, 200])), 21)
k2 = scal(300, 300, lambda x: float(np.interp(x, [0, 45, 150, 300], [62, 44, 110, 200])) + 14, 22, 5, 10, 15)
c = np.zeros((300, 300, 3), 'uint8')
c[:] = (34, 148, 184)
c[kq & ~k2] = (48, 172, 196)
hf = Image.new('RGBA', T.im.size)
hf.alpha_composite(img(c, kq), (330 + 760, 320 - 60))
hf.alpha_composite(T.im)
T.im = hf
T.put(HILL.resize((740, 351), 0), -740, 246)
for x, f, s in ((-560, 0, 1), (-420, 1, 1.1), (-250, 1, 1), (-190, 0, 1.3)):
    T.tree(x, f, 0, s)
T.bushes(-600, -40, 5)
T.bushes(330, 640, 8)
T.tree(395, True)
T.tree(520, False, 0, 0.92)
T.bushes(640, 1000, 2)
hs = poly([(293, 466), (318, 412), (326, 406), (424, 406), (424, 512), (293, 512)])
HS = cut(hs, (290, 400, 424, 591), PL)
HOUSE = Image.new('RGBA', (268, 191))
HOUSE.paste(HS, (0, 0))
HOUSE.paste(fl(HS), (134, 0))
T.put(HOUSE, 655, 400)
T.tree(850, True)
T.tree(590, True, 0, 0.8)
T.bushes(640, 960, 4)
fp = np.clip(pt[:140, :180].astype(float) * [0.62, 0.9, 0.98], 0, 255).astype('uint8')
u = T.im.crop((0, 0, 0, 0))
kf = np.ones((140, 180), bool)
T.put(img(fp, kf), 1004, 455)
T.put(cut(k, (1016, 60, 1600, 665), R_), 1016, 60)
T.bushes(1030, 1130, 9)
bt = comps((SRC[..., 1] > SRC[..., 0] + 20) & (SRC[..., 2] < 200) & rect(798, 212, 945, 249), 80)
T.put(cut(bt, (798, 212, 945, 249)), 798, 212)
# right continuation
T.put(PAV, 1470, 400)
T.tree(1600, True, 0, 0.56)
T.tree(1690, True)
T.put(HOUSE, 1800, 400)
T.tree(1960, False)
T.tree(1755, False, 0, 0.8)
T.bushes(1700, 2090, 12)
qk = k.copy()
qk[:584] = 0
T.put(quay(640, 1), -640, 587)
T.put(quay(1174 - 310), 310, 587)
T.put(quay(2110 - 1586, 0, 1), 1586, 587)
T.put(cut(k & rect(1174, 584, 1586, 652), (1174, 560, 1600, 665), R_), 1174, 560)
save(T.im, 'harbour')
# ---------- ISLANDS ----------
tw = poly(
    [
        (1193, 315),
        (1203, 300),
        (1230, 272),
        (1230, 262),
        (1238, 258),
        (1241, 217),
        (1244, 217),
        (1246, 258),
        (1254, 262),
        (1254, 272),
        (1290, 316),
        (1290, 321),
        (1280, 321),
        (1280, 365),
        (1240, 400),
        (1240, 398),
        (1205, 430),
        (1205, 321),
        (1193, 321),
    ]
)
TWs = S.copy()
for y in range(330, 400):
    TWs[y, 1240:1281] = S[y, 1240:1281]
base = S[352:366, 1203:1282]
TW = Image.new('RGBA', (104, 376))
TW.alpha_composite(
    cut(
        poly(
            [
                (1193, 315),
                (1203, 300),
                (1230, 272),
                (1230, 262),
                (1238, 258),
                (1240, 215),
                (1246, 215),
                (1246, 258),
                (1254, 262),
                (1254, 272),
                (1290, 316),
                (1290, 321),
                (1282, 321),
                (1282, 366),
                (1203, 366),
                (1203, 321),
                (1193, 321),
            ]
        ),
        (1190, 215, 1294, 366),
    ),
    (0, 0),
)
wl = S[330:366, 1203:1282].copy()
wl[:, 8:36] = S[352:353, 1211:1239] * 0 + S[330:366, 1236:1237] if False else wl[:, 8:36]
seg = S[350:366, 1203:1282]
rows = np.concatenate([seg, seg[::-1]] * 8)[:225]
TW.paste(Image.fromarray(rows, 'RGB'), (13, 151))
I = Strip(0, 1300)
I.put(HILL, 80, 90)
I.tree(60)
I.tree(210, True)
I.put(PAV, 430, 400)
I.put(PAV, 700, 400)
I.tree(470 - 20, False, 0, 0.56)
I.tree(830, True, 0, 0.56)
I.tree(625, True)
I.tree(900)
I.put(HOUSE, 1000, 400) if False else None
I.tree(1040, True)
I.bushes(110, 430, 3)
I.bushes(930, 1180, 6)
I.put(quay(1200, 1, 1), 50, 587)
save(I.im, 'isle_a')
I = Strip(0, 1300)
I.put(HILL.transpose(0).crop((0, 0, 1140, 540)).resize((1026, 486), 0), 150, 140)
I.put(HOUSE, 170, 400)
I.put(HOUSE, 820, 400)
I.tree(60, True)
I.tree(400)
I.put(TW, 590, 215)
I.tree(660, True)
I.tree(490, False, 0, 0.85)
I.tree(1040)
I.bushes(120, 1160, 14)
I.put(quay(1200, 1, 1), 50, 587)
save(I.im, 'isle_b')
# ---------- far teal hills (tile) ----------
w = 2400
per = lambda A, p: (lambda x: A[0] + sum(A[i] * np.sin((x % w) / w * 2 * np.pi * p[i - 1] + i * 1.7) for i in range(1, len(A))))
F = np.zeros((330, w, 4), 'uint8')
for line, c, sd in (
    (per([60, 34, 14], [2, 5]), (62, 178, 200), 1),
    (per([104, 30, 16], [3, 7]), (44, 166, 192), 2),
    (per([150, 26, 12], [2, 9]), (34, 150, 178), 3),
):
    k = scal(w, 330, line, sd, 8, 18, 11)
    k[:, -24:] |= False
    F[k] = c + (255,)
    s2 = scal(w, 330, lambda x: line(x) + 16, sd + 20, 6, 12, 16)
    F[k & ~s2] = tuple(int(v * 1.06) if v * 1.06 < 255 else 255 for v in c) + (255,)
save(Image.fromarray(F, 'RGBA'), 'far')
# lily pads
lm = (G > B + 20) & (L > 90)
for n, bx in dict(lily1=(222, 796, 320, 826), lily2=(1445, 832, 1568, 862), lily3=(290, 776, 336, 792)).items():
    q = comps(lm & rect(*bx), 25)
    q = ndi.binary_closing(q, iterations=2)
    save(cut(q, bx), n)

# ---------- foreground tree: branch + mirrored branch + trunk ----------
br = Image.open(OUT + 'branch.png')
GAP = 96
X0 = 812
t = Image.new('RGBA', (X0 + GAP + 812, 600))
d = ImageDraw.Draw(t)
cx = X0
OLn = (42, 26, 20, 255)
C = (112, 70, 46, 255)
pts = [
    (cx - 2, 166),
    (cx + GAP // 2, 205),
    (cx + GAP + 2, 166),
    (cx + GAP + 2, 234),
    (cx + GAP - 12, 300),
    (cx + GAP - 16, 470),
    (cx + GAP - 6, 555),
    (cx + GAP + 14, 594),
    (cx - 18, 594),
    (cx + 4, 555),
    (cx + 14, 470),
    (cx + 10, 300),
    (cx - 2, 234),
]
d.polygon(pts, fill=OLn)
m0 = Image.new('L', t.size, 0)
ImageDraw.Draw(m0).polygon(pts, fill=255)
mm = ndi.binary_erosion(np.array(m0) > 0, iterations=3)
ta = np.array(t)
yy, xx = np.mgrid[0 : t.height, 0 : t.width]
ta[mm] = C
ta[mm & (xx < cx + 38)] = (80, 50, 38, 255)
rng = np.random.RandomState(5)
for _ in range(135):
    x = rng.randint(cx - 6, cx + GAP + 6)
    y = rng.randint(200, 590)
    w, h = rng.randint(3, 8), rng.randint(10, 34)
    k = np.zeros_like(mm)
    k[y : y + h, x : x + w] = 1
    ta[k & mm] = (62, 40, 32, 255) if rng.rand() < 0.55 else ((150, 98, 60, 255) if x > cx + 34 else (100, 62, 42, 255))
t = Image.fromarray(ta, 'RGBA')
t.alpha_composite(br, (X0 + GAP, 0))
t.alpha_composite(br.transpose(0).crop((812 - X0, 0, 812, 262)), (0, 0))
c2 = br.crop((268, 20, 420, 185))
c1 = br.crop((60, 142, 232, 235))
c3 = br.crop((262, 95, 360, 185))
for c, x, y in (
    (c2.transpose(0), 742, -10),
    (c1, 727, -20),
    (c1.transpose(0), 737, 40),
    (c3, 774, 66),
    (c3.transpose(0), 812, 58),
    (c1, 722, -60),
    (c2, 750, -60),
):
    l = max(0, -y)
    c = c.crop((0, l, c.width, c.height))
    if x + c.width > X0 + GAP + 6:
        c = c.crop((0, 0, X0 + GAP + 6 - x, c.height))
    t.alpha_composite(c, (x, max(0, y)))
save(t, 'bigtree')
# ---------- ship wheel ----------
h = Image.new('RGBA', (50, 66))
d = ImageDraw.Draw(h)
o = (52, 32, 20, 255)
w1 = (188, 118, 60, 255)
w2 = (226, 164, 96, 255)
d.polygon([(18, 65), (21, 30), (29, 30), (32, 65)], fill=o)
d.polygon([(21, 63), (23, 32), (27, 32), (29, 63)], fill=w1)
import math

for i in range(8):
    a = i * math.pi / 4 + 0.39
    p = (25 + math.cos(a) * 22, 24 + math.sin(a) * 22)
    d.line([(25, 24), p], fill=o, width=6)
for i in range(8):
    a = i * math.pi / 4 + 0.39
    p = (25 + math.cos(a) * 21, 24 + math.sin(a) * 21)
    d.line([(25, 24), p], fill=w2, width=2)
d.ellipse([9, 8, 41, 40], outline=o, width=7)
d.ellipse([11, 10, 39, 38], outline=w1, width=3)
d.ellipse([20, 19, 30, 29], fill=o)
d.ellipse([22, 21, 28, 27], fill=(240, 196, 96, 255))
save(h, 'helm')
