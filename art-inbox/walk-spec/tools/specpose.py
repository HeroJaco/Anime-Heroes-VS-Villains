"""Walk-cycle skeletons (COCO-18, for PixelLab animate_with_skeleton_v3) from the walk spec, any number of frames.

python specpose.py <estimate.json> <out.json> <preview.png> <preview.gif> [KEY=value ...]

The standing skeleton comes from estimate_skeleton on the template (1 px per art block, facing left / south-west).
Every frame keeps the template's bone lengths (two-bone IK for legs, rotations for arms), so limbs never stretch.
Phase t = 0 .. 1 over the cycle, frame i at t = i / N. The NEAR leg (the character's LEFT, screen right) lands at
t = 0, the FAR leg (RIGHT, screen left, the leading edge) at t = 0.5. Forward = smaller x (toward the heroes).
Numbers are in px at 1 px per art block; defaults are walk-spec-L.md draft 2 scaled to a 121-block body.

  N=12        frames per cycle
  STRIDE=45   ground covered per cycle (0.37 x height); a planted foot slides back STRIDE / N every frame
  LIFT=5      swing foot clearance at its highest, reached a little in front of the body (keeps the boot level)
  HEEL=1.5    heel rise of the back foot just before it leaves the ground
  DROP=0      the body's drop per step phase s (0 = contact, .25 = down, .5 = passing, .75 = up) is
              2.75 + .5 cos 2 pi s + 2.5 sin 2 pi s: about 3, 5, 2, 0 px; BOB scales it
  BOB=1
  LEAN=2      upper body (neck, head, shoulders, arms) forward by LEAN px, the same in every frame
  NEARX=6     near foot's track: hip centre + NEARX (the template stands with it at +13; nearer the middle so the
              legs pass each other in both halves of the cycle)
  FARX=-4     far foot's track: hip centre + FARX (its standing place)
  HIPTURN=1   each hip moves 1 px with its leg (pelvis turn)
  NEAR_ARM=-1,13   near arm swing about the shoulder, degrees: centre, amplitude (wrist ~8 px back .. ~7 forward)
  FAR_ARM=4.5,9.75 far arm: centre, amplitude (wrist ~3 px back .. ~8 forward: its fist always shows)
  BEND=14     extra elbow bend (degrees) at the arm's forward peak
  LAG=1       arms peak LAG frames after the legs (drag)
  COUNTER=1   shoulders come forward with their arm by up to COUNTER px
"""
import sys, json, math
from PIL import Image, ImageDraw

est = json.load(open(sys.argv[1]))
W, H = est['width'], est['height']
P = {k['label']: (k['x'] * W, k['y'] * H) for k in est['keypoints']}
Z = {k['label']: k.get('z_index', 0) for k in est['keypoints']}
CFG = dict(N=12, STRIDE=45, LIFT=5, HEEL=1.5, BOB=1, LEAN=2, NEARX=6, FARX=-4, HIPTURN=1, NEAR_ARM='-1,13',
           FAR_ARM='4.5,9.75', BEND=14, LAG=1, COUNTER=1)
for a in sys.argv[5:]:
    k, v = a.split('='); CFG[k] = v if ',' in v else float(v)
N = int(CFG['N']); D = CFG['STRIDE']
NA = [float(v) for v in str(CFG['NEAR_ARM']).split(',')]; FA = [float(v) for v in str(CFG['FAR_ARM']).split(',')]

def dist(a, b): return math.hypot(a[0] - b[0], a[1] - b[1])
LEGS = {s: (dist(P[f'{s} HIP'], P[f'{s} KNEE']), dist(P[f'{s} KNEE'], P[f'{s} LEG'])) for s in ('RIGHT', 'LEFT')}
hx = (P['RIGHT HIP'][0] + P['LEFT HIP'][0]) / 2
BASE = {'LEFT': hx + CFG['NEARX'], 'RIGHT': hx + CFG['FARX']}
GROUND = {s: P[f'{s} LEG'][1] for s in ('RIGHT', 'LEFT')}   # each ankle's standing height (far foot sits higher)

