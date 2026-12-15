# Chibi Lane Defense

A browser-based lane-defense game. The current build includes the custom **Anime Heroes vs. Villains** loading screen embedded directly in the game page.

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

- `index.html` — complete standalone game, including its embedded loading-screen artwork and scripts.

## Notes

This repository is a static browser project. The loading-screen image is embedded in `index.html`, so there are no external image assets to configure.
