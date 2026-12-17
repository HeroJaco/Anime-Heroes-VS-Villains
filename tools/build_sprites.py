"""Builds js/sprites-w1.js from the owner's sprite PNGs in assets/heroes and assets/villains.

The PNGs are only READ, never changed. Each one is cropped to its visible part and shrunk to the game's
sprite size for its size class (SIZES below: M = 100 px, like the old 96 x 110 hero portraits), then
embedded as base64 so the game can read their pixels even when index.html is opened straight from disk.

Run it again whenever a sprite PNG is added or replaced:
    python tools/build_sprites.py
"""
import base64, io, os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# Size classes (2026-12-16): every character is one of five sizes, drawn over the owner's blank body
# templates (ART-SPECS.md "Size classes"). Visible height in sprite pixels:
SIZES = {'XS': 72, 'S': 82, 'M': 100, 'L': 112, 'XL': 128}
# Each picture's class (file name without .png). Anything not listed is M. Decided 2026-12-16 from the
# characters' heights (guidebooks where they exist, on-screen comparison where they don't), in wide bands so
# small gaps don't count: Goku 175 cm and Vegeta 164 cm are both M. XS up to 130 cm, S 131-150, M 151-195,
# L 196-230, XL above. Bosses stay M here: the game scales their forms up itself (size: on each phase).
CLASS = {
    'babidi': 'XS',        # ~130 cm
    'saibaman': 'XS',      # child-sized (no official height)
    'cell-jr': 'XS',       # child-sized (no official height)
    'chiaotzu': 'S',       # 138 cm
    'gohan-ss2': 'S',      # 11 years old at the Cell Games
    'nappa': 'L',          # ~195-218 cm
    'android-16': 'L',     # ~209-239 cm
    'piccolo': 'L',        # 226 cm
    'fat-buu': 'L',        # ~200-213 cm, and wide
    'burter': 'L',         # the tallest of the Ginyu Force (sources say 224-282 cm)
}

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
            b64, size = build(os.path.join(folder, name), SIZES[CLASS.get(key, 'M')])
            lines.append(f'  "{kind}/{key}":"{b64}",')
            print(f'{kind}/{key}: {size[0]} x {size[1]}', file=sys.stderr)
    js = ('/* World sprites built from assets/heroes and assets/villains by tools/build_sprites.py. Do not edit by hand. */\n'
          'const SPRITE_PNG={\n' + '\n'.join(lines) + '\n};\n')
    with open(os.path.join(ROOT, 'js', 'sprites-w1.js'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(js)

if __name__ == '__main__':
    main()
