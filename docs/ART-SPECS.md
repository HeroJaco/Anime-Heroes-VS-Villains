# Art specs

Exact specs for art the owner makes. Claude never makes art (see CLAUDE.md, "ART IS LOCKED"); it only writes code that lines things up with these images.

All coordinates are in **game pixels**: the battle canvas is **1280 x 720**, with (0, 0) at the top-left corner.

---

## Current layout (use this for new worlds)

The final World 1 board changed the layout below to a PvZ 2-style one: the lawn fills most of the screen (about y 203 to 708 in game pixels) with nearly square tiles (about 105 x 103), and the six hero cards sit in a **column on the left**. The exact measured positions are in `js/game.js` (`GRID_W1` and `HUD_ART`). New worlds should copy that board's layout: same lawn area, same frames in the same places.

The original board spec is further down, under "World 1 board", for reference.

## Main menu: roadmap step 1.9

The screen that shows after the loading screen, like PvZ's main menu: big signs for each game mode, with one hero posed on the side. It needs **three images**. Everything else on the menu (hover glow, "Coming soon" ribbons, the gem and token counters, the Team and Traits buttons) is done in code, without changing your art.

### The three files

| File | What | Size | Background |
|---|---|---|---|
| `assets/menu-bg.png` | The menu scene | 16:9, ideally 1280 x 720 (1672 x 941 from ChatGPT is fine too) | Full picture, no transparency |
| `assets/menu-signs.png` | All 5 mode signs on one sheet | Any size, signs about 2.5 to 3.5 times wider than tall | **Transparent** |
| `assets/menu-hero.png` | The featured hero, full body | About 2:3 tall (for example 1024 x 1536) | **Transparent** |

Why separate files: the signs have to be clickable and light up on hover, and the featured hero has to change each update by editing one line in the code. If any of them were painted into the background, it couldn't do that.

The signs come as **one sheet** so all five match in style. The game cuts each sign out of the sheet with crop boxes in code (like the yen bundle). Claude measures them and never edits the file.

### Where things go (game pixels, 1280 x 720)

```
 x:0          520 700                         1240
   +-------------+--------------------------------+  y 0
   |             |  [ game title logo ]           |
   |   featured  |  (in the background art)       |  y 140
   |    hero     |  [        LEGACY        ]      |  y 160-300   big sign
   |  (stands    |  [ ROGUELIKE ] [ SUMMON  ]     |  y 320-430
   |   here,     |  [ INFINITE  ] [CHALLENGES]    |  y 450-560
   |  facing     |                                |
   |   right)    |  team / traits / gems (code)   |  y 600-700
   +-------------+--------------------------------+  y 720
```

- **Featured hero:** stands in the left part, about x 40 to 500, feet near y 690. It's shown about 520 game pixels tall.
- **Logo:** painted into the background, top right (about x 700 to 1240, y 20 to 140). Reusing the loading screen's "Anime Heroes vs. Villains" logo style is ideal.
- **Signs:** the right side, x 720 to 1220. Legacy is shown about 500 x 140; the other four about 240 x 110 each.
- **Bottom right strip (y 600 to 700):** leave it calm and plain. The code puts small buttons and counters there.

### What each image shows

**Background (`menu-bg.png`)**

- The same world as the loading screen: a Japanese shrine courtyard or castle grounds at sunset, with a pagoda, cherry blossom trees, falling petals and a soft pink-orange sky. Same pixel-art style and palette.
- **The left part is open ground** where the hero will stand, with nothing tall in the way.
- **The right part is calm:** sky, distant trees, low walls. No characters, no signs, no buttons and no text except the logo. The signs are laid over this area, so busy detail there would fight with them.

**Signs (`menu-signs.png`)**

- Five wooden signs in the same chibi pixel-art style: thick wooden planks with a dark outline and small sakura or rope details. Bold, clear pixel lettering, readable from far away.
- They say: **LEGACY**, **ROGUELIKE**, **SUMMON**, **INFINITE**, **CHALLENGES**.
- **LEGACY is the big one.** It's the main story mode, so it's the widest and the most decorated (gold trim, for example).
- Each sign on its own with transparent space between them. They must not touch.
- Front view, flat, no shadow (the game adds the glow). No "coming soon" on any sign: the code adds that ribbon to modes that aren't built yet, and removes it when they are.

**Featured hero (`menu-hero.png`)**

- One hero, full body, in a big confident pose, **facing right** (toward the signs). Same chibi pixel art and dark outline as the battle sprites, just much bigger.
- **For now:** a World 1 (Dragon Ball-style) hero, since that's the world being built. Each update can swap in the newest world's star with a new file. The code reads one data field (`MENU.hero`), so a new world just means a new picture.
- Feet at the bottom edge of the image, with a little transparent space around the rest.

### Prompts for ChatGPT

Background:

