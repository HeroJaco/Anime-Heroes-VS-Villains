# Anime Heroes vs Villains: project rules

A Plants vs. Zombies-style lane-defense game with pixel-art anime heroes (the "plants") and anime villains (the "zombies"). Plain HTML, CSS and JavaScript drawing on a canvas; no build step. Live at https://herojaco.github.io/Anime-Heroes-VS-Villains/

## ART IS LOCKED (highest priority rule)

- NEVER draw, generate, redraw, recolor, or replace any artwork. This includes:
  backgrounds, world boards, the grid/lawn tiles, the loading screen,
  hero and villain sprites, coins, UI art, and anything in assets/.
- NEVER replace an image with shapes, gradients, or pixels drawn in code.
- NEVER edit, delete, or overwrite files in assets/ or js/hero-art.js.
- You MAY change code that positions, scales, or lines things up with the
  existing art (grid coordinates, hitboxes, sprite placement) as long as
  the art itself looks exactly the same.
- If a task can't be done without new art, STOP. Tell the owner exactly what
  image to make (size, what it shows, file name) and wait.
  The owner makes all art.
- One exception (owner's OK, 2026-12-18): when the owner asks, Claude may make
  TEST pictures with the Retro Diffusion tools. Save them only in
  `art-inbox/retrodiffusion/`, never in assets/, assets-free/ or js/. They are
  trials for the owner to judge; nothing goes into the game without the owner's OK.
- Same exception for Codex (owner's OK, 2026-12-18): when the owner asks, Claude
  may have Codex (`codex exec`) generate TEST pictures, such as walk frames. Save
  them only in `art-inbox/codex/`, never in assets/, assets-free/ or js/. Same
  terms: trials for the owner to judge; nothing goes into the game without the
  owner's OK.
- Same exception for PixelLab (owner's OK, 2026-12-18, "2"): when the owner asks,
  Claude may make TEST pictures with the PixelLab tools (MCP), such as walk
  frames. Save them only in `art-inbox/pixellab/`. Same terms: trials for the
  owner to judge; nothing goes into the game without the owner's OK.
- Pupils exception (owner's OK, 2026-12-19, "yeah"): models must stay faithful to the owner's
  original pictures. On COPIES of an original, sized onto its template, Claude may replace each thin
  pupil with one solid pupil big enough to see from afar (at least 2 x 3 art blocks, in the
  character's researched eye colour) before pixelizing to 8 px blocks. Nothing else in the picture
  changes. Work files go only in `art-inbox/pupils/`; nothing goes into the game without the owner's OK.
- Villain remakes on villain templates (owner's OK, 2026-12-19: "for now screw the change pupils rule ...
  i need stuff remade most likely in full. so you're respoinsible for making the changes faithful to teh
  character design from all of your research and faithful to the new model templates you will make"):
  the pupils-only limit above is lifted for villains. Claude may make villain-only body templates (grey
  mannequins: whole body turned 3/4 toward the heroes, toes facing them, same scale and feet line as the
  class's current template; Appule and Frieza Soldier are the M stars) and remake villain models on them
  in full with PixelLab, faithful to the researched character design and to the template. Hero templates
  and hero art stay as they are. Still TEST pictures: saved only in `art-inbox/pixellab/`, one at a time,
  each shown to the owner; nothing goes into the game without the owner's OK.
- Menu sign petals (owner's OK, 2026-12-21, "Yes, you do it"): on COPIES of the owner's two painted menu sign sheets
  (`assets/menu-signs.png` and `art-inbox/chatgpt/menu-signs/menu-signs-2.webp`), Claude may cover the small loose petals
  with wood from the same sign (and the dark outline where a petal lay over it). The big flower, the letters and everything
  else stay as they are. The copies are in `claude-made/menu-signs/`; the originals are never touched. Out of the
  game later the same day, when the owner's gold signs (`assets/menu-signs-gold.webp`, `assets/menu-signs-gold-small.webp`)
  replaced both sheets; the sheets and the copies are in the archive.
- Attack effects stay code-made (owner's choice, 2026-12-18): ki shots, beams,
  lightning, impact stars, explosions, wind and dust are drawn in code, and
  Claude may tune them or add new ones that fit a character. Characters, their
  poses and animation frames are still the owner's art.
- Villain walks are recycled (owner's OK, 2026-12-18): the owner draws one walk
  (4 frames) for each body template (XS, M, L), split into 5 layers (head and
  body, front arm, back arm, front leg, back leg), and saves each villain in the
  same 5 layers on the same canvas. Claude may write code that moves a villain's
  own layers the way the template's layers move in the owner's walk. Layers only
  shift in whole art pixels (8 px steps); they are never rotated, scaled,
  recoloured or redrawn. Copyright-free twins use the same walk.
- Stand-in walks (owner's OK, 2026-12-18, "A"): until a villain's own layers
  exist, the game may cut the villain's existing picture into body (with arms),
  front leg and back leg along the split in `js/walk-rigs.js`, and move those
  pieces the same way. Nothing is drawn, so the cut edge at the hips shows a
  small gap with no outline; the owner accepted that. Villains whose split is
  not clean stay still. The owner's layers replace the stand-ins as they arrive.
- Before finishing any task, confirm: "No artwork was changed."

## Files

- `index.html`: page layout (loading screen, nav, views, battle canvas)
- `dev.html`: opens `index.html?dev`, dev mode for testing: its own save (`chibi-lane-save-dev`), every Legacy level and hero unlocked, gems and tokens topped up; the DEV MODE badge resets it
- `css/style.css`: all styles
- Game font (owner, 2026-12-20): Press Start 2P, free (SIL Open Font Licence), loaded from Google Fonts by the
  `@font-face` at the end of `css/style.css`; all text in capitals; labels under 14 px in Tiny5 (also free), where
  Press Start 2P's B reads as a D. The words on a stand-in menu sign (none on the main menu since 2026-12-21, when the owner's gold signs were complete) use Bowlby One
  (also free, from Google Fonts), styled like the lettering on the owner's SUMMON sign. It stands in for the owner's ArcadeClassic, whose
  licence (non-commercial only, no sharing without the author's permission) keeps it out of git and off the live site:
  its file `css/font-arcade.css` is in the archive, with how to bring it back in `ARCHIVE-LOG.md`.
- `js/loader.js`: loading screen
- `js/sprites-w1.js` and `js/sprites-w1-hd.js`: the owner's World 1 sprites built by `tools/build_sprites.py` (1x for the Classic look, 3x for the Sharp look). Never edit by hand.
- `js/hero-art.js`: custom hero portraits as base64 PNG. Keep them embedded: `game.js` reads their pixels to centre sprites, which browsers block for image files opened from disk.
- `js/walk-rigs.js`: where each walking villain's legs split off its picture, built by `tools/build_walk_rigs.py` (rerun it after `tools/build_sprites.py` whenever a villain picture changes, and check its preview sheet). Never edit by hand.
- `assets/villains/walk/<name>/` (and `walk/` next to any other picture, e.g. `assets/villains/templated/walk/<name>/`): frame-by-frame walks for the picture they sit next to (`<name>-walk-0.png` is the standing picture the frames were made from, used only for size and position; `-walk-1` onward play in order). `tools/build_sprites.py` embeds the walk of the picture the game uses; a villain with frames walks with them instead of its stand-in walk. An optional `<name>-walk.json` (`{"stride": s}`) says how far one cycle of the frames carries the villain, as a share of its standing height (measured on the frames); the game then steps at that rate so the planted foot doesn't slide. Frieza Soldier's are PixelLab tests the owner OK'd for the game (2026-12-18).
- `assets/villains/templated/`: every villain remade on its size template by PixelLab (2026-12-18 test). Out of the game since 2026-12-19: the owner found them unfaithful. In the archive since 2026-12-20.
- `assets/villains/pupils/`: the villain pictures the game uses since 2026-12-19 (owner's OK, "sure", for a look): the owner's own pictures, only scaled onto their size template, with bigger solid pupils (the pupils exception above), pixelized to 8 px blocks. Copied from `art-inbox/pupils/final/`. Frieza Soldier walks with `assets/villains/pupils/walk/frieza-soldier/` (owner's OK, "sure let me see it", 2026-12-19): PixelLab skeleton-animation frames made from his pupil picture, with the owner's own head pasted back on every frame (moved only in whole blocks); made and measured with `art-inbox/pixellab/walk-tools/`, test files in `art-inbox/pixellab/frieza-soldier-walk-v3/`. His older walk (`assets/villains/walk/frieza-soldier/`) is in the archive. Appule walks the same way with `assets/villains/pupils/walk/appule/` (owner's OK, "yes let me see it", 2026-12-19; test files in `art-inbox/pixellab/appule-walk/`). So does Cui, with `assets/villains/pupils/walk/cui/` (owner's OK, "yep the new walk looks good!", 2026-12-19; test files in `art-inbox/pixellab/cui-walk/`). So does Zarbon, with `assets/villains/pupils/walk/zarbon/` (owner's OK for a look, "let me see it then we can consider redoing", 2026-12-19; test files in `art-inbox/pixellab/zarbon-walk/`): his own head pasted back on every frame, and the back boot in frames 2-3 redrawn by PixelLab from the knee down as a flat boot (nothing else changed). His bare picture has no walk yet. His pupil picture and this walk are out of the game while his remodel (`assets/villains/remodel/`) is in (both in the archive since 2026-12-20). So does Nappa, with `assets/villains/pupils/walk/nappa/` (owner's OK, "sure let me see", 2026-12-19): a heavier walk, and his own front flap is pasted back on every frame like his head (moved only in whole blocks). Since 2026-12-19 those are his v2 frames (owner's OK for a look, "let me see version a first"; test files in `art-inbox/pixellab/nappa-walk-v2/`, run 4404): feet on two tracks, chest turned a little toward the heroes, thicker legs, after the owner found the first walk's chest and legs facing different ways and its legs too narrow. His first walk is kept in `art-inbox/pixellab/nappa-walk/game-frames/`. His pupil picture and v2 walk are out of the game while his remodel (next item) is in (both in the archive since 2026-12-20).
- `assets/villains/remodel/`: new model tests the owner OK'd for a look, used instead of the pupil picture (one REHAUL line each in `tools/build_sprites.py`; to go back, move the pupil picture and its walk back from the archive, then delete the line). Nappa (owner's OK, "sure let me see it first", 2026-12-19): model A from `art-inbox/pixellab/nappa-model/`, the owner's own upper body pixel for pixel on upright, shoulder-width PixelLab legs (125 blocks tall instead of 121), so he can walk without a wide-squat jump. He walks with `assets/villains/remodel/walk/nappa/` (run 7707 from `art-inbox/pixellab/nappa-walk-v3/`, same two-track poses as his v2 walk, his own head and flap pasted back on every frame, moved only in whole blocks). Since 2026-12-19 its frames are flat-footed (owner's OK, "saure let me see it", after they found his right foot tiptoeing): PixelLab redrew only the lower legs, knee down, of frames 1-4 and 6-8 as flat boots pointing the way he walks (`art-inbox/pixellab/nappa-walk-v3/N3-seed7707-flat/`, picks in its `feet-fix/PICKS.txt`); nothing above the knees changed. His tiptoe frames are kept in `art-inbox/pixellab/nappa-walk-v3/game-frames-7707/`. His copyright-free twin needs the same change to its own model. Zarbon (owner's OK, "ok looks good now", then "sure lets see" for the game, 2026-12-19): the remake on the villain M template from `art-inbox/pixellab/zarbon-model/v3/` (whole body 3/4 like Appule: Appule's approved body repainted by PixelLab in Zarbon's show outfit, the owner's own head and braid pasted back pixel for pixel, moved only in whole blocks), after the owner rejected v2's straight torso and thick legs. He walks with `assets/villains/remodel/walk/zarbon/` (run 7707 from `art-inbox/pixellab/zarbon-walk-v3/`, Appule's approved walk settings, his own head pasted back on every frame). Since 2026-12-19 those are the both-arms frames (owner's OK, "sure let me see it", after the owner found the far arm hidden in the calmer-arms walk: "you cant see both arms like with the other animations"): same seed and legs, both arms and fists visible in every frame, the arms following the hand paths measured on Appule's and Frieza Soldier's approved walks with a 20% smaller swing, and the far fist kept clear of his teal thigh in frames 2-4 (walkpose.py ARMSTAR=1 SWING=.8 FARFIX=1, run F-seed7707), stride 0.357. His first frames are kept in `art-inbox/pixellab/zarbon-walk-v3/game-frames-7707-old/`, the calmer-arms frames (far arm hidden, run A-seed7707) in `art-inbox/pixellab/zarbon-walk-v3/game-frames-A7707/`. His copyright-free twin needs the same remake.
- `js/game.js`: all game logic, inside one `{ }` block
- Archive (owner's ask, 2026-12-20: "anything extra or not used anymore should be in an archive folder"): files that the game and the
  current work no longer use live OUTSIDE the project, in `../../Anime-Heroes-VS-Villains-archive/` (the folder
  `Anime-Heroes-VS-Villains-archive` in Documents), each at the same path it had here; its `ARCHIVE-LOG.md` lists what went and why.
  A path named in this file, a README or a memory that is no longer in the project is there. When something stops being used,
  move it there (never delete it) and add it to the log; to use it again, move it back to the same path. Kept in the project:
  what the game loads, the owner's original pictures and templates (new models are checked against them), the copyright-free
  twins, docs, and the current work (Nappa's ChatGPT walk, the three villain master templates and their walks, the walk tools).
- `assets/`: large images (loading screen, world boards)
- `assets/worlds/island-<world>.webp`: the owner's floating island for each world on the world select (World 1 Namek, World 2 Marineford and World 3 Leaf Kingdom so far), set by `island:` in WORLDS

## How to work

- One feature per session. Keep the game playable after every change.
- Test by opening `index.html` directly from disk and by serving the folder; both must work.
- Commit each working step with a clear message so changes can be undone.
- Don't change the look or balance of existing features unless asked.

## Design rules

- **Pixel art:** keep `image-rendering: pixelated`. Pictures drawn bigger than their file stay blocky (`imageSmoothingEnabled = false`); in the Sharp look (the default, owner's OK 2026-12-16) pictures drawn smaller than their file are averaged so pixels stay even. The Classic look (Look button or V key) keeps the old way: a 1280 x 720 canvas, always blocky. Characters are chibi pixel sprites; new art keeps the same scale and palette.
- **Board:** 5 lanes. The planned remap is a PvZ-style 3/4 view: high camera, straight left-to-right rows, 5 rows x 9 columns.
- **Every hero has one clear role:** money maker, shooter, wall, slow/freeze, lobber, area damage, ground trap, or one-shot.
- **Elements and status effects:** Ice (slow, freeze), Fire (burn), Lightning (stun, chain), Curse (weaken), Wind (knockback).
- **Villain tiers:** grunts, heavies (big health), and a health-bar boss at the end of each world.
- **Two sides of the game:**
  - *Fair side* (Legacy story, Roguelike): heroes unlock by playing; no summons, traits or paid boosts.
  - *Roblox side* (Summon, Infinite, Challenges, Raids, PvP): summoning with posted odds and pity, traits, stars, 3-path upgrades.
  - Summoned heroes and traits never carry into Legacy or Roguelike.
- **Worlds:** each world is one anime: its villains, its heroes, its gimmick. A world's own heroes are the best counters to its villains.
- **Data first:** heroes, villains, worlds and levels should be defined as data (stats, role, element, cost) so a new world is mostly new data and art.

## Roadmap

1. Foundation: 3/4-view map remap, loading screen polish, PvZ-style main menu
2. Legacy World 1: 6 Dragon Ball-themed levels, one hero per level, Frieza boss, elements, one-shot heroes
3. Roblox side: summon + infinite, challenges, 3-path upgrades, raids
4. Grow: a new world per update, Roguelike, PvP lane battles, events
