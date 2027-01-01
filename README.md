# Pixel Cat

A minimal pixel-art virtual cat toy and mini-game built with plain HTML, CSS, and JavaScript.

## Preview

![Project Preview](./preview.png)

## What It Is & What It Does

**Pixel Cat** is a cozy browser toy featuring a hand-coded pixel-art cat that reacts to your clicks and buttons, with a room-style background, custom cursor, and a small toy-catching mini-game.

- **Sprites & Blinking**: Renders pixel-grid sprites on an HTML `<canvas>` with automatic blinking and happy reactions.
- **Pet, Feed & Meow**: Interact with the cat via buttons or canvas clicks to change its expression, display status messages, and play sounds.
- **Play Toy Mini-Game**: Spawns fish or yarn targets on the canvas so you can catch them, raise mood, and track `Fish Caught`.
- **Visuals & Audio**: Includes a room-style layered background, custom SVG cat-paw cursor with a pixel trail, SVG favicon, Web Audio retro tones, and optional custom files in `assets/` (such as `purr`, `meow`, and `bgm`).

## How to Try It

- **Play Online**: Try the live demo directly in your browser at **[Pixel Cat Live Demo](https://felicity520666.github.io/pixel-cat/)**.
- **Run Locally**:
  1. Open the `pixel-cat` folder in **VS Code**.
  2. Launch it locally using **Live Server** (for example on port `5501`) and open `index.html` in your browser.
- **Controls**: Click the cat or use the buttons (`Pet`, `Feed Fish`, `Meow`, `Play Toy`, `Music`, `Sound`) to interact.

## Technologies & Tools

- **HTML5 & `<canvas>`**: Structures the UI and draws the pixel sprites and mini-game targets.
- **CSS3**: Styles the room-like background, layout, buttons, and custom SVG paw cursor.
- **JavaScript (Web Audio API)**: Handles sprite rendering, animation timers, mini-game hit detection, mouse trail dots, and sound playback.
- **VS Code + Live Server**: Used for editing and running the project locally.

## Inspiration

I've always loved cats, and since I don't have a real cat of my own, I wanted to make a tiny pixelated virtual cat for Hack Club Tailon! The cat turned out so cute and feels like my own little digital pet.

## Notes & Extras

I had fun layering the room background, custom paw cursor, and sound effects together to make it feel cozy. If you swap in your own audio files in `assets/`, just make sure the filenames and extensions match `script.js`.

## Creator

Hi, I’m Felicity! I made this little pixel cat game as a fun coding exercise for Hack Club Tailon. I hope you had fun and got a chance to relax!
