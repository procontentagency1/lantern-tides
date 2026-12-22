"""Makes every picture in img/ again from art/sources/: python3 art/cutouts/build.py (about a minute).
Needs numpy, scipy, opencv, and Pillow. The painting kit comes last: it paints over some of these pictures. The result is the same, pixel for pixel.
"""

import os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
for step in ('world.py', 'ship.py', 'town.py', 'pack.py', 'extras.py', 'hero.py', '../kit/pack.py'):
    print('==', step, flush=True)
    subprocess.run([sys.executable, os.path.join(HERE, step)], check=True)
