# Anime Heroes vs Villains: Design

A pixel-art lane-defense game in the style of Plants vs. Zombies. Anime **heroes** are the "plants" you place on a grid; anime **villains** are the "zombies" that walk in from the right. Plain HTML, CSS and JavaScript on a canvas, no build step.

This file is the full vision. It is not a to-do list: see [ROADMAP.md](ROADMAP.md) for the build order.

**Part 2 (below section 12)** adds the systems plan of 2026-12-17: the Story mode, hero levels, variants, the home-world rule, settings, a suggested build order and the problems to solve. Where Part 2 and Part 1 disagree, Part 2 is newer; the clashes are listed in Part 2, section 9.

---

## 1. The big idea: two sides of one game

| | **Fair side** | **Roblox side** |
|---|---|---|
| Modes | Legacy, Roguelike | Story, Summon, Traits, Infinite, Challenges, Raids, Events, Tournaments, PvP |
| Feel | Classic PvZ | Collect, reroll, upgrade, compete with other players |
| How you get heroes | Unlock them by playing | Summon with gems |
| Allowed | Base hero stats, simple Legacy upgrades, Roguelike cards | Summons, traits, trait rerolls, stars from duplicates, 3-path upgrades, paid boosts |
| Not allowed | Summons, traits, rerolls, stars, paid boosts | — |

- **Summoned heroes and traits never carry into Legacy or Roguelike**, so the fair side stays fair.
- **Gems earned in Legacy are the link** between the sides: they pay for summons on the Roblox side.
- **Every update adds a new anime world:** a new Legacy chapter, new heroes, new villains, and those same heroes added to the Roblox-side modes.

---

## 2. Game flow

