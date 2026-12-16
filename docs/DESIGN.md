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
2. Black Clover
3. Jujutsu Kaisen
4. Demon Slayer
5. Attack on Titan
6. One Punch Man
7. More to come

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

### One-shot heroes

A hero drops in, strikes a short pose, does their signature move, and leaves. They **cost a lot and have long cooldowns.**

| PvZ model | Hero version |
|---|---|
| Cherry Bomb | A big ki blast that hits a 3x3 area after a short charge |
| Jalapeno | A fire-breathing slash down a whole lane |
| Squash | A hero in counter stance one-shots the first villain that gets close |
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
| Real anime character names, or original characters "inspired by" each anime (safer if the game goes on Roblox)? | Before naming World 1 heroes and villains (roadmap step 2.8) |
| Do Legacy-unlocked heroes also unlock on the Roblox side? | Before the summon rework (roadmap step 3.1) |
| How many elements to start with? | Before the status-effect system (roadmap step 2.5) |
| Does the game stay in the browser, move to Roblox later, or both? | Before anything online: leaderboards, co-op, PvP (Phase 4) |
| What happens to the current World 2, *Harbor Fortress* (pirates)? Keep it as a future One Piece world, or retire it? | When World 1 Legacy replaces the current world list (roadmap step 2.3) |
