"""FAR: the hills on the horizon, painted once for the whole coast: python3 art/kit/far.py

Writes img/far.webp, 2400 x 330, and its left side continues its right. js/sky.js slides it past in two depths and lays the air of the hour over it,
so the paint here holds only what stays true at any hour: ridges behind ridges, each with its own woods, light on the shoulders, haze in the valleys."""

import os

import cv2
import numpy as np
from PIL import Image

W, H, S = 2400, 330, 2
R = np.random.default_rng(11)
# from back to front: height of the ridge, how much it rises and falls, how rough, colour of the wood, colour in the light, haze below it, size of the trees
RIDGES = [
    (62, 34, 9, '#6fbccb', '#9ad8d3', '#a5dde0', 0),
    (98, 26, 7, '#52aabb', '#7fcabf', '#8fd2d3', 3.4),
    (138, 25, 6, '#3b97a8', '#69bba6', '#72c0c1', 5.4),
    (188, 20, 5, '#2a8391', '#5aab92', '#2f8d9b', 8),
]


def rgb(c):
    return np.array([int(c[i : i + 2], 16) for i in (1, 3, 5)], np.float32)


def waves(n0, n1, soft):
    """a line that meets its own beginning after one width"""
    x = np.arange(W * S) / (W * S) * 2 * np.pi
    y = sum(np.sin(x * n + R.uniform(0, 6.28)) * R.uniform(0.5, 1) / n**soft for n in range(n0, n1))
    return y / np.abs(y).max()


def cloudy(cell, seed):
    """soft noise that repeats after one width"""
    q = np.random.default_rng(seed).random((max(2, H * S // cell), W * S // cell)).astype(np.float32)
    q = np.hstack([q[:, -2:], q, q[:, :2]])
    k = W * S / (q.shape[1] - 4)
    z = cv2.resize(q, (round(q.shape[1] * k), H * S), interpolation=cv2.INTER_CUBIC)
    return z[:, round(2 * k) : round(2 * k) + W * S]


def paint():
    out = np.zeros((H * S, W * S, 3), np.float32)
    seen = np.zeros((H * S, W * S), np.float32)
    Y = np.arange(H * S)[:, None] / S
    for i, (at, rise, rough, wood, light, haze, tree) in enumerate(RIDGES):
        ridge = at - rise * waves(2, 6, 0.8) - rough * waves(7, 26, 0.9)
        m = np.zeros((H * S, W * S), np.uint8)
        x = np.arange(W * S)
        pts = np.stack([x, ridge * S], 1).round().astype(np.int32)
        cv2.fillPoly(m, [np.vstack([pts, [[W * S, H * S], [0, H * S]]]).astype(np.int32)], 255, cv2.LINE_AA)
        crowns = np.zeros_like(m)
        lit = np.zeros((H * S, W * S), np.float32)
        if tree:  # crowns along the ridge and down its side, in companies; some of them pointed
            for row in range(4):
                a = 0.0
                while a < W:
                    r = tree * R.uniform(0.6, 1.25) * (1 + row * 0.14)
                    y = ridge[int(a * S) % (W * S)] + r * 0.35 + row * tree * 2.3 + R.uniform(-1, 1) * tree * 0.5
                    pointed = np.sin(a * 0.021 + i * 2) + np.sin(a * 0.0537) > 0.95 and row < 2
                    for d in (-W, 0, W):
                        if not -30 < a + d < W + 30:
                            continue
                        c = ((a + d) * S, y * S)
                        if pointed:
                            h = r * R.uniform(2.4, 3.6)
                            t = np.array([[c[0] - r * 0.62 * S, c[1] + r * S], [c[0], c[1] - h * S], [c[0] + r * 0.62 * S, c[1] + r * S]])
                            cv2.fillPoly(m, [(t * 16).round().astype(np.int32)], 255, cv2.LINE_AA, 4)
                        else:
                            for _ in range(4):
                                q, s = R.uniform(-1, 1), R.uniform(0.5, 0.8)
                                e = (c[0] + q * r * 0.8 * S, c[1] - (1 - abs(q)) * r * 0.35 * S)
                                cv2.ellipse(m, tuple(int(v * 16) for v in e), (int(r * s * S * 16), int(r * s * 0.78 * S * 16)), 0, 0, 360, 255, -1, cv2.LINE_AA, 4)
                                f = (e[0] + r * 0.2 * S, e[1] - r * 0.2 * S)
                                cv2.ellipse(crowns, tuple(int(v * 16) for v in f), (int(r * s * 0.6 * S * 16), int(r * s * 0.4 * S * 16)), -14, 0, 360, int(R.uniform(90, 215) * (1 - row * 0.13)), -1, cv2.LINE_AA, 4)
                    a += r * R.uniform(1.1, 1.9)
            lit = cv2.GaussianBlur(crowns, (0, 0), 0.7 * S).astype(np.float32) / 255
        a = m.astype(np.float32) / 255
        # the sun comes from the right: slopes that face it are lighter
        slope = np.gradient(cv2.GaussianBlur(np.tile(ridge.astype(np.float32), 3)[None], (0, 0), 26 * S)[0][W * S : 2 * W * S]) * S
        face = np.clip(0.42 + slope * 1.5, 0, 1)[None]
        deep = np.clip((Y - ridge[None]) / (74 + 14 * i), 0, 1)
        folds = cloudy(56, 20 + i) * 0.6 + cloudy(22, 40 + i) * 0.4 - 0.5
        k = np.clip(0.5 * face * (1 - deep) + 0.42 * lit * (0.5 + face) * (1 - deep * 0.6) + folds * 0.34 * (1 - deep), 0, 1)[..., None]
        c = rgb(wood) + (rgb(light) - rgb(wood)) * k
        c = c + (rgb(haze) - c) * (deep[..., None] ** 1.3) * (0.9 if i < 3 else 0.5)
        out = out * (1 - a[..., None]) + c * a[..., None]
        seen = np.maximum(seen, a)
    z = np.dstack([np.where(seen[..., None] > 0, out / np.maximum(seen[..., None], 0.004), rgb(RIDGES[0][3])), seen * 255]).clip(0, 255).astype(np.uint8)
    return Image.fromarray(z).resize((W, H), Image.LANCZOS)


if __name__ == '__main__':
    paint().save(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'img', 'far.webp'), quality=84, method=5, alpha_quality=100)
