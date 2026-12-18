# Copyright-free models (owner's rule, 2026-12-16: mandatory)

Every character model has two versions:

| Folder | What goes in it |
|---|---|
| `assets/heroes/`, `assets/villains/` | **Base game models**: the real anime characters (World 1 = Dragon Ball Z) |
| `assets-free/heroes/`, `assets-free/villains/` | **Copyright-free models**: an original character for the same slot |

A copyright-free model is a fallback in case the anime characters ever can't be used.

## Rules for a copyright-free model

- **Same slot:** same size class (and blank template), same role, same element, a similar ready pose, so the game plays the same.
- **A recognisable nod, not a copy (owner's rule, 2026-12-17):** a fan should be able to tell who it's based on "if they think about it", but it is not that character. Like the Tailed Brute (Raditz-inspired) and Bubble Glutton (Buu-inspired) villains.
  - **Keep (updated 2026-12-17, after Tenzo):** role, personality and expression, body type and size, pose, and the original's **colour palette** (a slight hair-colour change is fine). For Goku: a cheerful martial artist in orange and blue with wild dark spiky hair.
  - **Redesign:** the costume (a new garment, not the same one recoloured), the silhouette (hair *shape*, headwear, cape/coat, armour shapes), face details (eyes, marks, scars, bandages), and the name. Remove all symbols and logos (no Capsule Corp, Red Ribbon, Turtle School or Crane kanji, scouters, Saiyan armor).
  - Keeping the palette sits closer to the original than changing it, so the redesign has to be big: every twin should still look like a new outfit and shape at a glance.
  - **Never:** the same design with only the colours swapped; a recolor alone is still the same character.
  - Not legal advice: have the set checked before a real release.
- **Same file name** as the base model, so the game can swap folders later (for example `assets-free/heroes/goku-rehual.png`).
- Same canvas, template and width rule as the base model (see ART-SPECS.md).

## Checklist

Tick a row when the copyright-free file exists. All 9 hero twins were made through the ChatGPT art relay, checked by Claude and approved by the owner on 2026-12-17; earlier tries stay in `art-inbox/assets-free/` (not used).

### Heroes

| Slot (base model) | Size | Base file | Free version |
|---|---|---|---|
| Goku | M | heroes/goku-rehual.png | [x] Kairo (placeholder name) |
| Vegeta | M | heroes/vegeta-overhaul-2.png | [x] Vexen (placeholder name) |
| Krillin | M | heroes/krillin-overhaul-2.png | [x] Tenzo (placeholder name) |
| Bulma | M | heroes/bulma-rehual-2.png | [x] Nova (placeholder name) |
| Tien | M | heroes/tien-rehual.png | [x] Kyren (placeholder name) |
| Piccolo | L | heroes/piccolo-rehaul-2.png | [x] Varok (placeholder name) |
| Gohan | S | heroes/gohan-ss2-overhaul.png | [x] Raiden (placeholder name) |
| Chiaotzu | S | heroes/chiaotzu-rehaul.png | [x] Mochi (placeholder name) |
| Android 16 | L | heroes/android-16.png | [x] Bastion (placeholder name) |

### Villains

| Slot (base model) | Size | Base file | Free version |
|---|---|---|---|
| Saibaman | XS | villains/saibaman.png | [ ] |
| Cell Jr. | XS | villains/cell-jr.png | [ ] |
| Babidi | XS | villains/babidi.png | [ ] |
| Frieza Soldier | M | villains/frieza-soldier.png | [ ] |
| Appule | M | villains/appule.png | [ ] |
| Cui (+ no armor) | M | villains/cui.png | [ ] |
| Zarbon (+ monster form) | M | villains/zarbon.png, zarbon-bare.png | [ ] |
| Raditz | M | villains/raditz.png | [ ] |
| Captain Ginyu | M | villains/ginyu.png | [ ] |
| Android 19 (+ broken) | M | villains/android-19.png, android-19-bare.png | [ ] |
| Nappa | L | villains/nappa.png | [ ] |
| Burter | L | villains/burter.png | [ ] |
| Majin Buu | L | villains/fat-buu.png | [ ] |
| Frieza (pod + 4 forms) | boss | villains/frieza-pod.png, frieza-2/3/4-chill/4-distraught.png | [ ] |

### Other art with show material

The battle board, World 1 map, menu art and loading screen also show Dragon Ball things (Capsule Corp domes, Namek, Goku on the menu). They need free versions too before a copyright-free build.

- [ ] **Studio intro** (`assets/intro.mp4`, added 2026-12-17): the waving character in the "A game by Pixel Studio 91" video looks like an anime character (white spiky hair, blindfold). It needs a free version: the same 3 s video with an original mascot, same file name in `assets-free/`.
