"""Checks a generated character picture before anyone looks at it. Reads pictures only, never changes them.

Used by ChatGPT (which makes the art) and by Claude (which reviews it), so both measure the same way.

    python tools/art_check.py NEW --og ORIGINAL --like LIKE --mode og|twin

NEW       the picture to check (in art-inbox/)
ORIGINAL  the character's original model in assets/ (canvas size and pixel style come from it)
LIKE      the picture NEW must match in pose, facing and size:
          --mode og   (a more-pixelated remake of an original model): LIKE = the original itself
          --mode twin (a copyright-free twin):                        LIKE = the current twin
          For a brand-new twin with no current version, use the original as LIKE (the pose check is then
          looser, 0.55, because the new design has a different outline).

Checks, each printed PASS or FAIL:
  canvas    same width x height as the original
  clean     transparent corners and no faint pixels (alpha 1-19)
  edges     the figure does not touch the canvas edge
  size      lowest pixel within 15 px of LIKE's; height within 6% of LIKE's
  pose      silhouette overlaps LIKE's (bottom-centre aligned) by 0.72 or more, and clearly better than
            LIKE mirrored, so the stance and facing are the same
  pixels    blur = blurry in-between edges per hard edge; step = typical flat run in px (about one art pixel)
            og mode:   blur 0.90 or lower, step within 3 px of the original's
            twin mode: blur no more than 0.15 above the original's, step within 3 px of the original's
  outline   black outline all the way round (gaps = % of the silhouette edge that is not near-black, 1% or less)
            and thickness about 1% of the character's height (9 to 12.5 per thousand), like the owner's models
Hands cannot be counted by code: a zoom sheet is saved to art-inbox/checks/ to count 4 fingers + 1 thumb per hand.
"""
import argparse, os, sys
from PIL import Image, ImageChops, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def load(path):
    return Image.open(path).convert('RGBA')


def bbox(im, cut=20):
    return im.getchannel('A').point(lambda a: 255 if a > cut else 0).getbbox()


