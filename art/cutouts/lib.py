import numpy as np, cv2, os
from PIL import Image, ImageDraw
from scipy import ndimage as ndi

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = np.array(Image.open(os.path.join(HERE, '..', 'sources', 'boat.png')).convert('RGB')).astype(int)
H, W = SRC.shape[:2]
OUT = os.path.join(HERE, 'work', '')
os.makedirs(OUT, exist_ok=True)


def poly(*ps):
    m = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(m)
    for p in ps:
        d.polygon(p, fill=255)
    return np.array(m) > 0


def rect(x0, y0, x1, y1):
    m = np.zeros((H, W), bool)
    m[y0:y1, x0:x1] = 1
    return m


def cut(mask, box, img=None):
    img = SRC if img is None else img
    x0, y0, x1, y1 = box
    return Image.fromarray(np.dstack([img, mask * 255]).astype('uint8')[y0:y1, x0:x1], 'RGBA')


def comps(m, minA):
    l, n = ndi.label(m, np.ones((3, 3)))
    a = ndi.sum(m, l, range(n + 1))
    k = np.array(a) >= minA
    k[0] = False
    return k[l]


R, G, B = SRC[..., 0], SRC[..., 1], SRC[..., 2]
L = (R * 3 + G * 6 + B) / 10


def save(im, n):
    im.save(OUT + n + '.png')
    print(n, im.size)
