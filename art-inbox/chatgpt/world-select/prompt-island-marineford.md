# World select: the World 2 Marineford island (ChatGPT prompt, 2026-12-20)

Why: World 2 Marineford (One Piece) has only a stand-in frame on the world select (ROADMAP U.8). The owner pasted a
design doc for the world (Marineford as a PvZ2-style world: the crescent bay, Marine HQ, the execution platform, the
Moby Dick, Aokiji's frozen tsunamis) and asked for reference pictures for its island: "ideally i just want 3 of them.
so chatgpt looks thoroughly at them as well as the other islands we have for reference". The game writes the world's
name under the island, so the picture has no text.

What makes an island work (same ideas as Namek and Leaf Kingdom): a small slice of the world's place, readable at a
glance from its silhouette; one big landmark (here Marine HQ) and a few smaller things you recognise (the execution
platform, the frozen tsunamis, the Moby Dick); Marineford's own crescent bay as the island's shape; seen from a little
above; a rock underside tapering to a point, which the name sign covers, so the important things stay in the upper part.

Attach these five pictures from `art-inbox/chatgpt/world-select/marineford-refs/`, in this order (use a new ChatGPT
chat):
1. `1-our-namek-island.webp` (World 1, a copy of `assets/worlds/island-1.webp`): the style to match
2. `2-our-leaf-kingdom-island.webp` (World 3, a copy of `assets/worlds/island-3.webp`): the style to match
3. `3-marineford-layout.png`: Marineford as a 3D model: the crescent bay and HQ at the back (One Piece wiki,
   "Marineford Island.png", 1920 x 1080)
4. `4-marine-hq-tsunamis.png`: Marine HQ from the bay, Whitebeard's two tsunamis on both sides (One Piece wiki,
   "Whitebeard's Tsunamis at Marineford.png", 1920 x 1080)
5. `5-moby-dick.png`: Whitebeard's ship (One Piece wiki, "Moby Dick Infobox.png", 1734 x 849)
Pictures 3-5 were downloaded 2026-12-20 with the owner's OK ("Download them"), as the wiki's original PNGs
(`https://static.wikia.nocookie.net/onepiece/images/...`, `?format=original`), unchanged.
Other wiki pictures looked at, not attached: the overview, HQ close-up, Justice, the execution, Whitebeard arriving,
the frozen bay, the encircling walls, the town and the Summit War (links in the 2026-12-20 conversation).

Save what comes back in `art-inbox/chatgpt/world-select/` as `island-marineford.png`. Claude checks it (square,
see-through background, centred, nothing cut off, the landmark in the upper part, the same look as our islands).

```text
Make one floating island for a game's world select screen. I attached five pictures. Before you start, look closely at all five.
- Pictures 1 and 2 are two islands already in my game. Make this new island match them exactly in style, so all three look like a set: the same pixel-art style with the same chunky pixel size, dark outline and bright shading, the same square picture size, the same see-from-a-little-above angle, and the same kind of island (a flat top with things on it, and a rock underside tapering to a point, with a few small floating rocks around it).
- Pictures 3, 4 and 5 show what things in this new world look like. Use them only for the shapes and colours of the things described below, and redraw everything in the pixel style of pictures 1 and 2. Do not copy their anime or 3D style.

Size and background: a square picture, 1254 x 1254 pixels like pictures 1 and 2, with a transparent background (PNG). The island stands in the middle, about 85% of the picture's width, with empty space all around it; nothing touches the edges. If a transparent background is not possible, use a plain flat white background instead.

What it shows: a small, cute floating island that is a little piece of a great navy fortress by the sea, on the day of a big battle.
- The island's shape: the top of the island is shaped like the crescent bay in picture 3, a thick horseshoe of pale grey-white stone curving around a small round pool of blue sea water, with the open side of the horseshoe at the front. At the front, the sea water spills over the edge of the rock as a little waterfall.
- The big landmark, at the back in the middle of the horseshoe: the navy headquarters from pictures 3 and 4, a tall, stepped, white stone fortress with rows of small windows, topped by a red-and-white tiered pagoda tower with curved roofs, with two tall, pointed grey rock spires on either side of it. Leave the front of the fortress plain white: no writing or letters on it. It is the tallest thing on the island and the first thing you notice.
- In the stone plaza right in front of the fortress: a tall execution platform, a wide white stone staircase leading up to a small wooden platform on top. No people on it.
- On the two tips of the horseshoe, one on the left and one on the right: two huge sea waves like the ones in picture 4, curling up high, frozen solid into pale icy blue ice with white frost.
- In the pool of sea water inside the horseshoe: the ship from picture 5, small and cute, a white ship whose front is a big whale's head, with tall white sails.
- Along the inner edge of the horseshoe: a low dark grey steel wall with a few round black cannons on top pointing at the water.
- Underneath: layered grey and white stone getting narrower as it goes down and ending in a point near the bottom of the picture, with a few small floating rocks and a few small icicles hanging off the edges.

Keep the fortress, platform, waves, ship and bay in the upper part of the island (the top 60% of the picture): the bottom of the picture is only the rock tapering to its point, because a name sign will be placed over it.

The whole thing should read clearly even when small: a simple, chunky shape, strong colours, a clear dark outline around the island like pictures 1 and 2. Make it cute, creative and cool.

Do not include: any text, letters, numbers, symbols or logos (also none on the fortress or the sails), any characters, people or animals, any sky, clouds, suns or background scenery, any frames, buttons or other interface, any shadow underneath.

Style: pixel art exactly like pictures 1 and 2, crisp hard pixel edges, no blur or smoothing, no painted look, no photo look, not 3D.
```