def knee(hip, ank, l1, l2):
    """two-bone IK, knee bent forward (smaller x); an ankle out of reach is pulled in along the leg"""
    dx, dy = ank[0] - hip[0], ank[1] - hip[1]; L = math.hypot(dx, dy) or 1; ux, uy = dx / L, dy / L
    d = min(L, l1 + l2 - 0.01); ank = (hip[0] + ux * d, hip[1] + uy * d)
    a = (l1 ** 2 - l2 ** 2 + d ** 2) / (2 * d); h = math.sqrt(max(l1 ** 2 - a ** 2, 0))
    mx, my = hip[0] + ux * a, hip[1] + uy * a
    k1, k2 = (mx - uy * h, my + ux * h), (mx + uy * h, my - ux * h)
    return min(k1, k2), ank

def foot(p):
    """ankle offset (x from its track, lift) at leg phase p (0 = this foot lands in front)"""
    p %= 1
    if p < .5:                                            # planted: slides back at a constant rate
        heel = CFG['HEEL'] * max(0, (p - .35) / .15)
        return -D / 4 + D * p, heel
    q = (p - .5) / .5; e = q * q * (3 - 2 * q)            # swing: eased forward, lifted in an arc peaking ahead
    return D / 4 - D / 2 * e, CFG['LIFT'] * math.sin(math.pi * q ** 1.25) + CFG['HEEL'] * (1 - q) ** 2  # heel stays up as it leaves

def drop_formula(t):
    s = (t % .5) / .5
    return CFG['BOB'] * (2.75 + .5 * math.cos(2 * math.pi * s) + 2.5 * math.sin(2 * math.pi * s))

# GAIT=1: the body's height comes from the planted legs instead of the formula. A chibi leg is only ~34 px, so a
# formula bob of 5 px forces a 40-degree knee everywhere (a crouch). Here each planted leg has a knee bend from human
# gait (contact 5, down DOWNBEND, passing 8, heel rising 6, push-off 15 degrees) at its full bone lengths, and the
# hips sit where the planted legs reach; the bob is what that geometry gives (about 2-3 px), plus nothing invented.
STANCE_BEND = [(0, 5), (.125, None), (.25, 8), (.375, 6), (.5, 15)]
def stance_bend(p):
    pts = [(a, CFG['DOWNBEND'] if b is None else b) for a, b in STANCE_BEND]
    for (a0, b0), (a1, b1) in zip(pts, pts[1:]):
        if a0 <= p <= a1:
            u = (p - a0) / (a1 - a0); u = u * u * (3 - 2 * u); return b0 + (b1 - b0) * u
    return pts[-1][1]

def drop_gait(t):
    best = -1e9
    for side, ph in (('LEFT', t), ('RIGHT', t + .5)):
        p = ph % 1
        if p >= .5 + 1e-9: continue
        ox, lift = foot(p); l1, l2 = LEGS[side]; b = math.radians(stance_bend(p))
        leff = math.sqrt(l1 * l1 + l2 * l2 + 2 * l1 * l2 * math.cos(b))
        hipx = P[f'{side} HIP'][0] + CFG['HIPTURN'] * (ox / (D / 4))
        dx = BASE[side] + ox - hipx
        hy = GROUND[side] - lift - math.sqrt(max(leff ** 2 - dx ** 2, 1))
        best = max(best, hy - P[f'{side} HIP'][1])
    return best

CFG.setdefault('GAIT', 1); CFG.setdefault('DOWNBEND', 25)
def drop(t): return drop_gait(t) if CFG['GAIT'] else drop_formula(t)

def rot(v, deg):
    r = math.radians(deg); return (v[0] * math.cos(r) - v[1] * math.sin(r), v[0] * math.sin(r) + v[1] * math.cos(r))

