"""TOWNSPEOPLE: one person is one row, and wears the body of the hero.

Everything that makes the hero look alive (joints, folds, neck, hands, breathing, every movement) is js/hero.js. A person borrows all of it. What
differs is dyed and cut here, from his own painted parts: skin, cloth, a waistcoat, a bib. What has a shape of its own (hair, hats, skirts, aprons,
shawls, things in the hand) is drawn on the same joints by js/wardrobe.js, which reads the same row. So a better hero makes everyone better, and
a skirt made for one person can be worn by all.

    python3 art/kit/people.py out.png    the dyed parts of everyone, to look at
    node tests/people.js                 everyone beside the hero, alive"""

import json
import os
import sys

import cv2
import numpy as np
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..', '..')

# the colours the hero was painted in: [lit, shaded]. Every pixel keeps its place between line, shade, and light, and only the colour changes
WAS = dict(
    skin=('#fec286', '#e7a066'),
    shirt=('#f8ead2', '#b2a28d'),
    legs=('#245571', '#142f43'),
    straw=('#fcd589', '#ce9e55'),
    shoe=('#894924', '#542d17'),
    strap=('#954a20', '#5e2c12'),
)
INK = np.array([15, 13, 17.0])
WARM = np.array([0.91, 0.82, 0.75])  # skin in the shade, as on the hero: warmer, never grey
SKIN = dict(fair='#fdd0a4', tan='#eeb07c', brown='#c98757', deep='#93593d')
HAIR = dict(black='#2b2730', brown='#5d3a28', red='#b5562e', grey='#cfc8c4', dark='#3b2821')
CLOTH = dict(
    white='#f8ead2', cream='#f3dcae', red='#c4513f', rose='#e08d84', plum='#80526f', teal='#3d7f80', blue='#35688a', navy='#2c4460', sage='#9db183',
    green='#567a58', mustard='#dda544', brown='#7a4c33', tan='#c09463', slate='#5b6d80', ink='#3a3442', straw='#fcd589', linen='#ead9b8',
)  # fmt: skip

