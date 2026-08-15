# One India — 15 August

A single-page, cinematic Independence Day website built with React, Vite, Tailwind CSS and Framer Motion.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/     UI sections (Hero, Timeline, FreedomFighters, ...)
  data/           Content kept separate from components (timeline.js, freedomFighters.js, states.js, culture.js)
  App.jsx         Assembles all sections, custom cursor, loading screen
  index.css       Design tokens, grain texture, cursor, reduced-motion rules
tailwind.config.js  Color palette (navy / saffron / green / chakra), type scale, keyframes
```

## Notes

- No backend, no database — everything runs client-side.
- The "freedom fighters" bios and the interactive India map use a small, illustrative dataset. Both are structured as plain arrays in `src/data/`, so it's easy to add more entries.
- Historical quotes are only included where they are widely and reliably documented; several cards intentionally have no quote.
- `prefers-reduced-motion` is respected globally — most animation durations collapse automatically.
- The custom cursor is disabled on touch devices automatically.
- No copyrighted audio is used in the music section — it's a visual-only mock player.

## Customizing

- Update copy and content in `src/data/*.js`.
- Update the palette in `tailwind.config.js` under `theme.extend.colors`.
- Each section is a self-contained component in `src/components/`, so sections can be reordered or removed directly in `src/App.jsx`.
