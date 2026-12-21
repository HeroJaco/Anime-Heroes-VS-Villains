"""Scale chosen 160 px walk frames (1 px per art block) back onto the villain's 1256 canvas for the game.

python game_frames.py <name> <frames folder> <out folder> <stride> [PIC=path]

frame-1..8 -> <name>-walk-1..8.png (8x NEAREST, placed by placement.json); <name>-walk-0.png = the pupil picture
itself; <name>-walk.json = {"stride": stride}. Checks that frame 0 round-trips to the pupil picture exactly.
PIC=path: the standing picture the frames were made from, when it is not the pupil picture (Nappa's new model test,
2026-12-19: art-inbox/pixellab/nappa-model/full-size/nappa-A.png).
"""
import sys, json, shutil
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
name, src, out, stride = sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3]), float(sys.argv[4])
out.mkdir(parents=True, exist_ok=True)
pic = ROOT / f'assets/villains/pupils/{name}.png'
for a in sys.argv[5:]:
    if a.startswith('PIC='): pic = Path(a[4:])
pl = json.load(open(src.parent / 'input' / 'placement.json'))
ox = pl['canvas_box_blocks'][0] - pl['placed_at'][0]; oy = pl['canvas_box_blocks'][1] - pl['placed_at'][1]
std = Image.open(pic).convert('RGBA'); N = std.size[0] // 8
def up(im):
    s = np.asarray(im.convert('RGBA')); a = np.zeros((N, N, 4), np.uint8)
    ys, xs = np.nonzero(s[..., 3] > 0)
    assert ((ys + oy >= 0) & (ys + oy < N) & (xs + ox >= 0) & (xs + ox < N)).all(), 'frame runs off the canvas'
    a[ys + oy, xs + ox] = s[ys, xs]
    return Image.fromarray(a).resize((N * 8, N * 8), Image.NEAREST)
back = np.asarray(up(Image.open(src / 'frame-0.png'))); orig = np.asarray(std)
print('round trip of the standing picture: pixels differing', int((back != orig).any(-1).sum()), 'of', orig.shape[0] * orig.shape[1])
shutil.copyfile(pic, out / f'{name}-walk-0.png')
for i in range(1, 9):
    up(Image.open(src / f'frame-{i}.png')).save(out / f'{name}-walk-{i}.png')
json.dump({'stride': stride}, open(out / f'{name}-walk.json', 'w'))
print('wrote', sorted(p.name for p in out.iterdir()))