```
Make a pixel-art game menu background, 16:9 (1280 x 720), crisp pixel art with no blur.

Scene: a Japanese shrine courtyard at sunset, the same world as an anime pixel-art game: a pagoda, cherry blossom trees, falling sakura petals, soft pink and orange sky, stone path, low wooden walls. Vibrant palette, dark outlines, chibi anime pixel-art style.

Layout rules:
- The LEFT 40% is open, flat ground where a large character will later be placed: keep it free of tall objects.
- The RIGHT 60% is calm and simple (sky, distant trees, low walls): signs and buttons will be placed over it later.
- At the top right, the game logo "ANIME HEROES vs. VILLAINS" in big colorful pixel letters (blue HEROES, red VILLAINS, small "vs." between).
- No characters, no signs, no buttons, no other text.
```

Signs:

```
Make a sprite sheet of 5 pixel-art wooden menu signs on a TRANSPARENT background. Crisp pixel art, no blur, no gradients, dark purple-black outline.

Each sign is a thick wooden plank with small cherry-blossom and rope details, front view, flat, no shadow, with bold clear pixel lettering:
1. "LEGACY": the biggest and widest sign, with gold trim (main story mode)
2. "ROGUELIKE"
3. "SUMMON"
4. "INFINITE"
5. "CHALLENGES"

Signs 2-5 are the same size as each other. Each sign is about 3 times wider than tall. Put them apart with empty transparent space between them; they must not touch or overlap. No background, no ground, no extra text.
```

Featured hero:

```
Make a single pixel-art character on a TRANSPARENT background, tall image (2:3).

Character: [describe your World 1 hero here], full body, big confident battle pose, FACING RIGHT. Chibi anime pixel-art style, crisp pixels (no blur, no anti-aliasing), dark outline, vibrant palette. Feet touch the bottom edge of the image. No background, no ground, no shadow, no text.
```

If ChatGPT gives the signs or the hero a solid background instead of a transparent one, ask it again for a transparent PNG. The game needs the transparency, and Claude won't edit the image to remove a background.

### When you send them

Put the three files in `assets/` and say so. Claude then builds step 1.9, code only: it lays the signs and hero over the background, makes the signs clickable with a hover glow, adds "Coming soon" to modes that aren't built yet, and keeps the old Team, Summon and Traits screens reachable. If your images come out a different size or shape, that's fine: Claude measures them and fits the layout to them.

---

## Menus: world and level select, and summon (prompt list)

Art for the next menus, after studying Anime Pixel Defense, Anime Pixel Legends, Universal Tower Defense and the owner's summon screenshot. Use them for ideas, not as a copy: these menus keep **our** look (dusk shrine, cherry blossoms, wooden signs, gold trim), matching `menu-bg.png` and `menu-signs.png`.

**The approach: art pieces, with the code building the screens.** All text (names, numbers, odds, button labels) is written by the code in the pixel font, so **no prompt asks for text**. That way one frame works for every hero, world and banner, and a new world needs very little new art. The code also builds things that are plain data: odds lists, pity bars and stars.

### What we took from the videos (the code will do these)

- **One colour per screen:** each screen has a dark panel with a title plaque in its own colour (Legacy = gold, Summon = purple, Team = teal).
- **Story select:** a list of world cards on the left (picture, name, CLEAR stamp, 3 stars). A big preview of the chosen world sits on the right, with level nodes 1 → 2 → 3 joined by dots, Normal/Hard, the enemy type and a loot box. A big green PLAY button is at the bottom.
- **Summon banner:**
  - Banner tabs along the top (World 1, World 2, Standard).
  - The featured heroes standing on lit pedestals, each with a name plate, rarity and odds.
  - A secret hero shown as a silhouette with "???".
  - A side column with odds in rarity colours and the pity counter ("Mythic pity 72 / 100").
  - Big Summon ×1 and ×10 buttons with their cost.
- **Summon reveal:** heroes come out one at a time on a dark screen: a framed card with the hero, name, rarity stars and "NEW!" (or "+1 STAR" for a duplicate). It shows a "3 / 10" counter, "tap for next" and a Skip button.
- **After-level screen** (later): each hero's damage as coloured bars.

### Paste this style block at the start of every prompt

Attach `assets/menu-bg.png` and `assets/menu-signs.png` as style references each time.

```
Style: match the attached images exactly. Chibi anime pixel art, crisp square pixels (no blur, no anti-aliasing, no smooth gradients), thick dark purple-black outlines, warm dusk palette (pink, orange, purple), dark lacquered wood with gold trim and small cherry-blossom details. Japanese shrine theme. NO TEXT, NO LETTERS, NO NUMBERS anywhere in the image.
```

### The files, in order of need

