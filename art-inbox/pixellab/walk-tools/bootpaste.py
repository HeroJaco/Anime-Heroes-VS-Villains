"""Put the standing picture's own flat boot back on walk frames where PixelLab drew that foot toe-down.

python bootpaste.py <input.png> <frames folder> <frames> <out folder> SIDE=R|L PLACE=k:dx:dy,... [SPLIT=76] [TOP=128]
                    [SPLITS=k:x,...]

Owner, 2026-12-19, on Nappa: "his right foot kinda tip toes. can we try and have it be flat footed? like the other
models walking animations, they all walk normally with flat feet." PixelLab hangs the far foot toe-down whenever it
lifts in a walk, whatever the skeleton says (tried: no heel lift, lift only in front, 3 px lift; still toe-down), so
the boot is put back from the standing picture instead, like headpaste.py does the head.

The boot = every visible pixel of the standing picture from row TOP down (its white rim, shaft and foot), on one side
of column SPLIT: SIDE=R the screen-right foot (x >= SPLIT), SIDE=L the screen-left one. For each frame k in PLACE:
PixelLab's pixels on that side from the pasted boot's top row down are taken away (that is its toe-down boot), and the
standing boot is put there unchanged, moved (dx, dy) in whole pixels (= whole art blocks): dy < 0 lifts it, flat.
SPLITS=k:x gives the side line per frame (default SPLIT). Other frames are copied as they are. Nothing is drawn.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

inp, src, n, out = sys.argv[1], Path(sys.argv[2]), int(sys.argv[3]), Path(sys.argv[4])
CFG = dict(SIDE='R', PLACE='', SPLIT='76', TOP='128', SPLITS='')
for a in sys.argv[5:]:
    k, v = a.split('=', 1); CFG[k] = v
SPLIT, TOP = int(CFG['SPLIT']), int(CFG['TOP'])
PLACE = {int(p.split(':')[0]): (int(p.split(':')[1]), int(p.split(':')[2])) for p in CFG['PLACE'].split(',') if p}
SPLITS = {int(p.split(':')[0]): int(p.split(':')[1]) for p in CFG['SPLITS'].split(',') if p}
out.mkdir(parents=True, exist_ok=True)
O = np.asarray(Image.open(inp).convert('RGBA')); H, W = O.shape[:2]
side = (np.arange(W) >= SPLIT) if CFG['SIDE'] == 'R' else (np.arange(W) < SPLIT)
M = (O[..., 3] > 127) & side[None, :]; M[:TOP] = False
by, bx = np.nonzero(M)
print('boot from the standing picture: %d px, rows %d-%d, columns %d-%d' % (len(by), by.min(), by.max(), bx.min(), bx.max()))
for k in range(0, n + 1):
    p = src / f'frame-{k}.png'
    if not p.exists(): continue
    F = np.asarray(Image.open(p).convert('RGBA')).copy()
    if k in PLACE:
        dx, dy = PLACE[k]; sx = SPLITS.get(k, SPLIT)
        cols = (np.arange(W) >= sx) if CFG['SIDE'] == 'R' else (np.arange(W) < sx)
        top = TOP + dy
        gone = (F[top:, :, 3] > 127) & cols[None, :]
        F[top:][gone] = 0
        yy, xx = by + dy, bx + dx
        ok = (yy >= 0) & (yy < H) & (xx >= 0) & (xx < W)
        F[yy[ok], xx[ok]] = O[by[ok], bx[ok]]
        print('frame %d: boot moved (%+d,%+d)  PixelLab px taken away %d  boot px put %d' % (k, dx, dy, int(gone.sum()), int(ok.sum())))
    Image.fromarray(F).save(out / f'frame-{k}.png')
