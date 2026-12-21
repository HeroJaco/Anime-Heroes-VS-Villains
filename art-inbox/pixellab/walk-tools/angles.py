import json, math, sys
f=json.load(open(sys.argv[1])); W=float(sys.argv[2])
for i,fr in enumerate(f):
    q={k['label']:(k['x']*W,k['y']*W) for k in fr}
    def ang(s):
        h,k,a=q[s+' HIP'],q[s+' KNEE'],q[s+' LEG']
        v1=(h[0]-k[0],h[1]-k[1]); v2=(a[0]-k[0],a[1]-k[1])
        c=(v1[0]*v2[0]+v1[1]*v2[1])/math.hypot(*v1)/math.hypot(*v2); return 180-math.degrees(math.acos(max(-1,min(1,c))))
    print(f'frame {i+1}: knee bend near {ang("RIGHT"):3.0f}  far {ang("LEFT"):3.0f}   head y {q["NOSE"][1]:.1f}   near foot ({q["RIGHT LEG"][0]:.1f},{q["RIGHT LEG"][1]:.1f})  far foot ({q["LEFT LEG"][0]:.1f},{q["LEFT LEG"][1]:.1f})  near wrist x {q["RIGHT ARM"][0]:.1f}  far wrist x {q["LEFT ARM"][0]:.1f}')
