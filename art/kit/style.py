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
    'brass': ('#6a4530', '#c08a3e', '#ffe59a'),
    'iron': ('#2b2d3d', '#5a6272', '#a9b3b4'),
    'floorboards': ('#57383c', '#ab754c', '#e6b878'),
    'soil': ('#2f2430', '#5b3f38', '#8b6448'),
    'lampshade': ('#b9825a', '#f3cf8c', '#fff6cf'),
    'glaze': ('#4a6076', '#7fa3a8', '#d4e4d4'),
    'paper': ('#a8979b', '#eadbb9', '#fff8e2'),
    'shell': ('#8a5a72', '#e2a398', '#ffe3cc'),
    'radish': ('#7a2c50', '#d2556c', '#f7a8a0'),
    'sky': ('#7fb2d2', '#a9d5e6', '#e4f4ee'),
    'sea': ('#2b6d8c', '#4a9cb0', '#a3d8d4'),
    'hills': ('#4e8290', '#79ab98', '#b9d3a4'),
    'cloud': ('#bcd0dd', '#f2f3ec', '#fffdf2'),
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
