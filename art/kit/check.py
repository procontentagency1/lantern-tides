"""STYLE CHECK. python3 check.py: every painting must pass before it goes into the game, also pictures made outside the kit.
Measured per group of colours, so a red cap and a white stem do not disturb each other.
1 light: in every colour the side facing the light (upper right) is lighter than the other side
2 line:  at most 2.5 px on the lit side (the hero has about 1 px)
3 colour: no pure black or white; shadows are not warmer than the light or the middle tone (yellow things are bluest in their light) (below 0.01 is measuring noise)
4 edge:  nothing is cut off"""

import sys, numpy as np, cv2
from style import LIT_SIDE

# judged by eye for line and light: patterned or flat, a picture, glowing by itself, hollow, too slender to measure, a fish with a dark back,
# or glass, where the light falls through to the far side
FLAT_ART = set('rugR rugT blueprint painting hanglamp hanglamp_off floorlamp floorlamp_off pans kettle flowerbox rug_driftwood rug_captain rug_cottage bench_captain tablelamp_captain tablelamp_captain_off i_ribbon i_mossback i_rod i_hook i_feather i_bottle i_glassfin i_eel i_bream i_cauliflower i_berry i_s_moonbean i_lettuce lampion1 lampion2 lampion3 lampion1_off lampion2_off lampion3_off'.split())

# the measure groups colours, and these groups cut through one gradient: over the whole picture their shadows are the coolest part
MIXED = {'candle', 'candle_off', 'i_star', 'tablelamp_captain', 'i_custard', 'i_omelette', 'lampion2'}


def judge(z, flat=False, mixed=False):
    a = z[..., 3] > 235
    f = z[..., :3].astype(np.float32) / 255
    v = f @ np.array([0.3, 0.59, 0.11], np.float32)
    m = f.max(-1)
    s = (m - f.min(-1)) / np.maximum(m, 0.02)
    dt = cv2.distanceTransform(np.pad(a.astype(np.uint8), 1), cv2.DIST_L2, 5)[1:-1, 1:-1]
    g_ = cv2.GaussianBlur(dt, (0, 0), 1.5)
    lit = (cv2.Sobel(g_, cv2.CV_32F, 1, 0) * -LIT_SIDE + cv2.Sobel(g_, cv2.CV_32F, 0, 1)) > 0
    profile = [float(np.median(v[m_])) if (m_ := (dt > k - 0.5) & (dt <= k + 0.5) & lit).any() else 1 for k in range(1, 11)]
    lo = min(profile[:4])
    hi = max(profile[5:])
    line = next((k for k in range(profile.index(lo), 10) if profile[k] >= lo + (hi - lo) * 0.6), 0) if hi - lo > 0.08 else 0
    inner = dt > 5
    Y, X = np.nonzero(inner)
    if len(Y) < 60:
        return [], (0, line, 0, 0)
    lab = cv2.cvtColor(f, cv2.COLOR_RGB2LAB)[inner]
    n = min(4, 1 + len(Y) // 400)
    cv2.setRNGSeed(7)  # the same painting always gets the same answer
    _, k, _ = cv2.kmeans(np.float32(np.c_[lab[:, 0] * 0.25, lab[:, 1:]]), n, None, (3, 30, 0.5), 10, cv2.KMEANS_PP_CENTERS)
    k = k[:, 0]
    T = J = W = 0
    q = v[inner]
    c = f[inner]
    for i in range(n):
        g = k == i
        if g.sum() < 60:
            continue
        num, lb = cv2.connectedComponents(
            np.uint8(np.isin(np.arange(z.shape[0] * z.shape[1]).reshape(z.shape[:2]), Y[g] * z.shape[1] + X[g]))
        )
        for u in range(1, num):
            h = lb[Y, X] == u
            if h.sum() < 60:
                continue
            t = -LIT_SIDE * (X[h] - X[h].mean()) / (X[h].std() + 1) + (Y[h] - Y[h].mean()) / (Y[h].std() + 1)
            w = h.sum()
            T += w * (q[h][t < -0.5].mean() - q[h][t > 0.5].mean() if (t < -0.5).any() and (t > 0.5).any() else 0)
            r = c[h][:, 2] / (c[h].sum(1) + 0.01)
            o = np.argsort(q[h])
            e = max(5, len(o) // 5)
            J += w * (r[o[:e]].mean() - min(r[o[-e:]].mean(), r[o[2 * e : 3 * e]].mean()))
            W += w
    T, J = float(T / max(W, 1)), float(J / max(W, 1))
    pure = float(((m[a] < 0.04) | (f[a].min(-1) > 0.985)).mean())
    edge = max(z[0, :, 3].max(), z[-1, :, 3].max(), z[:, 0, 3].max(), z[:, -1, 3].max()) > 150
    S = []
    T < 0 and not flat and S.append('light')
    line > 2.5 and not flat and S.append(f'line {line} px')
    pure > 0.01 and S.append('pure colour')
    J < -0.01 and not mixed and S.append('shadows not cool')
    edge and S.append('cut off')
    return S, (T, line, pure, J)


if __name__ == '__main__':
    from catalogue import THINGS

    failed = 0
    for n in THINGS:
        if n[:2] in ('o_', 'p_'):  # stands outside or grows: judged by eye
            continue
        S, q = judge(THINGS[n][2](), n in FLAT_ART, n in MIXED)
        failed += bool(S)
        print(f"{'PASS' if not S else 'FAIL'}  {n:12}", ' '.join(f'{x:+.3f}' for x in q), ', '.join(S))
    print('failed', failed)
    sys.exit(bool(failed))
