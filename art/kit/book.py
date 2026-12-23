"""THE CATALOGUE TO LOOK AT: lab/kit.html, every material, part, pattern, and painting there is, made from the kit itself.
pack.py writes it anew every time. python3 art/kit/book.py writes only the catalogue

Look here before drawing anything: what exists is borrowed. A new part gets a line in SAMPLES, and the check insists on it."""

import html, inspect, os, sys
from concurrent.futures import ProcessPoolExecutor

import cv2
import numpy as np
from PIL import Image

import buildings, house, masonry, nature, papers, rooms, sets, shapes
from buildings import *
from masonry import SURFACES, cover, surface
from papers import PAPERS
from together import twins
from rooms import MOTIFS
from style import MATERIALS

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
CELL = (168, 132)  # pixels of one picture in the catalogue
ACROSS = 12

# functions that shape paths or colours and paint nothing by themselves
SILENT = set('curve shift thing lamp foliage rich part at limb_shape building features too_alike part_of_town thread'.split())
# parts of a building that are shown as walls, roofs, and openings, or that only put an older part in its place
SILENT |= set('gambrel steps_ thick straw_edge trunk wall ashlar timber belt hip gable mansard cone hull flat dusk lamp_ vine'.split())


def plant(L, kind):
    leaf(L, 30, 42, 34, 14, 'leaf_green', 0.5, 0.42, kind)


