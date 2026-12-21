"""Measure foot slide on a walk the way the game shows it: frame i is drawn i x STRIDE / N further left (the
villain's own motion), so a planted foot should not move at all between frames.

python slide.py <frames folder> <poses.json> STRIDE=40 N=12 GROUND_NEAR=149 GROUND_FAR=147
For each pair of frames in which a foot is planted (its posed ankle on its ground, heel rise allowed, or the
drawn foot touching its ground line in both frames, which catches a foot that stays down longer than posed), the 6 rows
above that foot's ground line, within 9 px of its posed ankle, are matched between the two frames placed on the lawn.
The printed shift is how far the foot moved on the lawn, in art px (- = slid forward, + = slid back). 0 is perfect.
"""
import sys, json
import numpy as np
from PIL import Image
src, poses = sys.argv[1], json.load(open(sys.argv[2]))
CFG = dict(STRIDE=40, N=12, GROUND_NEAR=149, GROUND_FAR=147)
for a in sys.argv[3:]:
    k, v = a.split('='); CFG[k] = float(v)
N = int(CFG['N']); step = CFG['STRIDE'] / N
def ankle(i, lab):
    k = {p['label']: p for p in poses[(i - 1) % N]}[lab]; return k['x'] * 160, k['y'] * 160
M = {i: np.asarray(Image.open(f'{src}/frame-{i}.png').convert('RGBA'))[..., 3] > 127 for i in range(1, N + 1)}
def world(i, g, X0, X1):
    """rows g-5..g of frame i, lawn columns X0..X1 (frame i = the i-th drawn, i may be N+1 = frame 1 again)"""
    m, s = M[(i - 1) % N + 1], round(step * (i - 1)); out = np.zeros((6, X1 - X0), bool)
    for X in range(X0, X1):
        x = X + s
        if 0 <= x < 160: out[:, X - X0] = m[g - 5:g + 1, x]
    return out
allm = []
for lab, side, g in (('LEFT LEG', 'near', int(CFG['GROUND_NEAR'])), ('RIGHT LEG', 'far', int(CFG['GROUND_FAR']))):
    gy = max(ankle(i, lab)[1] for i in range(1, N + 1)); res = []
    for i in range(1, N + 1):
        j = i + 1
        def touching(k):
            # the foot really touches its ground line in that frame (near: its own row; far: its row with nothing
            # under it, so the near foot's pixels on that row don't count)
            m = M[(k - 1) % N + 1]; x = round(ankle(k, lab)[0]); cols = range(max(0, x - 9), min(160, x + 10))
            return any(m[g, c] and (side == 'near' or g + 1 >= 160 or not m[g + 1, c]) for c in cols)
        posed = ankle(i, lab)[1] >= gy - 1.4 and ankle(j, lab)[1] >= gy - 1.4
        if not (posed or (touching(i) and touching(j))): continue
        X = round(ankle(i, lab)[0] - step * (i - 1)); X0, X1 = X - 9, X + 10
        a = world(i, g, X0, X1); best, bd = -1, 0
        for d in range(-6, 7):
            b = world(j, g, X0 + d, X1 + d)
            iou = (a & b).sum() / max(1, (a | b).sum())
            if iou > best + 1e-9 or (abs(iou - best) < 1e-9 and abs(d) < abs(bd)): best, bd = iou, d
        res.append(f'{i}->{(j - 1) % N + 1}: {bd:+d}'); allm.append(abs(bd))
    print(f'{side:4s} planted foot moves on the lawn (px): ' + '  '.join(res))
print(f'total slide {sum(allm)} px over the cycle, worst {max(allm)} px in one frame')
