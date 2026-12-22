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
| `assets/menu-signs-gold.webp` and `assets/menu-signs-gold-small.webp` | The menu signs since 2026-12-21: gold border, dark wood, one flower. The big ones (Game modes, Legacy; Play and a blank spare board are in `assets/menu-sign-play.webp`) and the eight small ones (they replaced `menu-signs.png`, five wooden signs, now in the archive) | 1536 x 1024 each, signs about 3 times wider than tall | **Transparent** |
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

**Signs (`menu-signs.png`, the first set, replaced by the gold signs 2026-12-21)**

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

Art for the next menus, after studying Anime Pixel Defense, Anime Pixel Legends, Universal Tower Defense and the owner's summon screenshot. Use them for ideas, not as a copy: these menus keep **our** look (dusk shrine, cherry blossoms, wooden signs, gold trim), matching `menu-bg.png` and `menu-signs-gold.webp`.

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

Attach `assets/menu-bg-no-title.webp` (the menu scene; `menu-bg.png` until 2026-12-20) and `assets/menu-signs-gold.webp` as style references each time.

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

*Replaced (2026-12-20): use prompt 1 in "Menu screens" below, a bigger sheet with the new reward icons.*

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

## Menu screens: roadmap Phase UI (prompt list, 2026-12-20)

Art for the five new screens in [ROADMAP.md](ROADMAP.md) "Phase UI": team view, index, summon rework, daily login and battle pass. It uses the same approach as "Menus" above: **art pieces only**, and the code builds the screens and writes every name, number and label. **No piece shows a character:** the code places the hero and villain sprites already in the game. Every screen works without these pictures (it uses the UI kit and emoji meanwhile), and each picture takes the place of its stand-in when it arrives, so make them in any order and at any time.

The pieces follow the ten design ideas in [DESIGN.md](DESIGN.md) Part 3: each card or tile comes in the states it needs (coming, ready, claimed, locked) so state reads at a glance, and the one thing to press is the brightest. Nothing is copied from the owner's reference screenshots, and there are no event pieces for now.

### How to make them

1. **One ChatGPT message per file.** Attach these three every time as style references: `assets/menu-bg-no-title.webp` (`menu-bg.png` until 2026-12-20), `assets/menu-signs-gold.webp` and `assets/ui-kit.png`. A prompt that needs one more reference says so.
2. **Paste the whole prompt.** The style lines are already inside each one.
3. **Save the result** in `art-inbox/chatgpt/ui/` under the file name given (.png or .webp). Claude checks it: a truly see-through background, no text, pieces separate, the pixel look. Once you OK it, Claude copies it into `assets/` under that name and puts it in the game.

**If something comes back wrong,** ask ChatGPT in the same chat:

| Problem | Ask for |
|---|---|
| Grey haze, a checkerboard or a colour behind the pieces | "The same image, but the background must be fully transparent (a real alpha channel): no grey, no checkerboard pattern, and no soft glow outside the pieces." |
| Text, letters or numbers | "The same image with no text, letters or numbers at all." |
| Pieces touching or overlapping | "The same image with more empty space between the pieces; nothing may touch." |
| Too smooth or blurry | "The same image in crisper pixel art: square pixels, no blur, no soft gradients." |

### The files, in the order the screens need them

| # | File | Pieces | Used in |
|---|---|---|---|
| 1 | `ui-icons.png` | 15 icons: gem, reroll token, summon ticket, pass XP, gift box, star filled and empty, padlock, check mark, "!" badge, hourglass, boss emblem, hanko stamp, cherry blossom, treasure chest | every screen (replaces the emoji) |
| 2 | `ui-stat-icons.png` | 18 icons: 9 roles, 5 elements, 4 stats | U.2 Team view, U.3 Index |
| 3 | `villain-frames.png` | card frames for grunt, heavy, boss | U.3 Index |
| 4 | `banner-frames.png` | banner list card (normal and selected), big featured showcase frame, 3 blank corner ribbons | U.4 Summon |
| 5 | `login-cards.png` | small day cards (coming, claimed, coming big-prize, claimed big-prize), big "today" card (normal and big-prize) | U.5 Daily login |
| 6 | `pass-track.png` | free and premium reward tiles (not reached, ready, claimed), the road (empty and lit), tier markers (not reached, reached, current) | U.6 Battle pass |
| 7 | `pass-showcase.png` | the alcove where the advertised hero stands, season emblem, XP bar (track and fill) | U.6 Battle pass |