# What is not said is as on the hero, whose every measure is 1. The build: size (of everything), leg and back (how long), girth (belly and hips), broad
# (shoulders), limb (how thick the arms), calf (the legs below the knee; under a skirt they are stockings), head, face (cheeks), stoop.
# mood: 1 cheerful, 0 calm, below 0 careful; brow: how heavy. stand: how empty hands rest (STAND in js/wardrobe.js); hold: what is in them (HOLD), which also says how;
# habits: what they do with their time (ACTS in js/hero.js)
PEOPLE = {
    'otto': dict(  # carries crates all day: big, broad, slow to hurry
        size=1.04, leg=0.98, back=1.1, girth=1.12, broad=1.22, limb=1.22, head=0.95, skin='deep', hair='black', cut='crop', beard='short', mood=0.9,
        brow=0.95, hat=('cap', 'mustard'), top='white', vest='green', legs='brown', shoes='ink', scarf='red', stand='hips',
        habits=['glance', 'stretch', 'glance', 'fold'],
    ),
    'marisol': dict(  # round, warm, always between two pots
        size=0.92, leg=0.9, back=1.02, girth=1.22, belly=0.06, broad=1.02, limb=1.1, calf=0.72, face=1.06, skin='brown', hair='black', cut='bun', mood=0.95,
        hat=('kerchief', 'red'), top='cream', skirt=('teal', 29), apron=('white', 'bib'), legs='ink', shoes='brown', lashes=1, ring='#f2c14e',
        stand='hip', habits=['glance', 'fold', 'glance'],
    ),
    'edda': dict(  # small and bent, and misses nothing
        size=0.82, leg=0.8, back=0.94, girth=1.16, broad=0.94, limb=0.92, calf=0.66, head=1.06, stoop=0.15, skin='fair', hair='grey', cut='bun',
        glasses=1, mood=0.7, top='plum', long=1, skirt=('plum', 27), shawl='mustard', legs='ink', shoes='ink', hold='basket',
        habits=['glance'],
    ),
    'ivy': dict(  # long and light, like what she sells
        size=0.95, leg=1.08, back=0.98, girth=0.84, broad=0.8, limb=0.84, calf=0.62, head=0.96, face=0.97, skin='tan', hair='red', cut='braid', mood=0.6,
        hat=('straw', 'straw', 'teal'), top='white', dress='sage', skirt=('sage', 34), legs='brown', shoes='tan', lashes=1, freckles=1, hold='flowers',
        habits=['glance'],
    ),
    'bas': dict(
        size=0.7, leg=0.84, back=0.92, girth=1.0, broad=0.9, limb=0.94, head=1.26, face=1.04, skin='brown', hair='dark', cut='mop', mood=1, top='white',
        stripes='navy', scarf='red', legs='slate', shoes='red', hold='boat', habits=['glance'],
    ),
    'kiki': dict(  # his sister, older by four minutes: skirt, braid, and never still
        size=0.73, leg=0.88, back=0.92, girth=0.94, broad=0.86, limb=0.9, calf=0.7, head=1.24, face=1.02, skin='brown', hair='dark', cut='braid', mood=1,
        top='red', skirt=('mustard', 18), scarf='teal', legs='white', shoes='teal', lashes=1, freckles=1, stand='hips', habits=['glance', 'stretch', 'glance'],
    ),
    'percy': dict(  # a beanpole behind a ledger
        size=1.0, leg=1.14, back=1.06, girth=0.82, broad=0.84, limb=0.84, calf=0.86, head=0.92, face=0.94, skin='fair', hair='brown', cut='side', glasses=1,
        mood=-0.3, top='teal', long=1, coat=('teal', 19), under='white', bow='mustard', legs='slate', shoes='ink', hold='book',
        habits=['glance'],
    ),
    'tobi': dict(  # short, stout, and strong in the arm
        size=0.92, leg=0.82, back=1.04, girth=1.36, belly=0.16, broad=1.2, limb=1.2, head=1.04, face=1.1, skin='tan', hair='grey', cut='crop', moustache=1, mood=0.4,
        brow=1.05, hat=('cap', 'navy'), top='red', bib='blue', legs='blue', shoes='brown', hold='wrench', habits=['glance', 'stretch', 'glance'],
    ),
    'rosa': dict(
        size=0.9, leg=0.98, back=0.96, girth=1.0, broad=0.88, limb=0.94, calf=0.66, head=1.02, skin='deep', hair='black', cut='bob', mood=0.5,
        hat=('straw', 'linen', 'rose'), top='rose', skirt=('rose', 30), sash='white', legs='white', shoes='brown', lashes=1, hold='cup',
        habits=['glance'],
    ),
    'salma': dict(  # upright, dry, sleeves up; the mother of Bas and Kiki
        size=0.96, leg=1.0, back=1.0, girth=1.04, broad=0.96, limb=1.02, calf=0.7, head=0.98, face=0.99, skin='brown', hair='dark', cut='braid', mood=0.25,
        hat=('kerchief', 'mustard'), top='plum', skirt=('navy', 31), apron=('linen', 'bib'), legs='ink', shoes='brown', lashes=1, hold='ladle',
        stand='hip', habits=['glance', 'fold', 'glance'],
    ),
    'mira': dict(  # small and quiet, with pockets full of crumbs
        size=0.92, leg=1.0, back=0.98, girth=0.94, broad=0.86, limb=0.88, head=1.0, face=1.0, skin='tan', hair='brown', cut='bob', mood=0.35, brow=0.9,
        top='cream', bib='green', legs='green', scarf='mustard', shoes='tan', lashes=1, freckles=1, hold='bowl', habits=['glance'],
    ),
    'ondo': dict(  # broad and unhurried, wears the whole south at once
        size=0.96, leg=0.92, back=1.02, girth=1.26, belly=0.06, broad=1.08, limb=1.08, calf=0.7, head=1.02, face=1.06, skin='deep', hair='grey', cut='bun', mood=0.9,
        hat=('kerchief', 'mustard'), top='red', long=1, skirt=('plum', 33), shawl='teal', legs='ink', shoes='tan', lashes=1, ring='#f2c14e', stand='hip',
        habits=['glance', 'fold', 'glance'],
    ),
    'pell': dict(  # the keeper: tall, a little bent, yellow oilskin, and a beard one could hide a gull in
        size=1.0, leg=1.02, back=1.04, girth=1.12, broad=1.08, limb=1.02, calf=0.96, head=1.0, face=1.0, skin='tan', hair='grey', cut='crop', beard=1, moustache=1,
        mood=0.2, brow=1.1, hat=('cap', 'navy'), top='navy', stripes='white', long=1, coat=('mustard', 26), under='navy', legs='slate', shoes='ink', hold='',
        habits=['glance', 'stretch', 'glance'],
    ),
}  # fmt: skip


