"""Put the owner's own head (from the standing picture) on every PixelLab walk frame.

python headpaste.py <input.png> <frames folder> <frames> <out folder> [NECK=87] [PADTOP=70] [ONE=0] [ZONE=0] [TIGHT=0] [COLS=a,b]

Per frame: find where the frame's head sits (best match of the owner's head, whole pixels only = whole art blocks),
take away PixelLab's redrawn head, put the owner's head there unchanged, and keep the frame's shoulder pads in front
of it, as they are in the owner's picture. Nothing is drawn: every head pixel is the owner's, only moved.
NECK = the lowest head row between the pads; PADTOP = the row above which no gold counts as a pad (keeps head
markings such as Appule's yellow spots from being taken for pads). Frieza Soldier: NECK=87 PADTOP=70.
ONE=1 keeps only the biggest connected piece of the owner's head (Cui: drops the top of his raised fist, which sits
above the cut line). ZONE=n only takes away PixelLab pixels within n px of where the owner's head goes, so arms and
fists elsewhere above the cut line stay (0 = the old rule, everything above the cut). Appule: ONE=0 ZONE=0.
TIGHT=1 counts only saturated gold as pad (green >= .68 x red, blue <= .35 x red): Nappa's tan face shading passes
the loose test (blue .36-.48 x red, green .57-.66 x red), his pads don't (blue .12-.33, green .70-.81).
COLS=a,b keeps the owner's head mask to columns a..b, so it doesn't run along the pad tops (Nappa: his pads sit beside
his head and their top outlines would be pasted, and PixelLab's removed, along their whole length).
CUTFILE=path.json gives the cut line by hand: {"cut": [first non-head row for each column of the input]}; the frame's
cut is the same line moved with the head (Raditz: his pads are brown like his face shading, and his raised fist sits
beside his head, so the colour rule can't find the line).
SPECKS=n takes away loose pieces of n pixels or fewer that touch nothing else once the head is pasted (bits of PixelLab's
hair outline left just outside ZONE); nothing is added.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

inp, src, n, out = sys.argv[1], Path(sys.argv[2]), int(sys.argv[3]), Path(sys.argv[4])
CFG = dict(NECK=87, PADTOP=70, ONE=0, ZONE=0, TIGHT=0, COLS=None, CUTFILE=None, SPECKS=0)
for a in sys.argv[5:]:
    k, v = a.split('='); CFG[k] = v if k in ('COLS', 'CUTFILE') else int(v)
out.mkdir(parents=True, exist_ok=True)
O = np.asarray(Image.open(inp).convert('RGBA')).astype(int)
H, W = O.shape[:2]
NECK = CFG['NECK']  # lowest head row between the pads (chin / neck above the collar), in the input picture
PADTOP = CFG['PADTOP']

def gold(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = (a[..., 3] > 127) & (((r > 150) & (g > 90) & (b < 90) & (r > g)) | ((r > 110) & (g > 60) & (b < 60) & (r > g + 20)))
    if CFG['TIGHT']: m &= (g >= .68 * r) & (b <= .35 * r)
    return m

def cuts(a, neck, top):
    """Per column: the first row that is no longer head = the pad's outline row above the gold, or the neck limit."""
    gd = gold(a); c = np.full(W, neck)
    for x in range(W):
        ys = np.nonzero(gd[top:neck + 14, x])[0]
        if len(ys): c[x] = min(neck, top + ys[0] - 1)
    return c

def pads(a, top):
    """Gold pad pixels (at or below row top) and the dark outline pixels touching them."""
    gd = gold(a); gd[:max(0, top)] = False; dark = (a[..., 3] > 127) & (a[..., :3].sum(-1) < 160)
    near = np.zeros_like(gd)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            near |= np.roll(np.roll(gd, dy, 0), dx, 1)
    return gd | (dark & near)

import json
cO = np.array(json.load(open(CFG['CUTFILE']))['cut']) if CFG['CUTFILE'] else cuts(O, NECK, PADTOP)
rows = np.arange(H)[:, None]
headO = (O[..., 3] > 127) & (rows < cO[None, :])

