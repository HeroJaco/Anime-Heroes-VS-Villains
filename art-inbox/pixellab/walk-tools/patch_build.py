import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
rep = {
r"""    w, hh = max(1, round((x1 - x0) * k)), max(1, round((y1 - y0) * k))
    out = []""":
r"""    w, hh = max(1, round((x1 - x0) * k)), max(1, round((y1 - y0) * k))
    # <name>-walk.json (optional): {"stride": s} = how far one cycle of the frames carries the villain, as a share of
    # its standing height (the planted foot's travel, measured on the frames), so the game can step without sliding
    meta = os.path.join(folder, f'{name}-walk.json')
    stride = json.load(open(meta)).get('stride') if os.path.exists(meta) else None
    out = []""",
"    return out, (w, hh)\n": "    return out, (w, hh), stride\n",
"        walks = []": "        walks, strides = [], []",
r"""            walks.append(f'  "{key}":[' + ','.join(f'"{b}"' for b in got[0]) + '],')""":
r"""            walks.append(f'  "{key}":[' + ','.join(f'"{b}"' for b in got[0]) + '],')
            if got[2]: strides.append(f'  "{key}":{got[2]},')""",
r"""              f'const {var.replace("PNG", "WALK")}={{\n' + '\n'.join(walks) + '\n};\n')""":
r"""              f'const {var.replace("PNG", "WALK")}={{\n' + '\n'.join(walks) + '\n};\n'
              f'/* How far one cycle of a frame walk carries the villain, as a share of its standing height. */\n'
              f'const {var.replace("PNG", "STRIDE")}={{\n' + '\n'.join(strides) + '\n};\n')""",
"import base64, io, os, sys": "import base64, io, json, os, sys",
}
for a, b in rep.items():
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)
open(p, 'w', encoding='utf-8', newline='\n').write(s)
print('patched', p)