def rgb(h):
    return np.array([int(h[i : i + 2], 16) for i in (1, 3, 5)], float)


def hexa(c):
    return '#' + ''.join(f'{int(round(min(255, max(0, v)))):02x}' for v in c)


def shade(c):
    """the shaded side of a colour: darker, a little cooler, as the hero's own"""
    c = rgb(c) if isinstance(c, str) else c
    k = 0.6 + 0.12 * (c.mean() / 255)
    return c * np.array([k * 0.98, k * 0.95, k * 1.03])


lum = lambda a: a @ np.array([0.3, 0.59, 0.11])


def dye(a, was, new, low=None):
    """line stays line, shade becomes the new shade, light the new light"""
    b, s = (lum(rgb(c)) for c in WAS[was])
    new = rgb(new) if isinstance(new, str) else new
    low = shade(new) if low is None else low
    v = lum(a)[..., None]
    k = lum(INK)
    t = np.clip((v - k) / (s - k), 0, 1)
    u = np.clip((v - s) / (b - s), 0, 1)
    glow = np.clip((v - b) / (255 - b), 0, 1) * 0.5
    c = np.where(v < s, INK + (low - INK) * t**1.3, low + (new - low) * u)
    return c + (255 - c) * glow


smooth = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))


def hue(a):
    """how far a pixel is from grey: skin and leather are far, linen is near"""
    return (a[..., 0] - a[..., 2]) / np.maximum(a[..., 0], 1)


def load():
    im = np.array(Image.open(os.path.join(ROOT, 'img', 'hero.webp')).convert('RGBA')).astype(float)
    s = open(os.path.join(ROOT, 'js', 'hero-art.js')).read()
    return im, json.loads(s[s.index('{', s.index('HERO_ART')) : s.rindex('}') + 1])


def pen(tile, q, f, over=4):
    """draw on a part in the units of the hero: f(draw, at) with at(x, y) giving pixels"""
    h, w = tile.shape[:2]
    L = Image.new('RGBA', (w * over, h * over))
    sx, sy = w * over / q[6], h * over / q[7]
    f(ImageDraw.Draw(L), lambda x, y: ((x - q[4]) * sx, (y - q[5]) * sy), sx)
    L = np.array(L.resize((w, h), Image.BOX)).astype(float)
    a = L[..., 3:] / 255
    tile[..., :3] = tile[..., :3] * (1 - a) + L[..., :3] * a


def curve(*P, n=14):
    """a smooth line through points"""
    P = [np.array(p, float) for p in P]
    Q = [2 * P[0] - P[1], *P, 2 * P[-1] - P[-2]]
    o = []
    for i in range(1, len(Q) - 2):
        a, b, c, d = Q[i - 1 : i + 3]
        for t in np.linspace(0, 1, n, endpoint=False):
            o.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t**3))
    return [tuple(p) for p in [*o, P[-1]]]


