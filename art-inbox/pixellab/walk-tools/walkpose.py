"""Writes an 8-frame natural walk cycle as COCO-18 skeletons from a sprite's estimated standing skeleton.

python walkpose.py <estimate.json> <out.json> <preview.png> [input.png]

Research basis (Slynyrd Pixelblog 50, Williams-style key poses, gait studies):
- frames: 1 contact (front foot lands), 2 down, 3 passing, 4 up, 5-8 the same with the other leg
- body bob: triangle wave, lowest at contact, highest at passing, small (BOB px)
- arms hang and swing opposite the legs, extremes one frame after the leg extremes (drag); shoulders turn a little
- the planted foot slides back at a constant rate (so it stays put on the ground while the sprite moves)
- the hips rise until the legs are nearly straight as they pass (STRAIGHT), like a real walk, not a crouch
- COMP pushes the planted foot further back in mid-stance: PixelLab draws it a few px forward of the keypoints there
  (measured on the Frieza Soldier v3 test, 2026-12-19), which would make it slip on the ground in the game
Sprite faces left (west / south-west): forward = smaller x. RIGHT limbs = the near side (viewer's left).
HEAVY=1 (Nappa, 2026-12-19): heavy-walk timing from animation guides: the weight drops onto the planted foot in the
  'down' frame after contact (lowest there), highest at 'up'. Default 0 = lowest at contact (Soldier, Appule, Cui).
ARMKEEP=1: the arms keep the owner's standing arm shape (elbows and fists where the picture has them, relative to the
  shoulder) and only swing ARMPX px at the fist (half at the elbow), for bulky arms held out from the body.
3/4-VIEW WALK (owner, 2026-12-19, on Nappa: "his upper half is facing the camera too much while his legs are more so
  facing the heroes ... his legs are far too narrow"). A camera-facing chest on feet that meet on one line reads as two
  different angles. All off by default (earlier walks unchanged):
  TRACK_W=px  each foot keeps its own track, TRACK_W px apart (near foot left of the far one), instead of TRACK_IN;
              a wide base reads heavy and strong, feet meeting in the middle read dainty (animation guides)
  TURN=f      chest (and hips, half as much) turned toward the heroes: shoulder line narrowed by f toward the neck
  LEAN=px     upper body leans forward (toward the heroes) by px at the shoulders and head
  SWAY=px     weight shift: hips and upper body move toward the planted foot's track, most at passing (a wide walk only
              looks balanced if the body sways over the supporting leg; heavy characters shift more suddenly)
  COUNTER=px  shoulders counter-rotate against the hips: the near shoulder comes forward with the near arm
  DEPTH=px    the far foot steps DEPTH px higher (further from the camera)
ARM3Q=1 (owner, 2026-12-19, on Zarbon v3's walk: "a little less flailing arm and more moving arm ... more like one arm
  is moving in front of the other"). Codex's diagnosis: the two arms mirrored each other about the body, so the fists
  opened into a wide V (~40 px apart) and closed again, level, with straight elbows, like flapping. In a 3/4 walk both
  arms swing along the walk direction close to the body, the forward swing bigger than the back swing, the elbow bending
  on the forward swing (fist rises), the far fist crossing in front of the belt when it swings forward and hanging
  behind the hip (hidden) when it swings back. The per-frame wrist/elbow offsets from the shoulder are Codex's for
  Zarbon v3 (2026-12-19), scaled by this sprite's arm length; ARM still scales the forward/back reach. Off by default.
ARMZ=1 (with ARM3Q): per-frame draw order and depth for the arms, so PixelLab draws the overlap right. PixelLab's
  docs: LEFT/RIGHT are the character's own sides, so facing south-west the LEFT limbs (screen right) are NEAR the camera
  and the RIGHT limbs (screen left, the leading edge) are FAR; z_index is draw order; depth 0-255, higher = nearer,
  ~128 = body centre (left out, it comes from PixelLab's template body). The estimate draws the RIGHT arm on top
  (z 0) in every frame, so when it swung back its fist was drawn over the crotch next to the other fist (the 'clap').
  With ARMZ: frames 1-3 the far (RIGHT) arm swinging back is drawn under the body (z -6, depth 100/90) and the near
  (LEFT) arm swinging forward across the belt is drawn on top (z 1, depth 165/175); other frames keep the estimate's.
ARMSTAR=1 (owner, 2026-12-19, on the ARM3Q+ARMZ Zarbon walk: "the biggest problem ... you cant see both arms like with
  the other animations ... appule and soldier you can"). Hiding the far arm was wrong: in the approved Appule and Soldier
  walks both hands show in every frame. Measured with estimate_skeleton on their drawn frames (art-inbox/pixellab/
  zarbon-walk-v3/arms-compare/): the far hand stays at the body's leading edge on its back swing (never behind the body,
  never over the crotch) and goes ~8 blocks forward on its forward swing; the near hand comes ~5 blocks forward across
  the hip, then hangs ~9 blocks back at the back edge. ARMSTAR copies that averaged, measured path (elbow and wrist
  offsets from the shoulder, scaled by arm length), drawn in the estimate's normal order (both arms visible).
  SWING=f scales each joint's forward/back travel about its own middle (1 = the stars' exact swing). Off by default.
  KNEEGAIT=1 (Zarbon v4, 2026-12-19): knee bends follow human gait (GAIT_BEND) instead of 2D IK, which bent the
  contact knee 32-42 degrees in the 3/4 view (the squat look). Foot track, bob and timing unchanged.
  ARMSINE=1 (Zarbon v4, 2026-12-19): each arm is one clean cosine swing (no copied measurement noise, no holds or
  snaps): near hand 5 blocks forward to 9 back, far hand from its shoulder line to 8 forward and slightly raised on
  its back swing (over the dark briefs, not the thigh), both always visible, opposite the legs, peaking one frame
  after contact like the stars; SWING scales it.
  FARFIX=1 (with ARMSTAR; Zarbon, 2026-12-19): for a character whose fists are the same colour as his legs (Zarbon:
  teal fists, bare teal thighs), the far fist must not sit over the thigh in frames 2-4 or it vanishes into it
  (Codex: "F2-F3 look like teal thigh pixels"). Moves the far wrist (and half as much the far elbow) by Codex's
  deltas: f2 and f3 6 blocks forward and 2 up, f4 2 forward, so it shows against the background at the leading edge.
FLAT=1 (owner, 2026-12-19, on Nappa: "his right foot kinda tip toes ... can we try and have it be flat footed? like the
  other models"): no heel lift at push-off, and the swing foot leaves the ground flat and is highest IN FRONT of the
  body, then stomps down. With short heavy steps a foot lifted behind the body hangs from a backward-slanting shin and
  PixelLab draws it toe-down; lifted in front, the shin stands near vertical and the boot stays level. Use DEPTH=0 with
  it, so both feet plant on one line as in the standing picture. Off by default (earlier walks unchanged).
"""
import sys, json, math
from PIL import Image, ImageDraw

