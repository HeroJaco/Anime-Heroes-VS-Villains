# World 1 rehaul: one prompt per character, built on the blank templates

Started 2026-12-16. The owner is redrawing every World 1 character from the blank body templates in `assets/templates/`.
The template is a **size reference only** (height, head size, stance, outline, pixel size). Each character keeps their own build from the show.

## How to use

1. Paste the **shared block**, then the character's line under it.
2. Attach: the size template + that size's star model (table below) + the character's current sprite as a look reference.
3. Save test results in `assets/test/` first, so the current sprites stay in the game until the new ones are approved.

| Size | Template | Star model |
|---|---|---|
| XS | `assets/templates/body-xs.png` | `assets/villains/cell-jr.png` |
| S | `assets/templates/body-s.png` | `assets/heroes/chiaotzu.png` |
| M | `assets/templates/body-m.png` | `assets/heroes/goku.png` |
| L | `assets/templates/body-x.png` (the L template) | `assets/villains/nappa.png` |

## The test (do this first)

1. **Vegeta** (M). Check that he matches the M template's height and head size, and still looks like Vegeta.
2. **Krillin** (M). Put him next to the new Vegeta: same height, same head size, same outline and pixel size, but his own shorter-looking bald build.

If both pass, the template works and the rest can follow the same way.

## Shared block (paste first, every time)

```
Draw the character described below as a chibi pixel-art game sprite.

SIZE: use the attached BLANK TEMPLATE only as a size reference. Match its total height, head
size, foot position, outline thickness and pixel size. Use a similar ready fighting stance.
The template is NOT the body type: give the character their own build from the show, even if
it looks different from the template (fat, slim, hunched, crouched, robed and so on).

HEAD: the character's FACE AND SKULL fill the template's head shape (same size). Hair, horns,
hats, antennae, turbans and domes go ON TOP of that head, sticking up ABOVE the template's head
line, never squeezed inside it. It is fine if the character ends up taller because of them.

STYLE: match the attached STAR MODEL: chunky crisp pixels, thick dark outline, flat shading
with 2-3 tones, vibrant colours, no blur, no anti-aliasing, no gradients.
Use the character's current sprite (also attached) as the reference for their look and colours.

CANVAS: same canvas size as the template, fully TRANSPARENT background, no floor, no shadow,
no text, no effects or auras. Feet on the same line as the template's feet.
```

For heroes, add this line too (a hero must fit inside one tile; villains walk in the open lane and can be wide):
```
WIDTH: the whole figure, including capes, hair, wings and weapons, fits inside the middle
800 px of the canvas (from x = 227 to x = 1027), centred. Capes hang close to the body,
arms and fists stay close in front of the chest. Do not spread wider than that.
```
(Works for the 1254 px M and L canvases. On the 1312 px S canvas use x = 256 to x = 1056.)

For villains, add this line too:
```
FACING: mirror the template so the character faces LEFT (three-quarter view, turned to the left).
```

## Heroes (face RIGHT)

| Character | Size | Add this line |
|---|---|---|
| Bulma | M | `Bulma (DBZ): slim woman, NOT muscular, short blue hair, white tank top, red scarf, light jeans, yellow boots, fists up in a plucky stance.` |
| Goku | M | `Goku (DBZ, Cell saga look), athletic: spiky black hair with bangs, orange gi with a dark blue undershirt, blue sash, blue wristbands, dark blue boots with yellow trim. Turtle-style stance, one fist forward, confident grin.` |
| Vegeta | M | `Vegeta (DBZ, Cell saga look), compact and athletic: black hair spiking straight up with a sharp widow's peak, stern scowl, dark blue bodysuit, white Saiyan chest armor without shoulder pads, white gloves, white boots with yellow tips. Proud stance, one fist forward.` |
| Krillin | M | `Krillin (DBZ): short and stocky for an M, bald with six small dots on his forehead, no nose, orange Turtle School gi with a blue undershirt, blue sash, blue wristbands. Low determined stance, both fists up.` |
| Tien | M | `Tien (DBZ, Androids saga): tall and muscular, bald, third eye in the middle of his forehead, baggy green top and pants, red sash, red-and-green wristbands, black boots. Crane stance: one open hand forward like a blade.` |
| Gohan | S | `Teen Gohan, Super Saiyan 2 (DBZ, Cell Games): an 11-year-old kid, slim, spiky golden hair with one bang, teal eyes, angry focused look, dark purple gi with a red sash, torn sleeves, brown boots. Fists clenched low at his sides.` |
| Chiaotzu | S | `Chiaotzu (DBZ): tiny and doll-like, chalk-white skin, round red cheeks, no nose, green Crane School robe with a round kanji emblem, black cap with a red ball. Both hands raised, palms out.` |
| Piccolo | L | `Piccolo (DBZ): tall and lean, NOT bulky like the template, green Namekian with antennae, pink patches on his arms, white turban, long white cape with shoulder pads, dark purple gi with a blue sash, brown shoes. Calm stance, cape flaring.` |
| Android 16 | L | `Android 16 (DBZ): big, broad and solid, red-orange mohawk, icy blue eyes, gold hoop earrings, lime-green vest over a dark bodysuit, lime-green boots and bracers, small Red Ribbon logo. Calm stance, fists at his sides.` |

