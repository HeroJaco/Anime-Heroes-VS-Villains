"""Builds js/sprites-w1.js from the owner's sprite PNGs in assets/heroes and assets/villains.

The PNGs are only READ, never changed. Each one is cropped to its visible part and shrunk to the game's
sprite size for its size class (SIZES below: M = 100 px, like the old 96 x 110 hero portraits), then
embedded as base64 so the game can read their pixels even when index.html is opened straight from disk.

Rehauled sprites (drawn over a blank template) are listed in REHAUL and scaled by their template instead.
A newer picture for a sprite that is not a rehaul is listed in REPLACE: the sprite keeps its name and is
built from the newer file. Old files that are no longer used are in the archive (see CLAUDE.md), at the same path: move one back,
then going back is a one-line change.

Run it again whenever a sprite PNG is added or replaced:
    python tools/build_sprites.py
"""
import base64, io, json, os, sys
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
    # 2026-12-19, with the villain pupil pictures (sized like the templated test): Frieza's forms get the size of
    # the form itself (the game's boss boost on each phase was lowered to 1.4 to match). Going back to the owner's
    # old pictures? Remove these two lines too, or the old M-drawn pictures come out too big.
    'frieza-3': 'L',       # tall, hunched, with the long skull
    'frieza-2': 'XL',      # his tallest form
}

# Rehauled sprites, drawn over a blank body template (assets/templates). The key is the name the game uses,
# the value is the owner's file it is built from. These get the TEMPLATE scale: the template's body is the
# class height, so every rehauled body of a class comes out the same size and hair, horns or hats add height
# on top instead of shrinking the body (owner's rule, 2026-12-16).
# 2026-12-18: the owner's chunky pixel versions (8 px art pixels, same canvas and scale as the rehauls) replace
# the rehauls (now in the archive). To go back to a rehaul, move it back and put its old file name here: goku-rehual, vegeta-overhaul-2,
# krillin-overhaul-2, bulma-rehual-2, tien-rehual, piccolo-rehaul-2, gohan-ss2-overhaul, chiaotzu-rehaul.
REHAUL = {
    'heroes/goku': 'heroes/goku-pixel',
    'heroes/vegeta': 'heroes/vegeta-pixel',
    'heroes/krillin': 'heroes/krillin-pixel',
    'heroes/Chibi Bulma Ready for Battle': 'heroes/bulma-pixel',
    'heroes/tien': 'heroes/tien-pixel',
    'heroes/piccolo': 'heroes/piccolo-pixel',
    'heroes/gohan-ss2': 'heroes/gohan-ss2-pixel',
    'heroes/chiaotzu': 'heroes/chiaotzu-pixel',
    # 2026-12-19: the templated PixelLab villains (assets/villains/templated/) came out of the game at the owner's
    # word; the owner's own villain pictures are used again while faithful versions are made from them.
    # 2026-12-19, owner's OK ("sure") for a look in the game: the owner's own villain pictures, only scaled onto
    # their size template, with bigger solid pupils (CLAUDE.md pupils exception), pixelized to 8 px blocks
    # (assets/villains/pupils/, from art-inbox/pupils/final/). To go back, delete these lines and the two Frieza
    # lines in CLASS.
    **{f'villains/{n}': f'villains/pupils/{n}' for n in (
        'frieza-soldier', 'appule', 'cui', 'raditz', 'ginyu', 'zarbon', 'zarbon-bare', 'android-19',
        'android-19-bare', 'frieza-4-chill', 'frieza-4-distraught', 'nappa', 'burter', 'fat-buu', 'frieza-3',
        'frieza-2', 'saibaman', 'cell-jr', 'babidi')},
    # 2026-12-19, owner's OK for a look ("sure let me see it first"): Nappa's new model test A, the owner's own upper
    # body pixel for pixel on upright, shoulder-width PixelLab legs, with its own walk (art-inbox/pixellab/nappa-model/,
    # art-inbox/pixellab/nappa-walk-v3/). To go back to his pupil picture and v2 walk, move them back from the archive and delete this line.
    'villains/nappa': 'villains/remodel/nappa',
    # 2026-12-19, owner's OK ("ok looks good now", then "sure lets see" for the game): Zarbon remade on the villain M
    # template, whole body 3/4 like Appule (Appule's approved body repainted in his show outfit by PixelLab, the
    # owner's own head and braid pasted back), with its own walk (art-inbox/pixellab/zarbon-model/,
    # art-inbox/pixellab/zarbon-walk-v3/). To go back to his pupil picture and its walk, move them back from the archive and delete this line.
    'villains/zarbon': 'villains/remodel/zarbon',
}
# A picture that walks with the frames of the picture it was copied from (its own walk/ folder has none).
# (Frieza Soldier used his original picture's walk here until 2026-12-19; his pupil picture now has its own walk.)
WALK_FROM = {
}
# Newer pictures for sprites that are not rehauls (built like any other sprite, from the newer file).
REPLACE = {
    'heroes/android-16': 'heroes/android-16-pixel',   # 2026-12-18 pixel version; was android-16
}
# Drafts and newer versions the owner keeps next to the sprites; never built on their own.
DRAFT_MARKS = ('-rehaul', '-rehual', '-overhaul', '-pixel')
# The template each size was drawn on, first one found wins. claude-made/ holds Claude's resized copies of the
# owner's L and XL templates (feet on M's line, room above the head); Piccolo was drawn on that L copy.
TEMPLATE_FILES = {
    'XS': ['assets/templates/body-xs'],
    'S': ['assets/templates/body-s'],
    'M': ['assets/templates/body-m'],
    'L': ['assets/templates/body-l', 'claude-made/templates/body-l', 'assets/templates/body-x'],
    'XL': ['claude-made/templates/body-xl', 'assets/templates/body-xl'],
}

