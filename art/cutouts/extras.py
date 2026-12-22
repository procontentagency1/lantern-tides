"""The shipping crate, the night stall, the tarp, and the two small islets, drawn on a coarse grid and doubled."""

from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import os, random

D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'img') + '/'
OL = (74, 40, 24, 255)


def new(w, h):
    i = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    return i, ImageDraw.Draw(i)


def line(i):  # a dark outline of one pixel, as in the painting
    a = i.getchannel('A').point(lambda v: 255 if v > 90 else 0)
    b = Image.new('L', i.size, 0)
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        b.paste(255, (dx, dy), a)
    o = Image.new('RGBA', i.size, (0, 0, 0, 0))
    o.paste(OL, (0, 0), b)
    o.alpha_composite(i)
    return o


def up(i, k=2):
    return i.resize((i.width * k, i.height * k), Image.NEAREST)


def save(i, n):
    i.save(D + n + '.webp', lossless=True, quality=100, method=6)


def op(n):
    return Image.open(D + n + '.webp').convert('RGBA')


# ---------- shipping crate ----------
i, d = new(26, 20)
d.rectangle((2, 6, 23, 18), '#b9784a')
d.rectangle((1, 3, 24, 7), '#cf9560')
[d.line([(2, y), (23, y)], '#8f5631', 1) for y in (11, 15)]
d.rectangle((9, 9, 16, 14), '#f8e4b6')
d.polygon([(10, 12), (12, 10), (13, 11), (15, 10), (14, 13), (11, 13)], '#c4524a')
d.line([(3, 4), (22, 4)], '#e8bd86', 1)
save(up(line(i)), 'crate')


# ---------- Salma's night stall ----------
def stall(open_):
    i, d = new(86, 84)
    [d.rectangle((x, 26, x + 3, 82), '#8f5631') for x in (6, 76)]
    if open_:
        d.rectangle((10, 34, 75, 60), '#f0c98c')
        d.rectangle((10, 34, 75, 37), '#d9a565')
        d.rectangle((14, 44, 40, 46), '#a8673a')
        [d.rectangle((x, 38, x + 4, 43), c) for x, c in ((16, '#c4524a'), (23, '#e8b13f'), (30, '#5fae4a'))]
        d.ellipse((50, 48, 66, 62), '#5c6570')
        d.rectangle((49, 50, 67, 52), '#7d8894')
        [d.point(q, '#ffffff') for q in ((55, 44), (56, 42), (60, 45), (61, 41))]
        d.rectangle((4, 60, 81, 64), '#e3bd84')
        d.rectangle((6, 65, 79, 82), '#b9784a')
        [d.line([(x, 66), (x, 82)], '#8f5631', 1) for x in range(16, 78, 11)]
        for x in (20, 43, 66):
            d.line([(x, 28), (x, 31)], '#5a3720', 1)
            d.ellipse((x - 3, 31, x + 3, 38), '#ffcf5a')
            d.point((x - 1, 33), '#fff6cf')
    else:
        d.rectangle((8, 34, 77, 82), '#9a7048')
        [d.line([(8, y), (77, y)], '#7a5434', 1) for y in range(41, 82, 8)]
        d.line([(10, 38), (75, 78)], '#c79a66', 4)
        d.line([(10, 78), (75, 38)], '#c79a66', 4)
        d.rectangle((30, 52, 56, 62), '#f8e4b6')
        [d.line([(34, y), (52, y)], '#7a5434', 1) for y in (55, 58)]
    A, B = ('#2f7f7c', '#f8ead0') if open_ else ('#5f7d78', '#cdbf9f')
    for n in range(8):
        x = 3 + n * 10
        d.polygon([(x + 3, 12), (x + 12, 12), (x + 10, 28), (x, 28)], A if n % 2 else B)
        d.pieslice((x, 23, x + 10, 32), 0, 180, A if n % 2 else B)
    d.rectangle((6, 9, 82, 12), '#b9784a')
    return up(line(i))


save(stall(False), 'stall_shut')
save(stall(True), 'stall_open')

# ---------- the kitchen: broken and under a tarp ----------
f = op('front_kitchen')
w, h = f.size


def dull(i, s, b, tint=None):
    a = i.getchannel('A')
    q = ImageEnhance.Brightness(ImageEnhance.Color(i.convert('RGB')).enhance(s)).enhance(b)
    if tint:
        q = Image.blend(q, Image.new('RGB', q.size, tint), 0.2)
    q = q.convert('RGBA')
    q.putalpha(a)
    return q


bf = f.copy()
win = dull(f.crop((36, 40, 178, 146)), 0.15, 0.42, '#26333f')
bf.paste(win, (36, 40), win)
random.seed(3)
o, d = new(w // 2, h // 2)
for x0, y0, x1, y1 in ((17, 26, 88, 36), (16, 66, 89, 56), (18, 45, 88, 49)):
    d.line([(x0, y0), (x1, y1)], '#b9834f', 7)
    d.line([(x0, y0 - 2), (x1, y1 - 2)], '#dcae78', 1)
    [d.point(q, '#4a2818') for q in ((x0 + 3, y0), (x1 - 3, y1))]
for x, y in ((8, 40), (98, 66), (6, 70)):
    d.line([(x, y), (x + 3, y + 5), (x + 1, y + 9)], '#b59a72', 1)
bf.alpha_composite(up(line(o)))
save(bf, 'front_kitchen_broken')
o, d = new(w // 2, h // 2)  # tarp
d.polygon([(2, 14), (w // 2 - 3, 14), (w // 2 - 2, 74), (108, 77), (84, 73), (60, 77), (34, 73), (12, 77), (1, 74)], '#d9c08a')
for x in (16, 38, 63, 88, 116):
    d.line([(x, 16), (x - 3, 73)], '#b99b62', 2)
    d.line([(x + 3, 16), (x + 1, 72)], '#eedcab', 1)
d.rectangle((1, 13, w // 2 - 2, 17), '#8f5631')
[d.rectangle((x, 12, x + 2, 20), '#ecd9a8') for x in range(8, w // 2 - 6, 22)]
d.rectangle((58, 38, 82, 54), '#f8e4b6')
d.line([(63, 50), (74, 42)], '#8f5631', 2)
d.rectangle((72, 40, 78, 44), '#7d8894')
save(up(line(o)), 'tarp')


# ---------- two islets from the ends of the painted islands ----------
def islet(src, x0, w):
    q = op(src)
    a = q.crop((x0, 0, x0 + w, q.height))
    o = Image.new('RGBA', (w * 2, q.height))
    o.paste(a, (0, 0))
    o.paste(a.transpose(Image.FLIP_LEFT_RIGHT), (w, 0))
    return o


save(islet('isle_a', 40, 330), 'islet_a')
save(islet('isle_b', 40, 250), 'islet_b')
