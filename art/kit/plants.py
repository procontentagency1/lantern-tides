"""PLANTS: every plant is a row of numbers. To change one, change its row and paint it again; nothing else moves.
stems    how many stems rise from the pot;  leaves: how many leaves on each stem;  bare: share of the stem without leaves
kind     leaf outline, from LEAVES in shapes.py: round, long, heart, oak
length   leaf length in world units;  plump: leaf width as a share of its length
spread   angle between a leaf and its stem, in degrees;  size: width and height of the crown
wood     material of the stems;  thick: their width;  colors: materials for the back, middle, and front stems
blossom, blossoms: colour and number of flowers, on the tips
trails   vines that hang over the rim of the pot; 0 for a bush, 1 or 2 for a plant that really trails"""

PLANTS = {
    'bigplant': dict(
        kind='round', stems=7, leaves=7, length=13, plump=0.32, spread=58, bare=0.3, size=(58, 46), blossom=None, blossoms=0
    ),
}