def shirt(t, q, p):
    """no braces, and what is worn over it"""
    plain = np.median(t[20:150, 70:110, :3], (0, 1))
    for x0, x1 in ((14, 60), (120, 163)):  # where the braces were is plain cloth again
        t[:, x0:x1, :3] = plain
    top = CLOTH[p['top']]
    under = CLOTH[p.get('under', p['top'])]
    t[..., :3] = dye(t[..., :3], 'shirt', under)
    ink = tuple(int(v) for v in INK) + (255,)
    full = lambda c, a=255: tuple(int(v) for v in (rgb(c) if isinstance(c, str) else c)) + (a,)

    def over(c, left, right, button=None, line=0.5):
        """an open front: two halves with the shirt between them"""

        def f(d, at, k):
            for side, E in ((-1, left), (1, right)):
                edge = curve(*E)
                P = [at(*e) for e in edge]
                far = 13 * side
                d.polygon([*P, at(far, edge[-1][1]), at(far, edge[0][1])], fill=full(c))
                S = [at(x + side * (0.9 + 0.5 * i / len(edge)), y) for i, (x, y) in enumerate(edge)]
                if side < 0:
                    d.polygon([*P, *S[::-1]], fill=full(shade(c), 150))
                d.line(P, fill=ink, width=int(line * k), joint='curve')
            for x, y in button or ():
                X, Y = at(x, y)
                r = 0.55 * k
                d.ellipse([X - r, Y - r, X + r, Y + r], fill=full('#e9c678'), outline=ink, width=int(0.22 * k))

        pen(t, q, f)

    if 'vest' in p:
        over(CLOTH[p['vest']], [(-6, -25), (-4.6, -17), (-0.6, -10), (-0.2, 1)], [(5, -25), (4, -17), (0.2, -10), (0, 1)], [(1.2, -8), (1.2, -5), (1.2, -2)])
    if 'coat' in p:
        over(CLOTH[p['coat'][0]], [(-5.4, -25), (-4.4, -17), (-2.4, -9), (-2.2, 1)], [(4.6, -25), (3.8, -17), (1.9, -9), (1.8, 1)], [(3.2, -7), (3.2, -3.4)])
    if 'dress' in p:  # a pinafore: two broad straps over the blouse, closed below
        c = CLOTH[p['dress']]

        def f(d, at, k):
            P = curve((-8.2, -25), (-7.6, -18), (-5.6, -14.6), (-0.4, -13.8), (4.8, -14.6), (6.8, -18), (7.2, -25))
            I = curve((3.6, -25), (3.4, -19.5), (2, -17.2), (-0.4, -16.8), (-3, -17.2), (-4.6, -19.5), (-5, -25))
            o = [at(*e) for e in curve((-9.4, -25), (-9.2, -16), (-12.6, -9.5))]
            o += [at(-13, 1), at(12, 1)] + [at(*e) for e in curve((11, -9.5), (8.4, -16), (8.6, -25))]
            inner = [at(*e) for e in I]
            d.polygon(o + inner, fill=full(c))
            d.line(o[:29], fill=ink, width=int(0.45 * k), joint='curve')
            d.line(o[31:], fill=ink, width=int(0.45 * k), joint='curve')
            d.line(inner, fill=ink, width=int(0.45 * k), joint='curve')
            for x, y in ((-3.6, -14.6), (2.9, -14.6)):
                X, Y = at(x, y)
                r = 0.6 * k
                d.ellipse([X - r, Y - r, X + r, Y + r], fill=full('#fff3d2'), outline=ink, width=int(0.22 * k))

        pen(t, q, f)
    if 'bib' in p:
        c = CLOTH[p['bib']]

        def f(d, at, k):
            for a, b in ((-8.2, -5.6), (4.6, 7.2)):
                P = [at(a, -25), at(b, -25), at(b - 0.2, -14), at(a + 0.2, -14)]
                d.polygon(P, fill=full(c))
                d.line([P[0], P[3]], fill=ink, width=int(0.42 * k))
                d.line([P[1], P[2]], fill=ink, width=int(0.42 * k))
            o = [at(*e) for e in [(-13, 1), (-13, -4), *curve((-10.4, -4.6), (-8.8, -8), (-8.2, -15.4)), *curve((-7.6, -15.9), (-0.4, -15.5), (6.8, -15.9)), *curve((7.4, -15.4), (8, -8), (9.6, -4.6)), (12, -4), (12, 1)]]  # fmt: skip
            d.polygon(o, fill=full(c))
            d.line(o, fill=ink, width=int(0.48 * k), joint='curve')
            pocket = [at(*e) for e in ((-4.2, -12), (3.2, -12), (3, -7.4), (-0.5, -6.3), (-4, -7.4), (-4.2, -12))]
            d.line(pocket, fill=full(shade(c)), width=int(0.42 * k), joint='curve')
            d.line([at(-4.2, -10.9), at(3.2, -10.9)], fill=full(shade(c)), width=int(0.3 * k))
            for x in (-6.7, 5.9):
                X, Y = at(x, -13.9)
                r = 0.8 * k
                d.ellipse([X - r, Y - r, X + r, Y + r], fill=full('#e9c678'), outline=ink, width=int(0.25 * k))

        pen(t, q, f)