# name of the part: (width, height, how to paint one). The name before a space is the function
SAMPLES = {
    'plank': (90, 40, lambda L: [plank(L, 6, 5 + i * 11, 78, 10, m) for i, m in enumerate(('oak', 'walnut', 'sage'))]),
    'hewn': (90, 40, lambda L: [L.shape(d, m, 0.6, form='dome', line=0.7) for d, m in ((oval(22, 20, 16, 13), 'sage'), (hewn(oval(66, 20, 16, 13), 3, 0.3), 'terracotta'))]),
    'panel': (60, 50, lambda L: panel(L, 6, 5, 48, 40)),
    'door': (50, 60, lambda L: door(L, 6, 5, 36, 50)),
    'drawer': (60, 34, lambda L: drawer(L, 6, 6, 48, 20)),
    'knob': (20, 16, lambda L: knob(L, 10, 8, 4)),
    'stem': (40, 50, lambda L: stem(L, (12, 46), (14, 24), (30, 6), 3)),
    'bush': (70, 60, lambda L: bush(L, 35, 56, 56, 46)),
    'trailing': (50, 60, lambda L: trailing(L, 24, 8, 1, 40)),
    'jar': (50, 40, lambda L: [jar(L, 6, 36, 15, 26, 'orange'), jar(L, 27, 36, 15, 26, 'plum', 'red_cloth')]),
    'book_row': (90, 34, lambda L: book_row(L, 5, 30, 80, 26)),
    'view': (80, 60, lambda L: view(L, 6, 6, 68, 48)),
    'casement': (90, 74, lambda L: casement(L, 14, 12, 62, 44)),
    'bent': (60, 40, lambda L: bent(L, 'M6 34Q30 -10 54 30', 'iron', 3)),
    'bloom': (24, 20, lambda L: bloom(L, 12, 10, 7)),
    'spray': (50, 40, lambda L: spray(L, 25, 20, 8, 4)),
    'tail': (40, 60, lambda L: tail(L, 18, 6, 46)),
    'ivy': (90, 100, lambda L: ivy(L, [(14, 92), (20, 40), (74, 20)])),
    'shrub': (80, 44, lambda L: shrub(L, 40, 40, 64, 30, 'radish')),
    'pot': (40, 36, lambda L: pot(L, 20, 32, 28, 26)),
    'moss': (60, 14, lambda L: (L.shape(rect(2, 8, 56, 5), 'stone', 0.5), moss(L, 4, 8, 52, 2))),
    'bricks': (80, 50, lambda L: bricks(L, rect(5, 5, 70, 40), 5, 45, 70, 40)),
    'stones': (90, 40, lambda L: stones(L, 5, 36, 80, 3)),
    'plaster': (110, 80, lambda L: plaster(L, 110, 4, 76, (20, 30, 40, 26))),
    'boards': (110, 70, lambda L: boards(L, 110, 4, 66)),
    'tiles': (100, 60, lambda L: tiles(L, rect(4, 4, 92, 50), 4, 54, 92, 6)),
    'skirt': (110, 54, lambda L: skirt(L, 110, 4)),
    'ridge': (90, 18, lambda L: ridge(L, 5, 85, 10)),
    'chimney': (50, 90, lambda L: chimney(L, 10, 84)),
    'glazing': (60, 50, lambda L: (L.shape(rect(3, 3, 54, 44), 'walnut', 0.4), glazing(L, rect(8, 8, 44, 34), 8, 8, 44, 34))),
    'bars': (60, 50, lambda L: bars(L, 6, 6, 48, 38, 3, 3)),
    'window': (120, 90, lambda L: window(L, 32, 18, 56, 46, 3, 2, shutters='teal')),
    'round_window': (50, 50, lambda L: round_window(L, 25, 24, 16, room=True)),
    'pane': (40, 44, lambda L: pane(L, rect(5, 5, 30, 34), 2, 2, 5, 5, 30, 34, curtain=True)),
    'entrance arch': (90, 124, lambda L: entrance(L, 20, 66, 108, (60, 48), 'oak', 'arch', 118)),
    'entrance round': (90, 124, lambda L: entrance(L, 20, 66, 108, (60, 48), 'teal', 'round', 118)),
    'entrance panel': (90, 124, lambda L: entrance(L, 20, 66, 108, (60, 48), 'sage', 'panel', 118)),
    'lantern': (30, 50, lambda L: lantern(L, 16, 30)),
    'flower_box': (90, 50, lambda L: flower_box(L, 8, 24, 74)),
    'corner': (110, 160, lambda L: corner(L, 110)),
    'log_pile': (70, 34, lambda L: log_pile(L, 6, 30, 6, 3)),
    'crate': (50, 44, lambda L: crate(L, 8, 40, 36, 32)),
    'barrel': (44, 54, lambda L: barrel(L, 9, 50, 28, 42)),
    'french': (60, 100, lambda L: french(L, 8, 4, 44, 92)),
    'slope': (260, 110, lambda L: (setattr(L, 'o', (L.o[0] + 16, L.o[1] + 68)), slope(L, 228, -58, 34, 'teal', 'green', rows=9))),
    'dormer': (70, 70, lambda L: dormer(L, 16, 62, 38, 34)),
    'lantern_hanging': (30, 34, lambda L: lantern_hanging(L, 15, 18)),
    'railing': (120, 44, lambda L: railing(L, 4, 116, 6, 42)),
    'porthole': (34, 34, lambda L: porthole(L, 17, 17)),
    'life_ring': (90, 90, lambda L: life_ring(L, 45, 48)),
    'rope': (80, 40, lambda L: rope(L, 'M5 10Q40 50 75 10')),
    'sign': (40, 32, lambda L: sign(L, 6, 5, 'book')),
}
for k in TREES:
    SAMPLES[f'tree {k}'] = (250, 270, lambda L, k=k: tree(L, 125, 262, k))
for k, m in dict(plaster='plaster', boards='sage', brick='terracotta', ashlar='honey', timber='plaster', shingle='teal').items():
    SAMPLES[f'wall {k}'] = (120, 90, lambda L, k=k, m=m: wall(L, k, m, 120, 0, 90))
for k, q in dict(hip=(60, 'teal'), gable=(66, 'orange'), mansard=(64, 'slate'), cone=(80, 'slate'), hull=(58, 'blue'), flat=(26, 'honey')).items():
    SAMPLES[f'roof {k}'] = (170, 120, lambda L, k=k, q=q: on(L, 26, 112, lambda: ROOFS[k](L, 60 if k == 'cone' else 118, 0, *q)))
for k, q in dict(win=(20, 14, 40, 50, dict(shutters='blue', box='radish')), round=(40, 44, 18, 'oak'), arch=(24, 14, 34, 60, 'teal'), door=(16, 50, 'yellow', 'round'), french=(18, 4, 46, 96, 'oak'), shop=(14, 30, 90, 56, 'oak')).items():
    SAMPLES[f'opening {k}'] = (120, 124, lambda L, k=k, q=q: on(L, 0, 118, lambda: opening(L, (k, *q))))