### 1. Icons: `ui-icons.png`

This replaces the "2. Icons" prompt above (that file came back with a grey haze and was never used).

```
Style: match the attached images exactly; they are from the same game. Chibi anime pixel art UI, crisp square pixels (no blur, no anti-aliasing, no smooth gradients), thick dark purple-black outlines, warm dusk palette (pink, orange, purple), dark lacquered wood with gold trim and small cherry-blossom details, Japanese shrine theme. NO TEXT, NO LETTERS, NO NUMBERS anywhere. Background: FULLY TRANSPARENT (a real alpha channel): no grey, no checkerboard pattern, no colour behind or between the pieces, and no soft glow or shadow outside them; any light or glow is drawn as solid pixel shapes.

Make a pixel-art icon sheet, 1536 x 1024. 15 single icons, all about the same size (about 200 x 200 px), each separate with plenty of transparent space around it, in a neat grid of 5 columns and 3 rows, in this order (left to right, top to bottom). Single icons only: no frames, tiles or circles behind them.
Row 1:
1. A blue cut diamond gem (the game's main currency).
2. A reroll token: a round gold coin with a die face on it (dots, not numbers).
3. A summon ticket: a small paper ticket in purple and gold with notched edges and a cherry blossom printed on it.
4. Pass XP: a bright gold star inside a small pink-and-gold ring.
5. A gift box: red box with a gold ribbon and bow.
Row 2:
6. A gold star, filled.
7. The same star, empty: same shape and outline, dark grey inside.
8. A closed padlock, gold and dark iron.
9. A green check mark.
10. A round red badge with a white exclamation-mark shape in it (a symbol, like a notification dot).
Row 3:
11. An hourglass, wood and gold, with pink sand.
12. A red skull-and-crown boss emblem.
13. A round red ink stamp like a Japanese hanko seal, with an empty middle.
14. A pink cherry blossom flower.
15. A small closed treasure chest, wood with gold bands.
```

### 2. Role, element and stat icons: `ui-stat-icons.png`

The element colours are the ones the game already uses for each element's effects.

```
Style: match the attached images exactly; they are from the same game. Chibi anime pixel art UI, crisp square pixels (no blur, no anti-aliasing, no smooth gradients), thick dark purple-black outlines, warm dusk palette (pink, orange, purple), dark lacquered wood with gold trim and small cherry-blossom details, Japanese shrine theme. NO TEXT, NO LETTERS, NO NUMBERS anywhere. Background: FULLY TRANSPARENT (a real alpha channel): no grey, no checkerboard pattern, no colour behind or between the pieces, and no soft glow or shadow outside them; any light or glow is drawn as solid pixel shapes.

Make a pixel-art icon sheet, 1536 x 1024. 18 single icons, all about the same size (about 180 x 180 px), each separate with plenty of transparent space around it, in a neat grid of 6 columns and 3 rows, in this order (left to right, top to bottom). Single icons only: no frames, tiles or circles behind them. Every icon must read clearly when shown small.
Row 1 (fighter roles):
1. Money maker: a small cloth money bag tied at the top, a gold coin peeking out.
2. Shooter: a round blue energy ball flying to the right with a short streak behind it.
3. Brawler: a clenched fist, wrapped in white fighting tape.
4. Wall: a tall grey stone shield with an iron rim.
5. Slow: a small snail with a pale blue shell.
6. Lobber: a small orange ball at the top of a dotted arc (a shot thrown up and over).
Row 2:
7. Area damage: a bright starburst with two round shockwave rings around it.
8. Ground trap: three sharp iron spikes poking up from a small patch of dirt.
9. One-shot: a round black bomb with a lit fuse and a spark.
10. Ice: a snowflake, light blue (#9fe0ff) and white.
11. Fire: a flame, orange (#ff8a3c) with yellow inside.
12. Lightning: a zig-zag lightning bolt, yellow (#ffe066).
Row 3:
13. Curse: a purple (#c77dff) ghostly wisp of smoke with a small skull shape in it.
14. Wind: three curling gust lines, pale mint (#dff7ef) with a teal edge.
15. Health: a red heart.
16. Damage: a short sword pointing up and to the right.
17. Attack speed: two forward-pointing chevron arrows with speed lines (shapes, not letters).
18. Recharge: a circular arrow going around a small clock face with no numbers.
```