est = json.load(open(sys.argv[1]))
W, H = est['width'], est['height']
P = {k['label']: (k['x'] * W, k['y'] * H) for k in est['keypoints']}
Z = {k['label']: k.get('z_index', 0) for k in est['keypoints']}

# STEP / LIFT are shares of the leg length (hip to ankle, straight); BOB is in pixels (= art blocks at 1 px per block);
# STRAIGHT = how straight the legs are as they pass under the body (1 = fully straight); ARM scales the swing.
CFG = dict(STEP=.36, LIFT=.14, BOB=2, ARM=1.0, SHOULDER_TURN=1, HIP_TURN=1, STRAIGHT=.93, TRACK_IN=.25, COMP=0, HEAVY=0, ARMKEEP=0, ARMPX=3,
           TRACK_W=0, TURN=0, LEAN=0, SWAY=0, COUNTER=0, DEPTH=0, FLAT=0, ARM3Q=0, ARMZ=0, ARMSTAR=0, SWING=1, FARFIX=0, KNEEGAIT=0, ARMSINE=0)
for a in sys.argv[5:]:  # KEY=value overrides
    k, v = a.split('='); CFG[k] = float(v)

def dist(a, b): return math.hypot(a[0] - b[0], a[1] - b[1])
thigh = (dist(P['RIGHT HIP'], P['RIGHT KNEE']) + dist(P['LEFT HIP'], P['LEFT KNEE'])) / 2
shin = (dist(P['RIGHT KNEE'], P['RIGHT LEG']) + dist(P['LEFT KNEE'], P['LEFT LEG'])) / 2
uarm = (dist(P['RIGHT SHOULDER'], P['RIGHT ELBOW']) + dist(P['LEFT SHOULDER'], P['LEFT ELBOW'])) / 2
farm = (dist(P['RIGHT ELBOW'], P['RIGHT ARM']) + dist(P['LEFT ELBOW'], P['LEFT ARM'])) / 2
ground = (P['RIGHT LEG'][1] + P['LEFT LEG'][1]) / 2
hx = (P['RIGHT HIP'][0] + P['LEFT HIP'][0]) / 2