for k, (w_, h_, q) in dict(
    turret=(60, 80, (30, 8)), stack=(50, 60, (12, 8, 26, 44)), attic=(70, 70, (14, 6)), awning=(130, 60, (16, 50, 96)), balcony=(110, 70, (12, 24, 80)), name=(110, 40, (55, 20, 94, 'Name')),
    goods=(130, 50, (10, 110)), steps=(130, 110, (8, 60, 110)), barrels=(70, 44, (8,)), crates=(90, 60, (8, 3)), pots=(80, 60, (24,)), nets=(90, 80, (8, 74, 70)), hoist=(60, 80, (10, 68)), clock=(60, 60, (30, 28)),
).items():
    SAMPLES[k] = (w_, h_, lambda L, k=k, h_=h_, q=q: on(L, 0, h_ - 2, lambda: PARTS[k](L, *q)))
SAMPLES['cushion'] = (90, 70, lambda L: cushion(L, 45, 36, 34, 26))
SAMPLES['boulder'] = (120, 60, lambda L: (nature.boulder(L, 34, 54, 56, 40, 'stone'), nature.boulder(L, 88, 56, 44, 26, 'chalk')))
SAMPLES['leafage'] = (110, 60, lambda L: (nature.leafage(L, 30, 30, 22, 16), nature.leafage(L, 78, 30, 26, 18, 'crown_light', 0.46, sun=0.7)))
SAMPLES['bole'] = (50, 90, lambda L: nature.bole(L, 'M12 88Q18 74 17 6H33Q32 74 40 88Z', box=(12, 6, 40, 88)))
for k_, m_, w_ in (('grown_tree', 'crown', 'bark'), ('grown_tree birch', 'crown_light', 'birch')):
    SAMPLES[k_] = (250, 270, lambda L, m_=m_, w_=w_: nature.grown_tree(L, 125, 262, 200, 170, 96, 20, 4, m_, w_, 3.8))
SAMPLES['wildflowers'] = (120, 40, lambda L: nature.wildflowers(L, 6, 114, 36, n=26))
SAMPLES['hedge'] = (150, 40, lambda L: hedge(L, 6, 144, 36, 28, flower='radish'))
SAMPLES['grown'] = (60, 80, lambda L: grown(L, ['M24 78L28 30H36L40 78Z', limb_shape((31, 40), (24, 20), (8, 10), 9, 4), limb_shape((33, 40), (40, 22), (54, 8), 8, 4)]))
for k in LEAVES:
    SAMPLES[f'leaf {k}'] = (60, 50, lambda L, k=k: plant(L, k))
for k in SURFACES:
    SAMPLES[f'surface {k}'] = (110, 80, lambda L, k=k: surface(L, k, rect(0, 0, 110, 80), 0, 0, 110, 80))
for k, q in dict(gambrel=(84, 'red_cloth'), steps=(84, 'honey')).items():
    SAMPLES[f'roof {k}'] = (170, 120, lambda L, k=k, q=q: on(L, 26, 112, lambda: ROOFS[k](L, 118, 0, *q)))
for k in ('thatch', 'turf', 'seams/copper', 'slates/slate', 'darts/red_cloth', 'shakes/driftwood'):
    SAMPLES[f'roof {k}'] = (170, 90, lambda L, k=k: on(L, 26, 76, lambda: hip(L, 118, 0, 62, k)))
for k in PAPERS:
    SAMPLES[f'paper {k}'] = (150, 110, lambda L, k=k: rooms.wallpaper(L, 150, PAPERS[k]))
for k in ('dutch', 'fan', 'glazed'):
    SAMPLES[f'opening door {k}'] = (120, 150, lambda L, k=k: on(L, 0, 144, lambda: opening(L, ('door', 34, 50, 'blue', k))))
