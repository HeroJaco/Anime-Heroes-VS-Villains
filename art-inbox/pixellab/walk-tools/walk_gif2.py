"""Records one villain walking in the game (served, Sharp look) and saves a close-up GIF.

python walk_gif2.py <game folder> <out.gif> [captures=40] [foe id=blob] [stride=0.456]
"""
import sys, subprocess, time, pathlib, io
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = pathlib.Path(sys.argv[1]).resolve(); OUT = pathlib.Path(sys.argv[2]).resolve()
FOE = sys.argv[4] if len(sys.argv) > 4 else 'blob'; STRIDE = float(sys.argv[5]) if len(sys.argv) > 5 else .456
src = (ROOT / 'js' / 'game.js').read_text(encoding='utf-8').rstrip()
hooked = src[:-1] + '\nwindow.__T={startLevel,spawnFoe,unitTop,foeSpr,get RG(){return RG},FRAME_CAD,get B(){return B},ux,FOOT,get CW(){return CW},get CH(){return CH}};\n}\n'
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8766', '--bind', '127.0.0.1'], cwd=ROOT,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.5)
try:
    with sync_playwright() as p:
        br = p.chromium.launch(); pg = br.new_page(viewport={'width': 1920, 'height': 1080})
        pg.route('**/js/game.js', lambda r: r.fulfill(body=hooked, content_type='application/javascript'))
        pg.goto('http://127.0.0.1:8766/index.html?dev'); pg.wait_for_timeout(1500)
        pg.evaluate("['game-image-loader','game-intro'].forEach(i=>document.getElementById(i)?.remove())")
        pg.evaluate("__T.startLevel(1,1)"); pg.wait_for_timeout(2500)
        pg.evaluate("__T.spawnFoe({id:'%s',r:2,u:8.2})" % FOE)
        cv = pg.locator('#cv'); box = cv.bounding_box()
        pg.wait_for_timeout(300)
        print(pg.evaluate("""(()=>{const f=__T.B.foes[0],x=__T.ux(f.r,f.u),spr=__T.foeSpr(f);
          const hh=__T.FOOT(f.r,x)-__T.unitTop(spr,f.r,x,f.size),v=f.spd*__T.RG[f.r].w,S=%s;
          return 'standing height '+hh.toFixed(1)+' px, speed '+v.toFixed(1)+' px/s, planted feet travel '+(S*hh).toFixed(1)+' px per cycle -> cadence for no sliding '+(v/(S*hh)).toFixed(2)+' cycles/s'})()""" % STRIDE))
        frames, stamps = [], []
        for i in range(int(sys.argv[3]) if len(sys.argv)>3 else 40):
            # where the soldier stands, in canvas pixels -> page pixels
            x, y, cw, ch = pg.evaluate("(()=>{const f=__T.B.foes[0],c=document.getElementById('cv');const x=__T.ux(f.r,f.u);return [x,__T.FOOT(f.r,x),__T.CW,__T.CH]})()")
            sx, sy = box['width'] / cw, box['height'] / ch
            px, py = box['x'] + x * sx, box['y'] + y * sy
            png = pg.screenshot(clip={'x': px - 90, 'y': py - 190, 'width': 180, 'height': 210})
            frames.append(Image.open(io.BytesIO(png)).convert('RGB')); stamps.append(time.time())
            pg.wait_for_timeout(60)
        br.close()
finally:
    srv.terminate()
big = [f.resize((f.width * 2, f.height * 2), Image.NEAREST) for f in frames]
dur = [max(20, round((stamps[i + 1] - stamps[i]) * 1000)) for i in range(len(stamps) - 1)] + [100]
pal = [f.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE) for f in big]
pal[0].save(OUT, save_all=True, append_images=pal[1:], duration=dur, loop=0, optimize=False)
print('real time per capture, ms: mean', sum(dur[:-1]) // (len(dur) - 1))
print('saved', OUT, len(big), 'frames')
