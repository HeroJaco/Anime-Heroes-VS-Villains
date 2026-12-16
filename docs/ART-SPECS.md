# Art specs

Exact specs for art the owner makes. Claude never makes art (see CLAUDE.md, "ART IS LOCKED"); it only writes code that lines things up with these images.

All coordinates are in **game pixels**: the battle canvas is **1280 x 720**, with (0, 0) at the top-left corner.

---

## Current layout (use this for new worlds)

The final World 1 board changed the layout below to a PvZ 2-style one: the lawn fills most of the screen (about y 203 to 708 in game pixels) with nearly square tiles (about 105 x 103), and the six hero cards sit in a **column on the left**. The exact measured positions are in `js/game.js` (`GRID_W1` and `HUD_ART`). New worlds should copy that board's layout: same lawn area, same frames in the same places.

The original spec follows for reference.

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