def visible_box(im):
    return im.getchannel('A').point(lambda a: 255 if a > 20 else 0).getbbox()

def template(cls):
    """(body height, canvas height) of the class's blank template, in the template's own pixels."""
    for n in TEMPLATE_FILES[cls]:
        path = os.path.join(ROOT, n + '.png')
        if os.path.exists(path):
            im = Image.open(path).convert('RGBA'); box = visible_box(im)
            return box[3] - box[1], im.height
    raise SystemExit(f'no blank template for size {cls}')

def build_rehaul(path, cls, hd=1):
    # same canvas as the template = same scale: the template body maps to the class height
    body, canvas = template(cls)
    im = Image.open(path).convert('RGBA')
    k = SIZES[cls] * hd / body * canvas / im.height
    im = im.crop(visible_box(im))
    w, h = max(1, round(im.width * k)), max(1, round(im.height * k))
    im = im.resize((w, h), Image.BOX)
    out = io.BytesIO(); im.save(out, 'PNG', optimize=True)
    return base64.b64encode(out.getvalue()).decode('ascii'), im.size

def build(path, h):
    im = Image.open(path).convert('RGBA')
    box = im.getchannel('A').point(lambda a: 255 if a > 20 else 0).getbbox()
    im = im.crop(box)
    w = max(1, round(im.width * h / im.height))
    im = im.resize((w, h), Image.BOX)      # box filter: averages whole blocks, no ringing on pixel art
    out = io.BytesIO(); im.save(out, 'PNG', optimize=True)
    return base64.b64encode(out.getvalue()).decode('ascii'), im.size

# Frame-by-frame walks (2026-12-18, owner's OK for the PixelLab test): a walk belongs to the picture it was made
# from, in a walk/ folder next to it: assets/villains/walk/<name>/ for assets/villains/<name>.png, and
# assets/villains/templated/walk/<name>/ for the templated picture. It holds <name>-walk-0.png (the standing
# picture PixelLab started from, used only to size and place the others, never played) and <name>-walk-1.png ...
# <name>-walk-N.png, the walk cycle in order. All frames share one canvas with the feet on the same line. They are
# cut with one box (every frame's visible part, kept centred on frame 0) and shrunk with one factor, so frame 0
# comes out the height of the sprite the game uses (h) and the walk never jumps.
def walk_folder(src):
    d, n = os.path.split(src)
    return os.path.join(ROOT, 'assets', d, 'walk', n), n

