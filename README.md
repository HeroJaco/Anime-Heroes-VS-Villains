# Anime Heroes vs Villains

A browser-based lane-defense game. The current build includes the custom **Anime Heroes vs. Villains** loading screen.

## Play online

https://herojaco.github.io/Anime-Heroes-VS-Villains/

## Run locally

No build step or dependencies are required.

1. Download or clone this repository.
2. Open `index.html` in a modern desktop browser.

If your browser restricts local-file behavior, serve the folder with any static HTTP server, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

```
index.html            page layout: loading screen, menus, battle canvas
css/style.css         all styles
js/loader.js          loading screen and progress bar
js/hero-art.js        custom pixel-art hero portraits (embedded PNG data)
js/game.js            the game: heroes, foes, worlds, summons, traits, battles
assets/
  loading-screen.png  loading screen artwork
  alien-board.png     World 1 (Alien Planet) battle board
```

See `CLAUDE.md` for the design rules used when building new features.