| # | File | What | Background |
|---|---|---|---|
| 1 | `assets/ui-kit.png` | Panel frame, title plaque, tabs, buttons, close button | Transparent |
| 2 | `assets/ui-icons.png` | Gem, reroll token, stars, lock, boss skull, CLEAR stamp, hourglass | Transparent |
| 3 | `assets/rarity-frames.png` | Hero card frames for Rare, Epic, Mythic | Transparent |
| 4 | `assets/legacy-bg.png` | Background of the world and level select screen | Full picture, 16:9 |
| 5 | `assets/world1-map.png` | World 1 Legacy map: a path with 6 level clearings and a boss arena | Full picture, 16:9 |
| 6 | `assets/level-nodes.png` | Level node markers: locked, open, cleared, boss | Transparent |
| 7 | `assets/summon-bg.png` | Summon shrine background | Full picture, 16:9 |
| 8 | `assets/summon-pedestal.png` | One lit pedestal that a hero stands on | Transparent |
| 9 | `assets/summon-seals.png` | Summon seals, closed and bursting, in the three rarity colours | Transparent |

**Not needed as art:**
- **World cards:** the code uses a crop of each world's board (`world1-board.png`) as the card picture.
- **Hero portraits:** the hero sprites already exist.

Rarity colours, for every prompt that mentions them: **Rare = blue #5fa8e8, Epic = purple #b36bff, Mythic = gold #ffc93c.**

### 1. UI kit: `assets/ui-kit.png`

```
[style block]

Make a pixel-art UI sprite sheet on a TRANSPARENT background, 1536 x 1024. Every piece is separate with empty transparent space around it; nothing touches.

1. A large empty window panel: dark navy-purple inside, a thick dark-lacquered-wood border with gold trim, a small cherry-blossom ornament in each corner. The middle is PLAIN and EMPTY (flat dark color, no pattern) so it can stretch.
2. An empty title plaque that sits on top of a window: a wide gold-and-wood nameplate with rope tassels on each side, blank middle.
3. A tab, two versions side by side: "on" (bright gold, raised) and "off" (dark wood, pressed down). Blank.
4. Four wide blank buttons, same shape: green, gold, red, blue. Chunky, beveled, with a 1-pixel light highlight on top and a darker bottom edge.
5. A small round red close button with a white X shape (a symbol, not a letter).
6. A small square empty slot frame (wood with gold corners) for an item or hero icon.
```

### 2. Icons: `assets/ui-icons.png`

```
[style block]

Make a pixel-art icon sheet on a TRANSPARENT background, 1536 x 1024. Each icon about the same size, separate, with transparent space between them. Single icons only, no frames behind them:
1. A blue diamond gem.
2. A reroll token: a round gold coin with a die face on it.
3. A star, filled gold.
4. The same star, empty (dark outline only).
5. A padlock (locked).
6. A red skull-and-crown boss emblem.
7. A round red ink stamp mark like a Japanese hanko seal, with an empty middle (used for "cleared").
8. An hourglass.
9. A cherry blossom flower.
```

### 3. Rarity card frames: `assets/rarity-frames.png`

```
[style block]

Make a pixel-art sprite sheet on a TRANSPARENT background, 1536 x 1024: three tall empty character card frames side by side, same size and shape (portrait, about 2:3), with a big EMPTY transparent window in the middle where a character will be placed, and an empty name strip at the bottom.
1. Rare: blue (#5fa8e8) frame, simple.
2. Epic: purple (#b36bff) frame, a little more ornate, small sparkles.
3. Mythic: gold (#ffc93c) frame, the most ornate, rainbow-sparkle gems in the corners, small cherry blossoms.
No characters, no text.
```

### 4. World select background: `assets/legacy-bg.png`

```
[style block]

Make a 16:9 pixel-art background (1280 x 720) for a "choose your world" story screen: the inside of a shrine library at dusk. Paper sliding doors, warm lanterns, shelves of scrolls, a few cherry blossom petals drifting in. Calm and slightly blurred-looking through simple shapes and soft lighting (still crisp pixels), darker toward the edges. The whole middle is quiet and uncluttered because menu panels will cover it. No characters, no text.
```

### 5. World 1 Legacy map: `assets/world1-map.png`

World 1's Legacy screen (roadmap step 2.3) uses this instead of a plain list: you see the whole world, and the code puts a node marker on each clearing.

```
[style block, but the palette is World 1's: use the attached world1-board.png as the main reference for the planet's colors]

Make a 16:9 pixel-art map (1280 x 720) of an alien planet seen from a high, tilted top-down camera, like a game's world map. Same planet, ground and colors as the attached battle board. A winding dirt path starts at the bottom left and snakes to the top right. Along the path are 6 small round flat clearings, evenly spaced (where level markers will go), and at the end, top right, one bigger round arena with a dark, ominous feel (the boss). Small details along the way: rocks, odd trees, a dome house near the start. No characters, no markers, no text.
```

When it's in, tell Claude where the 6 clearings and the arena are, or Claude will measure them.

### 6. Level nodes: `assets/level-nodes.png`

