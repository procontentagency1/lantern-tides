"""SAMPLE: the bedroom put together as in the game, with light from the window. python3 sample.py out.png [hero.png]"""

import sys, time
from bedroom import *

T = time.time()
K = PIXELS
R0 = empty_room()
im = R0[..., :3].astype(np.float32) / 255
out = sys.argv[1]
from concurrent.futures import ProcessPoolExecutor


def paint_one(n):
    return n, THINGS[n][2]()


with ProcessPoolExecutor(4) as E:
    DONE = dict(E.map(paint_one, THINGS))


def paste(n, x, y):
    global im
    w, h, f = THINGS[n]
    z = DONE[n].astype(np.float32) / 255
    X, Y = int(round((x - MARGIN) * K)), int(round((194 - y - h - MARGIN) * K))
    a, b = max(0, -X), max(0, -Y)
    Z = z[b:, a:]
    Y, X = max(0, Y), max(0, X)
    Z = Z[: im.shape[0] - Y, : im.shape[1] - X]
    q = im[Y : Y + Z.shape[0], X : X + Z.shape[1]]
    q += (Z[..., :3] - q) * Z[..., 3:]


for q in [
    ('rugR', 184, -11),
    ('winB', 14, 44),
    ('painting', 256, 98),
    ('hanglamp', 312, 130),
    ('bed', 208, 0),
    ('nightstand', 149, 0),
    ('bigplant', 40, 0),
    ('tablelamp', 152, 43),
    ('books', 184, 43),
]:
    paste(*q)
H, W = im.shape[:2]
Y, X = np.mgrid[0:H, 0:W].astype(np.float32) / K


def beam(L, blur):
    z = np.zeros((H, W), np.float32)
    [cv2.fillPoly(z, [np.int32(np.array(q) * K)], 1, cv2.LINE_AA) for q in L]
    return cv2.GaussianBlur(z, (0, 0), blur)


shaft = beam([[(46, 60), (94, 60), (64, 206), (-14, 206)]], 24) * np.clip((Y - 60) / 60, 0, 1)
floor = beam(
    [[(8, 186), (38, 186), (28, 206), (-6, 206)], [(43, 186), (74, 186), (66, 206), (33, 206)]], 4
)  # window light falls to the lower left, like every shadow
near = np.exp(-(((X - 100) / 210) ** 2 + ((Y - 105) / 120) ** 2))
dark = (0.22 * (1 - near))[..., None]
im = im * (1 - dark * (1 - rgb('#7a6aa6')))
L_ = np.clip(shaft * 0.2 + floor * 0.34 + near * 0.1, 0, 1)[..., None]
im = im * (1 + L_ * 0.55 * rgb('#ffe9b8')) + (1 - im) * L_ * 0.3 * rgb('#ffd98a')
if len(sys.argv) > 2:  # the hero from the game, feet on the floor line
    z = cv2.imread(sys.argv[2], -1).astype(np.float32) / 255
    z = z[..., [2, 1, 0, 3]]
    x, y = int(118 * K), int((204 - 140) * K)
    q = im[y : y + z.shape[0], x : x + z.shape[1]]
    e = np.zeros(im.shape[:2], np.float32)
    cv2.ellipse(e, (int(185 * K), int(204.5 * K)), (17 * K, 3 * K), 0, 0, 360, 0.5, -1)
    e = cv2.GaussianBlur(e, (0, 0), 5)[..., None]
    im = im * (1 - e * (1 - rgb('#33233f')))
    q = im[y : y + z.shape[0], x : x + z.shape[1]]
    Z = z[: q.shape[0]]
    q += (Z[..., :3] * rgb('#fff3e2') - q) * Z[..., 3:]
cv2.imwrite(out, (np.clip(im, 0, 1)[..., ::-1] * 255).astype(np.uint8))
print(im.shape, round(time.time() - T, 1), 'seconds')