### 3. Villain card frames: `villain-frames.png`

Also attach `assets/rarity-frames 1.png`, so the villain frames match the hero frames' shape and size.

```
Style: match the attached images exactly; they are from the same game. Chibi anime pixel art UI, crisp square pixels (no blur, no anti-aliasing, no smooth gradients), thick dark purple-black outlines, warm dusk palette (pink, orange, purple), dark lacquered wood with gold trim and small cherry-blossom details, Japanese shrine theme. NO TEXT, NO LETTERS, NO NUMBERS anywhere. Background: FULLY TRANSPARENT (a real alpha channel): no grey, no checkerboard pattern, no colour behind or between the pieces, and no soft glow or shadow outside them; any light or glow is drawn as solid pixel shapes.

Make a pixel-art sprite sheet, 1536 x 1024: three tall empty character card frames side by side, the same size and shape as the attached hero card frames (portrait, about 2:3). Each has a big EMPTY window in the middle where a villain will be placed, and an empty name strip at the bottom. The windows are see-through (transparent), not dark or tinted. These are the villains' frames, so they look tougher and darker than the hero frames:
1. Grunt: a dull grey iron frame with a few rivets, simple.
2. Heavy: a thick dark red-brown iron frame with rivets and a few cracks, chunkier.
3. Boss: a black and deep purple frame with gold trim, small horns and a skull-and-crown emblem at the top, the most ornate.
No characters.
```

### 4. Summon banner cards: `banner-frames.png`

For the summon flow: pick a banner (list cards on the left, the chosen one glowing), see who's in it (the big featured showcase, the biggest thing on screen). The code puts a slice of `summon-bg.png` and the heroes' own sprites inside every window, and writes the tags on the ribbons.

```
Style: match the attached images exactly; they are from the same game. Chibi anime pixel art UI, crisp square pixels (no blur, no anti-aliasing, no smooth gradients), thick dark purple-black outlines, warm dusk palette (pink, orange, purple), dark lacquered wood with gold trim and small cherry-blossom details, Japanese shrine theme. NO TEXT, NO LETTERS, NO NUMBERS anywhere. Background: FULLY TRANSPARENT (a real alpha channel): no grey, no checkerboard pattern, no colour behind or between the pieces, and no soft glow or shadow outside them; any light or glow is drawn as solid pixel shapes.

Make a pixel-art sprite sheet, 1536 x 1024, with 6 separate pieces and empty space between them. Every window is EMPTY and see-through (transparent), not dark or tinted: the game puts a background and characters inside.
1. A banner list card, normal: wide (about 3:1), dark lacquered wood with gold trim, a big empty window, and a short empty name plate along the bottom edge.
2. The same card, selected: the same size and shape, with a brighter gold border, cherry blossoms in two corners and short light rays around the edge drawn as solid pixel rays (not a soft glow). It must clearly stand out from card 1.
3. A large featured showcase frame, the biggest piece on the sheet (about 16:9): ornate lacquered wood and gold, cherry blossoms, small paper lanterns hanging at the top corners, a big empty window, and an empty plate across the top edge.
4. A small slanted corner ribbon, blank: red with gold edges, folded so it can sit across a card's top-right corner.
5. The same ribbon in blue (#5fa8e8) with gold edges.
6. The same ribbon in gold (#ffc93c) with dark edges.
No characters.
```

