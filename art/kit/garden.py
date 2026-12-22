"""THE GREENHOUSE: plants in pots (one row in POTS and one in PLANTS each), the trough, and the watering can."""

from things import *


def potted(L, n, w, h, rim, wide, lip, material, trunk=0):
    x, (a, b) = w / 2, wide
    c = b + 0.8
    L.shape(
        f'M{x - a + 2} {rim + 3}H{x + a - 2}L{x + b} {h - 3}Q{x + b - 1} {h} {x + b - 4} {h}H{x - b + 4}Q{x - b + 1} {h} {x - b} {h - 3}Z',
        material,
        0.5,
        form='column',
        grain=8,
        reach=10,
        mottle=0.1,
    )
    top = f'M{x - a} {rim - 1}Q{x} {rim - 3.4} {x + a} {rim - 1}V{rim + lip - 1}Q{x} {rim + lip + 2} {x - a} {rim + lip - 1}Z'
    L.shape(top, material, 0.64, form='column', grain=0)
    L.shade(f'M{x - a + 1} {rim + lip}Q{x} {rim + lip + 3} {x + a - 1} {rim + lip}V{rim + lip + 2.6}H{x - a + 1}Z', 1.3, 0.5)
    L.shape(oval(x, rim, a - 1.8, 1.8), 'soil', 0.4, line=0.25)
    if trunk:
        stem(L, (x - 0.6, rim + 1), (x + 1.8, rim - trunk * 0.5), (x, rim - trunk - 14), 6, 'oak', 0.46)
        L.stroke(f'M{x - 1} {rim - 3}Q{x + 1} {rim - trunk * 0.5} {x} {rim - trunk}', 'oak', 0.1, 0.35, 0.6)
    foliage(L, x, rim - trunk + (0.4 if not trunk else 3), n)
    L.shape(
        f'M{x - a + 1} {rim + 0.4}Q{x} {rim + 3.6} {x + a - 1} {rim + 0.4}L{x + a} {rim}V{rim + lip - 1}Q{x} {rim + lip + 2} {x - a} {rim + lip - 1}V{rim}Z',
        material,
        0.62,
        form='column',
        grain=0,
        line=0.35,
    )
    if material == 'glaze':
        y = rim + lip + (h - rim - lip) * 0.45
        L.stroke(f'M{x - a * 0.84} {y}Q{x} {y + 2} {x + a * 0.84} {y}', 'cream', 0.8, 1, 0.8)


for n, q in POTS.items():
    q = dict(q)
    (w, h), seed = q.pop('size'), q.pop('seed')
    thing(n, w, h, (w / 2, h - 0.8, q['wide'][1] + 6, 2), seed=seed)(lambda L, n=n, w=w, h=h, q=q: potted(L, n, w, h, **q))


@thing('flowerbox', 62, 39, seed=7)
def _(L):
    L.shape(oval(31, 22.5, 26, 1.8), 'soil', 0.4, line=0.25)
    foliage(L, 31, 23, 'flowerbox')
    plank(L, 3, 26, 56, 12.6, 'oak', 0.5)
    for x in (6, 50):
        plank(L, x, 26, 6, 13, 'oak', 0.6, veins=False)
    for x in (22, 31, 40):
        L.shape([q + np.float32((x, 35.500)) for q in path(LEAVES['heart'](5.4, 2, 0))], 'walnut', 0.5, line=0.2)
    L.shade(rect(4, 26, 54, 3.4), 1.2, 0.5)
    plank(L, 1, 22.800, 60, 4.6, 'oak_light', 0.6, veins=False)


@thing('vase', 20, 33, seed=9)
def _(L):
    foliage(L, 10, 20, 'vase')
    L.shape(
        'M7 18.500H13Q12.800 21 15 23.500Q17.500 29 13.500 33H6.500Q2.500 29 5 23.500Q7.200 21 7 18.500Z',
        'cream',
        0.56,
        form='column',
        grain=90,
    )
    L.stroke('M4.300 27Q10 29 15.700 27M4.200 28.900Q10 31 15.800 28.900', 'blue', 0.3, 0.6, 0.8)
    L.shape('M6.400 18Q10 19.400 13.600 18V19.400Q10 20.800 6.400 19.400Z', 'cream', 0.75, line=0.3)


@thing('trough', 144, 37, (72, 36.4, 69, 2.4), seed=5)
def _(L):
    for x in (10, 126):
        plank(L, x, 28, 8, 9, 'walnut', 0.36, veins=False)
    L.shape(rect(4, 1.4, 136, 8), 'soil', 0.36, line=0.4, grain=0, reach=5, texture=0.12, mottle=0.12)
    r = L.r
    for i in range(70):
        x, y = float(r.uniform(6, 138)), float(r.uniform(2.6, 6))
        L.shape(oval(x, y, float(r.uniform(0.6, 1.6)), 0.6), 'soil', float(r.uniform(0.3, 0.75)), line=0)
    for i, y in enumerate((7, 16, 25)):
        plank(L, 4, y, 136, 8.6, 'oak', 0.46 + 0.05 * (i % 2))
    for x in (6, 68, 130):
        plank(L, x, 6.500, 8, 28, 'oak', 0.58, veins=False)
        [L.shape(oval(x + 4, y, 0.9, 0.9), 'iron', 0.55, line=0.2) for y in (12, 20.500, 29.500)]
    L.shade(rect(4, 9, 136, 3), 1.2, 0.5)
    plank(L, 0.6, 5.400, 142.800, 4.4, 'oak_light', 0.6)


@thing('can', 32, 23, seed=3)
def _(L):
    bent(L, 'M25 8Q32 8 31 14T24 19.500', 'steel', 1.6, 0.5)
    L.shape('M13 13.500L4.500 4.500L2.800 6.200L12 19Z', 'steel', 0.52, grain=45)
    L.shape(oval(3.4, 4.600, 1.7, 3.4), 'steel', 0.72, turn=(-46, 3.4, 4.6), line=0.4)
    bent(L, 'M14.500 7Q19.500 -1.500 25 7', 'steel', 1.6, 0.5)
    L.shape('M11 7H27L25.800 22.600H12.200Z', 'steel', 0.5, form='column', grain=0, mottle=0.08)
    L.stroke('M11.500 11.500Q19 12.600 26.600 11.500M12 19Q19 20.200 26 19', 'steel', 0.12, 0.5, 0.8, False)
    L.shape(oval(19, 7, 8, 1.7), 'steel', 0.76, line=0.4)
    L.shape(oval(19, 7.3, 6.4, 1), 'ink', 0.4, line=0, a=0.7)
    leaf(L, 19, 17.600, 5, 18, 'leaf_green', 0.55)
