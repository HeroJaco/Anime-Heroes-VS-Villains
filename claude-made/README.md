# claude-made

Files Claude made from the owner's art (resized or repositioned copies, never redrawn).
Nothing here is used by the game. The originals in `assets/` are never touched.
The owner decides whether to copy anything from here into `assets/`.

| File | Made from | What changed |
|---|---|---|
| templates/body-l.png | assets/templates/body-x.png | figure shrunk to 112% of the M template (nearest-neighbour), feet on M's foot line (y = 1202), room above the head |
| templates/body-xl.png | assets/templates/body-xl.png | figure shrunk to 128% of the M template (nearest-neighbour), feet on M's foot line, a little room above the head |
| pixel-refs/<hero>-closeup.png (9 files) | assets/heroes/<hero>.png | a 420 x 420 crop around the face, on white, enlarged 2x with nearest-neighbour so the pixel size is easy to see; reference sheets to attach for ChatGPT, not game art |
| send-to-chatgpt/<n>-<twin>/ (9 folders) | assets/heroes, pixel-refs, assets-free/heroes | unchanged copies, three per folder (original, close-up, current twin), so the owner can drag one folder's files into ChatGPT per round |
| pixellab-refs/heroes/<name>.png (9), pixellab-refs/villains/<name>.png (20) | the models the game uses in assets/heroes and assets/villains | reference pictures for PixelLab (its limit is 256 x 256): cropped to the figure, shrunk with nearest-neighbour so the colours stay the original ones, see-through edges made fully on or off, centred on a 256 x 256 transparent square with the feet 4 px from the bottom |
| pixellab-refs/templates-160/body-<size>-left.png (5) | assets/templates/body-xs, body-s, body-m; templates/body-l, body-xl (above) | for the templated villain tests (2026-12-18): flipped to face left like the villains, shrunk to 1/8 (box filter, see-through edges made fully on or off) so one pixel is one 8 px art block, on a 160 x 160 transparent canvas at (0, 0). The S one is 164 px wide, so 4 px are cut off on the right (no S villains) |
| pixellab-refs/villains-160/<name>.png (20) | assets/villains/<name>.png | the villain's look reference for the same tests: cropped to the figure, shrunk (box filter) to at most 150 px tall and 156 wide, see-through edges made fully on or off, centred on a 160 x 160 transparent canvas, feet 4 px from the bottom |
| pixellab-refs/full-size/heroes/<name>.png (9), pixellab-refs/full-size/villains/<name>.png (20) | the same models | full-detail copies for PixelLab's pixel art correction (its limit is 1024 x 1024 = 1,048,576 pixels): cropped to the figure with an 8 px see-through margin, sides rounded up to multiples of 4, see-through edges made fully on or off; heroes keep every pixel; 13 big villains (Android 19, Burter, Cui, Fat Buu, Frieza 2, Frieza 3, Frieza pod, Ginyu, Nappa, Raditz, Saibaman, both Zarbons) shrunk with nearest-neighbour just enough to fit (80-98%) |
