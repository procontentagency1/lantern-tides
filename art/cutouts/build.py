"""Makes every picture in img/ again from art/sources/: python3 art/cutouts/build.py (about a minute).
Needs numpy, scipy, opencv, and Pillow, and Playwright for the interiors. The result is the same, pixel for pixel."""

import os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
for step in ('world.py', 'ship.py', 'town.py', 'pack.py', 'extras.py', 'interior.js', 'hero.py'):
    print('==', step, flush=True)
    subprocess.run(['node' if step.endswith('.js') else sys.executable, os.path.join(HERE, step)], check=True)
