"""Keep the owner's own upper body pixel for pixel on a PixelLab edit that redrew the legs.

python upperpaste.py <original.png> <edit.png> <out.png> [CUT=111]

Rows 0..CUT come from the original unchanged (head, arms, armour, cape top); rows below CUT come from the edit, each
pixel snapped to the nearest colour already in the original (no new colours). Alpha is made 0/255. Nothing is drawn.
"""
import sys
import numpy as np
from PIL import Image
orig, edit, out = sys.argv[1:4]
CUT = 111
for a in sys.argv[4:]:
    if a.startswith('CUT='): CUT = int(a[4:])
Z = np.asarray(Image.open(orig).convert('RGBA')).astype(int)
E = np.asarray(Image.open(edit).convert('RGBA')).astype(int)
o = E.copy(); o[:CUT + 1] = Z[:CUT + 1]
pal = np.unique(Z[Z[..., 3] > 127][:, :3], axis=0)
low = np.zeros(o.shape[:2], bool); low[CUT + 1:] = True; low &= o[..., 3] > 127
c = o[low][:, :3]; o[low, :3] = pal[np.array([((pal - v) ** 2).sum(1).argmin() for v in c])]
o[..., 3] = np.where(o[..., 3] > 127, 255, 0)
Image.fromarray(o.astype(np.uint8)).save(out)
a = o[..., 3] > 0; ys, xs = np.nonzero(a)
print(out, 'box', xs.min(), ys.min(), xs.max(), ys.max(), 'h', ys.max() - ys.min() + 1, 'lowest row', ys.max())
