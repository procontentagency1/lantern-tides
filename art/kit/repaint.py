"""REPAINT: split one painting so the game can give it any colour. python3 repaint.py bed red_cloth

A pixel is a mix of the shadow, middle, and light tone of its material, so one painting becomes a base and three weights:
    picture = base + a * shadow + b * middle + c * light
The check at the end paints the thing for real in other materials and compares. See docs/CUSTOMIZE.md."""

import sys

import numpy as np
from brush import MATERIALS, rgb
from items import THINGS

BLACK, WHITE = '#000000', '#ffffff'


def paint(name, swap):
    return THINGS[name][2](swap=swap).astype(np.float32)


def layers(name, material):
    """base picture (RGBA) and the three weights, 0 to 1"""
    probes = {'_none': (BLACK,) * 3, '_a': (WHITE, BLACK, BLACK), '_b': (BLACK, WHITE, BLACK), '_c': (BLACK, BLACK, WHITE)}
    MATERIALS.update(probes)
    try:
        base = paint(name, {material: '_none'})
        return base, [(paint(name, {material: p}) - base)[..., :3].mean(-1) / 255 for p in ('_a', '_b', '_c')]
    finally:
        for p in probes:
            del MATERIALS[p]


def repaint(base, weights, material):
    out = base.copy()
    for w, tone in zip(weights, MATERIALS[material]):
        out[..., :3] += w[..., None] * rgb(tone) * (255 if rgb(WHITE).max() <= 1 else 1)
    return out


if __name__ == '__main__':
    name, material = sys.argv[1:3]
    base, weights = layers(name, material)
    for other in ('blue', 'green', 'yellow', 'walnut'):
        real = paint(name, {material: other})
        seen = real[..., 3] > 0
        off = np.abs(repaint(base, weights, other) - real)[..., :3].max(-1) * real[..., 3] / 255
        print(f'{name} {material} -> {other}: off by {off[seen].mean():.2f} of 255 on average, {off.max():.0f} at worst')
        if off[seen].mean() > 1:
            sys.exit('too far off')
