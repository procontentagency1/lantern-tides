"""THE BRUSH: turns flat shapes into paint. Everything uses the same functions, so everything has the same style."""

import re, math, numpy as np, cv2
from style import *

S = PIXELS * OVERSAMPLE
rgb = lambda h: np.array([int(h[i : i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
ss = lambda x: x * x * (3 - 2 * x)


def path(d, n=14):
    """an SVG path (M L H V C Q T Z, and l h v q measured from where one is) to lists of points"""
    T = re.findall(r'[MLHVCQTZlhvq]|-?\d*\.?\d+(?:e-?\d+)?', d)
    out, cur, i, p = [], [], 0, (0, 0)
    num = lambda k: [float(T[i + j]) for j in range(k)]
    while i < len(T):
        if T[i].isalpha():
            c = T[i]
            i += 1
        if c == 'Z':
            if cur:
                out.append(cur)
                cur = []
            continue
        if c == 'M':
            if cur:
                out.append(cur)
            x, y = num(2)
            i += 2
            cur = [(x, y)]
            p = (x, y)
            c = 'L'
        elif c == 'L':
            x, y = num(2)
            i += 2
            cur.append((x, y))
            p = (x, y)
        elif c in 'lhv':
            x, y = num(2) if c == 'l' else (num(1)[0], 0) if c == 'h' else (0, num(1)[0])
            i += 1 + (c == 'l')
            p = (p[0] + x, p[1] + y)
            cur.append(p)
        elif c == 'H':
            p = (num(1)[0], p[1])
            i += 1
            cur.append(p)
        elif c == 'V':
            p = (p[0], num(1)[0])
            i += 1
            cur.append(p)
        elif c == 'C':
            a, b, e, f, x, y = num(6)
            i += 6
            for k in range(1, n + 1):
                t = k / n
                u = 1 - t
                cur.append(
                    (
                        u**3 * p[0] + 3 * u * u * t * a + 3 * u * t * t * e + t**3 * x,
                        u**3 * p[1] + 3 * u * u * t * b + 3 * u * t * t * f + t**3 * y,
                    )
                )
            p = (x, y)
        elif c in 'QTq':
            if c in 'Qq':
                a, b, x, y = num(4)
                i += 4
                if c == 'q':
                    a, b, x, y = a + p[0], b + p[1], x + p[0], y + p[1]
            else:
                a, b = 2 * p[0] - kend[0], 2 * p[1] - kend[1]
                x, y = num(2)
                i += 2
            kend = (a, b)
            for k in range(1, n + 1):
                t = k / n
                u = 1 - t
                cur.append((u * u * p[0] + 2 * u * t * a + t * t * x, u * u * p[1] + 2 * u * t * b + t * t * y))
            p = (x, y)
    if cur:
        out.append(cur)
    return [np.array(q, np.float32) for q in out]


rect = lambda x, y, w, h: f'M{x} {y}H{x + w}V{y + h}H{x}Z'


def oval(x, y, rx, ry):
    k = 0.5523
    return f'M{x - rx} {y}C{x - rx} {y - ry * k} {x - rx * k} {y - ry} {x} {y - ry}C{x + rx * k} {y - ry} {x + rx} {y - ry * k} {x + rx} {y}C{x + rx} {y + ry * k} {x + rx * k} {y + ry} {x} {y + ry}C{x - rx * k} {y + ry} {x - rx} {y + ry * k} {x - rx} {y}Z'


class Painting:
    def __init__(s, w, h, margin=MARGIN, seed=1):
        s.w, s.h, s.p = w, h, margin
        s.W, s.H = int((w + 2 * margin) * S), int((h + 2 * margin) * S)
        s.c = np.zeros((s.H, s.W, 3), np.float32)
        s.a = np.zeros((s.H, s.W), np.float32)
        s.g = np.zeros((s.H, s.W), np.float32)  # where the world outside is seen through glass
        s.r = np.random.default_rng(seed)
        s.swap = {}  # paint with other materials: {'red_cloth': 'blue'}

    def px(s, q, dx=0, dy=0):
        return np.round(((q + (s.p + dx, s.p + dy)) * S) * 16).astype(np.int32)

    def noise(s, h, w, angle, length, thick):
        """brush strokes: noise pulled along the grain"""
        n = s.r.random((h // 2 + 2, w // 2 + 2)).astype(np.float32)
        L = max(3, int(length * S / 2)) | 1
        k = np.zeros((L, L), np.float32)
        c = L // 2
        a = math.radians(angle)
        cv2.line(
            k,
            (int(round(c - math.cos(a) * c)), int(round(c - math.sin(a) * c))),
            (int(round(c + math.cos(a) * c)), int(round(c + math.sin(a) * c))),
            1,
            1,
        )
        k = cv2.GaussianBlur(k, (0, 0), max(0.4, thick * S / 4))
        k /= k.sum()
        n = cv2.filter2D(n, -1, k, borderType=cv2.BORDER_REFLECT)
        n = (n - n.mean()) / (n.std() + 1e-6)
        return cv2.resize(n, (w, h), interpolation=cv2.INTER_LINEAR)

    def shape(
        s,
        d,
        material,
        v=0.55,
        g=0.22,
        form=None,
        grain=0,
        reach=9,
        texture=0.035,
        mottle=0.045,
        line=LINE,
        edge=0.22,
        shade=0.16,
        folds=(),
        steps=0.55,
        turn=None,
        a=1,
        clip=None,
    ):
        """One area of paint. v: base lightness, 0 to 1. g: change of lightness along the light. form: 'column' (upright), 'roll' (lying), 'dome'.
        grain/reach: direction and length of the strokes. folds: [(path, width, strength)], negative strength is dark."""
        L = path(d) if isinstance(d, str) else d
        if turn:
            ang, ox, oy = turn
            q = math.radians(ang)
            M = np.array([[math.cos(q), math.sin(q)], [-math.sin(q), math.cos(q)]], np.float32)
            L = [(z - (ox, oy)) @ M + (ox, oy) for z in L]
            L = [z.astype(np.float32) for z in L]
        P = [s.px(q) for q in L]
        al = np.concatenate(P) / 16
        m = 5
        x0, y0 = np.maximum(np.floor(al.min(0)).astype(int) - m, 0)
        x1, y1 = np.minimum(np.ceil(al.max(0)).astype(int) + m, (s.W, s.H))
        if x1 <= x0 or y1 <= y0:
            return
        w, h = x1 - x0, y1 - y0
        o = np.array([x0, y0]) * 16
        mk = np.zeros((h, w), np.uint8)
        cv2.fillPoly(mk, [q - o for q in P], 255, cv2.LINE_AA, 4)
        mk = mk.astype(np.float32) / 255
        if clip is not None:
            mk *= clip[y0:y1, x0:x1]
        b0, b1 = al.min(0) - (x0, y0), al.max(0) - (x0, y0)
        X = (np.arange(w, dtype=np.float32) - b0[0]) / max(1, b1[0] - b0[0]) * 2 - 1
        Y = (np.arange(h, dtype=np.float32) - b0[1]) / max(1, b1[1] - b0[1]) * 2 - 1
        X, Y = np.meshgrid(X, Y)
        f = v + g * (X * LIGHT[0] + Y * LIGHT[1]) * 0.7
        if form == 'column':
            f += 0.26 * np.cos((X - 0.42 * LIT_SIDE) * 1.5) - 0.16
        if form == 'roll':
            f += 0.26 * np.cos((Y + 0.5) * 1.5) - 0.16
        if form == 'dome':
            f += 0.34 * np.sqrt(np.clip(1 - ((X - 0.34 * LIT_SIDE) ** 2 + (Y + 0.4) ** 2) / 2.3, 0, 1)) - 0.2
        for q in folds:
            ld, lw, lk = q[:3]
            z = np.zeros((h, w), np.uint8)
            for u in path(ld):
                cv2.polylines(z, [s.px(u) - o], False, 255, max(1, int(lw * S * 0.5)), cv2.LINE_AA, 4)
            z = cv2.GaussianBlur(z.astype(np.float32) / 255, (0, 0), max(0.5, lw * S * (q[3] if len(q) > 3 else 0.3)))
            f += z / max(0.2, float(z.max())) * lk
        f += texture * s.noise(h, w, grain, reach, 1.1) + mottle * s.noise(h, w, grain + 25, max(5, reach * 0.7), 3.2)
        dt = cv2.distanceTransform((mk > 0.5).astype(np.uint8), cv2.DIST_L2, 5) / S
        gx = cv2.Sobel(cv2.GaussianBlur(mk, (0, 0), 1.2 * S / 3), cv2.CV_32F, 1, 0)
        gy = cv2.Sobel(cv2.GaussianBlur(mk, (0, 0), 1.2 * S / 3), cv2.CV_32F, 0, 1)
        gl = np.sqrt(gx * gx + gy * gy) + 1e-5
        facing = -(gx * LIGHT[0] + gy * LIGHT[1]) / gl * -1
        ed = np.exp(-((dt / 0.9) ** 2)) * mk
        f += edge * ed * np.clip(-facing, 0, 1) * (0.6 + 0.4 * np.clip(s.noise(h, w, 0, 4, 0.8), -1, 1))
        f -= shade * np.exp(-dt / 2.2) * np.clip(facing + 0.15, 0, 1)
        f = np.clip(f, 0, 1)
        n = 5
        q = f * n
        f = (
            f * (1 - steps) + steps * (np.floor(q) + ss(np.clip((q % 1 - 0.5) / 0.3 + 0.5, 0, 1))) / n
        )  # soft steps between tones, like poster paint and like the shading of the hero
        A, B, C = (rgb(z) for z in MATERIALS[s.swap.get(material, material)])
        t = f[..., None]
        col = np.where(t < 0.5, A + (B - A) * ss(np.clip(t * 2, 0, 1)), B + (C - B) * ss(np.clip(t * 2 - 1, 0, 1)))
        if line:
            z = np.zeros((h, w), np.uint8)
            [cv2.polylines(z, [u - o], True, 255, max(1, int(line * S)), cv2.LINE_AA, 4) for u in P]
            z = z.astype(np.float32) / 255 * (0.94 + 0.06 * np.clip(s.noise(h, w, 0, 5, 2), -1, 1))
            if clip is not None:
                z *= clip[y0:y1, x0:x1]
            ink = A * 0.52 + rgb('#2a1a22') * 0.2
            col = col + (ink - col) * np.clip(z, 0, 1)[..., None] * 0.92
            mk = np.maximum(mk, z * 0.92)
        s._over(x0, y0, x1, y1, col, mk * a)
        return mk

    def _over(s, x0, y0, x1, y1, col, m):
        c, k = s.c[y0:y1, x0:x1], s.a[y0:y1, x0:x1]
        o = m + k * (1 - m)
        s.c[y0:y1, x0:x1] = (col * m[..., None] + c * (k * (1 - m))[..., None]) / np.maximum(o, 1e-5)[..., None]
        s.a[y0:y1, x0:x1] = o
        s.g[y0:y1, x0:x1] *= 1 - m  # what is painted over glass hides the view

    def mask(s, d):
        z = np.zeros((s.H, s.W), np.uint8)
        cv2.fillPoly(z, [s.px(q) for q in (path(d) if isinstance(d, str) else d)], 255, cv2.LINE_AA, 4)
        return z.astype(np.float32) / 255

    def _mist(s, d, blur, width=None):
        """a blurred mask, computed only around its shape"""
        Q = [s.px(q) for q in path(d)]
        al = np.concatenate(Q) // 16
        m = int(blur * S * 1.7 + (width or 0) * S) + 4
        x0, y0 = np.clip(al.min(0) - m, 0, (s.W, s.H))
        x1, y1 = np.clip(al.max(0) + m, 0, (s.W, s.H))
        z = np.zeros((max(1, y1 - y0), max(1, x1 - x0)), np.uint8)
        o = np.array([x0, y0]) * 16
        if width:
            [cv2.polylines(z, [q - o], False, 255, max(1, int(width * S)), cv2.LINE_AA, 4) for q in Q]
        else:
            cv2.fillPoly(z, [q - o for q in Q], 255, cv2.LINE_AA, 4)
        return (slice(y0, y0 + z.shape[0]), slice(x0, x0 + z.shape[1])), cv2.GaussianBlur(
            z.astype(np.float32) / 255, (0, 0), max(0.3, blur * S / 2)
        )

    def shade(s, d, blur=2, strength=0.35, color='#4a3048', width=None, clip=None):
        """shadow of one thing on another: multiplies with a cool colour, only where there is paint"""
        I, z = s._mist(d, blur, width)
        z = z * strength if clip is None else z * strength * clip[I]
        if z.shape == s.a[I].shape:
            s.c[I] = s.c[I] * (1 - z[..., None] * (1 - rgb(color)))

    def glow(s, d, blur=2, strength=0.3, color='#ffe2a0', clip=None):
        I, z = s._mist(d, blur)
        z = z * strength if clip is None else z * strength * clip[I]
        if z.shape == s.a[I].shape:
            s.c[I] = s.c[I] + (1 - s.c[I]) * z[..., None] * rgb(color)

    def stroke(s, d, material, v=0.5, width=0.5, a=0.8, taper=True):
        """a small stroke: veins, seams, grass"""
        c = MATERIALS[s.swap.get(material, material)]
        A, B, C = (rgb(z) for z in c)
        col = A + (B - A) * min(1, v * 2) if v < 0.5 else B + (C - B) * (v * 2 - 1)
        Q = [s.px(q) for q in path(d)]
        al = np.concatenate(Q) // 16
        m = int(width * S) + 4
        x0, y0 = np.clip(al.min(0) - m, 0, (s.W, s.H))
        x1, y1 = np.clip(al.max(0) + m, 0, (s.W, s.H))
        if x1 <= x0 or y1 <= y0:
            return
        z = np.zeros((y1 - y0, x1 - x0), np.uint8)
        o = np.array([x0, y0]) * 16
        for P in Q:
            P = P - o
            for i in range(len(P) - 1):
                t = (i + 0.5) / (len(P) - 1)
                cv2.line(
                    z,
                    P[i].tolist(),
                    P[i + 1].tolist(),
                    255,
                    max(1, int(round(width * S * (math.sin(math.pi * (t * 0.86 + 0.1)) if taper else 1)))),
                    cv2.LINE_AA,
                    4,
                )
        s._over(x0, y0, x1, y1, np.broadcast_to(col, (*z.shape, 3)), z.astype(np.float32) / 255 * a)

    def write(s, text, x, y, size, material, v=0.2):
        """painted letters, centred on x, standing on y; size: their height in units"""
        font = cv2.FONT_HERSHEY_SCRIPT_COMPLEX
        k, t = size * S / 21, max(1, int(size * S / 9))
        w = cv2.getTextSize(text, font, k, t)[0][0]
        z = np.zeros((s.H, s.W), np.uint8)
        dx, dy = getattr(s, 'o', (0, 0))  # a Board has its own corner
        cv2.putText(z, text, (int((x + s.p + dx) * S - w / 2), int((y + s.p + dy) * S)), font, k, 255, t, cv2.LINE_AA)
        A, B, C = (rgb(q) for q in MATERIALS[s.swap.get(material, material)])
        s._over(0, 0, s.W, s.H, np.broadcast_to(A + (B - A) * min(1, v * 2), (*z.shape, 3)), z.astype(np.float32) / 255 * 0.92)

    def glass(s, d):
        """call this after painting a view: the shape d is glass, and shows the night when it is dark outside"""
        s.g = np.maximum(s.g, s.mask(d))

    def night(s):
        """the same view at night, only where there is glass; the game lays it over the picture. 8-bit RGBA"""
        c = s.c @ np.array([0.3, 0.59, 0.11], np.float32)
        out = (0.25 + 0.75 * s.c / np.maximum(c[..., None], 0.05)) * (c**1.5)[..., None] * rgb('#3c5c9c') + rgb('#0b1430')
        r = np.random.default_rng(5)
        ys, xs = np.nonzero(s.g > 0.9)
        z = np.zeros((s.H, s.W), np.uint8)
        if len(ys):
            sky = s.c[ys, xs, 2] > s.c[ys, xs, 1] * 1.03  # blue, and high up: no stars on hills
            low = np.array([ys[xs == x].min() for x in np.unique(xs)]).min()
            sky &= ys < low + (ys.max() - low) * 0.5
            ys, xs = ys[sky], xs[sky]
            for i in r.integers(0, len(ys), max(5, len(ys) // 9000)) if len(ys) else ():
                cv2.circle(z, (int(xs[i]), int(ys[i])), int(r.integers(1, 4)), int(r.integers(130, 255)), -1, cv2.LINE_AA)
        out = out + (1 - out) * (z.astype(np.float32) / 255)[..., None] * rgb('#fff3cf')
        z = np.dstack([out * s.g[..., None], s.g])
        z = cv2.resize(z, (s.W // OVERSAMPLE, s.H // OVERSAMPLE), interpolation=cv2.INTER_AREA)
        z[..., :3] /= np.maximum(z[..., 3:], 1e-5)
        return (np.clip(z, 0, 1) * 255 + 0.5).astype(np.uint8)

    def finish(s, shadow=True, floor=None):
        """reduce, add the shadow on the wall and the contact shadow on the floor. Returns 8-bit RGBA"""
        c, a = s.c.copy(), s.a.copy()
        sh = np.zeros_like(a)
        if shadow:
            dx, dy, bl, k = WALL_SHADOW
            M = np.float32([[1, 0, dx * S], [0, 1, dy * S]])
            sh = cv2.GaussianBlur(cv2.warpAffine(a, M, (s.W, s.H)), (0, 0), bl * S) * k
        if floor:
            x, y, rx, ry = floor
            z = np.zeros((s.H, s.W), np.uint8)
            cv2.fillPoly(z, [s.px(q) for q in path(oval(x, y, rx, ry))], 255, cv2.LINE_AA, 4)
            sh = np.maximum(sh, cv2.GaussianBlur(z.astype(np.float32) / 255, (0, 0), 1.6 * S) * 0.55)
        o = a + sh * (1 - a)
        c = (c * a[..., None] + rgb('#33233f') * (sh * (1 - a))[..., None]) / np.maximum(o, 1e-5)[..., None]
        z = np.dstack([c * o[..., None], o])
        z = cv2.resize(z, (s.W // OVERSAMPLE, s.H // OVERSAMPLE), interpolation=cv2.INTER_AREA)
        z[..., :3] /= np.maximum(z[..., 3:], 1e-5)
        return (np.clip(z, 0, 1) * 255 + 0.5).astype(np.uint8)