### 5. Daily login cards: `login-cards.png`

Today's card is the one thing to look at: the biggest and brightest. Claimed days get a stamp, coming days stay visible with a padlock, and day 7 (the best prize) has its own ornate look. The code puts the reward icon, the day and the amount in each card, and the green Claim button (from the UI kit) under today's card.

```
Style: match the attached images exactly; they are from the same game. Chibi anime pixel art UI, crisp square pixels (no blur, no anti-aliasing, no smooth gradients), thick dark purple-black outlines, warm dusk palette (pink, orange, purple), dark lacquered wood with gold trim and small cherry-blossom details, Japanese shrine theme. NO TEXT, NO LETTERS, NO NUMBERS anywhere. Background: FULLY TRANSPARENT (a real alpha channel): no grey, no checkerboard pattern, no colour behind or between the pieces, and no soft glow or shadow outside them; any light or glow is drawn as solid pixel shapes.

Make a pixel-art sprite sheet, 1536 x 1024, with 6 separate reward card frames and empty space between them. The middle of every card is PLAIN and EMPTY (one flat colour, no pattern): the game puts the reward icon, the day number and the amount there.
Top row, four small cards, all the same size (portrait, about 3:4):
1. A coming day: dark lacquered wood with gold trim, a small gold padlock in the top-right corner.
2. A claimed day: the same card, a little darker, with a big round red hanko stamp across it containing a check mark shape.
3. The coming big-prize day: the same size, but ornate gold and red lacquer with cherry blossoms and a small ribbon bow on top, and a small gold padlock in the top-right corner.
4. The claimed big-prize day: card 3, a little darker, with the red hanko stamp across it.
Bottom row, two big cards, a little taller than the small ones and about twice as wide:
5. Today: bright gold and lacquered wood, cherry blossoms in the corners, short light rays all around it drawn as solid pixel rays (not a soft glow). The brightest, most eye-catching piece on the sheet.
6. Today when it is the big-prize day: the same size as card 5, even richer: gold and red lacquer, a ribbon bow, sparkles and solid pixel rays.
No items or icons inside the cards.
```

### 6. Battle pass track: `pass-track.png`

