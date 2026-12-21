"""Download an animate_with_skeleton_v3 job (N frames, no input frame), measure against the input picture.

python fetch2.py <job_id> <out_folder> <frames> <input.png>
Writes frame-0.png (= the input) .. frame-N.png, sheet.png (4x, lawn green) and preview.gif (4x, 8 fps), and prints:
box (bob), head drift vs the input (after lining up, +-4 px), share of the frame's pixels whose colour is in the
input's palette (a redraw that keeps the owner's colours scores near 100%), and frame-to-frame jumps incl. the loop seam.
"""
import sys, io, time, urllib.request
from pathlib import Path
import numpy as np
from PIL import Image

job, out, n, inp = sys.argv[1], Path(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
out.mkdir(parents=True, exist_ok=True)
frames = [Image.open(inp).convert('RGBA')]
frames[0].save(out / 'frame-0.png')
for i in range(n):
    url = f'https://api.pixellab.ai/mcp/images/{job}/download?index={i}'
    for _ in range(60):
        try:
            with urllib.request.urlopen(url, timeout=60) as r: data = r.read(); break
        except urllib.error.HTTPError as e:
            if e.code == 423: time.sleep(5); continue
            raise
    im = Image.open(io.BytesIO(data)).convert('RGBA')
    im.save(out / f'frame-{i + 1}.png'); frames.append(im)

def box(im): return im.getchannel('A').point(lambda a: 255 if a > 127 else 0).getbbox()
A = [np.asarray(f).astype(int) for f in frames]
pal = {tuple(c) for c in A[0][A[0][..., 3] > 127][:, :3]}
b0 = box(frames[0]); hh = int((b0[3] - b0[1]) * .32)
head0 = A[0][b0[1]:b0[1] + hh, b0[0]:b0[2]]
def head_drift(a):
    best, at = 1e9, None
    for dy in range(-6, 5):
        for dx in range(-4, 5):
            y0, x0 = b0[1] + dy, b0[0] + dx
            h = a[y0:y0 + hh, x0:x0 + (b0[2] - b0[0])]
            if h.shape != head0.shape: continue
            m = (h[..., 3] > 127) | (head0[..., 3] > 127)
            same = ((np.abs(h[..., :3] - head0[..., :3]).sum(axis=2) < 30) & (h[..., 3] > 127) & (head0[..., 3] > 127))[m].mean()
            if 1 - same < best: best, at = 1 - same, (dx, dy)
    return best, at
def jump(a, b):
    m = (a[..., 3] > 127) | (b[..., 3] > 127)
    return 1 - (((np.abs(a[..., :3] - b[..., :3]).sum(axis=2) < 30) & (a[..., 3] > 127) & (b[..., 3] > 127))[m].mean())
for i, f in enumerate(frames):
    bx = box(f); d, at = head_drift(A[i]); vis = A[i][A[i][..., 3] > 127][:, :3]
    inpal = np.mean([tuple(c) in pal for c in vis]) if len(vis) else 0
    semi = ((A[i][..., 3] > 0) & (A[i][..., 3] < 255)).sum()
    print(f'frame {i}: box {bx} top {bx[1]-b0[1]:+d} bottom {bx[3]-b0[3]:+d} | head pixels changed {d*100:4.0f}% (head at {at}) | '
          f'colours from the input palette {inpal*100:4.0f}% | half-transparent px {semi}'
          + (f' | change to next {jump(A[i], A[i+1])*100:3.0f}%' if 0 < i < n else ''))
print(f'loop seam (frame {n} -> frame 1): {jump(A[n], A[1])*100:.0f}%   mean step: {np.mean([jump(A[i], A[i+1]) for i in range(1, n)])*100:.0f}%')
S = 4; W, H = frames[0].size
sheet = Image.new('RGBA', ((W + 4) * (n + 1) * S, H * S), (120, 160, 90, 255))
for i, f in enumerate(frames): sheet.alpha_composite(f.resize((W * S, H * S), Image.NEAREST), (i * (W + 4) * S, 0))
sheet.convert('RGB').save(out / 'sheet.png')
gif = []
for f in frames[1:]:
    bg = Image.new('RGBA', f.size, (120, 160, 90, 255)); bg.alpha_composite(f)
    gif.append(bg.convert('RGB').resize((W * S, H * S), Image.NEAREST))
gif[0].save(out / 'preview.gif', save_all=True, append_images=gif[1:], duration=115, loop=0)
