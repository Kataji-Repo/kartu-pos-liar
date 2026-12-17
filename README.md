# Kartu Pos Liar

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Kataji-Repo/kartu-pos-liar/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Kataji-Repo/kartu-pos-liar/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A spot-the-difference game styled as a field journal of wild postcards.
Two near-identical cards sit side by side; click a difference on either
one to ring it on both. Four hand-painted canvas scenes (a morning reef,
an aurora cabin, a desert oasis caravan, a rainforest waterfall) hold
7, 8, 9 and 10 differences, 34 in all, with shrinking time per card.

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
node serve.ts
# then open http://localhost:8080
```

The game is static files with no network requests and no build step.
Every scene is drawn in code on a 560 by 420 canvas, twice: once as
printed, once altered.

## How it plays

- Click a difference on either card; found spots get a coral ring on
  both cards and the remaining counter drops.
- A wrong click costs 5 seconds and breaks the combo. Quick finds in a
  row raise the combo multiplier up to x8.
- Three hints per card narrow a dashed ring onto one difference.
- A magnifying lens (L) zooms the detail under the pointer.
- Keyboard: arrow keys move a crosshair, Enter marks, H hint, P pause,
  R restart the card, M sound.
- Finishing a card converts leftover seconds into bonus points.
  Finishing all four earns the complete postmark.
- Sounds are synthesized with WebAudio; there are no audio files.

## Layout

- `game/index.html`, `game/style.css`: the journal page.
- `game/src/main.js`: state, input, timer, markers, lens, render loop.
- `game/src/scenes.js`: the four cards in route order.
- `game/src/paint/`: one painter per scene plus shared brushwork.
- `game/src/audio.js`: synthesized find, miss, hint and fanfare sounds.
- `main.ts`: hands `game/` and `screenshots/` to `/output` with the
  dossier, using the vendored `vendor/makefun-game.ts`.
- `screenshots/`: real renders of the game mid-hunt, one per card.

## License

MIT, see `LICENSE`.
