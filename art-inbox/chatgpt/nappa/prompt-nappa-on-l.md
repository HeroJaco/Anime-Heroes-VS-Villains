# Nappa on the large model (ChatGPT prompt, 2026-12-20)

Why: the owner wants to test Nappa on the new large model, with the template as a size reference so every large villain
stays close in size ("so it doesnt have to be strictly mapped to the template"). The large model is the XL master
(template-xl-v4) drawn smaller (112 px in the game instead of 128), so its full-size picture is the size guide.

Like Nappa's walk prompt, the owner writes the one line that describes him; the rest of the prompt only covers size,
pose, angle and format, and points to picture 1 for everything about him.

Built the way the prompts that worked were built:
- One picture to change (his own) and one picture only as a guide (the template), with "do not copy" for its body and head.
- His head keeps its size from picture 1 (an earlier XL try shrank the head when the body grew; the template's head is small).
- Face, chest, hips, knees and toes all turned the same way (his first walk had the chest facing the viewer while the legs
  walked side-on, "conflicting").
- Each arm and leg described on its own, never "like" the other one (ChatGPT copies it).
- Arms down with both fists showing, legs apart, upright: ready for the walk.

Attach two pictures, in this order (both in claude-made/send-to-chatgpt/nappa-on-l/):
1. picture-1-nappa.png: the owner's Nappa (assets/villains/nappa.png on white, colours exact).
2. picture-2-large-size-reference.webp: the large/XL template (template-xl-v4), only for size, pose and angle.
Use a new ChatGPT chat. Fill in the line in [brackets] first.

Save what comes back in art-inbox/chatgpt/nappa/. Claude checks it (height and bulk next to the template, angle, toes,
both fists, 4 fingers + thumb, pupils) and snaps it to game pixels at the L size before showing it.

```text
Picture 1 is my villain: [describe him in one line in your own words]. Redraw him standing in a new pose, at the size of picture 2.

Picture 2 is my body template for large villains. Use it only for his height, how wide and bulky he is, his pose and his angle. Do not copy its body, its muscles or its head. Everything about him comes from picture 1: his face, head, eyes, outfit, armour, colours, build and details, the thick black outline and the pixel-art look.

That means:
- Size: about as tall as picture 2, from the top of his head to the bottom of his feet, with his feet on the same line as picture 2's feet. His body about as wide as picture 2's; his shoulder pads may stick out a little past it.
- Head: as big as in picture 1, compared to his body. Do not make it smaller to match picture 2's head.
- Angle: his whole body turned three-quarter toward the left side of the picture and partly toward the viewer, like picture 2: face, chest, hips, knees and toes all turned the same way. His chest does not face the viewer.
- Pose: standing upright and relaxed, ready to walk. Not the wide squat stance of picture 1.
- Far arm (left of picture): hangs down at his side, a little behind his chest. Its fist shows beside the front of his hip.
- Near arm (right of picture): the bigger one, in front. It hangs down at his side, close to his body, with the fist beside his hip, not over his thigh.
- Legs: a gap of white background between his two legs from just below the crotch down to his feet. The near leg (right of picture) slightly in front, knees pointing left and a little toward the viewer.
- Feet: about a hip-width apart, flat on the ground, both boots pointing left. The near foot a little lower in the picture than the far one.
- Hands: loose fists with 4 fingers and 1 thumb.
- Eyes: as in picture 1, with clear dark pupils big enough to see from far away.

Anatomy: two arms and two legs. Knees and elbows bend the normal way.

Format: one square picture the same size as picture 2, him in the middle, the bottom of his feet at the same height as picture 2's feet. The same pixel-art look as picture 1: same pixel size, flat colours, the thick black outline, no blur. White background, no shadow, no ground line, no text.
```
