"""Puts every villain on the lawn (and Frieza's forms) from disk and served, in both looks; screenshots + errors."""
import sys, subprocess, time, json, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(sys.argv[1]).resolve(); OUT = pathlib.Path(sys.argv[2]).resolve(); OUT.mkdir(parents=True, exist_ok=True)
src = (ROOT / 'js' / 'game.js').read_text(encoding='utf-8').rstrip()
hooked = src[:-1] + '\nwindow.__T={startLevel,spawnFoe,setPhase,get B(){return B}};\n}\n'
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8767', '--bind', '127.0.0.1'], cwd=ROOT,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.5)
GROUPS = [['blob', 'crawler', 'trooper', 'elite', 'shield'], ['hulk', 'scout', 'glutton', 'brute', 'captain'],
          ['drone', 'babidi', 'elite', 'shield', 'blob']]
report = {}
try:
    with sync_playwright() as p:
        br = p.chromium.launch()
        for where, url in (('disk', ROOT.joinpath('index.html').as_uri() + '?dev'), ('served', 'http://127.0.0.1:8767/index.html?dev')):
            for look in ('sharp', 'classic'):
                pg = br.new_page(viewport={'width': 1600, 'height': 900}); errs = []
                pg.on('pageerror', lambda e: errs.append(str(e)))
                pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
                pg.route('**/js/game.js', lambda r: r.fulfill(body=hooked, content_type='application/javascript'))
                pg.add_init_script(f"localStorage.setItem('ahvv-look','{look}')")
                pg.goto(url); pg.wait_for_timeout(1500)
                pg.evaluate("['game-image-loader','game-intro'].forEach(i=>document.getElementById(i)?.remove())")
                for gi, g in enumerate(GROUPS):
                    pg.evaluate("__T.startLevel(1,1)"); pg.wait_for_timeout(800)
                    pg.evaluate(f"{json.dumps(g)}.forEach((id,r)=>__T.spawnFoe({{id,r,u:7.2}}))")
                    if gi == 2: pg.evaluate("__T.B.foes.forEach(f=>{if(f.id==='elite'||f.id==='shield')f.bare=true})")
                    pg.wait_for_timeout(1600)
                    if where == 'served' or gi == 0: pg.locator('#cv').screenshot(path=str(OUT / f'{where}-{look}-g{gi}.png'))
                # Frieza's forms: one per lane
                pg.evaluate("__T.startLevel(1,1)"); pg.wait_for_timeout(800)
                pg.evaluate("""[1,2,3,4].forEach((i,k)=>{__T.spawnFoe({id:'frieza',r:k,u:5.2+k*.9});const f=__T.B.foes[__T.B.foes.length-1];__T.setPhase(f,i);f.trans=0})""")
                pg.wait_for_timeout(3500)
                if where == 'served': pg.locator('#cv').screenshot(path=str(OUT / f'{where}-{look}-frieza.png'))
                report[f'{where}-{look}'] = errs
                pg.close()
        br.close()
finally:
    srv.terminate()
print(json.dumps(report, indent=1))
