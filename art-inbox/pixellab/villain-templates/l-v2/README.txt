L TEMPLATE WALK, BONES METHOD (PixelLab test, 2026-12-20; owner's go-ahead "Yes, use bones")
APPROVED by the owner ("Looks good", 2026-12-20): B3-seed7707-head is the L master walk.
SIZE SWITCH (owner, "Yes, do both", 2026-12-20): this slim body is now the M master (resized from the owner's full-size
picture to 108 blocks: claude-made/templates/template-m-v3-blocks.png), and a new, bulkier L is to be made in ChatGPT
(art-inbox/chatgpt/template-l/prompt-template-l-big.md). This walk is the M walk as it is, not redone (owner: "wait didnt
we already make a walk for it?", 2026-12-20): the game scales walk frames to the class height, and the stride is a share
of the height, so 121 blocks vs the M template's 108 never shows.
L = SMALLER XL (owner, "lets keep it for now and make a smaller version of it the large", 2026-12-20): the L class uses the new XL master and its walk instead, so this walk
is the M walk only. (Earlier, replaced: L = BIGGER M, "Yes, bigger M": the L class uses this walk too, drawn at the L height (112 px instead
of 100). No separate L walk.)

What it is
  A 12-frame walk of the owner's approved 3/4 L template (template v2, made in ChatGPT), made by moving the template
  along computed skeletons with PixelLab animate_with_skeleton_v3, instead of having ChatGPT redraw every frame
  (its frames drifted 5 blocks up/down and 7% in height, "everything is going everywhere").
  Grey mannequin only: a TEST picture, not game art, nothing goes into the game without the owner's OK.

Pick: B3-seed7707-head/  (frames 1-12 at 1 px per art block; full-size/ = the same on the 1256 canvas, 8 px blocks,
  feet on y = 1200). Preview at Nappa's in-game pace: review/template-l-walk-bones.gif (0.34 cycles/s = 245 ms a frame,
  the figure moves 45 art px per cycle so a planted foot stays on the ground).

Steps
  1. claude-made/templates/template-l-v2-blocks.png: the template snapped to game pixels (121 blocks, fit_template.py
     kb=0.25, enclosed white gaps below the head made see-through); input/input-1px-per-block.png = that shrunk 8x onto
     160 x 160 (block (x, y) -> pixel (x - 2, y)), round trip exact. review/template-v2-game-pixels.png = 5x view.
  2. estimate_skeleton -> input/estimate.json.
  3. art-inbox/walk-spec/tools/specpose.py -> poses/ (settings in poses/settings.txt). Bone lengths kept (two-bone IK),
     body height from the planted legs' knee bends (GAIT=1): bob about 2 blocks, no crouch, feet lift at most 5 blocks,
     heel roll, planted foot slides back 45/12 = 3.75 px a frame, lean 2, legs pass each other, arms opposite the legs.
  4. animate_with_skeleton_v3, south-west, view side, description in jobs.txt. Job ids in jobs.txt.
       B1 (walk12.json) seeds 4404 and 7707: good legs and body, but the far fist hid behind the chest in frames 7-10.
       B2 (walk12b.json, far wrist 46-54) seed 7707: the far fist still melted into the far hip in frames 7-10.
       B3 (walk12c.json, far wrist 42.5-49) seed 7707: both fists show in every frame.  <- pick
     Lesson: on this template the far wrist must stay at x <= ~49 (4+ px ahead of the hip edge) or PixelLab tucks the
     fist behind the hip.
  5. walk-tools/headpaste.py ... CUTFILE=input/headcut.json ZONE=3 SPECKS=6 -> B3-seed7707-head: the template's own head
     on every frame, moved only in whole blocks ((-2, 0) or (-2, +1)); only PixelLab's slightly larger skull outline
     was taken away, no holes.

Checks on the pick
  colours 100% from the template's 6-colour palette, no half-transparent pixels; feet line row 149 (= y 1199 full size);
  planted soles move +2..+5 px a frame (mean 3.75 = stride 45 = 0.37 of the height, the spec's number); boots flat,
  heel lands first; head never redrawn.

Cost: 0.1 (skeleton) + 4 runs x 3 = 12.1 generations.
