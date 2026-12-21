# Walk spec: size L (draft 1, 2026-12-19)

The numbers every L walk is drawn to, checked against and played at. Size L = heavy villains (Nappa first).
Heights are the standing height of the body; 1 block = one 8 px art pixel. An L body is about 131 blocks tall,
and in battle one block is about one screen pixel (Nappa stands 132.6 px tall and walks 16.6 px a second).

Status: DRAFT 2. Targets updated 2026-12-19 for the owner's notes (section 6): a calm, casual walk, not a stomp.
The ChatGPT prompts that draw to it are in art-inbox/chatgpt/template-l/prompt-walk-v4.md.

L MASTER WALK APPROVED by the owner ("Looks good", 2026-12-20): 12 frames made with the bones method (PixelLab skeleton
animation of the template, poses from art-inbox/walk-spec/tools/specpose.py), not with ChatGPT: art-inbox/pixellab/villain-templates/
l-v2/B3-seed7707-head/ (full-size/ = 1256 canvas, feet on y = 1200), settings and lessons in that folder's README.txt. Measured:
stride 0.37, bob about 2 blocks (the body height comes from the legs; a 6-block bob forced a crouch on these short legs),
feet lift 5 blocks at most, both fists in every frame.

SIZE SWITCH (owner, 2026-12-20): the approved L template and walk above become the M master (resized to 108 blocks,
claude-made/templates/template-m-v3-blocks.png; the walk serves the M as it is, since the game scales frames to the class height). A new, bulkier L is being made
(art-inbox/chatgpt/template-l/prompt-template-l-big.md). The walk numbers in this spec still hold as a share of height.

L = SMALLER XL (owner, "lets keep it for now and make a smaller version of it the large", 2026-12-20): the L class now uses the new XL master
(claude-made/templates/template-xl-v4-blocks.png) and its walk, drawn at the L height (112 px instead of 128), like the S uses
the XS master. This replaces the "bigger M" choice below.

EARLIER, REPLACED: L = BIGGER M (owner, "Yes, bigger M", 2026-12-20): the L class uses the M master and this same walk, drawn at the L
height (112 px instead of 100), like the S uses the XS master. No separate L walk. The bulky L master
(claude-made/templates/template-l-v3-blocks.png) is kept, but not used for a walk. Fits the lean L villains (Burter, Frieza's
3rd form); Nappa has his own walk in the game, and Fat Buu is set aside for a redesign (a heavier walk can be looked at then).

## 1. What we measured

| | Our L template walk (ChatGPT, `art-inbox/chatgpt/template-l/new 1.png`) | PvZ basic zombie (GIF) | Real person, normal walk (about) |
|---|---|---|---|
| Frames per cycle | 8 | 46 | - |
| Pictures per second | about 2.7 at its natural pace; the game forces 4 | about 14 (70 ms each) | - |
| One cycle takes | 2.9 s natural, the game plays it in 2 s | 3.2 s | about 1.1 s |
| Body bob (top of head, up and down) | 2 blocks = 1.5% of height | 9.5% of height | about 3% |
| Planted foot | slides back an even 6 blocks a frame (good) | stays perfectly still while planted; the game moves the zombie in step with its feet | - |
| Stride (ground covered per cycle) | 48 blocks = 0.37 x height | - | about 0.8 x height |
| Lifted foot clears the ground by | 3-5 blocks (about 3%) | small, a shuffle | small |
| Hand swing, front to back | left-of-picture hand 8 blocks (6%), right 5 blocks (4%) | arms hang forward, little swing | about 15-25% |
| Forward lean | none | strong | slight |
| Head and chest between frames | redrawn a little each frame (shimmer) | identical, only moved | - |

What that means for the game today (Nappa's speed, this walk):
- Its natural pace is 0.34 cycles a second, so 8 frames give only about 2.7 pictures a second.
- The game never plays a walk slower than 0.5 cycles a second (WALK_CAD in js/game.js), so it plays this
  walk at 4 pictures a second and the drawn foot slides back faster than the ground moves: the feet skate
  about 2 px every frame, on top of the glide between frames.
- A 2-block bob is a 2-pixel wiggle in battle: too small to see.

## 2. Target for L (starting values, owner to set)

| | Target | In L blocks |
|---|---|---|
| Frames per cycle | 12: 8 key frames first, then 4 in-betweens (after each Down and each Up frame) | - |
| Stride (ground per cycle) | 0.37 x height, as the current walk (its legs already look smooth) | 48 |
| Pace at Nappa's speed | 0.34 cycles a second | 8 frames = 2.7 pictures a second, 12 = 4.1 |
| Planted foot | slides back the same amount every frame (stride / frames), feet never skate | 6 a frame (8 frames), 4 (12 frames) |
| Body bob | 4.5% of height: head top 3, 6, 2, 0 blocks below standing at contact, down, passing, up | 6 |
| Forward lean | 2% of height at the head, the same in every frame | about 3 |
| Near hand swing (right of picture) | 14% of height front to back, eased at the ends | about 18 |
| Far hand swing (left of picture) | 10% of height | about 13 |
| Lifted foot | 4.5% of height at most, gliding low (no high knees, no stamp), never on tiptoe | 6 |
| Feet | flat whenever they touch the ground; legs pass each other; the far leg behind the near one | - |
| Head and chest | the same pixels in every frame, moved only by the bob and lean, in whole blocks | - |

## 3. Pose for each frame (8-frame version; the 12- and 16-frame versions add in-betweens)

| Frame | Legs | Arms | Body |
|---|---|---|---|
| 1 | near leg forward, far leg back, both feet flat: widest step | far arm forward, near arm back: widest swing | middle |
| 2 | weight on the near leg, knee bent; far foot lifts behind | arms moving toward the middle | lowest |
| 3 | near leg under the body; far leg passes it, foot lifted | both hang straight down | middle |
| 4 | far leg reaches forward past the near leg | near arm forward, far arm back | highest |
| 5-8 | frames 1-4 with sides swapped; 8 leads back into 1 | same, swapped | same |

## 4. Checks every frame must pass (code, before the owner sees it)

- Height and head size within 1 block of the standing picture (not counting the bob).
- Planted foot slide even: within 1 block of stride / frames, every frame.
- Bob within 1 block of the target curve; lean within 1 block.
- Hand paths smooth: no jump bigger than the frames around it.
- Feet flat on the ground line when planted; no tiptoe.
- Head and chest: no pixel changes apart from the whole-block bob and lean.
- Colours: only the model's own; black outline intact; on the 8 px grid.

## 5. Game side (step 3, code only)

- Feet that stick: move the villain forward by exactly the planted foot's slide each frame, so the foot stays
  put on the lawn, instead of gliding at a constant speed.
- Play the walk at its own pace from the stride, with no 0.5 floor for frame walks that are drawn to this spec.

## 6. Look and feel (owner, 2026-12-19)

- Three-quarter view like Trolls vs Vikings: the whole body (face, chest, hips, knees, toes) turned toward the left
  and partly toward the viewer. Both eyes and the whole mouth show; the far side of the face does not.
- Toes point at the heroes (left) in every frame.
- A calm, casual walk: low foot lift, soft heel landing that rolls flat, no stomping. Fiercer villains can get a
  heavier version later, per villain.
- Human anatomy first: limbs keep their length, knees and elbows bend the right way, hands 4 fingers + thumb.
- Arms in three-quarter view: the near arm (right of picture) is bigger and crosses in front of the hip when forward,
  never down over the thigh; the far arm (left of picture) comes out in front of the chest when forward and only
  goes back as far as the edge of the hip, so it always shows.