def frame(i):
    t = i / N; dy = drop(t); out = {}
    for lab in ('NOSE', 'NECK', 'RIGHT EYE', 'LEFT EYE', 'RIGHT EAR', 'LEFT EAR'):
        out[lab] = (P[lab][0] - CFG['LEAN'], P[lab][1] + dy)
    ta = t - CFG['LAG'] / N
    near_fwd = -math.cos(2 * math.pi * ta)                # near arm fully back when the near leg lands
    for side, fwd, (c, amp) in (('LEFT', near_fwd, NA), ('RIGHT', -near_fwd, FA)):
        s0, e0, w0 = P[f'{side} SHOULDER'], P[f'{side} ELBOW'], P[f'{side} ARM']
        sh = (s0[0] - CFG['LEAN'] - CFG['COUNTER'] * fwd, s0[1] + dy)
        th = c + amp * fwd; bend = CFG['BEND'] * max(0, fwd)
        u = rot((e0[0] - s0[0], e0[1] - s0[1]), th); f = rot((w0[0] - e0[0], w0[1] - e0[1]), th + bend)
        el = (sh[0] + u[0], sh[1] + u[1]); out[f'{side} SHOULDER'] = sh
        out[f'{side} ELBOW'], out[f'{side} ARM'] = el, (el[0] + f[0], el[1] + f[1])
    for side, ph in (('LEFT', t), ('RIGHT', t + .5)):
        ox, lift = foot(ph); planted = (ph % 1) < .5
        hip = (P[f'{side} HIP'][0] + CFG['HIPTURN'] * (ox / (D / 4)) * (1 if planted else 0), P[f'{side} HIP'][1] + dy)
        kn, ank = knee(hip, (BASE[side] + ox, GROUND[side] - lift), *LEGS[side])
        out[f'{side} HIP'], out[f'{side} KNEE'], out[f'{side} LEG'] = hip, kn, ank
    return [{'label': lab, 'x': round(out[lab][0] / W, 4), 'y': round(out[lab][1] / H, 4), 'z_index': Z[lab]} for lab in P], out

frames = [frame(i) for i in range(N)]
json.dump([f[0] for f in frames], open(sys.argv[2], 'w'))

# report: planted-foot slide per frame, lowest ankle, drop
for i, (_, o) in enumerate(frames):
    print(f'frame {i + 1:2d}: drop {drop(i / N):4.1f}  near ankle ({o["LEFT LEG"][0]:5.1f},{o["LEFT LEG"][1]:5.1f})  '
          f'far ankle ({o["RIGHT LEG"][0]:5.1f},{o["RIGHT LEG"][1]:5.1f})  near wrist x {o["LEFT ARM"][0]:5.1f}  far wrist x {o["RIGHT ARM"][0]:5.1f}')

BONES = [('NECK', 'NOSE'), ('NECK', 'RIGHT SHOULDER'), ('RIGHT SHOULDER', 'RIGHT ELBOW'), ('RIGHT ELBOW', 'RIGHT ARM'),
         ('NECK', 'LEFT SHOULDER'), ('LEFT SHOULDER', 'LEFT ELBOW'), ('LEFT ELBOW', 'LEFT ARM'), ('NECK', 'RIGHT HIP'),
         ('RIGHT HIP', 'RIGHT KNEE'), ('RIGHT KNEE', 'RIGHT LEG'), ('NECK', 'LEFT HIP'), ('LEFT HIP', 'LEFT KNEE'),
         ('LEFT KNEE', 'LEFT LEG'), ('RIGHT HIP', 'LEFT HIP')]
S = 3
def draw(o):
    im = Image.new('RGB', (W * S, H * S), (235, 235, 235)); d = ImageDraw.Draw(im)
    for a, b in sorted(BONES, key=lambda ab: 0 if 'RIGHT' in ab[0] + ab[1] else 1):   # far (RIGHT) under near (LEFT)
        col = (40, 90, 230) if 'RIGHT' in a + b else (240, 140, 40) if 'LEFT' in a + b else (60, 60, 60)
        d.line([(o[a][0] * S, o[a][1] * S), (o[b][0] * S, o[b][1] * S)], fill=col, width=5)
    d.ellipse([(o['NOSE'][0] - 4) * S, (o['NOSE'][1] - 4) * S, (o['NOSE'][0] + 4) * S, (o['NOSE'][1] + 4) * S], outline=(60, 60, 60), width=3)
    gy = max(GROUND.values()) * S; d.line([(0, gy), (W * S, gy)], fill=(120, 120, 120))
    return im.crop((30 * S, 40 * S, 120 * S, 150 * S))
tiles = [draw(o) for _, o in frames]
tw, th = tiles[0].size
sheet = Image.new('RGB', (tw * N, th), 'white')
for i, t in enumerate(tiles): sheet.paste(t, (i * tw, 0))
sheet.save(sys.argv[3])
tiles[0].save(sys.argv[4], save_all=True, append_images=tiles[1:], duration=int(1000 / 6), loop=0)
print('legs', {k: tuple(round(x, 1) for x in v) for k, v in LEGS.items()}, 'tracks', BASE, CFG)