def knee(hip, ank, fwd=-1):
    """2-bone IK; the knee bends forward (toward smaller x when fwd=-1)."""
    d = min(dist(hip, ank), thigh + shin - 0.01)
    dx, dy = ank[0] - hip[0], ank[1] - hip[1]; L = math.hypot(dx, dy) or 1
    ux, uy = dx / L, dy / L
    if dist(hip, ank) > d: ank = (hip[0] + ux * d, hip[1] + uy * d)
    a = (thigh ** 2 - shin ** 2 + d ** 2) / (2 * d); h = math.sqrt(max(thigh ** 2 - a ** 2, 0))
    mx, my = hip[0] + ux * a, hip[1] + uy * a
    k1, k2 = (mx - uy * h, my + ux * h), (mx + uy * h, my - ux * h)
    return (min(k1, k2) if fwd < 0 else max(k1, k2)), ank

# KNEEGAIT: knee bend (degrees) per leg phase, frames from that leg's contact, from human gait curves:
# contact ~5, down (weight accepted) ~18, support/passing ~6, heel rising ~6, push-off ~20, toe-off/swing 48-56,
# reaching forward ~22. In the 3/4 view the hip-to-ankle distance on screen is usually a little shorter than the leg,
# and plain 2D IK turns that into a deep knee bend (the old squat); here both leg bones shrink a little instead
# (foreshortening) so the knee bends only as much as the table says.
GAIT_BEND = [5, 18, 6, 6, 20, 48, 56, 22]
def knee_bend(hip, ank, bend):
    d = dist(hip, ank); th = math.radians(bend)
    full = math.sqrt(thigh ** 2 + shin ** 2 + 2 * thigh * shin * math.cos(th))
    if d >= full: return knee(hip, ank)                     # too far for that bend: plain IK
    s = d / full; a_, b_ = thigh * s, shin * s
    dx, dy = ank[0] - hip[0], ank[1] - hip[1]; L = math.hypot(dx, dy) or 1; ux, uy = dx / L, dy / L
    a = (a_ ** 2 - b_ ** 2 + d ** 2) / (2 * d); h = math.sqrt(max(a_ ** 2 - a ** 2, 0))
    mx, my = hip[0] + ux * a, hip[1] + uy * a
    k1, k2 = (mx - uy * h, my + ux * h), (mx + uy * h, my - ux * h)
    return min(k1, k2), ank

# foot track of one leg over 8 frames, starting at its contact (forward) pose: (x offset, lift)
LEG = thigh + shin
S, LI = CFG['STEP'] * LEG, CFG['LIFT'] * LEG
hip_y0 = (P['RIGHT HIP'][1] + P['LEFT HIP'][1]) / 2
RISE = max(0.0, hip_y0 - (ground - CFG['STRAIGHT'] * LEG))   # how much higher the hips walk than in the standing pose
TRACK = [(-S, 0), (-S / 2, 0), (0, 0), (S / 2, 1), (S, 2), (S * .55, LI * .8), (0, LI), (-S * .65, LI * .6)]
if CFG['FLAT']:   # flat-footed: planted flat to the end of the push, lifted flat, highest in front, stomps down
    TRACK = [(-S, 0), (-S / 2, 0), (0, 0), (S / 2, 0), (S, 0), (S * .3, LI * .5), (-S * .4, LI), (-S * .9, LI * .6)]
