# Anime Heroes vs Villains: Design

A pixel-art lane-defense game in the style of Plants vs. Zombies. Anime **heroes** are the "plants" you place on a grid; anime **villains** are the "zombies" that walk in from the right. Plain HTML, CSS and JavaScript on a canvas, no build step.

This file is the full vision. It is not a to-do list: see [ROADMAP.md](ROADMAP.md) for the build order.

---

## 1. The big idea: two sides of one game

| | **Fair side** | **Roblox side** |
|---|---|---|
| Modes | Legacy (story), Roguelike | Summon, Traits, Infinite, Challenges, Raids, Events, Tournaments, PvP |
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

## 4. Legacy mode (story, fair side)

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

- **Summon:** a banner per world, posted odds, pity at 40 pulls, duplicates add stars (+10% damage and health per star).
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
- **Pixel art:** keep `image-rendering: pixelated` and `imageSmoothingEnabled = false`. Characters are chibi pixel sprites; new art keeps the same scale and palette.
- **Data first:** heroes, villains, worlds and levels are defined as data (role, element, cost, stats, abilities), so a new world is mostly new data plus art.
- **Always playable:** keep the game playable after every step, and commit each working step with a clear message.
- **Runs two ways:** by opening `index.html` directly from disk, and when the folder is served.

---

## 12. Open decisions (the owner decides; ask when one comes up)

| Decision | Comes up at |
|---|---|
| Do Legacy-unlocked heroes also unlock on the Roblox side? | Before the summon rework (roadmap step 3.1) |
| Does the game stay in the browser, move to Roblox later, or both? | Before anything online: leaderboards, co-op, PvP (Phase 4) |
