"""Builds js/walk-rigs.js: where to split each villain's legs off its picture for the stand-in walk.

The owner's PNGs in assets/villains are only READ, never changed. Nothing is drawn: the game cuts its own sprite
into three pieces along these lines (body with arms, front leg, back leg) and shifts the pieces in whole art
pixels (the recycled walk, CLAUDE.md). The owner's hand-cut 5-layer pieces will replace these stand-ins.

How the split is found: from the feet up, the picture's visible pixels are grouped into joined shapes. The two
shapes that hold the feet are the legs. Going up row by row, the crotch is the last row before those two shapes
join. Anything else below the crotch (a tail, hanging hair that doesn't touch a leg) stays with the body.
Villains face left, so the left leg is the front leg.

Every number is a fraction of the visible box (the same box tools/build_sprites.py crops to), so it fits the
Classic and the Sharp sprites alike.

Run it again whenever a villain PNG is added or replaced, after tools/build_sprites.py:
    python tools/build_walk_rigs.py            (writes js/walk-rigs.js)
    python tools/build_walk_rigs.py <folder>   (also writes preview sheets there, never in assets/)
"""
import os, sys
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.dont_write_bytecode = True   # no __pycache__ folder in tools/
sys.path.insert(0, os.path.join(ROOT, 'tools'))
from build_sprites import CLASS, DRAFT_MARKS, REPLACE, REHAUL   # noqa: E402

BLOCK = 8          # one art pixel of the chunky look, in picture pixels
STEP = 4           # rows are written every STEP picture pixels
# Villains that walk with the stand-in split, checked by eye on the preview sheet (2026-12-18). Left out:
# the flyer and the hover pod (cell-jr, frieza-pod), the digger (saibaman), and pictures the split can't cut
# cleanly: raditz (hair tips hang beside his back boot), frieza-4-distraught (the tail touches both feet),
# ginyu (no separate feet), babidi (robe). Check the preview again whenever a villain's picture changes.
# 2026-12-18: the templated test pictures (build_sprites.py REHAUL) of raditz, ginyu and frieza-4-distraught split
# cleanly, so they walk too. Going back to the old pictures? Take those three out of the list again.
WALK = ['android-19', 'android-19-bare', 'appule', 'burter', 'cui', 'fat-buu', 'frieza-2', 'frieza-3',
        'frieza-4-chill', 'frieza-soldier', 'nappa', 'zarbon', 'zarbon-bare',
        'raditz', 'ginyu', 'frieza-4-distraught']

def runs_of(row):
    d = np.diff(np.concatenate([[0], row.astype(np.int8), [0]]))
    return list(zip(np.where(d == 1)[0].tolist(), np.where(d == -1)[0].tolist()))   # [x0, x1)

class DSU:
    def __init__(self): self.p = {}
    def add(self, a): self.p.setdefault(a, a)
    def find(self, a):
        while self.p[a] != a:
            self.p[a] = self.p[self.p[a]]; a = self.p[a]
        return a
    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a != b: self.p[max(a, b)] = min(a, b)