PUSH = [0, 2, 3, 6, 0, 0, 0, 0]          # extra backward push of the planted foot (px at 1 px per block), times COMP
BOBS = [1, .5, 0, .5]                     # triangle wave: contact lowest, passing highest
BOBS_HEAVY = [.5, 1, .4, 0]               # heavy: down lowest (weight lands), up highest
ARMS = [-.7, -1, -.7, 0, .7, 1, .7, 0]    # near (RIGHT) arm: + forward, - back; one frame behind the legs

# ARM3Q tables: (dx, dy) of elbow and wrist from the shoulder, in px for an arm 25.1 px long (Zarbon v3), frames 1-8.
# Near (RIGHT) arm: back a little in 1-3, forward with a bent elbow in 5-7. Far (LEFT) arm: forward across the belt
# in 1-3, hanging behind the hip in 5-7.
A3_NEAR_E = [(2.5, 13.5), (3.3, 13.5), (2.0, 13.5), (0.1, 14.0), (-0.8, 14.0), (-0.6, 14.0), (-0.3, 14.0), (0.6, 14.0)]
A3_NEAR_W = [(3.0, 24.5), (3.8, 24.5), (3.0, 24.5), (0.6, 25.0), (-4.8, 24.0), (-7.1, 22.5), (-5.3, 24.0), (1.1, 25.0)]
A3_FAR_E = [(-2.9, 13.4), (-4.1, 13.4), (-2.4, 13.4), (-1.3, 13.9), (-0.8, 13.9), (0.0, 13.9), (-0.8, 13.9), (-2.3, 13.9)]
A3_FAR_W = [(-9.4, 22.4), (-11.6, 21.4), (-9.9, 21.9), (-4.8, 24.4), (-1.3, 24.9), (0.0, 24.9), (-1.3, 24.9), (-4.8, 24.4)]
A3_LEN = 25.1
# ARMSTAR tables: the approved Appule and Soldier walks' DRAWN arm paths (estimate_skeleton on their frames 1-8),
# averaged, as (dx, dy) from the shoulder for an arm 25 px long. N = near (LEFT, screen right), F = far (RIGHT).
ST_NE = [[1.8, 14.1], [1.0, 13.6], [2.0, 13.2], [3.6, 12.7], [4.4, 12.2], [4.6, 11.5], [4.6, 11.5], [3.0, 13.1]]
ST_NW = [[-5.0, 22.9], [-6.1, 23.7], [-4.6, 23.7], [1.5, 25.8], [7.4, 24.9], [9.0, 23.4], [8.0, 23.2], [0.4, 24.6]]
ST_FE = [[2.9, 12.9], [3.1, 10.2], [1.6, 10.5], [3.8, 13.2], [0.2, 13.1], [-1.0, 13.2], [-0.9, 13.2], [3.1, 13.1]]
ST_FW = [[-2.3, 21.1], [4.4, 20.3], [-0.6, 21.9], [-0.2, 26.0], [-5.9, 24.6], [-7.8, 23.8], [-7.8, 23.5], [-2.8, 23.1]]
ST_LEN = 25.0

