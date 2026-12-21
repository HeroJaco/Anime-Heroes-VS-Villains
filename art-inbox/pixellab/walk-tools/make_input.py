"""Shrink a villain's pupil picture exactly 8x (1 px per art block) onto a 160 x 160 canvas for PixelLab.

python make_input.py <name> <out folder>

Canvas block (x, y) goes to input pixel (x - 2, y), the same placement as the Frieza Soldier's walk (input C).
Checks that the picture is made of whole 8 px blocks, so scaling the input back up 8x gives the picture exactly.
"""
import sys, json
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
name, out = sys.argv[1], Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
src = Image.open(ROOT / f'assets/villains/pupils/{name}.png').convert('RGBA')
a = np.asarray(src); N = a.shape[0] // 8
s = a[4::8, 4::8]                                            # one pixel per block
back = np.asarray(Image.fromarray(s).resize((N * 8, N * 8), Image.NEAREST))
diff = int((back[:a.shape[0], :a.shape[1]] != a).any(-1).sum())
inp = np.zeros((160, 160, 4), np.uint8)
ys, xs = np.nonzero(s[..., 3] > 0)
assert xs.min() >= 2 and xs.max() - 2 < 160 and ys.max() < 160, 'picture runs off the 160 canvas'
inp[ys, xs - 2] = s[ys, xs]
Image.fromarray(inp).save(out / 'input-1px-per-block.png')
box = [int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1]
json.dump({'canvas_box_blocks': box, 'placed_at': [box[0] - 2, box[1]], 'size': [160, 160]}, open(out / 'placement.json', 'w'))
print(f'{name}: {N} blocks square, art box {box}, round trip differs in {diff} pixels, opaque px {int((s[...,3]>127).sum())}')