def largest(m):
    """Keep only the biggest 8-connected piece (drops a raised fist or other bits that only sit above the cut line)."""
    lab = np.zeros(m.shape, int); best, n = (0, 0), 0
    for y0_, x0_ in zip(*np.nonzero(m)):
        if lab[y0_, x0_]: continue
        n += 1; st = [(y0_, x0_)]; lab[y0_, x0_] = n; size = 0
        while st:
            y, x = st.pop(); size += 1
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    yy, xx = y + dy, x + dx
                    if 0 <= yy < H and 0 <= xx < W and m[yy, xx] and not lab[yy, xx]:
                        lab[yy, xx] = n; st.append((yy, xx))
        if size > best[0]: best = (size, n)
    return lab == best[1]
if CFG['COLS']:
    c0, c1 = map(int, CFG['COLS'].split(',')); headO[:, :c0] = False; headO[:, c1 + 1:] = False
if CFG['ONE']: headO = largest(headO)
ys, xs = np.nonzero(headO)
y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1

def place(F):
    """Whole-pixel offset where the owner's head best matches the frame's (same colour within 30, both opaque)."""
    best = (-1, None)
    for dy in range(-8, 5):
        for dx in range(-5, 6):
            sy, sx = ys + dy, xs + dx
            ok = (sy >= 0) & (sy < H) & (sx >= 0) & (sx < W)
            f = F[sy[ok], sx[ok]]; o = O[ys[ok], xs[ok]]
            score = ((f[:, 3] > 127) & (np.abs(f[:, :3] - o[:, :3]).sum(-1) < 30)).mean()
            if score > best[0]: best = (score, (dx, dy))
    return best

report = []
for i in range(1, n + 1):
    F = np.asarray(Image.open(src / f'frame-{i}.png').convert('RGBA')).astype(int)
    score, (dx, dy) = place(F)
    if CFG['CUTFILE']:
        cF = np.full(W, -1); xs_ = np.arange(W) - dx; ok_ = (xs_ >= 0) & (xs_ < W); cF[ok_] = cO[xs_[ok_]] + dy
    else:
        cF = cuts(F, NECK + dy, PADTOP + dy)
    pF = pads(F, PADTOP + dy)
    R = F.copy()
    headF = (F[..., 3] > 127) & (rows < cF[None, :])
    if CFG['ZONE']:                                        # only near where the owner's head goes
        near = np.zeros((H, W), bool); sy, sx = ys + dy, xs + dx; ok = (sy >= 0) & (sy < H) & (sx >= 0) & (sx < W)
        near[sy[ok], sx[ok]] = True
        for _ in range(CFG['ZONE']):
            near = near | np.roll(near, 1, 0) | np.roll(near, -1, 0) | np.roll(near, 1, 1) | np.roll(near, -1, 1)
        headF &= near
    R[headF & ~pF] = 0                                     # PixelLab's head out (its pads stay)
    put = np.zeros((H, W), bool)
    for y, x in zip(ys, xs):
        ty, tx = y + dy, x + dx
        if 0 <= ty < H and 0 <= tx < W and not pF[ty, tx]:
            R[ty, tx] = O[y, x]; put[ty, tx] = True
    # rows left empty between the owner's head and the frame's pads/collar: give back the frame's own pixels there
    holes = headF & ~pF & ~put
    lowest = np.full(W, -1)
    for x in range(W):
        c = np.nonzero(put[:, x])[0]
        if len(c): lowest[x] = c.max()
    refill = holes & (rows > lowest[None, :]) & (lowest[None, :] >= 0)
    R[refill] = F[refill]
    specks = 0
    if CFG['SPECKS']:
        op = R[..., 3] > 127; keep = largest(op)
        rest = op & ~keep
        while rest.any():                                  # each loose piece: drop it if small
            piece = largest(rest); rest &= ~piece
            if piece.sum() <= CFG['SPECKS']: R[piece] = 0; specks += int(piece.sum())
    Image.fromarray(R.astype(np.uint8)).save(out / f'frame-{i}.png')
    report.append(f'frame {i}: head moved ({dx:+d},{dy:+d}) match {score*100:.0f}%  PixelLab head px removed {int((headF & ~pF).sum())}  '
                  f'owner head px put {int(put.sum())} (of {len(ys)}; {len(ys)-int(put.sum())} hidden behind pads)  gap px refilled {int(refill.sum())}  '
                  f'left empty {int((holes & ~refill).sum())}' + (f'  speck px removed {specks}' if CFG['SPECKS'] else ''))
Image.fromarray(O.astype(np.uint8)).save(out / 'frame-0.png')
print('\n'.join(report))
