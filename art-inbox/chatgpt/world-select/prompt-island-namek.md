# World select: the Namek island, World 1 (ChatGPT prompt, 2026-12-20)

Why: the world select (ROADMAP U.8) floats one island per world over space. The owner asked for Namek first, as a
test: "Frieza's ship, the blue trees, the blue grass, and ... the little shuttles as well. Just something cute and
creative and cool", made from the current World 1 level map. The game writes ALIEN PLANET, the difficulty and the
level count under it, so the picture has no text.

Version 2 (same day): the owner sent four show references (Frieza's ship, a Namek landscape with the small legged
ship, the dome houses, Namek cliffs) to attach and name in the prompt. Pictures 1-2 are our own art and set the
pixel style; pictures 3-6 only say what things look like.

What makes an island work (taken from the reference's ideas, not its parts): it is a small slice of the world's place,
readable at a glance from its silhouette (one big landmark, a few smaller things you recognise); you see its top from
a little above; it floats, with a rock underside tapering to a point; the name sits over the lower rock, so the
important things stay in the upper part.

How the game uses it: square picture, shown about a third of the screen wide in the middle (smaller and dimmed at the
sides when another world is in the middle), on the dark teal backdrop (Legacy) and the pink one (Story). The name
sign covers the bottom third of the picture, over the rock spike.

Attach all six pictures from `art-inbox/chatgpt/world-select/namek-refs/`, in this order (use a new ChatGPT chat):
1. `1-our-namek-map.png` (our Namek level map, a copy of `assets/world1-map-new.png`): the pixel style
2. `2-our-namek-board.png` (our Namek battle board, a copy of `assets/world1-board.png`): the pixel style up close
3. `3-frieza-ship.webp`: Frieza's ship
4. `4-namek-landscape.webp`: the trees, grass, rocks, water and the small ship on legs
5. `5-namek-dome-houses.webp`: the dome houses
6. `6-namek-cliffs.webp`: the cliffs with trees on top and more dome houses

Save what comes back in `art-inbox/chatgpt/world-select/` as `island-namek.png`. Claude checks it (square, see-through
background, the island centred, nothing cut off at the edges, the landmarks in the upper part, the pixel look) and then
lays it into the world select over the stand-in. Nothing is changed in the picture.

```text
Make one floating island for a game's world select screen. I attached six pictures:
- Pictures 1 and 2 are from my game (its level map and battle board for this planet). Draw the island in exactly their pixel-art style: the same chunky pixel size, dark outlines, shading and bright colours.
- Pictures 3 to 6 show what things on this planet look like. Use them only for the shapes and colours of the things described below, and redraw everything in the pixel style of pictures 1 and 2. Do not copy their drawing style or their layouts.

Size and background: a square picture, 1024 x 1024 pixels, with a transparent background (PNG). The island stands in the middle, about 80% of the picture's width, with empty space all around it; nothing touches the edges. If a transparent background is not possible, use a plain flat white background instead.

What it shows: a small, cute floating island that is a little piece of this alien green planet, seen from a little above so you can see the top of it.
- The ground on top: turquoise-blue grass like pictures 2 and 4, with a few tiny red mushrooms like picture 4.
- Trees: three or four of the planet's trees: tall thin orange-red trunks with round puffy dark-blue tops (picture 4), one or two of them taller than the rest, plus a couple of small ones.
- Houses: one or two of the white dome houses from pictures 5 and 6: rounded domes with short pointed spikes on top and a row of round blue windows.
- The big landmark, on one side of the top: the big round spaceship from picture 3, resting on the grass and clearly the first thing you notice. Keep what makes it recognisable: a wide white-grey saucer dome with a round hatch on top, a purple glass bubble window at the front, an orange-brown ribbed band around its upper side, a black band with small round blue-purple windows, big yellow oval lights around the rim, and curved claw-like landing legs underneath. Simplify the small details so it still reads clearly when the island is small.
- The little ship: one or two of the small round white ships on four thin legs from picture 4, with pointed spikes and big round dark windows, standing on the grass with a puff of white smoke, as if it just landed.
- Water: a tiny stream running across the grass and pouring off the edge as a little waterfall into the sky.
- Underneath: layered tan and orange-brown rock like the cliffs in pictures 4 and 6 and the rock pillars in picture 1, getting narrower as it goes down and ending in a point near the bottom of the picture, with a few small floating rocks around it and a few roots hanging off the edges.

Keep the ships, houses and trees in the upper part of the island (the top 60% of the picture): the bottom of the picture is only the rock tapering to its point, because a name sign will be placed over it.

The whole thing should read clearly even when small: a simple, chunky shape, strong colours, a clear dark outline around the island like pictures 1 and 2. Make it cute, creative and cool.

Do not include: any text, letters, numbers or logos, any characters, people or creatures, any sky, clouds, suns, planets or background scenery, any frames, buttons or other interface, any shadow underneath.

Style: pixel art like pictures 1 and 2, crisp hard pixel edges, no blur or smoothing, no painted or watercolour look, no photo look, not 3D.
```
