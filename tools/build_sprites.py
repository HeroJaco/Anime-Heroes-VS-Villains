"""Builds js/sprites-w1.js from the owner's sprite PNGs in assets/heroes and assets/villains.

The PNGs are only READ, never changed. Each one is cropped to its visible part and shrunk to the game's
sprite size (heroes and grunts 100 px tall, heavies 112 px, like the old 96 x 110 hero portraits), then
embedded as base64 so the game can read their pixels even when index.html is opened straight from disk.

Run it again whenever a sprite PNG is added or replaced:
    python tools/build_sprites.py
"""
import base64, io, os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEIGHT = 100                       # visible height in sprite pixels
TALLER = {'nappa': 112,            # heavies stand a little taller
          'chiaotzu': 82, 'cell-jr': 78,   # small characters stand shorter
          'saibaman': 70,                  # crouched low
          'android-16': 112,               # the big android stands taller than the other heroes
          'babidi': 72}                    # tiny wizard

def build(path, h):
    im = Image.open(path).convert('RGBA')
    box = im.getchannel('A').point(lambda a: 255 if a > 20 else 0).getbbox()
    im = im.crop(box)
    w = max(1, round(im.width * h / im.height))
    im = im.resize((w, h), Image.BOX)      # box filter: averages whole blocks, no ringing on pixel art
    out = io.BytesIO(); im.save(out, 'PNG', optimize=True)
    return base64.b64encode(out.getvalue()).decode('ascii'), im.size

def main():
    lines = []
    for kind in ('heroes', 'villains'):
        folder = os.path.join(ROOT, 'assets', kind)
        if not os.path.isdir(folder): continue
        for name in sorted(os.listdir(folder)):
            if not name.lower().endswith('.png'): continue
            key = name[:-4]
            b64, size = build(os.path.join(folder, name), TALLER.get(key, HEIGHT))
            lines.append(f'  "{kind}/{key}":"{b64}",')
            print(f'{kind}/{key}: {size[0]} x {size[1]}', file=sys.stderr)
    js = ('/* World sprites built from assets/heroes and assets/villains by tools/build_sprites.py. Do not edit by hand. */\n'
          'const SPRITE_PNG={\n' + '\n'.join(lines) + '\n};\n')
    with open(os.path.join(ROOT, 'js', 'sprites-w1.js'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(js)

if __name__ == '__main__':
    main()