1. **Loading screen** (already built): heroes facing off against villains, like the PvZ loading screen. Needs polish.
2. **Main menu** (like PvZ's main menu): polished, shows every game mode as a big clickable sign, with one anime hero posed off to the side. The featured hero changes each update to show off the newest world.
3. **Pick a mode, then play.**

---

## 3. The board (map remap, top priority)

- **Camera:** higher, closer to top-down, like PvZ (a 3/4 view). You see the tops of the tiles and the fronts of the characters. (Reference: PvZ 1 front lawn and PvZ 2 Pirate Seas screenshots supplied by the owner.)
- **Grid:** 5 rows x 9 columns, straight rows running left to right.
- **Tiles:** slightly wider than tall, light checkerboard.
- **Draw order:** lower rows draw in front of upper rows.
- **Layout:** world scenery above and behind the lawn; the player's base on the left edge; villains enter from the right.
- **Same grid for every world**, so a new world only needs new art.
- **Current art:** the World 1 board (`assets/alien-board.png`) has the old 5 x 8 grid and the HUD frames painted into it. The owner makes the new board image; its exact layout is in [ART-SPECS.md](ART-SPECS.md).

---

## 4. Legacy mode (fair side)

- About **6 levels per world**, with more added over time.
- **Each level unlocks a new hero** from that world's anime.
- **A world's own heroes are its best counters.** To beat the Dragon Ball world you need the Dragon Ball heroes you unlock along the way.
- **Power creep is intentional:** later worlds give stronger heroes.
- **Each world has its own gimmick.**
- **Team pick before each level**, showing which villains are coming.
- **A boss at the end of each world.**
- **Finishing levels gives gems.**
- **Upgrades:** simple, one upgrade per hero, or none.

**World order (draft):**

1. Dragon Ball (Alien Planet)
2. One Piece (Marineford)
3. Black Clover
4. Jujutsu Kaisen
5. Demon Slayer
6. Attack on Titan
7. One Punch Man
8. More to come

---

## 5. Roguelike mode (fair side)

- Like Legacy, but randomized and replayable. **No traits.**
- **Start small:** for example a Bulma to make money and a Luffy to attack.
- **After every wave,** pick from random cards: a new hero, a perk, or an upgrade.
- **Run length:** endless, or set lengths (10 / 20 / 30 waves).
- **Hero and villain pools** are mixed from every world.
- **Ideas:**
  - Bonuses for having 2+ heroes from the same anime.
  - A boss every 5 to 10 waves.
  - A daily run with a leaderboard.
- **Upgrades** come as cards between waves.

---

## 6. Roblox-side modes

**Now (already in the game in early form):**

- **Summon:** a Limited banner (the newest heroes) and a Standard banner (every other summon hero), not tied to worlds (owner, 2026-12-20). Rarity in stars: Rare 3★, Epic 4★, Mythic 5★. Odds per pull: Rare 74.8%, Epic 25%, Mythic 0.2% (owner, 2026-12-20), posted for every hero; a 4★ or better every 10 pulls; the banner's 5★ by pull 2,500 at the latest (a placeholder; the logistics come later). Duplicates add stars (+10% damage and health per star).
- **Traits:** reroll tokens; auto-roll until a chosen rarity.

**Next:**

- **Infinite:** endless waves; leaderboard for highest wave.

**Later:**

- Rotating **Challenges**.
- Co-op **Raids** against a giant health-bar boss.
- Limited-time **Events** with limited heroes.
- Weekly **Tournaments**.
- **PvP lane battles:** villains you defeat get sent into your opponent's lanes.
- **Hero evolutions** (for example Super Saiyan forms).
- **Daily and weekly quests.**

**Upgrades on this side:** Bloons TD-style. Each hero has **3 upgrade paths with 3 tiers each**, bought with in-match coins. You can go deep in one path and only partway in another, so heroes have different builds and metas.

---

## 7. Heroes

Every hero has **one clear PvZ-style role**:

| Role | PvZ example | Job |
|---|---|---|
| Money maker | Sunflower | Makes in-match coins |
| Basic shooter | Peashooter | Fires down its lane |
| Wall | Wall-nut | Blocks and soaks damage |
| Slow / freeze | Snow Pea | Shots slow or freeze |
| Lobber | Cabbage-pult | Arcs shots over obstacles and shields |
| Area damage | Melon-pult | Splash damage |
| Ground trap | Spikeweed | Damages villains walking over it |
| One-shot | Cherry Bomb, Squash | Drops in, does one move, leaves |

### World 1: 10 levels with challenge levels (2026-12-16)

| Level | What | Unlock |
|---|---|---|
| 1-1, 1-2 | learning levels (lane guards come back) | Vegeta, Gohan |
| 1-3 | | Piccolo |
| **1-4** | **Challenge: Protect the Village**: no lane guards, one villain through and you lose | gems (+100) |
| 1-5, 1-6 | | Tien, Android 16 |
| **1-7** | **Challenge: Three Warriors**: a team of at most 3 heroes | gems (+100) |
| 1-8 | Babidi appears | Chiaotzu |
| **1-9** | **Challenge: Ginyu Force Raid**: no Bulma, start with 350 yen, sky cash every 8 s | gems (+100) |
| 1-10 | Frieza boss | World 2 |

Challenges are data on the level (`ch:{noGuard, slots, ban, coins, sky}`), like PvZ 2's special levels (no lawn mowers, limited seeds, no Sunflowers). Auto-player check: all three are won by a sensible team; 1-7's puzzle is picking the right three (Bulma, Goku, Vegeta win easily; other trios struggle); 1-9 usually costs a lane guard or two. Old saves move to the new numbers (old 1-4 = new 1-5, old 1-7 = new 1-10).

### World 1 balance (2026-12-16, compared with PvZ 2's Ancient Egypt)

**Money stacks (2026-12-16, owner's call):** every stack is worth 50 yen (was 25) and comes out less often: Bulma every 16 s (was 9), Goldie every 12 s (was 7), sky stacks every 18 s (was 10; 14 in the 1-9 challenge, was 8). Income is about 10-15% higher than before.

Checked with an auto-player that uses only the heroes unlocked so far, at base level (3 runs per level, 3 play styles):
- **1-1, 1-2 are learning levels** (`safe`): a used lane guard comes back after 6 s, like PvZ 2's first days that can't be lost.
- **1-3, 1-4:** easy even when played loosely. **1-5:** a very casual player starts losing heroes.
- **1-6** (Zarbon, Raditz, Babidi): a very casual player (one attacker per lane) loses; a casual one (two per lane) wins.
- **1-7 Frieza:** a full board wins every time; a casual board wins about 1 in 3, with Frieza at 15-40% when it loses.
- Every level is winnable with only the heroes earned so far (no summons), like PvZ 2's self-contained toolkit.
- Tuning from the test: Death Beam 150 / 200 / 200 / 250 / 300 by form (a 300-health hero survives one beam until the final forms); Chiaotzu's blast 1500 (it lost its burn, which was about half its damage).

**Balance pass 2 (2026-12-17, 10 levels):** an auto-player (good / average / weak play, 10 runs each, only the heroes unlocked so far) found Goku doing about 80% of all damage: his lane beam and screen-wide Spirit Bomb at 100 yen out-valued every hero unlocked later. Changes:
- **Goku** stays 100 yen (he is how you cover lanes early; raising his cost made 1-6 and later unwinnable), but his beam is 55 (was 65) and Spirit Bomb hits for 2.5x (was 3x) every 28 s (was 25). `ultX` on a hero = its special's damage multiple (default 3).
- **Vegeta** 24 damage (was 20). **Tien** Tri-Beam 75 (was 45; he cost 75 more than Vegeta for the same damage). **Gohan** 150 yen (was 200) and 28 damage (was 24). **Piccolo** 200 yen (was 250).
- **1-4 Protect the Village:** starts with 250 yen and a smaller first wave (2 soldiers, 1 Appule), because weak play lost it at wave 2 every time.
- **1-9** villain health x1.45 (was 1.7) and **1-10** x1.4 (was 1.6), since they were tuned around the old Goku.
- Result (wins out of 10, good / average / weak): 1-1 to 1-7 all 8-10; 1-8 9 / 6 / 6; 1-9 5 / 5 / 6; 1-10 Frieza 10 / 2 / 0. Easy start, a hard finish, and the boss needs good play.

### Character roster (decided 2026-12-16: real characters)

**Rule (owner, 2026-12-16):** every move, element and status effect must match what the character does in the show. If it doesn't, leave it out and save the mechanic for a later world; World 1 stays simple. So in World 1 only Gohan (SS2 lightning) has an element, villains have no weaknesses, and Frieza's hold on heroes is his telekinesis.

Each world uses real characters from its anime, matched to slots by what they do in the show. This replaces the earlier "inspired-by originals" plan. Stand-in art stays until the owner's sprites arrive. Numbers are set in code and tuned in 2.17.

#### World 1: Dragon Ball Z (Alien Planet)

**Legacy heroes** (3 starters, then one per level). The most popular characters come first.

| Unlock | Hero | Role | Element | Why (from the anime) |
|---|---|---|---|---|
| Start | **Goku** | Area (lane beam) | none | Kamehameha down the whole lane; special: Spirit Bomb hits every villain. |
| Start | **Krillin** | Brawler (melee) | none | Close-range martial artist, Goku's best friend. |
| Start | **Bulma** | Money | none | Capsule Corp heiress; her capsules and gadgets fund everyone. Drops yen. |
| 1-1 | **Vegeta** | Shooter | none | Rapid ki-blast barrages; special: Galick Gun. |
| 1-2 | **Gohan (Super Saiyan 2)** | Shooter (chain) | Lightning | The lightning aura of Super Saiyan 2 against Cell; shots chain and stun. |
| 1-3 | **Piccolo** | Lobber | none | Hellzone Grenade: ki blasts that circle and drop from above, over shields. |
| 1-4 | **Tien** | Shooter (heavy) | none | Tri-Beam: a slow, very strong blast. (He has no ice powers, so no Ice; the slow/freeze job waits for a later world.) |
| 1-5 | **Android 16** | Wall | none | Huge, nearly indestructible android. (Not wind-based, so no Wind knockback.) |
| 1-6 | **Chiaotzu** | One-shot (3x3 blast) | none | Self-destructed on Nappa: drop in, blow up everything nearby. (A plain explosion, no burn.) |

**Summon banner** (World 1): Rare: Master Roshi (MAX Power Kamehameha, lane beam), Yamcha (Wolf Fang Fist, brawler), Videl (brawler). Epic: **Future Trunks** (the counter one-shot, replaces Jin: arrives and cuts Frieza down in one stroke), Android 18 (energy-disc shooter). Mythic: **Gotenks** (Super Ghost Kamikaze Attack: ghosts drift out and explode, Curse element).

**Villains**

| Slot | Villain | Why |
|---|---|---|
| Basic grunt (Goo Blob) | **Frieza Force soldier** | The army's endless foot soldiers. |
| Grunt (Star Raider) | **Appule** | A typical scouter-wearing Frieza soldier on Namek. |
| Armor, light (Visor Trooper) | **Cui** | Saiyan-style battle armor and scouter; armor breaks off. |
| Armor, heavy (Elite Trooper) | **Zarbon** | Heavy armor; when it breaks he is "unmasked" (his monster form, later art). |
| Fast (Speed Scout) | **Burter** | "Fastest in the universe" of the Ginyu Force. |
| Shield (Shield Trooper) | **Android 19** | Absorbs ki through his palms: shots, beams and Hellzone Grenades are soaked, but punches go through, as in the show. |
| Flying (Sky Drone) | **Cell Juniors** | Small, fast, flying swarm. |
| Digger (Burrow Trooper) | **Saibamen** | Grown from seeds in the ground; they burst out of the soil behind you. |
| Healer (Field Medic) | *(not in World 1)* | No DBZ villain heals others, so the healer waits for a later world. |
| Majin mark (rallies) | **Babidi** (1-6, 1-7) | Feeble himself (220 health), but his Majin mark powers up his minions: villains near him move faster, like Ginyu's rally. |
| Captain (rallies) | **Captain Ginyu** | Leader of the Ginyu Force; his squad fights harder around him. |
| Heavy (Crag Hulk) | **Nappa** | Big, bald, slow Saiyan bruiser. |
| Heavy smasher (Tailed Brute) | **Raditz** | Long-haired, tailed Saiyan who smashes the first fighter he meets. |
| Heavy smasher, regrows (Bubble Glutton) | **Majin Buu (Fat)** | Rubbery, regenerates from almost anything. |
| Boss | **Frieza** | Four phases (2.14, 2.15): hover pod floating over the middle of the far right end, where every lane can hit him; then second form, third form (long head), final form, and a serious, menacing final-form last stand before he is beaten. Summons soldiers. The boss bar has a line at each form change. Built in 2.14. |

#### World 2: One Piece, Marineford

**Legacy heroes** (one per level). The most popular characters come first.

| Unlock | Hero | Role | Element | Why |
|---|---|---|---|---|
| 2-1 | **Luffy** | Brawler (long reach) | none | Gum-Gum punches stretch further than other brawlers; special: Conqueror's Haki stuns every villain on screen, as it knocked out rows of Marines at Marineford. |
| 2-2 | **Ace** | Shooter | Fire | Fire Fist: flame shots that burn. |
| 2-3 | **Whitebeard** | Area | Wind | Quake: shockwaves through the whole board that knock villains back. |
| 2-4 | **Jinbe** | Lobber | none | Fishman Karate: hurls water shots (Buraikan) that land from above. |
| 2-5 | **Jozu** | Wall | none | Diamond body: the toughest wall. |
| 2-6 | **Mr. 3** | Slow / freeze | Ice (slow, freeze) | Wax: Candle Lock pins villains' feet. |

**Summon banner** (World 2): Rare: **Buggy** (money: the treasure hunter; Muggy Ball cannonballs as a later upgrade), Mr. 1 (blade brawler), Inazuma (scissors, ground trap). Epic: Crocodile (sand dries villains out: Curse), Ivankov (support), Marco (phoenix flames heal heroes). Mythic: **Shanks** (ends the war).

**Villains**

| Slot | Villain | Why |
|---|---|---|
| Basic grunts | **Marine soldiers** (sword and rifle) | The war's front lines. |
| Armor, light / heavy | **Helmeted Marine** / **Pacifista** | Pacifistas are cyborg Kumas: heavy armor, and they fire lasers (later). |
| Fast | **Kizaru** | Light-speed kicks: rare, fast and tough. |
| Shield | **Smoker** | Smoke logia: straight shots pass through him until his "shield" is broken. |
| Flying | **Doflamingo** | Walks on the clouds with his strings. |
| Digger | **Moria's shadows** | Shadow soldiers rise out of the ground behind heroes. |
| Healer | **Doc Q** | Blackbeard's doctor. |
| Captain (rallies) | **Sengoku** | Fleet Admiral commanding the whole war. |
| Heavy smasher | **Garp** | Fist of Love: smashes whatever is in front. |
| Heavy smasher, absorbs | **Blackbeard** | Darkness swallows attacks, so he "regrows". |
| Heavy | **Marine giants** (Vice Admiral John Giant) | Huge and slow. |
| Boss | **Akainu** | The magma admiral who ended Ace's life; magma fists and Meteor Volcano. |

New mechanics these would need later (not built yet): Aokiji freezing heroes, Pacifista lasers, Luffy's screen-wide stun special, healer heroes (Marco).

### One-shot heroes

A hero drops in, strikes a short pose, does their signature move, and leaves. They **cost a lot and have long cooldowns.**

| PvZ model | Hero version |
|---|---|
| Cherry Bomb | A big ki blast that hits a 3x3 area after a short charge |
| Jalapeno | A fire-breathing slash down a whole lane |
| Squash | A hero in counter stance one-shots the first villain that gets close (Jin, step 2.12) |
| Potato Mine | A buried explosive tag that arms after a delay |
| Ice-shroom | Freezes every villain on screen |
| Doom-shroom | A huge blast that scorches tiles for a while |
| Chomper | Seals one villain away; long cooldown |

---

## 8. Elements and status effects

| Element | Effect | Example |
|---|---|---|
| Ice | Slow, then freeze | Todoroki slows and sometimes freezes |
| Fire | Burn damage over time | |
| Lightning | Chains to nearby villains; short stun | |
| Curse / Poison | Villains take more damage | |
| Wind | Knockback | |

Some villains are **weak to certain elements.**

---

## 9. Villains and bosses

- **Grunts:** most of each wave, including **armored versions** (like Conehead and Buckethead).
- **Heavies:** big health, smash heroes, appear in late waves (like Gargantuar and All-Star). Examples: Raditz, Majin Buu.
- **Bosses:** a big health-bar fight at the end of each world, like Dr. Zomboss in PvZ 2. Example: Frieza. A boss has:
  - **Phases** (forms).
  - **Attacks that hit the lawn:** lane beams, summoning grunts, freezing heroes.
  - **Openings** where it is vulnerable to damage.
- **Villain types to include:**
  - Flyers
  - Diggers that pop up behind heroes
  - Shield carriers
  - Fast runners
  - Healers and buffers that heal or strengthen other villains

---

## 10. Upgrades (summary)

| Side / mode | Upgrades |
|---|---|
| Roblox side | 3 paths x 3 tiers per hero, bought with in-match coins (Bloons TD-style) |
| Legacy | Simple: one upgrade per hero, or none |
| Roguelike | Upgrade cards between waves |

---

## 11. Technical rules

- **Art is locked:** the owner makes all art. Code may position, scale and line things up with the art, but never draws, recolors or replaces it (see CLAUDE.md).
- **Pixel art:** keep `image-rendering: pixelated`. Enlarged pictures stay blocky; in the Sharp look (the default) shrunk pictures are averaged. The Classic look keeps the old 1280 x 720 always-blocky drawing (see CLAUDE.md). Characters are chibi pixel sprites; new art keeps the same scale and palette.
- **Data first:** heroes, villains, worlds and levels are defined as data (role, element, cost, stats, abilities), so a new world is mostly new data plus art.
- **Always playable:** keep the game playable after every step, and commit each working step with a clear message.
- **Runs two ways:** by opening `index.html` directly from disk, and when the folder is served.

---

## 12. Open decisions (the owner decides; ask when one comes up)

| Decision | Comes up at |
|---|---|
| ~~Do Legacy-unlocked heroes also unlock on the Roblox side?~~ **Decided 2026-12-17: no, the two sides stay separate.** Summon banners have their own hero list; Legacy unlocks are never added to them. | — |
| ~~Does the game stay in the browser, move to Roblox later, or both?~~ **Decided 2026-12-17: it will become a Roblox game.** The browser version is the prototype. | — |

---
---

# Part 2: Systems plan (2026-12-17)

The owner's plan for the systems still to come. Only the Settings screen (section 7) is built; the rest is design. Undecided points are marked **OPEN QUESTION**.

---

## 1. Game basics

- **Board:** a top-down, slanted PvZ-style grid, one hero per tile. A money-maker hero (Bulma in World 1) works like PvZ's sun.
  - **OPEN QUESTION:** 5 rows x 7 columns (this plan) or 5 x 9 (built now)? World 1's board art and the level balance use 5 x 9. Recommendation: keep 5 x 9 (see section 9).
- **Style:** pixel art, chibi heroes and villains (Part 1, section 11).
- **Worlds:** each map is one anime: its own heroes to unlock, its own villains, its own gimmick and a boss (World 1: Frieza). Each update adds a world.
- **World order (draft):** Dragon Ball → Black Clover → Jujutsu Kaisen → Demon Slayer → Attack on Titan → One Punch Man.
  - **OPEN QUESTION:** One Piece (Marineford) was planned as World 2 in Part 1 and the roadmap. Is it dropped, moved later, or still second?
- **Platform:** it will become a Roblox game. The browser version is the prototype for the design, balance and art.

---

## 2. Game modes

| Mode | Side | Heroes you use | Levels / traits | Status |
|---|---|---|---|---|
| **Story** | Roblox | Summoned heroes | Yes, both | New: to build |
| **Legacy** | Fair | Unlocked by playing that world | No | World 1 built |
| **Infinite** | Roblox | Summoned heroes | Yes | Planned |
| **Roguelike** | Fair | Random each run | No (perk cards instead) | Planned |
| **PvP** | Roblox | Summoned heroes | OPEN QUESTION: normalised for fairness? | Later |

- **Story (the main mode; new players start here):** standard Roblox-style tower defense. You bring heroes from summons; they have levels and traits. Its levels can use worlds you have not cleared in Legacy.
  - **OPEN QUESTION:** does Story have its own maps, or replay the Legacy worlds with harder waves?
- **Legacy (separate from Story):** the fair, natural PvZ experience. About 6 levels per world (World 1 has 10, with challenge levels). You unlock that world's heroes level by level, and they counter its villains. No traits, no microtransactions. **Legacy pays out gems**, which buy summons for the other modes.
- **Infinite:** endless waves and a highest-wave leaderboard.
- **Roguelike:** random heroes and perks each wave, villains from mixed worlds.
- **PvP:** later (Part 1, section 6: defeated villains get sent into the opponent's lanes).
- **Menu:** if the menu gets crowded, the modes move into one **Game Modes** tab. Story needs a menu sign; the signs are the owner's art.

---

## 3. Hero types and variants

- **Roles:** money maker, shooter, wall, slow/freeze, lobber, area damage, ground trap, one-shot (Part 1, section 7).
- **One-time-use heroes:**
  - **Traps** that deal damage to villains walking over them (like PvZ's Spikeweed).
  - **Instant damage** (like Cherry Bomb). Chiaotzu's self-destruct (World 1) is the first.
- **Variants** of an existing hero, like PvZ 2's Sunflower, Twin Sunflower and Sun-shroom:
  - a stronger or more expensive version of a role (Twin Sunflower);
  - a version that only works in some situations (Sun-shroom at night): for example a hero that only works in its home world, or on a world gimmick such as water lanes or night.
  - In data, a variant is a hero entry with `base:` (the hero it varies) and optional `needs:` (the situation it needs).
- **Elements and status effects:** Ice, Fire, Lightning, Curse, Wind (Part 1, section 8).
- **3-path upgrades** (Bloons-style, 3 paths x 3 tiers, bought with in-match coins): Roblox-side modes only (Story, Infinite, PvP).

---

## 4. Home world rule (mainly Story, later)

- A hero is strongest in **its home world.** Away from it, it loses some buffs or abilities but keeps the ones that are still useful.
- Example: Goku in Jujutsu Kaisen keeps his Kamehameha but loses a Dragon Ball-only bonus, such as extra damage against Saiyan-hunting villains.
- In data: each hero has `home:` (its world) and a list of abilities marked `homeOnly`.
- **OPEN QUESTION:** what exactly is lost: a flat stat cut (for example -15%), only special abilities, or both?
- **OPEN QUESTION:** does the rule apply in Infinite and PvP, where worlds mix?

---

## 5. Progression

- **Hero levels** (Story side) only go up by **using the hero**: XP for battles it was in. There are no level-up materials.
- **Less grind:**
  - **Endgame levels** can be replayed for more XP.
  - They can drop a **Max Level item** that takes one hero straight to max level.
  - A player can only **hold a few Max Level items at a time** (cap suggested: 3).
- **Traits** are a separate system: luck-based rerolls with tokens (already built in early form).
- **OPEN QUESTION:** levels only, traits only, or both? The owner leans toward **both: levels = effort, traits = luck.**
- **OPEN QUESTION:** does the Max Level item work on any hero, or only on certain ones (for example by rarity, or by world)?
- **Stars:** summon duplicates add stars (+10% damage and health each). This is already built. Stars, levels and traits stack, so the numbers need a combined balance check.

---

## 6. Economy (how the sides connect)

- **Gems:** earned in Legacy (and codes), spent on summons.
- **Reroll tokens:** earned from levels (and codes), spent on traits.
- **Summoned heroes and traits never enter Legacy or Roguelike** (Part 1, section 1).

---

## 7. Settings (built 2026-12-17)

Open it from the **⚙ Settings** button on the main menu, the **Settings** button under the battle, or **SETTINGS** on the pause screen. Opening it pauses the battle.

The settings are saved on the device, in `ahvv-settings`, shared by dev mode and the real game. Gems and used codes are saved in the game save, in `save.codes`.

| Tab | Setting | What it does |
|---|---|---|
| **Codes** | Code box + Redeem | One use per save; not case-sensitive; shows success, not valid, or already used. The codes are in `CODES` at the top of `js/game.js`. |
| **Audio** | Master, Music, Sound effects: ON/OFF + 0-100% | Sets the levels for `playMusic()` and `playSfx()`. Every sound is hooked in (list: docs/SOUNDS.md); each one plays once its file is added. |
| **Graphics** | Look: Sharp / Classic | The same switch as the Look button and the V key. |
| | Effects: Off / Low / Med / High | Off: only attacks and callout text. Low: + explosions. Med: + flashes, rings, gusts, sweeps. High: + dust. |
| | Camera shake | Turns off screen shake (bosses, bombs, special moves). |
| | Damage numbers | Hides the numbers that pop off villains. |
| | Low detail mode | For weak phones: Classic drawing, effects capped at Low, no idle breathing. |
| | Full screen: ON / OFF | ON (the default, 2026-12-20): the game goes full screen by itself on the first click or key press, and again on the next click after Esc. The F key switches it too. |
| **Gameplay** | Show free tiles | Lights up the free tiles while a hero is picked. |
| | Show hero range | Shades the tiles the picked hero can hit, on the tile you point at. |
| | Game speed: 1x / 2x / 3x | Starting speed; the in-battle speed button changes it too. |
| | Pause when you leave | Switching tabs or apps pauses the battle. |

- **Not built, on purpose:**
  - **Auto-start next wave:** waves already come on a timer (and early once the field is clear), so there is no "start wave" step to automate.
  - **Keybinds tab:** there are few keys so far (1-6, S, G, Space, V, F, Esc).
- **Each tab with settings has Reset to default.**
- **Adding a tab:** one entry in `SETTINGS_TABS` in `js/game.js`.
- **Future Social tab** (with trading and PvP): accept trade requests, accept PvP requests, show my profile, friends only.

---

## 8. Suggested build order

1. **Settings** (done).
2. **Finish Legacy World 1:** the remaining art rehauls and their copyright-free twins (docs/COPYRIGHT-FREE.md), sound effects and music hooked into the Audio settings (done: docs/SOUNDS.md), and a balance pass (done 2026-12-17).
3. **Summon screen rework** (roadmap 3.1).
   - Decided 2026-12-17: Legacy heroes do not unlock on the summon side; banners keep their own heroes.
4. **Hero levels and XP** on summoned heroes: the data fields `lvl` and `xp`, XP after each Roblox-side battle, a level curve. Traits already exist, so this answers the levels-and-traits question in practice.
5. **Story mode,** first version: World 1 maps with summoned heroes, harder waves, levels and traits on. It becomes the first menu sign (art needed: a Story sign).
6. **Infinite mode** with a highest-wave score. It reuses the Story rules and is the natural place to test endgame XP.
7. **Variants and one-time-use heroes:** add `base:` and `needs:` to the hero data, then the first trap hero.
8. **3-path upgrades** for Roblox-side modes.
9. **Max Level item** and replayable endgame levels, after levels have been played for a while.
10. **Home world rule,** once there are two worlds to test it on.
11. **World 2,** then one world per update.
12. **Roguelike** (fair side: random heroes and perks).
13. **Port to Roblox:** move saving, codes and currency to the server (DataStore) before anything online.
14. **PvP and the Social settings tab.**

---

## 9. Problems and clashes to solve

1. **Grid size:** this plan says about 5 x 7; the game, World 1's board art and the balance are 5 x 9. Changing it means new board art and a rebalance of every level. Recommendation: keep 5 x 9.
2. **One Piece is missing** from the new world order, though Part 1 and the roadmap have Marineford as World 2 and One Piece prompts were started. Decide before World 2.
3. **"Story" used to mean Legacy.** Part 1 called Legacy the story; Story is now a separate Roblox-side mode. The menu, the docs and the code (`side:'legacy'`) need clear names so players don't mix them up.
4. **Codes and gems touch the fair side:** gems also buy the one Legacy upgrade per hero (1000 gems, Team screen). Free gems from codes can buy Legacy upgrades, which slightly breaks "no paid boosts in Legacy". If gems become buyable on Roblox, this becomes a real pay-to-win hole.
   - Fix: pay for Legacy upgrades with something earned only in Legacy (stars, or Legacy coins).
5. **Codes are only safe on a server:** in the browser, codes, gems and settings live in localStorage, so clearing site data resets codes and anyone can edit their gems. That's fine for a prototype; on Roblox the save, codes and currency must be checked on the server.
6. **Levels by use plus replayable XP invites AFK farming,** especially in Infinite.
   - Possible fixes: XP per wave survived with a daily cap, or XP only from first clears and endgame levels.
7. **Stacking power:** stars (+10% each), levels, traits, 3-path upgrades and the home-world rule all multiply. Without one place that adds them up (the `stats()` function), Story balance will be hard.
   - Plan the caps before building levels. For example: max level x1.5, stars x1.5, trait x1.2, with the home-world cut applied last.
8. **The home-world rule vs mixed modes:** Infinite, PvP and Roguelike mix worlds, so every hero would be "away" all the time there. Decide per mode (see section 4).
9. **Variants vs Legacy unlocks:** if a variant (like Twin Sunflower) is unlocked in Legacy, does it also appear on summon banners? Settled by the 2026-12-17 decision: no, the sides stay separate, so a banner only gets a variant if it is put on that banner's own list.
10. **Copyright on Roblox:** real anime characters on a public Roblox game risk takedowns. The copyright-free twin of every model (docs/COPYRIGHT-FREE.md) is the fallback, so the game should be able to swap the whole art set with one setting before launch.
11. **Menu art:** Story (and a Game Modes tab, if the menu gets crowded) needs new sign art from the owner. Code can't draw it (art is locked).

---
---

# Part 3: How our screens are designed (2026-12-20)

The owner's rules for every menu screen, starting with the Phase UI screens in [ROADMAP.md](ROADMAP.md) (team view, index, summon, daily login, battle pass).

- **Our look stays ours.** Every screen uses our own UI art: the UI kit, rarity frames, cherry blossoms, lacquered wood and gold, the pixel font (since 2026-12-20 Press Start 2P in capitals, tiny labels in Tiny5, a free stand-in for the owner's ArcadeClassic, whose licence keeps it offline).
- **Learn from other games, never copy them.** The owner's reference screenshots (in `art-inbox/ui-refs/`, not tracked) are studied for *why* they work. Their parts, layouts, events, titles and names are never copied.
- **No special events for now.** Build the basic, normal version of each screen: one always-on battle pass, the world banners, a daily login. Event passes, limited banners, event tabs and countdown timers wait until the game has events.

## The ten ideas that make a screen work

1. **One thing to look at, one thing to press.** Each screen has a single biggest, brightest spot, and it's what you should do now (Claim, Summon, Fight). Everything else is smaller or darker.
2. **Show what's coming, clearly locked.** Future rewards and locked heroes stay visible, dimmed and with a padlock, so you want them.
3. **Progress everywhere.** Bars and counters ("3 / 7 claimed", "Tier 12 · 40 / 100 XP", "Mythic pity 12 / 40", "Found 9 / 13", stars) always say how close you are.
4. **State reads at a glance.** Ready, claimed, locked and new each look different, and small markers always sit in the same corner (element top-left, tick top-right, stars along the bottom).
5. **Pictures over words.** Rewards are icons with big, bold amounts. Heroes are shown by their faces when small. Tags are one-word pills.
6. **Colour always means the same thing.** Rare blue, Epic purple, Mythic gold; green = go or claim, red = remove or alert, gold = valuable or premium.
7. **Show off the prize.** The best reward is big on screen: the battle pass's advertised hero, a banner's featured heroes.
8. **The same zones everywhere.** Lists and choices on the left, the main thing in the middle, details or the prize to the side, buttons along the bottom. Learned once, used everywhere.
9. **One short line of help where it's needed.** "Earn XP from every battle", "Drag a hero to a slot", "Tap for details and odds".
10. **A clear identity.** A season or banner has its own emblem and mood, so it feels like a place, not a list.

**Battle pass shape:** a row of about 50 tiers that runs left to right, with the hero the pass is advertising standing big on the left, beside the start of the track. Free rewards and premium rewards are two rows, with the tier markers on a road between them.