def dress(p, im, art):
    """all parts of one person, on a sheet laid out like the hero's"""
    o = im.copy()
    skin, top, legs = SKIN[p['skin']], CLOTH[p['top']], CLOTH[p['legs']]
    low = rgb(skin) * WARM
    q = art['part']
    tile = lambda n: o[q[n][1] : q[n][1] + q[n][3], q[n][0] : q[n][0] + q[n][2]]
    for n in ('earL', 'earR', 'handL', 'handR', 'nose'):
        t = tile(n)
        t[..., :3] = dye(t[..., :3], 'skin', skin, low)
    for n in ('eyeL', 'eyeR'):
        t = tile(n)
        a = t[..., :3]
        k = (smooth(hue(a), 0.18, 0.34) * smooth(a[..., 0], 120, 170))[..., None]
        t[..., :3] = a * (1 - k) + dye(a, 'skin', skin, low) * k
    for n in ('blushL', 'blushR'):
        t = tile(n)
        t[..., :3] = rgb(skin) * 0.55 + np.array([214, 84, 66]) * 0.45
    for n in ('browL', 'browR'):
        t = tile(n)
        t[..., :3] = shade(HAIR[p['hair']]) * (0.8 if p['hair'] == 'grey' else 0.6)
    collar = CLOTH[p.get('under', p['top'])]
    t = tile('collar')
    a = t[..., :3].copy()
    k = smooth(hue(a), 0.24, 0.36)[..., None]
    t[..., :3] = dye(a, 'skin', skin, low) * k + dye(a, 'shirt', collar) * (1 - k)
    for n in ('cuffL', 'cuffR', 'armL', 'armR'):
        t = tile(n)
        t[..., :3] = dye(t[..., :3], 'shirt', top)
    shirt(tile('shirt'), q['shirt'], p)
    for n in ('legL', 'legR'):
        t = tile(n)
        t[..., :3] = dye(t[..., :3], 'legs', legs)
    t = tile('shoe')
    t[..., :3] = dye(t[..., :3], 'shoe', CLOTH[p['shoes']])
    tile('hair')[:] = 0  # everyone has hair of his own (js/wardrobe.js)
    if p.get('hat', ('',))[0] != 'straw':
        tile('hatBack')[:] = tile('hatFront')[:] = 0
    else:
        _, straw, band = p['hat']
        for n in ('hatBack', 'hatFront'):
            t = tile(n)
            a = t[..., :3].copy()
            m = ((lum(a) > 24) & (lum(a) < 74) & (t[..., 3] > 200)).astype(np.uint8)
            m = cv2.dilate(cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)), np.ones((5, 5), np.uint8)).astype(float)
            k = cv2.GaussianBlur(m, (0, 0), 1.2)[..., None] * smooth(lum(a), 14, 30)[..., None]
            t[..., :3] = dye(a, 'straw', CLOTH[straw]) * (1 - k) + rgb(CLOTH[band]) * k
    return o


