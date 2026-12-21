"""Measures how flat each foot is in walk frames (owner, 2026-12-19, on Nappa: "his right foot kinda tip toes ... can we
try and have it be flat footed? like the other models").

python footflat.py <frames folder> <frames> <split.json|x> [Y0=125] [input.png]

For each frame, the opaque pixels below row Y0 are split into the screen-left and screen-right foot at column x (a number,
or split.json = {"<frame>": x, ...}, e.g. halfway between the two ankle keypoints). For each foot: the lowest opaque row
in every column (the bottom outline) and the SOLE = the columns whose bottom is within 1 row of the foot's lowest row.
A flat boot (on the ground or lifted) has a long sole; a toe-down (tiptoe) boot touches with only its toe tip, so its
sole is short and its bottom outline climbs steeply. Printed per foot: sole width / boot width, and the rise of the
bottom outline over the boot (rows). input.png (optional) is measured too, as the flat reference.
"""
import sys, json
from pathlib import Path
import numpy as np
from PIL import Image

src, n, split = Path(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
Y0 = 125; ref = None
for a in sys.argv[4:]:
    if a.startswith('Y0='): Y0 = int(a[3:])
    else: ref = a
SPLIT = json.load(open(split)) if split.endswith('.json') else None

def foot(a, x0, x1):
    m = a[:, x0:x1]
    cols = [c for c in range(m.shape[1]) if m[Y0:, c].any()]
    if not cols: return None
    bot = np.array([Y0 + np.nonzero(m[Y0:, c])[0].max() for c in cols])
    low = bot.max(); sole = int((bot >= low - 1).sum())
    return sole, len(cols), int(low - np.percentile(bot, 25)), int(low)

def measure(p, sx):
    a = np.asarray(Image.open(p).convert('RGBA'))[..., 3] > 127
    return foot(a, 0, sx), foot(a, sx, a.shape[1])

rows = []
if ref:
    l, r = measure(ref, int(SPLIT['0']) if SPLIT and '0' in SPLIT else int(split) if not SPLIT else 76)
    print('standing   left sole %2d/%2d rise %2d   right sole %2d/%2d rise %2d' % (l[0], l[1], l[2], r[0], r[1], r[2]))
for k in range(1, n + 1):
    sx = int(SPLIT[str(k)]) if SPLIT else int(split)
    l, r = measure(src / f'frame-{k}.png', sx)
    rows.append((l, r))
    print('frame %d    left sole %2d/%2d rise %2d   right sole %2d/%2d rise %2d   (lowest rows %d / %d)' %
          (k, l[0], l[1], l[2], r[0], r[1], r[2], l[3], r[3]))
ls = [r[0][0] for r in rows]; rs = [r[1][0] for r in rows]
print('shortest sole: left %d, right %d   mean: left %.1f, right %.1f' % (min(ls), min(rs), np.mean(ls), np.mean(rs)))