def pixel_scores(im):
    """(blur, busy, step) as in the owner's style notes: lower blur = crisper; step ~ size of one art pixel."""
    W, H = im.size; px = im.load()
    hard = soft = solid = 0; runs = []
    for y in range(0, H, 2):
        run = 0
        for x in range(W - 1):
            a = px[x, y]; b = px[x + 1, y]
            if a[3] < 200 or b[3] < 200:
                if run: runs.append(run); run = 0
                continue
            solid += 1
            d = abs(a[0] - b[0]) + abs(a[1] - b[1]) + abs(a[2] - b[2])
            if d > 90: hard += 1
            elif d > 25: soft += 1
            if d > 25:
                if run: runs.append(run + 1)
                run = 0
            else:
                run += 1
    runs.sort()
    return round(soft / max(hard, 1), 2), round(100 * hard / max(solid, 1), 1), (runs[len(runs) // 2] if runs else 0)


def outline_scores(im):
    """(gaps %, thickness px): gaps = silhouette edge pixels that are not near-black; thickness = most common
    dark run going inward from the edge."""
    W, H = im.size; px = im.load()
    dark = lambda p: p[3] > 200 and p[0] + p[1] + p[2] < 150
    edge = miss = 0; runs = {}
    for y in range(1, H - 1):
        for x in range(1, W - 1):
            p = px[x, y]
            if p[3] <= 200: continue
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                if px[x - dx, y - dy][3] < 20:
                    edge += 1
                    if not dark(p): miss += 1
                    elif (x + y) % 3 == 0:
                        n, cx, cy = 0, x, y
                        while 0 <= cx < W and 0 <= cy < H and dark(px[cx, cy]): cx += dx; cy += dy; n += 1
                        if n <= 40: runs[n] = runs.get(n, 0) + 1
                    break
    return round(100 * miss / max(edge, 1), 1), (max(runs, key=runs.get) if runs else 0)


def silhouette(im):
    a = im.getchannel('A').point(lambda v: 255 if v > 100 else 0)
    return a.crop(a.getbbox())


def overlap(a, b):
    W = max(a.width, b.width) + 4; H = max(a.height, b.height) + 4
    A = Image.new('L', (W, H)); B = Image.new('L', (W, H))
    A.paste(a, ((W - a.width) // 2, H - a.height)); B.paste(b, ((W - b.width) // 2, H - b.height))
    return ImageChops.multiply(A, B).histogram()[255] / max(ImageChops.lighter(A, B).histogram()[255], 1)


def zoom_sheet(im, out):
    """The figure cut into an upper and a lower half, each enlarged 2x (nearest), on grey: for counting fingers."""
    b = bbox(im); fig = im.crop(b); h = fig.height
    parts = [fig.crop((0, int(h * .2), fig.width, int(h * .55))), fig.crop((0, int(h * .45), fig.width, int(h * .8)))]
    parts = [p.resize((p.width * 2, p.height * 2), Image.NEAREST) for p in parts]
    sheet = Image.new('RGBA', (max(p.width for p in parts), sum(p.height for p in parts) + 20), (90, 90, 100, 255))
    y = 0
    for p in parts: sheet.alpha_composite(p, (0, y)); y += p.height + 20
    sheet.convert('RGB').save(out)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('new'); ap.add_argument('--og', required=True); ap.add_argument('--like', required=True)
    ap.add_argument('--mode', choices=('og', 'twin'), required=True)
    a = ap.parse_args()
    new, og, like = load(a.new), load(a.og), load(a.like)
    results = []
    def check(name, ok, detail): results.append(ok); print(f"{'PASS' if ok else 'FAIL'}  {name:8} {detail}")

    check('canvas', new.size == og.size, f'{new.size[0]} x {new.size[1]} (original {og.size[0]} x {og.size[1]})')
    A = new.getchannel('A'); W, H = new.size
    corners = [A.getpixel(c) for c in ((0, 0), (W - 1, 0), (0, H - 1), (W - 1, H - 1))]
    faint = sum(A.histogram()[1:20])
    check('clean', max(corners) == 0 and faint == 0, f'corner alpha {corners}, faint pixels {faint}')
    b = bbox(new); bl = bbox(like)
    check('edges', b[0] > 0 and b[1] > 0 and b[2] < W and b[3] < H, f'figure box {b} on a {W} x {H} canvas')
    h, hl = b[3] - b[1], bl[3] - bl[1]
    check('size', abs((b[3] - 1) - (bl[3] - 1)) <= 15 and abs(h - hl) <= 0.06 * hl,
          f'lowest pixel {b[3] - 1} (like {bl[3] - 1}), height {h} (like {hl}, {100 * h / hl:.0f}%)')
    s_new, s_like = silhouette(new), silhouette(like)
    same, flip = overlap(s_new, s_like), overlap(s_new, ImageOps.mirror(s_like))
    need = 0.55 if a.mode == 'twin' and os.path.abspath(a.like) == os.path.abspath(a.og) else 0.72
    check('pose', same >= need and same - flip >= 0.06, f'overlap {same:.2f} (need {need}), with mirrored {flip:.2f}')
    blur, busy, step = pixel_scores(new); oblur, obusy, ostep = pixel_scores(og)
    limit = 0.90 if a.mode == 'og' else oblur + 0.15
    check('pixels', blur <= limit and abs(step - ostep) <= 3,
          f'blur {blur} (limit {limit:.2f}), step {step} (original {ostep}, allowed {ostep - 3}-{ostep + 3}), busy {busy}')
    gaps, thick = outline_scores(new); per = 1000 * thick / max(h, 1)
    check('outline', gaps <= 1.0 and 9 <= per <= 12.5,
          f'gaps {gaps}%, thickness {thick} px = {per:.1f} per thousand of height (want 9-12.5)')
    os.makedirs(os.path.join(ROOT, 'art-inbox', 'checks'), exist_ok=True)
    out = os.path.join(ROOT, 'art-inbox', 'checks', os.path.splitext(os.path.basename(a.new))[0] + '-hands.png')
    zoom_sheet(new, out)
    print(f'HANDS    open {out} and count 4 fingers + 1 thumb on every hand')
    print('ALL AUTO CHECKS PASS' if all(results) else f'{results.count(False)} CHECK(S) FAILED')


if __name__ == '__main__':
    main()
