XS TEMPLATE WALK, BONES METHOD (PixelLab test, 2026-12-20; owner: "start with the small since we can just size it down
to make the xs"). The game draws this one walk at the XS height (72 px) and the S height (82 px). Grey mannequin only:
a TEST picture, not game art; nothing goes into the game without the owner's OK.

Owner's brief for this walk: "make sure the feet stay facing out towards where the heroes would be, and it sticks with a
nice fluid, smooth motion ... The feet just need to stay in their continuity and not drift outwards at all ... There
shouldn't be any drifting of any kind."

Pick: X2-seed4404-head/ (frames 1-12 at 1 px per art block; full-size/ = template-xs-walk-0..12.png on the 1256 canvas,
8 px blocks, feet on y = 1200, frame 0 = claude-made/templates/template-xs-v2-blocks.png exactly).
Preview at Babidi's in-game pace (the XS villain that walks; speed 12): review/template-xs-walk-bones.gif, 0.63 cycles/s
= 132 ms a frame, moving 40 art px per cycle so a planted foot stays put on the lawn.

Steps (same as the approved L walk, art-inbox/pixellab/villain-templates/l-v2/README.txt)
  1. input/input-1px-per-block.png: the XS master snapped 8x smaller onto 160 x 160 (block (x, y) -> pixel (x - 2, y)).
  2. estimate_skeleton -> input/estimate.json (job ids in jobs.txt).
  3. input/headcut.json: where the head ends per column (the gap under the head, the jaw line by hand at x 59-78).
  4. specpose.py poses (settings in poses/settings.txt): the L walk's settings scaled to 108 blocks (stride 40 = 0.37 of
     the height), far arm centre 9 degrees so the far fist stays 5+ px ahead of the far hip in every frame.
  5. animate_with_skeleton_v3, south-west, side, 3 generations a run:
       X1 (walk12.json) seeds 7707, 4404: in both, the near foot landed ~4 px short of its pose in frame 1 and held still
          into frame 2 (a 2-4 px slide on the lawn); 4404 also floated that foot 1 px for frames 1-4.
       X2 (walk12b.json, NEARX=7: the near foot's travel 2 px back, nearer its standing place) seeds 7707, 4404.
          7707: near foot flat on the ground in frames 7 and 8 at the same spot (a 4 px drag as it leaves).
          4404: least slide of all four runs <- pick
  6. walk-tools/headpaste.py ... CUTFILE=input/headcut.json ZONE=3 SPECKS=6 -> X2-seed4404-head: the template's own head on
     every frame, moved only in whole blocks ((-2, +1) in frames 1-2, (-2, 0) after), no holes at the jaw.

Checks on the pick (walk-tools/slide.py: frames placed on the lawn the way the game moves them; walk-tools/soles.py)
  planted foot movement on the lawn, art px per frame (0 = stuck to the ground):
    near foot 1->2 -2, 2->3 0, 3->4 0, 4->5 0, 5->6 -1, 6->7 +1; far foot 7->8 0, 8->9 -1, 9->10 0, 10->11 0, 11->12 -1
    total 6 px over the cycle, worst 2 px (the approved L walk measures 19 px, worst 6, the same way).
  toes point left (toward the heroes) in every frame; both fists show in every frame; colours 100% the template's 6.
  Ground lines: PixelLab drew the feet 1 px high in places (near foot on row 148 instead of 149 while planted, far foot on
  146 instead of 147 in frames 9-12): about 2/3 of a screen pixel at XS size in the game; left as drawn.
Cost: 0.1 (skeleton) + 4 runs x 3 = 12.1 generations.