```
[style block]

Make a pixel-art sprite sheet on a TRANSPARENT background, 1536 x 1024: round level markers for a world map, all the same size, separate with space between them. Seen from a slightly tilted top-down camera (round stone discs on the ground).
1. Locked: grey stone disc, dull, with a small padlock.
2. Open: stone disc with a glowing gold ring around the edge.
3. Cleared: stone disc with a gold ring and a small red hanko seal mark in the middle.
4. Boss: a bigger disc, dark red, with a skull-and-crown emblem, glowing red ring.
No text, no numbers (the game writes the level number).
```

### 7. Summon background: `assets/summon-bg.png`

```
[style block]

Make a 16:9 pixel-art background (1280 x 720) for a gacha summon screen: a sacred shrine hall at night. In the center of the floor, a large stone summoning circle with faint glowing purple runes (symbols only, no letters). Behind it, a big torii gate framing a starry purple-pink sky. Paper lanterns, falling cherry petals. The lower middle (the floor around the circle) is open and flat: 4 pedestals with heroes will be placed there. Keep the left and right edges darker and calm (panels go there). No characters, no text.
```

### 8. Summon pedestal: `assets/summon-pedestal.png`

```
[style block]

Make one pixel-art sprite on a TRANSPARENT background, 512 x 512: a short round stone pedestal with gold trim, seen from a slightly high front angle, with a soft column of light rising from its top (fading to transparent toward the top). A character will stand on it. No character, no text, no shadow under it.
```

### 9. Summon seals: `assets/summon-seals.png`

This is the summon animation. The code shows a closed seal, shakes it, then swaps in the burst in the hero's rarity colour, then shows the reveal card.

```
[style block]

Make a pixel-art sprite sheet on a TRANSPARENT background, 1536 x 1024, two rows of three, all the same size, separate with space between them:
Top row, closed: a glowing paper talisman seal (an ofuda charm wrapped around a small orb), in three versions: blue (#5fa8e8), purple (#b36bff), gold (#ffc93c).
Bottom row, bursting: the same seal breaking open in a bright starburst of light, rays and sparkles, in the same three colors: blue, purple, gold (the gold one the most dramatic, with a few rainbow sparkles).
No characters, no text.
```

### When you send them

Put the files in `assets/` (you can send them a few at a time) and say which ones. Claude checks each is transparent where it should be, measures every piece, and builds the screens in code. If a prompt comes back with text in it, ask ChatGPT for the same image "with no text at all". Claude won't paint over text.

---

## World 1 hero sprites: roadmap step 2.8

Six original heroes inspired by Dragon Ball. They must **not** be the real characters: different names, faces, hair and outfits, just the same flavour (martial-arts gi, ki energy, spiky hair, capes, auras). Who they are and what they do is in [DESIGN.md](DESIGN.md), "World 1 heroes".

### The files

| File | Hero |
|---|---|
| `assets/heroes/kaito.png` | Kaito, Ki Blaster |
| `assets/heroes/borr.png` | Borr, Green Sentinel |
| `assets/heroes/shiro.png` | Shiro, Frost Monk |
| `assets/heroes/sanme.png` | Sanme, Third-Eye Mystic |
| `assets/heroes/hana.png` | Hana, Spirit Bomber |
| `assets/heroes/raiga.png` | Raiga, Storm Prince |

### Format (same as the current heroes)

- **96 x 110 pixels**, PNG, **transparent background**. No shadow, no ground, no text, no frame.
- One full-body chibi character, standing, **facing right** (toward the villains), feet at the bottom edge, centred.
- Big head, about 1/3 of the height, like Penny, Ren and Tetsu. Same thick dark outline and flat pixel shading.
- If ChatGPT gives you a big image, that's fine: send it and I'll tell you if it needs fixing before you shrink it. The final file must be 96 x 110.
- The game turns each file into embedded data (a new file, `js/hero-art-w1.js`), because browsers won't let the game read pixels from image files opened from disk. The picture itself is not changed.

### What each one shows

1. **Kaito:** a cheerful young fighter, messy spiky dark-blue hair, **blue and white gi** with a wide belt, wristbands, one hand forward holding a small glowing **white-blue ki ball**.
2. **Borr:** a tall, calm guardian with **green skin**, pointed ears, a white turban-like headwrap, purple gi and a **long white cape**, arms crossed, solid wide stance.
3. **Shiro:** a short **bald monk** with a small forehead mark of 3 dots, **pale blue and white gi**, holding up a spinning **icy-blue disc** of energy.
4. **Sanme:** a lean fighter with a **third eye** on the forehead, short black hair, **green sash over a grey sleeveless top**, one palm up with a floating **yellow ki orb**.
5. **Hana:** a small, brave girl with two short ponytails, **orange and red gi**, both arms raised holding a **large glowing orange energy sphere** above her head (the sphere may go up to the top edge).
6. **Raiga:** a proud prince with tall **flame-shaped black hair** shot with a **yellow electric glow**, dark **navy bodysuit with white gloves and boots**, a short red cape, arms crossed, small **yellow sparks** around him.

