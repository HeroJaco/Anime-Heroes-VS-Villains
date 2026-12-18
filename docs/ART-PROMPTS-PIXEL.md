# Pixel look roadmap: every model in the new chunky style

Started 2026-12-18. The owner remakes every model in the new chunky pixel look, the one the 9 heroes now have in the game (commit bcab324).
The owner makes all the art; Claude checks each picture and puts it in the game.

**Reminder first:** every model also needs its copyright-free twin in the same look (docs/COPYRIGHT-FREE.md). Each villain below has a twin box to tick.

## Where things stand

| Group | Done | Left |
|---|---|---|
| Heroes (the game has 9) | 9 of 9, in the game | none |
| Villains | 0 of 20 pictures | all, rounds 1-6 below |
| Hero twins (assets-free/heroes) | 0 of 9 in the new look | round 7 |
| Villain twins | none designed yet | one per villain, as each villain is done |

## The new look (measured from the 9 heroes)

- **Blocks:** every art pixel is an exact 8 x 8 block. The canvas is a multiple of 8 (1254 becomes 1256).
- **Outline:** solid black, 2 blocks (16 px) thick, all the way round, no gaps.
- **Eyes:** white eye, solid black pupil at least 2 blocks wide and 3 tall (16 x 24 px). No grey rims.
- **Hands:** 4 fingers and 1 thumb on every hand; fists show 4 knuckles and a thumb.
- **Size:** drawn on the blank template for the character's size; feet on the template's feet line.
- **Canvas:** fully transparent, no floor, shadow, text or effects.
- **Facing:** heroes face right, villains face LEFT.

**Good to know:** in a battle each block shows only about 1.6 screen pixels tall on a 1080p screen. What players really see is the outline, the eyes, the colours and the shape. Anything thinner than 2 blocks (thin lines, scratches, small dots) vanishes or turns into a blob, so make it 2 blocks thick or leave it out.

## How each model is made (4 steps)

1. **Clean picture (AI):** paste **Prompt A**, attach the 3 pictures from the character's row, and save the result as `<name>-rehaul.png`.
2. **Pixelize:** run it through the same pixelizer and settings you used for the 9 heroes (8 px blocks). Save as `<name>-pixel.png`.
3. **Fix by hand** in a pixel editor (Pixelorama, Aseprite or Lospec), with the checklist below.
4. **Send it to Claude:** Claude checks it, shows it at game size, puts it in the game and saves a commit.

Save both files in the same folder as the current picture: `assets/villains/` or `assets-free/...`. Old pictures stay where they are. Files ending in `-rehaul` or `-pixel` are never built on their own, so saving them can't break the game.

**Pixel editor tip:** shrink the picture to 12.5% with nearest neighbour, so each block becomes 1 pixel. Fix it pixel by pixel, then enlarge it to 800% with nearest neighbour.

### Step 3 checklist

- [ ] Pupils solid black, at least 2 x 3 blocks; eye whites pure white, no grey rim
- [ ] Every hand: 4 fingers + 1 thumb, readable
- [ ] Outline 2 blocks black all round, no gaps, no grey blocks in it
- [ ] No single stray blocks or blobs; thin details removed or made 2 blocks thick
- [ ] Background fully transparent (no half-see-through pixels)
- [ ] Feet on the template's feet line; looks like the current picture (same pose and colours)

## The pictures to attach

Attach these 3 for every Prompt A job:

1. **The template** for the character's size (the size reference)
2. **The style reference** for that size: a clean hero picture that pixelized well
3. **The character's current picture** (their look, colours and pose)

| Size | 1. Template | 2. Style reference | Compare the finished pixel picture with |
|---|---|---|---|
| XS | `assets/templates/body-xs.png` | `assets/heroes/chiaotzu-rehaul.png` | `assets/heroes/chiaotzu-pixel.png` |
| M | `assets/templates/body-m.png` | `assets/heroes/vegeta-overhaul-2.png` | `assets/heroes/vegeta-pixel.png` |
| L | `claude-made/templates/body-l.png` | `assets/heroes/piccolo-rehaul-2.png` | `assets/heroes/piccolo-pixel.png` |

(The L template is the resized copy in `claude-made/templates/` that Piccolo was drawn on. It has the feet on the same line as M.)

## Prompt A: clean picture on the template (paste every time)

