"""PLANTS: every plant is a row of numbers. To change one, change its row and paint it again; nothing else moves.
stems    how many stems rise from the pot;  leaves: how many leaves on each stem;  bare: share of the stem without leaves
kind     leaf outline, from LEAVES in shapes.py: round, long, heart, oak
length   leaf length in world units;  plump: leaf width as a share of its length
spread   angle between a leaf and its stem, in degrees;  size: width and height of the crown
wood     material of the stems;  thick: their width;  colors: materials for the back, middle, and front stems
blossom, blossoms: colour and number of flowers, on the tips
gather   how far apart the stems start, as a share of the width; small for a crown on a trunk
trails   vines that hang over the rim of the pot; 0 for a bush, 1 or 2 for a plant that really trails"""

PLANTS = {
    'bigplant': dict(
        kind='round', stems=7, leaves=7, length=13, plump=0.32, spread=58, bare=0.3, size=(58, 46), blossom=None, blossoms=0
    ),
    'smallplant': dict(
        kind='heart',
        stems=6,
        leaves=4,
        length=9.5,
        plump=0.4,
        spread=60,
        bare=0.35,
        thick=1.4,
        size=(33, 29),
        blossom=None,
        blossoms=0,
    ),
    'tree': dict(
        kind='round',
        stems=11,
        leaves=6,
        length=11,
        plump=0.36,
        spread=64,
        bare=0.24,
        thick=1.8,
        gather=0.025,
        size=(54, 56),
        blossom=None,
        blossoms=0,
    ),
    'flowerbox': dict(
        kind='round',
        stems=9,
        leaves=3,
        length=7,
        plump=0.38,
        spread=62,
        bare=0.3,
        thick=1.2,
        size=(52, 20),
        blossom='shell',
        blossoms=9,
    ),
    'vase': dict(
        kind='long',
        stems=5,
        leaves=3,
        length=6,
        plump=0.24,
        spread=44,
        bare=0.35,
        thick=1,
        size=(17, 18),
        blossom='yellow',
        blossoms=5,
    ),
}

# pots: rim is the height of the soil from the top of the picture;  wide: half the width at the rim and at the foot
POTS = {
    'bigplant': dict(size=(71, 76), rim=47, wide=(20, 13.5), lip=6, material='terracotta', seed=3),
    'smallplant': dict(size=(44, 51), rim=33.5, wide=(11.5, 8), lip=4.5, material='glaze', seed=5),
    'tree': dict(size=(67, 106), rim=82, wide=(17, 12), lip=5.5, material='terracotta', trunk=30, seed=4),
}