## Villains (face LEFT, add the mirror line)

| Character | Size | Add this line |
|---|---|---|
| Saibaman | XS | `Saibaman (DBZ): small green plant creature, big bulbous veiny head, beady red eyes, thin limbs and claws. Crouched low, ready to pounce (lower than the template, same width).` |
| Cell Jr. | XS | `Cell Junior (DBZ): small and wiry, light blue body with dark spots, black wings, yellow ears, pink eyes, purple joints, short horns. Fists up, cheeky grin.` |
| Babidi | XS | `Babidi (DBZ): tiny hunched old wizard, NOT muscular, wrinkled yellow skin, big bald head, large pointed ears, long white cloak with an orange collar and a big M on the front. One bony hand raised.` |
| Frieza Soldier | M | `Frieza Force soldier (DBZ): teal-skinned alien, small horns, lavender hair and moustache, green scouter, white battle armor with yellow-brown shoulder pads over a black bodysuit. Marching forward, fists ready.` |
| Appule | M | `Appule (DBZ): skinny purple alien with yellow spots, long elongated head, no nose, NO scouter, Frieza Force armor over a black bodysuit. Sneering, fists ready.` |
| Cui | M | `Cui (DBZ): indigo scaly fish-faced alien, average build, green scouter, white battle armor with yellow-brown shoulder pads over a black bodysuit, green boots. Smug stance.` |
| Cui (no armor) | M | `Same Cui, same pose, size and position, but the battle armor is gone: just his black bodysuit. Keep the scouter and green boots.` |
| Zarbon | M | `Zarbon (DBZ): slim and elegant, light green skin, golden eyes, long dark-green braid, gold headpiece and earrings, light-blue cape, battle armor, pink arm warmers, blue scouter. Confident stance.` |
| Zarbon (monster) | M | `Same position and size: Zarbon's monster form: bulky and scaly, toad-like face, swollen muscles, armor broken off, cape torn.` |
| Raditz | M | `Raditz (DBZ): tall and muscular, extremely long spiky black hair down to his legs, brown and black Saiyan armor, wrist guards, red bands on his left arm and leg, green scouter, tail around his waist. Smirking, fist raised.` |
| Captain Ginyu | M | `Captain Ginyu (DBZ): muscular purple alien, two black horns, black battle armor with yellow shoulder pads and the Ginyu Force insignia, green scouter. Dramatic Ginyu pose: one knee raised, arms flexed.` |
| Android 19 | M | `Android 19 (DBZ): short and very fat, round belly, NOT muscular, white skin, cold light-blue eyes, orange pointed hat with the Red Ribbon logo, white vest, red sash, huge baggy orange pants. Both palms out, each glowing blue.` |
| Android 19 (broken) | M | `Same Android 19, same pose, size and position, but both palms are broken and sparking: no blue glow.` |
| Nappa | L | `Nappa (DBZ): huge, bald and very muscular, thin black moustache, navy and beige Saiyan armor with big shoulder guards, green scouter. Wide bruiser stance, grinning.` |
| Burter | L | `Burter (DBZ, Ginyu Force): very tall and LEAN, not bulky, blue skin, red eyes, orange plate on his head, tube ears, black Ginyu Force armor, green scouter. Leaning far forward like a sprinter.` |
| Majin Buu | L | `Fat Majin Buu (DBZ): big, round and soft, a big belly, NOT muscular at all, pink skin, one head antenna, big grin, black vest with gold trim, purple cape, white baggy pants, gold M belt buckle, yellow gloves and boots. Arms raised, ready to body-slam.` |

## Frieza (boss)

Use the **M template** for his body. The game makes each boss phase bigger by itself, so draw every form at the M size.

| Form | Add this line |
|---|---|
| Pod | Skip the template (it's a vehicle). Use the old pod prompt in ART-PROMPTS-W1.md. |
| Second form | `Frieza second form (DBZ): tall and muscular, pink ribbed arms and legs, white chest plates with purple domes, long black horns curving up, tail. One hand raised high, menacing grin.` |
| Third form | `Frieza third form (DBZ): huge long purple dome on the back of his head, hunched forward, long pink ribbed arms, clawed hands, tail. Crouched to pounce, wicked grin.` |
| Final form | `Frieza final form (DBZ): small and sleek, slim, smooth white body, purple dome on his head and purple patches, no horns, long tail, red eyes. Arms folded, smug.` |
| Final form, serious | `Same final form, same size and position: standing tall, glaring, thin cruel smile, arms out low and wide with open palms.` |