```
Redraw the character in the attached CURRENT PICTURE as a chibi game sprite on the attached BLANK TEMPLATE.

KEEP: the character's look, colours, costume and pose from the CURRENT PICTURE. Do not add or remove anything.

SIZE: the template is a size reference only. Match its total height, head size and feet line.
The face and skull fill the template's head; hair, horns, hats, antennae and domes go ON TOP,
above the template's head line. Keep the character's own build (fat, slim, hunched and so on),
even if it differs from the template.

STYLE: match the attached STYLE REFERENCE: clean bold shapes, a solid black outline of even
thickness all the way round (about 12-16 px on this canvas), flat 2-3 tone shading, no blur,
no glow, no gradients.

EYES: clear eyes: white eye with a solid black pupil at least 16 px wide and 24 px tall.
No grey rims around the eyes.

HANDS: every hand has exactly 4 fingers and 1 thumb; fists show 4 knuckles and a thumb.
Two arms, two legs, joints bending the right way.

DETAILS: anything thin (lines on the face, scars, scouter frames, antennae, moustaches) is at
least 16 px thick, or leave it out. No tiny dots or scratches.

FACING: the character faces LEFT (three-quarter view, turned to the left).

CANVAS: same canvas size as the template, fully transparent background, no floor, no shadow,
no text, no effects or auras. Feet exactly on the template's feet line.
```

Add the character's **extra line** from the tables below at the end, if it has one.

## Prompt B: second picture of the same character (same pose)

For a picture the game swaps in place, like Zarbon's monster form or Android 19's broken palms. Attach the **new** `-rehaul.png` of the first picture, plus the current second picture.

```
Edit the first attached picture (the NEW sprite). Keep the same canvas, size, position, feet line,
pose, outline and style. Change ONLY what the second attached picture (the CURRENT version of
this state) shows differently. Same EYES, HANDS, DETAILS and CANVAS rules: solid black pupils at
least 16 x 24 px, 4 fingers + 1 thumb, nothing thinner than 16 px, transparent background.
```

Pixelize both pictures with the same settings so their blocks line up.

## Prompt P: pupils only (for a picture that is right except the eyes)

Use it the way you did for Piccolo: on the clean `-rehaul.png`, before pixelizing.

```
Edit the attached picture. Change ONLY the eyes: make each pupil a solid black shape at least
16 px wide and 24 px tall, and make the eye whites pure white with no grey rim. Do not change
anything else: same pose, size, position, colours, outline and canvas, transparent background.
```

## Prompt T: copyright-free twin of a villain

Do it after the villain's own pixel picture passes. Attach the template, the style reference and the villain's **new** `-rehaul.png`. Rules: docs/COPYRIGHT-FREE.md.

```
Design an ORIGINAL character for the same game slot as the attached CURRENT PICTURE. It is a loose
nod to that character, NOT a copy, and must not be recognisable as the same character.

KEEP: size, body type, pose, facing, personality and the general colour palette.
CHANGE: hair or head shape, the whole costume design, symbols and logos, face details. It gets
its own new name.
```
Then paste Prompt A from `SIZE:` down to the end. Save it as `assets-free/villains/<name>.png`, then pixelize it and fix it the same way (`<name>-pixel.png`).

## The rounds (in this order)

After each round, Claude puts that round in the game and saves one commit, so every round can be judged in a battle and undone.

### Round 1: the test (do this first)

| | Character | Current picture | Size | Extra line | Twin |
|---|---|---|---|---|---|
| [ ] | Frieza Soldier | `assets/villains/frieza-soldier.png` | M | `The scouter lens is at least 16 px tall.` | [ ] |

He is the first villain players meet and the most common one. Judge him in a battle before making the rest. If something looks off, change the prompt here first.

### Round 2: M villains

| | Character | Current picture | Size | Extra line | Twin |
|---|---|---|---|---|---|
| [ ] | Appule | `assets/villains/appule.png` | M | `The tall head goes above the template's head line.` | [ ] |
| [ ] | Cui | `assets/villains/cui.png` | M | | [ ] |
| [ ] | Raditz | `assets/villains/raditz.png` | M | `The long hair can spread wide; villains walk in the open lane.` | [ ] |
| [ ] | Captain Ginyu | `assets/villains/ginyu.png` | M | `The horns go above the template's head line.` | [ ] |

