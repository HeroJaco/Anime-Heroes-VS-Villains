"""Preview a walk at game pace: the frames walk left across a lawn strip, moving STRIDE art px per cycle,
so a planted foot stays put on the ground. One art block = S screen px.

python lawn_gif.py <frames folder> <out.gif> [N=12] [STRIDE=45] [PACE=0.34] [CYCLES=2] [S=3]
PACE = walk cycles per second (Nappa's in-game speed is 0.34 for a 0.37 stride, walk-spec-L.md)."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw
src, out = Path(sys.argv[1]), sys.argv[2]
CFG = dict(N=12, STRIDE=45, PACE=.34, CYCLES=2, S=3)
for a in sys.argv[3:]:
    k, v = a.split('='); CFG[k] = float(v)
N, S, C = int(CFG['N']), int(CFG['S']), int(CFG['CYCLES']); step = CFG['STRIDE'] / N
fr = [Image.open(src / f'frame-{i + 1}.png').convert('RGBA') for i in range(N)]
box = fr[0].getbbox()
for f in fr: b = f.getbbox(); box = (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
top = box[1] - 6; ground = 150
travel = CFG['STRIDE'] * C
W = int((box[2] - box[0]) + travel + 16); H = ground - top + 10
x0 = travel + 8 - box[0]
gif = []
for k in range(N * C):
    bg = Image.new('RGB', (W * S, H * S), (120, 160, 90)); d = ImageDraw.Draw(bg)
    for gx in range(0, W, 12):                                     # grass marks fixed to the ground
        d.line([(gx * S, (ground - top) * S + 2 * S), (gx * S + 3 * S, (ground - top) * S + 2 * S)], fill=(98, 138, 72), width=S)
    d.line([(0, (ground - top) * S), (W * S, (ground - top) * S)], fill=(98, 138, 72), width=1)
    f = fr[k % N].resize((160 * S, 160 * S), Image.NEAREST)
    x = round(x0 - step * k)                                       # whole art blocks only
    bg.paste(f, (x * S, -top * S), f)
    gif.append(bg)
gif[0].save(out, save_all=True, append_images=gif[1:], duration=round(1000 / (CFG['PACE'] * N)), loop=0)
print(f'{len(gif)} frames, {round(1000 / (CFG["PACE"] * N))} ms each, {W * S}x{H * S}')
