"""TOGETHER: is it beautiful side by side? A new material, wallpaper, or style is judged here, never from its sample alone.
python3 art/kit/together.py out.png [rooms] [styles]     rooms with furniture in every style, for instance: bedroom,library captain,cottage ("plain" is the first set)
calm() is asked by pack.py: a wall and a floor stay behind the furniture, so they may not be louder than LOUD allows."""

import os, sys

import cv2
import numpy as np
from PIL import Image

from catalogue import MARGIN, PIXELS, THINGS
from inside import STYLES, empty_room

# how much light may jump on a wall and on a floor (and how strong their colours may be), on a scale of 0 to 100
LOUD = dict(wall=(7.5, 40), floor=(8, 40))
SET = [('rug', 150, -11), ('bookcase', 14, 0), ('desk', 92, 0), ('chair', 176, 0), ('bed', 284, 0), ('nightstand', 222, 0), ('tablelamp', 236, 43), ('tablelamp', 100, 37)]


def loud(z):
    """(how much light jumps from place to place, how strong the colours are) of a piece of a painting"""
    lab = cv2.cvtColor(np.ascontiguousarray(z[..., :3]).astype(np.float32) / 255, cv2.COLOR_RGB2LAB)
    l = cv2.GaussianBlur(lab[..., 0], (0, 0), 2)
    return float((l - cv2.GaussianBlur(l, (0, 0), 24)).std()), float(np.percentile(np.hypot(lab[..., 1], lab[..., 2]), 90))


def face(z):
    """what one remembers of a surface: its colour, how lively it is, which way its lines run, and how large its pieces are"""
    lab = cv2.cvtColor(np.ascontiguousarray(z[..., :3]).astype(np.float32) / 255, cv2.COLOR_RGB2LAB)
    l = cv2.GaussianBlur(lab[..., 0], (0, 0), 1.2)
    gx, gy = cv2.Sobel(l, cv2.CV_32F, 1, 0), cv2.Sobel(l, cv2.CV_32F, 0, 1)
    m = np.hypot(gx, gy)
    way = np.histogram(np.arctan2(gy, gx) % np.pi, 8, (0, np.pi), weights=m)[0] / (m.sum() + 1e-6)
    fine = [cv2.GaussianBlur(l, (0, 0), s).std() for s in (2, 5, 11)]
    return np.concatenate([lab.reshape(-1, 3).mean(0) / 9, np.array(fine) / 2.2, way * 9])


def twins(rows, least=1.0):
    """pairs that one would take for the same: rows is {name: picture}"""
    F = [(n, face(z)) for n, z in rows.items()]
    L = [(a, b, float(np.linalg.norm(x - y))) for i, (a, x) in enumerate(F) for b, y in F[i + 1 :]]
    if '-v' in sys.argv:
        print('closest:', ', '.join(f'{a} / {b} {d:.2f}' for a, b, d in sorted(L, key=lambda q: q[2])[:6]))
    return [f'{a} and {b} look alike ({d:.2f}; at least {least})' for a, b, d in L if d < least]


def calm(n, z):
    """what is too loud in the empty room n, or nothing"""
    W, H = STYLES[n]['width'], 210
    k = z.shape[1] / W
    door = STYLES[n]['door'][0]
    x0, x1 = (70, 330) if door > W / 2 else (110, W - 20)
    if W < 440:
        x0, x1 = 14, 200
    say = []
    for part, (y0, y1) in dict(wall=(34, 120), floor=(184, 204)).items():
        a, b = loud(z[int(y0 * k) : int(y1 * k), int(x0 * k) : int(x1 * k)])
        if '-v' in sys.argv:
            print(f'{n:11} {part:6} light {a:5.1f}  colour {b:5.1f}')
        if a > LOUD[part][0] or b > LOUD[part][1]:
            say.append(f'the {part} is too loud beside furniture ({a:.1f}, {b:.0f}; at most {LOUD[part]})')
    return say


def job(q):
    return empty_room(q[1]) if q[0] == 'room' else THINGS[q[1]][2]()


def main(out, rooms='bedroom,library,kitchen', styles='plain,driftwood,captain,cottage', k=2):
    from concurrent.futures import ProcessPoolExecutor

    R, S = rooms.split(','), styles.split(',')
    name = lambda n, s: ('rugT' if n == 'rug' else n) if s == 'plain' else f'{n}_{s}'
    A = [('room', r) for r in R] + [('thing', n) for n in dict.fromkeys(name(q[0], s) for s in S for q in SET)]
    with ProcessPoolExecutor(3) as E:
        Z = dict(zip(A, E.map(job, A)))
    o = Image.new('RGB', (444 * k * len(S), 214 * k * len(R)))
    for j, r in enumerate(R):
        calm(r, Z['room', r])
        for i, s in enumerate(S):
            f = Image.fromarray(Z['room', r]).convert('RGB').resize((STYLES[r]['width'] * k, 210 * k), Image.LANCZOS)
            for n, x, y in SET:
                z = Image.fromarray(Z['thing', name(n, s)])
                z = z.resize((round(z.width * k / PIXELS), round(z.height * k / PIXELS)), Image.LANCZOS)
                f.paste(z, (round((x - MARGIN) * k), round((210 - 16 - y - THINGS[name(n, s)][1] - MARGIN) * k)), z)
            o.paste(f, (i * 444 * k, j * 214 * k))
    o.save(out)


if __name__ == '__main__':
    main(*[a for a in sys.argv[1:] if a != '-v'])