### Round 3: M villains with a second picture

Make the first picture with Prompt A, then the second with Prompt B.

| | Character | Current pictures | Size | Extra line | Twin |
|---|---|---|---|---|---|
| [ ] | Zarbon | `assets/villains/zarbon.png`, then `zarbon-bare.png` (monster form) | M | | [ ] |
| [ ] | Android 19 | `assets/villains/android-19.png`, then `android-19-bare.png` (broken palms) | M | `Keep his short, round build.` | [ ] |

### Round 4: L villains

| | Character | Current picture | Size | Extra line | Twin |
|---|---|---|---|---|---|
| [ ] | Nappa | `assets/villains/nappa.png` | L | | [ ] |
| [ ] | Burter | `assets/villains/burter.png` | L | `Keep his lean build, leaning forward.` | [ ] |
| [ ] | Majin Buu | `assets/villains/fat-buu.png` | L | `Keep his big, round, soft build; the template is size only.` | [ ] |

### Round 5: XS villains

| | Character | Current picture | Size | Extra line | Twin |
|---|---|---|---|---|---|
| [ ] | Saibaman | `assets/villains/saibaman.png` | XS | `Crouched lower than the template is fine.` | [ ] |
| [ ] | Cell Jr. | `assets/villains/cell-jr.png` | XS | | [ ] |
| [ ] | Babidi | `assets/villains/babidi.png` | XS | `Keep his small, hunched build.` | [ ] |

### Round 6: Frieza (boss)

Draw every form on the **M template**: the game makes each boss phase bigger by itself.

| | Picture | Current picture | How | Twin |
|---|---|---|---|---|
| [ ] | Hover pod | `assets/villains/frieza-pod.png` | No AI step: pixelize the current picture directly (step 2), then fix it (step 3). | [ ] |
| [ ] | Second form | `assets/villains/frieza-2.png` | Prompt A, M | |
| [ ] | Third form | `assets/villains/frieza-3.png` | Prompt A, M. Extra line: `The head dome goes above the template's head line.` | |
| [ ] | Final form | `assets/villains/frieza-4-chill.png` | Prompt A, M | |
| [ ] | Last stand | `assets/villains/frieza-4-distraught.png` | Prompt A, M (its own pose) | |

One twin covers the whole boss (pod and every form).

### Round 7: hero twins in the new look

The 9 twins already sit on the templates, so they skip Prompt A. Pixelize each one (step 2) and fix it (step 3); use Prompt P first if its pupils are thin. Save it next to the twin as the hero's pixel name, for example `assets-free/heroes/goku-pixel.png`.

| | Twin (slot) | Picture now | Save as |
|---|---|---|---|
| [ ] | Kairo (Goku) | `assets-free/heroes/goku-rehual.png` | `goku-pixel.png` |
| [ ] | Vexen (Vegeta) | `assets-free/heroes/vegeta-overhaul-2.png` | `vegeta-pixel.png` |
| [ ] | Tenzo (Krillin) | `assets-free/heroes/krillin-overhaul-2.png` | `krillin-pixel.png` |
| [ ] | Nova (Bulma) | `assets-free/heroes/bulma-rehual-2.png` | `bulma-pixel.png` |
| [ ] | Kyren (Tien) | `assets-free/heroes/tien-rehual.png` | `tien-pixel.png` |
| [ ] | Varok (Piccolo) | `assets-free/heroes/piccolo-rehaul-2.png` | `piccolo-pixel.png` |
| [ ] | Raiden (Gohan) | `assets-free/heroes/gohan-ss2-overhaul.png` | `gohan-ss2-pixel.png` |
| [ ] | Mochi (Chiaotzu) | `assets-free/heroes/chiaotzu-rehaul.png` | `chiaotzu-pixel.png` |
| [ ] | Bastion (Android 16) | `assets-free/heroes/android-16.png` | `android-16-pixel.png` |

## Later: new heroes

A new hero follows the same 4 steps. Two changes: replace the `FACING` line in Prompt A with `FACING: the character faces RIGHT.`, and add this line, because a hero must fit inside one tile:

```
WIDTH: the whole figure, including capes, hair and weapons, fits inside the middle 800 px of the
canvas, centred. Capes hang close to the body, arms and fists stay close in front of the chest.
```
