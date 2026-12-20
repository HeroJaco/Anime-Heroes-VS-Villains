# Anime Heroes vs Villains: Roadmap

The step-by-step build plan for [DESIGN.md](DESIGN.md).

**Art is locked:** Claude never draws, generates, recolors or replaces art, and never imitates art with shapes drawn in code (see CLAUDE.md). Steps marked 🎨 need art from you first: Claude gives an exact spec (size, contents, file name) in [ART-SPECS.md](ART-SPECS.md) and waits.

**How we work:** one step per session. Before each step, Claude explains what will change and waits for an OK; then builds it, tests it (opened from disk and served), commits it, and explains how to test it. The game stays playable after every step.

Mark steps done by changing `[ ]` to `[x]`.

---

## Where the game is today (December 2026)

What exists, so each step knows what it builds on:

- **Loading screen** (`js/loader.js`, `assets/loading-screen.png`): progress bar and "click to start", then the game appears.
- **Menu:** a main menu after the loading screen (mode signs, featured hero); the nav bar (Menu, Play, Team, Summon, Traits) is still there inside the screens.
- **Worlds:** (as of step 2.4) World 1 has 7 levels (1-7 is the boss); World 2 is a locked Marineford slot. Before that, two worlds with 3 levels each:
  - *Alien Planet* (art: `assets/alien-board.png`): villains Goo Blob, Star Raider, Crag Hulk; boss Overmind Zorvax.
  - *Harbor Fortress* (art drawn in code): pirates and marines; boss Admiral Tidebreaker. Retired in step 2.4.
- **Heroes:** 11 generic original heroes (Coin Support, Brawler, Yuki, Bakuha...). 3 have custom PNG portraits; the rest are drawn by code.
- **Roles in code:** `coin`, `shoot`, `brawl`, `beam`, `lob`, `wall`, `bomb`. No elements yet; only a "slow" flag on shots.
- **Board:** a hand-measured 5 x 8 grid matched to the painted board, with the HUD frames painted into the image.
- **Battle:** waves are random, per level. Coins fall from the sky and come from money makers. One-time lane sweep per row (the "lawnmower"). Speed x1/x2/x3, pause, shovel, 3-level in-match upgrade.
- **Summon and traits:** working. Banner per world, 70/25/5 odds, pity at 40, stars from duplicates, traits with reroll tokens.
- **Gaps against the design:**
  - Heroes come only from summons; nothing unlocks by playing.
  - Waves are random, not authored per level.
- **Small bugs found:**
  - Stray `</script></body></html>` after the closing `</html>` in `index.html`.
  - `game.js` refers to hero ids that no longer exist (`unit_03` in the ultimate banner, `unit_08` as the World 2 gift).
  - Page title says "Chibi Lane Defense".

---

## Phase 1: Foundation

- [x] **1.1 Cleanup.** Fix the small bugs above; rename the page title and header to Anime Heroes vs Villains. No gameplay change.
- [x] **1.2 New board image (🎨 you make it).** You make `assets/world1-board.png`, with the HUD frames painted in, to the spec in [ART-SPECS.md](ART-SPECS.md). Claude makes no art. Until it arrives the current board stays exactly as it is.
- [x] **1.3 Line the code up with the new board.** Code only: one board definition (5 rows x 9 columns) matching the image, tile hit areas, and where heroes, villains, coins and projectiles sit. Load the new image; the old `alien-board.png` stays untouched. *(Harbor Fortress is drawn by code and would need its own board image to use the new grid; decide then.)*
- [x] **1.4 3/4-view characters.** Heroes and villains stand on their tile, lower rows draw in front, shadows under feet, shots and beams line up at chest height, one consistent sprite scale.
- [x] **1.5 Lane guards (🎨 needs a sprite from you).** The base is part of your board image. The lane sweep (the lawnmower) gets a sprite you make; Claude only places and animates its position.
- [x] **1.6 Loading screen polish.** Code only, art untouched: progress-bar timing, "click to start" timing, clean fit at every window size.
- [x] **1.7 Money feel.** Code only, same amounts as today (rebalancing is a separate decision). Collected coins fly in an arc to the coin counter and the number pops as each lands; hero coins pop out with a hop and bounce beside the hero; sky coins drift down slowly with a gentle sway and a soft glow; coin sizes (small 10, normal 25, big 50); the counter flashes and the card shakes when you can't afford a hero. Money is your **yen bundle** sprite (🎨 done), drawn a bit larger than a coin; on-screen text says "yen".
- [x] **1.8 Game feel.** Code only: moves, scales and tilts your existing sprites, never redraws them. Idle "breathing" (slight squash and stretch, out of sync per hero); attack recoil (lean back, snap forward); a small knockback jiggle when villains are hit; villains tip over, slide and fade when defeated; heroes drop in with a squash bounce and a dust puff when placed; the level-end gift card grows toward the camera. *(Later, needing your art or OK: white hit flash, element deaths like ash and ice, popping heads.)*
- [x] **1.9 Main menu (🎨 needs art from you).** PvZ-style screen after the loading screen: big clickable signs for each mode (Legacy, Roguelike, Summon, Infinite, Challenges; unbuilt modes show "Coming soon"), a featured hero posed on the side (your art), set from one data field so it can change each update. The old nav stays reachable inside modes.
- [x] **1.10 Data shape.** Give every hero a `role` from the 8 design roles and an `element`; give villains a `tier` (grunt / heavy / boss); move worlds and levels into data. No behavior change; the game plays the same.