def look(p):
    """what js/hero.js and js/wardrobe.js need to know: colours, and the row itself"""
    skin, top, legs, hair = SKIN[p['skin']], CLOTH[p['top']], CLOTH[p['legs']], HAIR[p['hair']]
    body = CLOTH[p.get('vest') or (p.get('coat') or (None,))[0] or p.get('dress') or p['top']]
    low = rgb(skin) * WARM
    collar = CLOTH[p.get('under', p['top'])]
    o = dict(
        SKIN=skin, SKIN2=hexa(low), NECK=hexa(low * 0.95), HAIR=hair, HAIR2=hexa(shade(hair)), HAIR3=hexa(rgb(hair) + (255 - rgb(hair)) * 0.16),
        SHIRT=body, SHIRT2=hexa(shade(body)), SLEEVE=top, SLEEVE2=hexa(shade(top)), COLLAR=collar, COLLAR2=hexa(shade(collar)), JEAN=legs,
        JEAN2=hexa(shade(legs)), STRAP=CLOTH[p['bib']] if 'bib' in p else None, SHOE=CLOTH[p['shoes']], SHOE2=hexa(shade(CLOTH[p['shoes']])),
        size=p['size'],
    )  # fmt: skip
    if p.get('hat', ('',))[0] == 'straw':
        o |= dict(HAT=CLOTH[p['hat'][1]], HAT2=hexa(shade(CLOTH[p['hat'][1]])), BANDC=CLOTH[p['hat'][2]])
    two = lambda n: [CLOTH[n], hexa(shade(CLOTH[n]))]
    wear = {k: p[k] for k in ('girth', 'broad', 'head', 'face', 'leg', 'back', 'limb', 'calf', 'belly', 'stoop', 'mood', 'brow', 'hair', 'cut', 'beard', 'moustache', 'glasses', 'lashes', 'freckles', 'ring', 'long', 'hold', 'stand', 'habits') if k in p}  # fmt: skip
    for k in ('scarf', 'shawl', 'bow', 'sash', 'stripes'):
        if k in p:
            wear[k] = two(p[k])
    for k in ('skirt', 'coat', 'apron'):
        if k in p:
            wear[k] = [*two(p[k][0]), p[k][1]]
    if 'hat' in p:
        wear['hat'] = [p['hat'][0], *two(p['hat'][1])]
    return dict(o, wear=wear)


def everyone():
    """one picture with the parts of all of them, half as sharp as the hero (they never stand closer to us than he does), and their rows"""
    im, art = load()
    h, w = im.shape[0] // 2 + 1, im.shape[1] // 2
    N = len(PEOPLE)
    sheet = np.zeros((h * ((N + 1) // 2), w * 2, 4), np.uint8)
    rows = {}
    pad = np.zeros((h * 2, w * 2, 4))
    for i, (n, p) in enumerate(PEOPLE.items()):
        X, Y = i % 2 * w, i // 2 * h
        pad[:] = 0
        pad[: im.shape[0]] = dress(p, im, art)
        a = pad[..., 3:] / 255
        c = cv2.resize(np.dstack([pad[..., :3] * a, a]), (w, h), interpolation=cv2.INTER_AREA)
        c[..., :3] /= np.maximum(c[..., 3:], 1e-4)
        sheet[Y : Y + h, X : X + w] = np.dstack([np.clip(c[..., :3], 0, 255), c[..., 3] * 255]).round()
        rows[n] = dict(look=look(p), at=[X, Y])
    return sheet, rows


if __name__ == '__main__':
    s, r = everyone()
    b = Image.new('RGB', (s.shape[1], s.shape[0]), (150, 190, 200))
    b.paste(Image.fromarray(s), (0, 0), Image.fromarray(s))
    b.save(sys.argv[1] if len(sys.argv) > 1 else 'people.png')
