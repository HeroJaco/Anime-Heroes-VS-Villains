LARGE TEMPLATE WALK, BONES METHOD (PixelLab test, 2026-12-20). The XL master (template-xl-v4, 137 blocks tall) walking.
One walk serves two sizes: the game draws it at the XL height (128 px) and the L height (112 px), because the L master is
the XL master drawn smaller (owner, 2026-12-20: "lets keep it for now and make a smaller version of it the large").
Owner's go-ahead for this walk: "okay wait we need to make the template walk first thats right" (first step of Nappa's
walk on the large model, art-inbox/chatgpt/nappa/prompt-nappa-walk.md). Grey mannequin only: a TEST picture, not game
art; nothing goes into the game without the owner's OK.

Owner's brief for every walk: feet facing the heroes (left), fluid and smooth, "There shouldn't be any drifting of any kind."

Pick: L2-seed4404-head/ (frames 1-12 at 1 px per art block; full-size/ = template-large-walk-0..12.png on the 1256
canvas, 8 px blocks, feet on y = 1200, frame 0 = claude-made/templates/template-xl-v4-blocks.png exactly).
Preview at Nappa's in-game pace (speed 10, drawn at the L height): review/template-large-walk-bones.gif, 0.44 cycles/s
= 189 ms a frame, moving 46 art px per cycle so a planted foot stays put on the lawn.

Steps (same as the XS walk, ../xs-v2/README.txt)
  1. input/input-1px-per-block.png: the XL master snapped 8x smaller onto 160 x 160 (block (x, y) -> pixel (x - 2, y)).
  2. estimate_skeleton -> input/estimate.json (job ids in jobs.txt).
  3. input/headcut.json: where the head ends per column, the jaw line read by hand (review/headcut-check.png).
  4. specpose.py poses (settings and reasons in poses/settings.txt): stride 46 = 0.336 of the height (a little shorter
     than the M walk's 0.37, for the heavy body), feet on two tracks 20 px apart, far fist always ahead of the far hip.
  5. animate_with_skeleton_v3, south-west, side, 3 generations a run:
       L1 (walk12.json) seeds 7707, 4404: in both, the foot leaving the ground stayed flat on it for 2 frames and slid
          3-6 px with the body (total 31 and 30 px over the cycle). Sheet: review/l1-both.png.
       L2 (walk12b.json: LIFT 7, HEEL 2.5, a clearer heel rise and lift) seeds 7707, 4404.
          7707: the near foot still dragged 6 px as it left (total 29 px).
          4404: least slide of all four runs <- pick (sheet review/l2-4404.png)
  6. walk-tools/headpaste.py ... CUTFILE=input/headcut.json ZONE=3 SPECKS=6 -> L2-seed4404-head: the template's own head
     on every frame, moved only in whole blocks ((-3, 0) in most frames, (-3, -1) in frame 4, (-3, +1) in frames 7-9),
     matches 83-96%, no holes at the jaw (review/l2-4404-neck-check.png; no new enclosed holes anywhere).

Checks on the pick (walk-tools/slide.py: frames placed on the lawn the way the game moves them)
  planted foot movement on the lawn, art px per frame (0 = stuck to the ground):
    near foot 1->2 0, 2->3 -1, 3->4 +1, 4->5 -1, 5->6 -1, 6->7 -3
    far foot  1->2 0, 7->8 0, 8->9 -1, 9->10 +1, 10->11 -2, 11->12 -2, 12->1 -2
    total 15 px over the cycle, worst 3 px in one frame (the approved M walk measures 19 px, worst 6; the XS walk 14,
    worst 4, the same way). At the L height one art px is 0.82 screen px, so the worst step is about 2.5 screen px.
  toes point left (toward the heroes) in every frame; both fists show in every frame; colours 100% the template's 6;
  no half-transparent pixels.
  Ground lines: the far foot plants on row 147 (its own track, 2 rows above the near track's 149), as posed.

For ChatGPT (Nappa's walk, art-inbox/chatgpt/nappa/prompt-nappa-walk.md): claude-made/send-to-chatgpt/nappa-walk/
template-walk-01..12.png = frames 1-12 at 9 px per art block on a white 1254 x 1254 canvas, placed so the standing frame
(frame 0) would stand 1233 px tall with its feet on row 1246, the same height and feet line as his standing picture
(picture-1-nappa-standing.webp: 1238 px tall, feet on row 1246). Reference pictures only, not game art.

Cost: 0.1 (skeleton) + 4 runs x 3 = 12.1 generations.

APPROVED by the owner (2026-12-20, after the GIF at Nappa's pace): "Looks good, go". L2-seed4404-head is the large
master walk (L and XL), and the go-ahead to start Nappa's frames in ChatGPT with art-inbox/chatgpt/nappa/prompt-nappa-walk.md.
