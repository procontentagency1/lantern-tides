"""CONTACT SHEET: paintings side by side, to look at. python3 sheet.py out.png name name ..."""

import sys
from concurrent.futures import ProcessPoolExecutor

from catalogue import *

WIDE = 1700  # pixels before the next row starts


def one(n):
    return THINGS[n][2]()


if __name__ == '__main__':
    with ProcessPoolExecutor(4) as E:
        A = list(E.map(one, sys.argv[2:]))
    rows = [[]]
    for a in A:
        if rows[-1] and sum(b.shape[1] for b in rows[-1]) + a.shape[1] > WIDE:
            rows.append([])
        rows[-1].append(a)
    out = []
    for R in rows:
        H = max(a.shape[0] for a in R)
        o = np.full((H, WIDE, 3), (168, 205, 226), np.float32)
        x = 0
        for a in R:
            t = a[..., 3:].astype(np.float32) / 255
            q = o[H - a.shape[0] :, x : x + a.shape[1]]
            q += (a[..., [2, 1, 0]][:, : q.shape[1]] - q) * t[:, : q.shape[1]]
            x += a.shape[1]
        out.append(o)
    cv2.imwrite(sys.argv[1], np.vstack(out))
