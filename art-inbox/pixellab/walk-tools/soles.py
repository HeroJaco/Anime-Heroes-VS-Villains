"""Print the runs of foot pixels on the lowest rows of each walk frame, to follow each sole frame by frame.

python soles.py <frames folder> <frames> <first row> <last row>
A planted foot should move back (+x) by the same step every frame (stride / frames): then it stays put on the
ground in the game. A run that stays where it was, or moves the wrong way, is a foot sliding.
"""
import sys
import numpy as np
from PIL import Image
src, n, r0, r1 = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
for i in range(n + 1):
    a = np.asarray(Image.open(f'{src}/frame-{i}.png').convert('RGBA'))[..., 3] > 127
    out = []
    for y in range(r0, r1 + 1):
        xs = np.nonzero(a[y])[0]; runs = []
        if len(xs):
            s = p = xs[0]
            for v in xs[1:]:
                if v != p + 1: runs.append(f'{s}-{p}'); s = v
                p = v
            runs.append(f'{s}-{p}')
        out.append(f'{y}:' + (','.join(runs) or '-'))
    print(f'{i:2d}  ' + '  '.join(out))