SAMPLES['opening bay'] = (120, 124, lambda L: on(L, 0, 84, lambda: opening(L, ('bay', 26, 0, 66, 46, 'linen', 'copper'))))
SAMPLES['grain'] = (110, 60, lambda L: [plank(L, 4, 4 + i * 13, 102, 12, m) for i, m in enumerate(('pine', 'cherry', 'driftwood', 'mahogany'))])
SAMPLES['lattice'] = (60, 60, lambda L: (L.shape(rect(6, 6, 48, 48), 'glaze', 0.6), lattice(L, 6, 6, 48, 48)))
SAMPLES['straw'] = (110, 60, lambda L: masonry.straw(L, rect(4, 2, 102, 52), 4, 54, 102, 52))
SAMPLES['seams'] = (110, 60, lambda L: masonry.seams(L, rect(4, 4, 102, 52), 4, 56, 102, 52))
for k in MOTIFS:
    SAMPLES[f'motif {k}'] = (40, 40, lambda L, k=k: MOTIFS[k](L, 20, 20, 2.2, 1, 'red_cloth', 'green'))


def on(L, x, y, f):
    with at(L, x, y):
        f()


def missing():
    """parts nobody would find in the catalogue"""
    have = {n.split()[0] for n in SAMPLES} | SILENT
    return [
        f'{m.__name__}.{n}'
        for m in (shapes, house, nature, buildings)
        for n, f in inspect.getmembers(m, inspect.isfunction)
        if f.__module__ == m.__name__ and n[0] != '_' and n not in have and f.__name__ != '<lambda>'
    ]


def sample(n):
    w, h, f = SAMPLES[n]
    L = Board(-2, -2, w + 2, h + 2, seed=4)
    f(L)
    return small(L.finish(False))


def small(z):
    k = min((CELL[0] - 14) / z.shape[1], (CELL[1] - 14) / z.shape[0], 1)
    q = z.astype(np.float32)
    q[..., :3] *= q[..., 3:] / 255
    q = cv2.resize(q, None, fx=k, fy=k, interpolation=cv2.INTER_AREA) if k < 1 else q
    o = np.zeros((CELL[1], CELL[0], 4), np.float32)
    y, x = (CELL[1] - q.shape[0]) // 2, (CELL[0] - q.shape[1]) // 2
    o[y : y + q.shape[0], x : x + q.shape[1]] = q
    o[..., :3] /= np.maximum(o[..., 3:] / 255, 1e-3)
    return np.clip(o, 0, 255).astype(np.uint8)


GROUPS = [  # what the letters before a name mean
    ('b_', 'The boat from outside'),
    ('t_', 'Lantern Harbor: a row each in town.py'),
    ('inside_', 'Empty rooms'),
    ('i_', 'Things in the bag'),
    ('p_', 'Crops, four stages each'),
    ('o_', 'Out of doors'),
    ('w_', 'Creatures of sky and sea'),
    ('c_', 'Pip'),
    ('u_', 'Signs'),
    ('n_', 'Frames'),
    ('', 'Furniture and things'),
]