## Result 1 and the changes it needs (2026-12-20)

The first island came back (saved as `island-marineford.webp`: 1254 x 1254, see-through background). The owner asked:
"can you research what happens in marine ford and then look at this image of the island and figure out what needs to
be changes". Research (One Piece wiki, "Marineford" and "Summit War of Marineford"):
- Marineford is a crescent-moon-shaped island of brick and steel with cannons on its edges. Marine HQ stands at the
  back: a big multistory Japanese-style palace on a huge white base; around it stand small mountains, each with a
  small building and a flag on top. An execution scaffold stands in the middle; Oris Plaza is the open square in
  front of it, with the Ox Bell at its front.
- The war: Whitebeard's quake sent two giant tsunamis at Marineford from both sides; Aokiji froze them and the whole
  bay ("Ice Age"), trapping the ships, so the battle was fought on the ice. The Moby Dick sat frozen in the bay. The
  steel Encircling Wall rose around the bay; Akainu's magma fists ("Ryusei Kazan") melted the ice and sank the
  Moby Dick. Ace was held high up on the scaffold; Luffy needed a bridge (Inazuma's) to reach it.

What is right: the two frozen tsunamis on both sides, the white stone, the cannons on the edges, the riveted steel rim
(the Encircling Wall), the Moby Dick, the plain fortress front and sails, the style.
What to change, most important first:
1. The bay is open water, but Aokiji froze it: make it ice with the Moby Dick stuck in it, the waterfall frozen.
2. The execution platform is a low wooden stage with stairs into the water, like a dock: make it a tall, slim white
   stone tower standing alone in the plaza with a small wooden platform on top.
3. The HQ is mostly pagoda on a short wall: make its white base much taller and stepped, the palace on top.
4. The two rock peaks are bare: give each a small red-roofed watch house and a plain white flag.
5. The island is a closed ring (O) around the bay: Marineford is a crescent (C), open at the front.
6. It fills the picture edge to edge (98% wide, the point touches the bottom): make it about 85% like the others.
Optional: one or two glowing magma rocks in the ice (Akainu), the Ox Bell at the front of the plaza.

Follow-up prompt for the same ChatGPT chat (it already has the five pictures):

```text
Great start. Please make a new version of this island with these changes, keeping everything else the same (the same pixel-art style, outline, colours, the two frozen tsunami waves on the sides, the cannons, the riveted steel rim around the bay, the whale-head ship, and no writing anywhere):
1. Freeze the bay. In the story an ice admiral froze the giant waves AND the whole bay, so the battle was fought on the ice. Turn the pool of blue water into a flat sheet of pale icy blue and white ice with a few cracks, with the whale-head ship stuck in the ice (ice around its hull, no waves). Freeze the little waterfall at the front too: a hanging fall of icicles instead of running water.
2. Fix the execution platform. It should be a tall, slim, square white stone tower standing on its own in the middle of the stone plaza, in front of the fortress, with a small wooden platform on top. It is high above the plaza (taller than the cannons, lower than the fortress), with no stairs down into the water and no people on it.
3. Make the headquarters taller: a much bigger, taller white stone base built in two or three stepped tiers, with the red-and-white Japanese palace with dark tiled roofs sitting on top of it. Keep the front of the white base plain, with no writing or symbols.
4. On top of each of the two grey rock peaks beside the fortress, put a small watch house with a red roof and a small plain white flag (no symbol on it).
5. Open the front of the island: the land is a crescent shape (like the letter C seen from above), not a closed ring. The two ends of the crescent stop short at the front, and the frozen bay runs between them right to the front edge of the island, where the frozen icicle waterfall hangs down.
6. Make the island a little smaller in the picture: about 85% of the picture's width with empty transparent space all around, like pictures 1 and 2. Nothing touches the edges, and the rock point at the bottom ends well above the bottom edge.
7. Add one or two small glowing orange magma rocks sitting in the ice, with a little steam, from the lava admiral's attack.
Same size (1254 x 1254) and a transparent background.
```
(Line 7 is optional: delete it to leave the magma out.) Save the new one as `island-marineford-v2.png`.

## Result 2 (2026-12-20)

Saved as `island-marineford-v2.webp` (1254 x 1254, see-through, 89% wide now). Done: frozen bay with the Moby Dick
stuck in it, icicles along the front, a stepped HQ base with the palace on top, watch houses and plain flags on the
peaks, an open crescent front. Still weak: one small magma rock that reads as a dark lump at game size; the execution
tower is short and stands against the fortress wall. Owner: "how much magma is there supposed to be". In the story,
a lot: Akainu's "Ryusei Kazan" rained many giant magma fists on the frozen bay, melting holes in it and sinking
Whitebeard's ships, the Moby Dick included (and earlier his blast on Jozu's iceberg scattered volcanic rocks). On the
island the ice stays the main look (Aokiji), with magma as a clear accent: three glowing rocks in melted holes.