def frame(i):
    bob = (BOBS_HEAVY if CFG['HEAVY'] else BOBS)[i % 4] * CFG['BOB'] - RISE; s = ARMS[i] * CFG['ARM']
    sway = -CFG['SWAY'] * math.sin(math.pi * i / 4)        # toward the near (RIGHT) foot's track while it is planted
    top = -CFG['LEAN'] + sway                               # whole upper body shift
    out = {}
    up = lambda lab, dx=0: (P[lab][0] + dx, P[lab][1] + bob)
    for lab in ('NOSE', 'NECK', 'RIGHT EYE', 'LEFT EYE', 'RIGHT EAR', 'LEFT EAR'):
        out[lab] = up(lab, top)
    nx = P['NECK'][0]; turn = lambda lab: -(P[lab][0] - nx) * CFG['TURN']
    out['RIGHT SHOULDER'] = up('RIGHT SHOULDER', -CFG['SHOULDER_TURN'] * s + top + turn('RIGHT SHOULDER') - CFG['COUNTER'] * ARMS[i])
    out['LEFT SHOULDER'] = up('LEFT SHOULDER', -CFG['SHOULDER_TURN'] * s + top + turn('LEFT SHOULDER') + CFG['COUNTER'] * ARMS[i])
    # arms hang from the shoulder, slightly bent, swinging along x
    for side, sg in (('RIGHT', s), ('LEFT', -s)):
        sh = out[f'{side} SHOULDER']
        if CFG['ARMSINE']:                       # one clean, smooth swing per arm (see ARMSINE above)
            k = (uarm + farm) / 25.0; p = math.cos(2 * math.pi * (i - 1) / 8) * CFG['SWING']
            if side == 'LEFT':                   # near arm (screen right): 5 blocks forward .. 9 back
                wdx, wdy = 2 - 7 * p, 24.5 - 1.5 * abs(p)
                edx, edy = 2.5 + .25 * (wdx - 2), 13.3 - .8 * abs(p)
            else:                                # far arm (leading edge): between its shoulder line and 8 forward
                f = -p                           # its forward amount (opposite the near arm)
                wdx, wdy = -4 - 4 * f, 22.5 + 1.5 * f
                edx, edy = 1.5 + .25 * (wdx + 4), 12.8
            el, wr = (sh[0] + edx * k, sh[1] + edy * k), (sh[0] + wdx * k, sh[1] + wdy * k)
        elif CFG['ARMSTAR']:                       # the approved stars' measured arm path (see ARMSTAR above)
            k = (uarm + farm) / ST_LEN
            E, Wt = (ST_NE, ST_NW) if side == 'LEFT' else (ST_FE, ST_FW)
            mE, mW = sum(v[0] for v in E) / 8, sum(v[0] for v in Wt) / 8
            el = (sh[0] + (mE + (E[i][0] - mE) * CFG['SWING']) * k, sh[1] + E[i][1] * k)
            wr = (sh[0] + (mW + (Wt[i][0] - mW) * CFG['SWING']) * k, sh[1] + Wt[i][1] * k)
            if CFG['FARFIX'] and side == 'RIGHT':
                fx, fy = {1: (-6, -2), 2: (-6, -2), 3: (-2, 0)}.get(i, (0, 0))
                el, wr = (el[0] + fx / 2, el[1] + fy / 2), (wr[0] + fx, wr[1] + fy)
        elif CFG['ARM3Q']:                         # 3/4-view swing along the walk, close to the body (see ARM3Q above)
            k = (uarm + farm) / A3_LEN
            E, Wt = (A3_NEAR_E, A3_NEAR_W) if side == 'RIGHT' else (A3_FAR_E, A3_FAR_W)
            el = (sh[0] + E[i][0] * k * CFG['ARM'] / .8, sh[1] + E[i][1] * k)
            wr = (sh[0] + Wt[i][0] * k * CFG['ARM'] / .8, sh[1] + Wt[i][1] * k)
        elif CFG['ARMKEEP']:                       # the owner's arm shape, moved with the shoulder, small swing
            sw = ARMS[i] * (1 if side == 'RIGHT' else -1) * CFG['ARMPX']; s0 = P[f'{side} SHOULDER']
            e0, w0 = P[f'{side} ELBOW'], P[f'{side} ARM']
            el = (sh[0] + e0[0] - s0[0] - .5 * sw, sh[1] + e0[1] - s0[1])
            wr = (sh[0] + w0[0] - s0[0] - sw, sh[1] + w0[1] - s0[1])
        else:
            el = (sh[0] - .26 * uarm * sg, sh[1] + uarm * (1 - .04 * abs(sg)))
            wr = (el[0] - .62 * farm * sg - .05 * farm, el[1] + farm * (1 - .10 * abs(sg)))
        out[f'{side} ELBOW'], out[f'{side} ARM'] = el, wr
    # legs: RIGHT leg starts at contact on frame 1, LEFT is half a cycle later
    for side, sh in (('RIGHT', 0), ('LEFT', 4)):
        ox, lift = TRACK[(i + sh) % 8]
        hip = (P[f'{side} HIP'][0] + (CFG['HIP_TURN'] * (-1 if ox < 0 else 1) * (1 if lift == 0 else 0))
               - (P[f'{side} HIP'][0] - hx) * CFG['TURN'] / 2 + sway, P[f'{side} HIP'][1] + bob)
        base = P[f'{side} HIP'][0] * (1 - CFG['TRACK_IN']) + hx * CFG['TRACK_IN']   # feet mostly under their own hip
        if CFG['TRACK_W']: base = hx + (-.5 if side == 'RIGHT' else .5) * CFG['TRACK_W']
        ank = (base + ox + CFG['COMP'] * PUSH[(i + sh) % 8], ground - lift - (CFG['DEPTH'] if side == 'LEFT' else 0))
        kn, ank = knee_bend(hip, ank, GAIT_BEND[(i + sh) % 8]) if CFG['KNEEGAIT'] else knee(hip, ank)
        out[f'{side} HIP'], out[f'{side} KNEE'], out[f'{side} LEG'] = hip, kn, ank
    zz, dd = dict(Z), {}
    if CFG['ARMZ'] and i in (0, 1, 2):
        zz.update({'RIGHT ELBOW': -6, 'RIGHT ARM': -6, 'LEFT ELBOW': 1, 'LEFT ARM': 1})
        dd.update({'RIGHT ELBOW': 100, 'RIGHT ARM': 90, 'LEFT ELBOW': 165, 'LEFT ARM': 175})
    res = []
    for lab in P:
        k = {'label': lab, 'x': round(out[lab][0] / W, 4), 'y': round(out[lab][1] / H, 4), 'z_index': zz[lab]}
        if lab in dd: k['depth'] = dd[lab]
        res.append(k)
    return res