### Prompt for ChatGPT (one hero per chat; change the last line each time)

```
Pixel art game sprite, 96 x 110 pixels, transparent background.
One chibi anime fighter, full body, standing, facing right, feet touching the bottom edge, centred.
Big head (about one third of the height), thick dark outline, flat pixel shading, bright saturated colours,
no anti-aliasing, no shadow, no ground, no text, no border.
An ORIGINAL character inspired by 90s martial-arts anime. Do not copy any existing character's face, hair or outfit.
Match the style of the attached sprite exactly (same scale, outline and shading).
Character: <paste that hero's line from "What each one shows">
```

Attach one of the current hero sprites (Penny, Ren or Tetsu) as the style reference.

### When you send them

Put the 6 files in `assets/heroes/` and tell me. I'll embed them, add the heroes to the game and swap them into Legacy 1-1 to 1-6. You can also send them a few at a time; heroes without art wait.

---

## Jin, Counter Monk: roadmap step 2.12

A summon-side Epic hero (World 1 banner) who waits in a counter stance and one-shots the first villain that comes close. He borrows Ren's sprite until this art arrives. Original character, inspired by Dragon Ball's martial-arts masters, not a real character.

- **File:** `assets/heroes/jin.png`, **96 x 110**, PNG, transparent background, no shadow, ground or text.
- Full-body chibi, **facing right**, feet on the bottom edge, centred, same style as Penny, Ren and Tetsu.
- **Shows:** a calm young monk with a **shaved head and a small topknot**, **dark green and grey training gi** with a rope belt, bare forearms wrapped in cloth, in a **low counter stance**: knees bent, one open palm forward, the other hand pulled back at the hip, eyes narrowed.
- Use the hero prompt in "World 1 hero sprites" with this line as the character.

---

## World 1 villain types: roadmap step 2.10

