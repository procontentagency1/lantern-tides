from lib import *

S = SRC.astype('uint8')


def rgba(a, m):
    return Image.fromarray(np.dstack([a, m.astype('uint8') * 255]).astype('uint8'), 'RGBA')


def smask(box):  # non-sky mask for hill skyline: sky = blue/white/light-blue clouds
    x0, y0, x1, y1 = box
    a = SRC[y0:y1, x0:x1]
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    sky = ((b > 195) & (b >= g - 6) & (b > r - 14) & (g > 125)) | ((r > 205) & (g > 215) & (b > 205))
    lab, n = ndi.label(sky)
    keep = np.unique(lab[0])
    keep = keep[keep > 0]
    return ~np.isin(lab, keep)


save_ = save
# ---- foreground branch ----
x1, y1 = 812, 262
a = SRC[:y1, :x1]
r, g, b = a[..., 0], a[..., 1], a[..., 2]
l = (r + g + b) / 3
m = (b < g - 12) | (l < 88) | (r > b + 14)
m[215:, 300:] = 0
m[150:, 430:] = 0
m[165:, 585:] = 0
m[108:215, 560:] = 0
m[105:160, 700:] = 0
m = comps(m, 60)
m = ndi.binary_closing(m, iterations=1)
save(rgba(a, m), 'branch')
# ---- clouds: matte against sky gradient ----
skyc = lambda y: np.array([8 + y * 0.085, 138 + y * 0.105, 226 + y * 0.055])


def cloud(box, name, kill=None, floor=0):
    x0, y0, x1, y1 = box
    a = SRC[y0:y1, x0:x1].astype(float).copy()
    al = np.zeros(a.shape[:2])
    for y in range(y0, y1):
        s = skyc(y)
        al[y - y0] = (a[y - y0, :, 0] - s[0] - 8) / (246 - s[0] - 8)
    al = al.clip(0, 1)
    al[al < 0.06] = 0
    if kill is not None:
        k = kill[y0:y1, x0:x1]
        al = cv2.inpaint((al * 255).astype('uint8'), k.astype('uint8'), 5, cv2.INPAINT_TELEA) / 255.0
        al = np.round(al * 12) / 12 * (al > 0.06) if False else al
    al *= np.minimum(1, (np.arange(y1 - y0)[::-1] / (70.0 if name == 'bank' else 28.0)))[:, None] if floor else 1
    e = np.minimum(1, np.minimum(np.arange(x1 - x0), np.arange(x1 - x0)[::-1] + (999 if x1 == 1600 else 0)) / 24.0)
    al *= e[None] if floor else 1
    if not floor:  # crumbs of the next cloud, cut off by the frame
        lab, n = ndi.label(al > 0.05)
        for i in range(1, n + 1):
            ys, xs = np.nonzero(lab == i)
            if len(ys) < 500 and (xs.min() == 0 or ys.min() == 0 or len(ys) < 12):
                al[lab == i] = 0
    o = np.dstack([np.full(al.shape, 250.0), np.full(al.shape, 252.0), np.full(al.shape, 250.0), al * 255])
    im = Image.fromarray(o.astype('uint8'), 'RGBA')
    save(im, name)
    return im


cloud((588, 106, 738, 160), 'cl1')
cloud((742, 50, 912, 122), 'cl2', (L < 70) | ((G > B + 5)), 0)
cloud((302, 234, 366, 254), 'cl3')
cloud((1375, 18, 1468, 52), 'cl5')
hm = np.zeros((H, W), bool)
hm[0:480, 1040:1600] = smask((1040, 0, 1600, 480))
hm[205:480, 790:1040] = 1
kill = hm | poly([(915, 176), (1060, 150), (1060, 240), (1000, 240), (915, 222)]) | rect(1030, 155, 1060, 480)
kill = ndi.binary_dilation(kill, iterations=3)
kill[45:130, 808:915] = 1
c = cloud((808, 0, 1600, 250), 'bank', kill, 1)
# ---- HILL block from right side; Guild etc. in front stays baked ----
box = (1016, 60, 1600, 665)
R_ = S.copy()
# pole + awning chain removal: mirror neighbours
for x in range(1033, 1054):
    R_[232:560, x] = S[232:560, 1054 + (1053 - x)]
for x in range(1018, 1034):
    R_[316:356, x] = S[356:396, x]
R_[380:432, 1016:1034] = S[270:322, 1054:1072]
m = np.ones((H, W), bool)
m[:480] = 0
m[60:480, 1054:1600] = smask((1054, 60, 1600, 480))
m[60:480, 1016:1054] = 0
for x in range(1016, 1054):
    m[262 + (abs(x - 1030) // 6) * 2 : 480, x] = 1
np.save(OUT + 'Rimg.npy', R_)
np.save(OUT + 'Rm.npy', m)
save(rgba(R_[60:665, 1016:1600], m[60:665, 1016:1600]), 't_right')

b = Image.open(OUT + 'bank.png')
n = np.array(b)
ex = n[:, -420:][:, ::-1].copy()
ex[..., 3] = (ex[..., 3] * np.linspace(1, 0, 420)[None] ** 0.7).astype('uint8')
save(Image.fromarray(np.concatenate([n, ex], 1), 'RGBA'), 'bank')
