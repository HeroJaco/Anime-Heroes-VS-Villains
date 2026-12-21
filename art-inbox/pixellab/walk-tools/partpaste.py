"""Put a stiff piece of the owner's picture (an armour plate) back on every walk frame, like headpaste.py does the head.

python partpaste.py <input.png> <frames folder> <frames> <out folder> <mask.npy> ANCHOR=y0,y1,x0,x1 [SEARCH=4]

mask.npy: which pixels of the input picture are the piece (True = piece). ANCHOR: a box of the input picture that
moves with the piece (for Nappa's front flap: his belt and belly plate), used to find where it sits in each frame:
best whole-pixel colour match (same rule as headpaste.py). The piece is then put there unchanged, in front of
everything (as it is in the owner's picture). Nothing is drawn: every pixel of the piece is the owner's, only moved.
Frame 0 (the owner's picture) is copied through as it is.
OFFSETS=dx:dy,dx:dy,... (one per frame) places the piece by hand instead (Raditz: PixelLab's small palette makes the
colour match weak, so his flap keeps one sideways place, found from the armour's grey lines, and bobs with his head).
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

inp, src, n, out, maskp = sys.argv[1], Path(sys.argv[2]), int(sys.argv[3]), Path(sys.argv[4]), sys.argv[5]
CFG = dict(ANCHOR=None, SEARCH='4', OFFSETS=None)
for a in sys.argv[6:]:
    k, v = a.split('='); CFG[k] = v
y0, y1, x0, x1 = map(int, CFG['ANCHOR'].split(',')); R = int(CFG['SEARCH'])
out.mkdir(parents=True, exist_ok=True)
O = np.asarray(Image.open(inp).convert('RGBA')).astype(int); H, W = O.shape[:2]
M = np.load(maskp)
# close pin holes inside the piece: a pixel with piece pixels on both sides (left/right or up/down) is piece too
M = M | ((np.roll(M, 1, 1) & np.roll(M, -1, 1)) | (np.roll(M, 1, 0) & np.roll(M, -1, 0))) & (O[..., 3] > 127)
my, mx = np.nonzero(M)
ay, ax = np.mgrid[y0:y1, x0:x1]; keep = O[ay, ax, 3] > 127; ay, ax = ay[keep], ax[keep]

def place(F):
    best = (-1, (0, 0))
    for dy in range(-2 * R, R + 1):
        for dx in range(-R, R + 1):
            sy, sx = ay + dy, ax + dx
            ok = (sy >= 0) & (sy < H) & (sx >= 0) & (sx < W)
            f = F[sy[ok], sx[ok]]; o = O[ay[ok], ax[ok]]
            score = ((f[:, 3] > 127) & (np.abs(f[:, :3] - o[:, :3]).sum(-1) < 30)).mean()
            if score > best[0]: best = (score, (dx, dy))
    return best

for i in range(1, n + 1):
    F = np.asarray(Image.open(src / f'frame-{i}.png').convert('RGBA')).astype(int)
    if CFG['OFFSETS']:
        dx, dy = map(int, CFG['OFFSETS'].split(',')[i - 1].split(':')); score = float('nan')
    else:
        score, (dx, dy) = place(F)
    Rr = F.copy(); ty, tx = my + dy, mx + dx; ok = (ty >= 0) & (ty < H) & (tx >= 0) & (tx < W)
    changed = int((np.abs(F[ty[ok], tx[ok]] - O[my[ok], mx[ok]]).sum(-1) > 0).sum())
    Rr[ty[ok], tx[ok]] = O[my[ok], mx[ok]]
    Image.fromarray(Rr.astype(np.uint8)).save(out / f'frame-{i}.png')
    print(f'frame {i}: piece moved ({dx:+d},{dy:+d}) anchor match {score*100:.0f}%  piece px {len(my)}  frame px replaced {changed}')
Image.fromarray(O.astype(np.uint8)).save(out / 'frame-0.png')