frames = [frame(i) for i in range(8)]
json.dump(frames, open(sys.argv[2], 'w'))
print('thigh %.1f shin %.1f upper arm %.1f forearm %.1f ground %.1f rise %.1f step %.1f lift %.1f' % (thigh, shin, uarm, farm, ground, RISE, S, LI), CFG)

BONES = [('NECK', 'NOSE'), ('NECK', 'RIGHT SHOULDER'), ('RIGHT SHOULDER', 'RIGHT ELBOW'), ('RIGHT ELBOW', 'RIGHT ARM'),
         ('NECK', 'LEFT SHOULDER'), ('LEFT SHOULDER', 'LEFT ELBOW'), ('LEFT ELBOW', 'LEFT ARM'), ('NECK', 'RIGHT HIP'),
         ('RIGHT HIP', 'RIGHT KNEE'), ('RIGHT KNEE', 'RIGHT LEG'), ('NECK', 'LEFT HIP'), ('LEFT HIP', 'LEFT KNEE'),
         ('LEFT KNEE', 'LEFT LEG'), ('RIGHT HIP', 'LEFT HIP')]
def draw(kps, bg=None):
    im = Image.new('RGB', (W, H), (235, 235, 235)) if bg is None else bg.copy()
    d = ImageDraw.Draw(im); q = {k['label']: (k['x'] * W, k['y'] * H) for k in kps}
    for a, b in BONES:
        col = (220, 40, 40) if a.startswith('RIGHT') or b.startswith('RIGHT') else (40, 80, 220) if a.startswith('LEFT') or b.startswith('LEFT') else (0, 0, 0)
        d.line([q[a], q[b]], fill=col, width=3)
    d.line([(0, ground), (W, ground)], fill=(120, 120, 120))
    d.line([(0, P['NOSE'][1]), (W, P['NOSE'][1])], fill=(200, 200, 200))
    return im
bg = None
if len(sys.argv) > 4 and sys.argv[4] != '-':
    src = Image.open(sys.argv[4]).convert('RGBA'); b = Image.new('RGBA', src.size, (235, 235, 235, 255)); b.alpha_composite(src)
    bg = b.convert('RGB')
tiles = [draw(est['keypoints'], bg)] + [draw(f) for f in frames]
sheet = Image.new('RGB', ((W + 4) * len(tiles), H), 'white')
for i, t in enumerate(tiles): sheet.paste(t, (i * (W + 4), 0))
sheet.save(sys.argv[3])