def build_walk(src, h):
    folder, name = walk_folder(src)
    frames, i = [], 1
    while os.path.isdir(folder) and os.path.exists(os.path.join(folder, f'{name}-walk-{i}.png')):
        frames.append(Image.open(os.path.join(folder, f'{name}-walk-{i}.png')).convert('RGBA')); i += 1
    if not frames: return None
    ref = Image.open(os.path.join(folder, f'{name}-walk-0.png')).convert('RGBA')
    r = visible_box(ref); boxes = [visible_box(f) for f in frames]
    cx = (r[0] + r[2]) / 2                                  # frame 0's middle stays in the middle
    half = max(max(cx - b[0] for b in boxes), max(b[2] - cx for b in boxes))
    x0, x1 = int(cx - half), int(round(cx + half))
    y0, y1 = min([r[1]] + [b[1] for b in boxes]), max([r[3]] + [b[3] for b in boxes])
    k = h / (r[3] - r[1])                                   # frame 0 = the standing sprite's height
    w, hh = max(1, round((x1 - x0) * k)), max(1, round((y1 - y0) * k))
    # <name>-walk.json (optional): {"stride": s} = how far one cycle of the frames carries the villain, as a share of
    # its standing height (the planted foot's travel, measured on the frames), so the game can step without sliding
    meta = os.path.join(folder, f'{name}-walk.json')
    stride = json.load(open(meta)).get('stride') if os.path.exists(meta) else None
    out = []
    for f in frames:
        im = f.crop((x0, y0, x1, y1)).resize((w, hh), Image.BOX)
        b = io.BytesIO(); im.save(b, 'PNG', optimize=True); out.append(base64.b64encode(b.getvalue()).decode('ascii'))
    return out, (w, hh), stride

# Sharp look (2026-12-16): a second copy at 3x the size, so full screen draws from real detail instead of
# stretching the small sprites. The game uses js/sprites-w1-hd.js for the Sharp look and js/sprites-w1.js
# (unchanged) for the Classic look.
HD = 3

def main():
    for hd, file, var in ((1, 'sprites-w1.js', 'SPRITE_PNG'), (HD, 'sprites-w1-hd.js', 'SPRITE_PNG_HD')):
        lines, built = [], {}   # built: key -> (picture it came from, sprite height)
        def add(key, b64, size, src):
            lines.append(f'  "{key}":"{b64}",'); built[key] = (src, size[1])
            print(f'{file} {key}: {size[0]} x {size[1]}', file=sys.stderr)
        # the owner's finished sprites, except drafts and any that a rehaul replaces
        for kind in ('heroes', 'villains'):
            folder = os.path.join(ROOT, 'assets', kind)
            if not os.path.isdir(folder): continue
            for name in sorted(os.listdir(folder)):
                if not name.lower().endswith('.png'): continue
                key = name[:-4]
                if any(m in key for m in DRAFT_MARKS) or f'{kind}/{key}' in REHAUL: continue
                src = REPLACE.get(f'{kind}/{key}')
                path = os.path.join(ROOT, 'assets', src + '.png') if src else os.path.join(folder, name)
                add(f'{kind}/{key}', *build(path, SIZES[CLASS.get(key, 'M')] * hd), src or f'{kind}/{key}')
        # rehauls: built from their own file even when the old one has been deleted
        for key, src in REHAUL.items():
            add(key, *build_rehaul(os.path.join(ROOT, 'assets', src + '.png'), CLASS.get(key.split('/')[1], 'M'), hd), src)
        # frame-by-frame walks of the villain pictures the game uses
        walks, strides = [], []
        for key, (src, h) in sorted(built.items()):
            if not key.startswith('villains/'): continue
            got = build_walk(WALK_FROM.get(src, src), h)
            if not got: continue
            walks.append(f'  "{key}":[' + ','.join(f'"{b}"' for b in got[0]) + '],')
            if got[2]: strides.append(f'  "{key}":{got[2]},')
            print(f'{file} walk {key} (from {src}): {len(got[0])} frames, {got[1][0]} x {got[1][1]}', file=sys.stderr)
        note = '' if hd == 1 else f' {hd}x size, for the Sharp look.'
        js = (f'/* World sprites built from assets/heroes and assets/villains by tools/build_sprites.py.{note} Do not edit by hand. */\n'
              f'const {var}={{\n' + '\n'.join(lines) + '\n};\n'
              f'/* Frame-by-frame walks from assets/villains/walk, in playing order. */\n'
              f'const {var.replace("PNG", "WALK")}={{\n' + '\n'.join(walks) + '\n};\n'
              f'/* How far one cycle of a frame walk carries the villain, as a share of its standing height. */\n'
              f'const {var.replace("PNG", "STRIDE")}={{\n' + '\n'.join(strides) + '\n};\n')
        with open(os.path.join(ROOT, 'js', file), 'w', encoding='utf-8', newline='\n') as f:
            f.write(js)

if __name__ == '__main__':
    main()