def main(Z):
    """Z: {name: picture} of everything"""
    q = missing()
    if q:
        sys.exit('no line in SAMPLES (art/kit/book.py): ' + ', '.join(q))
    P = [n for n in Z if not n.endswith(('_night', '_off'))]
    parts = [n for n in SAMPLES if n.split()[0] not in ('leaf', 'motif', 'tree', 'wall', 'roof', 'opening', 'surface', 'paper')]
    S = [
        ('Parts', 'Functions in shapes.py, house.py, nature.py, and buildings.py. Borrow these first.', parts),
        ('Trees', 'TREES in nature.py. One row, one tree.', [n for n in SAMPLES if n.startswith('tree ')]),
        ('Buildings', 'What the row of a building can choose from: buildings.py.', [n for n in SAMPLES if n.split()[0] in ('wall', 'roof', 'opening')]),
        ('Surfaces', 'Brick, stone, wood, and tiles: rows in masonry.py. A quiet one goes beside a lively one: see together.py.', [n for n in SAMPLES if n.startswith('surface ')]),
        ('Wallpaper', 'PAPERS in papers.py.', [n for n in SAMPLES if n.startswith('paper ')]),
        ('Leaves', "kind='...' of a plant, a vine, or a tree.", [n for n in SAMPLES if n.startswith('leaf ')]),
        ('Patterns', 'For walls, rugs, cloth. MOTIFS in rooms.py.', [n for n in SAMPLES if n.startswith('motif ')]),
    ]
    rest = list(P)
    for a, t in GROUPS:
        q = [n for n in rest if n.startswith(a)]
        rest = [n for n in rest if n not in q]
        S.append((t, '', q))
    order = [n for _, _, L in S for n in L]
    with ProcessPoolExecutor(os.cpu_count()) as E:
        A = dict(zip(SAMPLES, E.map(sample, SAMPLES)))
    for g in ('surface ', 'paper '):
        q = twins({n: z[20:-20, 24:-24] for n, z in A.items() if n.startswith(g)})
        if q:
            sys.exit('\n'.join(q))
    Z = [A[n] if n in A else small(Z[n]) for n in order]
    w, h = CELL
    sheet = np.zeros((-(-len(Z) // ACROSS) * h, ACROSS * w, 4), np.uint8)
    for i, z in enumerate(Z):
        sheet[i // ACROSS * h : i // ACROSS * h + h, i % ACROSS * w : i % ACROSS * w + w] = z
    Image.fromarray(sheet).save(os.path.join(ROOT, 'lab', 'kit.webp'), quality=80, method=5)
    i, body = 0, []
    doc = {n: (f.__doc__ or '').strip().split('\n')[0] for m in (shapes, house, nature, buildings) for n, f in inspect.getmembers(m, inspect.isfunction)}
    body.append('<h2>Materials <i>%d</i></h2><p>Names in style.py: shadow, middle, light. Change one and everything made of it changes.</p><div>' % len(MATERIALS))
    body += [f'<figure class="m"><b style="background:linear-gradient(100deg,{a} 18%,{b} 50%,{c} 82%)"></b><figcaption>{n}</figcaption></figure>' for n, (a, b, c) in MATERIALS.items()]
    body.append('</div>')
    for t, say, L in S:
        body.append(f'<h2>{t} <i>{len(L)}</i></h2><p>{say}</p><div>')
        for n in L:
            d = html.escape(doc.get(n.split()[0], '') if n in SAMPLES else '')
            body.append(f'<figure title="{d}"><b style="background-position:{-(i % ACROSS) * w}px {-(i // ACROSS) * h}px"></b><figcaption>{n}</figcaption></figure>')
            i += 1
        body.append('</div>')
    with open(os.path.join(ROOT, 'lab', 'kit.html'), 'w') as f:
        f.write(PAGE % (w, h, '\n'.join(body)))
    print(f'lab/kit.html: {len(MATERIALS)} materials, {len(parts)} parts, {len(P)} paintings, {os.path.getsize(os.path.join(ROOT, "lab", "kit.webp")) // 1024} KB')


PAGE = """<!doctype html>
<!-- made by art/kit/book.py: do not edit -->
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lantern Tides: the kit</title>
<style>
body{margin:0;padding:16px;background:#a8cde2;color:#33233f;font:15px/1.4 system-ui,sans-serif}
h1{margin:0 0 4px;font-size:22px}h2{margin:28px 0 0;font-size:18px}h2 i{font-style:normal;opacity:.55;font-size:14px}p{margin:2px 0 10px;opacity:.8}
div{display:flex;flex-wrap:wrap;gap:8px}figure{margin:0;padding:4px;border-radius:8px;background:#ffffff40}
figure b{display:block;width:%dpx;height:%dpx;background-image:url(kit.webp)}figcaption{text-align:center;font-size:12px}.m b{width:76px;height:44px;border-radius:5px}
input{font:inherit;padding:8px 12px;border:0;border-radius:8px;width:min(320px,90%%)}
</style>
<h1>The kit</h1><p>Every material, part, and painting of the game. Look here before drawing: what exists is borrowed.</p>
<input placeholder="Find a name" aria-label="Find a name" oninput="for(const f of document.querySelectorAll('figure'))f.hidden=!f.textContent.includes(this.value.toLowerCase().trim())">
<style>figure[hidden]{display:none}</style>
%s
"""

if __name__ == '__main__':
    from pack import names, paint

    with ProcessPoolExecutor(os.cpu_count()) as E:
        ALL = {n: z for n, z, _ in E.map(paint, names())}
    main(ALL)
