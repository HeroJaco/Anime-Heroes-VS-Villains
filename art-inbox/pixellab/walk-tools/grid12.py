"""Compact review sheet of an N-frame walk: frames cropped to the body, on lawn green, S x bigger, R rows.
python grid12.py <frames folder> <out.png> [N=12] [S=3] [ROWS=2] [BOX=30,20,115,155]"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw
src, out = Path(sys.argv[1]), sys.argv[2]
CFG = dict(N=12, S=3, ROWS=2, BOX='30,20,115,155')
for a in sys.argv[3:]:
    k, v = a.split('='); CFG[k] = v
N, S, R = int(CFG['N']), int(CFG['S']), int(CFG['ROWS']); box = tuple(int(v) for v in CFG['BOX'].split(','))
w, h = (box[2] - box[0]) * S, (box[3] - box[1]) * S; per = -(-N // R)
sheet = Image.new('RGB', (per * (w + 6), R * (h + 18)), (255, 255, 255)); d = ImageDraw.Draw(sheet)
for i in range(N):
    f = Image.open(src / f'frame-{i + 1}.png').convert('RGBA').crop(box)
    bg = Image.new('RGBA', f.size, (120, 160, 90, 255)); bg.alpha_composite(f)
    t = bg.convert('RGB').resize((w, h), Image.NEAREST)
    x, y = (i % per) * (w + 6), (i // per) * (h + 18)
    sheet.paste(t, (x, y + 16)); d.text((x + 4, y + 2), str(i + 1), fill=(0, 0, 0))
    gy = y + 16 + (150 - box[1]) * S; d.line([(x, gy), (x + w, gy)], fill=(200, 60, 60))
sheet.save(out)
