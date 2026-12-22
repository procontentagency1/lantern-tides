"""THE LIST OF THINGS: every recipe signs up here with @thing. THINGS[name] = (width, height, paint)."""

from shapes import *
from plants import PLANTS, POTS

THINGS = {}


def foliage(L, x, y, name):
    """the crown of a plant from its row in plants.py"""
    q = dict(PLANTS[name])
    w, h = q.pop('size')
    q.pop('trails', None)
    bush(L, x, y, w, h, **q)


def rich(z, k):
    """stronger colours, for pictures that are seen small"""
    c = z[..., :3].astype(np.float32)
    grey = c @ np.array([0.3, 0.59, 0.11], np.float32)
    z[..., :3] = np.clip(grey[..., None] + (c - grey[..., None]) * k, 0, 255)
    return z


def thing(n, w, h, floor=None, shadow=True, seed=3, colour=1):
    """sign up a recipe. floor: contact shadow (x, y, rx, ry);  shadow: also on the wall;  colour: above 1 is more saturated"""

    def g(f):
        def paint(swap={}, night=False):
            L = Painting(w, h, seed=seed)
            L.swap = swap
            f(L)
            if night:
                return L.night()
            z = L.finish(shadow, floor)
            return z if colour == 1 else rich(z, colour)

        THINGS[n] = (w, h, paint)
        return f

    return g


def lamp(n, w, h, floor=None, shadow=True, seed=3):
    """a thing that can be lit: paints name and name_off from one recipe, which gets on=True or on=False"""

    def g(f):
        for on in (True, False):

            def one(L, on=on):
                if not on:
                    L.swap = {'lampshade': 'canvas', 'fire': 'steel', **L.swap}
                f(L, on)

            thing(n if on else n + '_off', w, h, floor, shadow, seed)(one)
        return f

    return g
