"""Turns the cut-outs in work/ into img/*.webp, and makes the icon. Other files in img/ stay as they are."""

import glob, os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(HERE, '..', '..', 'img', '')
PARTS = {'branch', 't_right', 'hill', 'tree', 'cl4x', 'helm', 'hero-parts', 'harbour', 'bigtree'}  # only used to build other pictures, or painted by the kit now
PAINTED = {'isle_a', 'isle_b'}  # large and soft: lossy is invisible and much smaller

for f in sorted(glob.glob(os.path.join(HERE, 'work', '*.png'))):
    name = os.path.basename(f)[:-4]
    if name not in PARTS:
        Image.open(f).convert('RGBA').save(IMG + name + '.webp', lossless=name not in PAINTED, quality=92, method=6)
boat = Image.open(os.path.join(HERE, '..', 'sources', 'boat.png'))
boat.crop((395, 155, 1055, 815)).resize((256, 256), Image.LANCZOS).quantize(160, dither=1).save(IMG + 'icon.png', optimize=True)  # a browser shows it small