Follow-up prompt for the same chat:

```text
Almost there. Make a new version with only these changes, keeping everything else exactly the same:
1. More magma, so it reads from far away: three glowing orange-and-red magma rocks instead of one, each a bit bigger (about the size of a cannon), with bright orange cracks. Each sits in a round hole it has melted in the ice, with dark blue water around it and white steam rising. Put one near the front of the ice, one beside the whale-head ship, and one near a frozen wave.
2. Make the execution tower taller and move it forward, so it stands on its own in the middle of the stone plaza, with open plaza all around it, not against the fortress wall. Its wooden platform on top should be higher than the top of the frozen waves.
Same size (1254 x 1254) and a transparent background.
```
(Line 2 is optional.) Save the new one as `island-marineford-v3.png`.

## Result 2b and a closer look (2026-12-20)

The owner sent the island again ("any other oddities you see?"), saved as `island-marineford-v2b.webp`: the same
picture as v2, only nudged a few pixels (now its rock point touches the bottom edge, 2 px left). Oddities found up close:
- the magma is a small pile of coal sitting on top of the ice; nothing melted (Akainu's magma melted holes);
- the execution tower is short, stands against the fortress wall and reads like a gate post or lantern;
- the fortress has no way in: a solid wall with tiny windows (the real base has a big gate with steps in the middle);
- one cannon (front left of the tower) points sideways at the tower instead of out over the bay;
- the rock point touches the bottom edge of the picture.
Fine as it is: the stepped HQ and palace, the peaks with watch houses and plain flags, the frozen waves, the open
crescent, the frozen bay, the Moby Dick, the riveted rim, the icicles. Smaller things left alone: the drawing is a
little smoother than Leaf Kingdom's chunky pixels (it doesn't show at game size); no town or Ox Bell (optional).

Combined follow-up prompt for the same chat (replaces the one above):

```text
Almost there. Make a new version with only these changes, keeping everything else exactly the same:
1. More magma, so it reads from far away: three glowing orange-and-red magma rocks instead of the one pile, each a bit bigger (about the size of a cannon), with bright orange cracks. Each sits in a round hole it has melted in the ice, with dark blue water around it and white steam rising. Put one near the front of the ice, one beside the whale-head ship, and one near a frozen wave.
2. Make the execution tower taller and move it forward, so it stands on its own in the middle of the stone plaza with open plaza all around it, not against the fortress wall. Its wooden platform on top should be higher than the top of the frozen waves.
3. Give the fortress a way in: a big arched gate in the middle of its lowest white tier, with a few wide steps down to the plaza, behind the execution tower.
4. Turn every cannon so it points out over the frozen bay, toward the front of the island.
5. Leave empty transparent space under the island: the rock point at the bottom must end well above the bottom edge of the picture.
Same size (1254 x 1254) and a transparent background.
```
Save the new one as `island-marineford-v3.png`.

## Result 3 (2026-12-20)

Saved as `island-marineford-v3.webp` (1254 x 1254, see-through; box 91..1164 x 20..1188). Owner: "how does this look?"
All five changes landed: three glowing magma rocks in melted holes with steam (they read at game size), a taller
execution tower standing on its own in the plaza with its platform above the frozen waves, an arched gate with steps
in the fortress base, the cannons turned to face out over the bay, and clear space under the rock point.
Left as they are (small): the tower stands left of the gate, not centred in front of HQ, and reads a little like a
plain pillar; the cannons now face the viewer, so far away they are round dark barrels.
Correction to Result 1, point 6: the other islands are NOT about 85% wide. Namek fills 98% of its picture
(12..1241) and Leaf Kingdom 96% (26..1227). This one is now 86% wide, so in the game it shows about 12% narrower
than them; game code can draw it a little bigger (the picture unchanged) when it goes in.