The game already has these villain types working (four from step 2.10, four from 2.11, two heavies from 2.13), borrowing current sprites as stand-ins. Your art replaces the stand-ins. Like the heroes, they are **original characters inspired by Dragon Ball** (space soldiers of an alien tyrant's army), not real characters.

### The files

| File | Villain | Size |
|---|---|---|
| `assets/villains/visor-trooper.png` | Visor Trooper, with armor | 96 x 110 |
| `assets/villains/visor-trooper-bare.png` | Visor Trooper, armor broken off | 96 x 110 |
| `assets/villains/elite-trooper.png` | Elite Trooper, with heavy armor | 96 x 110 |
| `assets/villains/elite-trooper-bare.png` | Elite Trooper, armor broken off | 96 x 110 |
| `assets/villains/speed-scout.png` | Speed Scout | 96 x 110 |
| `assets/villains/shield-trooper.png` | Shield Trooper, with shield | 96 x 110 |
| `assets/villains/shield-trooper-bare.png` | Shield Trooper, shield broken | 96 x 110 |
| `assets/villains/sky-drone.png` | Sky Drone (step 2.11) | 96 x 110 |
| `assets/villains/burrow-trooper.png` | Burrow Trooper (step 2.11) | 96 x 110 |
| `assets/villains/field-medic.png` | Field Medic (step 2.11) | 96 x 110 |
| `assets/villains/squad-captain.png` | Squad Captain (step 2.11) | 96 x 110 |
| `assets/villains/tailed-brute.png` | Tailed Brute (step 2.13) | 96 x 110 |
| `assets/villains/bubble-glutton.png` | Bubble Glutton (step 2.13) | 96 x 110 |

Each **"-bare"** file must be the same character in the same pose and position, only without the armor or shield, so the swap looks like the piece breaking off.

### Format

- **96 x 110 pixels**, PNG, **transparent background**, no shadow, ground or text.
- Full-body chibi, **facing left** (toward the heroes), feet on the bottom edge, centred. Same thick outline and flat pixel shading as the heroes.

### What each one shows

1. **Visor Trooper:** a small alien foot soldier with a **one-eye visor over the left eye** (a glowing green lens), and **light shoulder-pad armor and a chest plate** in white with a brown trim, over a dark bodysuit. Bare: same soldier in just the bodysuit, visor kept.
2. **Elite Trooper:** a bigger, meaner trooper in **thick full armor**: large shoulder plates, a heavy chest plate and a **horned helmet**, purple and white. Bare: same trooper without the armor and helmet.
3. **Speed Scout:** a thin, long-legged alien in a **light grey runner's bodysuit with a scarf flapping behind**, leaning forward mid-sprint, small visor.
4. **Shield Trooper:** a stocky soldier holding up a **big round energy shield** (glowing blue rim) in front of the body. Bare: same soldier holding only the shield's broken handle.
5. **Sky Drone:** a small alien soldier riding a **round hover-pod** with a glowing jet underneath, no legs showing; it floats, so leave a little empty space under the pod (the game draws the shadow on the ground).
6. **Burrow Trooper:** a stocky soldier with a **drill helmet** and big digging claws, dirt on the boots.
7. **Field Medic:** a soldier in a **white and green coat** with a red-cross-style emblem (an original symbol, not the real Red Cross), holding a glowing green healing device.
8. **Squad Captain:** a big, broad officer with a **long cape, shoulder spikes and a scouter-style visor**, pointing forward, giving orders. Draw him about as big as the Crag Hulk (the game can scale him).
9. **Tailed Brute:** a huge, muscular warrior with **very long spiky black hair down to the knees**, a furry brown tail wrapped round the waist, dark armor with big shoulder plates, fists raised to smash. Draw him filling most of the image (the game draws heavies bigger).
10. **Bubble Glutton:** a round, **pink, rubbery giant** with a small head tentacle, a big grin, a purple vest and white baggy pants with a gold belt, arms up ready to body-slam. Fill most of the image.

### Prompt for ChatGPT (one villain per chat)

```
Pixel art game sprite, 96 x 110 pixels, transparent background.
One chibi anime villain, full body, standing, facing LEFT, feet touching the bottom edge, centred.
Big head (about one third of the height), thick dark outline, flat pixel shading, bright saturated colours,
no anti-aliasing, no shadow, no ground, no text, no border.
An ORIGINAL alien space soldier inspired by 90s martial-arts anime. Do not copy any existing character.
Match the style of the attached sprite exactly (same scale, outline and shading).
Villain: <paste that villain's line from "What each one shows">
```

For each **-bare** file, start a new message in the same chat: "Same character, same pose and position, but without the armor (or shield)."

---

## Money: yen bundle `assets/Pixel Yen Money Stack Icon.png` (current)

A bundle of Japanese yen: pale gold bills, thick brown outline, a big brown "¥", a white paper band around the middle, high 3/4 view, transparent background. The game draws it at 52 / 62 / 78 game pixels wide (small / normal / big) and also uses it for World 2's counter and card prices. In-game text says "yen". Earlier money art (the green cash stack, then the Ki Orb) was removed by the owner; the Ki Orb spec below is kept for reference.

## Money: Ki Orb `assets/ki-orb.png` (replaced)

**Final (owner's choice): blue.** The delivered orb is blue and cyan with a white swirl and sparkles, not the gold described below. The game draws it at 30 / 36 / 48 game pixels (small / normal / big) and also uses it for World 2's counter and card prices.

Used by roadmap step 1.7 (Money feel). Instead of a plain coin, the game's money is a **Ki Orb**: a glowing ball of spirit energy. Energy orbs are shared by almost every action anime (ki, chakra, spirit, cursed energy), so one orb works in every world without belonging to any single show. It also behaves like PvZ's sun: it glows, drifts down from the sky, pops out of money-maker heroes, and flies to the counter when tapped.

It is designed to match the counter icon already painted on the World 1 board: a gold-orange octagon with a **swirl**. The orb has the same swirl inside, so a collected orb flying into the counter reads as the same thing. (The board itself does not change.)

Not used on purpose: franchise-specific money (Zeni's crossed Z, One Piece's Berry sign, the star-marked Dragon Balls). Those belong to one show and would clash in other worlds.

### The file

- **One PNG with a transparent background**, square. Any size works (ChatGPT usually makes 1024 x 1024); the game draws it at about **36 x 36** game pixels for a normal orb, smaller (about 28) for a small one and bigger (about 48) for a big one.
- The orb fills about 80% of the square; leave the rest for its aura and some empty space.
- No shadow and no ground (the game adds the shadow).

### What it shows

- A round orb of golden-orange energy with a **white-hot center** and a **swirl / spiral** in it, like the counter icon.
- A thin **pixel-art aura** around it: a ring of lighter yellow pixels with 3 or 4 small sparkle pixels, so it glows without any blur.
- The same chunky pixel art, dark purple-black outline and palette as the heroes and the board.
- Seen straight on (round, not tilted). No text, no numbers, no symbols or letters.

### Optional extra (later)

- `assets/ki-orb-big.png`: a larger, brighter orb with a stronger aura, for 50-value drops from upgraded money makers. Without it, the game draws the normal orb bigger.

### Prompt for ChatGPT

```
Make a single pixel-art game item with a TRANSPARENT background, square image.

What it is: a "Ki Orb", a glowing ball of anime spirit energy used as money in a lane-defense game. A round orb of golden-orange energy with a white-hot center and a bright swirl / spiral of energy inside it (like a spinning energy ball from an action anime). Around the orb, a thin glowing aura made of lighter yellow pixels, plus 3 or 4 small sparkle pixels.

Style: chunky retro pixel art, crisp hard-edged pixels (no blur, no anti-aliasing, no soft gradients - shade with a few flat color steps), dark purple-black outline around the orb, vibrant palette: gold, orange, warm yellow, white highlights. It must look good tiny (about 36 x 36 pixels in game), so keep the shapes bold and simple.

Rules: transparent background (no background color, no ground, no shadow), orb centered, seen straight on, the orb fills about 80% of the image. No text, no letters, no numbers, no symbols, no logos.
```

If the swirl gets lost when small, ask ChatGPT for "a bolder, simpler swirl with fewer, bigger pixels".

---

## World 1 lane guard: `assets/world1-lane-guard.png`

Used by roadmap step 1.5. The lane guard is this game's lawnmower: one sits at the left end of each of the 5 rows. The first time a villain reaches the end of a row, that row's guard zooms across the whole row to the right, knocking out every villain in it (bosses take heavy damage), then leaves the screen. Each row's guard works once per level.

### The file

- **One PNG with a transparent background.** No background colour, no ground, no shadow (the game draws the shadow).
- **Size: 64 x 56 pixels**, drawn at that size: one art pixel = one image pixel. This matches the hero sprites (`js/hero-art.js`: 96 x 110, 1:1 pixel art), which the game shows at full size in World 1. Don't upscale it.
- **One guard,** shown once. The game reuses it for all 5 rows.
- Leave about 2 transparent pixels around the edges so the outline isn't cut off.

### What it shows

- **Something from World 1 that can drive or fly across a row,** in the same chibi pixel-art style, palette and dark outline as the heroes and the board. Suggestion: a small white hover-scooter or hover-drone that matches the white dome house (white body, round blue window or headlight, small blue thruster glow). No logos, no text.
- **Facing right** (it drives toward the villains), seen from the same high 3/4 camera as the characters: you see a bit of its top and its front-right side.
- **Bottom of the art = where it touches the ground.** The game stands it on the row's ground line, like the heroes' feet.
- Roughly half a tile tall: a row is about 103 game pixels tall, and heroes stand about 100.

### Where the game puts it (World 1, game pixels)

- Parked just left of the lawn, its right edge at the lawn's left edge (x 219), so roughly x 155 to 219.
- Standing on each row's ground line: y about 284, 387, 492, 596 and 690 for rows 1 to 5.
- It draws in front of the dome house, like PvZ's mowers in front of the house.

### Optional extra

- `assets/world1-lane-guard-go.png`: the same guard, same size, with its engines on (brighter thruster glow, speed lines behind it). The game shows this one while it zooms across. Without it, the game uses the parked sprite for both.

### Prompt for ChatGPT

```
Make a single pixel-art game sprite with a TRANSPARENT background, 64 x 56 pixels.

What it is: a small white hover-scooter (or hover-drone) used as a lane guard in a lane-defense game set on a colorful alien planet. White rounded body, a round blue window or headlight, a small blue thruster glow at the back. It matches a white alien dome house with round blue windows.

Style: chibi pixel art, crisp 1-pixel art pixels (no blur, no anti-aliasing, no gradients), dark purple-black outline around the whole sprite, vibrant palette with teal, blue, white and orange accents. Seen from a high 3/4 camera angle: you see a bit of its top and its front-right side. Facing RIGHT.

Rules: transparent background (no background color, no ground, no shadow), the sprite centered with about 2 empty pixels around it, its bottom edge is where it touches the ground. No text, no logos, no characters riding it.
```

If ChatGPT gives you a solid background instead of a transparent one, ask it again for a transparent PNG; the game needs the transparency, and Claude won't edit the image to remove a background.

---

## World 1 board: `assets/world1-board.png` (original spec)

Used by roadmap step 1.3. The current `assets/alien-board.png` stays untouched, so save this as a **new file**.

### Size and format

- **PNG, exactly 1280 x 720.**
- Pixel art tip: draw it at **640 x 360** (half size) and export at 200% with nearest-neighbour scaling. Every half-size pixel then becomes a clean 2 x 2 block, and every grid line below lands on an even number.
- A different 16:9 size (for example 2560 x 1440) also works, as long as every position below is scaled by the same factor.
- **Fully opaque:** no transparent areas.
- **Includes the HUD frames** (top bar, hero card slots, speed and shovel buttons), painted to blend with the scenery. See "HUD frames" below.
- **No characters, no coins, no text, no numbers** in the image. The game draws those on top.

### Layout

```
 x: 0        204                                                   1176   1280
 y:0 +--------------------------------------------------------------------+
     |  SKY + TOP BAR FRAMES (y 0-70, painted in)                         |
  70 |  SCENERY behind the lawn (hills, domes, trees, sky)                |
     |                                                                    |
 182 |        +---+---+---+---+---+---+---+---+---+                       |
     |  BASE  |   |   |   |   |   |   |   |   |   |  VILLAIN              |
     | (left  +---+---+---+---+---+---+---+---+---+  ENTRY                |
     |  edge) |   LAWN: 5 rows x 9 columns          |  (path, no tiles)    |
     |        |   tiles 108 wide x 82 tall          |                      |
     |        +---+---+---+---+---+---+---+---+---+                       |
 592 |        ===== front edge of the lawn (y 592-604) =====              |
 600 |  FOREGROUND + HERO CARD SLOTS (y 600-708, painted in)              |
 720 +--------------------------------------------------------------------+
```

### The lawn (most important: these numbers must be exact)

- **5 rows x 9 columns, 45 tiles.**
- **Lawn rectangle:** x **204 to 1176**, y **182 to 592** (972 x 410 pixels).
- **Each tile: 108 wide x 82 tall** (slightly wider than tall).
- **Straight grid:** rows run perfectly left to right, columns perfectly up and down. No perspective slant: the 3/4 feel comes from the high camera on the scenery, the front edge of the lawn, and the characters.
- **Column lines at x =** 204, 312, 420, 528, 636, 744, 852, 960, 1068, 1176
- **Row lines at y =** 182, 264, 346, 428, 510, 592
- **Light checkerboard:** two close shades of the world's ground colour, alternating. Seams between tiles thin (1 to 2 pixels) or just the colour change.
- Small details (grass tufts, pebbles, small sand patches) are fine. Keep anything tall off the lawn: heroes and villains stand there.
- **Front edge:** under the bottom row (y 592 to about 604), show the lawn's front face (dirt or rock), like the edge of a raised garden bed. It sells the 3/4 view.

### Around the lawn

| Area | Where | What goes there |
|---|---|---|
| Sky | y 0 to 70, full width | Sky, with the top bar frames painted in (positions below). |
| Scenery | y 70 to 182, full width | The world's backdrop seen from a high camera: hills, mesas, alien domes, trees. Tall things may rise into the sky area. Heroes in the top row reach up to about y 95, so busy detail right above the lawn will sit behind their heads. |
| Base | x 0 to 204, y 150 to 600 | The player's base (for World 1, a capsule dome house), facing right. Villains that cross the lawn reach it at x 204. |
| Lane guard spots | x 150 to 204, at y 223, 305, 387, 469, 551 (the middle of each row) | Keep these spots plain ground. The lane guards (the lawnmowers) will be separate sprites in step 1.5, so they can drive off when used. **Don't paint them into the board.** |
| Villain entry | x 1176 to 1280, y 182 to 592 | Open ground or a path where villains walk in from off-screen, one per row. No tiles and nothing tall blocking a row. |
| Foreground | y 592 to 720 | Front edge, then ground, cliffs, mushrooms, with the hero card slots (x 256 to 1012, y 600 to 708) and the speed and shovel buttons painted in. |
| Boss health bar | x 410 to 870, y 84 to 128 | Appears over the scenery during boss fights. Keep it free of important detail. |

---

## HUD frames: painted into each board (decided)

The frames are part of each world's board image, like the current Alien Planet board, so they blend with that world's scenery (grass, vines, rock, wood: whatever fits). Each new world repaints them in **the same positions**, so the game's numbers and hero cards line up. The game only draws text, numbers, hero portraits and prices inside them.

### Frame positions

| Frame | Box (x, y, width, height) | Notes |
|---|---|---|
| Coin counter | 10, 8, 206 x 58 | Coin icon on the left (about x 26 to 66). Keep a dark box at **76, 18, 130 x 38** empty: the game writes the number there. |
| Level title | 430, 8, 420 x 58 | **Leave empty inside.** The game writes "Alien Planet - 2" and so on. (The current art says "- 1" on every level.) |
| Wave counter | 975, 8, 215 x 58 | Keep a dark box at **987, 18, 196 x 38** empty for "Wave 3 / 6". |
| Pause button | 1193, 0, 64 x 70 | Include the pause icon (two bars). |
| Hero card slots | 6 slots, each 126 wide, y 600 to 708: x 256, 382, 508, 634, 760, 886 | All six **empty**, with no "+" (today slots 4 to 6 show a "+" even when a hero is there). The game draws the hero (about 78 x 88 at the top of the slot) and the price (bottom 20 px) inside. |
| Speed button | 12, 617, 82 x 82 | Frame only. The game writes "x1 / x2 / x3" and "SPEED" inside, and stops drawing its own plain frame. |
| Shovel button | 1186, 617, 82 x 82 | Frame **and** shovel icon. The game stops drawing its own frame and icon, and only adds a red outline when the shovel is selected. |

---

## When you send the image

Put the file in `assets/` and say so. Claude then does step 1.3: **code only**, lining up the grid, click areas, heroes, villains, coins and projectiles with your image.

If your image comes out slightly different (lawn a few pixels off, a different size), say so or just send it: Claude will measure the real tile edges from the image and match the code to them, without changing the image.
