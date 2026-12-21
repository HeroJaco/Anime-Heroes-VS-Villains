"""Build art-inbox/pixellab/animations.html: one page that plays every walk animation made so far.
Rerun after new animations are made:  python walk-tools/make_gallery.py  (from art-inbox/pixellab)."""
import os, html, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

SECTIONS = [
    ("New villain templates (grey mannequins)", "The picked walk is first in each picture.", [
        ("XL template walk, in place (pick: 4404 with flat landing | 4404 as made | 5505 | approved L) - approved", "villain-templates/xl/review/xl-template-walks.gif"),
        ("XL template walk, moving", "villain-templates/xl/review/xl-template-walks-moving.gif"),
        ("XS template walk, in place (approved: 5505 | 7707 | 4404 | approved M)", "villain-templates/xs/review/xs-template-walks.gif"),
        ("XS template walk, moving", "villain-templates/xs/review/xs-template-walks-moving.gif"),
        ("L template walk, in place (approved: two-track 4404)", "villain-templates/l/review/l-template-walks.gif"),
        ("L template walk, moving", "villain-templates/l/review/l-template-walks-moving.gif"),
        ("M template walk (approved, v2)", "villain-templates/m/review/template-v2-walks.gif"),
    ]),
    ("Villain walks in the game now", "Also playable live: open dev.html in the main folder and start a level.", [
        ("Frieza Soldier (polished)", "frieza-soldier-walk-v3/polish/review/in-game.gif"),
        ("Appule", "appule-walk/review/in-game.gif"),
        ("Cui", "cui-walk/review/in-game.gif"),
        ("Nappa (model A, flat feet)", "nappa-walk-v3/review/in-game-7707-flat.gif"),
        ("Zarbon (flat feet)", "zarbon-walk/review/in-game-7707-flat.gif"),
    ]),
    ("Older tests, not in the game", "", [
        ("Frieza Soldier before vs polished", "frieza-soldier-walk-v3/polish/review/before-vs-polished.gif"),
        ("Nappa tiptoe vs flat feet", "nappa-walk-v3/review/in-game-before-after-flat.gif"),
        ("Nappa first walk vs v2", "nappa-walk-v2/review/in-game-old-vs-new.gif"),
        ("Nappa first walk", "nappa-walk/review/in-game.gif"),
        ("Raditz", "raditz-walk/review/in-game.gif"),
        ("Frieza Soldier v2", "frieza-soldier-walk-v2/in-game.gif"),
        ("Frieza Soldier v1", "frieza-soldier-walk-v1/in-game.gif"),
    ]),
]

def card(label, rel):
    if not os.path.exists(os.path.join(ROOT, rel)):
        return ''
    return (f'<figure><img src="{html.escape(rel)}" loading="lazy"><figcaption>{html.escape(label)}'
            f'<br><small>{html.escape(rel)}</small></figcaption></figure>')

shown = {rel for _, _, items in SECTIONS for _, rel in items}
every = []
for d, _, files in os.walk(ROOT):
    for f in files:
        if f.endswith('.gif'):
            rel = os.path.relpath(os.path.join(d, f), ROOT).replace(os.sep, '/')
            if rel not in shown:
                every.append(rel)
every.sort(key=lambda r: os.path.getmtime(os.path.join(ROOT, r)), reverse=True)

parts = []
for title, note, items in SECTIONS:
    cards = ''.join(card(l, r) for l, r in items)
    parts.append(f'<h2>{html.escape(title)}</h2>' + (f'<p>{html.escape(note)}</p>' if note else '') + f'<div class="grid">{cards}</div>')
parts.append(f'<details><summary>Every other try ({len(every)} files, newest first)</summary><div class="grid">'
             + ''.join(card(r.rsplit('/', 1)[0], r) for r in every) + '</div></details>')

page = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>All walk animations</title>
<style>
body{{font-family:system-ui,sans-serif;background:#1d2126;color:#e8e8e8;margin:24px}}
h1{{margin:0 0 4px}} h2{{margin:28px 0 4px;border-bottom:1px solid #444;padding-bottom:4px}} p{{color:#aaa;margin:4px 0 10px}}
.grid{{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start}}
figure{{margin:0;background:#2a2f36;padding:8px;border-radius:6px;max-width:100%}}
img{{image-rendering:pixelated;max-width:100%;display:block}}
figcaption{{margin-top:6px;font-size:14px}} small{{color:#888}}
summary{{cursor:pointer;font-size:18px;margin-top:28px}}
</style></head><body>
<h1>All walk animations</h1>
<p>Test pictures in art-inbox/pixellab (made {datetime.date.today()}). Nothing here is in assets/.</p>
{''.join(parts)}
</body></html>"""
open(os.path.join(ROOT, 'animations.html'), 'w', encoding='utf-8').write(page)
print('wrote animations.html with', sum(1 for _, _, i in SECTIONS for _ in i), 'picked +', len(every), 'other')
