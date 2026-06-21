# Animation Playground

A personal sandbox for prototyping animations and motion graphics in code,
before porting the finished result into the real website.

Live: https://design-sandbox-chi.vercel.app/

```
npm install
npm run dev
```

Open `http://localhost:5173`. Arrow keys move between sketches; Esc returns
to the gallery.

## How it's organized

- **`src/sketches/`** — every idea lives in its own file, e.g.
  `framer-intro.tsx`, `three-scene.tsx`. Each file's default export is a
  plain React component that fills its container. Vite hot-reloads the
  browser the moment you save.
- **`src/sketches/registry.ts`** — the manifest that makes a sketch show up
  in the gallery. Add an entry (slug, title, description, tags, component)
  for every new file.
- **`src/components/Gallery.tsx`** — the home page, a grid of cards linking
  to each sketch.
- **`src/components/SketchFrame.tsx`** — the fullscreen viewer chrome
  (back/prev/next, keyboard nav) that wraps whichever sketch is open.
- **`src/scratchpad/`** — an in-browser editor (`/scratchpad`) for quick
  doodles without creating a file: type JSX on the left, see it live on the
  right via `react-live`. Code persists in `localStorage`. "export as sketch
  file" downloads a `.tsx` ready to drop into `src/sketches/`.

## Starting a new idea

1. Copy `src/sketches/blank-template.tsx` to a new file, or sketch it live
   in `/scratchpad` first.
2. Build the idea using whichever tool fits:
   - **framer-motion** — declarative UI animation, gestures, layout/exit
     transitions (see `framer-intro.tsx`).
   - **gsap** — timelines, easing, scrubbing, stagger (see `gsap-timeline.tsx`).
   - **three.js / @react-three/fiber / drei** — WebGL/3D (see `three-scene.tsx`).
   - **raw `<canvas>` 2D + simplex-noise** — generative/particle work (see
     `canvas2d-particles.tsx`).
   - **@use-gesture/react** — drag/pinch/cursor interaction (see
     `interactive-cursor.tsx`).
   - **leva** — drop a `useControls(...)` call into any sketch to get a
     floating panel of live-tweakable sliders/colors instead of editing code
     to test values.
3. Register the new file in `src/sketches/registry.ts` so it appears in the
   gallery.

## Shipping a sketch to the real website

Each sketch is a self-contained component with no dependency on the
playground's routing/gallery chrome — copy the file into the target
project, make sure the same npm packages it imports are installed there,
and drop in the component. Strip out any `leva` `useControls` calls first
(those are for tuning during ideation, not for production).
