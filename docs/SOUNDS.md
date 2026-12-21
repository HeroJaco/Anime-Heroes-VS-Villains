# Sounds

The game already plays every sound below at the right moment. A sound is silent until its file exists.
To add one, save an `.mp3` with exactly that name in the folder shown; nothing else needs changing.
Missing files are skipped quietly (no errors), so add them one at a time.

Volumes follow Settings > Audio (master, music, sound effects). Each sound's own loudness and how often
it may repeat are set in the `SFX` list in `js/game.js` (`vol`, `gap`).

Tips: keep effects short (under 1 second; win/lose/boss stings up to about 3 seconds), trim silence
at the start, and keep them roughly the same loudness. Music should loop cleanly.

Copyright: only use sounds and music you made, or ones whose licence allows use in a game you share
(for example CC0). Keep a note of where each one came from.

## Music: `assets/audio/music/`

| File | Plays |
|---|---|
| `menu.mp3` | Main menu, map, team, summon and every other screen outside battle |
| `world1.mp3` | World 1 levels |
| `world1-boss.mp3` | World 1 boss level (Frieza) |

A new world adds `world2.mp3` and `world2-boss.mp3`, and so on. Music stops on the win/lose screen.

## Sound effects: `assets/audio/sfx/`

| File | Plays when |
|---|---|
| `click.mp3` | Any button is clicked (menus, battle buttons, pause) |
| `place.mp3` | A hero is placed on a tile |
| `shovel.mp3` | A hero is removed |
| `upgrade.mp3` | A placed hero levels up |
| `nope.mp3` | You pick a hero you can't afford |
| `coin.mp3` | You collect yen |
| `shoot.mp3` | A shooter fires |
| `beam.mp3` | A beam hero fires |
| `punch.mp3` | A brawler lands a hit |
| `lob.mp3` | A lobber throws |
| `hit.mp3` | A villain takes a hit from a hero |
| `special.mp3` | A hero's special move (the banner slides across) |
| `boom.mp3` | A blast hero goes off |
| `counter.mp3` | A counter hero strikes |
| `bite.mp3` | A villain attacks a hero |
| `smash.mp3` | A heavy villain smashes a hero |
| `heroDown.mp3` | A hero is defeated |
| `defeat.mp3` | A villain is defeated |
| `guard.mp3` | A lane guard drives across |
| `wave.mp3` | A new wave starts |
| `finalWave.mp3` | The final wave starts |
| `bossArrive.mp3` | The boss appears |
| `bossForm.mp3` | The boss changes form |
| `bossBeam.mp3` | The boss fires its beam |
| `bossDown.mp3` | The boss is defeated |
| `win.mp3` | Victory screen |
| `lose.mp3` | Defeat screen |
| `sealDrop.mp3` | Summon: the seal drops in |
| `sealShake.mp3` | Summon: the seal starts shaking |
| `sealUp.mp3` | Summon: the seal changes colour (blue to purple, purple to gold) |
| `sealBurst.mp3` | Summon: the seal bursts (best hero Rare or Epic) |
| `burstMythic.mp3` | Summon: the seal bursts gold (a Mythic) |
| `reveal.mp3` | Summon: a hero card appears |
| `revealMythic.mp3` | Summon: a Mythic hero card appears |
| `reward.mp3` | Daily login or battle pass: a reward is claimed |

File names are case-sensitive on the live site: `heroDown.mp3`, not `herodown.mp3`.
