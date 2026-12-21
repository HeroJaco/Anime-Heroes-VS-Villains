"""Snap a ChatGPT picture drawn over the large template walk's grid onto the game canvas: 1256 x 1256, 8 px blocks.

python chatgpt_snap.py <src> <out full-size png> [<out 1px png>] [CELL=9] [X0=-20] [Y0=-103] [CUT=0.4]

The grid is the one the template frames were exported on (claude-made/send-to-chatgpt/nappa-walk/template-walk-NN.png):
game block (bx, by) <- source pixels x in [CELL*bx + X0, +CELL), y in [CELL*by + Y0, +CELL). With the defaults the
template's standing frame round-trips exactly, feet on game row y = 1200 (source row 1246).
Nothing is drawn: each block takes the colour that covers most of its cell in the source (colours grouped in steps of
32; the block gets the median of the biggest group); a true-black outline wins at 40% so the outline stays unbroken.
Background: white connected to the picture's border, plus white pockets enclosed by the body below the head (CUT = share
of the body height from the top where that starts) whose edge is almost all true black outline (the gap between an arm
and the body). White trims, eyes and teeth touch other colours or sit in the head, so they stay.
A block is empty when half its cell or more is background. The 1px output is the 160 x 160 picture at 1 px per block,
block (x, y) -> pixel (x - 2, y), as the walk tools use (input/placement.json of xl-v4).
"""
import sys
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image

src, out_full = sys.argv[1], Path(sys.argv[2])
rest = sys.argv[3:]
out_1px = Path(rest.pop(0)) if rest and '=' not in rest[0] else None
CFG = dict(CELL=9, X0=-20, Y0=-103, CUT=0.4)
for a in rest:
    k, v = a.split('='); CFG[k] = float(v)
C, X0, Y0 = int(CFG['CELL']), int(CFG['X0']), int(CFG['Y0'])
N = 157

im = Image.open(src)
a = np.asarray(im.convert('RGBA')).astype(int)
rgb = a[..., :3].copy(); rgb[a[..., 3] < 128] = 255
H, W = rgb.shape[:2]
mx, mn = rgb.max(-1), rgb.min(-1)
white = (mn >= 225) & (mx - mn <= 25)
black = mx < 60

def components(mask):
    lab = np.zeros(mask.shape, int); n = 0
    for sy, sx in zip(*np.nonzero(mask)):
        if lab[sy, sx]: continue
        n += 1; lab[sy, sx] = n; q = deque([(sy, sx)])
        while q:
            y, x = q.popleft()
            for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                yy, xx = y + dy, x + dx
                if 0 <= yy < H and 0 <= xx < W and mask[yy, xx] and not lab[yy, xx]:
                    lab[yy, xx] = n; q.append((yy, xx))
    return lab, n

lab, n = components(white)
border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
bg = np.isin(lab, list(border))
body = ~bg
ys = np.nonzero(body.any(1))[0]; top, bot = ys.min(), ys.max()
cut = top + CFG['CUT'] * (bot - top)
pockets = 0
for k in range(1, n + 1):
    if k in border: continue
    m = lab == k
    yy, xx = np.nonzero(m)
    if yy.min() < cut or len(yy) < 40: continue
    ring = np.zeros_like(m)
    ring[1:] |= m[:-1]; ring[:-1] |= m[1:]; ring[:, 1:] |= m[:, :-1]; ring[:, :-1] |= m[:, 1:]
    ring &= ~m
    if black[ring].mean() >= 0.85:
        bg |= m; pockets += 1

out = np.zeros((N, N, 4), np.uint8)
for by in range(N):
    y0 = C * by + Y0
    if y0 + C <= 0 or y0 >= H: continue
    for bx in range(N):
        x0 = C * bx + X0
        if x0 + C <= 0 or x0 >= W: continue
        ys_, xs_ = slice(max(y0, 0), min(y0 + C, H)), slice(max(x0, 0), min(x0 + C, W))
        cb = bg[ys_, xs_]
        if cb.mean() >= 0.5: continue
        px = rgb[ys_, xs_][~cb]; bk = black[ys_, xs_][~cb]
        if bk.mean() >= 0.4:
            col = np.median(px[bk], 0)
        else:
            key = (px // 32) @ np.array([64, 8, 1])
            vals, cnt = np.unique(key, return_counts=True)
            col = np.median(px[key == vals[cnt.argmax()]], 0)
        out[by, bx, :3] = np.round(col).astype(np.uint8); out[by, bx, 3] = 255

out_full.parent.mkdir(parents=True, exist_ok=True)
Image.fromarray(np.repeat(np.repeat(out, 8, 0), 8, 1), 'RGBA').save(out_full)
if out_1px:
    one = np.zeros((160, 160, 4), np.uint8)
    one[:, 0:N - 2] = np.pad(out[:, 2:], ((0, 3), (0, 0), (0, 0)))[:160]
    out_1px.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(one, 'RGBA').save(out_1px)
yb, xb = np.nonzero(out[..., 3])
print(f'{Path(src).name}: blocks x {xb.min()}-{xb.max()} y {yb.min()}-{yb.max()} ({yb.max() - yb.min() + 1} tall), '
      f'enclosed background pockets {pockets}, colours {len(np.unique(out[out[..., 3] > 0][:, :3], axis=0))}')
