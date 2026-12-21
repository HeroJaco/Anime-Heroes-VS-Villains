# Nappa's walk on the large model (ChatGPT prompt, 2026-12-20)

His new standing model: nappa-on-l-v1 (pasted).webp (made in ChatGPT with prompt-nappa-on-l.md; owner: "it made this
which looks good"). Checked against the large template on the same canvas (nappa-vs-large-template.png): 3% taller and
7% narrower than the template, head kept big, chest, knees and toes turned left, legs apart, both fists showing.

Why this way, not one ChatGPT walk sheet: when ChatGPT drew a whole walk itself (template-l/prompt-walk-v4.md), the
frames drifted up and down and changed size ("looks very bad. everything is going everywhere"). The walk that worked
was the bones walk (PixelLab moving the grey template along computed skeletons): feet stuck to the ground, nothing
changed size. So ChatGPT does not invent the motion here. Each message gives it ONE frame of the large template's
bones walk and asks it to redraw that frame as him: same pose, same place, same size. The motion and the foot
positions come from the template walk, his look from his standing model.

Before any of this: the large template's walk has to exist. The large model is the XL master (template-xl-v4) drawn
smaller, so one bones walk of template-xl-v4 serves both sizes (12 grey frames, made by Claude in
art-inbox/pixellab/villain-templates/xl-v4/, about 12 PixelLab generations, needs the owner's go-ahead).
DONE 2026-12-20 and APPROVED ("Looks good, go"; owner: "okay wait we need to make the template walk first thats right"): run L2-seed4404, planted
feet slide 15 px over the cycle, worst 3 px in one frame (xl-v4/README.txt). template-walk-01..12.png are in the attach
folder: 9 px per art block on a white 1254 canvas, so the template stands the same height (about 1233 px) and on the same
feet line (row 1246) as his standing picture, and "same size and place as picture 2" asks for nothing that fights it.

Attach in every message (claude-made/send-to-chatgpt/nappa-walk/, once the frames exist):
1. picture-1-nappa-standing.webp: his new standing model, every time (the original goes with every job).
2. template-walk-NN.png: the template walk frame for that message (01 to 12, in order).
Use one new ChatGPT chat for all 12 frames: message 1 for frame 01, then the short follow-up for frames 02-12.
Fill in the line in [brackets] first, the same line as for his standing model.

Save each picture as art-inbox/chatgpt/nappa/walk/frame-01.png ... frame-12.png.

What Claude does with them (editing and fitting the owner's pictures only): snap every frame to 8 px game pixels with
his own colours, paste his standing head back on every frame (moved only in whole blocks, so his face never shimmers),
line each frame's planted foot up with the template frame (whole-pixel moves), measure foot slide on the lawn
(walk-tools/slide.py, 0 = stuck), and show one GIF at his in-game pace.
READY 2026-12-20: art-inbox/pixellab/walk-tools/chatgpt_snap.py snaps a picture on the template frames' 9 px grid onto the
game canvas (each block = the colour covering most of its cell; white background removed). Tested on the template's own
exported frames: the standing frame round-trips exactly, the walk frames too except a few un-outlined gaps PixelLab left.
His standing picture is snapped: claude-made/nappa-large/nappa-large-standing.png (138 blocks tall, template 137). Weak
spot: at this size his thin face lines merge (brows, forehead V, the visible eye's pupil). Since his standing head is pasted
on every frame, a fix there (e.g. a solid pupil, the pupils rule) would carry to all 12 frames; ask the owner first.

## Message 1 (frame 01)

```text
Picture 1 is my villain, standing: [describe him in one line in your own words]. Picture 2 is one frame of a walk cycle of my grey body template for large villains, walking to the left.

Redraw picture 2 as him. Copy the pose from picture 2 and everything else from picture 1.

POSE AND PLACE (from picture 2, exactly)
- Same pose: where each foot is, how high each foot is lifted, where each knee and elbow is, and how far each arm swings.
- The bottoms of his feet are exactly where picture 2's feet are. This matters most: the feet must not move, slide or change size.
- Same size and place in the picture as picture 2's body: do not move, tilt, shrink or grow him.
- Same angle as picture 2: his whole body turned three-quarter toward the left side of the picture and partly toward the viewer. Face, chest, hips, knees and toes all turned the same way. Both boots point left.
- The near arm and near leg (right side of the picture) are in front. The far arm and far leg (left side of the picture) are behind his body where they overlap it, but the far fist always shows.

LOOK (from picture 1, exactly)
- His head, face, eyes, scouter, armour, belt, wristbands, boots, colours and build are exactly as in picture 1. Do not change any detail.
- His head is as big as in picture 1 (bigger than picture 2's head), sitting on his neck where picture 2's head sits.
- The same pixel-art look as picture 1: same pixel size, flat colours, the thick black outline, no blur.

ANATOMY
- Two arms and two legs, the same length and thickness as in picture 1. Knees and elbows bend the normal way.
- Each hand is a loose fist with 4 fingers and 1 thumb.
- A foot that is on the ground is flat; it is never on tiptoe.

FORMAT
- One picture, the same size as picture 2, white background, no shadow, no ground line, no text.
```

## Messages 2 to 12 (frames 02-12)

```text
Same rules, next frame. Picture 1 is him standing again, and picture 2 is the next frame of the same walk. Redraw picture 2 as him: copy its pose, its feet and its place exactly. Keep his head, face, armour and colours exactly the same as in picture 1 and in your last picture; only the pose changes. Same size as picture 2, white background.
```

## Check of the first try (2026-12-20, walk/nappa 1.png ... nappa 12.png)

Snapped with walk-tools/chatgpt_snap.py into claude-made/nappa-large/walk-raw/ (+ walk-raw-1px/), raw GIF
claude-made/nappa-large/review/nappa-walk-raw.gif (his drawn heads, not yet pasted).
Good: every boot points left; the toes of each planted foot stay within 1 px on the lawn (near foot frames 1-7, far foot
7-12); 135-137 blocks tall like the template; his look stays the same.
To fix:
- Far fist hidden behind his thigh in frames 7, 8, 9 (mostly in 5): only the wristband shows.
- Head leans forward in frames 7-11: about 6 blocks ahead of the template's head (frames 1-6 and 12 within 2-3), so it
  jumps forward at 6->7 and back 7.5 blocks at 11->12, a nod each step.
- Frame 12: his near foot is already down on the ground; in the template it is still 2 blocks up and lands in frame 1,
  so it would slide about 6 px when the next step starts.

Redo message (same chat; attach picture 1 and that frame's template-walk-NN.png again):

```text
Redo frame [NN]. Keep him exactly the same, and fix this:
- His head is straight up above his chest, in the same place as picture 2's head. He does not lean his head forward.
- Both fists show. His far fist (left side of the picture) is in front of his thigh, where picture 2's far fist is, not hidden behind his leg.
- [frame 12 only] His near foot (right side of the picture) is still lifted a little off the ground, like in picture 2. It has not landed yet.
Same size and place as picture 2, white background.
```
