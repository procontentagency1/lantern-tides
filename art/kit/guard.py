"""THE GUARD: which paintings did this change touch, and does anything float?

python3 art/kit/guard.py           after a change to the kit: paints everything, tells what differs from the last commit, and puts old and new side by side
                                   in tests/out/changed.png. What is not on that sheet is still the same, dot for dot
python3 art/kit/guard.py floats    only looks for parts that hang in the air

How it knows: prints.json holds a fingerprint of every painting, written by pack.py. A painting with another print is painted once more with the kit
of the last commit, on this computer, so another version of a library cannot raise a false alarm."""

import hashlib, json, os, subprocess, sys, tempfile
from concurrent.futures import ProcessPoolExecutor

import cv2
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..', '..')
PRINTS = os.path.join(HERE, 'prints.json')
OUT = os.path.join(ROOT, 'tests', 'out')

# made of pieces that belong apart, or that something outside the picture holds: boards on a wall, stalks in the water. So are signs (u_) and the panes of a view (_night)
APART = set('o_boards o_reeds1 o_reeds2 t_blossom t_gull_hill t_gull_ground t_gull_shore t_gull_bridge_broken t_gull_axestump t_gull_fire t_draughts t_mole_wall i_grill i_omelette i_gratin b_raft_coop'.split())  # petals on the ground, gulls in the air, two sides of a creek, stones and chips, stumps beside a table, steam, a churn beside its coop, three walls with ways between
GAP, SPECK, LEAF = 2, 40, 1500  # pixels between two parts that still touch, and the smallest piece that counts


def fingerprint(z):
    return hashlib.sha1(np.ascontiguousarray(z)).hexdigest()[:12] + '%dx%d' % (z.shape[1], z.shape[0])


def sweep(z):
    """a single leaf that missed its branch is taken away; anything larger is a mistake for floats() to report"""
    a = (z[..., 3] > 150).astype(np.uint8)
    n, lb = cv2.connectedComponents(cv2.dilate(a, np.ones((2 * GAP + 1,) * 2, np.uint8)))
    size = np.bincount(lb[a > 0], minlength=n)
    loose = np.isin(lb, [i for i in range(1, n) if size[i] < LEAF and i != size[1:].argmax() + 1])
    z[cv2.dilate(loose.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0] = 0
    return z


def floats(name, z):
    """pieces that touch nothing else: [(x, y, dots)], the largest piece left out"""
    if name in APART or name.startswith('u_') or name.endswith('_night'):
        return []
    a = (z[..., 3] > 150).astype(np.uint8)
    n, lb, st, c = cv2.connectedComponentsWithStats(cv2.dilate(a, np.ones((2 * GAP + 1,) * 2, np.uint8)))
    size = np.bincount(lb[a > 0], minlength=n) if n > 1 else [0]
    big = int(np.argmax(size[1:])) + 1 if n > 1 else 0
    return [(int(c[i][0]), int(c[i][1]), int(size[i])) for i in range(1, n) if i != big and size[i] >= SPECK]


def write(P):
    """remember how every painting looks: {name: picture}"""
    with open(PRINTS, 'w') as f:
        json.dump({n: fingerprint(P[n]) for n in sorted(P)}, f, indent=0)
        f.write('\n')


OLD = """
import sys, numpy as np
sys.path.insert(0, 'art/kit')
from concurrent.futures import ProcessPoolExecutor
from pack import paint
def one(n):
    try: return n, paint(n)[1]
    except KeyError: return n, None
if __name__ == '__main__':
    with ProcessPoolExecutor() as E:
        np.savez(sys.argv[1], **{n: z for n, z in E.map(one, sys.argv[2:]) if z is not None})
"""


def before(names):
    """the same paintings by the kit of the last commit"""
    with tempfile.TemporaryDirectory() as d:
        tar = subprocess.run(['git', '-C', ROOT, 'archive', 'HEAD', 'art/kit'], capture_output=True, check=True).stdout
        subprocess.run(['tar', 'x', '-C', d], input=tar, check=True)
        with open(os.path.join(d, 'old.py'), 'w') as f:
            f.write(OLD)
        subprocess.run([sys.executable, 'old.py', 'old.npz', *names], cwd=d, check=True)
        q = np.load(os.path.join(d, 'old.npz'))
        return {n: q[n] for n in q.files}


def on_sky(z, w, h):
    o = np.full((h, w, 3), (226, 205, 168), np.float32)
    k = min(1, w / z.shape[1], h / z.shape[0])
    z = cv2.resize(z, None, fx=k, fy=k, interpolation=cv2.INTER_AREA) if k < 1 else z
    a = z[..., 3:].astype(np.float32) / 255
    y, x = (h - z.shape[0]) // 2, (w - z.shape[1]) // 2
    q = o[y : y + z.shape[0], x : x + z.shape[1]]
    q += (z[..., [2, 1, 0]] - q) * a
    return o


def side_by_side(rows, out):
    """rows: what compare gives; old may be None"""
    R = []
    for n, a, b, _ in rows:
        h = min(420, max(z.shape[0] for z in (a, b) if z is not None))
        q = np.hstack([on_sky(z, 640, h) if z is not None else np.full((h, 640, 3), 90, np.float32) for z in (a, b)])
        t = np.full((26, 1280, 3), 255, np.uint8)
        cv2.putText(t, n, (6, 18), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (40, 40, 40), 1, cv2.LINE_AA)
        R += [t.astype(np.float32), q]
    os.makedirs(os.path.dirname(out), exist_ok=True)
    cv2.imwrite(out, np.vstack(R))


def compare(P):
    """prints what changed, and returns [(name, old, new, share of dots that differ)]"""
    known = json.load(open(PRINTS)) if os.path.exists(PRINTS) else {}
    ask = [n for n in P if known.get(n) != fingerprint(P[n])]
    old = before(ask) if ask else {}
    L = []
    for n in ask:
        a, b = old.get(n), P[n]
        d = 1.0
        if a is not None and a.shape == b.shape:
            d = float((np.abs(a.astype(int) - b.astype(int)).max(-1) > 6).mean())
        if d:
            L.append((n, a, b, d))
    gone = sorted(set(known) - set(P))
    L.sort(key=lambda q: -q[3])
    print(f'{len(P)} paintings: {len(P) - len(L)} the same, {sum(q[1] is not None for q in L)} changed, {sum(q[1] is None for q in L)} new, {len(gone)} gone')
    for n, a, _, d in L:
        print('  ' + n, 'new' if a is None else f'{100 * d:.1f} % of its dots')
    if gone:
        print('  gone:', *gone)
    return L


def main():
    from pack import names, paint

    N = names()
    with ProcessPoolExecutor(os.cpu_count()) as E:
        P = {n: z for n, z, _ in E.map(paint, N) if not n.startswith(('door_', 'indoor_'))}  # cut from houses already looked at
    bad = [(n, q) for n in P for q in [floats(n, P[n])] if q]
    for n, q in bad:
        print(f'floats: {n}', *(f'at {x},{y} ({s} dots)' for x, y, s in q[:4]))
    if 'floats' not in sys.argv:
        L = compare(P)
        if L:
            side_by_side(L[:40], os.path.join(OUT, 'changed.png'))
            print('old on the left, new on the right: tests/out/changed.png' + (f' (the first 40 of {len(L)})' if len(L) > 40 else ''))


if __name__ == '__main__':
    main()
