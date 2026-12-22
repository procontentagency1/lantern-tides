"""CONTACT SHEET: paintings side by side, to look at. python3 sheet.py out.png name name ..."""

import sys
from items import *

A = [THINGS[n][2]() for n in sys.argv[2:]]
H = max(a.shape[0] for a in A)
o = np.full((H, sum(a.shape[1] for a in A), 3), (183, 228, 248), np.float32)
x = 0
for a in A:
    t = a[..., 3:].astype(np.float32) / 255
    y = H - a.shape[0]
    q = o[y:, x : x + a.shape[1]]
    q += (a[..., [2, 1, 0]] - q) * t
    x += a.shape[1]
cv2.imwrite(sys.argv[1], o)
