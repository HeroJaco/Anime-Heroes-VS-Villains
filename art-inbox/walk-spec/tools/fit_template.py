"""Fit a ChatGPT template picture onto the game canvas: 1256 x 1256, 8 px blocks, the template's own greys,
feet on the line y = 1200, a set height in blocks. Nothing is drawn: each output block takes the colour that
covers most of its area in the source (black wins at 40% so the outline stays unbroken).
usage: python fit_template.py SRC OUT HEIGHT_BLOCKS [CENTER_X]"""
import sys
from collections import deque
import numpy as np
from PIL import Image

PAL = np.array([(0, 0, 0), (75, 71, 80), (94, 90, 101), (140, 137, 149), (183, 180, 192), (255, 255, 255)])
BG = len(PAL)

def label(src):
    a = np.asarray(Image.open(src).convert('RGBA')).astype(int)
    rgb = a[..., :3].copy(); rgb[a[..., 3] < 128] = 255
    d = ((rgb[:, :, None, :] - PAL[None, None]) ** 2).sum(-1)
    lab = d.argmin(-1)
    # background = white touching the border
    h, w = lab.shape; seen = np.zeros_like(lab, bool); q = deque()
    for y in range(h):
        for x in (0, w - 1): q.append((y, x))
    for x in range(w):
        for y in (0, h - 1): q.append((y, x))
    while q:
        y, x = q.popleft()
        if seen[y, x] or lab[y, x] != 5: continue
        seen[y, x] = True
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            yy, xx = y + dy, x + dx
            if 0 <= yy < h and 0 <= xx < w and not seen[yy, xx]: q.append((yy, xx))
    lab[seen] = BG
    # white holes enclosed by the body below the head (between the legs, between arm and waist) are background too;
    # only the eyes are white on these templates
    ys, xs = np.where(lab != BG); y0, y1 = ys.min(), ys.max(); cut = y0 + 0.4 * (y1 - y0)
    done = np.zeros_like(seen)
    for sy, sx in zip(*np.where(lab == 5)):
        if done[sy, sx]: continue
        comp, q = [], deque([(sy, sx)]); done[sy, sx] = True
        while q:
            y, x = q.popleft(); comp.append((y, x))
            for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                yy, xx = y + dy, x + dx
                if 0 <= yy < h and 0 <= xx < w and not done[yy, xx] and lab[yy, xx] == 5:
                    done[yy, xx] = True; q.append((yy, xx))
        if min(c[0] for c in comp) > cut:
            for c in comp: lab[c] = BG
    return lab

def fit(src, out, hb, cx_out=584, kb=0.4):
    lab = label(src)
    ys, xs = np.where(lab != BG)
    y0, y1, xc = ys.min(), ys.max() + 1, (xs.min() + xs.max() + 1) / 2
    s = (y1 - y0) / hb                      # source px per output block
    res = np.full((157, 157), BG)
    for r in range(157):                    # output block rows, 0 = top
        k = 149 - r                         # blocks above the feet line (row 149 ends at y 1200)
        sy0, sy1 = y1 - s * (k + 1), y1 - s * k
        for c in range(157):
            sx0 = xc + (c * 8 - cx_out) * s / 8; sx1 = sx0 + s
            a0, a1 = int(round(max(sy0, 0))), int(round(min(sy1, lab.shape[0])))
            b0, b1 = int(round(max(sx0, 0))), int(round(min(sx1, lab.shape[1])))
            if a1 <= a0 or b1 <= b0: continue
            cnt = np.bincount(lab[a0:a1, b0:b1].ravel(), minlength=BG + 1)
            tot = cnt.sum(); body = tot - cnt[BG]
            if cnt[BG] > tot / 2: continue
            res[r, c] = 0 if cnt[0] >= kb * body else cnt[:BG].argmax()
    img = np.zeros((1256, 1256, 4), np.uint8)
    for r in range(157):
        for c in range(157):
            if res[r, c] != BG: img[r*8:r*8+8, c*8:c*8+8] = (*PAL[res[r, c]], 255)
    Image.fromarray(img).save(out)
    ys, xs = np.where(img[..., 3] > 0)
    print(f'{out}: x {xs.min()}-{xs.max()}, y {ys.min()}-{ys.max()}, {(ys.max()+1-ys.min())//8} blocks tall, source block {s:.2f} px')

if __name__ == '__main__':
    fit(sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]) if len(sys.argv) > 4 else 584, float(sys.argv[5]) if len(sys.argv) > 5 else 0.4)
