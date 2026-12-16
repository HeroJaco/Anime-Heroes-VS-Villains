# Art specs

Exact specs for art the owner makes. Claude never makes art (see CLAUDE.md, "ART IS LOCKED"); it only writes code that lines things up with these images.

All coordinates are in **game pixels**: the battle canvas is **1280 x 720**, with (0, 0) at the top-left corner.

---

## World 1 board: `assets/world1-board.png`

Used by roadmap step 1.3. The current `assets/alien-board.png` stays untouched, so save this as a **new file**.

### Size and format

- **PNG, exactly 1280 x 720.**
- Pixel art tip: draw it at **640 x 360** (half size) and export at 200% with nearest-neighbour scaling. Every half-size pixel then becomes a clean 2 x 2 block, and every grid line below lands on an even number.
- A different 16:9 size (for example 2560 x 1440) also works, as long as every position below is scaled by the same factor.
- **Fully opaque:** no transparent areas.
- **No characters, no coins, no text, no numbers** in the image. The game draws those on top.

### Layout

```
 x: 0        204                                                   1176   1280
 y:0 +--------------------------------------------------------------------+
     |  SKY / HUD AREA  (y 0-70: top bar frames sit here)                 |
  70 |  SCENERY behind the lawn (hills, domes, trees, sky)                |
     |                                                                    |
 182 |        +---+---+---+---+---+---+---+---+---+                       |
     |  BASE  |   |   |   |   |   |   |   |   |   |  VILLAIN              |
     | (left  +---+---+---+---+---+---+---+---+---+  ENTRY                |
     |  edge) |   LAWN: 5 rows x 9 columns          |  (path, no tiles)    |
     |        |   tiles 108 wide x 82 tall          |                      |
     |        +---+---+---+---+---+---+---+---+---+                       |
 592 |        ===== front edge of the lawn (y 592-604) =====              |
 600 |  FOREGROUND (hero card bar sits on top: y 600-708)                 |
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
| Sky | y 0 to 70, full width | Sky. The top bar frames sit on top of it, so keep it calm. |
| Scenery | y 70 to 182, full width | The world's backdrop seen from a high camera: hills, mesas, alien domes, trees. Tall things may rise into the sky area. Heroes in the top row reach up to about y 95, so busy detail right above the lawn will sit behind their heads. |
| Base | x 0 to 204, y 150 to 600 | The player's base (for World 1, a capsule dome house), facing right. Villains that cross the lawn reach it at x 204. |
| Lane guard spots | x 150 to 204, at y 223, 305, 387, 469, 551 (the middle of each row) | Keep these spots plain ground. The lane guards (the lawnmowers) will be separate sprites in step 1.5, so they can drive off when used. **Don't paint them into the board.** |
| Villain entry | x 1176 to 1280, y 182 to 592 | Open ground or a path where villains walk in from off-screen, one per row. No tiles and nothing tall blocking a row. |
| Foreground | y 592 to 720 | Front edge, then ground, cliffs, mushrooms. The hero card bar covers x 256 to 1012, y 600 to 708; the corners stay visible. |
| Boss health bar | x 410 to 870, y 84 to 128 | Appears over the scenery during boss fights. Keep it free of important detail. |

---

## HUD frames (pick one)

The current Alien Planet board has the top-bar and card frames painted in. The game writes coins, wave and hero cards into them. With 5 x 9 the frames stay in the **same places**, so there are two choices:

- **A. Separate overlay (recommended):** one image, `assets/hud.png`, **1280 x 720, transparent everywhere except the frames.** Every world reuses it, so new worlds never repaint the HUD. Then `world1-board.png` has no frames.
- **B. Painted into each board,** like today, at the positions below.

### Frame positions (either choice)

| Frame | Box (x, y, width, height) | Notes |
|---|---|---|
| Coin counter | 10, 8, 206 x 58 | Coin icon on the left (about x 26 to 66). Keep a dark box at **76, 18, 130 x 38** empty: the game writes the number there. |
| Level title | 430, 8, 420 x 58 | **Leave empty inside.** The game writes "Alien Planet - 2" and so on. (The current art says "- 1" on every level.) |
| Wave counter | 975, 8, 215 x 58 | Keep a dark box at **987, 18, 196 x 38** empty for "Wave 3 / 6". |
| Pause button | 1193, 0, 64 x 70 | Include the pause icon (two bars). |
| Hero card slots | 6 slots, each 126 wide, y 600 to 708: x 256, 382, 508, 634, 760, 886 | All six **empty**, with no "+" (today slots 4 to 6 show a "+" even when a hero is there). The game draws the hero (about 78 x 88 at the top of the slot) and the price (bottom 20 px) inside. |
| Speed button | 12, 617, 82 x 82 | Optional: the game draws a plain frame here today. |
| Shovel button | 1186, 617, 82 x 82 | Optional: the game draws a plain frame and shovel icon here today. |

---

## When you send the image

Put the file(s) in `assets/` and say which HUD option you chose. Claude then does step 1.3: **code only**, lining up the grid, click areas, heroes, villains, coins and projectiles with your image.

If your image comes out slightly different (lawn a few pixels off, a different size), say so or just send it: Claude will measure the real tile edges from the image and match the code to them, without changing the image.
