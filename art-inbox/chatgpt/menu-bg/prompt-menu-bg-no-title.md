# Main menu backdrop without the title (ChatGPT prompt, 2026-12-20)

Why: the owner asked to take the "ANIME HEROES VS. VILLAINS" title off the main screen (2026-12-20). The title is
painted into `assets/menu-bg.png` itself (top right, about x 995-1630, y 15-340 of 1672 x 941), so it needs a copy of
the picture without it. Everything else should stay exactly as it is.

Attach one picture: `assets/menu-bg.png` (the original, unchanged).
Use a new ChatGPT chat. If ChatGPT lets you select part of the picture to edit (click the picture, then its selection
brush), paint over just the title and its streaks before sending: then the rest of the picture stays untouched.

Save what comes back in `art-inbox/chatgpt/menu-bg/` (for example `menu-bg-no-title.png`). Claude checks it against
the original (size, framing, that nothing else moved or changed colour, the pixel look) before it goes in the game.
If ChatGPT changes other parts, Claude can keep the original everywhere except where the title was, as a copy in
`claude-made/` for the owner's OK.

```text
This is an edit of the attached picture, not a new picture.

Remove the title "ANIME HEROES VS. VILLAINS" in the top right corner, together with its blue and red lightning streaks and the white outline around the letters. Where the title was, carry on the sunset sky so it looks like the title was never there: the same purple-to-orange sky, the same soft pink and orange pixel clouds, and a few falling cherry blossom petals like the ones already in the sky.

Keep everything else exactly as it is: the cherry blossom tree, the pagoda, the red torii gate and shrine, the stone lanterns, the walls, the stone path, the dirt ground, the sun low over the hills on the right, the petals, the colours and the lighting. Do not move, add or remove anything else. No text, no characters, no new objects.

Keep the same pixel-art look: the same pixel size, crisp hard pixel edges, no blur or smoothing, the same colour palette.

Same size and framing as the original: 1672 x 941 pixels (16:9), nothing cropped or zoomed.
```