def rig(path):
    im = Image.open(path).convert('RGBA')
    alpha = np.array(im.getchannel('A'))
    box = im.getchannel('A').point(lambda a: 255 if a > 20 else 0).getbbox()
    bx0, by0, bx1, by1 = box
    bw, bh = bx1 - bx0, by1 - by0
    solid = alpha > 128
    y1 = by1 - 1
    dsu, rows, size = DSU(), {}, {}
    nid = 0
    def add_row(y):
        nonlocal nid
        cur = []
        for x0, x1 in runs_of(solid[y]):
            cur.append((x0, x1, nid)); dsu.add(nid); size[nid] = x1 - x0; nid += 1
        rows[y] = cur
        return cur
    def link(y):   # join row y's runs to the row below that they touch (diagonals count)
        for x0, x1, i in rows[y]:
            for u0, u1, j in rows.get(y + 1, []):
                if x0 <= u1 and u0 <= x1:
                    dsu.union(i, j)
    # feet: the joined shapes in the bottom 3 art pixels
    foot_top = y1 - 3 * BLOCK
    for y in range(y1, foot_top - 1, -1):
        add_row(y); link(y)
    mass = {}
    for y in range(foot_top, y1 + 1):
        for x0, x1, i in rows[y]:
            r = dsu.find(i); m = mass.setdefault(r, [0, 0]); m[0] += x1 - x0; m[1] += (x0 + x1) / 2 * (x1 - x0)
    big = [(r, m[1] / m[0]) for r, m in mass.items() if m[0] > .08 * sum(v[0] for v in mass.values())]
    if len(big) < 2:
        return None, 'one foot shape (robe or merged feet)'
    big.sort(key=lambda t: t[1])
    fa, fb = big[0][0], big[-1][0]      # left (front) and right (back) foot shapes
    crotch = None
    for y in range(foot_top - 1, by0 + int(bh * .3), -1):
        saved = dict(dsu.p)
        add_row(y); link(y)
        if dsu.find(fa) == dsu.find(fb):
            dsu.p = saved; del rows[y]; crotch = y + 1
            break
    if crotch is None:
        return None, 'legs never join'
    # each leg's left and right edge on every row from the crotch down
    ext = []
    for y in range(crotch, y1 + 1):
        f = [(x0, x1) for x0, x1, i in rows[y] if dsu.find(i) == dsu.find(fa)]
        b = [(x0, x1) for x0, x1, i in rows[y] if dsu.find(i) == dsu.find(fb)]
        ext.append((min(r[0] for r in f) if f else None, max(r[1] for r in f) if f else None,
                    min(r[0] for r in b) if b else None, max(r[1] for r in b) if b else None))
    # rows where a leg is missing borrow the nearest row that has it
    for k in range(4):
        last = None
        for i in range(len(ext)):
            if ext[i][k] is None and last is not None: ext[i] = ext[i][:k] + (last,) + ext[i][k + 1:]
            elif ext[i][k] is not None: last = ext[i][k]
        last = None
        for i in range(len(ext) - 1, -1, -1):
            if ext[i][k] is None and last is not None: ext[i] = ext[i][:k] + (last,) + ext[i][k + 1:]
            elif ext[i][k] is not None: last = ext[i][k]
    if any(v is None for e in ext for v in e):
        return None, 'a leg has no rows'
    # a leg that suddenly gets much wider has run into something else (a pants hem, a cape, a tail): both legs
    # are cut at the lowest such row. Checked from 6 art pixels above the bottom, so spread toes don't count.
    cut = 0
    for k in (0, 2):
        w = [e[k + 1] - e[k] for e in ext]
        n = len(w)
        for i in range(n - 1 - 6 * BLOCK, -1, -1):
            seen = sorted(w[i + 1:n - 3 * BLOCK])
            if seen and w[i] > 1.5 * seen[len(seen) // 2] + BLOCK:
                cut = max(cut, i + 1)
                break
    if cut:
        crotch += cut; ext = ext[cut:]
    leg_h = (y1 + 1 - crotch) / bh
    if leg_h < .08 or leg_h > .5:
        return None, 'legs are %.0f%% of the height' % (leg_h * 100)
    fxr = lambda x: round((x - bx0) / bw, 4)
    sample = [ext[i] for i in range(0, len(ext), STEP)]
    data = {
        'c': round((crotch - by0) / bh, 4),               # crotch row
        'b': round(BLOCK / bh, 5),                        # one art pixel, as a share of the visible height
        'r': [[fxr(e[0]), fxr(e[1]), fxr(e[2]), fxr(e[3])] for e in sample],   # front x0,x1, back x0,x1
    }
    return data, (crotch, ext, box)

def preview(name, path, info, out):
    """A sheet for checking by eye: front leg tinted red, back leg blue, the tucked band yellow."""
    im = Image.open(path).convert('RGBA')
    a = np.array(im).astype(np.float32)
    crotch, ext, box = info
    tint = a.copy()
    def mix(y, x0, x1, col, k=.55):
        tint[y, x0:x1, :3] = tint[y, x0:x1, :3] * (1 - k) + np.array(col) * k
    for i, (f0, f1, b0, b1) in enumerate(ext):
        y = crotch + i
        mix(y, f0, f1, (255, 40, 40)); mix(y, b0, b1, (40, 90, 255))
    f0, f1, b0, b1 = ext[0]
    for y in range(max(0, crotch - 3 * BLOCK), crotch):   # the band tucked behind the body: each leg's own columns
        mix(y, f0, f1, (255, 220, 0), .35); mix(y, b0, b1, (255, 220, 0), .35)
    t = Image.fromarray(tint.clip(0, 255).astype(np.uint8)).crop(box)
    t.thumbnail((360, 360), Image.NEAREST)
    bg = Image.new('RGBA', (370, 380), (215, 218, 210, 255)); bg.alpha_composite(t, (5, 5))
    dst = os.path.join(out, name + '.png')
    # a file already there that is a link (or a hard link) could point at the owner's art: never write through it
    if os.path.islink(dst) or (os.path.exists(dst) and os.stat(dst).st_nlink > 1):
        raise SystemExit(f'{dst} is a link to another file: pick an empty preview folder')
    bg.save(dst)

def locked(out):
    """The game folder a preview path falls inside (assets, assets-free or js), or None. Previews never go there."""
    real = os.path.realpath(out)
    for name in ('assets', 'assets-free', 'js'):
        top = os.path.realpath(os.path.join(ROOT, name))
        if os.path.normcase(real) == os.path.normcase(top) or os.path.normcase(real).startswith(os.path.normcase(top) + os.sep):
            return name
    return None

def main():
    out = sys.argv[1] if len(sys.argv) > 1 else None
    if out:
        if locked(out):
            raise SystemExit(f'preview folder {out} is inside {locked(out)}/: pick a folder outside the game files')
        os.makedirs(out, exist_ok=True)
    folder = os.path.join(ROOT, 'assets', 'villains')
    found = {}
    for fn in sorted(os.listdir(folder)):
        if not fn.lower().endswith('.png'): continue
        key = fn[:-4]
        if any(m in key for m in DRAFT_MARKS) or f'villains/{key}' in REHAUL: continue
        # the same picture tools/build_sprites.py builds the sprite from (a newer version listed in REPLACE)
        src = REPLACE.get(f'villains/{key}')
        path = os.path.join(ROOT, 'assets', src + '.png') if src else os.path.join(folder, fn)
        data, info = rig(path)
        if data is None:
            print(f'{key}: no split ({info})', file=sys.stderr); continue
        print(f'{key}: crotch at {data["c"]:.2f} of the height, {len(data["r"])} rows', file=sys.stderr)
        found[key] = data
        if out: preview(key, path, info, out)
    for key, src in REHAUL.items():   # rehauled villains: built from their own file, like build_sprites does
        if not key.startswith('villains/'): continue
        name, path = key.split('/', 1)[1], os.path.join(ROOT, 'assets', src + '.png')
        data, info = rig(path)
        if data is None:
            print(f'{name}: no split ({info})', file=sys.stderr); continue
        found[name] = data
        if out: preview(name, path, info, out)
    keep = [k for k in WALK if k in found] if WALK else []
    lines = []
    for k in keep:
        d = found[k]
        rows = ','.join('[' + ','.join(f'{v:g}' for v in r) + ']' for r in d['r'])
        lines.append(f'  "villains/{k}":{{cls:"{CLASS.get(k, "M")}",c:{d["c"]:g},b:{d["b"]:g},r:[{rows}]}},')
    js = ('/* Leg splits for the stand-in villain walk, built from assets/villains by tools/build_walk_rigs.py. Do not edit by hand.\n'
          '   c = crotch row, b = one art pixel, r = rows from the crotch to the feet: front leg x0,x1, back leg x0,x1.\n'
          '   All are shares of the visible box. */\n'
          'const WALK_RIG={\n' + '\n'.join(lines) + '\n};\n')
    with open(os.path.join(ROOT, 'js', 'walk-rigs.js'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(js)
    print(f'js/walk-rigs.js: {len(keep)} villains', file=sys.stderr)

if __name__ == '__main__':
    main()