## Phase 2: Legacy, World 1 (Dragon Ball, Alien Planet)

- [x] **2.1 Split the two sides.** Legacy battles use base stats only: no stars, no traits. Save file gets separate Legacy progress, Legacy heroes and a Legacy team, with the old save converted, not wiped. Legacy heroes unlock by playing: 3 starters, then one per level (for now the current heroes stand in: 1-1 Yuki, 1-2 Bakuha, 1-3 Akane, 2-1 Rook, 2-2 Gus, 2-3 Mae; step 2.8 swaps in the real ones). The Team screen has a Legacy team and a Summon team.
- [x] **2.2 Menu look (🎨 art: `ui-kit.png` used, `ui-icons.png` needs a redo).** Done: every screen sits in your panel frame (cut into 9 pieces so the corners keep their shape), each screen title is on your plaque (text colour per screen: Legacy gold, Team teal, Summon purple, Traits blue), nav and team tabs use your tab pieces, buttons use your four colours (level green, boss red, summon gold, back blue), the result box has your round close button, Traits shows the hero in your slot frame, and hero cards sit in your rarity frames with the name on the strip. All text stays in the pixel font. **Still waiting:** `ui-icons.png` again with a truly transparent background; until then the emoji (gem, token, stars) stay.
- [x] **2.2b Home-only navigation.** No tab bar. Every screen (Legacy worlds, Team, Summon, Traits) is reached only from the Goku home menu and leads only back to it: the round close button in the panel corner, a blue Menu button under the title, or Esc. Battles still return to the world list.
- [x] **2.3 Legacy map screen (🎨 art used: `legacy-bg.png`, `world1-map.png`, `level-nodes.png`).** Done: a full-screen Legacy screen on your shrine background. Left: world cards (a crop of each world's board, name, star total, CLEAR stamp, lock). Middle: your World 1 map with a node on each clearing (measured from the art) and the boss node on the arena, each locked, open (bobbing), cleared (with its stars) or boss. Clicking a node fills the preview panel: level, waves, the villains coming, the star rule, the loot (gems, tokens, hero unlocked on first clear) and a big green PLAY. Stars: up to 3 per level (clear, no lane guard used, no hero lost); the best is saved in Legacy and shown on the result box. World 1 has 3 levels for now, so 4 clearings show a locked marker until step 2.4 fills them. World 2 has no map art yet, so its battle board stands in with the nodes in a row. *(Normal/Hard: later.)*
- [x] **2.4 Authored levels.** Done: World 1 has 7 levels written as data (each wave lists its villains), filling your map's 6 clearings plus the boss arena: 1-1 to 1-6 each unlock a hero (1-4 Rook, 1-5 Gus and 1-6 Mae stand in until 2.8), 1-7 is the boss. Levels 1-1 to 1-3 match the old random waves on average; 1-4 to 1-7 build up from there (2.17 tunes them). Harbor Fortress is retired (its levels, villains, code-drawn board and summon banner). World 2 is now **Marineford** (One Piece): it shows locked until World 1 is cleared, then "Coming soon".
- [x] **2.5 Status effects, part 1.** Done: a shared element system (`ELEMENTS` in `game.js`): a hero's element decides what its hits do. **Ice:** each hit slows for 2.5 s (half speed); 5 hits while slowed freeze the villain for 1.6 s (no moving, no biting), then 4 s before it can freeze again; bosses slow but never freeze. **Fire:** each hit burns for 3 s at 30% of the hit per second, and fire melts ice (ends slow and freeze). Simple code effects drawn around the villain, never over its sprite: frost ring and snowflakes (slowed), ice-block outline with icicles (frozen), flames and embers (burning), and a small pixel icon over the head. Also fixed: Bakuha's bomb no longer counts as a lost hero for stars. *(Decided: all 5 elements; simple code effects for now, your art can replace them.)*
- [x] **2.6 Status effects, part 2.** Done: **Lightning** hits jump to up to 2 nearby villains (this lane or the next, within 1.5 tiles) for half damage, drawn as a jagged bolt; each villain hit has a 20% chance to be stunned for 0.8 s (sparks over the head). **Curse** marks a villain for 4 s: it takes 25% more damage from everything (purple wisps). **Wind** hits have a 25% chance to knock a villain back 0.45 tiles (white gust); Gus's old shove now runs through this, with the same numbers. Bosses are never stunned or knocked back. **Weaknesses:** each villain has one (`weak` in `FOES`) and takes 1.5x damage from it, shown as a coloured number with "!"; the level preview lists each villain's weakness. For now: Goo Blob weak to Fire, Star Raider to Ice, Crag Hulk to Curse, Zorvax to Fire (the Dragon Ball villains get their own in 2.10+). Each status has a small pixel icon over the head.
- [x] **2.7 Battle effects.** Done, all code-drawn: (1) special moves (Tetsu's Arcane Field, Akane's Crimson Field) get a slanted banner that slides across with the move name, hero sprite and name, and an "AOE" tag, coloured by element (gold when none); move names live in hero data (`move`, `tag`); (2) shout callouts over heroes (the move name, "KABOOM!" for Bakuha, an occasional "HYAH!" for melee); (3) bold outlined damage numbers that pop and float, bigger for crits, weaknesses and big hits, with short forms like "12.5K"; (4) loot pops out under the level-end prize card ("NEW HERO!", "+300 GEMS!", "+5 TOKENS"); (5) melee heroes lunge half a tile at their target and back; (6) a white-gold impact star on big hits, and a short screen shake when a boss arrives, a bomb goes off or a special move fires (off when the device asks for reduced motion). Also fixed: the prize card now remembers what was won. *(Later, needing your art or OK: element effect sprites such as explosions, ice crystals, feathers and spinning blades; a glowing outline on powered-up heroes.)*
- [x] **2.8 World 1 heroes.** Six heroes, one unlocked per level, covering the core roles. 🎨 You make a sprite for each. Decided: real Dragon Ball Z characters (see DESIGN.md "Character roster"): starters Goku, Krillin, Bulma; unlocks Vegeta, Gohan (SS2), Piccolo, Tien, Android 16, Chiaotzu. Most popular first (owner's call). **In progress:** the first 8 sprites are in (2026-12-16). Goku and Krillin now stand on the old Tetsu and Ren slots (same stats); Vegeta (shooter) unlocks at 1-1 and Gohan SS2 (lightning shooter) at 1-2, so Yuki and Bakuha are summon-only now. Villains: Frieza Soldier, Appule, Nappa and Cui replace the Goo Blob, Star Raider, Crag Hulk and Visor Trooper. Sprites are built into `js/sprites-w1.js` by `tools/build_sprites.py`. **Second batch (2026-12-16):** Bulma now stands on the Coin Support slot (same stats). Piccolo (lobber, Hellzone Grenade, Mae's stats) unlocks at 1-3 and Chiaotzu (fire 3x3 self-destruct, Bakuha's stats) at 1-6, so Akane and Mae are summon/World 2 only. Villains: Zarbon (heavy armor; turns into his monster form when it breaks), Burter (fast), Android 19 (shield; palms break when it breaks), Cell Jr. (flying), Saibaman (digger), Captain Ginyu (captain), Raditz (tailed smasher), Majin Buu (regrowing smasher). `bare:` on a villain = the picture shown once its armor or shield is gone. Chiaotzu, Cell Jr. and Saibaman are built shorter (82, 78, 70 px). Frieza's five sprites (frieza-pod, -2, -3, -4-chill, -4-distraught) are built in, waiting for the boss in 2.14. **All World 1 unlocks are DBZ now:** Tien (slow, Ice, Yuki's stats) unlocks at 1-4 and Android 16 (wall, Wind, Gus's stats) at 1-5, so Rook and Gus are back to World 2 only; the Field Medic is Babidi. Until their sprites exist they borrow, unchanged: Tien Yuki's, Android 16 Gus's, Babidi Appule's; saving tien.png, android-16.png or babidi.png and rebuilding swaps the real art in. **Show-accurate pass (2026-12-16):** mechanics that don't match the character were taken out of World 1 (saved for later worlds): Tien is a heavy Tri-Beam shooter (45 damage every 3 s, no Ice); Android 16 a plain wall (no Wind); Chiaotzu's blast has no burn; Krillin is labelled Brawler; Android 19 absorbs ki (shots, beams, lobs) but punches go through; no World 1 villain has a weakness; the healer is out of World 1 (its places in the waves went to Appule), so Babidi's art isn't needed yet; Frieza's hold on a hero is his telekinesis ("HELD!", purple), not ice. **Tien, Android 16 and Babidi art in (2026-12-16):** Tien and Android 16 now use the owner's sprites (Android 16 built taller, 112 px); Babidi's sprite (72 px) is built in but unused while the healer is out of World 1. Every World 1 hero and villain now has its own art. Still optional: cui-bare (Cui's armor-off look). **Balance pass (2026-12-16):** Babidi added to 1-6 and 1-7 (Majin mark = rally); 1-1 and 1-2 are learning levels where used lane guards come back; Death Beam lowered, Chiaotzu's blast raised to 1500. Results and method: DESIGN.md "World 1 balance". **10 levels (2026-12-16):** challenge levels at 1-4, 1-7 and 1-9 (DESIGN.md "World 1: 10 levels"); Frieza is now 1-10. **Wide Namek map (2026-12-16):** the owner's world1-map-new.png (2172 x 724) replaces world1-map.png on the Legacy screen: 9 pads and the arena measured from the art, the strip scrolls sideways (drag, mouse wheel, arrows) and opens on the selected level. world1-map.png stays in assets, unused.
- [x] **2.9 Team pick screen.** Done: PLAY on the Legacy map opens a "Choose your team" panel over the map while the level preview (villains and their weaknesses) stays beside it. Six team slots on top (click to remove), your Legacy heroes below (click to add or remove) with cost, role and element, and a "Strong vs ..." line when a hero's element is a villain's weakness in this level. FIGHT! starts the level (off while the team is empty); Back to map, Esc, or picking another level closes it. It edits the same Legacy team as the Team screen.
- [x] **2.10 Villain types, part 1.** Done, with stand-in art (each borrows a current villain's sprite, unchanged): **Visor Trooper** (armor 370, cone-style) and **Elite Trooper** (armor 1100, bucket-style): armor soaks every hit first, then breaks off ("ARMOR OFF!") and the rest goes to health. **Speed Scout**: fast (44 vs 26), low health. **Shield Trooper** (shield 800): the shield soaks straight hits (shots, beams, punches) but not lobs, bombs, burns, lightning jumps or special moves. Armor and shield scale with level health, show as a grey or steel-blue bar with a small icon above the health bar. Levels 1-3 to 1-7 bring them in one by one (Visor 1-3, Scout 1-4, Shield 1-5, Elite 1-6), mostly swapped for Star Raiders and Goo Blobs. The level preview now lists the villains actually in each level, with their type. 🎨 Real sprites: ART-SPECS.md "World 1 villain types".
- [x] **2.11 Villain types, part 2.** Done, with stand-in art: **Sky Drone** (flying: hovers half a tile up over its ground shadow, passes over heroes without stopping, can't be punched or lobbed; shots, beams, bombs and specials hit it; weak to Wind). **Burrow Trooper** (digger: travels underground leaving a dust trail, can't be hit there, pops up near the far left with "POP!", is dazed 0.7 s, then walks right into heroes from behind; turns back at the far end). **Field Medic** (healer: every 4 s heals villains within 1.6 tiles in its lane and the next ones by 15% of their health, green ring and "+" numbers). **Squad Captain** (heavy: villains near it move 35% faster, shown by a red arrow icon). Brought in one per level: Drone 1-4, Burrower 1-5, Medic 1-6, Captain 1-7. 🎨 Real sprites: ART-SPECS.md "World 1 villain types".
- [x] **2.12 One-shot heroes.** Done: a shared system (`attack:'oneshot'`, `os` = the move): the hero drops in, poses, strikes once, then hops up and shrinks away; it never counts as a lost hero, and villains walk past it once it has struck. **Blast** (Bakuha now, Hana later): the tile blinks for 1 s, then a 3x3 hit. **Counter**: the tile pulses while armed; the first ground villain within about a tile (front or back) gets a leap and a 3000 hit that goes round shields (flyers and diggers underground don't set it off). First counter hero: **Jin, Counter Monk** (Epic, 75 cost, 25 s cooldown) on the World 1 summon banner, borrowing Ren's sprite until his own art (ART-SPECS.md "Jin"). Summon heroes have no battle mode yet (Infinite comes in step 3), so Jin is playable once that arrives. The other one-shot moves (lane fire slash, buried tag, screen freeze, scorch blast, seal) arrive with later heroes.
- [x] **2.13 Heavies.** Done, with stand-in art (the Crag Hulk's sprite, unchanged, drawn bigger): **Tailed Brute** (Raditz-inspired original: 1800 health, 1.15x size; instead of biting, leans back for 0.7 s and smashes the hero in front for 700 every 2.6 s, with a blast, "SMASH!" and a screen shake; weak to Ice). **Bubble Glutton** (Buu-inspired original: 3200 health, 1.3x size, very slow; smashes for 2000 every 3.6 s, so only walls survive a hit; regrows 2% of its health per second after 3 s without being hit, not while burning; weak to Fire). Brutes from 1-6, Gluttons in 1-7. 🎨 Real sprites: ART-SPECS.md "World 1 villain types".
- [x] **2.14 Frieza boss, part 1.** Done: Frieza replaces Overmind Zorvax as the 1-7 boss (12,000 health before the level boost, weak to Ice, summons 2 soldiers every 8 s). Five forms, written as data (`phases` on the villain: where each starts on the health bar, its sprite, size and name). **Hover pod** (100% to 80%): glides in and hangs over the last column of the middle lane; it counts as being in every lane, so every hero can hit it, and it never bites. **Second form** (80%), **third form** (60%), **final form** (40%) walk down the middle lane. **Last stand** (15%): the serious pose, and he moves faster. Crossing a line: banner with his line, flash and shake, and 1.6 s where he stands still and can't be hurt; a big hit can't skip a form. **Boss bar** at the top: the form's name, "Phase 2 / 5", and a line at each form change (lines already passed go dark; the bar flashes purple while he transforms).
- [x] **2.15 Frieza boss, part 2.** Done, set per form as data (`beam`, `freeze` on each phase). **Death Beam:** a lane with heroes in front of him flashes red for 1.2 s while he stands still, then a purple beam hits every hero in that lane in front of him (pod 200 every 9 s; second and third form 250 every 8 s; final form 300 every 7 s; last stand 300 every 5 s). **Opening:** after each beam he flashes and takes double damage for 2.5 s ("OPENING!"). **Freeze** (from the third form): one random hero is frozen in ice and can't act (4 s every 12 s, then every 10 s, last stand 5 s every 8 s); one-shot heroes are never frozen or beamed. A form change cancels a charging beam. **Victory:** "FRIEZA DEFEATED!", every villain left is blown away, 2 s of explosions around him, then the win screen.
- [x] **2.16 Rewards and upgrades.** Gems for each level (more on first clear), "new hero unlocked" card, one simple upgrade per hero in Legacy. A results screen: the stars earned, loot popping in, and each hero's damage as coloured bars (like the after-battle stats in Anime Pixel Legends). **Part a done (2026-12-16):** the results screen after every fight: the three stars pop in one by one (earned ones gold) with each star's rule ticked or crossed, "New best!", gems and tokens counting up with a "First clear!" tag, a "NEW HERO!" card (sprite, role, cost, element) when a level unlocks one, a challenge line on challenge wins, and "Damage dealt" bars per hero placed (element colour; lightning jumps and burns count for the hero that caused them) plus "Money made" for Bulma. Losses show the bars too. **Part b done (2026-12-16):** one upgrade per Legacy hero, bought on the Team screen (Legacy tab) for 1000 gems with a two-tap buy (the first tap asks, the second spends). Money makers drop cash 25% sooner, walls get +25% health, every other hero +25% damage. Upgraded heroes show "▲ Upgraded" on their card and a ▲ on the team-pick screen. Levels stay balanced without it, so it's a bonus. Saved as `legacy.up`.
- [ ] **2.17 World 1 balance pass.** Play all 6 levels start to finish and tune costs, health and waves.

## Phase UI: Menu screens (started 2026-12-20)

The owner paused the animation work (villain walks, Nappa's ChatGPT walk) to move the rest of the game forward. They asked for five screens: a **team view**, an **index** of every character, a **reworked summon banner**, a **daily login** and a **battle pass**.

**How they're designed:** by the ten ideas in [DESIGN.md](DESIGN.md) Part 3 ("How our screens are designed"). The owner's reference screenshots from other games (`art-inbox/ui-refs/`) were studied for *why* they work; nothing in them is copied (no parts, events, titles or names). Every screen keeps our own look. **No special events for now:** each screen is the basic, always-on version (no event passes, limited banners, event tabs or countdown timers) until the game has events.

**How the art works:** ChatGPT makes the art *pieces* (icons, frames, tiles) from Claude's prompts, the same way it made the UI kit, rarity frames and summon art. No piece has text or show characters in it. The code builds each screen and writes every name, number and label in the pixel font. Heroes and villains are the sprites already in the game. Each screen is built first with the current UI kit and emoji icons, so it can be played and judged straight away. When a piece arrives, it takes the place of its stand-in with no change to the layout.

**Order:** team view and index first, because summon, login and the pass hand out heroes and currency and need a good place to show what you own. One step at a time, each with the owner's OK first (see "How we work").

- [ ] **U.1 Art prompts (🎨 you make them in ChatGPT).** Claude writes the prompts in [ART-SPECS.md](ART-SPECS.md), "Menu screens". You can make them in any order and at any time: no step below waits for them. Claude checks each picture when it lands, especially that the background is truly see-through (`ui-icons.png` and `summon-seals.png` came back with a grey haze last time). Results go in `art-inbox/chatgpt/ui/`. **Prompts 1-3 written 2026-12-20; 4-7 rewritten the same day from the design ideas.** **All 7 pictures arrived the same day** (`art-inbox/chatgpt/ui/`): checked, truly see-through with clean edges, on the 8 px art-pixel grid, no text, every piece separate. Waiting for the owner's OK to put them in `assets/`.

  | File | Pieces | Used in |
  |---|---|---|
  | `assets/ui-icons.png` (the redo, now bigger) | gem, reroll token, summon ticket, pass XP, gift box, gold star filled and empty, padlock, check mark, red "!" badge, hourglass, boss emblem, hanko stamp, cherry blossom, treasure chest | every screen; replaces the emoji |
  | `assets/ui-stat-icons.png` | role icons (money, shooter, brawler, wall, slow, lobber, area, trap, one-shot), element icons (ice, fire, lightning, curse, wind), stat icons (health, damage, attack speed, recharge) | U.2, U.3 |
  | `assets/villain-frames.png` | card frames for grunt, heavy and boss, like the hero rarity frames | U.3 |
  | `assets/banner-frames.png` | banner list card (normal and selected), a big featured showcase frame, three blank corner ribbons | U.4 |
  | `assets/login-cards.png` | small day cards (coming, claimed, coming big-prize, claimed big-prize) and the big "today" card (normal and big-prize) | U.5 |
  | `assets/pass-track.png` | free and premium reward tiles (not reached, ready, claimed), the road between them (empty and lit), tier markers (not reached, reached, current) | U.6 |
  | `assets/pass-showcase.png` | the tall alcove where the advertised hero stands, a season emblem, the XP bar (track and fill) | U.6 |

  Backgrounds reuse `legacy-bg.png` and `summon-bg.png` unless you want new ones. Optional later: menu signs for Index, Daily and Pass (until then they are plain buttons on the menu bar).

- [ ] **U.2 Team view ("Heroes").** One screen in place of the long scrolling Team page.
  - **What matters most goes first:** your 6 team slots across the top, each showing the hero's face (a crop of their own sprite, so they're easy to recognise small), name and stars. Click a slot to take the hero out.
  - **Then the tools:** Legacy team / Summon team tabs (kept apart, as now), search, role, element and sort, and a counter: "Team 4 / 6 · Owned 8 / 13".
  - **Then your collection:** the heroes you own on that side as face tiles in their rarity colour. Markers always sit in the same corners: element top-left, a tick top-right when in the team, stars or ▲ (upgraded) along the bottom. Click a tile or drag it to a slot.
  - **The detail panel on the right answers "how good is this hero, and how do I make them better?"** Big picture, name, rarity; role and element as pills; stats with icons (cost, health, damage, attack speed, recharge); the special move; then the way to improve: stars and trait on the summon side (a button opens Traits), the one gem upgrade on the Legacy side (same price, still two taps). Add (green) / Remove (red) at the bottom.
  - Side: both. Rewards: none. No balance change. The "Choose your team" panel on the Legacy map stays as it is.

- [ ] **U.3 Index ("Collection").** Every character in the game. A new Index button on the menu bar.
  - **Browse on the left, look closer on the right.** Heroes / Villains tabs, filters (world, rarity, side) and a long-term goal counter: "Heroes found 6 / 13 · Villains seen 9 / 14". For now: the 13 heroes you can get (9 Legacy, 4 summon-only) and the 14 World 1 villains, Frieza included. World 2 joins with Marineford.
  - **Not found yet stays visible, clearly locked,** so you know what's out there (silhouette or padlock card: see the decisions below). A "NEW" marker sits on each fresh find until you look at it.
  - **The detail panel:** the picture is the biggest thing; role, element, side and world as pills; stats with icons and a simple grade (S / A / B / C, compared with every other hero or villain) so the numbers mean something; how to get it ("Legacy: clear 1-3", "Summon: World 1 banner, Epic, 8.3%"). Villains: their type (armor, flying...) and what they do in one line. Buttons jump to Team or Summon.
  - A villain counts as seen once it appears in one of your battles (a new save field). Villains in levels you've already cleared count from the start.
  - Side: both, look-only. Rewards: none.

- [ ] **U.4 Summon rework.** Keeps your shrine, pedestals, seals and reveal. One clear flow from left to right: **pick a banner → see who's in it → see your chances → pull.**
  - **Left:** the banner list. World 1 now; World 2 when Marineford exists; a Standard banner later. Each banner is a picture card (its featured hero's own sprite on a slice of the shrine), and the one you're on glows. Short tags in corner ribbons, such as "NEW".
  - **Middle, the biggest thing:** the featured showcase, with the banner's heroes standing in it, names in their rarity colours. "Tap for details and odds" opens every hero's exact chance.
  - **Pity as progress:** "Mythic pity 12 / 40" as a bar.
  - **Bottom, the brightest buttons:** Summon ×1 and ×10 with their cost, your gems and tickets beside them, and one line on where to earn more gems.
  - **Summon tickets** (new): a free ×1 pull on any open banner. You get them from the daily login and the pass.
  - Side: Roblox side. Rewards: heroes, as now. Odds and the pity of 40 stay the same.

- [ ] **U.5 Daily login.** A 7-day reward window.
  - **Today's reward is the one thing to look at:** the biggest, brightest card, with the one big green Claim button.
  - **The other days are smaller:** claimed days get a red stamp, coming days stay visible with a padlock, and day 7 (the best prize) has its own ornate card.
  - **Progress:** a "Day 3 of 7" bar and a one-line status ("Ready to claim!", then "Come back tomorrow for Day 4").
  - One claim per calendar day (the device's clock). A missed day doesn't reset you: you carry on from the next day. After day 7 it starts again at day 1. It opens once a day after the loading screen when a reward is waiting; a Daily button on the menu bar shows a red "!" until you claim.
  - Draft rewards (written as data, easy to change): day 1 💎100, day 2 🎲3, day 3 💎150, day 4 🎲5, day 5 💎200, day 6 💎150 + 🎲5, day 7 💎600 + 1 summon ticket. About one free ×10 summon a week.
  - Side: the whole account; it pays only summon-side things (gems, tokens, tickets).

- [ ] **U.6 Battle pass.** The basic, always-on pass: "Season 1", **50 tiers**, no end date until Season 2 exists.
  - **The prize is on show:** the hero the pass is advertising (its tier-50 reward) stands big on the left, in a lit alcove, beside the start of the track.
  - **The track runs left to right:** free rewards in a row on top, premium rewards in a row below, and a road between them with a numbered marker for each tier. The part you've travelled is lit. It scrolls sideways and opens at your current tier.
  - **Valuable looks valuable:** free tiles are wood, premium tiles gold. Rewards you haven't reached are plain, ready ones glow, claimed ones get a stamp, and premium ones you can't take yet show a padlock.
  - **Top:** the season emblem, "Tier 12" and the XP bar ("40 / 100 XP"), and one line: "Earn XP from every battle and your daily login".
  - **Bottom:** one big Claim All.
  - XP from battles (more for a win, a little for a loss) and the daily login claim; quests (3.9) add more later. Rewards: gems, tokens and summon tickets, never anything that enters Legacy. The season, its tiers and rewards are data, so Season 2 is mostly new data.
  - A Pass button on the menu bar with a red "!" when a reward is ready.
  - **Decide before building** (see the decisions below): the premium row, Legacy XP, and the advertised hero.

When a picture from U.1 arrives, Claude puts it in place of its stand-in in every screen that uses it, checks it from disk and served, and commits it; that is part of whichever step is current, not a step of its own.

### Phase UI decisions

| Decision | Options | Needed by |
|---|---|---|
| Premium row of the pass | (a) unlock it with gems; (b) show it locked: "comes with the Roblox version"; (c) no premium row. The browser game never takes real money. | U.6 |
| Pass XP from Legacy battles | Recommended yes: Legacy is the only mode you can play now, so without it the pass can't be earned until Infinite (3.4). Rewards still stay on the summon side. | U.6 |
| The hero the pass advertises (tier 50) | (a) a hero already on the summon side, such as Akane (Mythic); (b) a new pass-only hero, which needs a character and art from you. | U.6 |
| Free gems and the Legacy upgrade | Gems from the login and pass can also buy the one Legacy upgrade per hero (DESIGN.md Part 2, section 9, problem 4). Recommended: leave it for now, fix it with Legacy-only currency later. | U.5 |
| Epic pity | Optional: a guaranteed Epic every 10 pulls. It is a balance change, so only with your OK. | U.4 |
| Not-found characters in the Index | Dark silhouette (as the Team screen does now) or a padlock card with "???". | U.3 |

## Phase 3: Roblox side

- [x] **3.1 Summon screen (🎨 art done: `summon-bg.png`, `summon-pedestal.png`; uses the UI kit and rarity frames).** Banners built from world data, World 1 heroes on the banner, posted odds and pity kept, and stars and traits apply only on this side. The look: banner tabs along the top (World 1, World 2, Standard); the featured heroes standing on your pedestals, each with a name plate, rarity and odds; a secret hero shown as a dark silhouette with "???"; a side column with the odds in rarity colours and a pity bar ("Mythic pity 12 / 40"); big Summon ×1 and ×10 buttons with their cost. *(Decided 2026-12-17: no, banners keep their own heroes; Legacy unlocks are never added.)* **Built 2026-12-17:** a 16:9 stage like the Legacy map (`renderSummon()`): the shrine behind, the Mythic on the floor circle, Epics on pedestals, Rares in the front corner, each with a name plate (rarity, own odds, your stars); banner tabs (World 2 locked until it exists); a side panel with odds, the pity bar and Summon ×1 / ×10; results over the stage until OK or Esc. Phones get a scrolling column. The secret "???" hero is left out: it would mean darkening art in code; the owner can make a silhouette image if wanted. Not yet used: `summon-seals.png` (step 3.2, needs a clean transparent background first).
- [x] **3.2 Summon reveal (🎨 art done: `summon-seals.png`, rarity frames).** The animation after pressing Summon: your seal appears and shakes, then bursts in the colour of the best rarity pulled (blue, purple or gold, with more shake and flash for Mythic). Then each hero is revealed one at a time on a card in its rarity frame, with name, stars and "NEW!" or "+1 STAR" for a duplicate, a "3 / 10" counter, "tap for next", and Skip, which jumps to a grid of everything pulled. Code moves, scales and flashes your art; it never redraws it. **Built 2026-12-17** (flow inspired by the owner's reference videos, in our own look): the shrine dims, your seal drops in and shakes, climbing blue → purple → gold up to the best hero pulled (the last climb shakes hardest), then swaps to your burst picture with a flash, a screen shake and "EPIC!" / "MYTHIC!". Each Epic or Mythic then gets its own card (a single pull always does), Rares go straight to the grid. Skip, Esc, and Settings > Gameplay > Skip summon animation jump to the grid. Sound hooks: sealDrop, sealShake, sealUp, sealBurst, burstMythic, reveal, revealMythic (docs/SOUNDS.md). Works now with the current seals file; a clean transparent redo in the same 3 x 2 layout drops in with no code change.
- [ ] **3.3 Your pick.** On a banner with more than one featured Mythic, tap one to make it "your pick": it gets the boosted Mythic rate. Odds stay posted and pity is unchanged. *(Decision: whether to add this at all.)*
- [ ] **3.4 Infinite mode.** Endless waves that scale; best wave saved on this device.
- [ ] **3.5 3-path upgrades, part 1.** Upgrade panel with 3 paths x 3 tiers, bought with in-match coins; limit on how deep two paths can go. Two heroes fully pathed as the template.
- [ ] **3.6 3-path upgrades, part 2.** Paths for the rest of the World 1 heroes.
- [ ] **3.7 Challenges.** Rotating rule sets (for example "only lobbers" or "double speed").
- [ ] **3.8 Raids (solo first).** A giant health-bar boss fight; co-op waits for an online decision.
- [ ] **3.9 Quests.** Daily and weekly quests that pay gems or tokens.
- [ ] **3.10 Evolutions.** A hero form upgrade (for example a Super Saiyan form).

## Phase 4: Grow

- [ ] **4.1 Roguelike, part 1.** Run start with a small team (one money maker, one attacker), card pick after each wave (hero, perk, or upgrade), 10 / 20 / 30 / endless lengths.
- [ ] **4.2 Roguelike, part 2.** Mixed hero and villain pools across worlds, same-anime bonus for 2+ heroes, boss every 5 to 10 waves, daily seeded run.
- [ ] **4.3 World 2: Marineford (One Piece).** New Legacy chapter, heroes, villains, gimmick, boss, banner. 🎨 Needs your art: a battle board, a Legacy map (6 clearings + boss arena, like World 1's), lane guard and villain/hero sprites. Then one world per update: Black Clover, Jujutsu Kaisen, Demon Slayer, Attack on Titan, One Punch Man, and more.
- [ ] **4.4 Online features.** Leaderboards, co-op raids, events, tournaments, PvP lane battles. These need a server or Roblox; a static website alone can only keep scores on one device. *(Decision: browser, Roblox, or both.)*

---

## Art waiting to be used

Art you've made that a later step puts into the game. Files stay untracked in git until their step commits them.

| File | Used in | Status |
|---|---|---|
| `assets/ui-kit.png` | 2.2 Menu look | Used |
| `assets/ui-icons.png` | 2.2 Menu look | **Redo:** background is a grey haze, not transparent |
| `assets/rarity-frames 1.png` | 2.2 (Team), 3.2 (reveal) | Used in Team; reveal waits for 3.2 |
| `assets/legacy-bg.png` | 2.3 Legacy map screen | Used |
| `assets/world1-map.png` | 2.3 Legacy map screen | Used (6 clearings and the arena measured) |
| `assets/level-nodes.png` | 2.3 Legacy map screen | Used |
| `assets/summon-bg.png` | 3.1 Summon screen | Used |
| `assets/summon-pedestal.png` | 3.1 Summon screen | Used |
| `assets/summon-seals.png` | 3.2 Summon reveal | Used. **Redo wanted:** soft grey haze around the three burst pictures (bottom row) shows on the dark reveal screen; keep the same 3 x 2 layout of 512 px cells |

Specs and prompts for all of these: [ART-SPECS.md](ART-SPECS.md), "Menus".

---

## Decisions log

Record each decision here when it's made.

| Date | Decision |
|---|---|
| 2026-12-15 | Art is locked: the owner makes all art; Claude only writes code that positions and lines things up with it. Step 1.2's code-drawn lawn and HUD were undone. |
| 2026-12-15 | HUD frames are painted into each world's board (no shared overlay), so they blend with each world's scenery. |
| 2026-12-15 | Legacy is world-based, like PvZ 2: each world unlocks its own anime's heroes as you clear its levels, and unlocked heroes stay usable in every later world. Summoned heroes, stars and traits never enter Legacy. |
| 2026-12-16 | Every screen is reached only from the home menu and leads only back to it (step 2.2b). Legacy level stars start with Claude's default rule (clear, no lane guard used, no hero lost); the owner can change it. Normal/Hard is left for later. |
| 2026-12-16 | World 1 has 6 levels plus a boss level (7 nodes on the map). Harbor Fortress is retired; World 2 will be Marineford (One Piece), shown locked until World 1 is cleared. |
| 2026-12-16 | All 5 elements (Ice, Fire, Lightning, Curse, Wind). Status effects use simple code effects drawn around villains for now; the owner's art can replace them later. |
| 2026-12-16 | World heroes are original characters inspired by each anime, not the real ones (safer for Roblox). World 1: Kaito, Borr, Shiro, Sanme, Hana, Raiga. The current stand-in heroes become summon-side only. |
| 2026-12-16 | New villain types are built with stand-in art (borrowed sprites, unchanged) and Dragon Ball-inspired originals replace them when the owner's art arrives. |
| 2026-12-16 | **Changed:** worlds use real anime characters, not inspired-by originals (owner's call, knowing Roblox may remove copyrighted characters). Roster and slot mapping in DESIGN.md "Character roster". The earlier original names (Kaito, Borr..., Jin, Visor Trooper...) are replaced; art prompts get rewritten. |
| 2026-12-17 | Legacy and summon stay separate: Legacy-unlocked heroes never unlock on the summon side, and each banner keeps its own hero list. |
| 2026-12-18 | Villains walk (owner chose "A"): one walk per size class, recycled onto every villain and its twin. Until the owner's 5-layer pieces exist, the game cuts each villain's own picture into body, front leg and back leg (`js/walk-rigs.js`, built by `tools/build_walk_rigs.py`) and shifts the pieces one art pixel at a time, timed to the distance walked. Walking now: Frieza Soldier, Appule, Nappa, Cui, Zarbon (both forms), Burter, Android 19 (both forms), Majin Buu, and Frieza's second, third and final forms. Still: Raditz, Ginyu, Babidi, Cell Jr. (flies), Saibaman (digs), the hover pod and Frieza's last stand, until their layers arrive. |
| 2026-12-20 | Animation work paused for the menu screens (Phase UI): team view, index, summon rework, daily login, battle pass, in that order. ChatGPT makes the art pieces from Claude's prompts (no text, no show characters in them); the code builds the screens and writes all text; each screen is built first with the UI kit and emoji stand-ins. Screens follow the ten design ideas in DESIGN.md Part 3, learned from the owner's references but never copied; no special events until the game has events. |
