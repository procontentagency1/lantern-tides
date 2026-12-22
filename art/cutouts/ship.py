from lib import *

S = SRC.copy()
leaf = (G > B + 22) & (G >= R - 12) & (L > 40)
pink = (R > G + 45) & (B > G + 5) & (R > 150)


def foliage(region, minA=40, extra=None, dark=95):
    m = ((leaf | pink) | (extra if extra is not None else False)) & region
    m = comps(m, minA)
    for _ in range(3):
        m |= ndi.binary_dilation(m) & region & (L < dark) & (B <= G + 12)
    m = ndi.binary_closing(m, iterations=1) & region
    return ndi.binary_fill_holes(m) & region if False else m


CREAM = np.array([253, 219, 161])


def wallbase(w, h=158):
    a = np.zeros((h, w, 3), int)
    for y in range(h):
        sy = 433 + y
        if y < 35:
            c = S[sy, 662:690].mean(0) if sy < 468 else np.array([190, 161, 130])
        else:
            c = np.array([190, 161, 130]) if y < 48 else CREAM
        a[y] = c
    # texture beam
    seg = S[433:467, 640:690]
    t = np.concatenate([seg, seg[:, ::-1]], 1)
    for x in range(w):
        a[0:34, x] = t[:, x % t.shape[1]]
    a[0] = [84, 63, 38]
    a[1:7] = [196, 184, 160]
    a[4:7] = [163, 154, 141]
    a[34:36] = [92, 62, 44]
    # cracks
    rng = np.random.RandomState(w)
    for _ in range(w // 40):
        x = rng.randint(12, w - 14)
        y = rng.randint(60, h - 12)
        if rng.rand() < 0.5:
            a[y : y + 7, x] = [190, 160, 118]
        else:
            a[y, x : x + 10] = [214, 180, 130]
    a[133, :] = (a[133] * 0.93).astype(int)
    a[36:, 0:2] = [60, 40, 30]
    a[36:, 2:6] = (a[36:, 2:6] * 0.8).astype(int)
    a[36:, w - 2 :] = [60, 40, 30]
    a[36:, w - 6 : w - 2] = (a[36:, w - 6 : w - 2] * 0.86).astype(int)
    return a


def put(a, box, at, src=None):
    s = S if src is None else src
    x0, y0, x1, y1 = box
    a[at[1] : at[1] + y1 - y0, at[0] : at[0] + x1 - x0] = s[y0:y1, x0:x1]


def topng(a):
    return Image.fromarray(a.clip(0, 255).astype('uint8'), 'RGB').convert('RGBA')


# ---------- DAPUR (lower-left) ----------
a = wallbase(275)
core = S.copy()
# window repaired by mirroring its clean right half corner (window 467..606)
for x in range(469, 498):
    core[474:491, x] = S[474:491, 467 + 606 - x]
put(a, (463, 474, 694, 575), (33, 41), core)
a[41:64, 33:36] = CREAM
a[41:48, 33:36] = [190, 161, 130]
put(a, (500, 575, 632, 591), (70, 142))
put(a, (500, 575, 564, 591), (33, 142))
put(a, (628, 575, 694, 591), (198, 142))
a_d = a
save(topng(a), 'front_kitchen')
# ---------- PERPUS (lower-right) ----------
a = wallbase(275)
put(a, (765, 468, 1020, 591), (5, 35))
a[36:, 0:2] = [60, 40, 30]
save(topng(a), 'front_library')
# ---------- KAMAR (upper-left): core + roof ----------
a = wallbase(275)
put(a, (444, 304, 694, 433), (14, 29))
for y in range(29, 60):
    a[y, 8:40] = a[y, 190:222] if False else a[y, 8:40]
a[29:36] = a_d[29:36]
a[148:158, 2:178] = CREAM
a[36:46, 14:26] = [190, 161, 130]
a[132:158, 2:30] = CREAM
save(topng(a), 'front_bedroom')
fA = foliage(
    poly([(376, 216), (506, 216), (524, 262), (524, 296), (486, 306), (476, 326), (450, 330), (432, 330), (428, 440), (376, 440)])
)
fA |= foliage(rect(380, 325, 432, 425))
fC = foliage(poly([(638, 228), (724, 228), (724, 300), (716, 356), (686, 356), (690, 300), (720, 296), (640, 262)]))
roof = poly(
    [
        (425, 304),
        (420, 296),
        (424, 288),
        (556, 218),
        (557, 210),
        (562, 207),
        (568, 208),
        (573, 214),
        (720, 290),
        (716, 297),
        (706, 296),
        (706, 304),
    ],
    [
        (592, 222),
        (592, 203),
        (590, 199),
        (590, 190),
        (598, 188),
        (586, 180),
        (584, 170),
        (592, 165),
        (630, 165),
        (639, 170),
        (639, 179),
        (628, 187),
        (635, 190),
        (635, 201),
        (632, 203),
        (632, 244),
    ],
)
side = rect(426, 300, 444, 433)
rk = S.copy()
m = roof | fA | fC | (side)
box = (376, 160, 726, 433)
save(cut(m, box), 'roof_bedroom')
# ---------- KACA (greenhouse) ----------
g = poly(
    [
        (752, 247),
        (757, 245),
        (760, 230),
        (755, 228),
        (757, 221),
        (773, 221),
        (774, 229),
        (768, 231),
        (768, 240),
        (773, 249),
        (812, 249),
        (815, 246),
        (822, 249),
        (866, 249),
        (869, 246),
        (876, 249),
        (918, 249),
        (922, 246),
        (930, 249),
        (968, 249),
        (972, 246),
        (982, 246),
        (1015, 280),
        (1020, 281),
        (1020, 289),
        (1012, 291),
        (1012, 296),
        (1024, 307),
        (1022, 317),
        (1014, 319),
        (1014, 390),
        (1028, 390),
        (1028, 398),
        (1014, 398),
        (1014, 411),
        (1027, 411),
        (1027, 417),
        (1014, 417),
        (1014, 433),
        (746, 433),
        (746, 403),
        (744, 403),
        (744, 306),
        (738, 305),
        (732, 302),
    ]
)
fD = foliage(rect(727, 316, 790, 382))
box = (727, 218, 1035, 433)
save(cut(g | fD, box), 'front_greenhouse')
rail = rect(782, 390, 1028, 398) | rect(750, 411, 1027, 417)
for x in (788, 828, 868, 907, 948, 973, 998):
    rail |= rect(x, 391, x + 6, 433)
save(cut(rail, box), 'rail_greenhouse')
# ---------- TANGGA ----------
t = S.copy()
im = cut(
    rect(705, 433, 760, 591)
    | poly([(706, 401), (717, 401), (718, 433), (707, 433)], [(742, 400), (751, 400), (752, 433), (743, 433)]),
    (705, 398, 760, 591),
    t,
)
save(im, 'ladder')
# ---------- JENDELA nook ----------
n = S.copy()
n[411:431, 700:746] = S[368:388, 700:746]
n[398:408, 700:746] = S[376:386, 700:746]
for i in range(15):
    n[332:433, 745 + i] = n[332:433, 712 - i]
for y in range(332, 350):
    n[y, 697:760] = n[y, 722]
im = cut(rect(705, 335, 760, 433), (705, 335, 760, 433), n)
d = ImageDraw.Draw(im)
d.rectangle([0, 0, 1, 98], fill=(50, 36, 30))
d.rectangle([53, 0, 54, 98], fill=(50, 36, 30))
save(im, 'nook')
# ---------- HULL ----------
hp = poly(
    [
        (333, 592),
        (336, 590),
        (1095, 590),
        (1130, 589),
        (1172, 585),
        (1173, 595),
        (1160, 599),
        (1158, 604),
        (1139, 645),
        (1119, 680),
        (1110, 686),
        (370, 686),
        (355, 652),
        (341, 603),
        (333, 602),
    ],
    [(384, 592), (390, 584), (400, 583), (407, 591)],
    [(1106, 592), (1108, 584), (1113, 582), (1120, 584), (1123, 592)],
)
save(cut(hp, (330, 575, 676, 690)), 'hull_l')
save(cut(hp, (676, 575, 841, 690)), 'hull_m')
save(cut(hp, (841, 575, 1176, 690)), 'hull_r')
ring = ((R - S[..., 0]) == 0) & False
yy, xx = np.mgrid[0:H, 0:W]
d = np.hypot(xx - 478.5, yy - 609.5)
ringm = (d <= 31) & (d >= 14)
save(cut(ringm, (446, 577, 512, 642)), 'ring')
# ---------- BOW rail + pole + flag ----------
r = S.copy()
for x in range(1053, 1098):
    r[540:556, x] = S[540:556, 1100 - (x % 8)]
for x in range(1053, 1092):
    r[562:576, x] = S[562:576, 1036 + (x % 6) + (0 if True else 0)] if False else S[562:576, 1090 + (x % 8)]
bow = poly([(1021, 547), (1149, 546), (1151, 552), (1149, 554), (1021, 555)]) | rect(1021, 566, 1143, 574)
for x0, x1 in ((1031, 1037), (1108, 1115), (1127, 1132), (1141, 1149)):
    bow |= rect(x0, 552, x1, 591)
r[552:591, 1036] = r[552:591, 1035]
save(cut(bow, (1018, 540, 1154, 591), r), 'rail_bow')
p = S.copy()
p[545:591, 1034:1054] = S[500:546, 1034:1054]
pm = rect(1040, 184, 1051, 591)
pm |= np.hypot(xx - 1044.5, yy - 172) < 9
pm |= rect(1039, 178, 1050, 186) | rect(1038, 226, 1052, 235)
save(cut(pm, (1030, 160, 1058, 591), p), 'pole')
fm = poly(
    [
        (922, 214),
        (935, 208),
        (955, 206),
        (985, 190),
        (1005, 184),
        (1036, 185),
        (1036, 232),
        (1010, 226),
        (985, 232),
        (965, 231),
        (945, 222),
        (925, 217),
    ]
)
fl = fm & ((R > B + 30) | (L < 70))
fl = ndi.binary_fill_holes(comps(fl, 60))
save(cut(fl, (922, 182, 1037, 235)), 'flag')
# ---------- PORCH ----------
vb = foliage(
    poly(
        [
            (362, 425),
            (384, 420),
            (470, 425),
            (570, 420),
            (570, 455),
            (520, 470),
            (500, 476),
            (485, 492),
            (470, 490),
            (452, 492),
            (455, 520),
            (438, 522),
            (420, 520),
            (405, 520),
            (400, 470),
            (385, 490),
            (362, 482),
        ]
    ),
    30,
)
por = poly([(357, 452), (420, 430), (436, 430), (436, 440), (364, 466), (359, 463)]) | rect(382, 464, 392, 591)
por |= (
    poly([(392, 484), (407, 484), (406, 496), (400, 502), (398, 505), (396, 502), (390, 497)])
    | rect(397, 468, 400, 485)
    | rect(405, 460, 432, 464)
)
por |= rect(345, 535, 384, 544) | rect(350, 546, 451, 554) | rect(348, 566, 449, 575)
for x0, x1 in ((347, 354), (363, 369), (422, 429)):
    por |= rect(x0, 540 if x0 < 400 else 552, x1, 591)
q = S.copy()
q[566:575, 388:405] = S[566:575, 405:422]
q[546:554, 392:402] = S[546:554, 402:412]
save(cut(por | (vb & rect(0, 0, 430, H)), (340, 415, 452, 591), q), 'porch')
side = rect(430, 466, 446, 591) & False
save(cut(vb & rect(430, 0, W, H), (430, 415, 575, 525)), 'vine')


# ---------- extra rooms ----------
def tint(a, fr, to):
    a = a.astype(float)
    l = a.mean(-1, keepdims=True) / np.mean(fr)
    return (np.array(to) * l).clip(0, 255).astype(int)


a = wallbase(275)
door = S[475:591, 790:863].copy()
teal = door[..., 1] > door[..., 0] + 20
red = tint(door, (48, 120, 118), (178, 66, 56))
door[teal] = red[teal]
a[42:158, 196:269] = door[:, ::-1]
win = a_d[41:142, 33:180][:, ::-1]
a[41:142, 14:161] = win
a[41:64, 157:161] = CREAM
a[41:48, 157:161] = [190, 161, 130]
a[142:158, 30:140] = CREAM
lan = S[476:522, 762:790]
a[43:89, 166:194] = lan
save(topng(a), 'front_workshop')
a = wallbase(165)
a[41:158, 88:150] = a_d[41:158, 200:262]
# round window from gable, crates below
rw = S[234:283, 539:588]
yy2, xx2 = np.mgrid[0:49, 0:49]
k = np.hypot(xx2 - 24, yy2 - 24) <= 23
reg = a[52:101, 22:71]
reg[k] = rw[k]
im = topng(a)
d = ImageDraw.Draw(im)


def crate(d, x, y, w, h, c=(190, 122, 66)):
    o = (62, 36, 20)
    d.rectangle([x, y, x + w, y + h], fill=o)
    d.rectangle([x + 2, y + 2, x + w - 2, y + h - 2], fill=c)
    n = max(2, h // 10)
    for i in range(n):
        yy0 = y + 2 + i * (h - 3) // n
        d.line([x + 2, yy0, x + w - 2, yy0], fill=tuple(int(v * 0.72) for v in c))
        d.line([x + 2, yy0 + 1, x + w - 2, yy0 + 1], fill=tuple(min(255, int(v * 1.18)) for v in c))
    for xx0 in (x + 3, x + w - 7):
        d.rectangle([xx0, y + 2, xx0 + 4, y + h - 2], fill=tuple(int(v * 0.86) for v in c))
        d.line([xx0 + 5, y + 2, xx0 + 5, y + h - 2], fill=o)


crate(d, 12, 124, 38, 33)
crate(d, 52, 132, 28, 25, (204, 140, 82))
crate(d, 20, 104, 26, 19, (204, 140, 82))
save(im, 'front_storeroom')
