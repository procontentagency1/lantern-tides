"""THE STYLE: the only place where colours, light, and line are decided. A number changed here changes every painting."""

# material: (shadow, middle, light). Shadows lean to violet, lights lean to yellow. Never pure black or white.
MATERIALS = {
    'oak': ('#54343a', '#a86f45', '#e9bd80'),
    'oak_light': ('#6b4a48', '#b98a5c', '#efcf98'),
    'walnut': ('#3d2730', '#7d4f3a', '#bd8656'),
    'linen': ('#8d7c9a', '#ecdcc0', '#fff8e4'),
    'red_cloth': ('#6d3247', '#b9574e', '#e79873'),
    'cream': ('#b8958a', '#ecd2a2', '#fff0c6'),
    'blue': ('#33405f', '#5b7f96', '#a8cbc8'),
    'green': ('#2c4a4b', '#5c8465', '#b3c683'),
    'yellow': ('#8f5f4a', '#d9a552', '#f9dc8e'),
    'leaf_green': ('#1f4247', '#4b8348', '#b9d064'),
    'leaf_dark': ('#1a343f', '#33624a', '#6c9a52'),
    'terracotta': ('#6f3a42', '#bb6b4b', '#eeac7d'),
    'plaster': ('#c4a08c', '#f0d6a8', '#fff0c8'),
    'panelling': ('#4a656a', '#86a894', '#ccd9b2'),
    'brass': ('#64423a', '#c08a3e', '#ffe59a'),
    'iron': ('#2b2d3d', '#5a6272', '#a9b3b4'),
    'floorboards': ('#57383c', '#ab754c', '#e6b878'),
    'soil': ('#2f2430', '#5b3f38', '#8b6448'),
    'lampshade': ('#b07e66', '#f3cf8c', '#fff6cf'),
    'glaze': ('#4a6076', '#7fa3a8', '#d4e4d4'),
    'paper': ('#a8979b', '#eadbb9', '#fff8e2'),
    'shell': ('#8a5a72', '#e2a398', '#ffe3cc'),
    'radish': ('#7a2c50', '#d2556c', '#f7a8a0'),
    'sky': ('#7fb2d2', '#a9d5e6', '#e4f4ee'),
    'sea': ('#2b6d8c', '#4a9cb0', '#a3d8d4'),
    'hills': ('#4e8290', '#79ab98', '#b9d3a4'),
    'cloud': ('#bcd0dd', '#f2f3ec', '#fffdf2'),
    'high_cloud': ('#b2c7e8', '#d6e2f2', '#fafcfa'),  # the clouds of the painted sky
    'moon': ('#7fa4cf', '#cfe4ec', '#fdfbe8'),
    'teal': ('#1f3d4c', '#3f8284', '#a2cfb6'),
    'plum': ('#3d2747', '#7b5278', '#c99cab'),
    'orange': ('#7a3a36', '#d8823f', '#fbc878'),
    'copper': ('#5a2d36', '#bb6a49', '#f7bd8c'),
    'steel': ('#3a4158', '#7f8c9a', '#d9e1d9'),
    'ink': ('#1a1822', '#302c3c', '#565266'),
    'fire': ('#c2452f', '#f59a3c', '#fff0a0'),
    'gold': ('#6b3f58', '#eab13c', '#fff3a8'),
    'potato': ('#674246', '#c08d56', '#f1d298'),
    'lettuce': ('#3a6a46', '#8dbd55', '#e8f2a6'),
    'gem': ('#1f5a6e', '#55b4ae', '#d3f6e3'),
    'kelp': ('#173a40', '#3f7a4c', '#a9c865'),
    'rope': ('#73565c', '#cba66d', '#f1dda8'),
    'sage': ('#6d7f68', '#a5b78c', '#d9e0b2'),
    'stone': ('#7d6a72', '#b9a58f', '#e8d6b0'),
    'canvas': ('#8d6f5c', '#d3b582', '#f3e0b0'),
    'blossom': ('#a4638a', '#eba7b2', '#ffe8de'),
    'slate': ('#333c58', '#6b7f98', '#b4c8cc'),
    'honey': ('#a07a66', '#dcb98a', '#f8e3b4'),  # the stone of Lantern Harbor
    'wood_far': ('#4c8c96', '#79b39c', '#bcdca8'),  # wooded hills, the farther the bluer
    'wood_mid': ('#2f6d70', '#5b9c70', '#b4d482'),
    'rose': ('#a8757a', '#e2a990', '#fbdcb8'),  # walls washed with red chalk
}
LIGHT = (
    0.62,
    -0.78,
)  # where light comes from: upper RIGHT, as in the reference picture and on the hero. Shadows fall to the lower left
LIT_SIDE = 1 if LIGHT[0] > 0 else -1
LINE = 0.5  # outline of things, in world units. The hero has 0.5 to 0.6. Walls and floors have NO outline
PIXELS, OVERSAMPLE = 3, 2  # 3 pixels per world unit, painted twice as large and then reduced
MARGIN = 12  # room around a thing for its shadow
WALL_SHADOW = (-6 * LIT_SIDE, 4, 3.2, 0.30)  # shadow on the wall: shift x, y, blur, strength