The pass runs left to right over 50 tiers: free rewards in a row on top, premium rewards in a row below, and a road between them with a marker for each tier. Valuable looks valuable (premium is gold), and every tile and marker has a clear state. The code repeats the road, writes the tier numbers on the markers, and puts the reward icons and amounts in the tiles (and a padlock icon on premium rewards you can't take yet).

```
Style: match the attached images exactly; they are from the same game. Chibi anime pixel art UI, crisp square pixels (no blur, no anti-aliasing, no smooth gradients), thick dark purple-black outlines, warm dusk palette (pink, orange, purple), dark lacquered wood with gold trim and small cherry-blossom details, Japanese shrine theme. NO TEXT, NO LETTERS, NO NUMBERS anywhere. Background: FULLY TRANSPARENT (a real alpha channel): no grey, no checkerboard pattern, no colour behind or between the pieces, and no soft glow or shadow outside them; any light or glow is drawn as solid pixel shapes.

Make a pixel-art sprite sheet, 1536 x 1024, for a battle-pass reward track that runs from left to right. 11 separate pieces in three rows, with empty space between them. The middle of every tile and marker is PLAIN and EMPTY (one flat colour, no pattern): the game puts the reward icon, the amount or the tier number there.
Row 1, free reward tiles: square, all the same size, dark lacquered wood with a blue (#5fa8e8) trim, in three states:
1. Not reached yet: plain.
2. Ready to claim: the same tile, brighter, with short light rays around it drawn as solid pixel rays.
3. Claimed: the same tile, darker, with a small round red hanko stamp containing a check mark in the bottom-right corner.
Row 2, premium reward tiles: the same size and the same three states, but rich gold with ornate corners and a small crown on top, so they clearly look more valuable than the free ones:
4. Not reached yet. 5. Ready to claim (brighter, solid pixel rays). 6. Claimed (darker, small red stamp with a check mark in the bottom-right corner).
Row 3, the road that runs between the two rows:
7. A straight road segment that repeats seamlessly from left to right: a dark sunken track with gold rims along both edges, plain in the middle.
8. The same segment, lit (the part already travelled): a bright pink-and-gold energy fill inside the track.
9. A round tier marker that sits on the road, not reached yet: a dark stone disc with a gold rim.
10. The same marker, reached: gold with a pink centre.
11. The same marker for the current tier: the brightest one, with short solid pixel rays.
```

### 7. Battle pass showcase: `pass-showcase.png`

The prize is on show: the hero the pass is advertising stands big in the alcove on the left, beside the start of the track (the code places the hero's own sprite on the platform). The season emblem gives the pass its identity; the XP bar shows how close the next tier is.

```
Style: match the attached images exactly; they are from the same game. Chibi anime pixel art UI, crisp square pixels (no blur, no anti-aliasing, no smooth gradients), thick dark purple-black outlines, warm dusk palette (pink, orange, purple), dark lacquered wood with gold trim and small cherry-blossom details, Japanese shrine theme. NO TEXT, NO LETTERS, NO NUMBERS anywhere. Background: FULLY TRANSPARENT (a real alpha channel): no grey, no checkerboard pattern, no colour behind or between the pieces, and no soft glow or shadow outside them; any light or glow is drawn as solid pixel shapes.

Make a pixel-art sprite sheet, 1536 x 1024, with 4 separate pieces and empty space between them:
1. A tall showcase alcove, the biggest piece (portrait, about 1:2), where a prize character will stand: an arched shrine frame of lacquered wood and gold with cherry blossoms; inside it, a calm dusk sky with light rays falling from above (drawn as solid pixel rays) and a round lit stone platform at the bottom. Nobody standing on it.
2. A season emblem: a round crest in gold and pink with a cherry blossom and a star in the middle, and a short empty plate below it.
3. A long XP bar, empty: a dark sunken track with a gold rim and rounded pixel ends, plain in the middle so it can stretch.
4. The XP bar's fill, the same length and height as the inside of the track: bright pink and gold with a 1-pixel light highlight along the top, plain in the middle so it can stretch.
No characters.
```

### When they're back

Say which files you saved. For each one, Claude checks it and tells you what it found (and any redo to ask ChatGPT for). Once you OK it, Claude copies it into `assets/`, measures every piece, swaps it in for the stand-in in each screen that uses it, and tests from disk and served. Claude never paints over a piece or fixes it by hand: a problem means asking ChatGPT again.

---

## Size classes and blank body templates (2026-12-16)

Every character is one of five sizes. The game builds each sprite to its class height (`tools/build_sprites.py`, `CLASS`), so a character only needs its class written there. Anything not listed is M.

| Class | Game height | Share of the template canvas | Characters now |
|---|---|---|---|
| XS | 72 px | 56% | Babidi (~130 cm), Saibaman, Cell Jr. (child-sized) |
| S | 82 px | 64% | Chiaotzu (138 cm), Gohan (11 at the Cell Games) |
| M | 100 px | 78% | Goku (175), Vegeta (164), Krillin (153), Bulma (165), Tien (187), Raditz, Zarbon, Cui, Ginyu, Appule, Android 19, Frieza Soldier |
| L | 112 px | 88% | Piccolo (226), Android 16, Nappa, Majin Buu, Burter |
| XL | 128 px | 100% | none yet (real giants) |

**How classes were picked (2026-12-16):** from each character's height (guidebook numbers where they exist, on-screen comparison where they don't), in wide bands so small gaps don't count: XS up to 130 cm, S 131-150, M 151-195, L 196-230, XL above. Goku (175) and Vegeta (164) are the example: same class.

Bosses stay M; the game scales their forms up itself.

**On the board, the class is the size (owner's rule, 2026-12-16):** heroes and villains share one scale (115%), so an M hero and an M villain stand the same height (115 px, a little over one World 1 row); L is taller, XS smaller. Only the size class makes one character bigger than another, so the templates are what keep each size looking alike.

### Star models: one finished sprite per size (decided 2026-12-16)

Each size has a **star model**: the owner's best finished sprite of that size. Its blank template is traced from it, and new characters of that size are drawn over the template, so every character in a size grows out of the same body.

| Size | Star model | File | Why this one |
|---|---|---|---|
| XS | Cell Jr. | `assets/villains/cell-jr.png` | fighting stance, whole body visible (Babidi's robe hides his, Saibaman crouches) |
| S | Chiaotzu | `assets/heroes/chiaotzu.png` | clean ready stance, feet planted |
| M | Goku | `assets/heroes/goku.png` | the face of the game, textbook ready stance |
| L | Nappa | `assets/villains/nappa.png` | broad, planted, shows what "big" means |
| XL | none yet | (use Nappa until one exists; Recoome or Broly later) | |

### The templates (the owner makes these; reference only, the game never loads them)

**Done (2026-12-16):** all five are in `assets/templates/`. The L file is saved as `body-x.png` (meant as `body-l.png`). The canvases differ a little in size; that doesn't matter, because the sprite builder crops and resizes every character to its size class.

Save as `assets/templates/body-xs.png`, `body-s.png`, `body-m.png`, `body-l.png`, `body-xl.png`.
All five on the **same 1024 x 1024 transparent canvas** with the **feet on the same line** (y = 984), so every size shares one pixel size and outline weight. Make **M first**, then attach the finished `body-m.png` to the others so the outline and pixel size match.

**Shared block** (paste first every time; attach the star model, and `body-m.png` once it exists):

```
Turn the attached STAR MODEL sprite into a BLANK BODY TEMPLATE (a mannequin) that other
characters of the same size will be drawn over.

KEEP EXACTLY from the star model: the body proportions, the head size and shape, the limb
thickness, the hands and feet size, and the ready fighting pose (three-quarter view, FACING RIGHT,
knees bent, weight forward, fists up, feet flat). Trace its silhouette, don't invent a new body.

REMOVE everything that belongs to the character: hair (leave a smooth round skull), the face,
clothes, armour, capes, scarves, belts, gloves, boots, symbols and colours.

FILL the body with plain grey: mid-grey #8a8a96, lit side #b4b4c0, shadow side #62626e.
Thick black pixel outline the same weight as the star model's. Add only a few thin lighter guide
lines: the face centre line, the eye line, the shoulder line, the belt line, elbows and knees.

STYLE: chunky crisp pixel art like the star model, no blur, no anti-aliasing, no gradients.
CANVAS: 1024 x 1024, fully TRANSPARENT. No floor, no shadow, no border, no text.
PLACEMENT: centred left to right, soles exactly on a line 40 px above the bottom edge (y = 984).
```

**Then one line per size:**

| Size | Attach | Add this |
|---|---|---|
| M (first) | `goku.png` | `SIZE M: scale the figure so it is 800 px tall from the soles to the top of the skull (top at y = 184).` |
| XS | `cell-jr.png` + `body-m.png` | `SIZE XS: 575 px tall (top of skull at y = 409). Body from the star model. Use the same outline weight and pixel size as the attached M template; keep the head close to the M template's head size.` |
| S | `chiaotzu.png` + `body-m.png` | `SIZE S: 655 px tall (top of skull at y = 329). Body from the star model. Same outline weight and pixel size as the M template; head close to the M template's.` |
| L | `nappa.png` + `body-m.png` | `SIZE L: 900 px tall (top of skull at y = 84). Body from the star model. Same outline weight and pixel size as the M template; head close to the M template's.` |
| XL | `nappa.png` + `body-m.png` | `SIZE XL: 970 px tall (top of skull at y = 14). Start from the star model's body but make it a giant: even wider shoulders and chest, bigger arms, fists and legs. Same outline weight and pixel size as the M template; head close to the M template's.` |

**Check each one before keeping it:** stack it on `body-m.png` in an editor. The feet line matches, the head is about the same size, the outline and pixel blocks are equally chunky, the background is clean.

### Using a template for a new character

**This is how the owner plans to make new models (2026-12-16):** prompt from the blank template of the character's size.

**The template is a SIZE reference, not a physique.** It sets the height, head size, stance, outline weight and pixel size. It does NOT decide the body type. Each character keeps their real build from the show, even when the template looks different:
- Majin Buu is fat and round, not muscular, even though the L template is a muscle build.
- Frieza is slim, Babidi is a hunched old man in a robe, a Saibaman crouches.
- Female characters, kids and old characters keep their own shapes.

**Heroes fit inside one tile (2026-12-16, from the Piccolo test):** a tile is about 106 px wide on the board, so a hero's whole figure (capes, hair, wings included) stays inside the middle 800 px of the 1254 px M/L canvas (x = 227 to 1027). Capes hang close to the body. The L template itself is wider than that (its fists spread out), so L heroes must stay narrower than their template. Villains can be wide.

**Hair goes above the head (2026-12-16, from the Vegeta test):** the face and skull fill the template's head shape; hair, horns, hats, antennae, turbans and domes stick up ABOVE it, never squeezed inside it. Otherwise a spiky-haired character ends up with a smaller face and body than a bald one of the same size.

Attach the template for the character's size (table above "Size classes") **and** that size's star model, then:

```
Draw [character] at the size of the attached blank template: match its total height, head size,
foot line, outline thickness and pixel size, and use a similar ready stance facing right.
The template is ONLY a size reference, not the body type: give [character] their own build from
the show ([e.g. fat and round / slim / muscular / hunched]), even if it looks different from the
template. The face and skull fill the template's head; hair, horns, hats and antennae go ABOVE it. Use the attached star model as the finished-style example. Fill in [hair, face, outfit,
colours]. Transparent background, no guide lines.
```

Then tell me the size, or add the file to `CLASS` in `tools/build_sprites.py`.

**Putting a rehauled sprite in the game (2026-12-16):** list it in `REHAUL` in `tools/build_sprites.py` (game name -> the owner's file) and run the builder. Rehauled sprites are scaled by their template, not by their own height: the template's body becomes the class height (M = 100 px), so every rehauled body of a class is the same size and hair, horns or hats add height on top. Files with `-rehaul` or `-overhaul` in the name are drafts and are never built on their own. First in: Vegeta (`vegeta-overhaul-2.png`, 142 px with his hair) and Krillin (`krillin-overhaul-2.png`, 108 px).

**All eight World 1 heroes but Android 16 are rehauled (2026-12-16):** Goku 131 px, Vegeta 142, Krillin 108, Bulma 109, Tien 104 (M); Piccolo 139 (L, drawn on `claude-made/templates/body-l.png`; `piccolo-rehaul-2.png` has the cape close to his body so he fits one tile); Gohan 95, Chiaotzu 91 (S). The builder no longer needs the old files: a rehaul is built from its own file. Files with `-rehaul`, `-rehual` or `-overhaul` in the name are only built through `REHAUL`.

## World 1 character sprites: real Dragon Ball Z characters (roster in DESIGN.md)

These replace the earlier "original character" specs (Kaito, Jin, Visor Trooper and the rest), which are no longer used. Make them in this order: it is the order the game needs them.

### Format (every file)

**Style reference: the owner's Bulma image (2026-12-16).** Every sprite should look like it belongs next to her:
- Chibi but not tiny: the head is about 40% of the height, with a sturdy body and big hands and boots.
- Three-quarter view, turned toward the enemy: **heroes face RIGHT**, **villains face LEFT**.
- **One basic ready pose per character** (decided 2026-12-16): a fighting stance like Bulma's, with knees bent, weight forward and fists up. No attack effects (no blasts or glows), because the game animates the single pose in code. Attack poses come later, one per hero, once the roster is done. Full frame-by-frame animation is tested on one character first.
- A thick black pixel outline, flat colours with 2 to 3 shades and bright highlights (shiny hair), and chunky pixels with no blur or anti-aliasing.
- A full body from the top of the hair to the soles, centred, with feet on the bottom edge. No shadow, ground, text or border.
- A **transparent background** (not white). If the tool can only do white, the owner clears it before saving.
- Big images are fine; send them as they are. Claude checks the pixel grid and tells the owner what size to save. The game shows every hero in a 96 x 110 box.
- Heroes go in `assets/heroes/`, villains in `assets/villains/`.
- A **"-bare"** file is the same character in the same pose and position with the armor or shield gone, so the game can swap it in when the piece breaks.
- Heavies and the boss fill most of the image; the game draws them bigger.
- The game copies each file into embedded data (browsers block reading pixels from image files opened from disk). The pictures are not changed.

**Ready-to-paste prompts** (researched against the Dragon Ball Wiki): [ART-PROMPTS-W1.md](ART-PROMPTS-W1.md). World 2 (One Piece, Marineford): [ART-PROMPTS-W2.md](ART-PROMPTS-W2.md).

### Order

| # | File | Character | Needed for |
|---|---|---|---|
| 1 | heroes/goku.png | Goku | starter |
| 2 | heroes/krillin.png | Krillin | starter |
| 3 | heroes/bulma.png | Bulma (owner's image: red scarf, white tank top, jeans, yellow boots) | starter |
| 4 | villains/frieza-soldier.png | Frieza Force soldier | 1-1 |
| 5 | villains/appule.png | Appule | 1-1 |
| 6 | villains/nappa.png | Nappa | 1-1 |
| 7 | heroes/vegeta.png | Vegeta | 1-1 unlock |
| 8 | heroes/gohan-ss2.png | Gohan, Super Saiyan 2 | 1-2 unlock |
| 9 | villains/cui.png + cui-bare.png | Cui | 1-3 |
| 10 | heroes/piccolo.png | Piccolo | 1-3 unlock |
| 11 | villains/burter.png | Burter | 1-4 |
| 12 | villains/cell-jr.png | Cell Junior | 1-4 |
| 13 | heroes/tien.png | Tien | 1-4 unlock |
| 14 | villains/android-19.png + android-19-bare.png | Android 19 | 1-5 |
| 15 | villains/saibaman.png | Saibaman | 1-5 |
| 16 | heroes/android-16.png | Android 16 | 1-5 unlock |
| 17 | villains/zarbon.png + zarbon-bare.png | Zarbon | 1-6 |
| 18 | villains/babidi.png | Babidi | 1-6 |
| 19 | villains/raditz.png | Raditz | 1-6 |
| 20 | heroes/chiaotzu.png | Chiaotzu | 1-6 unlock |
| 21 | villains/ginyu.png | Captain Ginyu | 1-7 |
| 22 | villains/fat-buu.png | Majin Buu (Fat) | 1-7 |
| 23 | villains/frieza-pod.png, frieza-2.png, frieza-3.png, frieza-final.png, frieza-final-2.png | Frieza: hover pod, three forms, then serious final form | boss, steps 2.14 and 2.15 |

Summon-side heroes (Future Trunks, Gotenks, Master Roshi, Yamcha, Videl, Android 18) and World 2 come after these.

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
