# World select: the space backdrop (ChatGPT prompt, 2026-12-20)

Why: the owner wants a world select like Plants vs. Zombies 2's floating islands (references:
`art-inbox/ui-refs/world-islands-select.webp` and `-2.webp`), for both Legacy and the Story mode, with space behind
the islands (docs/WISHLIST.md item 1). This is the backdrop only: no islands, no text.

What the screen puts on top of it, so the picture leaves room for them:
- the middle: one big island with its name, difficulty and progress under it; smaller islands left and right;
- the top strip: back button and the gem and token counts;
- the bottom strip: a row of dots (which world you are on).

Size: 1920 x 1080 (16:9), so full screen on a 1920 x 1080 monitor shows it at its own size. The game fills any 16:9
screen with it, so a wide picture that comes back at 1672 x 941 (what ChatGPT gave for the other backdrops) still works;
it is then stretched about 15% on a 1920 x 1080 screen, as the menu, Legacy and Summon backdrops are.

Attach two pictures as style references (only for the pixel look and colours, not to copy):
1. `assets/menu-bg-no-title.webp` (the main menu backdrop)
2. `assets/summon-bg.png` (its starry purple night sky)
Use a new ChatGPT chat.

Three versions to compare (owner, 2026-12-20: "two variations ... so i have 3 different images to look at and decide"):
A = sunset nebula (purple, magenta, pink), B = teal aurora (navy, teal, cyan), C = cherry blossom galaxy (indigo, pink
and gold). Same size, layout and rules in all three; only the colours and the sky's main feature change. One new
ChatGPT chat per version, the same two pictures attached each time.

Save what comes back in `art-inbox/chatgpt/world-select/` as `space-bg-a.png`, `space-bg-b.png` and `space-bg-c.png`. Claude checks it (size, 16:9,
that the middle and the strips are calm enough for the islands and text, no text or objects, the pixel look) before
it goes in the game as `assets/world-select-bg.png`.

Results (2026-12-20): the owner made A and B (`space-bg-a.webp`, `space-bg-b.webp` here, as sent) and picked both:
A (pink) for the Story mode, in the game as `assets/world-select-story.webp`; B (dark teal) for Legacy, as
`assets/world-select-legacy.webp`. Both copied unchanged, 1672 x 941.

## A: sunset nebula

```text
Make a background picture for a game's world select screen: deep space, in the same pixel-art style and colours as the two attached pictures. Use them only for the style; do not copy anything in them.

Size: 1920 x 1080 pixels, wide 16:9 landscape, filling the whole picture edge to edge.

What it shows: a calm, beautiful night sky in space. Stars of a few sizes, some twinkling with small cross-shaped sparkles. Soft swirling nebula clouds in deep purple, magenta and pink, with a little teal and dusty orange, the same warm sunset-purple palette as the attached pictures. A couple of tiny far-away planets or moons near the corners. A soft glowing haze across the middle of the picture, like light shining behind the scene, so things placed in the middle stand out. The edges and corners a little darker.

Keep the middle of the picture fairly open and calm: no big planets, bright objects or busy detail there, because floating islands will be placed on top of it later. Keep the top strip and the bottom strip calm and darker too, because buttons and text go there.

Do not include: any text, letters or logos, any characters or creatures, any islands, ground, buildings or spaceships, any buttons, frames or other interface.

Style: pixel art, crisp hard pixel edges, no blur or smoothing, no photo look, not 3D. The same pixel size and the same kind of shading as the attached pictures.
```

## B: teal aurora

```text
Make a background picture for a game's world select screen: deep space, in the same pixel-art style as the two attached pictures but with its own colours (described below). Use the attached pictures only for the pixel style; do not copy anything in them.

Size: 1920 x 1080 pixels, wide 16:9 landscape, filling the whole picture edge to edge.

What it shows: a cool, calm night sky in space. Deep midnight blue fading to near-black at the edges. Glowing ribbons of nebula like an aurora, in teal, turquoise and sea green, with a little soft violet mixed in. Stars of a few sizes in white and pale cyan, some twinkling with small cross-shaped sparkles. A couple of tiny far-away planets or moons near the corners, one icy blue and one pale lilac. A soft cyan glow across the middle of the picture, like light shining up from below, so things placed in the middle stand out. The edges and corners a little darker.

Keep the middle of the picture fairly open and calm: no big planets, bright objects or busy detail there, because floating islands will be placed on top of it later. Keep the top strip and the bottom strip calm and darker too, because buttons and text go there.

Do not include: any text, letters or logos, any characters or creatures, any islands, ground, buildings or spaceships, any buttons, frames or other interface.

Style: pixel art, crisp hard pixel edges, no blur or smoothing, no photo look, not 3D. The same pixel size and the same kind of shading as the attached pictures.
```

## C: cherry blossom galaxy

```text
Make a background picture for a game's world select screen: deep space, in the same pixel-art style as the two attached pictures but with its own colours (described below). Use the attached pictures only for the pixel style; do not copy anything in them.

Size: 1920 x 1080 pixels, wide 16:9 landscape, filling the whole picture edge to edge.

What it shows: a magical night sky in space. Dark indigo and deep plum, fading to near-black at the edges. A soft, wide band of galaxy sweeping gently across the sky behind the middle, made of pink and pale rose star clouds with warm golden sparkles in it, like a river of cherry blossoms among the stars. Stars of a few sizes in white, pale pink and soft gold, some twinkling with small cross-shaped sparkles. A few tiny pink petal-shaped glimmers drifting in the sky. A couple of tiny far-away planets or moons near the corners, one golden and one rose. A warm golden-pink glow across the middle of the picture, so things placed in the middle stand out. The edges and corners a little darker.

Keep the middle of the picture fairly open and calm: no big planets, bright objects or busy detail there, because floating islands will be placed on top of it later. Keep the top strip and the bottom strip calm and darker too, because buttons and text go there.

Do not include: any text, letters or logos, any characters or creatures, any islands, ground, buildings or spaceships, any buttons, frames or other interface.

Style: pixel art, crisp hard pixel edges, no blur or smoothing, no photo look, not 3D. The same pixel size and the same kind of shading as the attached pictures.
```
